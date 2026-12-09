import {EditorView} from "@codemirror/view";
import {createEditorState} from "./editor-config.js";

export function attach(textarea, options = {}) {
  const host = document.getElementById("cppEditor");
  const status = document.getElementById("editorPosition");
  if (!host) return null;
  let silent = false;
  function updatePosition(state) {
    const head = state.selection.main.head;
    const line = state.doc.lineAt(head);
    let column = 1;
    for (const character of line.text.slice(0, head - line.from)) {
      column += character === "\t" ? 4 - ((column - 1) % 4) : 1;
    }
    if (status) status.textContent = "行 " + line.number + "，欄 " + column;
  }
  const callbacks = {
    onRun: options.onRun,
    onUpdate(update) {
      if (update.docChanged) {
        textarea.value = update.state.doc.toString();
        if (!silent) options.onChange?.();
      }
      if (update.docChanged || update.selectionSet) updatePosition(update.state);
    }
  };
  const view = new EditorView({parent: host, state: createEditorState(textarea.value, callbacks)});
  host.hidden = false;
  textarea.hidden = true;
  updatePosition(view.state);
  return {
    getValue() { return view.state.doc.toString(); },
    setValue(value) {
      silent = true;
      try {
        textarea.value = value;
        view.setState(createEditorState(value, callbacks));
        updatePosition(view.state);
      } finally { silent = false; }
    },
    focus() { view.focus(); },
    destroy() { view.destroy(); host.hidden = true; textarea.hidden = false; }
  };
}

