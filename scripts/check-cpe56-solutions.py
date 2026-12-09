"""Run every official CPE56 sample through the real local GCC runner."""
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import sys
import urllib.request

ROOT=Path(__file__).resolve().parents[1]
raw=(ROOT/'dist/catalog.js').read_text(encoding='utf-8')
catalog=json.loads(raw.split('=',1)[1].strip().removesuffix(';'))
problems=catalog['problems']
if '--regression' in sys.argv:
    from cpe56_regression import cases
    fixtures=cases()
    problems=[{**p,'sample':fixtures[p['id']]} for p in problems if p['id'] in fixtures]
parts=['#include <bits/stdc++.h>\nusing namespace std;\n']
for p in problems:
    code=re.sub(r'#include[^\n]*\n','',p['code']).replace('int main()', 'int solve()')
    parts.append('namespace p'+str(p['id'])+' {\n'+code+'\n}\n')
parts.append('int main(){auto oldin=cin.rdbuf();auto oldout=cout.rdbuf();auto flags=cout.flags();auto precision=cout.precision();\n')
for p in problems:
    pid=str(p['id']); sample=p['sample']
    parts.append('{istringstream source('+json.dumps(sample['input'])+');ostringstream sink;cin.rdbuf(source.rdbuf());cout.rdbuf(sink.rdbuf());cin.clear();cout.clear();cout.flags(flags);cout.precision(precision);cout.fill(\' \');p'+pid+'::solve();cin.rdbuf(oldin);cout.rdbuf(oldout);cin.clear();cout.clear();cout.flags(flags);cout.precision(precision);cout<<"BEGIN:'+pid+':\\n"<<sink.str()<<"\\nEND:'+pid+':\\n";}\n')
parts.append('}\n')
base=os.environ.get('CPE_TEST_URL','http://127.0.0.1:8000')
request=urllib.request.Request(base+'/api/compile',data=json.dumps({'code':'\n'.join(parts),'stdin':''}).encode(),headers={'Origin':base,'Content-Type':'application/json'})
if '--native' in sys.argv:
    with tempfile.TemporaryDirectory(prefix='cpe56-check-') as folder:
        source=Path(folder)/'main.cpp';exe=Path(folder)/'main'
        source.write_text('\n'.join(parts),encoding='utf-8')
        compiled=subprocess.run(['g++','-std=gnu++14','-O2',str(source),'-o',str(exe)],capture_output=True,text=True,timeout=40)
        if compiled.returncode:print(compiled.stderr);sys.exit(1)
        ran=subprocess.run([str(exe)],capture_output=True,text=True,timeout=15)
        result={'status':str(ran.returncode),'program_output':ran.stdout,'program_error':ran.stderr}
else:
    with urllib.request.urlopen(request,timeout=45) as response: result=json.load(response)
audit=ROOT/'.toolchain'/'cpe56-audit';audit.mkdir(parents=True,exist_ok=True)
(audit/'combined.cpp').write_text('\n'.join(parts),encoding='utf-8')
(audit/'result.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
if result.get('status')!='0' or result.get('compiler_error'):
    print(result.get('compiler_error'),result.get('program_error'));sys.exit(1)
actual=result.get('program_output','').replace('\r\n','\n')
normalize=lambda s:'\n'.join(line.rstrip() for line in s.replace('\r\n','\n').strip('\n').splitlines())
failed=[]
for p in problems:
    pid=str(p['id']);match=re.search(r'BEGIN:'+pid+r':\n(.*?)\nEND:'+pid+r':\n',actual,re.S)
    value=match.group(1) if match else '<missing>'
    if normalize(value)!=normalize(p['sample']['output']):
        failed.append(pid); print('FAIL',pid,'expected:',repr(p['sample']['output']),'actual:',repr(value))
print('CPE56 '+('boundary regression groups:' if '--regression' in sys.argv else 'official sample groups:'),len(problems)-len(failed),'/',len(problems),'passed')
sys.exit(bool(failed))
