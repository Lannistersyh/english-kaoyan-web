(() => {
  "use strict";

  function boot() {
    const main = document.querySelector("#main-content");
    const passages = window.translationPassages;
    if (!main) return;
    if (!Array.isArray(passages) || passages.length === 0) {
      const loading = document.querySelector("#loading");
      if (loading) loading.textContent = "题库加载失败。请刷新页面重试。";
      return;
    }

  const PREFIX = "kaoyan-translation:2026:";
  const RESUME_KEY = PREFIX + "resume";
  const MASTERY_KEY = PREFIX + "cards:mastery";
  const CARD_PREFS_KEY = PREFIX + "cards:prefs";
  const PRACTICE_LINK = document.querySelector("#practice-link");
  const CARDS_LINK = document.querySelector("#cards-link");
  const FOOTER = document.querySelector("#site-footer");

  const states = new Map();
  const passageById = new Map(passages.map((p) => [p.id, p]));
  let canSave = true;
  let displayedRoute = null;
  let offlineStatus = window.__OFFLINE_SINGLE_FILE__ ? "single" : "checking";
  let activeSpeakerBtn = null;
  let speechResetTimer = null;
  let keyboardBound = false;
  let cardRenderState = null;

  const SPEAKER_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';

  function readStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      if (!(error instanceof SyntaxError)) canSave = false;
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      canSave = true;
      return true;
    } catch {
      canSave = false;
      return false;
    }
  }

  function normalizeRecord(data, checkCount) {
    return {
      draft: typeof data?.draft === "string" ? data.draft.slice(0, 6000) : "",
      reviewed: data?.reviewed === true,
      checked: Array.from({ length: checkCount }, (_, i) => data?.checked?.[i] === true)
    };
  }

  function normalizeMastery(data) {
    const out = {};
    if (data && typeof data === "object" && !Array.isArray(data)) {
      for (const [key, val] of Object.entries(data)) {
        if (val === "known" || val === "review") out[key] = val;
      }
    }
    return out;
  }

  function normalizeCardPrefs(data) {
    const scope = typeof data?.scope === "string" && (["all", "authentic", "mock"].includes(data.scope) || passageById.has(data.scope))
      ? data.scope
      : "all";
    const filter = ["all", "todo", "known"].includes(data?.filter) ? data.filter : "all";
    const accent = data?.accent === "en-US" ? "en-US" : "en-GB";
    const viewMode = data?.viewMode === "list" ? "list" : "card";
    const shuffled = data?.shuffled === true;
    return { scope, filter, accent, viewMode, shuffled };
  }

  function prepareArticle(groups) {
    const targets = new Map();
    const paragraphs = groups.flat().map((raw) => {
      const segments = [];
      let position = 0;
      for (const match of raw.matchAll(/\[(\d{2})\](.*?)\[\/\]/g)) {
        const number = Number(match[1]);
        segments.push({ text: raw.slice(position, match.index) });
        segments.push({ text: match[2], number });
        targets.set(number, match[2]);
        position = match.index + match[0].length;
      }
      segments.push({ text: raw.slice(position) });
      return segments;
    });
    return { targets, paragraphs };
  }

  function questionKey(passage, question) {
    return PREFIX + passage.id + ":" + question.number;
  }

  function cardKey(passage, question, word) {
    return passage.id + ":" + question.number + ":" + word;
  }

  function initDataFromStorage() {
    const legacy = readStorage("kaoyan-translation-2024-v1");
    for (const passage of passages) {
      if (passage.reading && !passage.original) {
        passage.original = prepareArticle(passage.reading);
      }
      const records = new Map();
      for (const question of passage.questions) {
        const data = readStorage(questionKey(passage, question)) ?? (passage.id === "2024" ? legacy?.[question.number] : null);
        records.set(question.number, normalizeRecord(data, question.checks.length));
      }
      states.set(passage.id, records);
    }
  }

  initDataFromStorage();
  let resume = readStorage(RESUME_KEY);
  let cardMastery = normalizeMastery(readStorage(MASTERY_KEY));
  let cardPrefs = normalizeCardPrefs(readStorage(CARD_PREFS_KEY));
  let shuffledOrderCache = { signature: "", keys: [] };

  function stateFor(passage, question) {
    return states.get(passage.id).get(question.number);
  }

  function updateRecord(passage, question, transform) {
    const key = questionKey(passage, question);
    const latest = readStorage(key);
    const state = latest && canSave ? normalizeRecord(latest, question.checks.length) : stateFor(passage, question);
    const changed = transform(state);
    states.get(passage.id).set(question.number, changed);
    writeStorage(key, changed);
  }

  function setCardStatus(key, status) {
    if (status === "known" || status === "review") {
      cardMastery[key] = status;
    } else {
      delete cardMastery[key];
    }
    writeStorage(MASTERY_KEY, cardMastery);
  }

  function saveCardPrefs(patch) {
    cardPrefs = { ...cardPrefs, ...patch };
    writeStorage(CARD_PREFS_KEY, cardPrefs);
  }

  function chapterProgress(passage) {
    return passage.questions.filter((q) => stateFor(passage, q).reviewed).length;
  }

  function chapterDraftCount(passage) {
    return passage.questions.filter((q) => !stateFor(passage, q).reviewed && stateFor(passage, q).draft.trim()).length;
  }

  function unfinished(passage) {
    return passage.questions.find((q) => !stateFor(passage, q).reviewed) ?? passage.questions[0];
  }

  function normalizePractice(passage, number) {
    return passage.questions.find((q) => q.number === Number(number)) ?? unfinished(passage);
  }

  function practicePath(passage, question) {
    return "#/practice/" + passage.id + "/" + question.number;
  }

  function cardsPath(passage, index = 0) {
    return "#/cards/" + passage.id + "/" + (index + 1);
  }

  function resumePath() {
    const previous = passageById.get(resume?.id);
    if (previous) {
      const question = normalizePractice(previous, resume.number);
      if (!stateFor(previous, question).reviewed) return practicePath(previous, question);
      if (chapterProgress(previous) < previous.questions.length) return practicePath(previous, unfinished(previous));
    }
    const first = passages.find((p) => chapterProgress(p) < p.questions.length) ?? passages[0];
    return practicePath(first, unfinished(first));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function inflectedPattern(word) {
    const clean = word.trim();
    if (!clean) return "";
    if (clean.length < 3) return escapeRegex(clean);
    if (clean.endsWith("e") && clean.length >= 4) {
      const stem = escapeRegex(clean.slice(0, -1));
      return `${stem}(?:e|es|ed|ing)`;
    }
    if (clean.endsWith("y") && clean.length >= 4) {
      const stem = escapeRegex(clean.slice(0, -1));
      return `${stem}(?:y|ies|ied|ying)`;
    }
    return `${escapeRegex(clean)}(?:s|es|ed|ing|d)?`;
  }

  function highlightTermInSentence(sentence, term) {
    if (!sentence) return "";
    const cleanTerm = String(term ?? "").trim();
    if (!cleanTerm) return escapeHtml(sentence);
    const words = cleanTerm.split(/\s+/).filter(Boolean);
    const patternText = words.length === 1
      ? `\\b${inflectedPattern(words[0])}\\b`
      : `\\b${inflectedPattern(words[0])}${words.slice(1).map((w) => `\\s+${escapeRegex(w)}`).join("")}\\b`;
    try {
      const regex = new RegExp(patternText, "gi");
      let lastIndex = 0;
      let out = "";
      let matched = false;
      for (const match of sentence.matchAll(regex)) {
        matched = true;
        out += escapeHtml(sentence.slice(lastIndex, match.index));
        out += `<mark class="term-hit">${escapeHtml(match[0])}</mark>`;
        lastIndex = match.index + match[0].length;
      }
      if (!matched) return escapeHtml(sentence);
      return out + escapeHtml(sentence.slice(lastIndex));
    } catch {
      return escapeHtml(sentence);
    }
  }

  function allCards() {
    return passages.flatMap((passage) =>
      passage.questions.flatMap((question) =>
        question.words.map(([word, explanation], idx) => ({
          key: cardKey(passage, question, word),
          passage,
          question,
          word,
          explanation,
          sentence: passage.original?.targets.get(question.number) || "",
          localIndex: idx
        }))
      )
    );
  }

  const ALL_CARDS = allCards();

  function masteryStats(cards = ALL_CARDS) {
    let known = 0;
    for (const c of cards) {
      if (cardMastery[c.key] === "known") known++;
    }
    return { total: cards.length, known, todo: cards.length - known };
  }

  function availability() {
    if (!FOOTER) return;
    const statusText = !canSave
      ? "当前浏览器限制本地写入，建议导出备份以免丢失进度。"
      : "译文、自评与词汇掌握进度保存在当前设备。";
    let badge = "";
    if (offlineStatus === "single") {
      badge = '<span class="offline-badge ready">离线单文件版 · 无需网络</span>';
    } else if (offlineStatus === "ready") {
      badge = '<span class="offline-badge ready">已启用离线缓存 · iOS 断网可用</span>';
    } else if (offlineStatus === "unsupported") {
      badge = '<span class="offline-badge">标准网页模式</span>';
    } else {
      badge = '<span class="offline-badge">正在准备离线缓存…</span>';
    }
    FOOTER.innerHTML = `<span>${escapeHtml(statusText)}</span>${badge}`;
  }

  function hasSpeechSupport() {
    return typeof window !== "undefined"
      && "speechSynthesis" in window
      && typeof window.SpeechSynthesisUtterance === "function";
  }

  function clearSpeechVisual() {
    if (speechResetTimer) {
      clearTimeout(speechResetTimer);
      speechResetTimer = null;
    }
    if (activeSpeakerBtn) {
      activeSpeakerBtn.classList.remove("speaking");
      activeSpeakerBtn = null;
    }
  }

  function speakText(text, accent, btn) {
    if (!hasSpeechSupport() || !text) return;
    try {
      const wasSameActive = activeSpeakerBtn === btn && window.speechSynthesis.speaking;
      window.speechSynthesis.cancel();
      clearSpeechVisual();
      if (wasSameActive) return;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = accent === "en-US" ? "en-US" : "en-GB";
      utterance.rate = 0.94;
      const voices = window.speechSynthesis.getVoices?.() || [];
      const exactVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(utterance.lang.toLowerCase()))
        || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      if (exactVoice) utterance.voice = exactVoice;

      if (btn) {
        btn.classList.add("speaking");
        activeSpeakerBtn = btn;
      }
      utterance.onend = clearSpeechVisual;
      utterance.onerror = clearSpeechVisual;
      speechResetTimer = setTimeout(clearSpeechVisual, 15000);
      window.speechSynthesis.speak(utterance);
    } catch {
      clearSpeechVisual();
    }
  }

  function safeReplaceHash(hash) {
    try {
      if (window.location.hash !== hash && window.location.protocol !== "file:") {
        history.replaceState(null, "", hash);
      }
    } catch {
      /* Safe no-op inside restricted webviews */
    }
  }

  function focusSafely(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch {
      /* Ignore focus failures */
    }
  }

  function showHeading(heading) {
    if (!heading) return;
    focusSafely(heading);
    heading.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function chapterRows(items) {
    return items.map((passage) => {
      const done = chapterProgress(passage);
      const drafts = chapterDraftCount(passage);
      const cardsDone = masteryStats(ALL_CARDS.filter((c) => c.passage === passage)).known;
      const cardTotal = passage.questions.reduce((s, q) => s + q.words.length, 0);
      return `
        <li>
          <a class="chapter-row" href="${practicePath(passage, unfinished(passage))}">
            <span class="chapter-badge">${escapeHtml(passage.badge)}</span>
            <span class="chapter-name-wrap">
              <span class="chapter-name">${escapeHtml(passage.title)}</span>
              <span class="chapter-sub">词汇已掌握 ${cardsDone}/${cardTotal}${drafts > 0 ? ` · ${drafts} 句草稿` : ""}</span>
            </span>
            <span class="chapter-score${done === passage.questions.length ? " complete" : ""}" aria-label="已自评 ${done} 题，共 ${passage.questions.length} 题">${done}<span class="score-slash"> / </span>${passage.questions.length}</span>
          </a>
        </li>`;
    }).join("");
  }

  function exportBackupPayload() {
    const records = {};
    for (const passage of passages) {
      for (const question of passage.questions) {
        const rec = stateFor(passage, question);
        if (rec.draft || rec.reviewed || rec.checked.some(Boolean)) {
          records[questionKey(passage, question)] = rec;
        }
      }
    }
    return JSON.stringify({
      app: "kaoyan-translation",
      version: 2,
      exportedAt: new Date().toISOString(),
      resume,
      records,
      cardMastery,
      cardPrefs
    }, null, 2);
  }

  function importBackupPayload(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("备份文件格式无效。");
    }
    let recordCount = 0;
    const validKeys = new Set();
    for (const passage of passages) {
      for (const question of passage.questions) {
        validKeys.add(questionKey(passage, question));
      }
    }
    if (parsed.records && typeof parsed.records === "object") {
      for (const [k, v] of Object.entries(parsed.records)) {
        if (!validKeys.has(k)) continue;
        const parts = k.slice(PREFIX.length).split(":");
        const passage = passageById.get(parts[0]);
        const question = passage?.questions.find((q) => q.number === Number(parts[1]));
        if (!passage || !question) continue;
        const norm = normalizeRecord(v, question.checks.length);
        states.get(passage.id).set(question.number, norm);
        writeStorage(k, norm);
        recordCount++;
      }
    }
    let cardCount = 0;
    if (parsed.cardMastery && typeof parsed.cardMastery === "object") {
      const validCardKeys = new Set(ALL_CARDS.map((c) => c.key));
      const nextMastery = { ...cardMastery };
      for (const [k, v] of Object.entries(parsed.cardMastery)) {
        if (validCardKeys.has(k) && (v === "known" || v === "review")) {
          nextMastery[k] = v;
          cardCount++;
        }
      }
      cardMastery = nextMastery;
      writeStorage(MASTERY_KEY, cardMastery);
    }
    if (parsed.resume && typeof parsed.resume === "object" && passageById.has(parsed.resume.id)) {
      resume = { id: parsed.resume.id, number: Number(parsed.resume.number) || 46 };
      writeStorage(RESUME_KEY, resume);
    }
    return { recordCount, cardCount };
  }

  function renderHome() {
    const authentic = passages.filter((p) => !p.id.startsWith("mock"));
    const mock = passages.filter((p) => p.id.startsWith("mock"));
    const count = passages.reduce((total, p) => total + p.questions.length, 0);
    const done = passages.reduce((total, p) => total + chapterProgress(p), 0);
    const cardsStat = masteryStats();
    const isSingle = Boolean(window.__OFFLINE_SINGLE_FILE__);

    main.innerHTML = `
      <section class="hero" aria-labelledby="view-heading">
        <div class="hero-text">
          <p class="eyebrow">考研英语一 <span lang="en">PART C</span></p>
          <h1 id="view-heading" tabindex="-1">真题翻译专项</h1>
          <p class="hero-detail">5 篇历年真题 · 5 篇原创模拟 · 10 篇全原文离线可用</p>
          <div class="hero-actions">
            <a class="button hero-button" href="${resumePath()}">${resume ? "继续练习" : "开始练习"}</a>
            <a class="button hero-secondary" href="#/cards">词汇卡复习 (${cardsStat.todo > 0 ? `待记 ${cardsStat.todo}` : "已全部掌握"})</a>
          </div>
        </div>
        <div class="hero-stats">
          <section class="hero-progress" aria-label="翻译练习进度">
            <div class="hero-metric"><strong>${done}</strong><span> / ${count}</span></div>
            <p>已自评句数</p>
            <progress max="${count}" value="${done}" aria-label="已自评 ${done} 句，共 ${count} 句"></progress>
          </section>
          <section class="hero-progress" aria-label="词汇卡掌握进度">
            <div class="hero-metric"><strong>${cardsStat.known}</strong><span> / ${cardsStat.total}</span></div>
            <p>已掌握词卡</p>
            <progress max="${cardsStat.total}" value="${cardsStat.known}" aria-label="已掌握 ${cardsStat.known} 张，共 ${cardsStat.total} 张"></progress>
          </section>
        </div>
      </section>
      <div class="section-jumps" aria-label="跳到题库分类">
        <button type="button" data-jump="authentic-list">历年真题</button>
        <button type="button" data-jump="mock-list">原创模拟</button>
        <button type="button" data-jump="ios-tools">离线与备份</button>
      </div>
      <div class="catalog">
        <section class="chapter-group" id="authentic-list" aria-labelledby="authentic-title">
          <header class="group-title">
            <h2 id="authentic-title" tabindex="-1">历年真题</h2><span>2026–2022 · 全原文</span>
          </header>
          <ul class="chapter-list">${chapterRows(authentic)}</ul>
        </section>
        <section class="chapter-group mock-theme" id="mock-list" aria-labelledby="mock-title">
          <header class="group-title">
            <h2 id="mock-title" tabindex="-1">原创模拟</h2><span>5 篇 · 全原文</span>
          </header>
          <ul class="chapter-list">${chapterRows(mock)}</ul>
        </section>
      </div>
      <details class="tools-card" id="ios-tools">
        <summary>
          <span>iOS 离线与进度备份</span>
          <span class="tools-summary-meta">导出 · 恢复 · 单文件版</span>
        </summary>
        <div class="tools-body">
          <p class="tools-note">
            在 iPhone Safari 打开本页后，点底部「分享」→「添加到主屏幕」，即可离线打开「练习」与「词汇卡」。如果换设备或浏览器，可用下方按钮导出 JSON 进度备份。
          </p>
          <div class="tools-actions">
            <button type="button" class="button soft-button" id="export-backup-btn">导出进度备份 (.json)</button>
            <label class="button plain-button file-label">
              导入恢复备份
              <input type="file" id="import-backup-input" accept="application/json,.json">
            </label>
            ${isSingle ? "" : '<a class="button plain-button" href="./offline.html" download="kaoyan-translation-offline.html">下载 iPhone 离线单文件版</a>'}
          </div>
          <p class="tools-status" id="tools-status" aria-live="polite"></p>
        </div>
      </details>`;

    for (const button of main.querySelectorAll("[data-jump]")) {
      button.addEventListener("click", () => {
        const group = document.getElementById(button.dataset.jump);
        if (!group) return;
        const heading = group.querySelector("h2") || group;
        focusSafely(heading);
        group.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }

    const statusEl = main.querySelector("#tools-status");
    const exportBtn = main.querySelector("#export-backup-btn");
    const importInput = main.querySelector("#import-backup-input");

    exportBtn?.addEventListener("click", () => {
      const payload = exportBackupPayload();
      const stamp = new Date().toISOString().slice(0, 10);
      try {
        const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `kaoyan-translation-backup-${stamp}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        statusEl.textContent = "已导出备份文件。";
      } catch {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(payload).then(() => {
            statusEl.textContent = "已将备份内容复制到剪贴板，可粘贴保存。";
          }).catch(() => {
            statusEl.textContent = "当前环境限制下载，请在 Safari 中导出。";
          });
        }
      }
    });

    importInput?.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const { recordCount, cardCount } = importBackupPayload(text);
        statusEl.textContent = `导入成功：恢复 ${recordCount} 题译文/自评记录，${cardCount} 条词汇卡状态。`;
        setTimeout(() => render(false), 350);
      } catch (err) {
        statusEl.textContent = err?.message || "导入失败，请确认文件为有效的 JSON 备份。";
      } finally {
        event.target.value = "";
      }
    });
  }

  function articleMarkup(article, activeNumber) {
    return article.paragraphs.map((paragraph) => `<p>${paragraph.map((segment) => {
      if (!segment.number) return escapeHtml(segment.text);
      const active = segment.number === activeNumber ? " active-source" : "";
      return `<span class="article-target${active}"><span class="source-number">(${segment.number})</span> ${escapeHtml(segment.text)}</span>`;
    }).join("")}</p>`).join("");
  }

  function sourceMarkup(passage, question) {
    const targetSentence = passage.original?.targets.get(question.number);
    const linksMarkup = Array.isArray(passage.links) && passage.links.length > 0
      ? `<details class="source-links-fold"><summary>查看原卷外链参考</summary><div class="source-links">${passage.links.map((link, index) =>
          `<a class="button ${index === 0 ? "source-button" : "plain-button"}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
        ).join("")}</div></details>`
      : "";

    if (passage.original && targetSentence) {
      return `
        <p class="english target-line" lang="en" id="target-sentence">${escapeHtml(targetSentence)}</p>
        <details class="full-passage">
          <summary>展开文章全文</summary>
          <div lang="en" class="english passage-text">${articleMarkup(passage.original, question.number)}</div>
        </details>
        ${passage.sourceNote ? `<p class="source-note">${escapeHtml(passage.sourceNote)}</p>` : ""}
        ${linksMarkup}`;
    }
    return `
      <p class="source-note">${escapeHtml(passage.sourceNote || "")}</p>
      ${linksMarkup}`;
  }

  function recordStatus(state) {
    if (state.reviewed) return { kind: "reviewed", label: "已自评" };
    if (state.draft.trim()) return { kind: "draft", label: "有译文" };
    return { kind: "new", label: "待练习" };
  }

  function questionTabs(passage, selected) {
    return passage.questions.map((question) => {
      const status = recordStatus(stateFor(passage, question));
      return `
        <a class="question-tab ${status.kind}" data-question="${question.number}"
           href="${practicePath(passage, question)}"${selected === question ? ' aria-current="step"' : ""}
           aria-label="第 ${question.number} 题，${status.label}">
          <strong>${question.number}</strong><span>${status.label}</span>
        </a>`;
    }).join("");
  }

  function grammarEntriesMarkup(entries) {
    return entries.map(([name, definition]) => `
      <div class="definition">
        <dt>${escapeHtml(name)}</dt>
        <dd>${escapeHtml(definition)}</dd>
      </div>`).join("");
  }

  function wordEntriesMarkup(passage, question) {
    const speechOk = hasSpeechSupport();
    return question.words.map(([name, definition]) => {
      const key = cardKey(passage, question, name);
      const isKnown = cardMastery[key] === "known";
      return `
        <div class="definition">
          <dt lang="en">
            <span>${escapeHtml(name)}</span>
            <span class="word-dt-actions">
              ${speechOk ? `<button type="button" class="speak-btn" data-speak-text="${escapeHtml(name)}" aria-label="朗读 ${escapeHtml(name)}">${SPEAKER_SVG}<span>读</span></button>` : ""}
              <button type="button" class="mini-chip${isKnown ? " known" : ""}" data-toggle-word="${escapeHtml(key)}">${isKnown ? "✓ 已掌握" : "加入待记"}</button>
            </span>
          </dt>
          <dd>${escapeHtml(definition)}</dd>
        </div>`;
    }).join("");
  }

  function analysisMarkup(passage, question) {
    return `
      <section class="surface analysis" id="analysis" aria-labelledby="analysis-title" hidden>
        <header class="card-heading">
          <h2 id="analysis-title" tabindex="-1">第 ${question.number} 题解析</h2>
          <button id="return-to-draft" type="button" class="text-button">回到译文</button>
        </header>
        <div class="reference">
          <h3>参考译文</h3>
          <p>${escapeHtml(question.translation)}</p>
        </div>
        <section class="analysis-part">
          <h3>长难句分析</h3>
          <p class="spine">${escapeHtml(question.spine)}</p>
          <dl>${grammarEntriesMarkup(question.grammar)}</dl>
        </section>
        <section class="analysis-part">
          <h3>熟词生义与搭配</h3>
          <dl class="words">${wordEntriesMarkup(passage, question)}</dl>
        </section>
        <section class="analysis-part">
          <h3>上下文逻辑</h3>
          <p>${escapeHtml(question.logic)}</p>
        </section>
        <fieldset class="checklist">
          <legend>逐点自评</legend>
          ${question.checks.map((point, i) => `
            <label><input type="checkbox" data-check="${i}"><span>${escapeHtml(point)}</span></label>`
          ).join("")}
          <div class="checklist-footer">
            <span id="check-count" aria-live="polite"></span>
            <button type="button" id="review-toggle" class="button soft-button">标为已自评</button>
          </div>
        </fieldset>
      </section>`;
  }

  function pagerMarkup(passage, question) {
    const index = passage.questions.indexOf(question);
    const previous = passage.questions[index - 1];
    const next = passage.questions[index + 1];
    const nextPassage = passages[passages.indexOf(passage) + 1];
    const advance = next
      ? practicePath(passage, next)
      : nextPassage ? practicePath(nextPassage, unfinished(nextPassage)) : "#/";
    const advanceLabel = next ? "下一题" : nextPassage ? "下一篇" : "返回目录";
    return `
      <nav class="pager" aria-label="练习翻页">
        <a class="button plain-button" href="${previous ? practicePath(passage, previous) : "#/"}">${previous ? "上一题" : "返回目录"}</a>
        <a class="button plain-button" href="${advance}">${advanceLabel}</a>
      </nav>`;
  }

  function renderPractice(passage, question) {
    const group = passage.id.startsWith("mock") ? "mock-theme" : "";
    const title = escapeHtml(passage.title);
    const targetSentence = passage.original?.targets.get(question.number) || "";
    const speechOk = hasSpeechSupport() && Boolean(targetSentence);
    resume = { id: passage.id, number: question.number };
    writeStorage(RESUME_KEY, resume);

    main.innerHTML = `
      <div class="practice-view ${group}">
        <header class="practice-heading">
          <div>
            <p class="eyebrow">${escapeHtml(passage.edition)} <span>英译汉</span></p>
            <h1 id="view-heading" tabindex="-1">${title}</h1>
          </div>
          <a class="button plain-button chapter-vocab" href="${cardsPath(passage)}">本篇词汇</a>
        </header>
        <nav class="question-tabs" aria-label="本篇题号">${questionTabs(passage, question)}</nav>
        <div class="practice-grid">
          <section class="surface source" aria-labelledby="source-title">
            <header class="card-heading">
              <h2 id="source-title">第 ${question.number} 题原文</h2>
              <div class="heading-tools">
                ${speechOk ? `<button type="button" class="speak-btn" id="speak-target-btn" aria-label="朗读第 ${question.number} 题英文原句">${SPEAKER_SVG}<span>朗读原句</span></button>` : ""}
                <span class="small-tag">${escapeHtml(question.location)}</span>
              </div>
            </header>
            ${sourceMarkup(passage, question)}
          </section>
          <div class="response-side">
            <section class="surface draft" aria-labelledby="draft-label">
              <header class="card-heading">
                <h2 id="draft-label"><label for="answer-draft">我的译文</label></h2>
                <span id="draft-status" class="caption" aria-live="polite"></span>
              </header>
              <textarea id="answer-draft" lang="zh-CN" rows="5" maxlength="6000" spellcheck="false" placeholder="先写自己的译文，再对照解析。"></textarea>
              <button class="button primary-button" type="button" id="analysis-toggle" aria-controls="analysis" aria-expanded="false">查看解析</button>
            </section>
            ${analysisMarkup(passage, question)}
            ${pagerMarkup(passage, question)}
          </div>
        </div>
      </div>`;

    const answer = main.querySelector("#answer-draft");
    const analysis = main.querySelector("#analysis");
    const expand = main.querySelector("#analysis-toggle");
    const review = main.querySelector("#review-toggle");
    const checkCount = main.querySelector("#check-count");
    const saveStatus = main.querySelector("#draft-status");
    const checks = [...main.querySelectorAll("[data-check]")];
    const activeTab = main.querySelector('[aria-current="step"]');
    const article = main.querySelector(".full-passage");

    if (article) {
      article.addEventListener("toggle", () => {
        article.querySelector("summary").textContent = article.open ? "收起文章全文" : "展开文章全文";
      });
    }

    main.querySelector("#speak-target-btn")?.addEventListener("click", (e) => {
      speakText(targetSentence, cardPrefs.accent, e.currentTarget);
    });

    for (const btn of main.querySelectorAll("[data-speak-text]")) {
      btn.addEventListener("click", (e) => {
        speakText(btn.dataset.speakText, cardPrefs.accent, e.currentTarget);
      });
    }

    for (const chip of main.querySelectorAll("[data-toggle-word]")) {
      chip.addEventListener("click", () => {
        const key = chip.dataset.toggleWord;
        const next = cardMastery[key] === "known" ? "review" : "known";
        setCardStatus(key, next);
        chip.classList.toggle("known", next === "known");
        chip.textContent = next === "known" ? "✓ 已掌握" : "加入待记";
      });
    }

    function refresh() {
      const state = stateFor(passage, question);
      const status = recordStatus(state);
      activeTab.className = "question-tab " + status.kind;
      activeTab.querySelector("span").textContent = status.label;
      activeTab.setAttribute("aria-label", "第 " + question.number + " 题，" + status.label);
      checks.forEach((check, index) => { check.checked = state.checked[index]; });
      checkCount.textContent = "对上 " + state.checked.filter(Boolean).length + " / " + checks.length + " 点";
      review.textContent = state.reviewed ? "取消已自评" : "标为已自评";
      const chars = state.draft.trim().length;
      saveStatus.textContent = !canSave
        ? "无法保存"
        : chars > 0 ? `${chars} 字 · 已保存` : "";
      availability();
    }

    answer.value = stateFor(passage, question).draft;
    answer.addEventListener("input", () => {
      updateRecord(passage, question, (state) => ({ ...state, draft: answer.value }));
      refresh();
    });
    expand.addEventListener("click", () => {
      analysis.hidden = !analysis.hidden;
      expand.textContent = analysis.hidden ? "查看解析" : "收起解析";
      expand.setAttribute("aria-expanded", String(!analysis.hidden));
      if (!analysis.hidden) showHeading(analysis.querySelector("h2"));
    });
    main.querySelector("#return-to-draft").addEventListener("click", () => {
      focusSafely(expand);
      main.querySelector(".draft").scrollIntoView({ block: "start", behavior: "smooth" });
    });
    checks.forEach((check, index) => {
      check.addEventListener("change", () => {
        const isChecked = check.checked;
        updateRecord(passage, question, (state) => ({
          ...state,
          checked: state.checked.map((value, i) => (i === index ? isChecked : value))
        }));
        refresh();
      });
    });
    review.addEventListener("click", () => {
      updateRecord(passage, question, (state) => ({ ...state, reviewed: !state.reviewed }));
      refresh();
    });
    refresh();
  }

  function cardsForScope(scope) {
    if (scope === "all") return ALL_CARDS;
    if (scope === "authentic") return ALL_CARDS.filter((c) => !c.passage.id.startsWith("mock"));
    if (scope === "mock") return ALL_CARDS.filter((c) => c.passage.id.startsWith("mock"));
    const p = passageById.get(scope);
    return p ? ALL_CARDS.filter((c) => c.passage === p) : ALL_CARDS;
  }

  function shuffleKeys(keys) {
    const copy = [...keys];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function orderedDeck(scopeCards, forceReshuffle = false) {
    if (!cardPrefs.shuffled) return scopeCards;
    const signature = cardPrefs.scope + ":" + scopeCards.length;
    if (forceReshuffle || shuffledOrderCache.signature !== signature) {
      shuffledOrderCache = {
        signature,
        keys: shuffleKeys(scopeCards.map((c) => c.key))
      };
    }
    const byKey = new Map(scopeCards.map((c) => [c.key, c]));
    return shuffledOrderCache.keys.map((k) => byKey.get(k)).filter(Boolean);
  }

  function scopeThemeClass(scope) {
    if (scope === "mock" || scope.startsWith("mock")) return "mock-theme";
    return "";
  }

  function renderCards(routeScope, routeIndex) {
    const scope = routeScope ?? cardPrefs.scope;
    if (scope !== cardPrefs.scope) {
      saveCardPrefs({ scope });
    }
    const scopeCards = cardsForScope(scope);
    const stat = masteryStats(scopeCards);
    const ordered = orderedDeck(scopeCards);
    const filtered = ordered.filter((c) => {
      const isKnown = cardMastery[c.key] === "known";
      if (cardPrefs.filter === "todo") return !isKnown;
      if (cardPrefs.filter === "known") return isKnown;
      return true;
    });

    const totalFiltered = filtered.length;
    let index = 0;
    if (totalFiltered > 0) {
      if (typeof routeIndex === "number" && Number.isInteger(routeIndex)) {
        index = Math.max(0, Math.min(totalFiltered - 1, routeIndex));
      } else if (cardRenderState?.currentCardKey) {
        const found = filtered.findIndex((c) => c.key === cardRenderState.currentCardKey);
        if (found >= 0) index = found;
      }
    }

    const options = [
      `<option value="all"${scope === "all" ? " selected" : ""}>全部篇目（${ALL_CARDS.length} 词）</option>`,
      `<option value="authentic"${scope === "authentic" ? " selected" : ""}>历年真题 2026–2022（50 词）</option>`,
      `<option value="mock"${scope === "mock" ? " selected" : ""}>原创模拟 1–5（50 词）</option>`,
      ...passages.map((item) =>
        `<option value="${escapeHtml(item.id)}"${scope === item.id ? " selected" : ""}>${escapeHtml(item.edition + " · " + item.title)}（${item.questions.reduce((s, q) => s + q.words.length, 0)} 词）</option>`
      )
    ].join("");

    const speechOk = hasSpeechSupport();
    const isListMode = cardPrefs.viewMode === "list";

    let bodyMarkup = "";
    if (totalFiltered === 0) {
      const msgTitle = cardPrefs.filter === "todo" ? "本组词汇已全部掌握" : "暂无已掌握的词汇";
      const msgSub = cardPrefs.filter === "todo"
        ? `当前范围共 ${stat.total} 张词卡已全部标为「已掌握」。`
        : "可以在卡片或练习解析中把记住的词标为「已掌握」。";
      bodyMarkup = `
        <section class="surface cards-empty">
          <h2>${msgTitle}</h2>
          <p>${msgSub}</p>
          <div class="tools-actions" style="justify-content:center">
            <button type="button" class="button primary-button" id="cards-show-all-btn">查看全部 (${stat.total})</button>
            ${cardPrefs.filter === "todo" && stat.known > 0 ? '<button type="button" class="button plain-button" id="cards-reset-scope-btn">重置本组掌握标记</button>' : ""}
          </div>
        </section>`;
    } else if (isListMode) {
      bodyMarkup = `
        <div class="cards-list">
          ${filtered.map((c) => {
            const known = cardMastery[c.key] === "known";
            return `
              <article class="cards-list-item">
                <div class="cards-list-head">
                  <span class="cards-list-term" lang="en">${escapeHtml(c.word)}</span>
                  <div class="word-dt-actions">
                    ${speechOk ? `<button type="button" class="speak-btn" data-list-speak="${escapeHtml(c.word)}" aria-label="朗读 ${escapeHtml(c.word)}">${SPEAKER_SVG}<span>读</span></button>` : ""}
                    <button type="button" class="mini-chip${known ? " known" : ""}" data-list-toggle="${escapeHtml(c.key)}">${known ? "✓ 已掌握" : "待记忆"}</button>
                  </div>
                </div>
                <p>${escapeHtml(c.explanation)}</p>
                <div class="cards-list-meta">
                  <span>${escapeHtml(c.passage.edition)} · 第 ${c.question.number} 题</span>
                  <a class="text-button" href="${practicePath(c.passage, c.question)}">去第 ${c.question.number} 题</a>
                </div>
              </article>`;
          }).join("")}
        </div>`;
    } else {
      const card = filtered[index];
      const isKnown = cardMastery[card.key] === "known";
      const pct = Math.round(((index + 1) / totalFiltered) * 100);
      const sentenceHtml = card.sentence
        ? highlightTermInSentence(card.sentence, card.word)
        : "";
      const prevDisabled = totalFiltered <= 1;
      const nextDisabled = totalFiltered <= 1;

      bodyMarkup = `
        <div class="card-progress-track" aria-hidden="true">
          <div class="card-progress-fill" style="width:${pct}%"></div>
        </div>
        <section class="surface word-card" id="word-card" aria-labelledby="card-term">
          <div class="word-card-top">
            <p class="caption">第 ${index + 1} / ${totalFiltered} 张 · ${escapeHtml(card.passage.edition)} · 第 ${card.question.number} 题</p>
            <span class="card-status-badge${isKnown ? " known" : ""}">${isKnown ? "已掌握" : "待记忆"}</span>
          </div>
          <div class="word-card-body" id="card-tap-zone">
            <h2 id="card-term" lang="en">${escapeHtml(card.word)}</h2>
            ${speechOk ? `<div class="card-audio-row"><button type="button" class="speak-btn" id="speak-word-btn">${SPEAKER_SVG}<span>${cardPrefs.accent === "en-US" ? "美音朗读" : "英音朗读"}</span></button></div>` : ""}
            <button class="button primary-button" type="button" id="flip-card" aria-controls="card-answer" aria-expanded="false">查看本文释义</button>
          </div>
          <div id="card-answer" hidden>
            <p class="card-meaning">${escapeHtml(card.explanation)}</p>
            ${sentenceHtml ? `
              <div class="card-context">
                <div class="card-context-head">
                  <span>真题原句语境</span>
                  ${speechOk ? `<button type="button" class="speak-btn" id="speak-sentence-btn">${SPEAKER_SVG}<span>读原句</span></button>` : ""}
                </div>
                <p class="card-context-sentence" lang="en">${sentenceHtml}</p>
              </div>` : ""}
            <div class="card-answer-foot">
              <a class="text-button" href="${practicePath(card.passage, card.question)}">回到第 ${card.question.number} 题练习 →</a>
            </div>
          </div>
          <div class="card-mastery-bar">
            <button type="button" class="button plain-button" id="mark-review-btn">再记一下</button>
            <button type="button" class="button ok-button${isKnown ? " active" : ""}" id="mark-known-btn">${isKnown ? "✓ 已掌握" : "标记已掌握"}</button>
          </div>
        </section>
        <nav class="pager" aria-label="词汇卡翻页">
          <button type="button" class="button plain-button${prevDisabled ? " inactive" : ""}" id="card-prev-btn"${prevDisabled ? " disabled" : ""}>上一张</button>
          <button type="button" class="button plain-button${nextDisabled ? " inactive" : ""}" id="card-next-btn"${nextDisabled ? " disabled" : ""}>${index < totalFiltered - 1 ? "下一张" : "从头循环"}</button>
        </nav>
        <p class="swipe-hint">点卡片可看释义 · 左右滑动切换下一张</p>`;
    }

    main.innerHTML = `
      <section class="cards-view ${scopeThemeClass(scope)}">
        <header class="practice-heading">
          <div>
            <p class="eyebrow">考研英语一 <span>词汇回忆</span></p>
            <h1 id="view-heading" tabindex="-1">词汇卡</h1>
          </div>
          <div class="cards-head-meta">
            <span class="mastery-pill">已掌握 ${stat.known} / ${stat.total}</span>
          </div>
        </header>
        <div class="cards-controls">
          <div class="select-box">
            <label for="card-chapter">范围</label>
            <select id="card-chapter">${options}</select>
          </div>
          <div class="cards-bar">
            <div class="segmented" role="group" aria-label="词汇状态筛选">
              <button type="button" class="seg-btn" data-filter="all" aria-pressed="${cardPrefs.filter === "all"}">全部 (${stat.total})</button>
              <button type="button" class="seg-btn" data-filter="todo" aria-pressed="${cardPrefs.filter === "todo"}">待记忆 (${stat.todo})</button>
              <button type="button" class="seg-btn" data-filter="known" aria-pressed="${cardPrefs.filter === "known"}">已掌握 (${stat.known})</button>
            </div>
            <div class="cards-tools">
              <button type="button" class="seg-btn" id="toggle-shuffle-btn" aria-pressed="${cardPrefs.shuffled}">${cardPrefs.shuffled ? "已乱序" : "乱序"}</button>
              ${speechOk ? `<button type="button" class="seg-btn" id="toggle-accent-btn">${cardPrefs.accent === "en-US" ? "美音" : "英音"}</button>` : ""}
              <button type="button" class="seg-btn" id="toggle-view-btn" aria-pressed="${isListMode}">${isListMode ? "卡片模式" : "词表模式"}</button>
            </div>
          </div>
        </div>
        ${bodyMarkup}
      </section>`;

    cardRenderState = {
      scope,
      index,
      filtered,
      currentCardKey: filtered[index]?.key || null
    };

    const scopeSelect = main.querySelector("#card-chapter");
    scopeSelect?.addEventListener("change", (event) => {
      const nextScope = event.target.value;
      saveCardPrefs({ scope: nextScope });
      cardRenderState = null;
      if (passageById.has(nextScope)) {
        safeReplaceHash("#/cards/" + nextScope + "/1");
      } else {
        safeReplaceHash("#/cards");
      }
      renderCards(nextScope, 0);
    });

    for (const fBtn of main.querySelectorAll("[data-filter]")) {
      fBtn.addEventListener("click", () => {
        saveCardPrefs({ filter: fBtn.dataset.filter });
        renderCards(scope, 0);
      });
    }

    main.querySelector("#toggle-shuffle-btn")?.addEventListener("click", () => {
      const next = !cardPrefs.shuffled;
      saveCardPrefs({ shuffled: next });
      if (next) orderedDeck(scopeCards, true);
      renderCards(scope, 0);
    });

    main.querySelector("#toggle-accent-btn")?.addEventListener("click", () => {
      const next = cardPrefs.accent === "en-US" ? "en-GB" : "en-US";
      saveCardPrefs({ accent: next });
      renderCards(scope, index);
    });

    main.querySelector("#toggle-view-btn")?.addEventListener("click", () => {
      const next = cardPrefs.viewMode === "list" ? "card" : "list";
      saveCardPrefs({ viewMode: next });
      renderCards(scope, index);
    });

    main.querySelector("#cards-show-all-btn")?.addEventListener("click", () => {
      saveCardPrefs({ filter: "all" });
      renderCards(scope, 0);
    });

    main.querySelector("#cards-reset-scope-btn")?.addEventListener("click", () => {
      for (const c of scopeCards) setCardStatus(c.key, null);
      renderCards(scope, 0);
    });

    for (const btn of main.querySelectorAll("[data-list-speak]")) {
      btn.addEventListener("click", (e) => {
        speakText(btn.dataset.listSpeak, cardPrefs.accent, e.currentTarget);
      });
    }

    for (const btn of main.querySelectorAll("[data-list-toggle]")) {
      btn.addEventListener("click", () => {
        const key = btn.dataset.listToggle;
        const next = cardMastery[key] === "known" ? "review" : "known";
        setCardStatus(key, next);
        renderCards(scope, index);
      });
    }

    if (totalFiltered === 0 || isListMode) return;

    const card = filtered[index];
    const cardEl = main.querySelector("#word-card");
    const flip = main.querySelector("#flip-card");
    const answer = main.querySelector("#card-answer");
    const tapZone = main.querySelector("#card-tap-zone");
    let lastSwipeAt = 0;

    function toggleFlip() {
      if (!answer || !flip) return;
      answer.hidden = !answer.hidden;
      flip.textContent = answer.hidden ? "查看本文释义" : "隐藏释义";
      flip.setAttribute("aria-expanded", String(!answer.hidden));
    }

    function stepCard(delta) {
      if (totalFiltered <= 1) return;
      const nextIndex = (index + delta + totalFiltered) % totalFiltered;
      if (passageById.has(scope) && !cardPrefs.shuffled && cardPrefs.filter === "all") {
        safeReplaceHash("#/cards/" + scope + "/" + (nextIndex + 1));
      }
      renderCards(scope, nextIndex);
    }

    tapZone?.addEventListener("click", (e) => {
      if (Date.now() - lastSwipeAt < 280) return;
      if (e.target.closest("#speak-word-btn")) return;
      toggleFlip();
    });

    main.querySelector("#speak-word-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(card.word, cardPrefs.accent, e.currentTarget);
    });

    main.querySelector("#speak-sentence-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(card.sentence, cardPrefs.accent, e.currentTarget);
    });

    main.querySelector("#mark-review-btn")?.addEventListener("click", () => {
      setCardStatus(card.key, "review");
      const nextIdx = cardPrefs.filter === "known" ? index : (index + 1) % Math.max(1, totalFiltered);
      renderCards(scope, nextIdx);
    });

    main.querySelector("#mark-known-btn")?.addEventListener("click", () => {
      const nextState = cardMastery[card.key] === "known" ? "review" : "known";
      setCardStatus(card.key, nextState);
      const nextIdx = cardPrefs.filter === "todo" ? index : (index + 1) % Math.max(1, totalFiltered);
      renderCards(scope, nextIdx);
    });

    main.querySelector("#card-prev-btn")?.addEventListener("click", () => stepCard(-1));
    main.querySelector("#card-next-btn")?.addEventListener("click", () => stepCard(1));

    // Touch swipe for iOS
    if (cardEl) {
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let dragging = false;

      cardEl.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
        dragging = false;
        cardEl.style.transition = "none";
      }, { passive: true });

      cardEl.addEventListener("touchmove", (e) => {
        if (e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!dragging && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          dragging = true;
        }
        if (dragging) {
          const clamped = Math.max(-96, Math.min(96, dx));
          cardEl.style.transform = `translateX(${clamped}px)`;
          cardEl.style.opacity = String(1 - Math.min(0.28, Math.abs(clamped) / 300));
        }
      }, { passive: true });

      const finishTouch = (e) => {
        cardEl.style.transition = "";
        cardEl.style.transform = "";
        cardEl.style.opacity = "";
        if (!dragging) return;
        lastSwipeAt = Date.now();
        const touch = e.changedTouches?.[0];
        if (!touch) return;
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        const elapsed = Date.now() - startTime;
        if (elapsed < 750 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          stepCard(dx < 0 ? 1 : -1);
        }
      };

      cardEl.addEventListener("touchend", finishTouch, { passive: true });
      cardEl.addEventListener("touchcancel", finishTouch, { passive: true });
    }
  }

  function bindGlobalCardShortcuts() {
    if (keyboardBound) return;
    keyboardBound = true;
    window.addEventListener("keydown", (event) => {
      if (displayedRoute?.view !== "cards" || cardPrefs.viewMode === "list") return;
      const tag = event.target?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        main.querySelector("#card-prev-btn")?.click();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        main.querySelector("#card-next-btn")?.click();
      } else if (event.key === " " || event.key === "Enter") {
        if (event.target?.tagName === "BUTTON" || event.target?.tagName === "A") return;
        event.preventDefault();
        main.querySelector("#flip-card")?.click();
      } else if (event.key === "1") {
        main.querySelector("#mark-review-btn")?.click();
      } else if (event.key === "2") {
        main.querySelector("#mark-known-btn")?.click();
      }
    });
  }

  function currentRoute() {
    const clean = window.location.hash.replace(/^#\/?/, "");
    const parts = clean ? clean.split("/") : [];
    const [view, id, number] = parts;
    const passage = passageById.get(id);

    if (view === "practice" && passage) {
      return { view, passage, question: normalizePractice(passage, number) };
    }
    if (view === "cards") {
      const hasExplicitPassage = Boolean(passage);
      const scope = hasExplicitPassage ? passage.id : null;
      const parsedNum = Number(number);
      const index = Number.isInteger(parsedNum) && parsedNum >= 1 ? parsedNum - 1 : null;
      if (hasExplicitPassage && cardPrefs.filter === "todo") {
        const hasTodo = cardsForScope(passage.id).some((c) => cardMastery[c.key] !== "known");
        if (!hasTodo) saveCardPrefs({ filter: "all" });
      }
      return { view, passage: passage ?? null, scope, index };
    }
    return { view: "home" };
  }

  function render(moveFocus = false) {
    window.speechSynthesis?.cancel?.();
    clearSpeechVisual();

    const route = currentRoute();
    const title = route.view === "home"
      ? "翻译专项 · 考研英语一"
      : route.view === "cards"
        ? (route.passage ? route.passage.title + " · 词汇卡" : "词汇卡 · 翻译专项")
        : route.passage.title + " · 翻译专项";
    document.title = title;

    if (route.view === "cards") {
      renderCards(route.scope, route.index);
      CARDS_LINK.setAttribute("aria-current", "page");
      PRACTICE_LINK.removeAttribute("aria-current");
    } else {
      cardRenderState = null;
      if (route.view === "practice") renderPractice(route.passage, route.question);
      else renderHome();
      PRACTICE_LINK.setAttribute("aria-current", "page");
      CARDS_LINK.removeAttribute("aria-current");
    }

    availability();

    if (moveFocus) {
      const oldView = displayedRoute?.view;
      const sameChapter = displayedRoute?.passage && displayedRoute.passage === route.passage;
      if (oldView === "practice" && route.view === "practice" && sameChapter) {
        const heading = main.querySelector("#source-title");
        if (heading) {
          heading.tabIndex = -1;
          showHeading(heading);
        }
      } else if (!(oldView === "cards" && route.view === "cards")) {
        window.scrollTo(0, 0);
      }
    }
    displayedRoute = route;
  }

  function registerOfflineSupport() {
    if (window.__OFFLINE_SINGLE_FILE__) {
      offlineStatus = "single";
      availability();
      return;
    }
    const canSw = "serviceWorker" in navigator && (
      window.location.protocol === "https:"
      || window.location.hostname === "localhost"
      || window.location.hostname === "127.0.0.1"
    );
    if (!canSw) {
      offlineStatus = "unsupported";
      availability();
      return;
    }
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        offlineStatus = "ready";
        availability();
      })
      .catch(() => {
        offlineStatus = "unsupported";
        availability();
      });
  }

    bindGlobalCardShortcuts();
    window.addEventListener("hashchange", () => render(true));
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) render(false);
    });
    registerOfflineSupport();
    render(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
