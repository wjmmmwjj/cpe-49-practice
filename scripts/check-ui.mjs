import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../dist/", import.meta.url);
const read = name => readFileSync(new URL(name, root), "utf8");
const catalogText = read("catalog.js");
const catalog = JSON.parse(catalogText.slice(catalogText.indexOf("=") + 1).trim().slice(0, -1));
const statementText = read("statements.js");
const statements = JSON.parse(statementText.slice(statementText.indexOf("=") + 1).trim().slice(0, -1));
const teachingText = read("teaching.js");
const teaching = JSON.parse(teachingText.slice(teachingText.indexOf("=") + 1).trim().slice(0, -1));
const ids = [...read("index.html").matchAll(/id="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, "HTML IDs must be unique");
const classes = () => {
  const values = new Set();
  return { add: (...v) => v.forEach(x => values.add(x)), toggle: (v, yes) => { if (yes) values.add(v); else values.delete(v); }, replace: (a,b) => {values.delete(a);values.add(b);} };
};
class Element {
  constructor() { this.value = ""; this.textContent = ""; this.hidden = false; this.disabled = false; this.style = {}; this.dataset = {}; this.children = []; this.events = {}; this.attrs = {}; this.classList = classes(); }
  addEventListener(type, handler) { (this.events[type] ||= []).push(handler); }
  async fire(type, event = {}) { for (const handler of this.events[type] || []) await handler(event); await Promise.resolve(); }
  setAttribute(k,v) { this.attrs[k] = v; }
  append(...items) { this.children.push(...items); }
  appendChild(item) { this.children.push(item); }
  replaceChildren() { this.children = []; }
  focus() {}
  scrollIntoView() {}
  setRangeText() {}
}
function boot(seed = {}, hostname = "127.0.0.1") {
  const elements = Object.fromEntries(ids.map(id => [id, new Element()]));
  const store = new Map(Object.entries(seed).map(([k,v]) => [k, JSON.stringify(v)]));
  const windowEvents = {};
  let payloads = [];
  let copied = null;
  let response = { ok: true, json: async () => ({ status: "0", program_output: catalog.problems[0].sample.output }) };
  const document = {
    getElementById: id => { assert.ok(elements[id], "Missing HTML ID: " + id); return elements[id]; },
    querySelector: () => new Element(), querySelectorAll: () => [], createElement: () => new Element(),
    documentElement: { dataset: { version: catalog.version } }, body: { dataset: {}, classList: classes() },
    addEventListener: () => {}, activeElement: { tagName: "BODY" }
  };
  const context = {
    CPE_CATALOG: catalog, CPE_STATEMENTS: statements, CPE_TEACHING: teaching, document, location: { hostname }, navigator: { onLine: false, clipboard: { writeText: async value => { copied = value; } } },
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k,v) => store.set(k,v) },
    matchMedia: () => ({matches: false}), confirm: () => true,
    showLoadError: message => { throw new Error(message); },
    addEventListener: (type, fn) => { windowEvents[type] = fn; },
    fetch: async (url, args) => {
      assert.ok(url.startsWith("/api/"), "Compiler must not call an Internet service");
      if (url === "/api/compiler") return { ok: true, json: async () => ({ mode: "local", available: true, offline: true }) };
      payloads.push(JSON.parse(args.body));
      return response;
    },
    setTimeout, clearTimeout, setInterval: () => 1, clearInterval: () => {}, AbortController,
    Date, console, URL
  };
  context.window = context;
  vm.runInNewContext(read("app.js"), context);
  assert.equal(document.body.dataset.ready, "true");
  return {elements, store, context, payloads, windowEvents, getCopied: () => copied, setResponse: r => {response = r;}};
}
const ui = boot(), e = ui.elements;
const officialList=JSON.parse(readFileSync(new URL('cpe56-source.json',import.meta.url),'utf8'));
assert.deepEqual(catalog.problems.map(p=>p.id).sort((a,b)=>a-b),officialList.problems.map(p=>p.id).sort((a,b)=>a-b),'Catalog must exactly match the official CPE56 list');
assert.equal(catalog.legacyProblems.length,49);
assert.equal(e.problemList.children.length,56);
assert.equal(e.problemSelect.children.length,56);
assert.equal(e.prevProblem.disabled,true);
for (const p of catalog.problems) {
  e.problemSelect.value = String(p.id);
  await e.problemSelect.fire("change");
  for (const id of ["problemZh","problemInput","problemOutput"]) assert.ok(e[id].textContent.trim(), p.id+" empty "+id);
  const fullStatement = statements.problems[p.id].blocks.map(part => part.text || part.sample || part.heading || "").filter(Boolean).join("\n");
  assert.ok(statements.problems[p.id].title,"missing original title "+p.id);
  for (const section of ["Input","Output","Sample Input","Sample Output"]) assert.ok(fullStatement.includes(section), p.id+" missing original "+section);
  assert.equal(e.originalStatementText.children.filter(x => x.textContent).map(x => x.textContent).join("\n"),fullStatement);
  assert.equal(e.paperProblemTitle.textContent,statements.problems[p.id].title);
  assert.equal(e.stdinArea.value,p.sample.input);
  assert.equal(e.expectedOutput.textContent,p.sample.output);
  assert.ok(e.codeArea.value.includes("int main()"));
  assert.equal(e.solutionCode.textContent,p.code);
  assert.equal(e.originalProblemLink.href,"https://onlinejudge.org/external/"+Math.floor(p.id/100)+"/"+p.id+".html");
  assert.equal(e.originalProblemLink.textContent,p.url);
}
assert.equal(e.nextProblem.disabled,true);
e.problemSelect.value=String(catalog.problems[0].id); await e.problemSelect.fire("change");
e.stdinArea.value="my input"; await e.stdinArea.fire("input");
assert.ok(e.expectedOutput.textContent.includes("自訂"));
await e.loadSampleInput.fire("click");
assert.equal(e.stdinArea.value,catalog.problems[0].sample.input);
await e.solutionToggle.fire("click"); assert.equal(e.solutionBox.hidden,false);
await e.copySolution.fire("click");
assert.equal(ui.getCopied(),catalog.problems[0].code,"Copy must include the entire source and inline comments");
assert.ok(e.copyStatus.textContent.includes("中文註解"));
await e.loadSolution.fire("click"); assert.equal(e.codeArea.value,catalog.problems[0].code);
await e.autoInput.fire("click");
await new Promise(resolve => setTimeout(resolve,0));
assert.equal(ui.payloads.length,1);
assert.equal(ui.payloads[0].stdin,catalog.problems[0].sample.input);
assert.equal(ui.payloads[0].code,catalog.problems[0].code);
assert.equal(e.compilerStatus.textContent,"正確：範例測資通過");
assert.equal(e.verdictLabel.textContent,"正確");
assert.equal(e.verdictPanel.dataset.state,"correct");
assert.equal(e.verdictPanel.hidden,false);
ui.setResponse({ok:true,json:async()=>({status:"0",program_output:"wrong\n"})});
await e.runButton.fire("click");
assert.equal(e.verdictLabel.textContent,"不正確");
assert.equal(e.verdictPanel.dataset.state,"wrong");
e.stdinArea.value="custom input"; await e.stdinArea.fire("input");
assert.equal(e.verdictPanel.hidden,true,"Editing input must clear a previous verdict");
await e.runButton.fire("click");
assert.equal(e.verdictLabel.textContent,"未判定");
await e.loadSampleInput.fire("click");
ui.setResponse({ok:true,json:async()=>({status:"1",compiler_error:"syntax error"})});
await e.runButton.fire("click");
assert.equal(e.verdictLabel.textContent,"編譯錯誤");
ui.setResponse({ok:true,json:async()=>({status:"0",program_output:catalog.problems[0].sample.output.replace(/\n/g,"\r\n")+"\r\n"})});
await e.runButton.fire("click");
assert.equal(e.verdictLabel.textContent,"正確","Windows newlines must compare correctly");
e.codeArea.value+="\n// edit"; await e.codeArea.fire("input");
assert.equal(e.verdictPanel.hidden,true,"Editing code must clear a previous verdict");
await e.examMode.fire("click"); assert.equal(e.solutionBox.hidden,true); assert.equal(e.solutionToggle.disabled,true); assert.equal(e.loadSolution.disabled,true);
await e.examMode.fire("click"); assert.equal(e.solutionToggle.disabled,false);
await e.doneToggle.fire("click"); assert.equal(e.solvedCount.textContent,"1 / 56");
e.search.value="12289"; await e.search.fire("input"); assert.equal(e.problemList.children.length,1);
const corrupt = boot({"cpe49-code":42,"cpe49-done":"bad","cpe49-input-100":9});
assert.ok(corrupt.elements.codeArea.value.includes("main"));
assert.equal(corrupt.elements.stdinArea.value,catalog.problems[0].sample.input);
const changed = catalog.legacyProblems.find(p => p.previousInput);
const priorCode = "// code saved before the example update\nint main() {}\n";
const migrated = boot({"cpe49-collection":"legacy49","cpe49-current":changed.id, "cpe49-code":{[changed.id]:priorCode}, ["cpe49-input-"+changed.id]:changed.previousInput});
assert.equal(migrated.elements.codeArea.value,priorCode,"Updating examples must preserve saved code");
assert.equal(migrated.elements.stdinArea.value,changed.sample.input);
const custom = boot({"cpe49-collection":"legacy49","cpe49-current":100, "cpe49-code":{"100":"// personal code"}, "cpe49-input-100":"custom", "cpe49-done":[100,299]});
assert.equal(custom.elements.codeArea.value,"// personal code");
assert.equal(custom.elements.stdinArea.value,"custom");
assert.equal(custom.elements.solvedCount.textContent,"2 / 49","Reordering must preserve completed problem ids");
assert.equal(custom.elements.starToggle.attrs["aria-pressed"],"false");
await custom.elements.starToggle.fire("click");
assert.deepEqual(JSON.parse(custom.store.get("cpe49-starred")),[100]);
assert.equal(custom.elements.starToggle.attrs["aria-pressed"],"true");
const starSeed = Object.fromEntries([...custom.store].map(([key,value]) => [key,JSON.parse(value)]));
const restoredStar = boot(starSeed), se = restoredStar.elements;
assert.equal(se.starToggle.attrs["aria-pressed"],"true","Star must survive a reload");
assert.equal(se.codeArea.value,"// personal code","Starring must preserve the saved draft");
assert.equal(se.stdinArea.value,"custom");
assert.equal(se.solvedCount.textContent,"2 / 49","Star must be independent of completed status");
const starIndex = catalog.legacyProblems.findIndex(p => p.id === 100);
assert.ok(se.problemList.children[starIndex].children.some(x => x.className === "problem-star"));
assert.ok(se.problemSelect.children[starIndex].textContent.startsWith("★ "));
se.problemSelect.value="299"; await se.problemSelect.fire("change");
assert.equal(se.starToggle.attrs["aria-pressed"],"false","Stars must belong to individual problems");
se.problemSelect.value="100"; await se.problemSelect.fire("change");
await se.starToggle.fire("click");
assert.deepEqual(JSON.parse(restoredStar.store.get("cpe49-starred")),[]);
assert.equal(se.starToggle.attrs["aria-pressed"],"false");
assert.ok(!se.problemList.children[starIndex].children.some(x => x.className === "problem-star"));
assert.ok(!boot({"cpe49-starred":"bad"}).elements.starToggle.textContent.startsWith("★"));
assert.equal(boot({"cpe49-collection":"legacy49","cpe49-current":100,"cpe49-starred":[100,100,999999]}).elements.starToggle.attrs["aria-pressed"],"true");
const stale = boot({"cpe49-collection":"legacy49","cpe49-current":100,"cpe49-code":{"100":"// original"}});
stale.store.set("cpe49-code",JSON.stringify({"100":"// newer from another tab","299":"// another problem"}));
stale.windowEvents.pagehide();
assert.equal(JSON.parse(stale.store.get("cpe49-code"))[100],"// newer from another tab","Closing an unchanged stale tab must not overwrite newer code");
stale.elements.codeArea.value="// intentional edit";
await stale.elements.codeArea.fire("input");
assert.equal(JSON.parse(stale.store.get("cpe49-code"))[299],"// another problem","Editing must preserve other problem drafts");
stale.store.set("cpe49-starred",JSON.stringify([272]));
await stale.elements.starToggle.fire("click");
assert.deepEqual(JSON.parse(stale.store.get("cpe49-starred")),[272,100],"Star toggles must preserve other-tab stars");
stale.store.set("cpe49-done",JSON.stringify([299]));
await stale.elements.doneToggle.fire("click");
assert.deepEqual(JSON.parse(stale.store.get("cpe49-done")),[299,100]);
const hosted = boot({},"cpe-49-practice.edgyvale16.chatgpt.site");
assert.equal(hosted.elements.runButton.disabled,true);
assert.equal(hosted.elements.localCompilerHelp.hidden,false);
assert.equal(hosted.payloads.length,0);
const edition=boot({'cpe49-code':{'10019':'// old private draft'},'cpe49-done':[10019,272,10035],'cpe49-starred':[10019,272],'cpe49-input-10019':'my old input'});
assert.equal(edition.elements.solvedCount.textContent,'2 / 56','Only shared solved problems count toward the new collection');
edition.elements.collectionSelect.value='legacy49'; await edition.elements.collectionSelect.fire('change');
assert.equal(edition.elements.problemSelect.children.length,49);
assert.equal(edition.elements.solvedCount.textContent,'3 / 49');
edition.elements.problemSelect.value='10019';await edition.elements.problemSelect.fire('change');
assert.equal(edition.elements.codeArea.value,'// old private draft');
assert.equal(edition.elements.stdinArea.value,'my old input');
assert.equal(edition.elements.starToggle.attrs['aria-pressed'],'true');
edition.elements.collectionSelect.value='cpe56';await edition.elements.collectionSelect.fire('change');
assert.equal(edition.elements.problemSelect.children.length,56);
assert.equal(JSON.parse(edition.store.get('cpe49-code'))['10019'],'// old private draft');
assert.deepEqual(JSON.parse(edition.store.get('cpe49-starred')),[10019,272]);
console.log("UI: all 56 new problems and legacy records, samples, persistence, migration, compile actions, search, and exam mode passed.");

async function worker(invalid = false) {
  const events = {}, map = new Map(), messages = [];
  let offline = false, skipped = false;
  const cache = { put: async (key,r) => map.set(typeof key === "string" ? key : key.url,r.clone()), match: async key => map.get(typeof key === "string" ? key : key.url)?.clone() };
  const keys = new Set(["cpe49-practice-v5","other-app"]);
  const caches = { open: async name => {keys.add(name);return cache;}, keys:async()=>[...keys], delete:async name=>keys.delete(name) };
  const self = { registration:{scope:"https://test.local/"},location:{origin:"https://test.local"},addEventListener:(type,fn)=>events[type]=fn,
    skipWaiting:async()=>{skipped=true;},clients:{claim:async()=>{},matchAll:async()=>[{postMessage:x=>messages.push(x)}]} };
  const context={self,caches,URL,Request,Response,Boolean,Promise,fetch:async request=>{
    if(offline)throw new Error("offline");
    const url=typeof request==="string"?request:request.url;
    const type = url.includes(".js?")&&!invalid ? "application/javascript" : url.includes(".css?")?"text/css":"text/html";
    return new Response(url.endsWith("index.html")?"MATCHED HTML":"VERSIONED ASSET",{headers:{"content-type":type}});
  }};
  vm.runInNewContext(read("service-worker.js"),context);
  const fire=async(type,extra={})=>{let result;events[type]({...extra,waitUntil:p=>result=p,respondWith:p=>result=p});return await result;};
  return {fire,map,keys,messages,get skipped(){return skipped;},offline:()=>{offline=true;}};
}
const sw=await worker();
await sw.fire("install"); assert.equal(sw.skipped,true); assert.equal(sw.map.size,38);
await sw.fire("activate"); assert.equal(sw.keys.has("cpe49-practice-v5"),false); assert.equal(sw.keys.has("other-app"),true);
assert.equal(sw.messages[0].version,catalog.version);
sw.offline();
const offlineResponse=await sw.fire("fetch",{request:{method:"GET",mode:"navigate",url:"https://test.local/"}});
assert.equal(await offlineResponse.text(),"MATCHED HTML");
const asset=await sw.fire("fetch",{request:{method:"GET",mode:"cors",url:"https://test.local/catalog.js?v="+catalog.version}});
assert.equal(await asset.text(),"VERSIONED ASSET");
const bad=await worker(true);
await assert.rejects(bad.fire("install"),/Incomplete/); assert.equal(bad.skipped,false);
console.log("Offline cache: matching versions, offline HTML/assets, old-cache cleanup, and failed-install protection passed.");

