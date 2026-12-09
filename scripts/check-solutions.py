import pathlib, json, re, os, requests, sys, subprocess
root=pathlib.Path(__file__).resolve().parents[1]
audit=pathlib.Path(os.environ["TEMP"])/"cpe49-audit"
def read_js(name):
    raw=(root/"dist"/name).read_text(encoding="utf-8")
    return json.loads(raw.split("=",1)[1].strip().removesuffix(";"))
catalog=read_js("catalog.js")
if catalog.get('collection')=='CPE56' and '--legacy' not in sys.argv:
    args=[sys.executable,str(root/'scripts/check-cpe56-solutions.py')]
    if '--regression' in sys.argv:args.append('--regression')
    if '--native' in sys.argv:args.append('--native')
    sys.exit(subprocess.call(args))
problems=catalog.get('legacyProblems',catalog['problems']) if '--legacy' in sys.argv else catalog['problems']
fixtures={}
for p in problems:
    text=(audit/(str(p["id"])+".txt")).read_text(encoding="utf-8")
    text=re.sub(r"\n+Universidad de Valladolid OJ:[^\n]*\n+","\n",text)
    text=re.sub(r"\n[ \t]*\n(?:[ \t]*\n)+","\n\n",text)
    inp,out=re.split(r"Sample Output",re.split(r"Sample Input",text,flags=re.I)[1],flags=re.I,maxsplit=1)
    inp=inp.strip("\n")+"\n"
    out=out.strip("\n")+"\n"
    if p["id"]==11005:
        out=re.sub(r"\n(?=[0-9]+ )"," ",out)
    if p["id"]==490:
        lines=inp.rstrip("\n").splitlines()
        out="\n".join("".join(row[i] if i<len(row) else " " for row in lines[::-1]) for i in range(max(map(len,lines))))+"\n"
    fixtures[str(p["id"])]=dict(input=inp,output=out,source="UVA 原題範例")
(audit/"official-fixtures.json").write_text(json.dumps(fixtures,ensure_ascii=False,indent=2),encoding="utf-8")
if "--extract-only" in sys.argv:
    print("Prepared",len(fixtures),"official sample fixtures"); sys.exit(0)
if "--practice" in sys.argv:
    fixtures={str(p["id"]):p["sample"] for p in problems}
if "--regression" in sys.argv:
    from regression_fixtures import cases
    fixtures=cases()
    problems=[p for p in problems if str(p["id"]) in fixtures]
def quoted(s): return json.dumps(s,ensure_ascii=True)
combined=["#include <bits/stdc++.h>\nusing namespace std;\n"]
for p in problems:
    code=re.sub(r"#include[^\n]*\n","",p["code"])
    code=code.replace("int main()", "int solve()")
    pos=code.rfind("}")
    code=code[:pos]+"return 0;\n"+code[pos:]
    combined.append("namespace problem_"+str(p["id"])+" {\n"+code+"\n}\n")
driver=['int main(){ ios::sync_with_stdio(false); cin.tie(nullptr); auto oldin=cin.rdbuf(); auto oldout=cout.rdbuf(); auto flags=cout.flags(); auto precision=cout.precision();']
for p in problems:
    fixture=fixtures[str(p["id"])]
    driver.append('{istringstream source('+quoted(fixture["input"])+'); ostringstream sink; cin.rdbuf(source.rdbuf()); cout.rdbuf(sink.rdbuf()); cin.clear(); cout.clear(); cout.flags(flags);cout.precision(precision);cout.fill(\' \');')
    driver.append("problem_"+str(p["id"])+"::solve();")
    driver.append('cin.rdbuf(oldin);cout.rdbuf(oldout);cin.clear();cout.clear();cout.flags(flags);cout.precision(precision); cout<<"BEGIN:'+str(p["id"])+':\\n"<<sink.str()<<"\\nEND:'+str(p["id"])+':\\n";}')
driver.append("}")
combined.append("\n".join(driver))
code="\n".join(combined)
(audit/"combined.cpp").write_text(code,encoding="utf-8")
base=os.environ.get("CPE_TEST_URL","http://127.0.0.1:8000")
r=requests.post(base+"/api/compile",headers={"Origin":base},json={"code":code,"stdin":""},timeout=40)
r.raise_for_status(); result=r.json()
(audit/"compile-result.json").write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf-8")
if result.get("compiler_error") or result.get("status")!="0":
    print("Compilation/execution failed",result.get("status"),result.get("compiler_error"),result.get("program_error"));sys.exit(1)
actual=result.get("program_output","").replace("\r\n","\n")
def normalized(s): return "\n".join(x.rstrip() for x in s.replace("\r\n","\n").strip("\n").splitlines())
failed=[]
for p in problems:
    pid=str(p["id"])
    match=re.search(r"BEGIN:"+pid+r":\n(.*?)\nEND:"+pid+r":\n",actual,re.S)
    value=match.group(1) if match else "<missing>"
    expected=fixtures[pid]["output"]
    if normalized(value)!=normalized(expected):
        failed.append(pid)
        print("FAIL",pid,"expected:",repr(expected),"actual:",repr(value),flush=True)
print("Solution fixture groups:",len(problems)-len(failed),"/",len(problems),"passed")
sys.exit(bool(failed))

