"""Download official UVa problem PDFs and build the offline, selectable statement data."""

import json
import os
import pathlib
import re
import tempfile
import concurrent.futures

import pymupdf
import requests


ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG = ROOT / "dist" / "catalog.js"
OUT = ROOT / "dist" / "statements.js"
FIGURES = ROOT / "dist" / "statements"
PDF_CACHE = pathlib.Path(tempfile.gettempdir()) / "cpe56-official"
PDF_CACHE.mkdir(parents=True, exist_ok=True)
FIGURES.mkdir(parents=True, exist_ok=True)

catalog_source = CATALOG.read_text(encoding="utf-8")
catalog = json.loads(catalog_source.split("=", 1)[1].strip().removesuffix(";"))
problems = catalog["problems"]


def download(problem):
    problem_id = problem["id"]
    path = PDF_CACHE / f"{problem_id}.pdf"
    if not path.exists():
        pdf_url = problem["url"].removesuffix(".html") + ".pdf"
        response = requests.get(pdf_url, timeout=45)
        response.raise_for_status()
        if not response.content.startswith(b"%PDF"):
            raise RuntimeError(f"UVa {problem_id}: official URL did not return a PDF")
        path.write_bytes(response.content)
    return problem_id, path


def block_text(block):
    lines = []
    for line in block.get("lines", []):
        value = "".join(span.get("text", "") for span in line.get("spans", []))
        if value:
            lines.append(value)
    return "\n".join(lines).strip()


def build_problem(problem_id, pdf_path):
    document = pymupdf.open(pdf_path)
    content = []
    title = ""
    section = ""
    figure_index = 0
    for page_number, page in enumerate(document, start=1):
        items = []
        blocks = page.get_text("dict")["blocks"]
        for block in blocks:
            bbox = block.get("bbox", (0, 0, 0, 0))
            y = bbox[1]
            if block.get("type") == 1:
                # The small wide bitmap at the page top is only the UVa logo.
                if y < 100:
                    continue
                figure_index += 1
                relative_path = f"statements/{problem_id}-figure-{figure_index}.png"
                image_path = ROOT / "dist" / relative_path
                pixmap = page.get_pixmap(
                    matrix=pymupdf.Matrix(2, 2),
                    clip=pymupdf.Rect(bbox),
                    alpha=False,
                )
                pixmap.save(image_path)
                items.append((y, 1, {"image": relative_path}))
                continue

            text = block_text(block)
            if not text or text.startswith("Universidad de Valladolid OJ:"):
                continue
            items.append((y, 0, {"text": text}))

        # The matrix diagram in this statement uses font glyphs that do not
        # round-trip through PDF text blocks, so take the full ordered page text.
        if problem_id == 11349:
            page_text = page.get_text("text", sort=True)
            page_text = (page_text.replace("\uf8ee", "⎡")
                         .replace("\uf8f9", "⎤")
                         .replace("\uf8f0", "⎣")
                         .replace("\uf8fb", "⎦")
                         .replace("3̸ = 0", "3 ≠ 0"))
            page_text = re.sub(r"(?m)^Universidad de Valladolid OJ:.*(?:\n|$)", "", page_text)
            for text in [part.strip() for part in page_text.split("\n\n") if part.strip()]:
                if page_number == 1 and not title:
                    title = re.sub(rf"^\s*{problem_id}\s*", "", text, count=1).strip()
                elif text in ("Input", "Output", "Sample Input", "Sample Output"):
                    section = text
                    content.append({"heading": text})
                elif section in ("Sample Input", "Sample Output"):
                    content.append({"sample": text})
                else:
                    content.append({"text": text})
            continue

        for _, _, item in sorted(items, key=lambda entry: (entry[0], entry[1])):
            if "text" in item:
                text = item["text"].replace("←−", "←")
                if page_number == 1 and not title:
                    title = re.sub(rf"^\s*{problem_id}\s*", "", text, count=1).strip()
                    continue
                if text in ("Input", "Output", "Sample Input", "Sample Output"):
                    section = text
                    content.append({"heading": text})
                elif section in ("Sample Input", "Sample Output"):
                    content.append({"sample": text})
                else:
                    content.append({"text": text})
            else:
                content.append(item)

    return {"title": title, "blocks": content}


downloaded = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for problem_id, path in pool.map(download, problems):
        downloaded[problem_id] = path

first_pdf = pymupdf.open(downloaded[problems[0]["id"]])
first_page = first_pdf[0]
logo_block = next((
    block for block in first_page.get_text("dict")["blocks"]
    if block.get("type") == 1 and block["bbox"][3] - block["bbox"][1] < 40
    and block["bbox"][2] - block["bbox"][0] >= 80
), None)
logo_path = FIGURES / "uva-logo.png"
if logo_block:
    first_page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=pymupdf.Rect(logo_block["bbox"]), alpha=False).save(logo_path)

statements = {
    "version": catalog["version"],
    "logo": "statements/uva-logo.png",
    "problems": {
        str(problem["id"]): build_problem(problem["id"], downloaded[problem["id"]])
        for problem in problems
    },
}

legacy_path = ROOT / 'scripts' / 'legacy49-statements.json'
if legacy_path.exists():
    legacy = json.loads(legacy_path.read_text(encoding='utf-8'))
    statements['problems'] = {**legacy['problems'], **statements['problems']}
payload = json.dumps(statements, ensure_ascii=False, separators=(",", ":"))
payload = payload.replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
OUT.write_text("window.CPE_STATEMENTS=" + payload + ";\n", encoding="utf-8")
print(f"Built complete original text for {len(problems)} UVa problems: {OUT}")
print(f"Extracted figures: {sum('image' in item for problem in statements['problems'].values() for item in problem['blocks'])}")
