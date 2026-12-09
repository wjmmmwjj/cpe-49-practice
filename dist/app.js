(function () {
  "use strict";
  function initializeApp() {
  const catalog = window.CPE_CATALOG;
  if (!catalog || catalog.version !== document.documentElement.dataset.version || !Array.isArray(catalog.problems) || catalog.problems.length !== 56) {
    window.showLoadError("題庫版本未載入完整，請按重新載入。");
    return;
  }
  const allProblems = [...catalog.problems, ...(catalog.legacyProblems || [])];
  let problems = readStore("cpe49-collection") === "legacy49" ? catalog.legacyProblems : catalog.problems;
  const lessons = window.CPE_TEACHING;
  if (!lessons || lessons.version !== catalog.version || !lessons.problems || allProblems.some(p => !lessons.problems[p.id])) {
    window.showLoadError("逐題教學未載入完整，請按重新載入。");
    return;
  }
  const originalStatements = window.CPE_STATEMENTS;
  if (!originalStatements || originalStatements.version !== catalog.version || !originalStatements.problems || allProblems.some(p => !originalStatements.problems[p.id])) {
    window.showLoadError("英文原始題面未載入完整，請按重新載入。");
    return;
  }
  const byId = new Map(allProblems.map(function (p) { return [p.id, p]; }));
  const el = function (id) { return document.getElementById(id); };
  const list = el("problemList");
  const search = el("search");
  const codeArea = el("codeArea");
  const stdinArea = el("stdinArea");
  const output = el("output");
  const outputDot = document.querySelector(".output-dot");
  const solutionBox = el("solutionBox");
  let current = 0;
  let solutionVisible = false;
  let examActive = false;
  let secondsLeft = 3 * 60 * 60;
  let timerHandle = null;
  let savedCodes = readStore("cpe49-code") || {};
  let doneIds = readStore("cpe49-done") || [];
  let starredIds = readStore("cpe49-starred") || [];
  if (typeof savedCodes !== "object" || Array.isArray(savedCodes)) savedCodes = {};
  doneIds = Array.isArray(doneIds) ? Array.from(new Set(doneIds.filter(function (id) { return byId.has(id); }))) : [];
  starredIds = Array.isArray(starredIds) ? Array.from(new Set(starredIds.filter(function (id) { return byId.has(id); }))) : [];
  let running = false;
  let runGeneration = 0;
  let activeController = null;
  let timerDeadline = null;
  const localRuntime = ["127.0.0.1", "localhost"].includes(window.location.hostname);
  let compilerReady = false;
  let compilerProbe = null;
  let lastJudged = null;
  let baselineCode = "";
  let baselineInput = "";
  const editorApi = window.CPEEditor ? window.CPEEditor.attach(codeArea, { onChange: saveCode, onRun: runCode }) : null;
  function setCode(value) {
    codeArea.value = value;
    if (editorApi) editorApi.setValue(value);
  }

  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); }
    catch (e) { return null; }
  }
  function writeStore(key, value) {
    try {
      const previous = readStore(key);
      localStorage.setItem(key, JSON.stringify(value));
      if (window.CPEProgress) window.CPEProgress.record(key, value, previous);
      return true;
    }
    catch (e) { el("saveStatus").textContent = "無法儲存，請檢查瀏覽器儲存空間"; return false; }
  }
  function fillLessonList(id, values) {
    const target = el(id);
    target.replaceChildren();
    values.forEach(function (value) {
      const item = document.createElement("li");
      item.textContent = value;
      target.appendChild(item);
    });
  }
  function renderLesson(p) {
    const lesson = lessons.problems[p.id];
    el("lessonGoal").textContent = lesson.goal;
    fillLessonList("lessonInput", lesson.input);
    fillLessonList("lessonOutput", lesson.output);
    el("lessonWalkthrough").textContent = lesson.walkthrough;
    fillLessonList("lessonPlan", lesson.steps);
  }
  function starterCode() {
    return "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    // 在這裡開始寫程式\n    return 0;\n}\n";
  }
  function updateProgress() {
    const solved = problems.filter(p => doneIds.includes(p.id)).length;
    el("solvedCount").textContent = solved + " / " + problems.length;
    el("progressText").textContent = "完成進度 " + Math.round(solved * 100 / problems.length) + "%";
    el("progressBar").style.width = (solved * 100 / problems.length) + "%";
  }
  function renderList() {
    const q = search.value.trim().toLocaleLowerCase();
    const filtered = problems.map(function (p, index) { return { problem: p, index: index }; })
      .filter(function (item) {
        const p = item.problem;
        return !q || String(p.id).includes(q) || (p.cpeCode || "").toLowerCase().includes(q) || p.title.toLocaleLowerCase().includes(q) || p.zh.toLocaleLowerCase().includes(q);
      });
    list.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty-list";
      empty.textContent = "沒有符合的題目";
      list.appendChild(empty);
      return;
    }
    filtered.forEach(function (item) {
      const p = item.problem;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "problem-item" + (item.index === current ? " active" : "") + (doneIds.includes(p.id) ? " done" : "");
      button.setAttribute("aria-current", item.index === current ? "page" : "false");
      const no = document.createElement("span");
      no.className = "mini-id";
      no.textContent = String(p.id);
      const title = document.createElement("span");
      title.className = "problem-name";
      title.textContent = p.title;
      const level = document.createElement("span");
      level.className = "problem-level";
      level.textContent = p.practiceRank + " · " + p.practiceLevel;
      title.appendChild(level);
      button.title = "建議練習順序 " + p.practiceRank + " / " + problems.length + " · " + p.practiceLevel + " · UVA " + p.id + (p.cpeCode ? " · " + p.cpeCode : "");
      button.append(no, title);
      if (starredIds.includes(p.id)) {
        const star = document.createElement("span");
        star.className = "problem-star";
        star.textContent = "★";
        star.setAttribute("aria-label", "不太熟");
        button.appendChild(star);
      }
      if (doneIds.includes(p.id)) {
        const check = document.createElement("span");
        check.className = "solved-check";
        check.textContent = "✓";
        check.setAttribute("aria-label", "已完成");
        button.appendChild(check);
      }
      button.addEventListener("click", function () { selectProblem(item.index); });
      list.appendChild(button);
    });
  }
  function setOutput(text, state) {
    el("verdictPanel").hidden = true;
    lastJudged = null;
    output.textContent = text;
    output.classList.toggle("error", state === "bad");
    outputDot.classList.toggle("good", state === "good");
    outputDot.classList.toggle("bad", state === "bad");
  }
  function setVerdict(state, label, detail) {
    const panel = el("verdictPanel");
    panel.dataset.state = state;
    el("verdictLabel").textContent = label;
    el("verdictDetail").textContent = detail;
    panel.hidden = false;
  }
  function setMobileView(view) {
    document.body.dataset.view = view;
    document.querySelectorAll(".mobile-tab").forEach(function (tab) {
      const active = tab.dataset.view === view;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }
  function renderProblem(index) {
    if (window.CPEWordLookup) window.CPEWordLookup.hide();
    const p = problems[index];
    if (!p) return;
    savedCodes = readStore("cpe49-code") || {};
    if (typeof savedCodes !== "object" || Array.isArray(savedCodes)) savedCodes = {};
    current = index;
    if (activeController) activeController.abort();
    runGeneration++;
    el("problemId").textContent = "UVA " + p.id;
    el("problemTitle").textContent = p.title;
    el("practiceDifficulty").textContent = "練習 " + p.practiceRank + " / " + problems.length + " · " + p.practiceLevel + (p.category ? " · " + p.category + " · " + p.cpeCode : "");
    el("originalProblemLink").href = p.url;
    el("originalProblemLink").textContent = p.url;
    el("originalProblemLink").setAttribute("aria-label", "開啟 UVA " + p.id + " 原始題目（新分頁）");
    el("uvaLogo").src = originalStatements.logo;
    el("paperProblemId").textContent = String(p.id);
    el("paperProblemTitle").textContent = originalStatements.problems[p.id].title;
    el("problemSelect").value = String(p.id);
    writeStore("cpe49-current", p.id);
    const statement = el("originalStatementText");
    statement.replaceChildren();
    (originalStatements.problems[p.id].blocks || []).forEach(function (part) {
      if (typeof part.text === "string") {
        const paragraph = document.createElement("p");
        paragraph.className = "original-statement-block";
        paragraph.textContent = part.text;
        statement.appendChild(paragraph);
      } else if (typeof part.heading === "string") {
        const heading = document.createElement("h3");
        heading.className = "original-statement-heading";
        heading.textContent = part.heading;
        statement.appendChild(heading);
      } else if (typeof part.sample === "string") {
        const sample = document.createElement("pre");
        sample.className = "original-statement-sample";
        sample.textContent = part.sample;
        statement.appendChild(sample);
      } else if (typeof part.image === "string") {
        const figure = document.createElement("img");
        figure.className = "original-statement-figure";
        figure.src = part.image;
        figure.alt = "Original UVa problem figure";
        figure.loading = "lazy";
        statement.appendChild(figure);
      }
    });
    el("problemZh").textContent = p.zh;
    el("problemInput").textContent = p.input;
    el("problemOutput").textContent = p.output;
    el("problemIdea").textContent = p.idea;
    el("solutionCode").textContent = p.code;
    renderLesson(p);
    updateStarControl();
    el("doneToggle").setAttribute("aria-pressed", doneIds.includes(p.id) ? "true" : "false");
    el("doneToggle").textContent = doneIds.includes(p.id) ? "已完成 ✓" : "標記完成";
    el("doneToggle").title = "完成狀態會自動保存在此瀏覽器，重新開啟仍會保留";
    el("prevProblem").disabled = index === 0;
    el("nextProblem").disabled = index === problems.length - 1;
    const stored = savedCodes[p.id];
    setCode(typeof stored === "string" ? stored : starterCode());
    baselineCode = codeArea.value;
    let savedInput = readStore("cpe49-input-" + p.id);
    if (p.previousInput && savedInput === p.previousInput) {
      savedInput = p.sample.input;
      writeStore("cpe49-input-" + p.id, savedInput);
    }
    stdinArea.value = typeof savedInput === "string" ? savedInput : p.sample.input;
    baselineInput = stdinArea.value;
    updateExpectedOutput();
    solutionVisible = !examActive;
    solutionBox.hidden = examActive;
    el("copyStatus").textContent = "";
    el("copySolution").textContent = "複製範例程式（含註解）";
    el("copySolution").disabled = examActive;
    el("solutionToggle").textContent = examActive ? "模擬考中" : "查看範例程式";
    el("solutionToggle").disabled = examActive;
    el("loadSolution").disabled = examActive;
    el("loadSolution").style.display = examActive ? "none" : "";
    el("loadSolution").disabled = examActive;
    setOutput("執行結果會顯示在這裡。", "");
    renderList();
    updateProgress();
  }
  function selectProblem(index) {
    saveCode();
    renderProblem((index + problems.length) % problems.length);
    if (window.matchMedia("(max-width: 940px)").matches) setMobileView("question");
  }
  function toggleDone() {
    const id = problems[current].id;
    const latestDone = readStore("cpe49-done");
    doneIds = Array.isArray(latestDone) ? latestDone.filter(x => byId.has(x)) : [];
    if (doneIds.includes(id)) doneIds = doneIds.filter(function (x) { return x !== id; });
    else doneIds = doneIds.concat([id]);
    writeStore("cpe49-done", doneIds);
    updateProgress();
    renderList();
    el("doneToggle").setAttribute("aria-pressed", doneIds.includes(id) ? "true" : "false");
    el("doneToggle").textContent = doneIds.includes(id) ? "已完成 ✓" : "標記完成";
    el("doneToggle").title = "完成狀態會自動保存在此瀏覽器，重新開啟仍會保留";
  }
  function updateStarControl() {
    const starred = starredIds.includes(problems[current].id);
    el("starToggle").setAttribute("aria-pressed", starred ? "true" : "false");
    el("starToggle").textContent = starred ? "★ 不太熟（取消星號）" : "☆ 標記不熟";
    el("starToggle").title = "星號表示不太熟；再次點擊可取消。會自動保存在此瀏覽器，離線也能使用";
    problems.forEach(function (p, index) {
      const option = el("problemSelect").children[index];
      if (option) option.textContent = (starredIds.includes(p.id) ? "★ " : "") + "UVA " + p.id + " · " + p.title;
    });
  }
  function toggleStar() {
    const id = problems[current].id;
    const latestStars = readStore("cpe49-starred");
    starredIds = Array.isArray(latestStars) ? latestStars.filter(x => byId.has(x)) : [];
    const next = starredIds.includes(id) ? starredIds.filter(function (x) { return x !== id; }) : starredIds.concat([id]);
    if (!writeStore("cpe49-starred", next)) return;
    starredIds = next;
    updateStarControl();
    renderList();
  }
  function saveCode() {
    if (lastJudged && (lastJudged.code !== codeArea.value || lastJudged.input !== stdinArea.value)) {
      el("verdictPanel").hidden = true;
      el("compilerStatus").textContent = "內容已變更，請重新執行";
      lastJudged = null;
    }
    const id = problems[current].id;
    let codeSaved = true, inputSaved = true;
    if (codeArea.value !== baselineCode) {
      const latest = readStore("cpe49-code");
      savedCodes = latest && typeof latest === "object" && !Array.isArray(latest) ? latest : {};
      savedCodes[id] = codeArea.value;
      codeSaved = writeStore("cpe49-code", savedCodes);
      if (codeSaved) baselineCode = codeArea.value;
    }
    if (stdinArea.value !== baselineInput) {
      inputSaved = writeStore("cpe49-input-" + id, stdinArea.value);
      if (inputSaved) baselineInput = stdinArea.value;
    }
    if (codeSaved && inputSaved) {
      if (window.CPEProgress) window.CPEProgress.status();
      else el("saveStatus").textContent = "已自動儲存到此瀏覽器";
    }
    updateExpectedOutput();
  }
  function updateExpectedOutput() {
    const sample = problems[current].sample;
    const same = normalizeOutput(stdinArea.value) === normalizeOutput(sample.input);
    el("expectedOutput").textContent = same ? sample.output : "自訂測資：請依題意自行確認輸出。";
  }
  function normalizeOutput(value) {
    return value.replace(/\r\n/g, "\n").split("\n").map(function (line) { return line.replace(/[ \t]+$/g, ""); }).join("\n").replace(/\n+$/, "");
  }
  function formatTime(n) {
    const h = Math.floor(n / 3600);
    const m = Math.floor(n % 3600 / 60);
    const s = n % 60;
    return [h, m, s].map(function (x) { return String(x).padStart(2, "0"); }).join(":");
  }
  function updateTimer() {
    if (timerDeadline !== null) secondsLeft = Math.max(0, Math.ceil((timerDeadline - Date.now()) / 1000));
    el("timerDisplay").textContent = formatTime(secondsLeft);
    if (secondsLeft <= 0) {
      clearInterval(timerHandle);
      timerHandle = null;
      timerDeadline = null;
      el("timerToggle").textContent = "時間到";
      el("timerToggle").disabled = true;
    }
  }
  function startTimer() {
    if (timerHandle || secondsLeft <= 0) return;
    timerDeadline = Date.now() + secondsLeft * 1000;
    timerHandle = setInterval(updateTimer, 250);
    el("timerToggle").textContent = "暫停";
  }
  function pauseTimer() {
    if (!timerHandle) return;
    updateTimer();
    clearInterval(timerHandle);
    timerHandle = null;
    timerDeadline = null;
    el("timerToggle").textContent = "繼續";
  }
  function setExamMode(active) {
    examActive = active;
    el("loadSolution").disabled = active;
    el("copySolution").disabled = active;
    document.body.classList.toggle("exam-mode", active);
    el("examMode").setAttribute("aria-pressed", active ? "true" : "false");
    el("examMode").textContent = active ? "退出模擬考" : "模擬考模式";
    if (active) {
      solutionVisible = false;
      solutionBox.hidden = true;
      el("solutionToggle").textContent = "模擬考中";
      el("solutionToggle").disabled = true;
      el("loadSolution").style.display = "none";
      startTimer();
    } else {
      pauseTimer();
      el("solutionToggle").disabled = false;
      el("loadSolution").style.display = "";
      solutionVisible = true;
      solutionBox.hidden = false;
      el("solutionToggle").textContent = "查看範例程式";
    }
  }
  async function ensureLocalCompiler() {
    if (!localRuntime) return false;
    if (compilerReady) return true;
    if (compilerProbe) return compilerProbe;
    compilerProbe = (async function () {
      const probeController = new AbortController();
      const probeTimeout = setTimeout(function () { probeController.abort(); }, 3000);
      try {
        const response = await fetch("/api/compiler", { cache: "no-store", signal: probeController.signal });
        if (!response.ok) throw new Error("本機服務尚未啟動");
        const data = await response.json();
        if (data.mode !== "local" || !data.available) throw new Error("找不到本機編譯器");
        compilerReady = true;
        el("compilerLabel").textContent = "C++14 · GCC 6.3 · 離線";
        el("compilerStatus").textContent = "本機 GCC 6.3.0 已就緒，可離線編譯";
        el("compilerNote").textContent = "程式由這台電腦的 MinGW GCC 6.3.0 編譯執行，不需要網際網路。執行上限 3 秒，單一行程記憶體上限 256 MiB。";
        updateOfflineStatus();
        return true;
      } catch (error) {
        compilerReady = false;
        el("compilerStatus").textContent = "請執行「啟動CPE練習.bat」開啟離線編譯器";
        return false;
      } finally {
        clearTimeout(probeTimeout);
        compilerProbe = null;
      }
    })();
    return compilerProbe;
  }
  async function runCode() {
    if (running) return;
    const startingGeneration = runGeneration;
    const code = codeArea.value;
    if (!code.trim()) { setOutput("請先輸入 C++ 程式碼。", "bad"); return; }
    if (!await ensureLocalCompiler()) {
      setOutput("請雙擊 CPE 資料夾內的「啟動CPE練習.bat」，在開啟的本機頁面使用離線編譯器。", "bad");
      return;
    }
    if (running || startingGeneration !== runGeneration) return;
    const button = el("runButton");
    running = true;
    const generation = runGeneration;
    const problem = problems[current];
    const input = stdinArea.value;
    saveCode();
    button.disabled = true;
    el("autoInput").disabled = true;
    button.innerHTML = '<span class="play-icon">…</span> 編譯中';
    el("compilerStatus").textContent = "正在使用本機 GCC 6.3.0";
    setOutput("正在編譯並執行，請稍候……", "");
    const controller = new AbortController();
    activeController = controller;
    const timeout = setTimeout(function () { controller.abort(); }, 40000);
    try {
      const response = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code,
          stdin: input
        }),
        signal: controller.signal
      });
      const data = await response.json();
      if (generation !== runGeneration) return;
      if (!response.ok) throw new Error(data.message || ("HTTP " + response.status));
      const parts = [];
      if (data.compiler_error) parts.push("編譯錯誤：\n" + data.compiler_error);
      else if (data.compiler_message && data.compiler_message.trim()) parts.push("編譯訊息：\n" + data.compiler_message);
      if (data.program_output) parts.push("標準輸出：\n" + data.program_output);
      if (data.program_error) parts.push("執行錯誤：\n" + data.program_error);
      if (data.program_message && !data.program_output && !data.program_error) parts.push(data.program_message);
      if (!data.compiler_error && String(data.status) === "0" && !data.program_output && !data.program_error && !data.compiler_message) {
        parts.push("編譯成功，程式已執行完成（沒有輸出）。");
      }
      if (data.status && String(data.status) !== "0" && !data.compiler_error) parts.push("程式結束狀態：" + data.status);
      const bad = Boolean(data.compiler_error || data.program_error || (data.status && String(data.status) !== "0"));
      setOutput(parts.join("\n\n") || "程式已執行完成。", bad ? "bad" : "good");
      el("compilerStatus").textContent = bad ? "請檢查錯誤訊息" : "執行完成";
      const unchanged = codeArea.value === code && stdinArea.value === input;
      if (!unchanged) {
        setVerdict("neutral", "未判定", "執行期間內容已變更，請重新執行目前的程式與測資。");
        el("compilerStatus").textContent = "請重新執行目前內容";
      } else if (bad) {
        setVerdict("error", data.compiler_error ? "編譯錯誤" : "執行錯誤", "請先修正錯誤，再重新執行比對。");
      } else if (normalizeOutput(input) === normalizeOutput(problem.sample.input)) {
        const match = normalizeOutput(data.program_output || "") === normalizeOutput(problem.sample.output);
        setVerdict(match ? "correct" : "wrong", match ? "正確" : "不正確",
          match ? "本題範例的輸出全部相符。" : "與本題範例的預期輸出不同，請比較上方預期輸出。");
        el("compilerStatus").textContent = match ? "正確：範例測資通過" : "不正確：範例輸出不符";
        outputDot.classList.toggle("good", match);
        outputDot.classList.toggle("bad", !match);
      } else {
        setVerdict("neutral", "未判定", "目前使用自訂測資，僅顯示執行結果；載入本題範例即可自動判定。");
      }
      if (unchanged) lastJudged = { code: code, input: input };
    } catch (error) {
      if (generation !== runGeneration) return;
      const message = error.name === "AbortError"
        ? "編譯逾時，請確認程式沒有無限迴圈後再試一次。"
        : "本機編譯器未回應，請重新執行「啟動CPE練習.bat」。\n\n" + error.message;
      setOutput(message, "bad");
      compilerReady = false;
      el("compilerStatus").textContent = "本機編譯器暫時無法使用";
    } finally {
      clearTimeout(timeout);
      running = false;
      activeController = null;
      button.disabled = false;
      el("autoInput").disabled = false;
      button.innerHTML = '<span class="play-icon">▶</span> 編譯並執行 <kbd>Ctrl ↵</kbd>';
    }
  }

  search.addEventListener("input", renderList);
  function loadSampleInput() {
    const sample = problems[current].sample.input;
    stdinArea.value = sample;
    saveCode();
    stdinArea.focus();
  }
  el("loadSampleInput").addEventListener("click", loadSampleInput);
  el("problemSelect").addEventListener("change", function () {
    selectProblem(problems.findIndex(function (p) { return String(p.id) === el("problemSelect").value; }));
  });
  el("collectionSelect").addEventListener("change", function () {
    saveCode();
    writeStore("cpe49-collection", el("collectionSelect").value);
    problems = el("collectionSelect").value === "legacy49" ? catalog.legacyProblems : catalog.problems;
    search.value = "";
    buildProblemSelect();
    const lastIndex = problems.findIndex(p => p.id === readStore("cpe49-current"));
    renderProblem(lastIndex < 0 ? 0 : lastIndex);
  });
  el("autoInput").addEventListener("click", function () {
    loadSampleInput();
    runCode();
  });
  el("doneToggle").addEventListener("click", toggleDone);
  el("starToggle").addEventListener("click", toggleStar);
  el("solutionToggle").addEventListener("click", function () {
    if (examActive) return;
    solutionVisible = true;
    solutionBox.hidden = false;
    solutionBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  el("loadSolution").addEventListener("click", function () {
    if (examActive) return;
    setCode(problems[current].code);
    saveCode();
    setMobileView("practice");
    if (editorApi) editorApi.focus();
    setOutput("已載入參考程式，可以修改後編譯執行。", "");
  });
  el("copySolution").addEventListener("click", async function () {
    if (examActive) return;
    const code = problems[current].code;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const field = document.createElement("textarea");
        field.value = code;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy unavailable");
      }
      el("copySolution").textContent = "已複製完整程式";
      el("copyStatus").textContent = "已複製本題完整 C++ 程式與每行中文註解。";
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(el("solutionCode"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      el("copyStatus").textContent = "已選取完整程式，請按 Ctrl+C 複製。";
    }
  });
  el("prevProblem").addEventListener("click", function () { selectProblem(current - 1); });
  el("nextProblem").addEventListener("click", function () { selectProblem(current + 1); });
  el("runButton").addEventListener("click", runCode);
  el("timerToggle").addEventListener("click", function () { timerHandle ? pauseTimer() : startTimer(); });
  el("examMode").addEventListener("click", function () { setExamMode(!examActive); });
  el("clearInput").addEventListener("click", function () { stdinArea.value = ""; saveCode(); stdinArea.focus(); });
  el("clearOutput").addEventListener("click", function () { setOutput("執行結果會顯示在這裡。", ""); });
  el("resetCode").addEventListener("click", function () {
    if (window.confirm("要將這題程式碼還原成空白範本嗎？")) {
      setCode(starterCode());
      saveCode();
    }
  });
  codeArea.addEventListener("input", saveCode);
  stdinArea.addEventListener("input", saveCode);
  window.addEventListener("pagehide", saveCode);
  window.addEventListener("storage", function (event) {
    if (!["cpe49-code", "cpe49-done", "cpe49-starred"].includes(event.key)) return;
    const storedDone = readStore("cpe49-done"), storedStars = readStore("cpe49-starred");
    doneIds = Array.isArray(storedDone) ? storedDone.filter(id => byId.has(id)) : [];
    starredIds = Array.isArray(storedStars) ? storedStars.filter(id => byId.has(id)) : [];
    el("doneToggle").setAttribute("aria-pressed", doneIds.includes(problems[current].id) ? "true" : "false");
    el("doneToggle").textContent = doneIds.includes(problems[current].id) ? "已完成 ✓" : "標記完成";
    updateStarControl();
    renderList();
    updateProgress();
    if (window.CPEProgress) window.CPEProgress.status();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") saveCode();
  });
  codeArea.addEventListener("keydown", function (event) {
    if (editorApi) return;
    if (event.key === "Tab") {
      event.preventDefault();
      const start = codeArea.selectionStart, end = codeArea.selectionEnd;
      codeArea.setRangeText("    ", start, end, "end");
      saveCode();
    }
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      runCode();
    }
  });
  document.querySelectorAll(".mobile-tab").forEach(function (button) {
    button.addEventListener("click", function () {
      setMobileView(button.dataset.view);
    });
  });
  let offlineCacheReady = false;
  function updateOfflineStatus() {
    const status = el("offlineStatus");
    if (status) status.textContent = localRuntime
      ? (compilerReady ? "本機離線版：讀題、編譯與執行皆不需網路" : "本機題庫可離線使用")
      : (offlineCacheReady ? "題庫已備妥離線閱讀；編譯請使用本機版" : "首次連線後快取題庫");
  }
  window.addEventListener("online", updateOfflineStatus);
  window.addEventListener("offline", updateOfflineStatus);
  updateOfflineStatus();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", function (event) {
      if (event.data && event.data.type === "OFFLINE_READY" && event.data.version === catalog.version) {
        offlineCacheReady = true;
        updateOfflineStatus();
      }
    });
    function requestCacheStatus() {
      if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: "CACHE_STATUS" });
    }
    navigator.serviceWorker.addEventListener("controllerchange", requestCacheStatus);
    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }).then(function (registration) {
      requestCacheStatus();
      registration.update().catch(function () {});
    }).catch(function () {
      const status = el("offlineStatus");
      if (status) status.textContent = "離線快取未啟用";
    });
  } else {
    const status = el("offlineStatus");
    if (status) status.textContent = "此瀏覽器不支援離線快取";
  }
  function buildProblemSelect() {
    const legacy = problems === catalog.legacyProblems;
    el("collectionSelect").value = legacy ? "legacy49" : "cpe56";
    el("catalogTitle").textContent = legacy ? "舊版49題" : "CPE56 題庫";
    el("topCollectionLabel").textContent = legacy ? "舊版選集 · 49 題" : "CPE56 選集 · 56 題";
    el("topEffectiveLabel").textContent = legacy ? "舊版練習與紀錄保留" : "2027 年起官方選集";
    el("officialCollectionLink").href = legacy ? "https://cpe.mcu.edu.tw/environment.php#starList" : catalog.officialSource;
    document.title = legacy ? "CPE 舊版49題 · 紀錄保留" : "CPE56 新版 C++ 練習";
    list.setAttribute("aria-label", problems.length + " 題列表");
    el("problemSelect").replaceChildren();
    problems.forEach(function (p) {
      const option = document.createElement("option");
      option.value = String(p.id);
      option.textContent = "UVA " + p.id + " · " + p.title;
      el("problemSelect").appendChild(option);
    });
  }
  buildProblemSelect();
  const lastId = readStore("cpe49-current");
  const lastIndex = problems.findIndex(function (p) { return p.id === lastId; });
  renderProblem(lastIndex < 0 ? 0 : lastIndex);
  updateTimer();
  el("localCompilerHelp").hidden = localRuntime;
  el("runButton").disabled = !localRuntime;
  el("autoInput").disabled = !localRuntime;
  if (localRuntime) ensureLocalCompiler();
  else {
    el("compilerStatus").textContent = "離線編譯器請使用本機版";
    el("compilerLabel").textContent = "C++14 · 本機離線版";
    el("compilerNote").textContent = "請雙擊電腦 CPE 資料夾內的「啟動CPE練習.bat」，即可在本機編譯與執行。";
  }
  el("loadNotice").hidden = true;
  document.body.dataset.ready = "true";
  }
  if (window.CPEProgress) window.CPEProgress.ready.then(initializeApp);
  else initializeApp();
})();
