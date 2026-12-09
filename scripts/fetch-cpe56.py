"""Download the 56 official UVa originals used by the verified CPE56 list."""
import concurrent.futures
import json
import os
from pathlib import Path
import pymupdf
import requests

ROOT=Path(__file__).resolve().parents[1]
META=json.loads((ROOT/'scripts/cpe56-source.json').read_text(encoding='utf-8'))
CACHE=Path(os.environ.get('TEMP','/tmp'))/'cpe56-official'
CACHE.mkdir(parents=True,exist_ok=True)

def fetch(problem):
    pid=problem['id']; path=CACHE/f'{pid}.pdf'
    if not path.exists():
        response=requests.get(f'https://onlinejudge.org/external/{pid//100}/{pid}.pdf',timeout=60)
        response.raise_for_status()
        if not response.content.startswith(b'%PDF'):raise ValueError(f'Not a PDF: {pid}')
        path.write_bytes(response.content)
    with pymupdf.open(path) as document:
        text='\n'.join(page.get_text(sort=True) for page in document)
    (CACHE/f'{pid}.txt').write_text(text,encoding='utf-8')
    return pid

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    for pid in pool.map(fetch,META['problems']):print('Prepared UVa',pid,flush=True)
