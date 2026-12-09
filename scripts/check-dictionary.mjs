import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const root=new URL("../dist/",import.meta.url);
const read=name=>readFileSync(new URL(name,root),"utf8");
const entries={};
function element(id,scope="popup"){
 const node={id,scope,hidden:true,dataset:{},style:{},textContent:"",events:{},
  addEventListener(type,fn){this.events[type]=fn;},
  contains(other){return other===this||(scope==="popup"&&other?.scope==="popup");},
  getBoundingClientRect(){return {width:Math.min(320,context.innerWidth-20),height:170};}
 };
 return node;
}
for(const id of ["wordPopup","selectedWord","wordMeaning","wordBase","closeWordPopup"]) entries[id]=element(id);
const paper=element("paper","paper");
paper.contains=node=>node?.scope==="paper";
const events={};
let selected=null;
const context={
 document:{querySelector:()=>paper,getElementById:id=>entries[id],documentElement:{clientWidth:1024,clientHeight:768},
  addEventListener:(type,fn)=>{events[type]=fn;}},
 innerWidth:1024,innerHeight:768,
 getSelection:()=>selected, addEventListener:(type,fn)=>{events["window:"+type]=fn;},
 setTimeout,clearTimeout,
 fetch:()=>{throw new Error("Offline lookup must not use the network");}
};
context.window=context;
vm.runInNewContext(read("dictionary.js"),context);
vm.runInNewContext(read("word-lookup.js"),context);
const lookup=context.CPEWordLookup;
for(const [word,meaning] of [["integer","整數"],["INTEGER","整數"],["integers","整數"],["input","輸入"],["string","字串"],["non-negative","非負"],["Fibonacci","費"],["emirp","反質數"],["EOF","輸入結束"]]){
 assert.ok(lookup.find(word).meaning.includes(meaning),word);
}
assert.equal(lookup.normalise(' "INTEGER," '),"integer");
assert.equal(lookup.normalise("two words"),"");
assert.equal(lookup.find("1234"),null);
assert.equal(lookup.find("robot's").lemma,"robot");
assert.equal(lookup.find("nonsenseqwertyzzzz").found,false);
const catalogText=read("catalog.js");
const catalog=JSON.parse(catalogText.slice(catalogText.indexOf("=")+1).trim().slice(0,-1));
const statementText=read("statements.js");
const statements=JSON.parse(statementText.slice(statementText.indexOf("=")+1).trim().slice(0,-1));
let words=new Set();
for(const p of [...catalog.problems,...(catalog.legacyProblems||[])]){
 const text=[p.title,...statements.problems[p.id].blocks.map(b=>b.text||b.sample||b.heading||""),p.sample.input,p.sample.output].join(" ");
 for(const word of text.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g)||[]) words.add(word);
}
for(const word of words) assert.ok(lookup.find(word)?.found,"Uncovered problem word: "+word);
function select(text,startScope="paper",endScope=startScope,box={left:920,top:650,bottom:670,width:60,height:20}){
 selected={isCollapsed:false,rangeCount:1,toString:()=>text,
  getRangeAt:()=>({startContainer:{scope:startScope},endContainer:{scope:endScope},startOffset:0,endOffset:text.length,getBoundingClientRect:()=>box})};
 events.pointerup({target:{scope:"paper"}});
}
select("integer");
assert.equal(entries.wordPopup.hidden,false);
assert.equal(entries.selectedWord.textContent,"integer");
assert.ok(entries.wordMeaning.textContent.includes("整數"));
assert.ok(Number.parseFloat(entries.wordPopup.style.left)+320<=context.innerWidth-10);
assert.ok(Number.parseFloat(entries.wordPopup.style.top)+170<=context.innerHeight-10);
events.keydown({key:"Escape"}); assert.equal(entries.wordPopup.hidden,true);
select("integers"); assert.equal(entries.wordPopup.hidden,false);
entries.closeWordPopup.events.click(); assert.equal(entries.wordPopup.hidden,true);
select("two words"); assert.equal(entries.wordPopup.hidden,true);
select("string","code"); assert.equal(entries.wordPopup.hidden,true);
select("string","paper","code"); assert.equal(entries.wordPopup.hidden,true);
select("input"); assert.equal(entries.wordPopup.hidden,false);
events.pointerdown({target:{scope:"code"}}); assert.equal(entries.wordPopup.hidden,true);
events.pointerup({target:{scope:"code"}}); assert.equal(entries.wordPopup.hidden,true);
context.document.activeElement={tagName:"TEXTAREA"};
select("integer"); assert.equal(entries.wordPopup.hidden,true);
context.document.activeElement={tagName:"BODY"};
context.innerWidth=320;context.innerHeight=600;
select("integer","paper","paper",{left:290,top:570,bottom:590,width:20,height:20});
assert.ok(Number.parseFloat(entries.wordPopup.style.left)>=10);
assert.ok(Number.parseFloat(entries.wordPopup.style.left)+300<=320);
events.scroll({target:paper}); assert.equal(entries.wordPopup.hidden,true);
console.log("Offline dictionary:",Object.keys(context.CPE_DICTIONARY.entries).length,"entries;",words.size,"displayed word forms covered.");
console.log("Selection: word/inflection/case/unknown lookup, scope, dismissal, and mobile positioning passed without network.");

