(function () {
  "use strict";

  const STORAGE_KEY = "sdic_hitech_2027_mock_v1";
  const EXAM_TOTAL_SECONDS = 120 * 60;

  // ==================== 合并统一题库 (61题) ====================
  const ALL_ITEMS = [
    ...window.OBJECTIVE_QUESTIONS.filter((q) => q.module === "cs").map((q) => ({ ...q, category: "objective" })),
    ...window.CODING_PROBLEMS.map((q) => ({ ...q, category: "coding" })),
    ...window.OBJECTIVE_QUESTIONS.filter((q) => q.module === "digital").map((q) => ({ ...q, category: "objective" })),
    ...window.OBJECTIVE_QUESTIONS.filter((q) => q.module === "culture").map((q) => ({ ...q, category: "objective" })),
    ...window.OBJECTIVE_QUESTIONS.filter((q) => q.module === "aptitude").map((q) => ({ ...q, category: "objective" })),
    ...window.ESSAY_QUESTIONS.map((q) => ({ ...q, category: "essay" }))
  ];

  // 为每道题分配全局编号 1..61，以及模块内编号
  const moduleCounters = {};
  ALL_ITEMS.forEach((item, idx) => {
    item.globalIndex = idx + 1;
    moduleCounters[item.module] = (moduleCounters[item.module] || 0) + 1;
    item.moduleIndex = moduleCounters[item.module];
  });

  // 缓存资料分析材料
  const PASSAGE_MAP = {};
  window.OBJECTIVE_QUESTIONS.forEach((q) => {
    if (q.passageId && q.passageHtml) {
      PASSAGE_MAP[q.passageId] = { title: q.passageTitle, html: q.passageHtml };
    }
  });

  // ==================== 状态管理 ====================
  function defaultState() {
    return {
      mode: "practice", // 'mock' | 'practice'
      submitted: false,
      currentId: ALL_ITEMS[0].id,
      sheetFilter: "all", // 'all' | 'unanswered' | 'flagged' | 'wrong'
      remainingSeconds: EXAM_TOTAL_SECONDS,
      timerRunning: false,
      tabSwitches: 0,
      answers: {}, // { [id]: ['A'] }
      checked: {}, // { [id]: true } in practice mode
      flagged: {}, // { [id]: true }
      wrongBook: {}, // { [id]: true }
      codeLang: {}, // { [id]: 'python' | 'cpp' | 'java' | 'javascript' }
      codeText: {}, // { [`${id}:${lang}`]: string }
      codeResults: {}, // { [id]: { passed, total, allPassed, scoreEarned, results, ... } }
      sqlText: {}, // { [id]: string }
      sqlResults: {}, // { [id]: { passed, ... } }
      essays: {}, // { [id]: string }
      essaySelfChecks: {}, // { [id]: [bool, bool, ...] }
      scratchpad: ""
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let serverOnline = false;
  let runtimeCaps = { python: false, cpp: false, java: false, javascript: true, sql: false };
  let timerInterval = null;
  let currentGuideId = window.CHEATSHEET_SECTIONS[0].id;
  let openSolutionMap = {}; // transient UI toggle

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  // ==================== DOM Helpers ====================
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg, duration = 2800) {
    const el = $("toast");
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.display = "none";
    }, duration);
  }

  function getItemById(id) {
    return ALL_ITEMS.find((x) => x.id === id) || ALL_ITEMS[0];
  }

  function isObjectiveCorrect(q) {
    const ans = state.answers[q.id] || [];
    if (ans.length !== q.answer.length) return false;
    const sortedUser = [...ans].sort().join(",");
    const sortedKey = [...q.answer].sort().join(",");
    return sortedUser === sortedKey;
  }

  function isItemAnswered(item) {
    if (item.category === "objective") {
      return (state.answers[item.id] || []).length > 0;
    }
    if (item.category === "coding") {
      if (item.kind === "sql") {
        return Boolean(state.sqlResults[item.id] && state.sqlResults[item.id].passed);
      }
      return Boolean(state.codeResults[item.id] && state.codeResults[item.id].passed > 0);
    }
    if (item.category === "essay") {
      return (state.essays[item.id] || "").trim().length >= 30;
    }
    return false;
  }

  function isItemWrong(item) {
    if (item.category === "objective") {
      const revealed = state.submitted || state.checked[item.id];
      if (!revealed) return Boolean(state.wrongBook[item.id]);
      return !isObjectiveCorrect(item);
    }
    if (item.category === "coding") {
      if (item.kind === "sql") {
        const r = state.sqlResults[item.id];
        return Boolean(r && !r.passed);
      }
      const r = state.codeResults[item.id];
      return Boolean(r && !r.allPassed);
    }
    return false;
  }

  // ==================== 后端健康检查 ====================
  async function checkBackendHealth() {
    const pill = $("runtimePill");
    if (location.protocol === "file:") {
      serverOnline = false;
      pill.textContent = "单机模式（支持 JS / 联网可用 Python·SQL · 本地 server.py 可用全语言）";
      pill.className = "runtime-pill offline";
      return;
    }
    try {
      const resp = await fetch("/api/health", { cache: "no-store" });
      if (!resp.ok) throw new Error("not ok");
      const data = await resp.json();
      if (data && data.ok) {
        serverOnline = true;
        runtimeCaps = data.runtimes || runtimeCaps;
        const langs = [];
        if (runtimeCaps.python) langs.push("Python");
        if (runtimeCaps.cpp) langs.push("C++");
        if (runtimeCaps.java) langs.push("Java");
        if (runtimeCaps.javascript) langs.push("JS");
        if (runtimeCaps.sql) langs.push("SQL");
        pill.textContent = `● 本地评测引擎就绪: ${langs.join(" / ")}`;
        pill.className = "runtime-pill online";
        return;
      }
    } catch {
      // fall through to static / GitHub Pages WASM mode
    }
    serverOnline = false;
    pill.textContent = "● 浏览器 WASM 评测就绪: Python / JS / SQL";
    pill.className = "runtime-pill online";
  }

  // ==================== 计时器 & 防切屏 ====================
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    $("timerValue").textContent = formatTime(state.remainingSeconds);
    $("btnToggleTimer").textContent = state.timerRunning ? "⏸" : "▶";
    $("timerBox").classList.toggle("warning", state.remainingSeconds <= 15 * 60);
  }

  function startTimer() {
    state.timerRunning = true;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (!state.timerRunning || state.submitted) return;
      if (state.remainingSeconds > 0) {
        state.remainingSeconds -= 1;
        updateTimerUI();
        if (state.remainingSeconds % 5 === 0) saveState();
        if (state.remainingSeconds === 15 * 60) {
          showToast("⏰ 考试剩余 15 分钟，请及时核对标记题与编程题提交！", 4000);
        }
        if (state.remainingSeconds === 0 && state.mode === "mock") {
          submitExam(true);
        }
      }
    }, 1000);
    updateTimerUI();
  }

  function pauseTimer() {
    state.timerRunning = false;
    clearInterval(timerInterval);
    updateTimerUI();
    saveState();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && $("viewExam").style.display !== "none" && state.mode === "mock" && !state.submitted) {
      state.tabSwitches += 1;
      $("tabSwitchCount").textContent = String(state.tabSwitches);
      saveState();
    } else if (!document.hidden && $("viewExam").style.display !== "none" && state.mode === "mock" && !state.submitted && state.tabSwitches > 0) {
      showToast(`⚠️ 仿国考云防切屏预警：检测到你刚切出考试页面（累计 ${state.tabSwitches} 次）`, 3800);
    }
  });

  // ==================== 视图切换 ====================
  function showView(viewName) {
    $("viewHome").style.display = viewName === "home" ? "block" : "none";
    $("viewExam").style.display = viewName === "exam" ? "flex" : "none";
    $("viewReport").style.display = viewName === "report" ? "block" : "none";

    const inExam = viewName === "exam";
    $("examStatusArea").style.display = inExam ? "flex" : "none";
    $("btnSubmitExam").style.display = inExam ? "inline-block" : "none";
    $("btnSubmitExam").textContent = state.submitted ? "查看诊断报告" : "交卷评分";

    if (viewName === "home") {
      pauseTimer();
      renderHome();
    } else if (viewName === "exam") {
      $("modeBadge").textContent = state.mode === "mock" ? "全真模考（120分钟）" : "专项自由刷题";
      $("antiCheatPill").style.display = state.mode === "mock" ? "inline-block" : "none";
      $("tabSwitchCount").textContent = String(state.tabSwitches);
      renderModuleTabs();
      renderAnswerSheet();
      renderCurrentQuestion();
      updateTimerUI();
    } else if (viewName === "report") {
      pauseTimer();
      renderReport();
    }
  }

  // ==================== 大厅视图 ====================
  function renderHome() {
    const answeredTotal = ALL_ITEMS.filter(isItemAnswered).length;
    const pct = Math.round((answeredTotal / ALL_ITEMS.length) * 100);
    $("homeProgressPct").textContent = `${pct}%`;

    const totalEl = $("homeTotalCount");
    if (totalEl) totalEl.textContent = `${ALL_ITEMS.length} 题`;
    const techEl = $("homeTechCount");
    if (techEl) {
      const techCnt = ALL_ITEMS.filter((x) => x.module === "cs" || x.module === "coding").length;
      techEl.textContent = `${techCnt} 题`;
    }
    const essayEl = $("homeEssayCount");
    if (essayEl) {
      const essayCnt = ALL_ITEMS.filter((x) => x.module === "essay").length;
      essayEl.textContent = `${essayCnt} 题`;
    }

    const wrongIds = Object.keys(state.wrongBook).filter((k) => state.wrongBook[k]);
    $("homeWrongCount").textContent = String(wrongIds.length);

    const grid = $("homeModuleGrid");
    grid.innerHTML = window.EXAM_MODULES.map((mod) => {
      const items = ALL_ITEMS.filter((x) => x.module === mod.id);
      const done = items.filter(isItemAnswered).length;
      const p = items.length ? Math.round((done / items.length) * 100) : 0;
      return `
        <div class="mod-card" data-jump-mod="${mod.id}">
          <div class="mod-card-top">
            <h3>${escapeHtml(mod.name)}</h3>
            <span class="tag ${mod.id === "cs" || mod.id === "coding" ? "tag-blue" : "tag-navy"}">${escapeHtml(mod.badge)}</span>
          </div>
          <p>${escapeHtml(mod.description)}</p>
          <div class="mod-meta">
            <span>共 <strong>${items.length}</strong> 题 · 建议 ${mod.recommendedMinutes} 分钟</span>
            <span>已完成 ${done}/${items.length}</span>
          </div>
          <div class="progress-bar"><span style="width:${p}%"></span></div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".mod-card").forEach((card) => {
      card.addEventListener("click", () => {
        const modId = card.getAttribute("data-jump-mod");
        const first = ALL_ITEMS.find((x) => x.module === modId);
        state.mode = "practice";
        state.sheetFilter = "all";
        if (first) state.currentId = first.id;
        saveState();
        showView("exam");
      });
    });
  }

  // ==================== 模块 Tabs & 答题卡 ====================
  function renderModuleTabs() {
    const cur = getItemById(state.currentId);
    const tabs = $("moduleTabs");
    tabs.innerHTML = window.EXAM_MODULES.map((mod) => {
      const items = ALL_ITEMS.filter((x) => x.module === mod.id);
      const done = items.filter(isItemAnswered).length;
      const active = cur.module === mod.id ? "active" : "";
      return `
        <button class="mod-tab ${active}" data-mod="${mod.id}">
          ${escapeHtml(mod.shortName)}
          <span class="tab-cnt">${done}/${items.length}</span>
        </button>
      `;
    }).join("");

    tabs.querySelectorAll(".mod-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = btn.getAttribute("data-mod");
        const first = ALL_ITEMS.find((x) => x.module === modId);
        if (first) {
          state.currentId = first.id;
          saveState();
          renderModuleTabs();
          renderAnswerSheet();
          renderCurrentQuestion();
        }
      });
    });
  }

  function renderAnswerSheet() {
    const answeredTotal = ALL_ITEMS.filter(isItemAnswered).length;
    $("sheetProgress").textContent = `${answeredTotal} / ${ALL_ITEMS.length}`;

    document.querySelectorAll(".sheet-filters .chip").forEach((chip) => {
      chip.classList.toggle("active", chip.getAttribute("data-filter") === state.sheetFilter);
    });

    const container = $("sheetGroups");
    let html = "";
    window.EXAM_MODULES.forEach((mod) => {
      let items = ALL_ITEMS.filter((x) => x.module === mod.id);
      if (state.sheetFilter === "unanswered") {
        items = items.filter((x) => !isItemAnswered(x));
      } else if (state.sheetFilter === "flagged") {
        items = items.filter((x) => state.flagged[x.id]);
      } else if (state.sheetFilter === "wrong") {
        items = items.filter((x) => isItemWrong(x) || state.wrongBook[x.id]);
      }
      if (!items.length) return;

      html += `<div class="sheet-group"><div class="sheet-group-title">${escapeHtml(mod.shortName)}</div><div class="sheet-grid">`;
      items.forEach((item) => {
        const classes = ["sheet-cell"];
        if (item.id === state.currentId) {
          classes.push("current");
        } else if (item.category === "objective") {
          const revealed = state.submitted || state.checked[item.id];
          if (revealed && isItemAnswered(item)) {
            classes.push(isObjectiveCorrect(item) ? "done" : "wrong");
          } else if (isItemAnswered(item)) {
            classes.push("done");
          }
        } else if (item.category === "coding") {
          const res = item.kind === "sql" ? state.sqlResults[item.id] : state.codeResults[item.id];
          if (res) {
            const ok = item.kind === "sql" ? res.passed : res.allPassed;
            classes.push(ok ? "done" : "wrong");
          }
        } else if (isItemAnswered(item)) {
          classes.push("done");
        }
        if (state.flagged[item.id]) classes.push("flagged");

        html += `<button class="${classes.join(" ")}" data-qid="${item.id}" title="第 ${item.globalIndex} 题">${item.globalIndex}</button>`;
      });
      html += `</div></div>`;
    });

    if (!html) {
      html = `<div style="font-size:12.5px;color:#64748b;text-align:center;padding:24px 8px;">当前筛选条件下暂无题目</div>`;
    }
    container.innerHTML = html;

    container.querySelectorAll(".sheet-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentId = btn.getAttribute("data-qid");
        saveState();
        renderModuleTabs();
        renderAnswerSheet();
        renderCurrentQuestion();
      });
    });
  }

  // ==================== 题目渲染调度 ====================
  function renderCurrentQuestion() {
    const item = getItemById(state.currentId);
    const bodyEl = $("examBody");
    bodyEl.classList.toggle("coding-wide", item.category === "coding");

    if (item.category === "objective") {
      renderObjectiveQuestion(item);
    } else if (item.category === "coding") {
      renderCodingQuestion(item);
    } else {
      renderEssayQuestion(item);
    }
  }

  function navigateRelative(delta) {
    const idx = ALL_ITEMS.findIndex((x) => x.id === state.currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < ALL_ITEMS.length) {
      state.currentId = ALL_ITEMS[nextIdx].id;
      saveState();
      renderModuleTabs();
      renderAnswerSheet();
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ==================== 客观题渲染 ====================
  function renderObjectiveQuestion(q) {
    const stage = $("questionStage");
    const mod = window.EXAM_MODULES.find((m) => m.id === q.module);
    const userAns = state.answers[q.id] || [];
    const revealed = state.submitted || (state.mode === "practice" && state.checked[q.id]);
    const isFlagged = Boolean(state.flagged[q.id]);
    const inWrong = Boolean(state.wrongBook[q.id]);

    let passageHtml = "";
    if (q.passageId && PASSAGE_MAP[q.passageId]) {
      const p = PASSAGE_MAP[q.passageId];
      passageHtml = `
        <div class="passage-box">
          <div class="passage-title">📊 ${escapeHtml(p.title)}</div>
          ${p.html}
        </div>
      `;
    }

    const codeHtml = q.code ? `<pre class="q-code"><code>${escapeHtml(q.code)}</code></pre>` : "";

    const optionsHtml = q.options
      .map((opt) => {
        const selected = userAns.includes(opt.key);
        const isRightOpt = q.answer.includes(opt.key);
        let cls = "opt-item";
        if (revealed) {
          if (isRightOpt) cls += " correct";
          else if (selected && !isRightOpt) cls += " wrong";
        } else if (selected) {
          cls += " selected";
        }
        return `
          <div class="${cls}" data-opt="${opt.key}">
            <span class="opt-key">${opt.key}</span>
            <div class="opt-text">${escapeHtml(opt.text)}</div>
          </div>
        `;
      })
      .join("");

    let explainHtml = "";
    if (revealed) {
      const ok = isObjectiveCorrect(q);
      explainHtml = `
        <div class="explain-box ${ok ? "ok" : "err"}">
          <div class="explain-head">
            <span>${ok ? "✅ 回答正确！" : "❌ 回答有误"} &nbsp;|&nbsp; 正确答案：<strong>${q.answer.join("、")}</strong> &nbsp;|&nbsp; 你的选择：<strong>${userAns.length ? userAns.join("、") : "未作答"}</strong></span>
            <button class="btn-outline btn-sm" id="btnToggleWrongBook">
              ${inWrong ? "✓ 已在错题本（点击移出）" : "+ 加入错题本"}
            </button>
          </div>
          <div><strong>考点解析：</strong>${escapeHtml(q.explanation)}</div>
        </div>
      `;
    }

    const idx = ALL_ITEMS.findIndex((x) => x.id === q.id);

    stage.innerHTML = `
      <div class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-num">第 ${q.globalIndex} / ${ALL_ITEMS.length} 题</span>
            <span class="tag tag-navy">${escapeHtml(mod.shortName)}</span>
            <span class="tag tag-blue">${q.type === "multiple" ? "多选题" : "单选题"} · ${q.score}分</span>
            <span class="tag tag-amber">难度: ${escapeHtml(q.difficulty)}</span>
            ${(q.tags || []).map((t) => `<span class="tag" style="background:#f1f5f9;color:#475569;">#${escapeHtml(t)}</span>`).join("")}
          </div>
          <button class="q-flag-btn ${isFlagged ? "flagged" : ""}" id="btnFlagQ">
            ${isFlagged ? "🚩 已标记存疑" : "⚑ 标记存疑"}
          </button>
        </div>

        ${passageHtml}
        <div class="q-stem">${escapeHtml(q.stem)}</div>
        ${codeHtml}
        <div class="options-list">${optionsHtml}</div>
        ${explainHtml}

        <div class="q-footer">
          <div class="q-nav-btns">
            <button class="btn-outline" id="btnPrev" ${idx === 0 ? "disabled" : ""}>← 上一题</button>
            <button class="btn-primary" id="btnNext" ${idx === ALL_ITEMS.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          <div class="q-nav-btns">
            ${
              state.mode === "practice" && !state.submitted
                ? `<button class="btn-accent" id="btnCheckNow">${state.checked[q.id] ? "隐藏解析" : "立即核对答案与解析"}</button>`
                : ""
            }
          </div>
        </div>
      </div>
    `;

    // Bind option clicks
    stage.querySelectorAll(".opt-item").forEach((el) => {
      el.addEventListener("click", () => {
        if (state.submitted) return;
        const key = el.getAttribute("data-opt");
        if (q.type === "single") {
          state.answers[q.id] = [key];
        } else {
          const cur = new Set(state.answers[q.id] || []);
          if (cur.has(key)) cur.delete(key);
          else cur.add(key);
          state.answers[q.id] = Array.from(cur).sort();
        }
        saveState();
        renderModuleTabs();
        renderAnswerSheet();
        renderObjectiveQuestion(q);
      });
    });

    $("btnFlagQ").addEventListener("click", () => {
      state.flagged[q.id] = !state.flagged[q.id];
      saveState();
      renderAnswerSheet();
      renderObjectiveQuestion(q);
    });

    $("btnPrev").addEventListener("click", () => navigateRelative(-1));
    $("btnNext").addEventListener("click", () => navigateRelative(1));

    const checkBtn = $("btnCheckNow");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const nextChecked = !state.checked[q.id];
        state.checked[q.id] = nextChecked;
        if (nextChecked && !isObjectiveCorrect(q)) {
          state.wrongBook[q.id] = true;
        }
        saveState();
        renderAnswerSheet();
        renderObjectiveQuestion(q);
      });
    }

    const wbBtn = $("btnToggleWrongBook");
    if (wbBtn) {
      wbBtn.addEventListener("click", () => {
        state.wrongBook[q.id] = !state.wrongBook[q.id];
        saveState();
        renderAnswerSheet();
        renderObjectiveQuestion(q);
      });
    }
  }

  // ==================== ACM 编程 & SQL 实战渲染 ====================
  function getCodeKey(id, lang) {
    return `${id}:${lang}`;
  }

  function renderCodingQuestion(prob) {
    const stage = $("questionStage");
    const isSql = prob.kind === "sql";
    const isFlagged = Boolean(state.flagged[prob.id]);
    const idx = ALL_ITEMS.findIndex((x) => x.id === prob.id);

    const lang = isSql ? "sql" : state.codeLang[prob.id] || "python";
    const currentCode = isSql
      ? state.sqlText[prob.id] != null
        ? state.sqlText[prob.id]
        : prob.starterSql
      : state.codeText[getCodeKey(prob.id, lang)] != null
        ? state.codeText[getCodeKey(prob.id, lang)]
        : prob.starterCode[lang];

    const showSol = Boolean(openSolutionMap[prob.id]);
    const allowSolution = state.mode === "practice" || state.submitted;

    const leftBodyHtml = isSql
      ? `
        <div class="ide-section-title">业务需求</div>
        <p class="ide-text">${escapeHtml(prob.description)}</p>
        <div class="ide-section-title">数据表结构</div>
        <pre class="q-code" style="font-size:12px;"><code>${escapeHtml(prob.schemaDoc)}</code></pre>
        <details style="margin-top:10px;">
          <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:#1d5fd1;">查看初始化建表与测试数据 SQL</summary>
          <pre class="q-code" style="font-size:11.5px;margin-top:8px;"><code>${escapeHtml(prob.schemaSql.trim())}</code></pre>
        </details>
      `
      : `
        <div class="ide-section-title">题目描述</div>
        <p class="ide-text">${escapeHtml(prob.description)}</p>
        <div class="ide-section-title">输入格式（ACM 标准输入 stdin）</div>
        <p class="ide-text">${escapeHtml(prob.inputSpec)}</p>
        <div class="ide-section-title">输出格式（标准输出 stdout）</div>
        <p class="ide-text">${escapeHtml(prob.outputSpec)}</p>
        <div class="sample-grid">
          <div class="sample-box">
            <div class="sample-box-head">
              <span>样例输入</span>
              <button class="btn-link" style="font-size:11px;padding:0;" id="btnCopySample">复制</button>
            </div>
            <pre>${escapeHtml(prob.sampleInput)}</pre>
          </div>
          <div class="sample-box">
            <div class="sample-box-head"><span>样例输出</span></div>
            <pre>${escapeHtml(prob.sampleOutput)}</pre>
          </div>
        </div>
        <div class="ide-hint">💡 <strong>考场提示：</strong>${escapeHtml(prob.hint)}</div>
      `;

    const solutionPanelHtml = showSol
      ? `
        <div class="explain-box ok" style="margin-top:14px;">
          <div class="explain-head"><span>📘 官方参考题解与复杂度分析</span></div>
          <p style="margin:6px 0 10px;white-space:pre-wrap;">${escapeHtml(prob.analysis)}</p>
          <pre class="q-code" style="font-size:12px;margin:0;"><code>${escapeHtml(isSql ? prob.expectedSql.trim() : prob.solutions[lang])}</code></pre>
        </div>
      `
      : "";

    const langSelectHtml = isSql
      ? `<span style="font-size:12.5px;font-weight:700;">SQLite 3 标准 SQL 引擎${serverOnline ? "（本地原生）" : "（浏览器 WASM）"}</span>`
      : `
        <select id="codeLangSelect">
          <option value="python" ${lang === "python" ? "selected" : ""}>Python 3 (推荐 · ${serverOnline && runtimeCaps.python ? "本地已就绪" : "浏览器 WASM 就绪"})</option>
          <option value="javascript" ${lang === "javascript" ? "selected" : ""}>JavaScript (${serverOnline ? "Node 本地就绪" : "浏览器原生就绪"})</option>
          <option value="cpp" ${lang === "cpp" ? "selected" : ""}>C++ 17 (${serverOnline && runtimeCaps.cpp ? "本地 g++ 已就绪" : "需本地运行 server.py"})</option>
          <option value="java" ${lang === "java" ? "selected" : ""}>Java (${serverOnline ? (runtimeCaps.java ? "本地 JDK 已就绪" : "需本机安装 JDK") : "需本地运行 server.py"})</option>
        </select>
      `;

    const savedResultHtml = renderJudgeResultHtml(prob, isSql ? state.sqlResults[prob.id] : state.codeResults[prob.id]);

    stage.innerHTML = `
      <div class="ide-split">
        <div class="ide-left">
          <div class="ide-left-scroll">
            <div class="q-header" style="margin-bottom:12px;">
              <div class="q-badges">
                <span class="q-num">第 ${prob.globalIndex} 题</span>
                <span class="tag tag-blue">${isSql ? "SQL 实战" : "ACM 编程"} · ${prob.score}分</span>
                <span class="tag tag-amber">${escapeHtml(prob.difficulty)}</span>
              </div>
              <button class="q-flag-btn ${isFlagged ? "flagged" : ""}" id="btnFlagQ">
                ${isFlagged ? "🚩 已标记" : "⚑ 标记"}
              </button>
            </div>
            <h2 class="ide-title">${escapeHtml(prob.title)}</h2>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              ${(prob.tags || []).map((t) => `<span class="tag" style="background:#f1f5f9;color:#475569;">#${escapeHtml(t)}</span>`).join("")}
            </div>
            ${leftBodyHtml}
            <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
              ${
                allowSolution
                  ? `<button class="btn-outline btn-sm" id="btnToggleSolution">${showSol ? "收起参考题解" : "查看参考题解与思路"}</button>`
                  : `<span style="font-size:12px;color:#64748b;">全真模考模式下交卷后可查看参考题解</span>`
              }
            </div>
            ${solutionPanelHtml}
          </div>
          <div class="q-footer" style="margin:0;padding:12px 16px;background:#fafcff;">
            <button class="btn-outline btn-sm" id="btnPrev" ${idx === 0 ? "disabled" : ""}>← 上一题</button>
            <button class="btn-primary btn-sm" id="btnNext" ${idx === ALL_ITEMS.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
        </div>

        <div class="ide-right">
          <div class="ide-toolbar">
            <div>${langSelectHtml}</div>
            <div class="ide-toolbar-btns">
              <button class="btn-ghost" id="btnResetCode">重置模板</button>
              ${allowSolution ? `<button class="btn-ghost" id="btnFillSolution">填入参考代码</button>` : ""}
              ${!isSql ? `<button class="btn-outline btn-sm" id="btnRunSample">测公开样例</button>` : ""}
              <button class="btn-primary btn-sm" id="btnRunAll">▶ 运行评测 (Ctrl+Enter)</button>
            </div>
          </div>

          <textarea class="code-editor" id="codeEditor" spellcheck="false">${escapeHtml(currentCode)}</textarea>

          <div class="judge-panel" id="judgePanel">
            ${savedResultHtml}
          </div>
        </div>
      </div>
    `;

    const editor = $("codeEditor");
    editor.addEventListener("input", () => {
      if (isSql) {
        state.sqlText[prob.id] = editor.value;
      } else {
        state.codeText[getCodeKey(prob.id, lang)] = editor.value;
      }
      saveState();
    });

    // Support Tab indent & Ctrl/Cmd+Enter run
    editor.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
        editor.dispatchEvent(new Event("input"));
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        executeJudge(prob, false);
      }
    });

    if (!isSql) {
      $("codeLangSelect").addEventListener("change", (e) => {
        state.codeLang[prob.id] = e.target.value;
        saveState();
        renderCodingQuestion(prob);
      });
      const copyBtn = $("btnCopySample");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard?.writeText(prob.sampleInput).then(() => showToast("已复制样例输入"));
        });
      }
      $("btnRunSample").addEventListener("click", () => executeJudge(prob, true));
    }

    $("btnRunAll").addEventListener("click", () => executeJudge(prob, false));

    $("btnResetCode").addEventListener("click", () => {
      if (isSql) {
        state.sqlText[prob.id] = prob.starterSql;
      } else {
        state.codeText[getCodeKey(prob.id, lang)] = prob.starterCode[lang];
      }
      saveState();
      renderCodingQuestion(prob);
      showToast("已恢复初始模板代码");
    });

    const fillBtn = $("btnFillSolution");
    if (fillBtn) {
      fillBtn.addEventListener("click", () => {
        if (isSql) {
          state.sqlText[prob.id] = prob.expectedSql.trim();
        } else {
          state.codeText[getCodeKey(prob.id, lang)] = prob.solutions[lang];
        }
        saveState();
        renderCodingQuestion(prob);
        showToast("已载入参考答案，可点击“运行评测”验证 AC！");
      });
    }

    const solBtn = $("btnToggleSolution");
    if (solBtn) {
      solBtn.addEventListener("click", () => {
        openSolutionMap[prob.id] = !openSolutionMap[prob.id];
        renderCodingQuestion(prob);
      });
    }

    $("btnFlagQ").addEventListener("click", () => {
      state.flagged[prob.id] = !state.flagged[prob.id];
      saveState();
      renderAnswerSheet();
      renderCodingQuestion(prob);
    });
    $("btnPrev").addEventListener("click", () => navigateRelative(-1));
    $("btnNext").addEventListener("click", () => navigateRelative(1));
  }

  function renderJudgeResultHtml(prob, res) {
    if (!res) {
      return `
        <div class="judge-banner info">
          <span>准备就绪：编写代码后点击右上角“▶ 运行评测”即可验证所有公开与隐藏测试用例</span>
        </div>
      `;
    }
    if (res.loading) {
      return `<div class="judge-banner info"><span>⏳ ${escapeHtml(res.loadingMessage || "正在编译并执行测试用例，请稍候...")}</span></div>`;
    }
    if (!res.ok) {
      const msg = res.compileError || res.sqlError || res.error || "评测执行失败";
      return `
        <div class="judge-banner fail"><span>❌ ${res.compileError ? "编译错误 (CE)" : res.sqlError ? "SQL 执行错误" : "运行异常"}</span></div>
        <pre class="q-code" style="font-size:12px;margin:0;white-space:pre-wrap;">${escapeHtml(msg)}</pre>
      `;
    }

    if (prob.kind === "sql") {
      const renderTbl = (cols, rows) => {
        if (!cols || !cols.length) return "<div style='font-size:12px;color:#64748b;'>空结果集</div>";
        return `
          <table class="sql-table">
            <thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
            <tbody>
              ${rows.map((r) => `<tr>${r.map((v) => `<td>${escapeHtml(v)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        `;
      };
      return `
        <div class="judge-banner ${res.passed ? "ac" : "fail"}">
          <span>${res.passed ? "✅ Accepted！SQL 查询结果与标准答案完全一致" : "❌ Wrong Answer：查询结果与期望不匹配"}</span>
          <span>耗时 ${res.timeMs} ms</span>
        </div>
        <div class="tc-diff">
          <div>
            <strong style="font-size:12px;">你的查询输出（${(res.userRows || []).length} 行）</strong>
            <div class="sql-result-wrap">${renderTbl(res.userColumns, res.userRows)}</div>
          </div>
          <div>
            <strong style="font-size:12px;">期望查询输出（${(res.expectedRows || []).length} 行）</strong>
            <div class="sql-result-wrap">${renderTbl(res.expectedColumns, res.expectedRows)}</div>
          </div>
        </div>
      `;
    }

    const bannerCls = res.allPassed ? "ac" : "fail";
    const bannerTxt = res.allPassed
      ? `✅ Accepted！全部通过 ${res.passed} / ${res.total} 组测试用例（满分 ${prob.score} 分）`
      : `⚠️ 通过 ${res.passed} / ${res.total} 组测试用例（按通过率折算 ${Math.round((res.passed / res.total) * prob.score)} / ${prob.score} 分）`;

    const listHtml = (res.results || [])
      .map((tc) => {
        const detail =
          !tc.hidden && !tc.passed
            ? `
            <div class="tc-diff">
              <div><small>期望输出</small><pre>${escapeHtml(tc.expected)}</pre></div>
              <div><small>实际输出</small><pre>${escapeHtml(tc.actual || "(无输出)")}</pre></div>
            </div>
          `
            : "";
        const errHtml = tc.stderr ? `<pre style="margin:6px 0 0;color:#b91c1c;font-size:11.5px;white-space:pre-wrap;">${escapeHtml(tc.stderr)}</pre>` : "";
        return `
          <div class="tc-item">
            <div class="tc-head">
              <span>用例 #${tc.index} ${tc.hidden ? "（隐藏边界测试）" : "（公开样例）"}</span>
              <div>
                <span style="font-weight:500;color:#64748b;margin-right:8px;">${tc.timeMs} ms</span>
                <span class="status-chip status-${tc.status}">${tc.status}</span>
              </div>
            </div>
            ${detail}
            ${errHtml}
          </div>
        `;
      })
      .join("");

    return `
      <div class="judge-banner ${bannerCls}"><span>${bannerTxt}</span></div>
      <div class="tc-list">${listHtml}</div>
    `;
  }

  // 浏览器端 JavaScript 兜底评测器（离线直接双击 index.html 时仍可跑通 JS 算法题！）
  function normalizeOutClient(text) {
    const lines = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").map((l) => l.replace(/\s+$/, ""));
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines.join("\n");
  }

  function runJsInBrowser(code, testCases) {
    const results = [];
    let passed = 0;
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const logs = [];
      const mockFs = { readFileSync: () => tc.input };
      const mockRequire = (name) => {
        if (name === "fs") return mockFs;
        throw new Error(`浏览器离线模式仅内置 require('fs')，请启动 server.py 使用完整 Node.js 环境`);
      };
      const mockConsole = {
        log: (...args) => logs.push(args.map((a) => String(a)).join(" ")),
        error: (...args) => logs.push(args.map((a) => String(a)).join(" "))
      };
      const t0 = performance.now();
      try {
        const fn = new Function("require", "console", code);
        fn(mockRequire, mockConsole);
        const dt = Math.round((performance.now() - t0) * 10) / 10;
        const actual = normalizeOutClient(logs.join("\n"));
        const exp = normalizeOutClient(tc.expected);
        const ok = actual === exp;
        if (ok) passed += 1;
        results.push({
          index: i + 1,
          hidden: Boolean(tc.hidden),
          status: ok ? "AC" : "WA",
          passed: ok,
          timeMs: dt,
          input: tc.hidden ? "[隐藏用例]" : tc.input,
          expected: tc.hidden ? "[隐藏用例]" : exp,
          actual: tc.hidden ? (ok ? "输出一致" : "与期望输出不一致") : actual,
          stderr: ""
        });
      } catch (err) {
        results.push({
          index: i + 1,
          hidden: Boolean(tc.hidden),
          status: "RE",
          passed: false,
          timeMs: 0,
          input: tc.hidden ? "[隐藏用例]" : tc.input,
          expected: tc.hidden ? "[隐藏用例]" : normalizeOutClient(tc.expected),
          actual: "",
          stderr: String(err && err.message ? err.message : err)
        });
      }
    }
    return {
      ok: true,
      passed,
      total: testCases.length,
      allPassed: passed === testCases.length,
      results
    };
  }

  // 浏览器端 WASM 引擎按需加载器（用于 GitHub Pages 无后端运行 Python 3 与 SQLite 3）
  const _scriptPromises = {};
  function loadScriptOnce(url) {
    if (_scriptPromises[url]) return _scriptPromises[url];
    _scriptPromises[url] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        delete _scriptPromises[url];
        reject(new Error(`加载浏览器评测引擎脚本失败: ${url}`));
      };
      document.head.appendChild(s);
    });
    return _scriptPromises[url];
  }

  let _pyodidePromise = null;
  async function getPyodideRuntime() {
    if (!_pyodidePromise) {
      _pyodidePromise = (async () => {
        await loadScriptOnce("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
        return await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
        });
      })().catch((err) => {
        _pyodidePromise = null;
        throw err;
      });
    }
    return _pyodidePromise;
  }

  let _sqlJsPromise = null;
  async function getSqlJsRuntime() {
    if (!_sqlJsPromise) {
      _sqlJsPromise = (async () => {
        await loadScriptOnce("https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js");
        return await window.initSqlJs({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/${file}`
        });
      })().catch((err) => {
        _sqlJsPromise = null;
        throw err;
      });
    }
    return _sqlJsPromise;
  }

  async function runPythonInBrowser(code, testCases, onProgress) {
    if (!code || !code.trim()) {
      return { ok: false, error: "代码为空，请编写程序后再运行。" };
    }
    if (onProgress) onProgress("首次运行正在加载浏览器端 Python 3 (Pyodide WASM) 引擎，约需 5–10 秒，后续秒级执行...");
    let pyodide;
    try {
      pyodide = await getPyodideRuntime();
    } catch (err) {
      return {
        ok: false,
        error: `浏览器端 Python 引擎加载失败（请检查网络连接，或切换 JavaScript / 本地运行 server.py）：${err.message}`
      };
    }

    if (onProgress) onProgress("Python 3 引擎已就绪，正在执行全部测试用例...");
    const harness = `
import io, sys, traceback, json

def __sdic_run_one(user_code, tc_input):
    old_in, old_out, old_err = sys.stdin, sys.stdout, sys.stderr
    sys.stdin = io.StringIO(tc_input)
    out_buf, err_buf = io.StringIO(), io.StringIO()
    sys.stdout, sys.stderr = out_buf, err_buf
    ok = True
    try:
        ns = {"__name__": "__main__"}
        exec(compile(user_code, "solution.py", "exec"), ns)
    except SystemExit as e:
        if e.code not in (None, 0):
            ok = False
            err_buf.write(f"SystemExit: {e.code}")
    except Exception:
        ok = False
        err_buf.write(traceback.format_exc())
    finally:
        sys.stdin, sys.stdout, sys.stderr = old_in, old_out, old_err
    return json.dumps({
        "ok": ok,
        "stdout": out_buf.getvalue(),
        "stderr": err_buf.getvalue()
    }, ensure_ascii=False)
`;
    pyodide.runPython(harness);
    const runner = pyodide.globals.get("__sdic_run_one");

    const results = [];
    let passed = 0;
    try {
      for (let i = 0; i < testCases.length; i++) {
        const tc = testCases[i];
        const t0 = performance.now();
        const rawJson = runner(code, String(tc.input || ""));
        const dt = Math.round((performance.now() - t0) * 10) / 10;
        const execRes = JSON.parse(rawJson);
        const actual = normalizeOutClient(execRes.stdout);
        const exp = normalizeOutClient(tc.expected);
        const ok = Boolean(execRes.ok) && actual === exp;
        if (ok) passed += 1;
        results.push({
          index: i + 1,
          hidden: Boolean(tc.hidden),
          status: ok ? "AC" : execRes.ok ? "WA" : "RE",
          passed: ok,
          timeMs: dt,
          input: tc.hidden ? "[隐藏用例]" : tc.input,
          expected: tc.hidden ? "[隐藏用例]" : exp,
          actual: tc.hidden ? (ok ? "输出一致" : "与期望输出不一致") : actual,
          stderr: String(execRes.stderr || "").slice(0, 600)
        });
      }
    } finally {
      if (runner && runner.destroy) runner.destroy();
    }
    return {
      ok: true,
      passed,
      total: testCases.length,
      allPassed: passed === testCases.length,
      results
    };
  }

  async function runSqlInBrowser(schemaSql, userSql, expectedSql, onProgress) {
    if (!userSql || !userSql.trim()) {
      return { ok: false, error: "SQL 语句为空，请编写 SELECT 查询后再执行。" };
    }
    const cleaned = userSql.trim().replace(/;+\s*$/, "").trim();
    const firstToken = cleaned
      .split(/\r?\n/)
      .filter((ln) => !ln.trim().startsWith("--"))
      .join(" ")
      .trim()
      .split(/\s+/)[0];
    if (!firstToken || !["SELECT", "WITH"].includes(firstToken.toUpperCase())) {
      return { ok: false, error: "仅允许执行 SELECT / WITH 查询语句。" };
    }

    if (onProgress) onProgress("首次运行正在加载浏览器端 SQLite 3 (sql.js WASM) 引擎...");
    let SQL;
    try {
      SQL = await getSqlJsRuntime();
    } catch (err) {
      return {
        ok: false,
        error: `浏览器端 SQLite 引擎加载失败（请检查网络连接，或本地运行 server.py）：${err.message}`
      };
    }

    const runFresh = (query) => {
      const db = new SQL.Database();
      try {
        db.run(schemaSql);
        const res = db.exec(query);
        if (!res || !res.length) return { cols: [], rows: [] };
        return { cols: res[0].columns, rows: res[0].values };
      } finally {
        db.close();
      }
    };

    const t0 = performance.now();
    let userOut;
    try {
      userOut = runFresh(cleaned);
    } catch (err) {
      return { ok: false, sqlError: `SQL 语法或执行错误：${err.message}` };
    }
    const dt = Math.round((performance.now() - t0) * 10) / 10;

    let expOut;
    try {
      expOut = runFresh(expectedSql);
    } catch (err) {
      return { ok: false, error: `参考答案 SQL 异常：${err.message}` };
    }

    const normRows = (rows) =>
      JSON.stringify(
        rows.map((r) => r.map((v) => (typeof v === "number" ? Math.round(v * 10000) / 10000 : v)))
      );

    return {
      ok: true,
      passed: normRows(userOut.rows) === normRows(expOut.rows),
      timeMs: dt,
      userColumns: userOut.cols,
      userRows: userOut.rows,
      expectedColumns: expOut.cols,
      expectedRows: expOut.rows
    };
  }

  async function executeJudge(prob, sampleOnly) {
    const panel = $("judgePanel");
    const setLoading = (msg) => {
      panel.innerHTML = renderJudgeResultHtml(prob, { loading: true, loadingMessage: msg });
    };
    setLoading("正在编译并执行测试用例，请稍候...");

    if (prob.kind === "sql") {
      const userSql = $("codeEditor").value;
      state.sqlText[prob.id] = userSql;
      let data;
      if (serverOnline) {
        try {
          const resp = await fetch("/api/run-sql", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              schemaSql: prob.schemaSql,
              userSql,
              expectedSql: prob.expectedSql
            })
          });
          data = await resp.json();
        } catch (err) {
          data = { ok: false, error: `请求本地评测服务失败：${err.message}` };
        }
      } else {
        data = await runSqlInBrowser(prob.schemaSql, userSql, prob.expectedSql, setLoading);
      }
      state.sqlResults[prob.id] = data;
      if (data.ok && !data.passed) state.wrongBook[prob.id] = true;
      if (data.ok && data.passed) delete state.wrongBook[prob.id];
      saveState();
      panel.innerHTML = renderJudgeResultHtml(prob, data);
      renderModuleTabs();
      renderAnswerSheet();
      return;
    }

    const lang = state.codeLang[prob.id] || "python";
    const code = $("codeEditor").value;
    state.codeText[getCodeKey(prob.id, lang)] = code;
    const cases = sampleOnly ? prob.testCases.filter((tc) => !tc.hidden) : prob.testCases;

    let data;
    if (serverOnline) {
      try {
        const resp = await fetch("/api/run-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang, code, testCases: cases })
        });
        data = await resp.json();
      } catch (err) {
        data = { ok: false, error: `连接本地评测服务失败：${err.message}` };
      }
    } else if (lang === "javascript") {
      data = runJsInBrowser(code, cases);
    } else if (lang === "python") {
      data = await runPythonInBrowser(code, cases, setLoading);
    } else {
      data = {
        ok: false,
        error: `GitHub Pages 纯前端模式已支持 Python 3（WASM）、JavaScript 与 SQL（WASM）实时运行；如需在线编译运行 ${lang.toUpperCase()}，请克隆仓库并在本机执行 python3 server.py 后访问 http://127.0.0.1:8765。`
      };
    }

    if (!sampleOnly) {
      state.codeResults[prob.id] = data;
      if (data.ok && !data.allPassed) state.wrongBook[prob.id] = true;
      if (data.ok && data.allPassed) delete state.wrongBook[prob.id];
      saveState();
      renderModuleTabs();
      renderAnswerSheet();
    }
    panel.innerHTML = renderJudgeResultHtml(prob, data);
  }

  // ==================== 主观论述题渲染 ====================
  function renderEssayQuestion(eq) {
    const stage = $("questionStage");
    const text = state.essays[eq.id] || "";
    const isFlagged = Boolean(state.flagged[eq.id]);
    const idx = ALL_ITEMS.findIndex((x) => x.id === eq.id);
    const showSample = Boolean(openSolutionMap[eq.id]);
    const allowSample = state.mode === "practice" || state.submitted;
    const checks = state.essaySelfChecks[eq.id] || eq.rubric.map(() => false);
    const charCount = text.replace(/\s+/g, "").length;
    const pct = Math.min(100, Math.round((charCount / eq.recommendedWords) * 100));

    const rubricHtml = showSample
      ? `
        <div class="explain-box ok">
          <div class="explain-head"><span>📋 央企高分阅卷评分要点（可勾选自评）</span></div>
          <div class="rubric-list">
            ${eq.rubric
              .map(
                (r, i) => `
              <label class="rubric-item">
                <input type="checkbox" data-rubric-idx="${i}" ${checks[i] ? "checked" : ""} />
                <span>${escapeHtml(r)}</span>
              </label>
            `
              )
              .join("")}
          </div>
          <div style="margin-top:12px;">
            <strong>🏆 高分参考范文：</strong>
            <div style="white-space:pre-wrap;margin-top:6px;line-height:1.8;color:#1e293b;">${escapeHtml(eq.sampleAnswer)}</div>
          </div>
        </div>
      `
      : "";

    stage.innerHTML = `
      <div class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-num">第 ${eq.globalIndex} / ${ALL_ITEMS.length} 题</span>
            <span class="tag tag-navy">${escapeHtml(eq.subType || "案例分析 / 申论写作")}</span>
            <span class="tag tag-blue">满分 ${eq.score} 分 · 建议 ${eq.recommendedWords} 字</span>
          </div>
          <button class="q-flag-btn ${isFlagged ? "flagged" : ""}" id="btnFlagQ">
            ${isFlagged ? "🚩 已标记存疑" : "⚑ 标记存疑"}
          </button>
        </div>

        <h2 class="ide-title">${escapeHtml(eq.title)}</h2>
        <div class="passage-box" style="white-space:pre-wrap;">${escapeHtml(eq.scenario)}</div>

        <textarea class="essay-textarea" id="essayTextarea" placeholder="请在此分点作答（建议使用“总-分-总”或“一、二、三”结构化公文表达）...">${escapeHtml(text)}</textarea>

        <div class="word-bar">
          <span>当前有效字数：<strong id="essayWordCnt">${charCount}</strong> 字（目标 ${eq.recommendedWords} 字）</span>
          <span>达标进度：<strong>${pct}%</strong></span>
        </div>
        <div class="progress-bar" style="margin-bottom:16px;"><span id="essayWordBar" style="width:${pct}%"></span></div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${
            allowSample
              ? `<button class="btn-accent" id="btnToggleEssaySample">${showSample ? "收起评分要点与参考范文" : "查看央企评分标准与高分范文"}</button>`
              : `<span style="font-size:12.5px;color:#64748b;">全真模考交卷后将开放评分标准自评与高分范文</span>`
          }
        </div>

        ${rubricHtml}

        <div class="q-footer">
          <div class="q-nav-btns">
            <button class="btn-outline" id="btnPrev" ${idx === 0 ? "disabled" : ""}>← 上一题</button>
            <button class="btn-primary" id="btnNext" ${idx === ALL_ITEMS.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
          <button class="btn-primary" id="btnFinishExamInline">交卷并生成诊断报告</button>
        </div>
      </div>
    `;

    const ta = $("essayTextarea");
    ta.addEventListener("input", () => {
      state.essays[eq.id] = ta.value;
      const cnt = ta.value.replace(/\s+/g, "").length;
      const p = Math.min(100, Math.round((cnt / eq.recommendedWords) * 100));
      $("essayWordCnt").textContent = String(cnt);
      $("essayWordBar").style.width = `${p}%`;
      saveState();
      renderModuleTabs();
      renderAnswerSheet();
    });

    const toggleBtn = $("btnToggleEssaySample");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        openSolutionMap[eq.id] = !openSolutionMap[eq.id];
        renderEssayQuestion(eq);
      });
    }

    stage.querySelectorAll("input[data-rubric-idx]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const i = Number(cb.getAttribute("data-rubric-idx"));
        const arr = state.essaySelfChecks[eq.id] || eq.rubric.map(() => false);
        arr[i] = cb.checked;
        state.essaySelfChecks[eq.id] = arr;
        saveState();
      });
    });

    $("btnFlagQ").addEventListener("click", () => {
      state.flagged[eq.id] = !state.flagged[eq.id];
      saveState();
      renderAnswerSheet();
      renderEssayQuestion(eq);
    });
    $("btnPrev").addEventListener("click", () => navigateRelative(-1));
    $("btnNext").addEventListener("click", () => navigateRelative(1));
    $("btnFinishExamInline").addEventListener("click", () => submitExam(false));
  }

  // ==================== 交卷评分与多维诊断报告 ====================
  function computeScores() {
    let earnedTotal = 0;
    let maxTotal = 0;
    const modStats = {};

    window.EXAM_MODULES.forEach((mod) => {
      modStats[mod.id] = {
        id: mod.id,
        name: mod.name,
        shortName: mod.shortName,
        earned: 0,
        max: 0,
        answered: 0,
        correct: 0,
        total: 0
      };
    });

    ALL_ITEMS.forEach((item) => {
      const st = modStats[item.module];
      st.total += 1;
      st.max += item.score;
      maxTotal += item.score;

      if (isItemAnswered(item)) st.answered += 1;

      if (item.category === "objective") {
        if (isObjectiveCorrect(item)) {
          st.earned += item.score;
          st.correct += 1;
          earnedTotal += item.score;
        }
      } else if (item.category === "coding") {
        if (item.kind === "sql") {
          const r = state.sqlResults[item.id];
          if (r && r.ok && r.passed) {
            st.earned += item.score;
            st.correct += 1;
            earnedTotal += item.score;
          }
        } else {
          const r = state.codeResults[item.id];
          if (r && r.ok && r.total > 0) {
            const pts = Math.round((r.passed / r.total) * item.score);
            st.earned += pts;
            earnedTotal += pts;
            if (r.allPassed) st.correct += 1;
          }
        }
      } else if (item.category === "essay") {
        const checks = state.essaySelfChecks[item.id];
        let pts = 0;
        if (checks && checks.some(Boolean)) {
          const ratio = checks.filter(Boolean).length / item.rubric.length;
          pts = Math.round(ratio * item.score);
        } else {
          const len = (state.essays[item.id] || "").replace(/\s+/g, "").length;
          if (len >= item.recommendedWords * 0.75) pts = Math.round(item.score * 0.75);
          else if (len >= 120) pts = Math.round(item.score * 0.45);
          else if (len >= 30) pts = Math.round(item.score * 0.2);
        }
        st.earned += pts;
        earnedTotal += pts;
        if (pts >= item.score * 0.7) st.correct += 1;
      }
    });

    return {
      earnedTotal,
      maxTotal,
      pct100: maxTotal ? Math.round((earnedTotal / maxTotal) * 100) : 0,
      modStats: Object.values(modStats)
    };
  }

  function submitExam(autoByTimeout) {
    if (!state.submitted && !autoByTimeout) {
      const unanswered = ALL_ITEMS.filter((x) => !isItemAnswered(x)).length;
      if (unanswered > 0) {
        const ok = window.confirm(`当前还有 ${unanswered} 道题未作答/未提交评测，确认现在交卷并生成诊断报告吗？`);
        if (!ok) return;
      }
    }
    state.submitted = true;
    // 将客观错题自动录入错题本
    ALL_ITEMS.forEach((item) => {
      if (item.category === "objective" && !isObjectiveCorrect(item)) {
        state.wrongBook[item.id] = true;
      }
    });
    saveState();
    showView("report");
  }

  function buildRadarSvg(modStats) {
    const size = 280;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 92;
    const n = modStats.length;

    const pt = (i, r) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    let rings = "";
    [0.25, 0.5, 0.75, 1].forEach((k) => {
      const poly = modStats.map((_, i) => pt(i, radius * k).map((v) => v.toFixed(1)).join(",")).join(" ");
      rings += `<polygon points="${poly}" fill="none" stroke="#d9e3f0" stroke-width="1"/>`;
    });

    let axes = "";
    let labels = "";
    modStats.forEach((m, i) => {
      const [x, y] = pt(i, radius);
      axes += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#d9e3f0" stroke-width="1"/>`;
      const [lx, ly] = pt(i, radius + 24);
      const pct = m.max ? Math.round((m.earned / m.max) * 100) : 0;
      labels += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#12376a">${escapeHtml(m.shortName)} ${pct}%</text>`;
    });

    const dataPts = modStats
      .map((m, i) => {
        const ratio = m.max ? Math.max(0.08, m.earned / m.max) : 0.08;
        return pt(i, radius * ratio).map((v) => v.toFixed(1)).join(",");
      })
      .join(" ");

    return `
      <svg viewBox="0 0 ${size} ${size}" width="280" height="280" style="display:block;margin:0 auto;">
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="rgba(29,95,209,0.22)" stroke="#1d5fd1" stroke-width="2.5"/>
        ${labels}
      </svg>
    `;
  }

  function renderReport() {
    const res = computeScores();
    const usedSec = Math.max(0, EXAM_TOTAL_SECONDS - state.remainingSeconds);
    const level =
      res.pct100 >= 85
        ? { text: "稳过线 · 顶尖竞争力", cls: "tag-green" }
        : res.pct100 >= 70
          ? { text: "有望进面 · 强化编程与薄弱项", cls: "tag-blue" }
          : { text: "冲刺提分区 · 重点攻克错题与高频算法", cls: "tag-amber" };

    const weakest = [...res.modStats].sort((a, b) => a.earned / a.max - b.earned / b.max).slice(0, 2);

    $("reportContainer").innerHTML = `
      <div class="report-top">
        <div>
          <div class="hero-tags">
            <span class="tag tag-navy">国投高新 2027届模拟笔试诊断报告</span>
            <span class="tag ${level.cls}">${level.text}</span>
          </div>
          <div class="score-hero">
            <span class="score-big">${res.pct100}</span>
            <span class="score-sub">折合百分制（原始总分 ${res.earnedTotal} / ${res.maxTotal} 分）</span>
          </div>
          <div style="font-size:13.5px;color:#475569;display:flex;flex-wrap:wrap;gap:14px;">
            <span>⏱ 累计用时：<strong>${formatTime(usedSec)}</strong></span>
            <span>⚠️ 模考切屏记录：<strong>${state.tabSwitches} 次</strong></span>
            <span>📌 错题本待复习：<strong>${Object.values(state.wrongBook).filter(Boolean).length} 题</strong></span>
          </div>
          <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;">
            <button class="btn-primary" id="btnReviewAll">📖 返回逐题复盘（全解析）</button>
            <button class="btn-accent" id="btnReviewWrong">📌 仅复盘错题</button>
            <button class="btn-outline" id="btnExportMd">⬇ 导出 Markdown 复盘笔记</button>
            <button class="btn-outline" id="btnReExam">🔄 重新开启模考</button>
          </div>
        </div>
        <div>
          ${buildRadarSvg(res.modStats)}
        </div>
      </div>

      <h3 style="margin:22px 0 8px;color:#0c264a;">分模块得分明细</h3>
      <table class="report-mod-table">
        <thead>
          <tr><th>模块名称</th><th>已作答 / 总题数</th><th>得分 / 满分</th><th>得分率</th><th>冲刺建议</th></tr>
        </thead>
        <tbody>
          ${res.modStats
            .map((m) => {
              const rate = m.max ? Math.round((m.earned / m.max) * 100) : 0;
              const advice =
                rate >= 85
                  ? "优势项，保持考场手感"
                  : rate >= 60
                    ? "可再拔高，复盘错题与边界条件"
                    : "核心提分突破口，优先刷透解析与模板";
              return `
                <tr>
                  <td><strong>${escapeHtml(m.name)}</strong></td>
                  <td>${m.answered} / ${m.total}</td>
                  <td><strong>${m.earned}</strong> / ${m.max}</td>
                  <td><span class="tag ${rate >= 80 ? "tag-green" : rate >= 60 ? "tag-blue" : "tag-red"}">${rate}%</span></td>
                  <td style="color:#475569;">${advice}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>

      <div class="notice-banner" style="background:#eef4ff;border-color:#bfdbfe;">
        <div class="notice-title" style="color:#12376a;">🎯 距离 12月11日 14:00 笔试 · 针对性冲刺建议</div>
        <div class="notice-items" style="color:#1e3a8a;">
          <span>1. 当前得分率偏低的两个模块为：<strong>${weakest.map((w) => w.name).join("、")}</strong>，建议立刻点击“仅复盘错题”并结合右上角《考前宝典》逐个击破。</span>
          <span>2. 编程题在国考云采用 ACM 标准输入输出模式，请确保至少熟练背诵一种语言的 I/O 模板（Python 推荐 <code>sys.stdin.read().split()</code>），并对 0-1 背包、BFS、滑动窗口、区间合并四类高频模型做到 10 分钟内无错手写。</span>
          <span>3. 主观论述题可在复盘视图中展开“评分要点”自评打分，背熟“主数据 MDM + 业财一体 + 预测性维护 PdM + 数据分类分级安全”和“耐心资本 + 新质生产力”四组高频得分框架。</span>
        </div>
      </div>
    `;

    $("btnReviewAll").addEventListener("click", () => {
      state.sheetFilter = "all";
      showView("exam");
    });

    $("btnReviewWrong").addEventListener("click", () => {
      state.sheetFilter = "wrong";
      const firstWrong = ALL_ITEMS.find((x) => isItemWrong(x) || state.wrongBook[x.id]);
      if (firstWrong) state.currentId = firstWrong.id;
      showView("exam");
    });

    $("btnExportMd").addEventListener("click", () => exportMarkdownReport(res));

    $("btnReExam").addEventListener("click", () => {
      if (!window.confirm("确定清空当前作答并重新开始 120 分钟模考吗？")) return;
      state = defaultState();
      state.mode = "mock";
      saveState();
      showView("exam");
      startTimer();
    });
  }

  function exportMarkdownReport(res) {
    const lines = [
      "# 国投高新 2027届校招（运营管理岗·数字化转型方向）模考复盘笔记",
      "",
      `- 折合百分制得分：**${res.pct100} 分**（原始分 ${res.earnedTotal} / ${res.maxTotal}）`,
      `- 导出时间：${new Date().toLocaleString("zh-CN")}`,
      "",
      "## 一、分模块成绩",
      "| 模块 | 得分/满分 | 得分率 |",
      "| --- | --- | --- |"
    ];
    res.modStats.forEach((m) => {
      const rate = m.max ? Math.round((m.earned / m.max) * 100) : 0;
      lines.push(`| ${m.name} | ${m.earned}/${m.max} | ${rate}% |`);
    });

    lines.push("", "## 二、错题与待巩固清单");
    const wrongItems = ALL_ITEMS.filter((x) => isItemWrong(x) || state.wrongBook[x.id]);
    if (!wrongItems.length) {
      lines.push("本次无错题记录，状态极佳！");
    } else {
      wrongItems.forEach((item) => {
        if (item.category === "objective") {
          lines.push(
            `### 第 ${item.globalIndex} 题（${item.id}）`,
            `- **题干**：${item.stem.replace(/\n/g, " ")}`,
            `- **你的答案**：${(state.answers[item.id] || []).join(",") || "未答"} ｜ **正确答案**：${item.answer.join(",")}`,
            `- **解析**：${item.explanation}`,
            ""
          );
        } else if (item.category === "coding") {
          lines.push(
            `### 第 ${item.globalIndex} 题：${item.title}`,
            `- **核心思路**：${item.analysis.replace(/\n/g, " ")}`,
            ""
          );
        }
      });
    }

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "国投高新2027笔试复盘笔记.md";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("已导出 Markdown 复盘笔记！");
  }

  // ==================== 考前宝典弹窗 ====================
  function renderGuideModal() {
    const tabs = $("guideTabs");
    tabs.innerHTML = window.CHEATSHEET_SECTIONS.map(
      (s) =>
        `<button class="chip ${s.id === currentGuideId ? "active" : ""}" style="flex:none;padding:6px 12px;" data-gid="${s.id}">${escapeHtml(s.title)}</button>`
    ).join("");
    tabs.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentGuideId = btn.getAttribute("data-gid");
        renderGuideModal();
      });
    });
    const active = window.CHEATSHEET_SECTIONS.find((s) => s.id === currentGuideId) || window.CHEATSHEET_SECTIONS[0];
    $("guideContent").innerHTML = active.html;
  }

  // ==================== 计算器 & 草稿纸 ====================
  let calcBuf = "";
  function initCalculator() {
    const display = $("calcDisplay");
    const expr = $("calcExpr");
    $("calcGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-k]");
      if (!btn) return;
      const k = btn.getAttribute("data-k");
      if (k === "C") {
        calcBuf = "";
        display.value = "0";
        expr.textContent = "\u00a0";
      } else if (k === "BACK") {
        calcBuf = calcBuf.slice(0, -1);
        display.value = calcBuf || "0";
      } else if (k === "%") {
        if (calcBuf) {
          calcBuf = `(${calcBuf})/100`;
          display.value = calcBuf;
        }
      } else if (k === "=") {
        if (!calcBuf) return;
        if (!/^[0-9+\-*/().\s]+$/.test(calcBuf)) {
          display.value = "Error";
          return;
        }
        try {
          const val = Function(`"use strict"; return (${calcBuf});`)();
          expr.textContent = `${calcBuf} =`;
          const rounded = Number.isFinite(val) ? Math.round(val * 1000000) / 1000000 : "Error";
          calcBuf = String(rounded);
          display.value = calcBuf;
        } catch {
          display.value = "Error";
        }
      } else {
        calcBuf += k;
        display.value = calcBuf;
      }
    });
  }

  // ==================== 全局事件绑定 ====================
  function initEvents() {
    $("btnHome").addEventListener("click", () => showView("home"));
    $("btnBackHome").addEventListener("click", () => showView("home"));

    $("btnStartMock").addEventListener("click", () => {
      if (state.submitted) {
        if (!window.confirm("上次模考已交卷，是否重置并开启新一轮 120 分钟全真模考？")) return;
        state = defaultState();
      }
      state.mode = "mock";
      state.sheetFilter = "all";
      saveState();
      showView("exam");
      startTimer();
      showToast("🚀 全真模考已开始：120 分钟倒计时与仿国考云防切屏监测已启动", 3500);
    });

    const essayBtn = $("btnStartEssay");
    if (essayBtn) {
      essayBtn.addEventListener("click", () => {
        state.mode = "practice";
        state.sheetFilter = "all";
        state.currentId = "essay-03";
        saveState();
        showView("exam");
        showToast("🏛️ 已进入技术简答、高可用架构与 IT 项目管理大题专区", 2500);
      });
    }

    $("btnStartAlgo").addEventListener("click", () => {
      state.mode = "practice";
      state.sheetFilter = "all";
      state.currentId = "code-01";
      saveState();
      showView("exam");
      showToast("💻 已进入 ACM 模式算法编程与 SQL 实战专区", 2500);
    });

    $("btnStartPractice").addEventListener("click", () => {
      state.mode = "practice";
      state.sheetFilter = "all";
      saveState();
      showView("exam");
    });

    $("btnOpenWrongBook").addEventListener("click", () => {
      const firstWrong = ALL_ITEMS.find((x) => isItemWrong(x) || state.wrongBook[x.id]);
      if (!firstWrong) {
        showToast("当前错题本为空，去做几道题检验实力吧！");
        return;
      }
      state.mode = "practice";
      state.sheetFilter = "wrong";
      state.currentId = firstWrong.id;
      saveState();
      showView("exam");
    });

    $("btnResetAll").addEventListener("click", () => {
      if (!window.confirm("确认清空全部本地作答记录、代码与错题本吗？")) return;
      state = defaultState();
      openSolutionMap = {};
      saveState();
      renderHome();
      showToast("已清空所有本地作答记录");
    });

    $("btnToggleTimer").addEventListener("click", () => {
      if (state.timerRunning) pauseTimer();
      else startTimer();
    });

    $("btnSubmitExam").addEventListener("click", () => {
      if (state.submitted) showView("report");
      else submitExam(false);
    });
    $("btnSheetSubmit").addEventListener("click", () => {
      if (state.submitted) showView("report");
      else submitExam(false);
    });

    // 答题卡筛选
    document.querySelectorAll(".sheet-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.sheetFilter = chip.getAttribute("data-filter");
        saveState();
        renderAnswerSheet();
      });
    });

    // 宝典、计算器、草稿纸
    $("btnOpenGuide").addEventListener("click", () => {
      renderGuideModal();
      $("modalGuide").style.display = "flex";
    });
    $("btnOpenCalc").addEventListener("click", () => {
      const p = $("panelCalc");
      p.style.display = p.style.display === "none" ? "block" : "none";
    });
    $("btnOpenScratch").addEventListener("click", () => {
      const p = $("panelScratch");
      p.style.display = p.style.display === "none" ? "block" : "none";
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $(btn.getAttribute("data-close")).style.display = "none";
      });
    });

    $("modalGuide").addEventListener("click", (e) => {
      if (e.target === $("modalGuide")) $("modalGuide").style.display = "none";
    });

    const scratch = $("scratchTextarea");
    scratch.value = state.scratchpad || "";
    scratch.addEventListener("input", () => {
      state.scratchpad = scratch.value;
      saveState();
    });
    $("btnClearScratch").addEventListener("click", () => {
      scratch.value = "";
      state.scratchpad = "";
      saveState();
    });

    // 键盘快捷键（客观题 A/B/C/D 与左右翻页）
    document.addEventListener("keydown", (e) => {
      if ($("viewExam").style.display === "none") return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
      const item = getItemById(state.currentId);
      if (e.key === "ArrowLeft") {
        navigateRelative(-1);
      } else if (e.key === "ArrowRight") {
        navigateRelative(1);
      } else if (item.category === "objective" && !state.submitted) {
        const up = e.key.toUpperCase();
        const mapNum = { "1": "A", "2": "B", "3": "C", "4": "D" };
        const chosen = ["A", "B", "C", "D"].includes(up) ? up : mapNum[e.key];
        if (chosen && item.options.some((o) => o.key === chosen)) {
          if (item.type === "single") {
            state.answers[item.id] = [chosen];
          } else {
            const set = new Set(state.answers[item.id] || []);
            if (set.has(chosen)) set.delete(chosen);
            else set.add(chosen);
            state.answers[item.id] = Array.from(set).sort();
          }
          saveState();
          renderModuleTabs();
          renderAnswerSheet();
          renderObjectiveQuestion(item);
        }
      }
    });
  }

  // ==================== 启动 ====================
  initCalculator();
  initEvents();
  checkBackendHealth();
  showView("home");
})();
