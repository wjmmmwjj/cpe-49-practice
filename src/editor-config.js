import {EditorState} from "@codemirror/state";
import {EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightActiveLine, drawSelection, dropCursor, rectangularSelection} from "@codemirror/view";
import {history, historyKeymap, defaultKeymap, indentWithTab} from "@codemirror/commands";
import {closeBrackets, closeBracketsKeymap} from "@codemirror/autocomplete";
import {indentUnit, indentOnInput, bracketMatching, HighlightStyle, syntaxHighlighting, foldGutter} from "@codemirror/language";
import {cpp} from "@codemirror/lang-cpp";
import {tags} from "@lezer/highlight";

export const INDENT = "    ";
const highlight = HighlightStyle.define([
  {tag: tags.keyword, color: "#c9a0e7"},
  {tag: [tags.typeName, tags.className], color: "#8bc5ff"},
  {tag: [tags.string, tags.character], color: "#bdd99b"},
  {tag: [tags.number, tags.bool], color: "#f4bd7d"},
  {tag: tags.comment, color: "#7e929d", fontStyle: "italic"},
  {tag: tags.meta, color: "#75d6b2"},
  {tag: [tags.operator, tags.punctuation], color: "#b5d6dd"}
]);
const theme = EditorView.theme({
  "&": {height: "100%", color: "#d9e5e9", backgroundColor: "#0e171f", fontSize: "14px"},
  "&.cm-focused": {outline: "none"},
  ".cm-scroller": {fontFamily: '"Cascadia Code", Consolas, monospace', lineHeight: "1.65", overflow: "auto"},
  ".cm-content": {padding: "12px 0", caretColor: "#e1f7ec", minHeight: "100%"},
  ".cm-line": {padding: "0 12px"},
  ".cm-gutters": {backgroundColor: "#101a22", color: "#657d8b", border: "none", borderRight: "1px solid #253541", userSelect: "none"},
  ".cm-lineNumbers .cm-gutterElement": {minWidth: "30px", padding: "0 7px"},
  ".cm-activeLineGutter": {color: "#9cdbc0", backgroundColor: "#183027"},
  ".cm-activeLine": {backgroundColor: "#172b2c66"},
  ".cm-cursor": {borderLeftColor: "#c0efd9"},
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": {backgroundColor: "#365b75 !important"},
  ".cm-matchingBracket": {backgroundColor: "#2e6455", color: "#baffdd", outline: "1px solid #7acaaa"},
  ".cm-nonmatchingBracket": {backgroundColor: "#74363f", color: "#ffd5d5"},
  ".cm-foldPlaceholder": {backgroundColor: "#223d35", color: "#bde4d0", borderColor: "#386554"},
  ".cm-tooltip": {backgroundColor: "#182b35", color: "#d9e5e9", border: "1px solid #42616b"},
  ".cm-panels": {backgroundColor: "#15242d", color: "#c7d8dd"}
}, {dark: true});

export function createEditorState(code, options = {}) {
  return EditorState.create({
    doc: code,
    selection: options.selection,
    extensions: [
      lineNumbers(), foldGutter(), highlightActiveLineGutter(), highlightActiveLine(),
      drawSelection(), dropCursor(), rectangularSelection(), history(),
      indentOnInput(), bracketMatching(), closeBrackets(),
      syntaxHighlighting(highlight), cpp(),
      indentUnit.of(INDENT), EditorState.tabSize.of(4),
      keymap.of([
        {key: "Ctrl-Enter", mac: "Cmd-Enter", run: () => { options.onRun?.(); return true; }},
        indentWithTab, ...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap
      ]),
      EditorView.contentAttributes.of({
        "aria-label": "C++ 程式碼編輯區", "aria-multiline": "true", role: "textbox",
        id: "cppEditorInput", spellcheck: "false", autocorrect: "off", autocapitalize: "off"
      }),
      EditorView.updateListener.of(update => options.onUpdate?.(update)),
      theme
    ]
  });
}

