"""Build the official CPE56 catalog while retaining the prior CPE49 collection."""
from copy import deepcopy
import json
import os
from pathlib import Path
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'scripts'
VERSION = '20261209-cpe56-r31'
read = lambda name: json.loads((HERE/name).read_text(encoding='utf-8'))
official = read('cpe56-source.json')
legacy = read('legacy49-catalog.json')['problems']
old = {p['id']:p for p in legacy}
items = runpy.run_path(str(HERE/'cpe56-content.py'))['ITEMS']
teaching = read('legacy49-teaching.json')
problems = []
# Practice order is based on implementation complexity, not an official difficulty rating.
order = [12289,12468,11942,10921,13178,1225,272,11541,1586,11650,11743,10018,10035,10699,
         913,11369,10327,993,11398,11121,11219,11309,11356,11947,392,412,516,446,948,880,
         10161,10920,10365,11728,530,729,10098,12820,642,496,10935,673,11576,10189,10409,
         10010,11039,13190,10943,706,10800,275,10258,478,10730,11352]
assert len(order)==56 and set(order)=={p['id'] for p in official['problems']}
for metadata in official['problems']:
    pid = metadata['id']
    if pid in items:
        authored = deepcopy(items[pid])
        teaching['problems'][str(pid)] = authored.pop('lesson')
        problem = authored
    else:
        assert pid in old
        problem = deepcopy(old[pid])
    text = (Path(os.environ.get('TEMP','/tmp'))/'cpe56-official'/f'{pid}.txt').read_text(encoding='utf-8')
    text = re.sub(r'(?m)^Universidad de Valladolid OJ:.*(?:\n|$)', '', text)
    match = re.search(r'Sample\s+Input\s*\n(.*?)Sample\s+Output\s*\n(.*)', text, re.S|re.I)
    if not match:
        raise ValueError(f'Missing official sample: {pid}')
    sample_in, sample_out = [x.strip('\n')+'\n' for x in match.groups()]
    # A page break inserts blank lines; token-based formats ignore these. Only remove
    # page-break blanks in the middle of ASCII-art output, where row layout matters.
    if pid == 275:
        sample_out = re.sub(r'(forever\.)\n{3,}', r'\1\n\n', sample_out)
    problem.update(metadata)
    problem['url'] = f'https://onlinejudge.org/external/{pid//100}/{pid}.html'
    problem['sample'] = {'input':sample_in,'output':sample_out,'source':'UVA 原題範例'}
    rank = order.index(pid)+1
    problem['practiceRank'] = rank
    problem['practiceLevel'] = '基礎' if rank<=14 else '入門' if rank<=28 else '進階' if rank<=42 else '挑戰'
    problems.append(problem)
problems.sort(key=lambda p:p['practiceRank'])
catalog = {'version':VERSION,'collection':'CPE56','expectedCount':56,'effectiveYear':2027,
           'officialSource':official['source'],'verifiedDate':official['verifiedDate'],
           'problems':problems,'legacyProblems':legacy}
teaching['version'] = VERSION
for name,obj in [('catalog',catalog),('teaching',teaching)]:
    prefix = 'window.CPE_CATALOG = ' if name=='catalog' else 'window.CPE_TEACHING = '
    (ROOT/f'dist/{name}.js').write_text(prefix+json.dumps(obj,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print(f'Built {len(problems)} official CPE56 problems; retained {len(legacy)} CPE49 problems.')
