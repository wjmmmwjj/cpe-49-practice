(function () {
  "use strict";
  // Keep the original cpe49-* keys so upgrading the collection never resets old records.
  const local = ["127.0.0.1", "localhost"].includes(location.hostname);
  const validIds = new Set([...(window.CPE_CATALOG?.problems || []), ...(window.CPE_CATALOG?.legacyProblems || [])].map(p => p.id));
  const pendingKey = "cpe49-pending-disk";
  let pending = read(pendingKey);
  if (!pending || typeof pending !== "object" || Array.isArray(pending)) pending = {};
  let serial = Date.now();
  let timer = null;
  let inFlight = null;
  let connected = false;
  let message = local ? "正在讀取本機學習紀錄…" : "紀錄儲存在此瀏覽器，可匯出備份";

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (_) { return null; }
  }
  function put(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function snapshot() {
    const values = {};
    ["cpe49-code", "cpe49-done", "cpe49-starred", "cpe49-current", "cpe49-collection"].concat(
      Array.from(validIds, id => "cpe49-input-" + id)
    ).forEach(key => { const value = read(key); if (value !== null) values[key] = value; });
    return values;
  }
  function showStatus() {
    const text = local ? (Object.keys(pending).length ? "已存瀏覽器，等待寫入本機檔案" : message) : message;
    const status = document.getElementById("recordStorageStatus");
    if (status) {
      const done = read("cpe49-done"), stars = read("cpe49-starred");
      status.textContent = "全部紀錄（含舊版）：完成 " + (Array.isArray(done) ? done.length : 0) + " 題 · ★ " + (Array.isArray(stars) ? stars.length : 0) + " 題 · " + text;
    }
    const save = document.getElementById("saveStatus");
    if (save) save.textContent = text;
  }
  async function request(data) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch("/api/progress", {
        method: data ? "POST" : "GET", cache: "no-store", signal: controller.signal,
        ...(data ? {headers: {"Content-Type": "application/json"}, body: JSON.stringify(data), keepalive: true} : {})
      });
      const result = await response.json();
      if (!response.ok || result.format !== "cpe49-backup-v1" || !result.values || !result.store_id) {
        throw new Error(result.message || "本機備份服務尚未更新");
      }
      return result;
    } finally { clearTimeout(timeout); }
  }
  function hydrate(state) {
    Object.entries(state.values).forEach(([key, value]) => put(key, value));
    put("cpe49-linked-disk", state.store_id);
  }
  async function sendPending() {
    const batch = {...pending};
    if (!Object.keys(batch).length) return null;
    const result = await request({operations: Object.values(batch).map(entry => entry.operation)});
    Object.entries(batch).forEach(([key, entry]) => {
      if (pending[key]?.token === entry.token) delete pending[key];
    });
    put(pendingKey, pending);
    return result;
  }
  async function flush() {
    if (!local) return;
    if (inFlight) return inFlight;
    clearTimeout(timer);
    if (!Object.keys(pending).length) return;
    inFlight = (async () => {
      try {
        await sendPending();
        connected = true;
        message = "已自動儲存至本機檔案（學習紀錄資料夾）";
      } catch (_) {
        connected = false;
        message = "本機檔案尚未儲存，請重新啟動批次檔；瀏覽器紀錄仍保留";
      } finally { inFlight = null; showStatus(); }
      if (connected && Object.keys(pending).length) timer = setTimeout(flush, 250);
    })();
    return inFlight;
  }
  function enqueue(kind, id, value) {
    if (!local || !validIds.has(id)) return;
    pending[kind + ":" + id] = {token: ++serial, operation: {kind, id, value}};
  }
  function record(key, value, previous) {
    if (!local) return;
    if (key === "cpe49-code") {
      Object.entries(value).forEach(([id, code]) => {
        if (code !== previous?.[id]) enqueue("code", Number(id), code);
      });
    } else if (key === "cpe49-done" || key === "cpe49-starred") {
      const before = new Set(Array.isArray(previous) ? previous : []), after = new Set(value);
      new Set([...before, ...after]).forEach(id => {
        if (before.has(id) !== after.has(id)) enqueue(key === "cpe49-done" ? "done" : "star", id, after.has(id));
      });
    } else if (key.startsWith("cpe49-input-") && value !== previous) {
      enqueue("input", Number(key.slice(12)), value);
    } else if (key === "cpe49-current" && value !== previous) {
      enqueue("current", value, value);
    } else if (key === "cpe49-collection" && value !== previous) {
      enqueue("collection", window.CPE_CATALOG.problems[0].id, value);
    }
    put(pendingKey, pending);
    clearTimeout(timer);
    timer = setTimeout(flush, 500);
    showStatus();
  }
  async function initialize() {
    showStatus();
    if (!local) return;
    try {
      let state = await request();
      if (read("cpe49-linked-disk") !== state.store_id) state = await request({legacy: snapshot()});
      const changed = await sendPending();
      if (changed) state = changed;
      hydrate(state);
      connected = true;
      message = "已自動儲存至本機檔案（學習紀錄資料夾）";
    } catch (_) {
      connected = false;
      message = "本機備份尚未連線；目前保留瀏覽器紀錄，請重新啟動批次檔";
    }
    showStatus();
  }
  function exportBackup() {
    const data = {format: "cpe49-backup-v1", exported_at: new Date().toISOString(), values: snapshot()};
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: "application/json"}));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "CPE學習紀錄-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  document.getElementById("exportRecords").addEventListener("click", exportBackup);
  document.getElementById("importRecords").addEventListener("click", () => document.getElementById("recordsFile").click());
  document.getElementById("recordsFile").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 32 * 1024 * 1024) throw new Error("備份檔案過大");
      const data = JSON.parse(await file.text());
      if (data.format !== "cpe49-backup-v1" || !data.values || typeof data.values !== "object") throw new Error("備份格式不正確");
      if (!local) throw new Error("請在批次檔開啟的本機版匯入，現有紀錄會先自動備份");
      await flush();
      if (Object.keys(pending).length) throw new Error("尚有紀錄未寫入本機，請先重新啟動批次檔");
      hydrate(await request({legacy: data.values}));
      location.reload();
    } catch (error) {
      document.getElementById("recordStorageStatus").textContent = "未匯入：" + error.message;
    }
    event.target.value = "";
  });
  window.addEventListener("online", flush);
  window.addEventListener("focus", flush);
  window.addEventListener("pagehide", flush);
  window.CPEProgress = {ready: initialize(), record, flush, status: showStatus};
})();
