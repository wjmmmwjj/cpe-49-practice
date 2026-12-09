(function () {
  "use strict";
  const dictionary = window.CPE_DICTIONARY || { entries: {}, forms: {} };
  const own = function (object, key) { return Object.prototype.hasOwnProperty.call(object, key); };

  function normalise(text) {
    const word = String(text || "").trim().replace(/[’‘]/g, "'").replace(/[‐‑–]/g, "-")
      .replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    return /^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(word) && word.length <= 64 ? word.toLowerCase() : "";
  }

  function find(text) {
    const word = normalise(text);
    if (!word) return null;
    const candidates = [word];
    if (own(dictionary.forms, word)) candidates.push(dictionary.forms[word]);
    if (word.endsWith("'s")) candidates.push(word.slice(0, -2));
    if (word.endsWith("ies")) candidates.push(word.slice(0, -3) + "y");
    if (word.endsWith("ing")) {
      const stem = word.slice(0, -3);
      candidates.push(stem, stem + "e");
      if (stem.length > 2 && stem.endsWith(stem.slice(-1).repeat(2))) candidates.push(stem.slice(0, -1));
    }
    if (word.endsWith("ed")) candidates.push(word.slice(0, -2), word.slice(0, -1));
    if (word.endsWith("es")) candidates.push(word.slice(0, -2), word.slice(0, -1));
    if (word.endsWith("s")) candidates.push(word.slice(0, -1));
    const lemma = candidates.find(function (candidate) { return own(dictionary.entries, candidate); });
    if (lemma) return { word: word, lemma: lemma, meaning: dictionary.entries[lemma], found: true };
    if (word.includes("-")) {
      const parts = word.split("-").map(find);
      if (parts.every(function (part) { return part && part.found; })) {
        return { word: word, lemma: word, meaning: parts.map(function (part) { return part.word + "：" + part.meaning; }).join("\n"), found: true };
      }
    }
    return { word: word, lemma: word, meaning: "離線字典暫無這個單字，請確認是否完整反白。", found: false };
  }

  const paper = document.querySelector(".english-paper");
  const popup = document.getElementById("wordPopup");
  let currentKey = "";
  let dismissedKey = "";
  let selectionTimer = null;
  function hide() {
    if (popup) popup.hidden = true;
    currentKey = "";
  }
  window.CPEWordLookup = Object.freeze({ find: find, normalise: normalise, hide: hide });
  if (!paper || !popup) return;

  function showSelection() {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) { hide(); return; }
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount !== 1) { hide(); return; }
    const range = selection.getRangeAt(0);
    if (!paper.contains(range.startContainer) || !paper.contains(range.endContainer)) { hide(); return; }
    const selectedText = selection.toString().trim();
    const result = find(selectedText);
    if (!result) { hide(); return; }
    const rect = range.getBoundingClientRect();
    if (!rect.width && !rect.height) { hide(); return; }
    const key = result.word + ":" + range.startOffset + ":" + range.endOffset;
    if (key === dismissedKey) return;
    currentKey = key;
    document.getElementById("selectedWord").textContent = selectedText;
    document.getElementById("wordMeaning").textContent = result.meaning;
    const base = document.getElementById("wordBase");
    base.hidden = result.lemma === result.word;
    base.textContent = result.lemma === result.word ? "" : "原形：" + result.lemma;
    popup.hidden = false;
    popup.dataset.word = result.word;
    const popupRect = popup.getBoundingClientRect();
    const width = window.innerWidth || document.documentElement.clientWidth;
    const height = window.innerHeight || document.documentElement.clientHeight;
    const left = Math.max(10, Math.min(rect.left, width - popupRect.width - 10));
    const below = rect.bottom + 8;
    const top = below + popupRect.height <= height - 10 ? below : Math.max(10, rect.top - popupRect.height - 8);
    popup.style.left = left + "px";
    popup.style.top = top + "px";
  }

  document.addEventListener("selectionchange", function () {
    clearTimeout(selectionTimer);
    selectionTimer = setTimeout(showSelection, 100);
  });
  document.addEventListener("pointerup", function (event) {
    if (popup.contains(event.target)) return;
    if (!paper.contains(event.target)) { hide(); return; }
    dismissedKey = "";
    showSelection();
  });
  document.addEventListener("pointerdown", function (event) {
    if (!paper.contains(event.target) && !popup.contains(event.target)) hide();
  });
  popup.addEventListener("pointerdown", function (event) {
    // Keep the reader's selection and copy shortcuts intact while using the popup.
    event.preventDefault();
  });
  document.getElementById("closeWordPopup").addEventListener("click", function () {
    dismissedKey = currentKey;
    hide();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { dismissedKey = currentKey; hide(); }
  });
  document.addEventListener("scroll", function (event) {
    if (!popup.contains(event.target)) hide();
  }, true);
  window.addEventListener("resize", showSelection);
})();

