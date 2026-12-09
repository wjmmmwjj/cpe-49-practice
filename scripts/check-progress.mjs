import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../dist/progress.js',import.meta.url),'utf8');
const clone = value => JSON.parse(JSON.stringify(value));
function server(values = {}) {
  const state = {format:'cpe49-backup-v1',store_id:'disk1',values:{'cpe49-code':{},'cpe49-done':[],'cpe49-starred':[],...values}};
  let fail = false, release = null, block = false;
  const requests = [];
  return {state,requests,setFail(value){fail=value;},blockNext(){block=true;},release(){release?.();},
    async fetch(url, args) {
      assert.equal(url,'/api/progress');
      if(fail) throw new Error('offline');
      if(args.body) {
        const data = JSON.parse(args.body); requests.push(data);
        if(block) {block=false;await new Promise(resolve=>release=resolve);}
        const v = state.values;
        for(const [key,value] of Object.entries(data.legacy||{})) {
          if(key==='cpe49-code') v[key]={...value,...v[key]};
          else if(['cpe49-done','cpe49-starred'].includes(key)) v[key]=[...new Set([...v[key],...value])];
          else if(!(key in v)) v[key]=value;
        }
        for(const op of data.operations||[]) {
          if(op.kind==='code')v['cpe49-code'][op.id]=op.value;
          if(op.kind==='input')v['cpe49-input-'+op.id]=op.value;
          if(op.kind==='current')v['cpe49-current']=op.id;
          if(op.kind==='done'||op.kind==='star') {
            const key=op.kind==='done'?'cpe49-done':'cpe49-starred';
            v[key]=v[key].filter(id=>id!==op.id);if(op.value)v[key].push(op.id);
          }
        }
      }
      return {ok:true,json:async()=>clone(state)};
    }
  };
}
async function boot(backend, storage = new Map(), hostname='127.0.0.1') {
  const elements = {}, events = {};
  const context = {
    CPE_CATALOG:{problems:[100,272,299].map(id=>({id}))},location:{hostname},
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
    document:{getElementById:id=>elements[id] ||= {textContent:'',addEventListener(){}}},
    addEventListener:(name,fn)=>events[name]=fn,fetch:backend.fetch,AbortController,
    setTimeout,clearTimeout,Date,URL,Blob,console
  };
  context.window=context;
  vm.runInNewContext(source,context);
  await context.CPEProgress.ready;
  return {api:context.CPEProgress,storage,elements,events,
    change(key,value){const previous=JSON.parse(storage.get(key)||'null');storage.set(key,JSON.stringify(value));context.CPEProgress.record(key,value,previous);}};
}
const backend=server({'cpe49-code':{'100':'// recovered'},'cpe49-done':[100,272],'cpe49-starred':[272]});
const empty = await boot(backend);
assert.equal(JSON.parse(empty.storage.get('cpe49-code'))[100],'// recovered');
assert.deepEqual(JSON.parse(empty.storage.get('cpe49-done')),[100,272]);
assert.ok(empty.elements.recordStorageStatus.textContent.includes('本機檔案'));
const oldBrowser = new Map([['cpe49-code',JSON.stringify({'100':'// old profile','299':'// kept too'})]]);
const old = await boot(backend, oldBrowser);
assert.equal(JSON.parse(old.storage.get('cpe49-code'))[100],'// recovered');
assert.equal(backend.state.values['cpe49-code'][299],'// kept too');
old.change('cpe49-starred',[]); await old.api.flush();
assert.deepEqual(backend.state.values['cpe49-starred'],[]);
await boot(backend,old.storage);
assert.deepEqual(backend.state.values['cpe49-starred'],[],'Cancelled stars must not reappear after a reload');
backend.setFail(true);
old.change('cpe49-code',{'100':'// recovered','299':'// unsent edit'}); await old.api.flush();
assert.ok(JSON.parse(old.storage.get('cpe49-pending-disk'))['code:299']);
backend.setFail(false);
const recovered = await boot(backend,old.storage);
assert.equal(backend.state.values['cpe49-code'][299],'// unsent edit','Pending writes must survive a page close/network failure');
assert.deepEqual(JSON.parse(recovered.storage.get('cpe49-pending-disk')),{});
backend.blockNext();
recovered.change('cpe49-code',{'100':'// recovered','299':'// edit one'});
const first = recovered.api.flush();
await Promise.resolve();
recovered.change('cpe49-code',{'100':'// recovered','299':'// edit two'});
backend.release(); await first; await recovered.api.flush();
assert.equal(backend.state.values['cpe49-code'][299],'// edit two','An earlier acknowledgement must not erase a later edit');
const before=backend.requests.length;
const hosted=await boot(backend,new Map(),'example.chatgpt.site');
assert.equal(backend.requests.length,before,'Hosted page must not claim local file storage');
assert.ok(hosted.elements.recordStorageStatus.textContent.includes('瀏覽器'));
console.log('Progress: disk recovery, safe migration, cancellations, queued writes, overlapping saves and hosted isolation passed.');
