import concurrent.futures, json, os, re, pathlib, requests, pymupdf
root=pathlib.Path(__file__).resolve().parents[1]
out=pathlib.Path(os.environ["TEMP"])/"cpe49-audit"
out.mkdir(exist_ok=True)
raw=(root/"dist/catalog.js").read_text(encoding="utf-8")
problems=json.loads(raw.split("=",1)[1].strip().removesuffix(";"))["problems"]
def get(p):
    dst=out/(str(p["id"])+".pdf")
    if not dst.exists():
        r=requests.get(p["url"].replace(".html",".pdf"),timeout=30)
        r.raise_for_status()
        if not r.content.startswith(b"%PDF"): raise RuntimeError(str(p["id"])+" non-PDF")
        dst.write_bytes(r.content)
    doc=pymupdf.open(dst)
    text="\n".join(page.get_text(sort=True) for page in doc)
    (out/(str(p["id"])+".txt")).write_text(text,encoding="utf-8")
    return p["id"],len(text)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for result in pool.map(get,problems): print(*result,flush=True)
print("Saved reference texts in",out)

