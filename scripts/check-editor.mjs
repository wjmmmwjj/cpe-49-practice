import assert from "node:assert/strict";
import {createEditorState} from "../src/editor-config.js";
import {EditorSelection} from "@codemirror/state";
import {insertBracket,deleteBracketPair} from "@codemirror/autocomplete";
import {insertNewlineAndIndent,indentMore,indentLess,undo,redo,toggleComment} from "@codemirror/commands";

function target(code="", anchor=code.length, head=anchor) {
  let state=createEditorState(code,{selection:EditorSelection.single(anchor,head)});
  return { get state(){return state;}, dispatch(transaction){state=transaction.state||state.update(transaction).state;} };
}
function type(t,text) {
  const r=t.state.selection.main;
  const transaction=insertBracket(t.state,text);
  if(transaction) t.dispatch(transaction);
  else t.dispatch(t.state.update({changes:{from:r.from,to:r.to,insert:text},selection:{anchor:r.from+text.length},userEvent:"input.type"}));
}
for(const [open,close] of [["(",")"],["[","]"],["{","}"],['"','"'],["'","'"]]) {
  const t=target();
  type(t,open);
  assert.equal(t.state.doc.toString(),open+close,"Pair "+open);
  assert.equal(t.state.selection.main.head,1);
  type(t,close);
  assert.equal(t.state.doc.toString(),open+close,"Skip duplicated closing "+close);
  assert.equal(t.state.selection.main.head,2);
}
const block=target("int main() ");
type(block,"{");
assert.equal(block.state.doc.toString(),"int main() {}");
assert.equal(insertNewlineAndIndent(block),true);
assert.equal(block.state.doc.toString(),"int main() {\n    \n}");
assert.equal(block.state.doc.lineAt(block.state.selection.main.head).text,"    ");
type(block,"return 0;");
insertNewlineAndIndent(block);
assert.ok(block.state.doc.toString().includes("\n    return 0;\n    \n}"));
const wrap=target("value",0,5); type(wrap,"(");
assert.equal(wrap.state.doc.toString(),"(value)");
const pair=target(); type(pair,"(");
assert.equal(deleteBracketPair(pair),true);
assert.equal(pair.state.doc.toString(),"");
const lines=target("one\ntwo\nthree",0,7);
indentMore(lines);
assert.equal(lines.state.doc.toString(),"    one\n    two\nthree");
indentLess(lines);
assert.equal(lines.state.doc.toString(),"one\ntwo\nthree");
const quoted=target('const char* s = "hello";',20);
assert.equal(insertBracket(quoted.state,"("),null,"Do not auto-pair parentheses inside a string");
const h=target(); type(h,"(");
assert.equal(undo(h),true); assert.equal(h.state.doc.toString(),"");
assert.equal(redo(h),true); assert.equal(h.state.doc.toString(),"()");
const code=target("int n = 1;",0,10);
toggleComment(code); assert.ok(code.state.doc.toString().startsWith("//"));
toggleComment(code); assert.equal(code.state.doc.toString(),"int n = 1;");
const fresh=target("int other = 2;");
assert.equal(undo(fresh),false,"A new problem must start with fresh undo history");
const closing=target("int main() {\n    ");
type(closing,"}");
assert.equal(closing.state.doc.toString(),"int main() {\n}","Reindent a closing brace");
console.log("C++ editor: bracket/quote pairing, closing-skip, block Enter, 4-space indentation, selection wrap, paired delete, multiline indent/outdent, strings, undo/redo, and fresh history passed.");

