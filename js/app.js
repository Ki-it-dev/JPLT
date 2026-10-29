/* =====================================================================
   まるごと — Ứng dụng học tiếng Nhật theo giáo trình Marugoto
   (SPA thuần JS, không cần build, chạy trực tiếp bằng file://)
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------- Tiện ích ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (arr, n) => shuffle([...arr]).slice(0, n);
  const todayKey = () => new Date().toISOString().slice(0, 10);

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }
  /* Debounce có huỷ; mọi bộ đếm của trang hiện tại được huỷ khi chuyển trang (onLeave) */
  function debounce(fn, ms) { let t = null; const d = (...a) => { clearTimeout(t); t = setTimeout(() => { t = null; fn(...a); }, ms); }; d.cancel = () => { clearTimeout(t); t = null; }; return d; }
  let pageCleanups = [];
  const onLeave = fn => { pageCleanups.push(fn); };
  const runCleanups = () => { const list = pageCleanups; pageCleanups = []; list.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  const RE_KANJI = /[\u4e00-\u9fff]/, RE_KANJI_ONE = /^[\u4e00-\u9fff]$/, RE_JA = /[\u3040-\u30ff\u4e00-\u9fff]/;
  const toHira = s => String(s || "").replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));

  /* ---------------- Phát âm (Web Speech) ---------------- */
  let jaVoice = null, ttsEnabled = true;
  function pickVoice() {
    const vs = speechSynthesis.getVoices();
    jaVoice = vs.find(v => /ja[-_]JP/i.test(v.lang) && /Google|Microsoft Nanami|Microsoft Keita|Kyoko|O-Ren/i.test(v.name))
      || vs.find(v => v.lang && v.lang.toLowerCase().startsWith("ja")) || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const stopSpeech = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); };
  function speak(text, rate = 0.9) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, " "));
    u.lang = "ja-JP"; if (jaVoice) u.voice = jaVoice; u.rate = rate;
    speechSynthesis.speak(u);
  }
  function speakSeq(texts, rate = 0.9) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    texts.forEach(t => { const u = new SpeechSynthesisUtterance(t); u.lang = "ja-JP"; if (jaVoice) u.voice = jaVoice; u.rate = rate; speechSynthesis.speak(u); });
  }
  const SPEAKER_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const spk = (text, cls = "") => `<button class="speak ${cls}" data-say="${esc(text)}" title="Nghe phát âm" aria-label="Nghe phát âm">${SPEAKER_SVG}</button>`;
  /* Mẫu HTML dùng chung */
  const grammarExample = e => `<div><span class="jp">${esc(e.jp)}</span> ${spk(e.jp)}<div class="vi">${esc(e.vi)}</div></div>`;
  const kanaSuffix = v => esc(v.kana && v.kana !== v.jp ? v.kana + " · " : "");
  const spinnerCard = (msg = "Đang tải dữ liệu…") => `<div class="card empty"><div class="spinner"></div>${msg}</div>`;
  const levelChips = (activeId, href) => LEVELS().map(l => `<button class="chip ${l.id === activeId ? "active" : ""}" data-go="${href(l)}">${esc(l.code)} ${esc(l.name)}</button>`).join("");

  /* ---------------- Lưu trữ tiến độ ---------------- */
  const AUTH = window.AUTH; AUTH.init();
  const KEY = () => AUTH.storageKey();
  // Hàm (không phải object dùng chung) để mỗi hồ sơ / mỗi lần đặt lại có object lồng nhau riêng
  const defaultStore = () => ({ done: {}, quiz: {}, saved: {}, srs: {}, srsData: {}, streak: { last: "", count: 0 }, theme: "light", lastLesson: "", kanaQuiz: { best: 0 }, write: {}, updatedAt: 0 });
  const mergeStore = data => { const d = defaultStore(), src = data && typeof data === "object" ? data : {}; for (const k of Object.keys(d)) { const v = src[k]; if (v !== undefined && v !== null && typeof v === typeof d[k]) d[k] = v; } return d; };
  let store = loadStore();
  function loadStore() { try { return mergeStore(JSON.parse(localStorage.getItem(KEY()) || "{}")); } catch { return defaultStore(); } }
  function save() { store.updatedAt = Date.now(); localStorage.setItem(KEY(), JSON.stringify(store)); AUTH.scheduleSync(store); }
  function touchStreak() {
    const t = todayKey();
    if (store.streak.last === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    store.streak.count = store.streak.last === y ? store.streak.count + 1 : 1;
    store.streak.last = t; save(); renderStreak();
  }
  function renderStreak() { const n = store.streak.count || 0; $("#streakChip").textContent = n + (n === 1 ? " ngày" : " ngày liên tiếp"); }

  /* ---------------- SRS (SM-2) ---------------- */
  function srsGrade(data, quality) {
    let { ivl = 0, ease = 2.5, reps = 0 } = data || {};
    if (quality < 3) { reps = 0; ivl = 1; }
    else { reps++; if (reps === 1) ivl = 1; else if (reps === 2) ivl = 3; else ivl = Math.round(ivl * ease); }
    ease = Math.max(1.3, ease + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    return { due: new Date(Date.now() + ivl * 864e5).toISOString().slice(0, 10), ivl, ease: Math.round(ease * 100) / 100, reps };
  }
  function srsDueCards(scope) {
    const today = todayKey();
    return Object.entries(store.srsData).filter(([k, v]) => (!scope || k.startsWith(scope + ":")) && v.due <= today);
  }
  function srsTotalCards(scope) {
    return Object.keys(store.srsData).filter(k => !scope || k.startsWith(scope + ":")).length;
  }

  /* ---------------- Dữ liệu ---------------- */
  const LEVELS = () => (window.MARUGOTO && window.MARUGOTO.levels) || [];
  const levelById = id => LEVELS().find(l => l.id === id);
  /* Các bảng dẫn xuất (bài, từ, kanji) được tính một lần cho mỗi phiên bản dữ liệu (MARUGOTO.version tăng khi tải thêm cấp) */
  const memoByVersion = fn => { let ver = -1, val; return () => { const v = MARUGOTO.version; if (v !== ver) { val = fn(); ver = v; } return val; }; };
  const lessonsCache = new Map();
  const lessonsOf = lv => {
    const hit = lessonsCache.get(lv);
    if (hit && hit.ver === MARUGOTO.version) return hit.list;
    const list = lv.topics.flatMap(t => t.lessons.map(ls => ({ ...ls, topic: t, level: lv })));
    lessonsCache.set(lv, { ver: MARUGOTO.version, list }); return list;
  };
  const lessonKey = (lv, ls) => `${lv.id}:${ls.num}`;
  function findLesson(levelId, num) {
    const lv = levelById(levelId); if (!lv) return null;
    const all = lessonsOf(lv); const i = all.findIndex(l => String(l.num) === String(num));
    if (i < 0) return null;
    return { lesson: all[i], prev: all[i - 1] || null, next: all[i + 1] || null, index: i, total: all.length };
  }
  const allLessons = memoByVersion(() => LEVELS().flatMap(lessonsOf));
  const allVocabAll = memoByVersion(() => {
    const out = [];
    for (const lv of LEVELS()) for (const t of lv.topics) for (const ls of t.lessons)
      for (const v of (ls.vocab || [])) out.push({ ...v, level: lv, topic: t, lesson: ls, key: `${lv.id}:${ls.num}:${v.jp}` });
    return out;
  });
  const allVocab = filter => filter ? allVocabAll().filter(e => filter(e.level, e.topic, e.lesson)) : allVocabAll();
  const allKanji = memoByVersion(() => {
    const map = new Map();
    for (const lv of LEVELS()) for (const t of lv.topics) for (const ls of t.lessons)
      for (const k of (ls.kanji || [])) if (!map.has(k.k)) map.set(k.k, { ...k, level: lv, lesson: ls });
    return [...map.values()];
  });
  const levelProgress = lv => { const all = lessonsOf(lv); const done = all.filter(l => store.done[lessonKey(lv, l)]).length; return { done, total: all.length, pct: all.length ? Math.round(done / all.length * 100) : 0 }; };
  const lvBadge = lv => `<span class="badge badge-level" style="background:${lv.color}">${esc(lv.code)}</span>`;

  /* ---------------- Router ---------------- */
  const view = $("#view");
  const routes = {
    "": home, home, course, level, lesson, kana, kanji, flashcards, quiz, srs: srsReview, search, progress, vocab: vocabPage, login: loginPage, grammar: grammarPage, write: writePage, resources, translate: translatePage
  };

  /* =====================================================================
     LUYỆN VIẾT KANJI (dữ liệu nét: KanjiVG, CC BY-SA 3.0)
     ===================================================================== */
  const K_BOX = 109; // hệ toạ độ KanjiVG
  /* Lấy mẫu điểm dọc các nét: dùng một SVG ẩn cho cả chữ (mỗi chữ một lần đo bố cục thay vì mỗi nét một lần) */
  function samplePaths(ds, n = 24) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.style.position = "absolute"; svg.style.width = "0"; svg.style.height = "0";
    const els = ds.map(d => { const p = document.createElementNS(svgNS, "path"); p.setAttribute("d", d); svg.appendChild(p); return p; });
    document.body.appendChild(svg);
    const out = els.map(p => { const L = p.getTotalLength(), pts = []; for (let i = 0; i < n; i++) { const q = p.getPointAtLength(L * i / (n - 1)); pts.push([q.x, q.y]); } return { pts, len: L, start: pts[0] }; });
    svg.remove(); return out;
  }
  function resample(points, n = 24) {
    if (points.length < 2) return Array.from({ length: n }, () => points[0] || [0, 0]);
    const seg = [0]; for (let i = 1; i < points.length; i++) seg.push(seg[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    const L = seg[seg.length - 1] || 1, out = [];
    for (let i = 0, j = 0; i < n; i++) { const t = L * i / (n - 1); while (j < seg.length - 2 && seg[j + 1] < t) j++; const a = points[j], b = points[j + 1], r = (t - seg[j]) / ((seg[j + 1] - seg[j]) || 1); out.push([a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]); }
    return out;
  }
  function strokeScore(user, target) {
    const u = resample(user), rev = u.slice().reverse();
    const dist = a => a.reduce((s, p, i) => s + Math.hypot(p[0] - target.pts[i][0], p[1] - target.pts[i][1]), 0) / a.length;
    const d1 = dist(u), d2 = dist(rev);
    const uLen = u.reduce((s, p, i) => i ? s + Math.hypot(p[0] - u[i - 1][0], p[1] - u[i - 1][1]) : 0, 0);
    const lenRatio = target.len ? uLen / target.len : 1;
    const okLen = lenRatio > 0.45 && lenRatio < 2.2;
    const ok = d1 <= 15 && okLen;
    return { ok, reversed: !ok && d2 <= 15 && okLen, d: Math.min(d1, d2) };
  }

  async function writePage(ch = "", levelId = "", num = "") {
    setTitle("Luyện viết kanji");
    const token = navToken;
    // Chưa chọn chữ: hiện bảng chọn theo cấp
    if (!RE_KANJI_ONE.test(ch)) {
      let lv = levelById(levelId) || LEVELS()[0]; if (!lv) return notFound();
      if (!(await need(lv.id))) return;
      await MARUGOTO.loadKanji(); if (token !== navToken) return;
      lv = levelById(lv.id); // lấy lại đối tượng đầy đủ sau khi tải gói
      const items = lessonsOf(lv).flatMap(ls => (ls.kanji || []).flatMap(k => kanjiChars(k.k).map(c => ({ c, k, ls }))));
      view.innerHTML = `
        <div class="page-head"><h1>Luyện viết kanji</h1><p>Chọn một chữ để xem thứ tự nét và tập viết bằng chuột, ngón tay hoặc bút. Chữ có viền xanh là đã luyện đạt (từ 80 điểm).</p></div>
        <div class="chips">${levelChips(lv.id, l => `#/write/_/${l.id}`)}</div>
        <div class="card"><div class="kanji-picker">${items.map(it => `<a href="#/write/${encodeURIComponent(it.c)}/${lv.id}/${it.ls.num}" class="${(store.write[it.c] || 0) >= 80 ? "done" : ""}" title="${esc(it.k.vi)} · Bài ${it.ls.num}">${esc(it.c)}</a>`).join("")}</div>
        <p class="small muted mt-4">${items.length} chữ · ${items.filter(it => (store.write[it.c] || 0) >= 80).length} đã đạt</p></div>`;
      return;
    }
    view.innerHTML = spinnerCard("Đang tải dữ liệu nét chữ…");
    try { await Promise.all([MARUGOTO.loadStrokes(), MARUGOTO.loadKanji()]); } catch (e) { view.innerHTML = `<div class="card empty">${esc(e.message)}</div>`; return; }
    if (token !== navToken) return;
    const strokes = MARUGOTO.strokes[ch];
    let info = null, siblings = [], lv = levelById(levelId), ls = null;
    if (lv) { if (!(await need(lv.id))) return; const r = findLesson(lv.id, num); if (r) { ls = r.lesson; siblings = (ls.kanji || []).flatMap(k => kanjiChars(k.k).map(c => ({ c, k }))); const hit = siblings.find(x => x.c === ch); if (hit) info = hit.k; } }
    if (!strokes) { view.innerHTML = `<div class="card empty">Chưa có dữ liệu nét cho chữ 「${esc(ch)}」.</div>`; return; }
    const idx = siblings.findIndex(x => x.c === ch), prev = idx > 0 ? siblings[idx - 1] : null, next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
    const targets = samplePaths(strokes);
    const best = store.write[ch] || 0;
    const link = c => `#/write/${encodeURIComponent(c)}${lv ? "/" + lv.id + "/" + (ls ? ls.num : "") : ""}`;

    view.innerHTML = `
      <div class="breadcrumb"><a href="#/write/_/${lv ? lv.id : "a1"}">Luyện viết</a>${lv && ls ? ` › <a href="#/level/${lv.id}">${esc(lv.name)}</a> › <a href="#/lesson/${lv.id}/${ls.num}/kanji">Bài ${ls.num}</a>` : ""}</div>
      <div class="card"><div class="write-head">
        <div class="big-k">${esc(ch)}</div>
        <div class="flex-fill">${info ? `<div style="font-size:1.1rem;font-weight:600">${esc(info.vi)}</div><div class="small muted jp">${info.on ? "On: " + esc(info.on) : ""}${info.on && info.kun ? " · " : ""}${info.kun ? "Kun: " + esc(info.kun) : ""}</div><div class="small jp mt-1">${esc(info.ex || "")}</div>` : `<div class="muted small">Chữ ngoài danh sách bài học</div>`}
          <div class="small mt-2">${esc(kanjiDesc(ch, kanjiViMap()))}</div>
          ${KI().mn[ch] ? `<div class="small muted mt-1">Gợi nhớ: ${esc(KI().mn[ch])}</div>` : ""}
          <div class="small muted mt-2">Điểm cao nhất: <b>${best}</b>${best >= 80 ? " · đã đạt" : ""}</div></div>
        <div class="row">${info ? spk((info.kun || info.on || ch).split(/[、,/／・]/)[0].replace(/[-－.．()（）]/g, "")) : ""}${prev ? `<a class="btn btn-ghost btn-sm" href="${link(prev.c)}">← ${esc(prev.c)}</a>` : ""}${next ? `<a class="btn btn-ghost btn-sm" href="${link(next.c)}">${esc(next.c)} →</a>` : ""}</div>
      </div></div>
      <div class="write-grid mt-6">
        <div class="card"><h3>1. Xem thứ tự nét</h3>
          <svg class="stroke-svg" id="strokeSvg" viewBox="0 0 ${K_BOX} ${K_BOX}">
            <g class="grid"><line x1="54.5" y1="0" x2="54.5" y2="109"/><line x1="0" y1="54.5" x2="109" y2="54.5"/><line x1="0" y1="0" x2="109" y2="109"/><line x1="109" y1="0" x2="0" y2="109"/></g>
            <g id="bgStrokes">${strokes.map(d => `<path class="bg" d="${esc(d)}"/>`).join("")}</g>
            <g id="fgStrokes">${strokes.map((d, i) => `<path class="st" id="fg${i}" d="${esc(d)}" data-i="${i}"/>`).join("")}</g>
            <g id="nums">${targets.map((t, i) => `<text class="num" x="${(t.start[0] - 6).toFixed(1)}" y="${(t.start[1] - 2).toFixed(1)}">${i + 1}</text>`).join("")}</g>
          </svg>
          <div class="row row-center mt-4"><button class="btn btn-ghost btn-sm" id="animPlay">Phát hoạt hình</button><button class="btn btn-ghost btn-sm" id="animStep">Từng nét</button><button class="btn btn-ghost btn-sm" id="animReset">Hiện cả chữ</button></div>
        </div>
        <div class="card"><h3>2. Tập viết</h3>
          <div class="chips mb-3"><button class="chip active" id="modeFree">Tự do</button><button class="chip" id="modeGuide">Từng nét có hướng dẫn</button><label class="chip" style="cursor:pointer"><input type="checkbox" id="tplToggle" checked> Chữ mờ</label></div>
          <div class="write-canvas-wrap"><canvas class="write-canvas" id="writeCanvas"></canvas><div class="write-hint" id="writeHint">Vẽ từng nét theo đúng thứ tự, nhấc chuột/ngón tay giữa các nét</div></div>
          <div class="row row-center mt-4"><button class="btn btn-ghost btn-sm" id="wUndo">Hoàn tác</button><button class="btn btn-ghost btn-sm" id="wClear">Xoá hết</button><button class="btn btn-primary btn-sm" id="wCheck">Chấm điểm</button></div>
          <div class="write-result" id="writeResult"></div>
        </div>
      </div>
      <p class="small muted mt-4">Dữ liệu thứ tự nét: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (CC BY-SA 3.0).</p>`;

    /* ---- Hoạt hình thứ tự nét ---- */
    const fg = strokes.map((_, i) => $("#fg" + i));
    const lens = fg.map(p => p.getTotalLength());
    let animTimers = [];
    const stopAnim = () => { animTimers.forEach(clearTimeout); animTimers = []; };
    onLeave(stopAnim);
    const showAll = () => { stopAnim(); fg.forEach(p => { p.style.transition = "none"; p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.classList.remove("next", "ok", "bad"); }); };
    const hideAll = () => fg.forEach((p, i) => { p.style.transition = "none"; p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = lens[i]; });
    const drawStroke = (i, dur) => { const p = fg[i]; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${dur}ms ease-out`; p.style.strokeDashoffset = 0; };
    let stepI = 0;
    $("#animPlay").addEventListener("click", () => { showAll(); hideAll(); let t = 100; strokes.forEach((_, i) => { const dur = 250 + lens[i] * 6; animTimers.push(setTimeout(() => drawStroke(i, dur), t)); t += dur + 180; }); stepI = strokes.length; });
    $("#animStep").addEventListener("click", () => { if (stepI >= strokes.length) { showAll(); hideAll(); stepI = 0; } drawStroke(stepI, 250 + lens[stepI] * 6); stepI++; });
    $("#animReset").addEventListener("click", showAll);

    /* ---- Khung viết ---- */
    const canvas = $("#writeCanvas"), ctx = canvas.getContext("2d");
    const SIZE = 340, dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = SIZE * dpr; canvas.height = SIZE * dpr; ctx.scale(dpr, dpr);
    const scale = SIZE / K_BOX;
    const paths2d = strokes.map(d => new Path2D(d));
    let userStrokes = [], cur = null, guided = false, guideIdx = 0, showTpl = true;
    const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    let colLine = css("--border"), colInk = css("--text");
    const refreshColors = () => { colLine = css("--border"); colInk = css("--text"); };
    function redraw() {
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.save(); ctx.strokeStyle = colLine; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(SIZE / 2, 0); ctx.lineTo(SIZE / 2, SIZE); ctx.moveTo(0, SIZE / 2); ctx.lineTo(SIZE, SIZE / 2); ctx.moveTo(0, 0); ctx.lineTo(SIZE, SIZE); ctx.moveTo(SIZE, 0); ctx.lineTo(0, SIZE); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.scale(scale, scale); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 6;
      paths2d.forEach((p, i) => {
        if (guided) { if (i < guideIdx) { ctx.strokeStyle = "rgba(47,158,106,.55)"; ctx.stroke(p); } else if (i === guideIdx) { ctx.strokeStyle = "rgba(47,111,214,.45)"; ctx.stroke(p); } else if (showTpl) { ctx.strokeStyle = "rgba(128,128,128,.14)"; ctx.stroke(p); } }
        else if (showTpl) { ctx.strokeStyle = "rgba(128,128,128,.22)"; ctx.stroke(p); }
      });
      ctx.restore();
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 7; ctx.strokeStyle = colInk; ctx.fillStyle = colInk;
      for (const st of userStrokes.concat(cur ? [cur] : [])) {
        if (st.length < 2) { ctx.beginPath(); ctx.arc(st[0][0], st[0][1], 3, 0, Math.PI * 2); ctx.fill(); continue; }
        ctx.beginPath(); ctx.moveTo(st[0][0], st[0][1]); for (let i = 1; i < st.length; i++) ctx.lineTo(st[i][0], st[i][1]); ctx.stroke();
      }
      ctx.restore();
    }
    const pos = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * SIZE / r.width, (e.clientY - r.top) * SIZE / r.height]; };
    canvas.addEventListener("pointerdown", e => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); refreshColors(); cur = [pos(e)]; redraw(); });
    canvas.addEventListener("pointermove", e => { if (!cur) return; cur.push(pos(e)); redraw(); });
    const endStroke = () => { if (!cur) return; const st = cur; cur = null; userStrokes.push(st); redraw(); if (guided) checkGuided(st); };
    canvas.addEventListener("pointerup", endStroke); canvas.addEventListener("pointercancel", endStroke);
    const toBox = st => st.map(p => [p[0] / scale, p[1] / scale]);
    const result = $("#writeResult"), hint = $("#writeHint");
    function saveScore(sc) { if (sc > (store.write[ch] || 0)) { store.write[ch] = sc; save(); } touchStreak(); }
    function checkGuided(st) {
      const r = strokeScore(toBox(st), targets[guideIdx]);
      if (r.ok) {
        guideIdx++;
        if (guideIdx >= strokes.length) { result.innerHTML = `<span class="ok">Hoàn thành đủ ${strokes.length} nét đúng thứ tự</span>`; saveScore(100); hint.textContent = "Bấm 「Xoá hết」 để viết lại"; }
        else hint.textContent = `Tốt! Nét ${guideIdx + 1}/${strokes.length}`;
      } else { userStrokes.pop(); hint.textContent = r.reversed ? `Nét ${guideIdx + 1} đúng hình nhưng ngược chiều, vẽ lại theo hướng mẫu` : `Chưa khớp nét ${guideIdx + 1}, nhìn nét màu xanh và thử lại`; }
      redraw();
    }
    function checkFree() {
      if (!userStrokes.length) { result.innerHTML = `<span class="bad">Bạn chưa viết nét nào.</span>`; return; }
      const n = strokes.length, res = userStrokes.slice(0, n).map((st, i) => strokeScore(toBox(st), targets[i]));
      const okCount = res.filter(r => r.ok).length;
      let score = Math.round(okCount / n * 100); if (userStrokes.length !== n) score = Math.max(0, score - Math.abs(userStrokes.length - n) * 10);
      fg.forEach((p, i) => { p.classList.remove("ok", "bad", "next"); if (i < res.length) p.classList.add(res[i].ok ? "ok" : "bad"); });
      result.innerHTML = `<div>Số nét: bạn viết <b>${userStrokes.length}</b> / mẫu <b>${n}</b> · Điểm: <b class="${score >= 80 ? "ok" : "bad"}">${score}</b>${score >= 80 ? " ✔ Đạt" : " — cần từ 80"}</div>
        <div class="stroke-list">${res.map((r, i) => `<span class="${r.ok ? "ok" : "bad"}">Nét ${i + 1}: ${r.ok ? "đúng" : r.reversed ? "ngược chiều" : "lệch"}</span>`).join("")}${userStrokes.length > n ? `<span class="bad">+${userStrokes.length - n} nét thừa</span>` : ""}${userStrokes.length < n ? `<span class="bad">thiếu ${n - userStrokes.length} nét</span>` : ""}</div>`;
      saveScore(score);
    }
    $("#wCheck").addEventListener("click", () => { if (guided) { hint.textContent = "Ở chế độ hướng dẫn, mỗi nét được chấm ngay khi vẽ."; return; } checkFree(); });
    $("#wUndo").addEventListener("click", () => { userStrokes.pop(); if (guided) guideIdx = Math.min(guideIdx, userStrokes.length); redraw(); });
    $("#wClear").addEventListener("click", () => { userStrokes = []; guideIdx = 0; result.innerHTML = ""; fg.forEach(p => p.classList.remove("ok", "bad")); hint.textContent = guided ? `Vẽ nét 1/${strokes.length} theo nét màu xanh` : "Vẽ từng nét theo đúng thứ tự, nhấc chuột/ngón tay giữa các nét"; redraw(); });
    $("#modeFree").addEventListener("click", () => { guided = false; $("#modeFree").classList.add("active"); $("#modeGuide").classList.remove("active"); $("#wClear").click(); });
    $("#modeGuide").addEventListener("click", () => { guided = true; $("#modeGuide").classList.add("active"); $("#modeFree").classList.remove("active"); $("#wClear").click(); });
    $("#tplToggle").addEventListener("change", e => { showTpl = e.target.checked; redraw(); });
    redraw();
  }

  /* =====================================================================
     NGỮ PHÁP TỔNG HỢP
     ===================================================================== */
  const GRAMMAR_CATS = [
    { id: "all", name: "Tất cả" },
    { id: "particle", name: "Trợ từ", re: /(^|[^ぁ-ん])(は|が|を|に|で|へ|と|も|の|から|まで|や|か|ね|よ|しか|だけ|ずつ|でも|なら)(\s|$|・|／|\/|、|N|V|\+)|trợ từ/i },
    { id: "verb", name: "Thể động từ", re: /V|ます|ません|ました|て形|て ください|ている|た形|ない|たい|たり|ば|たら|よう|れる|られる|せる|せられる|ことが|こと|意向|可能|受身|使役|つもり|はず|ところ|ばかり|すぎ|にくい|やすい|ながら|ておく|てしまう|てみる|てくる|ていく|động từ/i },
    { id: "adj", name: "Tính từ", re: /Adj|A-|イA|ナA|い\s*です|な\s*N|かった|くない|くて|そう|すぎ|tính từ/i },
    { id: "noun", name: "Danh từ & đếm", re: /^N|N\s*(です|は|が|の|と|に|で|も|じゃ|か)|にん|さい|つ|こ|まい|ほん|さつ|số đếm|đếm|danh từ|counter|～(じ|ふん|がつ|にち|えん|かい|ど|年|月|日|時|分|回|人|階)/i },
    { id: "connect", name: "Nối câu & liên từ", re: /それから|そして|でも|から|ので|けど|が、|のに|し、|ながら|ても|たら|ば|と、|なら|liên từ|nối/i },
    { id: "keigo", name: "Kính ngữ & lịch sự", re: /尊敬|謙譲|お.*になる|いたし|いただ|ござい|ていねい|kính ngữ|khiêm nhường|lịch sự|ていねいたい|ふつうたい/i },
    { id: "express", name: "Biểu đạt ý kiến & cảm xúc", re: /と思|と言|そうです|らしい|みたい|ようだ|でしょう|かもしれ|はず|に違いない|わけ|んです|つもり|かな|ね$|よ$|cảm|ý kiến|có vẻ|hình như|chắc/i }
  ];
  function grammarCategories(g) {
    const text = g.pattern + " " + g.meaning;
    const cats = GRAMMAR_CATS.filter(c => c.re && c.re.test(text)).map(c => c.id);
    return cats.length ? cats : ["other"];
  }
  async function grammarPage(levelId = "all", cat = "all", q = "") {
    setTitle("Ngữ pháp");
    const levels = LEVELS();
    // Chỉ chấp nhận tham số URL nằm trong danh sách cho phép (chống chèn mã qua hash)
    if (levelId !== "all" && !levelById(levelId)) levelId = "all";
    if (cat !== "ref" && cat !== "other" && !GRAMMAR_CATS.some(c => c.id === cat)) cat = "all";
    if (cat === "ref") { if (!(await needScripts([SCRIPTS.grammarRef]))) return; return grammarRef(); }
    if (!(await need(levelId))) return;
    const items = [];
    for (const lv of levels) { if (levelId !== "all" && lv.id !== levelId) continue;
      for (const ls of lessonsOf(lv)) for (const g of (ls.grammar || [])) items.push({ ...g, lv, ls, cats: grammarCategories(g) }); }
    const groups = new Map();
    for (const it of items) { const k = it.lv.id + ":" + it.ls.num; if (!groups.has(k)) groups.set(k, { lv: it.lv, ls: it.ls, items: [] }); groups.get(k).items.push(it); }
    view.innerHTML = `
      <div class="page-head"><h1>Ngữ pháp</h1><p>Toàn bộ mẫu câu của giáo trình theo cấp độ và bài học. Bấm vào mẫu câu để xem giải thích và ví dụ; dùng bộ lọc để tìm theo chủ điểm hoặc từ khoá.</p></div>
      <div class="chips"><button class="chip ${levelId === "all" ? "active" : ""}" data-go="#/grammar/all/${cat}">Tất cả cấp</button>${levels.map(lv => `<button class="chip ${lv.id === levelId ? "active" : ""}" data-go="#/grammar/${lv.id}/${cat}">${esc(lv.code)} ${esc(lv.name)}</button>`).join("")}<span class="flex-1"></span><button class="chip" data-go="#/grammar/all/ref">Bảng chia & trợ từ</button></div>
      <div class="chips">${GRAMMAR_CATS.map(c => `<button class="chip ${c.id === cat ? "active" : ""}" data-go="#/grammar/${levelId}/${c.id}">${esc(c.name)}</button>`).join("")}<button class="chip ${cat === "other" ? "active" : ""}" data-go="#/grammar/${levelId}/other">Khác</button></div>
      <div class="card mb-6"><div class="row between"><div><b><span id="gCount">${items.length}</span> mẫu câu</b><div class="small muted">Nhóm chủ điểm được gán tự động theo cấu trúc, một mẫu có thể thuộc nhiều nhóm.</div></div>
        <div class="row"><input type="search" id="gFilter" placeholder="Lọc nhanh: たい, ～ている, trợ từ, muốn…" style="max-width:300px" value="${esc(q)}"><button class="btn btn-ghost btn-sm" id="gExpand">Mở tất cả</button></div></div></div>
      <div id="gList">${[...groups.values()].map(gr => `
        <div class="card g-group" style="--lv:${gr.lv.color}">
          <div class="topic-head"><span class="topic-num">${gr.ls.num}</span><div><h3>${lvBadge(gr.lv)} <a href="#/lesson/${gr.lv.id}/${gr.ls.num}/nguphap">${esc(gr.ls.title.jp)}</a></h3><small>${esc(gr.ls.title.vi)} · Chủ đề ${gr.ls.topic.num}: <span class="jp">${esc(gr.ls.topic.title.jp)}</span></small></div></div>
          ${gr.items.map(x => `<details class="g-item" data-cats="${x.cats.join(" ")}"><summary><span class="g-pat">${esc(x.pattern)}</span><span class="g-mean">${esc(x.meaning)}</span></summary>
            <div class="g-exp">${esc(x.explain)}</div>
            <div class="g-ex">${(x.examples || []).map(grammarExample).join("")}</div>
          </details>`).join("")}
          <div class="empty hidden g-empty small">Không có mẫu câu phù hợp bộ lọc.</div>
        </div>`).join("") || `<div class="card empty">Chưa có mẫu câu.</div>`}</div>`;
    const apply = () => {
      const f = $("#gFilter").value.trim().toLowerCase(); let n = 0;
      $$(".g-group").forEach(g => {
        let m = 0;
        $$(".g-item", g).forEach(d => { const ok = (cat === "all" || d.dataset.cats.split(" ").includes(cat)) && (!f || d.textContent.toLowerCase().includes(f)); d.classList.toggle("hidden", !ok); if (ok) m++; });
        g.classList.toggle("hidden", m === 0); n += m;
      });
      $("#gCount").textContent = n;
    };
    const applyLater = debounce(apply, 150); onLeave(applyLater.cancel);
    $("#gFilter").addEventListener("input", applyLater);
    let open = false; $("#gExpand").addEventListener("click", () => { open = !open; $$(".g-item").forEach(d => d.open = open); $("#gExpand").textContent = open ? "Thu gọn tất cả" : "Mở tất cả"; });
    apply();
  }
  function grammarRef() {
    const R = window.GRAMMAR_REF;
    view.innerHTML = `
      <div class="page-head"><h1>Bảng chia & trợ từ</h1><p>Tài liệu tra nhanh: nhóm động từ, các thể chia, tính từ/danh từ và trợ từ thường gặp. <a href="#/grammar">← Về danh sách mẫu câu</a></p></div>
      <div class="card"><h2>Nhóm động từ</h2><div class="grid grid-3">${R.verbGroups.map(g => `<div class="gram"><div class="g-pat">${esc(g.name)}</div><div class="g-exp" style="margin-top:8px">${esc(g.note)}</div><div class="g-ex">${g.verbs.map(v => `<div class="jp">${esc(v)}</div>`).join("")}</div></div>`).join("")}</div></div>
      <div class="card"><h2>Các thể của động từ</h2><div class="tbl-wrap"><table class="vtable ref"><thead><tr><th>Thể</th><th>Ý nghĩa</th><th>I 書く</th><th>II 食べる</th><th>する</th><th>来る</th><th>Ghi chú</th></tr></thead><tbody>${R.verbForms.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td class="jp">${esc(r[2])} ${spk(r[2].split(/[ /／→]/)[0])}</td><td class="jp">${esc(r[3])}</td><td class="jp">${esc(r[4])}</td><td class="jp">${esc(r[5])}</td><td class="small muted">${esc(r[6])}</td></tr>`).join("")}</tbody></table></div></div>
      <div class="card"><h2>Tính từ và danh từ</h2><div class="tbl-wrap"><table class="vtable ref"><thead><tr><th>Thể</th><th>Tính từ い (高い)</th><th>Tính từ な (静か)</th><th>Danh từ (学生)</th></tr></thead><tbody>${R.adjForms.map(r => `<tr><td><b>${esc(r[0])}</b></td><td class="jp">${esc(r[1])}</td><td class="jp">${esc(r[2])}</td><td class="jp">${esc(r[3])}</td></tr>`).join("")}</tbody></table></div></div>
      <div class="card"><h2>Trợ từ thường gặp</h2><div class="tbl-wrap"><table class="vtable ref"><thead><tr><th>Trợ từ</th><th>Cách dùng</th><th>Ví dụ</th></tr></thead><tbody>${R.particles.map(r => `<tr><td class="jp" style="font-size:1.3rem;font-weight:700;color:var(--text)">${esc(r[0])}</td><td>${esc(r[1])}</td><td class="jp">${esc(r[2])}</td></tr>`).join("")}</tbody></table></div></div>`;
  }
  function loginPage() { setTitle(AUTH.current() ? "Tài khoản" : "Đăng nhập"); AUTH.renderLogin(view); }

  /* 15 lĩnh vực chủ đề của JF Standard → chủ đề tương ứng trong từng cuốn Marugoto (theo bảng đối chiếu chính thức) */
  const JF_THEMES = [
    { id: 1, name: "Tôi và gia đình", desc: "Bản thân, gia đình, họ hàng, ngoại hình, tính cách", map: { "a1": [2], "a2-1": [1], "a2-2": [1], "a2b1": [4], "b1-1": [1] } },
    { id: 2, name: "Nhà và nơi ở", desc: "Phòng ốc, đồ đạc, khu vực xung quanh nhà", map: { "a1": [4], "a2b1": [2] } },
    { id: 3, name: "Thời gian rảnh và giải trí", desc: "Sở thích, thể thao, phim, âm nhạc, manga, sân khấu", map: { "a1": [6, 9], "a2-1": [4], "a2-2": [7], "a2b1": [1], "b1-1": [3, 6], "b1-2": [4, 7] } },
    { id: 4, name: "Sinh hoạt và cuộc đời", desc: "Thói quen hằng ngày, các giai đoạn trong đời, kết hôn", map: { "a1": [5], "a2-2": [9], "a2b1": [6] } },
    { id: 5, name: "Công việc và nghề nghiệp", desc: "Công ty, công tác, tìm việc, lễ hội tình nguyện", map: { "a2-1": [7], "a2-2": [4], "a2b1": [9] } },
    { id: 6, name: "Du lịch và giao thông", desc: "Phương tiện, chỉ đường, du lịch, suối nước nóng, leo núi", map: { "a1": [7], "a2-1": [3], "a2-2": [3], "a2b1": [8], "b1-1": [4, 9], "b1-2": [2, 8] } },
    { id: 7, name: "Sức khoẻ", desc: "Cơ thể, giữ gìn sức khoẻ, ăn kiêng", map: { "a2-1": [8], "b1-2": [3] } },
    { id: 8, name: "Mua sắm", desc: "Cửa hàng, giá cả, mua online, đồ dùng muốn có", map: { "a1": [8], "a2-2": [6], "b1-2": [6] } },
    { id: 9, name: "Ăn uống", desc: "Món ăn, nhà hàng, nấu nướng, ẩm thực các nước", map: { "a1": [3], "a2-1": [6], "a2-2": [2], "a2b1": [3], "b1-1": [2] } },
    { id: 10, name: "Thiên nhiên và môi trường", desc: "Mùa, thời tiết, sinh hoạt thân thiện môi trường", map: { "a2-1": [2], "a2-2": [8] } },
    { id: 11, name: "Quan hệ con người", desc: "Chúc mừng, tâm sự, nhận xét về người khác", map: { "a2-1": [9], "a2b1": [7], "b1-2": [1] } },
    { id: 12, name: "Học tập và giáo dục", desc: "Học ngoại ngữ, trường lớp", map: { "a2b1": [5] } },
    { id: 13, name: "Ngôn ngữ và văn hoá", desc: "Tiếng Nhật, văn hoá nước ngoài, ngày đặc biệt, võ đạo, lễ hội, lịch sử", map: { "a1": [1], "a2-1": [5], "a2-2": [5], "b1-1": [7], "b1-2": [9] } },
    { id: 14, name: "Xã hội", desc: "Tin tức, thời sự địa phương", map: { "b1-2": [5] } },
    { id: 15, name: "Công nghệ", desc: "Đồ dùng tiện ích, thiết bị", map: { "b1-1": [8] } }
  ];
  function navigate() {
    stopSpeech(); runCleanups();
    const hash = location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").map(p => { try { return decodeURIComponent(p); } catch { return ""; } });
    const name = parts[0] || "home";
    // Lớp bảo vệ chung: tham số định danh (không phải chuỗi tìm kiếm) chỉ gồm chữ, số, gạch ngang
    const QUERY_ROUTES = { search: 1, kanji: 2, vocab: 3, grammar: 3, write: 1 };
    for (let i = 1; i < parts.length; i++) if (i !== QUERY_ROUTES[name] && !/^[\w\-]*$/.test(parts[i])) parts[i] = "";
    const fn = routes[name] || notFound;
    $$("[data-route]").forEach(a => a.classList.toggle("active", a.dataset.route === (name === "level" || name === "lesson" ? "course" : name)));    closeSidebar();
    const token = ++navToken;
    Promise.resolve().then(() => fn(...parts.slice(1))).catch(e => {
      if (token !== navToken) return;
      console.error(e); view.innerHTML = `<div class="card empty">Có lỗi khi hiển thị trang này.<br><small>${esc(e.message)}</small></div>`;
    });
    window.scrollTo({ top: 0 });
  }
  let navToken = 0;
  /* Tải gói dữ liệu của các cấp cần cho trang hiện tại (hiện "Đang tải" nếu phải chờ).
     Trả về false nếu người dùng đã chuyển trang khác trong lúc chờ. */
  async function need(ids) {
    const list = ids === "all" ? LEVELS().map(l => l.id) : (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
    const missing = list.filter(id => !MARUGOTO.isLoaded(id));
    if (!missing.length) return true;
    const token = navToken;
    view.innerHTML = spinnerCard("Đang tải dữ liệu bài học…");
    await MARUGOTO.load(missing);
    return token === navToken;
  }
  /* Nạp script phụ (kana, ngữ pháp, từ điển, AI) khi trang cần; hiện "Đang tải" nếu phải chờ. Trả về false nếu đã rời trang. */
  async function needScripts(list) {
    const todo = list.filter(([, check]) => !check());
    if (!todo.length) return true;
    const token = navToken;
    view.innerHTML = spinnerCard();
    await Promise.all(todo.map(([src, check]) => MARUGOTO.loadScript(src, check)));
    return token === navToken;
  }
  const SCRIPTS = { kana: ["js/data/kana.js", () => !!window.KANA], grammarRef: ["js/data/grammar-ref.js", () => !!window.GRAMMAR_REF], dict: ["js/data/dict-extra.js", () => !!window.DICT_EXTRA], ai: ["js/ai.js", () => !!window.AI], kanjiAll: ["js/data/kanji-all.js", () => !!window.KANJI_ALL] };
  const lessonCounts = ls => ls.counts || { vocab: (ls.vocab || []).length, grammar: (ls.grammar || []).length, kanji: (ls.kanji || []).length };
  const topicVocabCount = t => t.lessons.reduce((s, ls) => s + lessonCounts(ls).vocab, 0);
  function setTitle(t) { $("#topbarTitle").textContent = t; document.title = t + " — まるごと Học tiếng Nhật"; }
  function notFound() { setTitle("Không tìm thấy"); view.innerHTML = `<div class="card empty">Không tìm thấy trang. <a href="#/">Về trang chủ</a></div>`; }

  /* =====================================================================
     TÀI NGUYÊN BÊN NGOÀI
     ===================================================================== */
  const EXT_COURSES = [
    { id: "riki-n4", name: "Riki N4", provider: "Riki.edu.vn", level: "N4", desc: "Khóa học tiếng Nhật N4 trực tuyến trên nền tảng Riki — bài giảng video, bài tập, luyện nghe.", url: "https://riki.edu.vn/online/my-course/12?lesson_id=7675&current_time=0&lesson_type=2", icon: "🎓", tags: ["video", "N4", "có phí"] },
  ];
  function resources() {
    setTitle("Tài nguyên");
    const grouped = new Map();
    for (const c of EXT_COURSES) { const lv = c.level || "Khác"; if (!grouped.has(lv)) grouped.set(lv, []); grouped.get(lv).push(c); }
    view.innerHTML = `
      <div class="page-head"><h1>Tài nguyên bên ngoài</h1><p>Các khóa học, kênh và tài liệu học tiếng Nhật bổ trợ ngoài giáo trình Marugoto.</p></div>
      ${[...grouped.entries()].map(([lv, items]) => `
        <h2 class="section-head" style="margin-top:24px">${esc(lv)}</h2>
        <div class="grid grid-2">${items.map(c => `
          <a href="${esc(c.url)}" target="_blank" rel="noopener" class="card ext-card" style="text-decoration:none;color:inherit;display:block">
            <div class="row" style="gap:12px;align-items:flex-start">
              <span style="font-size:32px;line-height:1">${c.icon || "📖"}</span>
              <div style="flex:1">
                <div style="font-weight:600;font-size:var(--fs-section)">${esc(c.name)}</div>
                <div class="small muted">${esc(c.provider)}</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" style="stroke:var(--muted);stroke-width:1.6;fill:none;flex-shrink:0;margin-top:2px"><path d="M7 17 17 7M17 7H8M17 7v9"/></svg>
            </div>
            <p class="small" style="margin:10px 0 8px">${esc(c.desc)}</p>
            <div class="row" style="gap:6px;flex-wrap:wrap">${(c.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </a>`).join("")}
        </div>`).join("")}
      <div class="card mt-4" style="background:var(--raised)">
        <p class="small muted" style="margin:0">Đây là các tài nguyên bên ngoài, không thuộc trang này. Bạn cần tài khoản riêng trên từng nền tảng để truy cập nội dung có phí.</p>
      </div>`;
  }

  /* =====================================================================
     TRANG CHỦ
     ===================================================================== */
  function home() {
    setTitle("Trang chủ");
    const levels = LEVELS();
    const totalLessons = allLessons().length, doneLessons = Object.keys(store.done).length;
    const tot = (MARUGOTO.manifest && MARUGOTO.manifest.totals) || null;
    const vocabCount = tot ? tot.vocab : allVocab().length, kanjiCount = tot ? tot.kanji : allKanji().length;
    const last = store.lastLesson ? (() => { const [lid, n] = store.lastLesson.split(":"); const r = findLesson(lid, n); return r ? r.lesson : null; })() : null;

    view.innerHTML = `
      <section class="hero">
        <div><h1>Học tiếng Nhật theo giáo trình Marugoto</h1>
          <p>Từ Nhập môn A1 đến Trung cấp B1 theo JF Standard: mỗi bài có mục tiêu Can-do, từ vựng, ngữ pháp, hội thoại, bài đọc, kanji và luyện tập.</p></div>
        <div class="row">
          ${last ? `<a class="btn btn-primary" href="#/lesson/${last.level.id}/${last.num}">Tiếp tục bài ${last.num} · <span class="jp">${esc(last.title.jp)}</span></a>` : `<a class="btn btn-primary" href="#/lesson/a1/1">Bắt đầu từ bài 1</a>`}
          <a class="btn btn-ghost" href="#/kana">Bảng chữ cái</a>
        </div>
      </section>

      <div class="kpis">
        <div class="stat"><b>${levels.length}</b><span>Cấp độ, A1 đến B1</span></div>
        <div class="stat"><b>${doneLessons}<small class="muted">/${totalLessons}</small></b><span>Bài đã hoàn thành</span></div>
        <div class="stat"><b>${vocabCount.toLocaleString("vi-VN")}</b><span>Từ vựng</span></div>
        <div class="stat"><b>${kanjiCount}</b><span>Chữ kanji</span></div>
      </div>

      <h2>Lộ trình học</h2>
      <div class="grid grid-3" style="margin-bottom:28px">
        ${levels.map(lv => { const p = levelProgress(lv); return `
          <a class="card level-card" style="--lv:${lv.color}" href="#/level/${lv.id}">
            <div class="lv-head"><span class="lv-jp">${esc(lv.nameJp)}</span>${lvBadge(lv)}</div>
            <div class="lv-name">${esc(lv.name)} <span class="muted small">· ${esc(lv.nameEn)}</span></div>
            <div class="lv-desc">${esc(lv.description)}</div>
            <div class="progress"><div style="width:${p.pct}%"></div></div>
            <div class="muted small">${p.done}/${p.total} bài · ${lv.topics.length} chủ đề</div>
          </a>`; }).join("")}
      </div>

      <h2>Công cụ luyện tập</h2>
      <div class="grid grid-3">
        <a class="quick" href="#/kana"><b>Bảng chữ cái</b><span>Hiragana, Katakana và luyện tập</span></a>
        <a class="quick" href="#/vocab"><b>Từ vựng theo chủ đề</b><span>Theo sách hoặc 15 lĩnh vực JF</span></a>
        <a class="quick" href="#/grammar"><b>Ngữ pháp</b><span>${(MARUGOTO.manifest && MARUGOTO.manifest.totals && MARUGOTO.manifest.totals.grammar) || "Các"} mẫu câu, bảng chia</span></a>
        <a class="quick" href="#/kanji"><b>Kanji</b><span>Theo từng bài học</span></a>
        <a class="quick" href="#/write"><b>Luyện viết</b><span>Thứ tự nét, tập viết</span></a>
        <a class="quick" href="#/flashcards"><b>Flashcard</b><span>Ôn từ vựng</span></a>
        <a class="quick" href="#/srs"><b>Ôn tập SRS</b><span>${srsDueCards().length ? srsDueCards().length + " từ cần ôn hôm nay" : "Lặp lại ngắt quãng"}</span></a>
        <a class="quick" href="#/quiz"><b>Kiểm tra</b><span>Trắc nghiệm theo cấp</span></a>
        <a class="quick" href="#/search"><b>Tra cứu</b><span>Từ vựng và ngữ pháp</span></a>
        <a class="quick" href="#/progress"><b>Tiến độ</b><span>Theo dõi việc học</span></a>
      </div>

      <div class="card" style="margin-top:24px">
        <h3>Về giáo trình Marugoto</h3>
        <p class="small" style="color:var(--muted)">「まるごと 日本のことばと文化」 là giáo trình của Quỹ Giao lưu Quốc tế Nhật Bản (Japan Foundation), biên soạn theo JF Standard với 6 cuốn: Nhập môn (A1), Sơ cấp 1 & 2 (A2), Sơ trung cấp (A2/B1), Trung cấp 1 & 2 (B1). Mỗi cuốn có 9 chủ đề gần gũi với đời sống; mỗi bài đặt mục tiêu giao tiếp cụ thể (Can-do) thay vì chỉ học ngữ pháp. Trang web này bám theo cấu trúc chủ đề, bài học, mẫu câu và kanji của giáo trình để bạn tự học có hệ thống.</p>
      </div>`;
  }

  /* =====================================================================
     KHOÁ HỌC & CẤP ĐỘ
     ===================================================================== */
  function course() {
    setTitle("Khoá học");
    view.innerHTML = `
      <div class="page-head"><h1>Khoá học Marugoto</h1><p>${LEVELS().length} cấp độ · ${LEVELS().reduce((s, l) => s + l.topics.length, 0)} chủ đề · ${allLessons().length} bài học. Chọn cấp độ để xem chi tiết.</p></div>
      ${LEVELS().map(lv => { const p = levelProgress(lv); return `
        <a class="card level-card" style="--lv:${lv.color};margin-bottom:14px" href="#/level/${lv.id}">
          <div class="lv-head"><div><span class="lv-jp">${esc(lv.nameJp)}</span> &nbsp;<span class="lv-name">${esc(lv.name)}</span> <span class="muted small">· ${esc(lv.nameEn)}</span></div>${lvBadge(lv)}</div>
          <div class="lv-desc">${esc(lv.description)}</div>
          <div class="row small muted">${lv.topics.map(t => `<span class="jp">${t.num}. ${esc(t.title.jp)}</span>`).join(" · ")}</div>
          <div class="progress"><div style="width:${p.pct}%"></div></div>
          <div class="muted small">${p.done}/${p.total} bài hoàn thành</div>
        </a>`; }).join("")}`;
  }

  function level(id) {
    const lv = levelById(id); if (!lv) return notFound();
    setTitle(`${lv.name} (${lv.code})`);
    const p = levelProgress(lv);
    view.innerHTML = `
      <div class="breadcrumb"><a href="#/course">Khoá học</a> › <span>${esc(lv.name)}</span></div>
      <div class="card lesson-hero" style="--lv:${lv.color}">
        <div class="row between">
          <div><div class="lh-title">${esc(lv.nameJp)} · ${esc(lv.name)}</div><div class="lh-sub">${esc(lv.description)}</div></div>
          ${lvBadge(lv)}
        </div>
        <div class="progress mt-5"><div style="width:${p.pct}%"></div></div>
        <div class="row between small muted mt-2"><span>${p.done}/${p.total} bài hoàn thành</span>
          <span><a href="#/vocab/sach/${lv.id}">Từ vựng theo chủ đề</a> · <a href="#/flashcards/${lv.id}">Flashcard</a> · <a href="#/quiz/${lv.id}">Kiểm tra</a> · <a href="#/kanji/${lv.id}">漢 Kanji</a></span></div>
      </div>
      ${lv.topics.map(t => `
        <div class="topic" style="--lv:${lv.color}">
          <div class="topic-head"><span class="topic-num">${t.num}</span><div><h3>${esc(t.title.jp)}</h3><small>${esc(t.title.vi)}${t.title.en ? " · " + esc(t.title.en) : ""}</small></div></div>
          <div class="card" style="padding:0;overflow:hidden">
            ${t.lessons.map(ls => { const k = lessonKey(lv, ls); const q = store.quiz[k]; return `
              <a class="lesson-item ${store.done[k] ? "done" : ""}" href="#/lesson/${lv.id}/${ls.num}">
                <span class="check">${store.done[k] ? "✓" : ""}</span>
                <span class="ln">${lv.order >= 4 ? "Chủ đề" : "Bài"} ${ls.num}</span>
                <span class="lt"><b>${esc(ls.title.jp)}</b><span>${esc(ls.title.vi)}</span></span>
                <span class="lc">${lessonCounts(ls).vocab} từ · ${lessonCounts(ls).grammar} mẫu câu${q ? ` · ${q.best}/${q.total}` : ""}</span>
              </a>`; }).join("")}
          </div>
          <div class="small" style="margin:8px 4px 0"><a href="#/vocab/sach/${lv.id}">Từ vựng chủ đề ${t.num} (${topicVocabCount(t)} từ)</a> · <a href="#/flashcards/${lv.id}/t${t.num}">Flashcard chủ đề ${t.num}</a></div>
          ${t.culture ? `<div class="small muted" style="margin:6px 4px 0"><b class="jp">${esc(t.culture.title)}</b> — ${esc(t.culture.vi)}</div>` : ""}
        </div>`).join("")}`;
  }

  /* =====================================================================
     BÀI HỌC
     ===================================================================== */
  async function lesson(levelId, num, tab) {
    if (!levelById(levelId)) return notFound();
    if (!(await need(levelId))) return;
    const r = findLesson(levelId, num); if (!r) return notFound();
    const { lesson: ls, prev, next } = r; const lv = ls.level, t = ls.topic;
    const key = lessonKey(lv, ls);
    store.lastLesson = key; save(); touchStreak();
    setTitle(`Bài ${ls.num}: ${ls.title.jp}`);
    const q = store.quiz[key];

    const tabs = [
      ["muctieu", "Mục tiêu"], ["tuvung", `Từ vựng (${(ls.vocab || []).length})`], ["nguphap", `Ngữ pháp (${(ls.grammar || []).length})`],
      ["hoithoai", "Hội thoại"], ["baidoc", "Bài đọc"], ["kanji", `漢 Kanji (${(ls.kanji || []).length})`], ["luyentap", "Luyện tập"]
    ];
    const active = tabs.some(x => x[0] === tab) ? tab : "muctieu";

    view.innerHTML = `
      <div class="breadcrumb"><a href="#/course">Khoá học</a> › <a href="#/level/${lv.id}">${esc(lv.name)}</a> › <span class="jp">${t.num}. ${esc(t.title.jp)}</span></div>
      <div class="card lesson-hero" style="--lv:${lv.color}">
        <div class="row between">
          <div>
            <div class="small muted">${lvBadge(lv)} &nbsp;Chủ đề ${t.num}: <span class="jp">${esc(t.title.jp)}</span> (${esc(t.title.vi)}) · ${lv.order >= 4 ? "Chủ đề" : "Bài"} ${ls.num}</div>
            <div class="lh-title">${esc(ls.title.jp)} ${spk(ls.title.jp)}</div>
            <div class="lh-ro">${esc(ls.title.romaji || "")}</div>
            <div class="lh-sub">${esc(ls.title.vi)}</div>
          </div>
          <div class="row">
            <button class="btn ${store.done[key] ? "btn-ghost" : "btn-primary"}" id="doneBtn">${store.done[key] ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}</button>
          </div>
        </div>
      </div>

      <div class="tabs" id="lessonTabs">${tabs.map(([id, label]) => `<button data-tab="${id}" class="${id === active ? "active" : ""}">${label}</button>`).join("")}</div>

      <div class="tab-pane ${active === "muctieu" ? "active" : ""}" data-pane="muctieu">${renderCando(ls, t)}</div>
      <div class="tab-pane ${active === "tuvung" ? "active" : ""}" data-pane="tuvung">${renderVocab(ls, lv)}</div>
      <div class="tab-pane ${active === "nguphap" ? "active" : ""}" data-pane="nguphap">${renderGrammar(ls)}</div>
      <div class="tab-pane ${active === "hoithoai" ? "active" : ""}" data-pane="hoithoai">${renderDialogue(ls)}</div>
      <div class="tab-pane ${active === "baidoc" ? "active" : ""}" data-pane="baidoc">${renderReading(ls)}</div>
      <div class="tab-pane ${active === "kanji" ? "active" : ""}" data-pane="kanji"></div>
      <div class="tab-pane ${active === "luyentap" ? "active" : ""}" data-pane="luyentap"><div class="card"><div id="lessonQuiz"></div></div></div>

      <div class="lesson-nav">
        ${prev ? `<a class="btn btn-ghost" href="#/lesson/${lv.id}/${prev.num}">← Bài ${prev.num}: <span class="jp">${esc(prev.title.jp)}</span></a>` : "<span></span>"}
        ${next ? `<a class="btn btn-ghost" href="#/lesson/${lv.id}/${next.num}">Bài ${next.num}: <span class="jp">${esc(next.title.jp)}</span> →</a>` : `<a class="btn btn-ghost" href="#/level/${lv.id}">Về danh sách bài →</a>`}
      </div>`;

    // Các pane nặng (kanji, luyện tập) chỉ dựng khi mở tab đó: không phát âm câu đố lúc mở bài, không dựng 12 câu hỏi thừa
    const rendered = {};
    const panes = {
      kanji: async () => { const pane = $(`.tab-pane[data-pane="kanji"]`); if (!MARUGOTO.kanji) { pane.innerHTML = spinnerCard("Đang tải dữ liệu kanji…"); await MARUGOTO.loadKanji(); } if (document.body.contains(pane)) pane.innerHTML = renderKanji(ls); },
      luyentap: () => runQuiz($("#lessonQuiz"), buildLessonQuestions(ls), { onFinish: (score, total) => { const prevBest = (store.quiz[key] || {}).best || 0; store.quiz[key] = { best: Math.max(prevBest, score), last: score, total }; save(); } })
    };
    const ensurePane = id => { if (panes[id] && !rendered[id]) { rendered[id] = true; panes[id](); } };
    ensurePane(active);
    // Tabs
    $("#lessonTabs").addEventListener("click", e => {
      const b = e.target.closest("button[data-tab]"); if (!b) return;
      $$("#lessonTabs button").forEach(x => x.classList.toggle("active", x === b));
      $$(".tab-pane").forEach(p => p.classList.toggle("active", p.dataset.pane === b.dataset.tab));
      history.replaceState(null, "", `#/lesson/${lv.id}/${ls.num}/${b.dataset.tab}`);
      stopSpeech(); ensurePane(b.dataset.tab);
    });
    // Hoàn thành
    $("#doneBtn").addEventListener("click", () => {
      store.done[key] = !store.done[key]; if (!store.done[key]) delete store.done[key]; save();
      toast(store.done[key] ? "Đã đánh dấu hoàn thành bài học" : "Đã bỏ đánh dấu");
      const b = $("#doneBtn"); b.className = "btn " + (store.done[key] ? "btn-ghost" : "btn-primary"); b.textContent = store.done[key] ? "Đã hoàn thành" : "Đánh dấu hoàn thành";
    });
    // Hội thoại: phát toàn bộ / ẩn tiếng Việt
    const playAll = $("#playDialogue"); if (playAll) playAll.addEventListener("click", () => speakSeq(ls.dialogue.lines.map(l => l.jp).filter(Boolean)));
    const hideVi = $("#toggleVi"); if (hideVi) hideVi.addEventListener("click", () => { $("#dlg").classList.toggle("hide-vi"); hideVi.textContent = $("#dlg").classList.contains("hide-vi") ? "Hiện tiếng Việt" : "Ẩn tiếng Việt"; });
    const readAll = $("#readAll"); if (readAll) readAll.addEventListener("click", () => speakSeq(ls.reading.jp.split(/\n+/).filter(Boolean), 0.85));
    const toggleTrans = $("#toggleTrans"); if (toggleTrans) toggleTrans.addEventListener("click", () => { const el = $("#readingVi"); el.classList.toggle("hidden"); toggleTrans.textContent = el.classList.contains("hidden") ? "Xem bản dịch" : "Ẩn bản dịch"; });

  }

  function renderCando(ls, t) {
    return `<div class="card">
      <h2>Mục tiêu bài học (Can-do)</h2>
      <ul class="cando">${(ls.cando || []).map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      ${ls.parts && ls.parts.length ? `<h3 style="margin-top:18px">Các phần trong chủ đề</h3><div class="parts">${ls.parts.map(p => `<div class="part"><b>${p.num}. ${esc(p.title.jp)}</b> <span class="muted small">— ${esc(p.title.vi)}</span><div class="small" style="color:var(--muted);margin-top:4px">${esc(p.cando)}</div></div>`).join("")}</div>` : ""}
      ${t.culture ? `<div style="margin-top:18px;padding:14px;background:var(--raised);border-radius:12px"><b>${/ストラテジー/.test(t.culture.title) ? "Chiến lược & phát âm" : "Ngôn ngữ & văn hoá"}:</b> <span class="jp">${esc(t.culture.title)}</span><p class="small" style="margin-top:6px;color:var(--muted)">${esc(t.culture.vi)}</p></div>` : ""}
      <p class="small muted mt-5">Gợi ý học: đọc mục tiêu → học từ vựng (nghe & lặp lại) → đọc ngữ pháp → nghe hội thoại nhiều lần, thử ẩn tiếng Việt → đọc bài đọc → học kanji → làm bài luyện tập → đánh dấu hoàn thành.</p>
    </div>`;
  }

  function renderVocab(ls, lv) {
    const vocab = ls.vocab || [];
    if (!vocab.length) return `<div class="card empty">Bài này không có danh sách từ vựng.</div>`;
    return `<div class="card">
      <div class="row between mb-4"><h2 class="m-0">Từ vựng</h2>
        <div class="row"><a class="btn btn-ghost btn-sm" href="#/flashcards/${lv.id}/${ls.num}">Flashcard bài này</a><button class="btn btn-ghost btn-sm" data-say-all>Nghe tất cả</button></div></div>
      ${vocabTable(vocab, lv, ls)}
    </div>`;
  }
  const TYPE_LABELS = { n: "danh từ", v: "động từ", "adj-i": "tính từ い", "adj-na": "tính từ な", adv: "phó từ", expr: "cụm cố định", counter: "từ đếm", other: "khác" };
  function vocabTable(vocab, lv, ls, showLesson) {
    return `<table class="vtable"><tbody>
      ${vocab.map(v => { const l = v.lesson || ls; const k = `${lv.id}:${l.num}:${v.jp}`; return `<tr data-type="${esc(v.type || "other")}">
        <td class="v-jp">${esc(v.jp)}${v.kana && v.kana !== v.jp && v.kana !== v.jp.replace(/[～〜]/g, "") ? `<span class="v-kana">${esc(v.kana)}</span>` : ""}</td>
        <td class="v-ro">${esc(v.romaji || "")}</td>
        <td>${esc(v.vi)} ${v.type ? `<span class="tag" title="${esc(TYPE_LABELS[v.type] || v.type)}">${esc(v.type)}</span>` : ""}${showLesson ? ` <a class="tag" href="#/lesson/${lv.id}/${l.num}/tuvung" title="Mở bài học">bài ${l.num}</a>` : ""}</td>
        <td class="v-act">${spk(v.kana || v.jp)}<button class="speak" data-save="${esc(k)}" title="Lưu vào flashcard">${store.saved[k] ? "★" : "☆"}</button></td>
      </tr>`; }).join("")}
    </tbody></table>`;
  }

  /* =====================================================================
     TỪ VỰNG THEO CHỦ ĐỀ
     ===================================================================== */
  function topicVocab(lv, t) { return t.lessons.flatMap(ls => (ls.vocab || []).map(v => ({ ...v, lesson: ls }))); }
  async function vocabPage(mode = "sach", key = "", q = "") {
    setTitle("Từ vựng theo chủ đề");
    const levels = LEVELS();
    if (mode !== "jf") mode = "sach";
    if (mode === "sach" && !levelById(key)) key = levels[0] ? levels[0].id : "";
    if (mode === "jf" && !JF_THEMES.some(th => String(th.id) === String(key))) key = "1";
    if (!(await need(mode === "sach" ? key : Object.keys(JF_THEMES.find(x => String(x.id) === String(key)).map)))) return;
    // Tập hợp các nhóm (level, topic) sẽ hiển thị
    let groups = [], headNote = "";
    if (mode === "sach") {
      const lv = levelById(key);
      groups = lv.topics.map(t => ({ lv, t }));
      headNote = `${lv.code} · ${lv.name} (${lv.nameJp}) — ${lv.topics.length} chủ đề, ${lessonsOf(lv).length} bài`;
    } else {
      const th = JF_THEMES.find(x => String(x.id) === String(key));
      for (const lv of levels) for (const n of (th.map[lv.id] || [])) { const t = lv.topics.find(x => x.num === n); if (t) groups.push({ lv, t }); }
      headNote = `${th.name} — ${th.desc}. Gồm ${groups.length} chủ đề từ các cuốn Marugoto.`;
    }
    const total = groups.reduce((s, g) => s + topicVocab(g.lv, g.t).length, 0);
    view.innerHTML = `
      <div class="page-head"><h1>Từ vựng theo chủ đề</h1><p>Toàn bộ từ vựng của giáo trình gom theo chủ đề. Nhấn để nghe, ☆ để lưu vào flashcard, chọn loại từ hoặc gõ để lọc nhanh.</p></div>
      <div class="chips">
        <button class="chip ${mode === "sach" ? "active" : ""}" data-go="#/vocab/sach">Theo chủ đề từng cuốn sách</button>
        <button class="chip ${mode === "jf" ? "active" : ""}" data-go="#/vocab/jf">Theo 15 lĩnh vực JF (xuyên cấp)</button>
      </div>
      <div class="chips">${mode === "sach"
        ? levels.map(lv => `<button class="chip ${lv.id === key ? "active" : ""}" data-go="#/vocab/sach/${lv.id}">${esc(lv.code)} ${esc(lv.name)}</button>`).join("")
        : JF_THEMES.map(th => `<button class="chip ${String(th.id) === String(key) ? "active" : ""}" data-go="#/vocab/jf/${th.id}">${th.id}. ${esc(th.name)}</button>`).join("")}</div>
      <div class="card mb-6">
        <div class="row between"><div><b>${esc(headNote)}</b><div class="small muted"><span id="vocabCount">${total}</span> từ</div></div>
          <div class="row"><input type="search" id="vocabFilter" placeholder="Lọc nhanh: tiếng Nhật, kana, romaji, nghĩa…" style="max-width:280px" value="${esc(q)}">
          <select id="vocabType" style="max-width:170px"><option value="">Tất cả loại từ</option>${Object.entries(TYPE_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></div></div>
      </div>
      ${groups.length ? groups.map(({ lv, t }) => { const vs = topicVocab(lv, t); return `
        <div class="card vocab-group" style="--lv:${lv.color}">
          <div class="topic-head"><span class="topic-num">${t.num}</span><div><h3>${lvBadge(lv)} ${esc(t.title.jp)}</h3><small>${esc(t.title.vi)}${t.title.en ? " · " + esc(t.title.en) : ""} · ${t.lessons.map(l => `Bài ${l.num}`).join(", ")}</small></div>
            <span class="flex-1"></span><span class="row"><span class="small muted group-count">${vs.length} từ</span><a class="btn btn-ghost btn-sm" href="#/flashcards/${lv.id}/t${t.num}">Flashcard</a><a class="btn btn-ghost btn-sm" href="#/level/${lv.id}">Mở chủ đề</a></span></div>
          ${vocabTable(vs, lv, null, true)}
          <div class="empty hidden group-empty">Không có từ phù hợp bộ lọc.</div>
        </div>`; }).join("") : `<div class="card empty">Chưa có chủ đề nào trong nhóm này.</div>`}`;
    const applyFilter = () => {
      const f = $("#vocabFilter").value.trim().toLowerCase(), ty = $("#vocabType").value;
      let shown = 0;
      $$(".vocab-group").forEach(g => {
        let n = 0;
        $$("tbody tr", g).forEach(tr => {
          const ok = (!ty || tr.dataset.type === ty) && (!f || tr.textContent.toLowerCase().includes(f));
          tr.classList.toggle("hidden", !ok); if (ok) n++;
        });
        $(".group-count", g).textContent = n + " từ"; $(".group-empty", g).classList.toggle("hidden", n > 0); shown += n;
      });
      $("#vocabCount").textContent = shown;
    };
    const filterLater = debounce(applyFilter, 150); onLeave(filterLater.cancel);
    $("#vocabFilter").addEventListener("input", filterLater);
    $("#vocabType").addEventListener("change", applyFilter);
    if (q) applyFilter();
  }

  function renderGrammar(ls) {
    const g = ls.grammar || [];
    if (!g.length) return `<div class="card empty">Bài này không có mục ngữ pháp.</div>`;
    return `<div class="card"><h2>Ngữ pháp & mẫu câu</h2>
      ${g.map((x, i) => `<div class="gram">
        <div class="g-pat">${i + 1}. ${esc(x.pattern)}</div>
        <div class="g-mean">${esc(x.meaning)}</div>
        <div class="g-exp">${esc(x.explain)}</div>
        <div class="g-ex">${(x.examples || []).map(grammarExample).join("")}</div>
      </div>`).join("")}
    </div>`;
  }

  function renderDialogue(ls) {
    const d = ls.dialogue;
    if (!d || !d.lines || !d.lines.length) return `<div class="card empty">Bài này không có hội thoại.</div>`;
    const speakers = [...new Set(d.lines.map(l => l.s))];
    return `<div class="card">
      <div class="row between mb-5"><div><h2 class="m-0">Hội thoại: <span class="jp">${esc(d.title.jp)}</span></h2><div class="muted small">${esc(d.title.vi)}</div></div>
        <div class="row"><button class="btn btn-ghost btn-sm" id="playDialogue">▶ Phát toàn bộ</button><button class="btn btn-ghost btn-sm" id="toggleVi">Ẩn tiếng Việt</button></div></div>
      <div class="dlg" id="dlg">
        ${d.lines.map(l => !l.jp ? `<div class="muted small" style="text-align:center;padding:6px 0"><span class="jp">${esc(l.s || "")}</span> ${esc(l.vi || "")}</div>` : `<div class="dlg-line ${speakers.indexOf(l.s) % 2 ? "r" : ""}"><span class="sp" title="${esc(l.s)}">${esc(l.s.slice(0, 2))}</span><div class="bub"><div class="jp">${esc(l.jp)} ${spk(l.jp)}</div><div class="vi">${esc(l.vi)}</div></div></div>`).join("")}
      </div>
      <p class="small muted mt-5">Mẹo: nghe từng câu, lặp lại theo (shadowing), rồi ẩn tiếng Việt và thử tự dịch.</p>
    </div>`;
  }

  function renderReading(ls) {
    const r = ls.reading;
    if (!r || !r.jp) return `<div class="card empty">Bài này không có bài đọc.</div>`;
    return `<div class="card">
      <div class="row between mb-5"><div><h2 class="m-0">Bài đọc: <span class="jp">${esc(r.title.jp)}</span></h2><div class="muted small">${esc(r.title.vi)}</div></div>
        <div class="row"><button class="btn btn-ghost btn-sm" id="readAll">Đọc toàn bài</button><button class="btn btn-ghost btn-sm" id="toggleTrans">Xem bản dịch</button></div></div>
      <div class="reading">${esc(r.jp)}</div>
      <div class="reading-vi hidden" id="readingVi">${esc(r.vi)}</div>
    </div>`;
  }

  function renderKanji(ls) {
    const k = ls.kanji || [];
    if (!k.length) return `<div class="card empty">Bài này chưa học kanji mới.</div>`;
    return `<div class="card"><h2>漢 Kanji của bài</h2>
      <div class="kanji-grid">${k.map(x => kanjiCard(x, ls.level.id, ls.num)).join("")}</div>
      <p class="small muted mt-5">Nhấn vào thẻ để xem âm Hán Việt, cấu tạo bộ phận và thứ tự nét. Âm On (音読み) viết katakana, âm Kun (訓読み) viết hiragana.</p>
    </div>`;
  }
  const kanjiChars = k => [...k].filter(c => RE_KANJI.test(c));
  const kanjiCard = (x, lvId, lsNum) => {
    const chars = kanjiChars(x.k);
    const done = chars.length && chars.every(c => (store.write[c] || 0) >= 80);
    const links = chars.map(c => `<a class="write-btn" href="#/write/${encodeURIComponent(c)}${lvId ? "/" + lvId + "/" + lsNum : ""}">${chars.length > 1 ? esc(c) : "Luyện viết"}</a>`).join(" ");
    const meta = chars.map(c => { const h = hvLabel(c), ki = kinfoOf(c); return [h, ki ? ki.n + " nét" : ""].filter(Boolean).join(" · "); }).filter(Boolean).join(" / ");
    return `<div class="kcard" data-kdetail="${esc(chars.join(""))}" data-k="${esc(x.k)}" data-lv="${esc(lvId || "")}" data-ls="${esc(lsNum || "")}" role="button" tabindex="0" title="${esc(KI().mn[chars[0]] || "Xem chi tiết chữ")}">${done ? `<span class="done-badge" title="Đã luyện viết đạt">✔</span>` : ""}<div class="k">${esc(x.k)}</div><div class="kv">${esc(x.vi)}</div>${meta ? `<div class="kh">${esc(meta)}</div>` : ""}<div class="kr">${x.on ? "On: " + esc(x.on) : ""}${x.on && x.kun ? " · " : ""}${x.kun ? "Kun: " + esc(x.kun) : ""}</div><div class="ke">${esc(x.ex || "")}</div>${links}</div>`;
  };

  /* ---------------------------------------------------------------------
     THÔNG TIN KANJI: Hán Việt, cấu tạo bộ phận (KanjiVG), mô tả, hộp chi tiết
     --------------------------------------------------------------------- */
  const EMPTY_KI = { hv: {}, parts: {}, mn: {}, kinfo: {} };
  const KI = () => MARUGOTO.kanji || EMPTY_KI;          // gói kanji (Hán Việt, bộ phận, gợi nhớ, cấu tạo) nạp qua MARUGOTO.loadKanji()
  const kinfoOf = c => KI().kinfo[c] || null;
  const hvLabel = c => { const h = KI().hv[c]; return h === undefined ? "" : h === "" ? "quốc tự" : h; };
  const PART_COLORS = ["#c2362b", "#2563eb", "#15803d", "#d97706", "#7c3aed", "#0e7490"];
  const kanjiViMap = memoByVersion(() => new Map(allKanji().flatMap(k => kanjiChars(k.k).length === 1 ? [[k.k, k.vi]] : [])));
  const partMeaning = (e, map) => KI().parts[e] || (map && map.get(e)) || "";
  const readingOf = (info, c) => (info ? (info.kun || info.on || c) : c).split(/[、,/／・]/)[0].replace(/[-－.．()（）]/g, "");
  function kanjiDesc(c, map) {
    const ki = kinfoOf(c), h = KI().hv[c];
    const bits = [h === "" ? `Chữ ${c} là quốc tự (chữ do người Nhật tạo ra, không có âm Hán Việt)` : h ? `Chữ ${c} có âm Hán Việt là ${h}` : `Chữ ${c}`];
    if (ki) {
      bits.push(`gồm ${ki.n} nét`);
      if (ki.r) { const m = partMeaning(ki.r, map); bits.push(`thuộc bộ ${ki.r}${m ? " (" + m + ")" : ""}`); }
    }
    let out = bits.join(", ") + ".";
    if (ki && ki.g.length) out += " Cấu tạo: " + ki.g.map(([e]) => { const m = partMeaning(e, map); return e + (m ? " (" + m + ")" : ""); }).join(" + ") + ".";
    else if (ki && ki.n > 1) out += " Chữ này là một khối liền, không tách thành bộ phận nhỏ hơn.";
    return out;
  }
  const SVG_GRID = `<g class="grid"><line x1="54.5" y1="0" x2="54.5" y2="109"/><line x1="0" y1="54.5" x2="109" y2="54.5"/><line x1="0" y1="0" x2="109" y2="109"/><line x1="109" y1="0" x2="0" y2="109"/></g>`;
  function strokeDiagram(c, mini = false) {
    const strokes = MARUGOTO.strokes && MARUGOTO.strokes[c]; if (!strokes) return "";
    const ki = kinfoOf(c), col = new Array(strokes.length).fill("");
    if (ki && ki.g.length) ki.g.forEach(([, idx], gi) => idx.forEach(i => { col[i] = PART_COLORS[gi % PART_COLORS.length]; }));
    if (mini) return `<svg class="kd-mini" viewBox="0 0 ${K_BOX} ${K_BOX}" aria-hidden="true">${strokes.map((d, i) => `<path class="st" d="${esc(d)}"${col[i] ? ` style="stroke:${col[i]}"` : ""}/>`).join("")}</svg>`;
    const targets = samplePaths(strokes);
    return `<svg class="stroke-svg kd-svg" viewBox="0 0 ${K_BOX} ${K_BOX}" aria-label="Sơ đồ nét chữ ${esc(c)}">${SVG_GRID}${strokes.map((d, i) => `<path class="st" d="${esc(d)}"${col[i] ? ` style="stroke:${col[i]}"` : ""}/>`).join("")}${targets.map((t, i) => `<text class="num" x="${(t.start[0] - 6).toFixed(1)}" y="${(t.start[1] - 2).toFixed(1)}">${i + 1}</text>`).join("")}</svg>`;
  }
  function strokeSteps(c) {
    const strokes = MARUGOTO.strokes && MARUGOTO.strokes[c]; if (!strokes) return "";
    return `<div class="kd-steps">${strokes.map((_, i) => `<svg viewBox="0 0 ${K_BOX} ${K_BOX}" aria-label="Nét ${i + 1}">${strokes.slice(0, i).map(d => `<path class="bg" d="${esc(d)}"/>`).join("")}<path class="cur" d="${esc(strokes[i])}"/></svg>`).join("")}</div>`;
  }
  let modalEl = null;
  const X_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" style="stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function openModal(html, cls = "") {
    closeModal();
    modalEl = document.createElement("div"); modalEl.className = "modal-wrap";
    modalEl.innerHTML = `<div class="modal-back"></div><div class="modal ${cls}" role="dialog" aria-modal="true"><button class="icon-btn modal-close" aria-label="Đóng">${X_SVG}</button><div class="modal-body">${html}</div></div>`;
    document.body.appendChild(modalEl); document.body.classList.add("modal-open");
    modalEl.querySelector(".modal-back").addEventListener("click", closeModal);
    modalEl.querySelector(".modal-close").addEventListener("click", closeModal);
    return modalEl.querySelector(".modal-body");
  }
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; document.body.classList.remove("modal-open"); } }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  window.addEventListener("hashchange", closeModal);

  function kanjiStory(c, info, map) {
    const ki = kinfoOf(c), mn = KI().mn[c] || "";
    if (!mn && !(ki && ki.g.length)) return "";
    const eq = ki && ki.g.length ? `<div class="kd-story">${ki.g.map(([e], gi) => `<div class="kd-pc" style="--c:${PART_COLORS[gi % PART_COLORS.length]}"><div class="kd-pc-ch jp">${esc(e)}</div><div class="kd-pc-m">${esc((partMeaning(e, map) || "").split(/[;:(]/)[0].trim() || "—")}</div></div>`).join(`<div class="kd-op">+</div>`)}<div class="kd-op">→</div><div class="kd-pc kd-pc-res"><div class="kd-pc-ch">${strokeDiagram(c, true)}</div><div class="kd-pc-m">${esc((info ? info.vi : "").split(/[;,(]/)[0].trim())}${hvLabel(c) && hvLabel(c) !== "quốc tự" ? ` <span class="muted">(${esc(hvLabel(c))})</span>` : ""}</div></div></div>` : "";
    return `<h3>Gợi nhớ</h3><div class="kd-illus" data-illus="${esc(c)}"></div>${eq}${mn ? `<p class="kd-mn">${esc(mn)}</p>` : ""}`;
  }
  let illusCaps = null;
  const illusCaptions = () => illusCaps || (illusCaps = new Promise(res => { const sc = document.createElement("script"); sc.src = "img/kanji/captions.js"; sc.onload = () => res(window.KANJI_ILLUS_CAP || {}); sc.onerror = () => res({}); document.head.appendChild(sc); }));
  async function loadIllus(root) {
    const caps = await illusCaptions();
    const has = window.KANJI_ILLUS_HAS; // danh sách chữ có ảnh (trong captions.js); không có danh sách thì thử tải
    $$("[data-illus]", root).forEach(box => {
      const c = box.dataset.illus, exts = ["jpg", "png", "svg", "webp"]; let i = 0;
      if (typeof has === "string" && !has.includes(c)) return;
      const img = new Image(); img.alt = "Hình minh hoạ chữ " + c; img.className = "kd-img";
      img.addEventListener("load", () => { if (!document.body.contains(box)) return; box.appendChild(img); box.classList.add("has-img"); const cr = box.closest(".modal-body") && box.closest(".modal-body").querySelector(".kd-img-credit"); if (cr) cr.hidden = false; if (caps[c]) { const cap = document.createElement("div"); cap.className = "kd-img-cap small muted"; cap.textContent = caps[c]; box.appendChild(cap); } });
      img.addEventListener("error", () => { i++; if (i < exts.length) img.src = "img/kanji/" + encodeURIComponent(c) + "." + exts[i]; });
      img.src = "img/kanji/" + encodeURIComponent(c) + "." + exts[0];
    });
  }
  async function kanjiDetail(chars, kFull = "", lvId = "", lsNum = "", which = 0) {
    const c = chars[which] || chars[0]; if (!c) return;
    const body = openModal(`<div class="empty"><div class="spinner"></div>Đang tải dữ liệu nét chữ…</div>`, "modal-kanji");
    try { await Promise.all([MARUGOTO.loadStrokes(), MARUGOTO.loadKanji()]); } catch (e) { body.innerHTML = `<div class="empty">${esc(e.message)}</div>`; return; }
    if (!modalEl || !document.body.contains(body)) return;
    const map = kanjiViMap();
    const info = allKanji().find(x => x.k === kFull) || allKanji().find(x => kanjiChars(x.k).includes(c)) || null;
    const ki = kinfoOf(c);
    const words = allVocab().filter(v => v.jp.includes(c)).slice(0, 12);
    const parts = ki && ki.g.length
      ? ki.g.map(([e, idx], gi) => { const m = partMeaning(e, map); return `<div class="kd-part"><span class="kd-dot" style="background:${PART_COLORS[gi % PART_COLORS.length]}"></span><span class="jp">${esc(e)}</span><span>${esc(m || "—")}</span><span class="muted small">nét ${idx.map(i => i + 1).join(", ")}</span></div>`; }).join("")
      : "";
    body.innerHTML = `
      ${chars.length > 1 ? `<div class="chips mb-4">${chars.map((x, i) => `<button class="chip ${i === which ? "active" : ""}" data-kswitch="${i}">${esc(x)}</button>`).join("")}</div>` : ""}
      <div class="kd-head"><div class="kd-big jp">${esc(c)}</div><div style="min-width:0">
        <div class="kd-vi">${esc(info ? info.vi : "")}</div>
        <div class="small muted">Hán Việt: <b>${esc(hvLabel(c) || "—")}</b>${ki ? ` · ${ki.n} nét` : ""}${ki && ki.r ? ` · bộ <span class="jp">${esc(ki.r)}</span>` : ""}</div>
        ${info ? `<div class="small muted jp" style="margin-top:2px">${info.on ? "On: " + esc(info.on) : ""}${info.on && info.kun ? " · " : ""}${info.kun ? "Kun: " + esc(info.kun) : ""}</div>` : ""}
        <div class="row mt-3">${spk(readingOf(info, c), "btn-ghost")}<a class="btn btn-primary btn-sm" href="#/write/${encodeURIComponent(c)}${lvId ? "/" + lvId + "/" + lsNum : ""}">Luyện viết</a></div>
      </div></div>
      ${kanjiStory(c, info, map)}
      <div class="kd-grid"><div>${strokeDiagram(c)}</div><div><h3>Cấu tạo</h3>${parts}<p class="small mt-3">${esc(kanjiDesc(c, map))}</p></div></div>
      <h3>Thứ tự nét</h3>${strokeSteps(c)}
      ${info && info.ex ? `<h3>Ví dụ</h3><p class="jp">${esc(info.ex)}</p>` : ""}
      ${words.length ? `<h3>Từ trong giáo trình có chữ này</h3><div class="kd-words">${words.map(v => `<a href="#/lesson/${v.level.id}/${v.lesson.num}/tuvung"><span class="jp">${esc(v.jp)}</span> <span class="muted small">${kanaSuffix(v)}${esc(v.vi)}</span></a>`).join("")}</div>` : ""}
      <p class="small muted mt-5">Dữ liệu nét: KanjiVG (CC BY-SA 3.0). Mỗi màu trong sơ đồ là một bộ phận cấu tạo.<span class="kd-img-credit" hidden> Hình minh hoạ sưu tầm từ <a href="https://trungtamnhatngu.edu.vn/blog/minh-hoa-kanji-tieng-nhat-sinh-dong-p1-2089/" target="_blank" rel="noopener">trungtamnhatngu.edu.vn</a>, chỉ dùng cho mục đích học tập phi lợi nhuận.</span></p>`;
    $$("[data-kswitch]", body).forEach(b => b.addEventListener("click", () => kanjiDetail(chars, kFull, lvId, lsNum, +b.dataset.kswitch)));
    loadIllus(body);
  }

  /* =====================================================================
     SINH CÂU HỎI & CHẠY QUIZ
     ===================================================================== */
  function vocabQuestions(vocab, pool, n) {
    const qs = [];
    const src = pick(vocab, Math.min(n, vocab.length));
    for (const v of src) {
      const others = pick(pool.filter(o => o.vi !== v.vi && o.jp !== v.jp), 3);
      if (others.length < 3) continue;
      if (Math.random() < 0.5) {
        qs.push({ type: "jp2vi", prompt: "Từ này có nghĩa là gì?", q: v.jp, say: v.kana || v.jp, options: shuffle([v, ...others].map(o => o.vi)), answer: v.vi, explain: `${v.jp}${v.kana && v.kana !== v.jp ? "（" + v.kana + "）" : ""} = ${v.vi}` });
      } else {
        qs.push({ type: "vi2jp", prompt: `Từ tiếng Nhật nào có nghĩa là 「${v.vi}」?`, q: "", options: shuffle([v, ...others].map(o => o.jp)), answer: v.jp, explain: `${v.vi} = ${v.jp}${v.kana && v.kana !== v.jp ? "（" + v.kana + "）" : ""}`, jpOptions: true });
      }
    }
    return qs;
  }
  function kanjiReadQuestions(vocab, pool, n) {
    const cand = vocab.filter(v => v.kana && v.kana !== v.jp && RE_KANJI.test(v.jp));
    const poolCand = pool.filter(v => v.kana && v.kana !== v.jp);
    const qs = [];
    for (const v of pick(cand, n)) {
      const others = pick(poolCand.filter(o => o.kana !== v.kana), 3); if (others.length < 3) continue;
      qs.push({ type: "read", prompt: "Cách đọc của từ này là gì?", q: v.jp, options: shuffle([v, ...others].map(o => o.kana)), answer: v.kana, explain: `${v.jp} đọc là ${v.kana} (${v.vi})`, jpOptions: true, sayAfter: v.kana });
    }
    return qs;
  }
  function listenQuestions(vocab, pool, n) {
    const qs = [];
    for (const v of pick(vocab, Math.min(n, vocab.length))) {
      const others = pick(pool.filter(o => o.vi !== v.vi && o.jp !== v.jp), 3);
      if (others.length < 3) continue;
      if (Math.random() < 0.5) {
        qs.push({ type: "listen", listen: true, prompt: "Nghe và chọn nghĩa đúng:", q: "", say: v.kana || v.jp, options: shuffle([v, ...others].map(o => o.vi)), answer: v.vi, explain: `${v.jp}${v.kana && v.kana !== v.jp ? "（" + v.kana + "）" : ""} = ${v.vi}`, cat: "listen" });
      } else {
        qs.push({ type: "listen", listen: true, prompt: "Bạn nghe thấy từ nào?", q: "", say: v.kana || v.jp, options: shuffle([v, ...others].map(o => o.jp)), answer: v.jp, explain: `${v.jp}${v.kana && v.kana !== v.jp ? "（" + v.kana + "）" : ""} = ${v.vi}`, jpOptions: true, cat: "listen" });
      }
    }
    return qs;
  }
  // Câu hỏi soạn sẵn trong bài: xáo lựa chọn mỗi lần (đáp án so theo giá trị nên vị trí không quan trọng)
  const customQ = (x, prompt = "") => ({ type: "custom", prompt, q: x.q, options: shuffle(x.options.slice()), answer: x.options[x.answer], explain: x.explain || "", jpOptions: true });
  const lessonCustomQs = lv => lessonsOf(lv).flatMap(ls => (ls.quiz || []).map(x => customQ(x, `Bài ${ls.num}`)));
  function buildLessonQuestions(ls) {
    const own = (ls.quiz || []).map(x => customQ(x));
    const pool = allVocab(lv => lv.id === ls.level.id);
    const vq = vocabQuestions(ls.vocab || [], pool, 5);
    const kq = kanjiReadQuestions(ls.vocab || [], pool, 2);
    return shuffle([...own, ...vq, ...kq]).slice(0, 12);
  }

  function runQuiz(container, questions, { onFinish, showBreakdown } = {}) {
    if (!questions.length) { container.innerHTML = `<div class="empty">Chưa đủ dữ liệu để tạo câu hỏi.</div>`; return; }
    let i = 0, score = 0, streak = 0, best = 0, answered = false;
    const total = questions.length, results = [];
    const render = () => {
      if (i >= total) return finish();
      const qq = questions[i]; answered = false;
      const listenHtml = qq.listen ? `<button class="listen-play" data-say="${esc(qq.say)}">${SPEAKER_SVG}<span>Nhấn để nghe lại</span></button>` : "";
      container.innerHTML = `<div class="quiz-box">
        <div class="quiz-meta"><span>Câu <b>${i + 1}</b>/${total}</span><span>Điểm: <b>${score}</b> · Chuỗi đúng: <b>${streak}</b></span></div>
        <div class="progress"><div style="width:${i / total * 100}%"></div></div>
        <div class="quiz-prompt mt-6">${esc(qq.prompt)}</div>
        <div class="quiz-q ${qq.listen ? "listen-q" : qq.q && qq.q.length <= 4 ? "big" : ""}">${qq.listen ? listenHtml : `${esc(qq.q)} ${qq.say ? spk(qq.say) : ""}`}</div>
        <div class="quiz-opts">${qq.options.map(o => `<button data-opt="${esc(o)}" ${qq.jpOptions ? 'lang="ja"' : ""}>${esc(o)}</button>`).join("")}</div>
        <div id="qExplain"></div>
        <div class="mt-5"><button class="btn btn-primary hidden" id="qNext">Câu tiếp →</button></div>
      </div>`;
      if (qq.listen && ttsEnabled) speak(qq.say);
      else if (qq.say && ttsEnabled) speak(qq.say);
      $$(".quiz-opts button", container).forEach(b => b.addEventListener("click", () => {
        if (answered) return; answered = true;
        const ok = b.dataset.opt === qq.answer;
        results.push({ cat: qq.cat || "", ok });
        if (ok) { b.classList.add("correct"); score++; streak++; best = Math.max(best, streak); }
        else { b.classList.add("wrong"); streak = 0; $$(".quiz-opts button", container).forEach(c => { if (c.dataset.opt === qq.answer) c.classList.add("correct"); }); }
        $$(".quiz-opts button", container).forEach(c => c.disabled = true);
        if (qq.sayAfter && ttsEnabled) speak(qq.sayAfter);
        $("#qExplain", container).innerHTML = qq.explain ? `<div class="quiz-explain">${ok ? "Chính xác!" : "Chưa đúng."} ${esc(qq.explain)}</div>` : "";
        const nb = $("#qNext", container); nb.classList.remove("hidden"); nb.focus();
        nb.addEventListener("click", () => { i++; render(); });
      }));
    };
    const CAT_LABELS = { vocab: "Từ vựng", kanji: "Đọc kanji", grammar: "Ngữ pháp", listen: "Luyện nghe" };
    const finish = () => {
      const pct = score / total; let grade, msg;
      if (pct >= 0.9) { grade = "A"; msg = "すごい！ Xuất sắc."; }
      else if (pct >= 0.8) { grade = "B"; msg = "Rất tốt, tiếp tục phát huy."; }
      else if (pct >= 0.7) { grade = "B"; msg = "Tiếp tục phát huy nhé."; }
      else if (pct >= 0.5) { grade = "C"; msg = "Ôn lại từ vựng rồi thử lại nhé."; }
      else { grade = "D"; msg = "Cần ôn thêm, thử flashcard hoặc SRS."; }
      let breakdown = "";
      if (showBreakdown && results.some(r => r.cat)) {
        const cats = {};
        for (const r of results) { if (!r.cat) continue; if (!cats[r.cat]) cats[r.cat] = { ok: 0, n: 0 }; cats[r.cat].n++; if (r.ok) cats[r.cat].ok++; }
        breakdown = `<div class="quiz-breakdown mt-5"><h3 class="m-0 mb-3">Chi tiết theo loại</h3>${Object.entries(cats).map(([c, v]) => `<div class="row between mb-3"><span>${CAT_LABELS[c] || c}</span><span><b>${v.ok}/${v.n}</b> <span class="muted small">(${Math.round(v.ok / v.n * 100)}%)</span></span></div>`).join("")}</div>`;
      }
      container.innerHTML = `<div class="quiz-box quiz-result"><span class="big">${showBreakdown ? grade + " · " : ""}${score}/${total}</span><p class="muted">Chuỗi đúng dài nhất ${best} · ${msg}</p>${breakdown}<p class="mt-5"><button class="btn btn-primary" id="qAgain">Làm lại</button></p></div>`;
      $("#qAgain", container).addEventListener("click", () => { i = 0; score = 0; streak = 0; best = 0; results.length = 0; shuffle(questions); render(); });
      touchStreak(); if (onFinish) onFinish(score, total);
    };
    render();
  }

  /* =====================================================================
     BẢNG CHỮ CÁI
     ===================================================================== */
  async function kana(mode = "hira", sub = "table") {
    setTitle("Bảng chữ cái");
    if (!(await needScripts([SCRIPTS.kana]))) return;
    if (mode !== "hira" && mode !== "kata") mode = "hira"; // chỉ nhận giá trị hợp lệ từ URL
    if (sub !== "table" && sub !== "quiz") sub = "table";
    const K = window.KANA; const set = K[mode];
    const grid = (arr, cols) => `<div class="kana-grid ${cols === 3 ? "cols3" : ""}">${arr.map(c => c ? `<div class="kana-cell" data-say="${esc(c[0])}"><div class="g">${esc(c[0])}</div><div class="r">${esc(c[1])}</div></div>` : `<div class="kana-cell empty"></div>`).join("")}</div>`;
    view.innerHTML = `
      <div class="page-head"><h1>Bảng chữ cái</h1><p>Nhấn vào ô để nghe phát âm. Học thuộc Hiragana trước (bài 1 của A1), rồi Katakana (bài 2).</p></div>
      <div class="chips">
        <button class="chip ${mode === "hira" ? "active" : ""}" data-go="#/kana/hira/${sub}">ひ Hiragana</button>
        <button class="chip ${mode === "kata" ? "active" : ""}" data-go="#/kana/kata/${sub}">カ Katakana</button>
        <span class="flex-1"></span>
        <button class="chip ${sub === "table" ? "active" : ""}" data-go="#/kana/${mode}/table">Bảng chữ</button>
        <button class="chip ${sub === "quiz" ? "active" : ""}" data-go="#/kana/${mode}/quiz">Luyện tập</button>
      </div>
      ${sub === "table" ? `
        <div class="card"><h2>Âm cơ bản (清音)</h2>${grid(set.basic, 5)}</div>
        <div class="card"><h2>Âm đục & bán đục (濁音・半濁音)</h2>${grid(set.dakuten, 5)}</div>
        <div class="card"><h2>Âm ghép (拗音)</h2>${grid(set.yoon, 3)}</div>
        ${set.extra ? `<div class="card"><h2>Âm mở rộng cho từ ngoại lai</h2>${grid(set.extra, 5)}</div>` : ""}
        <div class="card"><h2>Ghi chú</h2><ul class="kana-notes">${K.notes[mode].map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>`
      : `<div class="card"><div id="kanaQuiz"></div></div>`}`;
    if (sub === "quiz") {
      const all = [...set.basic, ...set.dakuten, ...set.yoon].filter(Boolean);
      const qs = pick(all, 15).map(c => {
        const others = pick(all.filter(o => o[1] !== c[1]), 3);
        return Math.random() < 0.5
          ? { prompt: "Chữ này đọc là gì?", q: c[0], say: c[0], options: shuffle([c, ...others].map(o => o[1])), answer: c[1], explain: `${c[0]} = ${c[1]}` }
          : { prompt: `Chữ nào đọc là 「${c[1]}」?`, q: "", options: shuffle([c, ...others].map(o => o[0])), answer: c[0], explain: `${c[1]} = ${c[0]}`, jpOptions: true, sayAfter: c[0] };
      });
      runQuiz($("#kanaQuiz"), qs, { onFinish: (s) => { store.kanaQuiz.best = Math.max(store.kanaQuiz.best || 0, s); save(); } });
    }
  }

  /* =====================================================================
     KANJI
     ===================================================================== */
  async function kanji(levelId = "all", q = "", tab = "") {
    setTitle("Kanji");
    const isJoyo = levelId === "joyo";
    if (!isJoyo && levelId !== "all" && !levelById(levelId)) levelId = "all";
    if (!isJoyo) {
      if (!(await need(levelId))) return;
      { const token = navToken; await MARUGOTO.loadKanji(); if (token !== navToken) return; }
    }

    if (isJoyo) {
      const token = navToken;
      view.innerHTML = spinnerCard("Đang tải dữ liệu kanji…");
      await Promise.all([MARUGOTO.load("all"), MARUGOTO.loadKanji(), MARUGOTO.loadScript(...SCRIPTS.kanjiAll)]);
      if (token !== navToken) return;
      const extra = window.KANJI_ALL || [];
      const currSet = new Set(allKanji().map(k => k.k).flatMap(k => [...k].filter(c => c.charCodeAt(0) >= 0x4e00)));
      const jlptLevels = ["all", "N4", "N3", "N2", "N1", ""];
      const jlptLabel = { all: "Tất cả", N4: "N4 — Sơ cấp", N3: "N3 — Trung cấp", N2: "N2 — Trung cao cấp", N1: "N1 — Cao cấp", "": "Jōyō (ngoài JLPT)" };
      view.innerHTML = `
        <div class="page-head"><h1>Tất cả Kanji (常用漢字)</h1><p>${currSet.size + extra.length} kanji: ${currSet.size} trong giáo trình Marugoto + ${extra.length} ngoài giáo trình (Jōyō). Nhấn vào thẻ để xem chi tiết.</p></div>
        <div class="chips"><button class="chip" data-go="#/kanji/all">Giáo trình</button><button class="chip active" data-go="#/kanji/joyo">Tất cả Jōyō</button></div>
        <div class="chips">${jlptLevels.map(j => `<button class="chip ${tab === j ? "active" : !tab && j === "all" ? "active" : ""}" data-jlpt="${j}">${jlptLabel[j] || j}</button>`).join("")}</div>
        <div class="card mb-6"><input type="search" id="kanjiSearch" placeholder="Tìm kanji theo chữ, Hán Việt, âm đọc hoặc nghĩa…" value="${esc(q)}"></div>
        <div id="kanjiList"></div>`;
      let activeJlpt = tab || "all";
      const renderJoyo = (filter) => {
        const f = filter.trim().toLowerCase(), fn = vnorm(f);
        const currKanji = allKanji().filter(k => {
          if (!f) return true;
          return k.k.includes(f) || vnorm(k.vi || "").includes(fn) || (k.on || "").includes(f) || (k.kun || "").includes(f) || kanjiChars(k.k).some(c => vnorm(hvLabel(c)).includes(fn));
        });
        const extraFiltered = f ? extra.filter(k => k.k.includes(f) || vnorm(k.vi || "").includes(fn) || vnorm(k.hv || "").includes(fn) || (k.on || "").includes(f) || (k.kun || "").includes(f)) : activeJlpt === "all" ? extra : extra.filter(k => (k.jlpt || "") === activeJlpt);
        let html = "";
        if (f) {
          if (currKanji.length) html += `<div class="card"><h2>Trong giáo trình (${currKanji.length})</h2><div class="kanji-grid">${currKanji.slice(0, 50).map(x => kanjiCard(x, x.level.id, x.lesson.num)).join("")}</div></div>`;
          if (extraFiltered.length) html += `<div class="card"><h2>Ngoài giáo trình (${extraFiltered.length})</h2><div class="kanji-grid">${extraFiltered.slice(0, 100).map(extraKanjiCard).join("")}</div></div>`;
          if (!currKanji.length && !extraFiltered.length) html = `<div class="card empty">Không tìm thấy kanji phù hợp.</div>`;
        } else {
          const grouped = new Map();
          for (const k of extraFiltered) { const g = k.jlpt || "Jōyō"; if (!grouped.has(g)) grouped.set(g, []); grouped.get(g).push(k); }
          html = [...grouped.entries()].map(([g, items]) => `<div class="card"><h2>${jlptLabel[g] || g} (${items.length})</h2><div class="kanji-grid">${items.map(extraKanjiCard).join("")}</div></div>`).join("");
        }
        $("#kanjiList").innerHTML = html;
      };
      $$("[data-jlpt]").forEach(b => b.addEventListener("click", () => {
        activeJlpt = b.dataset.jlpt;
        $$("[data-jlpt]").forEach(c => c.classList.toggle("active", c === b));
        renderJoyo($("#kanjiSearch").value);
      }));
      renderJoyo(q);
      const renderLater = debounce(v => { if ($("#kanjiList")) renderJoyo(v); }, 120); onLeave(renderLater.cancel);
      $("#kanjiSearch").addEventListener("input", e => renderLater(e.target.value));
      return;
    }

    const list = allKanji().filter(k => levelId === "all" || k.level.id === levelId);
    view.innerHTML = `
      <div class="page-head"><h1>Kanji theo giáo trình</h1><p>${allKanji().length} chữ kanji xuất hiện trong các bài học, sắp theo thứ tự học. Nhấn thẻ để xem Hán Việt, cấu tạo và thứ tự nét.</p></div>
      <div class="chips"><button class="chip ${levelId === "all" ? "active" : ""}" data-go="#/kanji/all">Tất cả</button>${LEVELS().map(lv => `<button class="chip ${levelId === lv.id ? "active" : ""}" data-go="#/kanji/${lv.id}">${esc(lv.code)} ${esc(lv.name)}</button>`).join("")}<button class="chip" data-go="#/kanji/joyo">Tất cả Jōyō ▸</button></div>
      <div class="card mb-6"><input type="search" id="kanjiSearch" placeholder="Tìm kanji theo chữ, âm đọc hoặc nghĩa tiếng Việt…" value="${esc(q)}"></div>
      <div id="kanjiList"></div>`;
    const renderList = (filter) => {
      const f = filter.trim().toLowerCase(), fn = vnorm(f);
      const items = f ? list.filter(k => k.k.includes(f) || vnorm(k.vi || "").includes(fn) || (k.on || "").includes(f) || (k.kun || "").includes(f) || (k.ex || "").includes(f) || kanjiChars(k.k).some(c => vnorm(hvLabel(c)) === fn)) : list;
      if (!items.length) { $("#kanjiList").innerHTML = `<div class="card empty">Không có kanji phù hợp.</div>`; return; }
      const groups = new Map();
      for (const k of items) { const gk = `${k.level.id}:${k.lesson.num}`; if (!groups.has(gk)) groups.set(gk, { level: k.level, lesson: k.lesson, items: [] }); groups.get(gk).items.push(k); }
      $("#kanjiList").innerHTML = [...groups.values()].map(g => `<div class="card"><div class="row between mb-4"><h3 class="m-0">${lvBadge(g.level)} Bài ${g.lesson.num}: <span class="jp">${esc(g.lesson.title.jp)}</span></h3><a class="small" href="#/lesson/${g.level.id}/${g.lesson.num}/kanji">Mở bài học →</a></div><div class="kanji-grid">${g.items.map(x => kanjiCard(x, g.level.id, g.lesson.num)).join("")}</div></div>`).join("");
    };
    renderList(q);
    const renderLater = debounce(v => { if ($("#kanjiList")) renderList(v); }, 120); onLeave(renderLater.cancel);
    $("#kanjiSearch").addEventListener("input", e => renderLater(e.target.value));
  }
  const extraKanjiCard = k => `<div class="kcard kcard-extra" title="${esc(k.hv ? "Hán Việt: " + k.hv : k.vi)}"><div class="k">${esc(k.k)}</div><div class="kv">${esc(k.hv || k.vi.split(";")[0].trim())}</div>${k.hv ? `<div class="kh">${esc(k.vi.split(";").slice(0, 3).join("; "))}</div>` : ""}<div class="kr">${k.on ? "On: " + esc(k.on.split("、").slice(0, 2).join("、")) : ""}${k.on && k.kun ? " · " : ""}${k.kun ? "Kun: " + esc(k.kun.split("、").slice(0, 2).join("、")) : ""}</div><div class="ke">${k.jlpt ? `<span class="tag">${esc(k.jlpt)}</span>` : ""}${k.strokes ? `<span class="muted small">${k.strokes} nét</span>` : ""}</div></div>`;

  /* =====================================================================
     FLASHCARD
     ===================================================================== */
  async function flashcards(levelId = "", num = "") {
    setTitle("Flashcard");
    const scopes = [{ id: "saved", label: "★ Từ đã lưu" }, ...LEVELS().map(lv => ({ id: lv.id, label: `${lv.code} ${lv.name}` }))];
    let scope = levelId || (Object.keys(store.saved).length ? "saved" : "a1");
    if (scope !== "saved" && !levelById(scope)) scope = "a1";
    if (!(await need(scope === "saved" ? [...new Set(Object.keys(store.saved).map(k => k.split(":")[0]))] : scope))) return;
    let cards;
    if (scope === "saved") cards = allVocab().filter(v => store.saved[v.key]);
    else if (/^t\d+$/.test(num)) cards = allVocab((lv, t) => lv.id === scope && String(t.num) === num.slice(1));
    else cards = allVocab((lv, t, ls) => lv.id === scope && (!num || String(ls.num) === String(num)));
    const lv = levelById(scope);
    const lessons = lv ? lessonsOf(lv) : [];
    const topicOpts = lv ? `<optgroup label="Theo chủ đề">${lv.topics.map(t => `<option value="t${t.num}" ${num === "t" + t.num ? "selected" : ""}>Chủ đề ${t.num}: ${esc(t.title.jp)} (${topicVocab(lv, t).length} từ)</option>`).join("")}</optgroup><optgroup label="Theo bài">` : "";
    view.innerHTML = `
      <div class="page-head"><h1>Flashcard</h1><p>Lật thẻ để xem nghĩa. Đánh giá 「Đã nhớ」 hoặc 「Chưa nhớ」 để hệ thống ưu tiên lặp lại từ khó.</p></div>
      <div class="chips">${scopes.map(s => `<button class="chip ${s.id === scope ? "active" : ""}" data-go="#/flashcards/${s.id}">${esc(s.label)}</button>`).join("")}</div>
      ${lv ? `<div class="row mb-6"><select id="fcLesson" style="max-width:420px"><option value="">Tất cả bài của ${esc(lv.name)} (${allVocab(l => l.id === lv.id).length} từ)</option>${topicOpts}${lessons.map(l => `<option value="${l.num}" ${String(l.num) === String(num) ? "selected" : ""}>Bài ${l.num}: ${esc(l.title.jp)} (${(l.vocab || []).length} từ)</option>`).join("")}</optgroup></select>
        <label class="small row"><input type="checkbox" id="fcReverse"> Mặt trước là tiếng Việt</label>
        <label class="small row"><input type="checkbox" id="fcHard"> Chỉ từ 「Chưa nhớ」</label></div>` : `<div class="row mb-6"><label class="small row"><input type="checkbox" id="fcReverse"> Mặt trước là tiếng Việt</label></div>`}
      <div id="fcArea"></div>`;
    if (lv) $("#fcLesson").addEventListener("change", e => location.hash = `#/flashcards/${scope}/${e.target.value}`);
    let reverse = false, hardOnly = false;
    $("#fcReverse").addEventListener("change", e => { reverse = e.target.checked; start(); });
    const hc = $("#fcHard"); if (hc) hc.addEventListener("change", e => { hardOnly = e.target.checked; start(); });

    function start() {
      let deck = cards.filter(c => !hardOnly || (store.srs[c.key] || 0) < 0);
      if (!deck.length) { $("#fcArea").innerHTML = `<div class="card empty">${scope === "saved" ? "Bạn chưa lưu từ nào. Vào bài học, nhấn ☆ cạnh từ để lưu." : "Không có từ nào trong phạm vi này."}</div>`; return; }
      // ưu tiên từ chưa nhớ lên trước
      deck = shuffle(deck).sort((a, b) => (store.srs[a.key] || 0) - (store.srs[b.key] || 0));
      let i = 0; const graded = {};
      const area = $("#fcArea");
      const render = () => {
        if (i >= deck.length) { const known = Object.values(graded).filter(Boolean).length, skipped = deck.length - Object.keys(graded).length; area.innerHTML = `<div class="card quiz-box quiz-result"><span class="big">Đã ôn ${deck.length} thẻ</span><p class="muted">Nhớ ${known} · Chưa nhớ ${deck.length - known - skipped}${skipped ? ` · Bỏ qua ${skipped}` : ""}</p><p class="mt-5"><button class="btn btn-ghost" id="fcBack">Xem lại thẻ cuối</button> <button class="btn btn-primary" id="fcAgain">Ôn lại</button></p></div>`; $("#fcAgain").addEventListener("click", start); $("#fcBack").addEventListener("click", () => { i = deck.length - 1; render(); }); touchStreak(); return; }
        const c = deck[i];
        const front = reverse ? c.vi : c.jp, back = reverse ? c.jp : c.vi;
        area.innerHTML = `<div class="flash-wrap">
          <div class="flash-card" id="fc"><div class="flash-inner">
            <div class="flash-face front"><span class="tag">${esc(c.level.code)} · Bài ${c.lesson.num}</span><div class="big">${esc(front)}</div><div class="sub">${reverse ? "" : esc(c.kana && c.kana !== c.jp ? c.kana : "")}</div><div class="sub small">(nhấn để lật)</div></div>
            <div class="flash-face back"><div class="big">${esc(back)}</div><div class="sub">${esc(reverse ? (c.kana && c.kana !== c.jp ? c.kana + " · " : "") + (c.romaji || "") : (c.romaji || ""))}</div>${c.type ? `<div class="sub small">${esc(c.type)}</div>` : ""}</div>
          </div></div>
          <div class="flash-controls">
            <button class="btn btn-ghost" id="fcNo">Chưa nhớ</button>
            <button class="btn btn-ghost" id="fcSay">Nghe</button>
            <button class="btn btn-primary" id="fcYes">Đã nhớ</button>
          </div>
          <div class="flash-nav">
            <button class="btn btn-ghost btn-sm" id="fcPrev" ${i === 0 ? "disabled" : ""} title="Thẻ trước (←)">← Trước</button>
            <span class="muted small">Thẻ ${i + 1} / ${deck.length}${graded[i] !== undefined ? (graded[i] ? " · đã nhớ" : " · chưa nhớ") : ""} · <a href="#/lesson/${c.level.id}/${c.lesson.num}/tuvung">Mở bài ${c.lesson.num}</a></span>
            <button class="btn btn-ghost btn-sm" id="fcNext" title="Thẻ tiếp (→)">${i === deck.length - 1 ? "Kết thúc" : "Tiếp"} →</button>
          </div>
        </div>`;
        const fc = $("#fc"); fc.addEventListener("click", () => { fc.classList.toggle("flipped"); if (!reverse || fc.classList.contains("flipped")) speakIf(c.kana || c.jp); });
        $("#fcSay").addEventListener("click", () => speak(c.kana || c.jp));
        $("#fcYes").addEventListener("click", () => { store.srs[c.key] = Math.min(3, (store.srs[c.key] || 0) + 1); save(); graded[i] = true; i++; render(); });
        $("#fcNo").addEventListener("click", () => { store.srs[c.key] = -1; save(); graded[i] = false; i++; render(); });
        $("#fcPrev").addEventListener("click", () => { if (i > 0) { i--; render(); } });
        $("#fcNext").addEventListener("click", () => { i++; render(); });
        if (!reverse) speakIf(c.kana || c.jp);
      };
      area._nav = dir => { if (i >= deck.length) return; if (dir < 0 && i > 0) { i--; render(); } else if (dir > 0) { i++; render(); } };
      render();
    }
    const onKey = e => { const area = $("#fcArea"); if (!area || !area._nav || e.target.matches("input,select,textarea")) return; if (e.key === "ArrowLeft") area._nav(-1); else if (e.key === "ArrowRight") area._nav(1); else if (e.key === " ") { const fc = $("#fc"); if (fc) { e.preventDefault(); fc.click(); } } };
    document.addEventListener("keydown", onKey); onLeave(() => document.removeEventListener("keydown", onKey));
    start();
  }
  const speakIf = t => { if (ttsEnabled) speak(t); };

  /* =====================================================================
     KIỂM TRA TỔNG HỢP
     ===================================================================== */
  async function quiz(levelId = "a1", type = "vocab") {
    setTitle("Kiểm tra");
    let lv = levelById(levelId) || LEVELS()[0]; if (!lv) return notFound();
    if (!(await need(lv.id))) return;
    lv = levelById(lv.id);
    const types = [["vocab", "Từ vựng"], ["kanji", "Đọc kanji"], ["grammar", "Ngữ pháp"], ["listen", "Luyện nghe"], ["mix", "Tổng hợp"]];
    if (!types.some(t => t[0] === type)) type = "vocab";
    const isMix = type === "mix";
    view.innerHTML = `
      <div class="page-head"><h1>Kiểm tra</h1><p>${isMix ? "Bài kiểm tra tổng hợp 20 câu: từ vựng, đọc kanji, ngữ pháp và nghe. Chấm điểm theo loại." : "Bài kiểm tra 15 câu được tạo ngẫu nhiên từ nội dung của cấp độ đã chọn."}</p></div>
      <div class="chips">${levelChips(lv.id, l => `#/quiz/${l.id}/${type}`)}</div>
      <div class="chips">${types.map(([id, label]) => `<button class="chip ${id === type ? "active" : ""}" data-go="#/quiz/${lv.id}/${id}">${label}</button>`).join("")}</div>
      <div class="card"><div id="globalQuiz"></div></div>`;
    const pool = allVocab(l => l.id === lv.id);
    let qs = [];
    if (type === "vocab") qs = vocabQuestions(pool, pool, 15);
    else if (type === "kanji") qs = kanjiReadQuestions(pool, pool, 15);
    else if (type === "grammar") qs = pick(lessonCustomQs(lv), 15);
    else if (type === "listen") qs = listenQuestions(pool, pool, 15);
    else {
      const vqs = vocabQuestions(pool, pool, 6).map(q => ({ ...q, cat: "vocab" }));
      const kqs = kanjiReadQuestions(pool, pool, 4).map(q => ({ ...q, cat: "kanji" }));
      const gqs = pick(lessonCustomQs(lv), 5).map(q => ({ ...q, cat: "grammar" }));
      const lqs = listenQuestions(pool, pool, 5).map(q => ({ ...q, cat: "listen" }));
      qs = shuffle([...vqs, ...kqs, ...gqs, ...lqs]);
    }
    if ((type === "kanji" || type === "listen") && !qs.length) { $("#globalQuiz").innerHTML = `<div class="empty">Cấp độ này chưa đủ từ vựng để tạo câu hỏi dạng này. Hãy thử từ cấp A2 trở lên.</div>`; return; }
    runQuiz($("#globalQuiz"), qs, { showBreakdown: isMix });
  }

  /* =====================================================================
     ÔN TẬP LẶP LẠI (SRS)
     ===================================================================== */
  async function srsReview(levelId = "a1") {
    setTitle("Ôn tập SRS");
    let lv = levelById(levelId) || LEVELS()[0]; if (!lv) return notFound();
    if (!(await need(lv.id))) return;
    lv = levelById(lv.id);
    const today = todayKey();
    const pool = allVocab(l => l.id === lv.id);
    const getDue = () => pool.filter(v => { const d = store.srsData[v.key]; return d && d.due <= today; });
    const getNew = () => pool.filter(v => !store.srsData[v.key]);
    const NEW_PER_SESSION = 10;

    const renderPage = () => {
      const due = getDue(), newCards = getNew(), total = srsTotalCards(lv.id);
      view.innerHTML = `
        <div class="page-head"><h1>Ôn tập lặp lại (SRS)</h1><p>Thuật toán SM-2 tính toán thời điểm ôn tối ưu cho từng từ. Từ khó sẽ xuất hiện thường xuyên hơn, từ đã thuộc ngày càng thưa dần.</p></div>
        <div class="chips">${levelChips(lv.id, l => `#/srs/${l.id}`)}</div>
        <div class="kpis mt-6">
          <div class="stat"><b>${due.length}</b><span>Cần ôn hôm nay</span></div>
          <div class="stat"><b>${newCards.length}</b><span>Từ chưa học</span></div>
          <div class="stat"><b>${total}</b><span>Tổng trong hệ thống</span></div>
        </div>
        <div class="card mt-6">
          ${due.length > 0 ? `<p>Có <b>${due.length}</b> từ cần ôn hôm nay${newCards.length > 0 ? ` và <b>${Math.min(NEW_PER_SESSION, newCards.length)}</b> từ mới sẽ được thêm vào` : ""}.</p><button class="btn btn-primary" id="srsStart">Bắt đầu ôn tập</button>`
          : newCards.length > 0 ? `<p>Không có từ nào cần ôn hôm nay. Thêm <b>${Math.min(NEW_PER_SESSION, newCards.length)}</b> từ mới để bắt đầu học.</p><button class="btn btn-primary" id="srsStart">Học từ mới</button>`
          : total > 0 ? `<p>Tuyệt vời! Đã ôn hết tất cả từ của ${esc(lv.name)} cho hôm nay. Quay lại vào ngày mai.</p>`
          : `<p>Chưa có từ nào trong hệ thống. Nhấn bên dưới để thêm từ vựng của ${esc(lv.name)} vào SRS.</p><button class="btn btn-primary" id="srsStart">Thêm từ mới</button>`}
        </div>
        ${total > 0 ? `<div class="card mt-4"><h3 class="m-0">Phân bố khoảng cách ôn</h3><div class="srs-dist mt-4">${srsDistribution(lv.id)}</div></div>` : ""}`;
      const btn = $("#srsStart"); if (btn) btn.addEventListener("click", startSession);
    };

    function srsDistribution(scope) {
      const buckets = { "1 ngày": 0, "2-3 ngày": 0, "4-7 ngày": 0, "1-2 tuần": 0, "2+ tuần": 0 };
      for (const [k, v] of Object.entries(store.srsData)) {
        if (scope && !k.startsWith(scope + ":")) continue;
        const d = v.ivl || 1;
        if (d <= 1) buckets["1 ngày"]++;
        else if (d <= 3) buckets["2-3 ngày"]++;
        else if (d <= 7) buckets["4-7 ngày"]++;
        else if (d <= 14) buckets["1-2 tuần"]++;
        else buckets["2+ tuần"]++;
      }
      const max = Math.max(1, ...Object.values(buckets));
      return Object.entries(buckets).map(([label, n]) => `<div class="srs-bar-row"><span class="small">${label}</span><div class="srs-bar"><div style="width:${n / max * 100}%"></div></div><span class="small muted">${n}</span></div>`).join("");
    }

    function startSession() {
      const due = getDue(), newCards = getNew();
      const deck = [...shuffle(due.map(v => ({ ...v, srs: store.srsData[v.key] }))).sort((a, b) => (a.srs.ivl || 1) - (b.srs.ivl || 1))];
      const addNew = pick(newCards, Math.min(NEW_PER_SESSION, newCards.length));
      for (const v of addNew) deck.push({ ...v, srs: null });
      if (!deck.length) { renderPage(); return; }
      let i = 0, stats = { again: 0, good: 0, easy: 0 };
      const area = view;

      const renderCard = () => {
        if (i >= deck.length) return finishSession();
        const c = deck[i], isNew = !c.srs;
        area.innerHTML = `
          <div class="page-head"><h1>Ôn tập SRS</h1><p class="muted">${lvBadge(lv)} Thẻ ${i + 1}/${deck.length} ${isNew ? '<span class="tag">Mới</span>' : ""}</p></div>
          <div class="flash-wrap">
            <div class="flash-card" id="fc"><div class="flash-inner">
              <div class="flash-face front"><span class="tag">${esc(c.level.code)} · Bài ${c.lesson.num}</span><div class="big">${esc(c.jp)}</div><div class="sub">${esc(c.kana && c.kana !== c.jp ? c.kana : "")}</div><div class="sub small">(nhấn để lật)</div></div>
              <div class="flash-face back"><div class="big">${esc(c.vi)}</div><div class="sub">${esc(c.romaji || "")}</div>${c.type ? `<div class="sub small">${esc(c.type)}</div>` : ""}</div>
            </div></div>
            <div class="srs-controls" id="srsCtrl" hidden>
              <button class="btn srs-btn srs-again" data-q="1">Quên<span class="small">1 ngày</span></button>
              <button class="btn srs-btn srs-good" data-q="3">Nhớ<span class="small">${isNew ? "1 ngày" : srsPreview(c.srs, 3)}</span></button>
              <button class="btn srs-btn srs-easy" data-q="5">Dễ<span class="small">${isNew ? "3 ngày" : srsPreview(c.srs, 5)}</span></button>
            </div>
            <div class="muted small mt-3">${isNew ? "Từ mới" : `Khoảng cách hiện tại: ${c.srs.ivl} ngày`} · <a href="#/lesson/${c.level.id}/${c.lesson.num}/tuvung">Mở bài ${c.lesson.num}</a></div>
          </div>`;
        const fc = $("#fc");
        fc.addEventListener("click", () => { fc.classList.toggle("flipped"); $("#srsCtrl").hidden = false; speakIf(c.kana || c.jp); });
        speakIf(c.kana || c.jp);
        $$(".srs-btn").forEach(b => b.addEventListener("click", () => {
          const q = +b.dataset.q;
          if (q === 1) stats.again++; else if (q === 3) stats.good++; else stats.easy++;
          store.srsData[c.key] = srsGrade(c.srs, q);
          save(); i++; renderCard();
        }));
      };

      const finishSession = () => {
        const total = stats.again + stats.good + stats.easy;
        area.innerHTML = `
          <div class="page-head"><h1>Ôn tập SRS</h1></div>
          <div class="card quiz-box quiz-result">
            <span class="big">Đã ôn ${total} thẻ</span>
            <div class="srs-finish-stats mt-4">
              <div class="row between mb-3"><span>Quên (ôn lại ngày mai)</span><b>${stats.again}</b></div>
              <div class="row between mb-3"><span>Nhớ</span><b>${stats.good}</b></div>
              <div class="row between mb-3"><span>Dễ</span><b>${stats.easy}</b></div>
            </div>
            <p class="mt-5"><button class="btn btn-primary" id="srsBack">Quay lại</button></p>
          </div>`;
        touchStreak();
        $("#srsBack").addEventListener("click", () => { location.hash = `#/srs/${lv.id}`; });
      };
      renderCard();
    }

    function srsPreview(data, quality) {
      const next = srsGrade(data, quality);
      return next.ivl >= 30 ? Math.round(next.ivl / 30) + " tháng" : next.ivl >= 7 ? Math.round(next.ivl / 7) + " tuần" : next.ivl + " ngày";
    }

    renderPage();
  }

  /* ---- Chuẩn hoá & chấm điểm tra cứu ---- */
  const vnorm = x => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const VN_CLASSIFIERS = new Set(["con", "cai", "chiec", "cay", "qua", "trai", "nguoi", "su", "viec", "cuoc", "doi", "buc", "tam", "cuon", "quyen", "to", "ngoi", "can", "cuc", "hon", "vien", "mon", "mau", "mua", "nhung", "cac"]);
  const KANA_ROMA = { あ: "a", い: "i", う: "u", え: "e", お: "o", か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko", さ: "sa", し: "shi", す: "su", せ: "se", そ: "so", た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to", な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no", は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho", ま: "ma", み: "mi", む: "mu", め: "me", も: "mo", や: "ya", ゆ: "yu", よ: "yo", ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro", わ: "wa", を: "o", ん: "n", が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go", ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo", だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do", ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo", ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po", ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o", ゔ: "vu", きゃ: "kya", きゅ: "kyu", きょ: "kyo", しゃ: "sha", しゅ: "shu", しょ: "sho", ちゃ: "cha", ちゅ: "chu", ちょ: "cho", にゃ: "nya", にゅ: "nyu", にょ: "nyo", ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo", みゃ: "mya", みゅ: "myu", みょ: "myo", りゃ: "rya", りゅ: "ryu", りょ: "ryo", ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo", じゃ: "ja", じゅ: "ju", じょ: "jo", びゃ: "bya", びゅ: "byu", びょ: "byo", ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo", てぃ: "ti", でぃ: "di", でゅ: "dyu", ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo", うぃ: "wi", うぇ: "we", うぉ: "wo", しぇ: "she", じぇ: "je", ちぇ: "che", つぁ: "tsa", つぇ: "tse", つぉ: "tso" };
  function toRomaji(str) {
    const t = String(str || "").replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60)).replace(/\s+/g, "");
    let out = "", i = 0;
    while (i < t.length) {
      const one = t[i], two = t.slice(i, i + 2);
      if (one === "っ") { const nx = toRomaji(t.slice(i + 1, i + 3)); out += nx ? (nx[0] === "c" ? "t" : nx[0]) : ""; i++; continue; }
      if (one === "ー") { const last = out.slice(-1); out += /[aiueo]/.test(last) ? last : ""; i++; continue; }
      if (KANA_ROMA[two]) { out += KANA_ROMA[two]; i += 2; continue; }
      if (KANA_ROMA[one]) { out += KANA_ROMA[one]; i++; continue; }
      if (RE_KANJI.test(one)) return ""; // có kanji mà không có kana: không chuyển được
      out += one; i++;
    }
    return out;
  }
  let searchCache = null;
  function searchData() {
    const ver = MARUGOTO.version, dict = !!window.DICT_EXTRA;
    if (searchCache && searchCache.ver === ver && searchCache.dict === dict) return searchCache;
    const grammar = LEVELS().flatMap(lv => lessonsOf(lv).flatMap(ls => (ls.grammar || []).map(g => ({ ...g, level: lv, lesson: ls, _mean: vnorm(g.meaning), _exp: vnorm(g.explain || "") }))));
    const kanjiList = allKanji().map(k => ({ ...k, _senses: vnorm(k.vi).split(/\s*[;,/()]\s*/), _hv: kanjiChars(k.k).map(c => vnorm(hvLabel(c))) }));
    searchCache = { ver, dict, index: buildSearchIndex(), grammar, kanjiList };
    return searchCache;
  }
  function buildSearchIndex() {
    const out = [], seen = new Set();
    for (const v of allVocab()) { out.push({ ...v, _jp: toHira(v.jp.replace(/\s+/g, "")), _kana: toHira((v.kana || "").replace(/\s+/g, "")), _ro: vnorm((v.romaji || toRomaji(v.kana || v.jp)).replace(/\s+/g, "")), _vi: vnorm(v.vi).replace(/\s+/g, " "), _viRaw: String(v.vi).toLowerCase() }); seen.add((v.kana || v.jp).replace(/\s+/g, "")); }
    for (const [cat, items] of (window.DICT_EXTRA || [])) for (const [kana, kanji, vi] of items) {
      if (seen.has(kana)) continue; seen.add(kana);
      const ro = toRomaji(kana);
      out.push({ jp: kanji || kana, kana, romaji: ro, vi, extra: cat, _jp: toHira(kanji || kana), _kana: toHira(kana), _ro: vnorm(ro), _vi: vnorm(vi), _viRaw: vi.toLowerCase() });
    }
    return out;
  }
  function makeQuery(raw) {
    const n = vnorm(raw).replace(/\s+/g, " ").trim();
    const isJa = RE_JA.test(raw);
    const low = raw.toLowerCase().replace(/\s+/g, " ").trim();
    const toks = n.split(" ").filter(Boolean);
    const bound = t => new RegExp("(^|[\\s;,/()])" + reEsc(t) + "([\\s;,/()]|$)");
    return { raw: toHira(raw.replace(/\s+/g, "")), n, isJa, low, hasDia: low !== n, toks, re: bound(n), tokRes: toks.length > 1 ? toks.map(bound) : [] };
  }
  function scoreEntry(e, Q) {
    let best = 0; const up = v => { if (v > best) best = v; };
    if (Q.isJa) {
      for (const f of [e._jp, e._kana]) { if (!f) continue; if (f === Q.raw) up(100); else if (f.startsWith(Q.raw)) up(80); else if (f.includes(Q.raw)) up(55); }
      return best;
    }
    if (e._ro) { if (e._ro === Q.n) up(95); else if (Q.n.length >= 2 && e._ro.startsWith(Q.n)) up(70); else if (Q.n.length >= 3 && e._ro.includes(Q.n)) up(45); }
    const vi = e._vi;
    const senses = vi.split(/\s*[;,/()]\s*/).filter(Boolean);
    if (senses.includes(Q.n)) up(100);
    else if (Q.re.test(vi)) up(85);
    else if (senses.some(x => x.startsWith(Q.n + " "))) up(75);
    else if (Q.tokRes.length && Q.tokRes.every(re => re.test(vi))) up(65);
    else if (Q.n.length >= 3 && vi.includes(Q.n)) up(40);
    // người dùng gõ có dấu mà nghĩa không chứa đúng dấu đó (vd "gà" ≠ "ga"): hạ bậc
    if (best && Q.hasDia && !e._viRaw.includes(Q.low)) best -= 25;
    return best;
  }

  /* ---- Hỏi AI (Gemini qua Firebase AI Logic) ---- */
  function aiCard(q, emphasize) {
    if (!window.AI) return "";
    return `<div class="card ai-card" id="aiCard"><div class="row between" style="gap:12px;flex-wrap:wrap"><div class="flex-fill"><b>${emphasize ? "Không có trong giáo trình?" : "Không thấy đúng từ bạn cần?"}</b><div class="small muted">Hỏi Gemini về “${esc(q)}”: nghĩa, cách đọc, loại từ, ví dụ. Miễn phí, cần đăng nhập tài khoản đám mây. Hôm nay còn ${AI.quotaLeft()}/${AI.DAILY_LIMIT} lượt.</div></div><button class="btn ${emphasize ? "btn-primary" : "btn-ghost"} btn-sm" id="aiAsk">Hỏi AI</button></div><div id="aiOut"></div></div>`;
  }
  function renderAI(q, data) {
    const out = $("#aiOut"); if (!out) return;
    if (!data.found) { out.innerHTML = `<div class="empty mt-4">AI không nhận ra “${esc(q)}” là một từ có nghĩa. Thử viết cách khác.</div>`; return; }
    out.innerHTML = `<div class="ai-results">${data.entries.map(e => `
      <div class="result ai-entry">
        <div class="r-jp">${esc(e.jp)}<small>${esc(e.kana && e.kana !== e.jp ? e.kana + " · " : "")}${esc(e.romaji)}</small></div>
        <div class="r-vi">${esc(e.vi)} ${e.type ? `<span class="tag">${esc(e.type)}</span>` : ""}${e.level ? ` <span class="tag">${esc(e.level)}</span>` : ""}
          ${e.hanviet ? `<div class="small muted">Hán Việt: ${esc(e.hanviet)}</div>` : ""}
          ${e.examples.length ? `<div class="ai-ex">${e.examples.map(x => `<div><span class="jp">${esc(x.jp)}</span> ${spk(x.jp)}<div class="small muted">${esc(x.vi)}</div></div>`).join("")}</div>` : ""}
          ${e.note ? `<div class="small muted mt-1">${esc(e.note)}</div>` : ""}
        </div>
        ${spk(e.kana || e.jp)}
      </div>`).join("")}</div>
      <p class="small muted mt-3">${data.fromCache ? "Kết quả đã lưu từ lần hỏi trước." : "Trả lời bởi Gemini."} AI có thể sai, hãy đối chiếu khi cần.</p>`;
  }
  function wireAI(q) {
    const btn = $("#aiAsk"); if (!btn || !window.AI) return;
    AI.cached(q).then(hit => { if (hit && $("#aiAsk") === btn) { btn.remove(); renderAI(q, { ...hit, fromCache: true }); } }).catch(() => { /* kho hỏng hoặc không có crypto: bỏ qua */ });
    btn.addEventListener("click", async () => {
      if (!AUTH.cloudUser()) { toast("Đăng nhập bằng email hoặc Google để dùng Hỏi AI"); location.hash = "#/login"; return; }
      btn.disabled = true; btn.textContent = "Đang hỏi…";
      try { const data = await AI.lookup(q); if ($("#aiAsk") !== btn) return; btn.remove(); renderAI(q, data); }
      catch (e) { if ($("#aiAsk") !== btn) return; btn.disabled = false; btn.textContent = "Hỏi AI"; const out = $("#aiOut"); if (out) out.innerHTML = `<div class="empty mt-4">${esc(e.message)}</div>`; }
    });
  }

  /* =====================================================================
     DỊCH CÂU (Gemini qua Firebase AI Logic)
     ===================================================================== */
  const TR_DRAFT_KEY = "marugoto-tr-draft";
  async function translatePage() {
    setTitle("Dịch");
    if (!(await needScripts([SCRIPTS.ai]).catch(() => false))) { view.innerHTML = `<div class="card empty">Không tải được mô-đun AI. Kiểm tra kết nối mạng.</div>`; return; }
    const draft = (() => { try { return JSON.parse(sessionStorage.getItem(TR_DRAFT_KEY) || "null"); } catch { return null; } })() || { text: "", dir: "auto" };
    const dirs = [["auto", "Tự nhận diện"], ["ja-vi", "Nhật → Việt"], ["vi-ja", "Việt → Nhật"]];
    view.innerHTML = `
      <div class="page-head"><h1>Dịch câu</h1><p>Dán câu hoặc đoạn văn tiếng Nhật hay tiếng Việt. Gemini dịch kèm cách đọc, từ vựng và ngữ pháp trong câu. Miễn phí, cần đăng nhập tài khoản đám mây.</p></div>
      <div class="card">
        <div class="chips" id="trDirs">${dirs.map(([id, label]) => `<button class="chip ${id === draft.dir ? "active" : ""}" data-dir="${id}">${label}</button>`).join("")}</div>
        <textarea id="trText" class="tr-input" rows="5" maxlength="${AI.TR_MAX_CHARS}" placeholder="Ví dụ: 昨日のテストが良くなかったから、気分が悪いです。&#10;hoặc: Ngày mai ở trường có đại hội thể thao đấy." spellcheck="false">${esc(draft.text)}</textarea>
        <div class="row between mt-3" style="gap:8px;flex-wrap:wrap">
          <span class="small muted"><span id="trCount">${draft.text.length}</span>/${AI.TR_MAX_CHARS} ký tự · Hôm nay còn <span id="trQuota">${AI.trQuotaLeft()}</span>/${AI.TR_LIMIT} lượt · Ctrl+Enter để dịch</span>
          <span class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" id="trClear">Xoá</button><button class="btn btn-primary" id="trGo">Dịch</button></span>
        </div>
      </div>
      <div id="trOut"></div>`;
    const ta = $("#trText"), out = $("#trOut"), go = $("#trGo");
    let dir = draft.dir;
    const saveDraft = () => sessionStorage.setItem(TR_DRAFT_KEY, JSON.stringify({ text: ta.value, dir }));
    $("#trDirs").addEventListener("click", e => { const b = e.target.closest("[data-dir]"); if (!b) return; dir = b.dataset.dir; $$("#trDirs .chip").forEach(c => c.classList.toggle("active", c === b)); saveDraft(); });
    ta.addEventListener("input", () => { $("#trCount").textContent = ta.value.length; saveDraft(); });
    ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go.click(); } });
    $("#trClear").addEventListener("click", () => { ta.value = ""; out.innerHTML = ""; $("#trCount").textContent = "0"; saveDraft(); ta.focus(); });
    go.addEventListener("click", async () => {
      const text = ta.value.trim(); if (!text) { ta.focus(); return; }
      if (!AUTH.cloudUser()) { toast("Đăng nhập bằng email hoặc Google để dùng Dịch"); location.hash = "#/login"; return; }
      go.disabled = true; go.textContent = "Đang dịch…"; out.innerHTML = spinnerCard("Gemini đang dịch…");
      try { const data = await AI.translate(text, dir); if ($("#trGo") !== go) return; renderTranslation(text, data); }
      catch (e) { if ($("#trGo") !== go) return; out.innerHTML = `<div class="card empty">${esc(e.message)}</div>`; }
      finally { if ($("#trGo") === go) { go.disabled = false; go.textContent = "Dịch"; $("#trQuota").textContent = AI.trQuotaLeft(); } }
    });
    if (!draft.text) ta.focus();
  }
  function renderTranslation(text, d) {
    const out = $("#trOut"); if (!out) return;
    const jaText = d.src === "ja" ? text : d.translation;
    const lines = s => esc(s).replace(/\n/g, "<br>");
    out.innerHTML = `
      <div class="card tr-result">
        <div class="row between" style="gap:8px;align-items:flex-start"><span class="tag">${d.src === "ja" ? "Nhật → Việt" : "Việt → Nhật"}</span><span class="row" style="gap:6px">${spk(jaText)}<button class="btn btn-ghost btn-sm" id="trCopy">Chép</button></span></div>
        <div class="tr-text ${d.src === "ja" ? "" : "jp"} mt-3">${lines(d.translation)}</div>
        ${d.reading ? `<div class="tr-reading small muted mt-2">${lines(d.reading)}</div>` : ""}
        ${d.note ? `<div class="small muted mt-3">${esc(d.note)}</div>` : ""}
      </div>
      ${d.words.length ? `<div class="card"><h2>Từ vựng trong câu</h2><div class="tr-words">${d.words.map(w => `<div class="result"><div class="r-jp">${esc(w.jp)}<small>${esc(w.kana && w.kana !== w.jp ? w.kana : "")}</small></div><div class="r-vi">${esc(w.vi)}</div>${spk(w.kana || w.jp)}</div>`).join("")}</div></div>` : ""}
      ${d.grammar.length ? `<div class="card"><h2>Ngữ pháp trong câu</h2>${d.grammar.map(g => `<div class="gram"><b class="jp">${esc(g.pattern)}</b><div class="small">${esc(g.vi)}</div></div>`).join("")}</div>` : ""}
      <p class="small muted">${d.fromCache ? "Kết quả đã lưu từ lần dịch trước." : "Dịch bởi Gemini."} AI có thể sai, hãy đối chiếu khi cần.</p>`;
    $("#trCopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(d.translation); toast("Đã chép bản dịch"); } catch { toast("Không chép được"); } });
  }

  /* =====================================================================
     TRA CỨU
     ===================================================================== */
  async function search(q = "") {
    setTitle("Tra cứu");
    const token = navToken;
    view.innerHTML = spinnerCard();
    await Promise.all([MARUGOTO.load("all"), MARUGOTO.loadKanji(), MARUGOTO.loadScript(...SCRIPTS.dict), MARUGOTO.loadScript(...SCRIPTS.ai).catch(() => {})]);
    if (token !== navToken) return;
    view.innerHTML = `
      <div class="page-head"><h1>Tra cứu</h1><p>Tìm từ vựng, kanji và mẫu ngữ pháp trong toàn bộ giáo trình, kèm từ điển bổ sung ${window.DICT_EXTRA ? window.DICT_EXTRA.reduce((n, [, i]) => n + i.length, 0) : 0} từ thông dụng. Gõ tiếng Nhật, kana, romaji hoặc tiếng Việt (có dấu hay không dấu đều được).</p></div>
      <div class="card"><input type="search" id="searchBox" placeholder="Ví dụ: たべます, taberu, ăn, con gà, 食べ, ～たいです…" value="${esc(q)}" autofocus></div>
      <div class="mt-6" id="searchResults"></div>`;
    const { index, grammar, kanjiList } = searchData();
    const run = (sraw) => {
      const raw = sraw.trim();
      if (raw.length < 1) { $("#searchResults").innerHTML = `<div class="card empty">Nhập từ khoá để tìm kiếm. Có thể gõ tiếng Nhật, kana, romaji hoặc tiếng Việt (không cần dấu).</div>`; return; }
      const Q = makeQuery(raw);
      let hits = []; for (const e of index) { const sc = scoreEntry(e, Q); if (sc > 0) hits.push([sc, e]); }
      let note = "";
      if (!Q.isJa && Q.toks.length > 1 && VN_CLASSIFIERS.has(Q.toks[0]) && hits.filter(h => h[0] >= 60).length < 3) {
        const Q2 = makeQuery(raw.trim().split(/\s+/).slice(1).join(" "));
        const hitSet = new Set(hits.map(h => h[1]));
        for (const e of index) { if (hitSet.has(e)) continue; const sc = scoreEntry(e, Q2); if (sc > 0) hits.push([sc - 5, e]); }
        note = `Đã tìm cả với từ khoá “${esc(Q2.raw)}” (bỏ loại từ “${esc(Q.toks[0])}”).`;
      }
      hits.sort((a, b) => b[0] - a[0] || a[1].vi.length - b[1].vi.length);
      const merged = new Map();
      for (const [, e] of hits) {
        const key = (e._kana || e._jp) + "|" + e._vi;
        if (merged.has(key)) { const m = merged.get(key); if (!e.extra && !m.srcs.some(x => x.level === e.level && x.lesson === e.lesson)) m.srcs.push(e); if (!RE_KANJI.test(m.jp) && RE_KANJI.test(e.jp)) m.jp = e.jp; }
        else merged.set(key, { ...e, srcs: e.extra ? [] : [e] });
      }
      const vr = [...merged.values()].slice(0, 80);
      const kr = Q.isJa
        ? kanjiList.filter(k => k.k.includes(raw) || (k.on || "").includes(raw) || (k.kun || "").includes(raw))
        : kanjiList.filter(k => k._senses.includes(Q.n) || k._hv.includes(Q.n));
      const gr = grammar.filter(g => g.pattern.includes(raw) || g._mean.includes(Q.n) || g._exp.includes(Q.n)).slice(0, 30);
      const src = v => v.extra
        ? `<div class="r-src"><span class="tag">Từ điển bổ sung</span> <span class="muted small">${esc(v.extra)}</span></div>`
        : `<div class="r-src">${v.srcs.slice(0, 4).map(x => `<a href="#/lesson/${x.level.id}/${x.lesson.num}/tuvung">${esc(x.level.code)} · Bài ${x.lesson.num}</a>`).join("<span class=\"muted\"> · </span>")}${v.srcs.length > 4 ? `<span class="muted small"> +${v.srcs.length - 4}</span>` : ""}</div>`;
      $("#searchResults").innerHTML = `
        ${note ? `<p class="small muted mb-3">${note}</p>` : ""}
        <div class="card"><h2>Từ vựng (${vr.length})</h2>${vr.length ? vr.map(v => `<div class="result"><div class="r-jp">${esc(v.jp)}<small>${kanaSuffix(v)}${esc(v.romaji || "")}</small></div><div class="r-vi">${esc(v.vi)} ${v.type ? `<span class="tag">${esc(v.type)}</span>` : ""}</div>${spk(v.kana || v.jp)}${src(v)}</div>`).join("") : `<div class="empty">Không tìm thấy từ vựng. Thử gõ không dấu, dạng từ điển (ăn, đi) hoặc bỏ loại từ (gà thay vì con gà).</div>`}</div>
        ${kr.length ? `<div class="card"><h2>Kanji (${kr.length})</h2><div class="kanji-grid">${kr.slice(0, 24).map(x => kanjiCard(x, x.level.id, x.lesson.num)).join("")}</div></div>` : ""}
        <div class="card"><h2>Ngữ pháp (${gr.length})</h2>${gr.length ? gr.map(g => `<div class="result"><div class="r-jp">${esc(g.pattern)}</div><div class="r-vi">${esc(g.meaning)}<div class="small muted">${esc((g.explain || "").slice(0, 120))}${(g.explain || "").length > 120 ? "…" : ""}</div></div><div class="r-src"><a href="#/lesson/${g.level.id}/${g.lesson.num}/nguphap">${esc(g.level.code)} · Bài ${g.lesson.num}</a></div></div>`).join("") : `<div class="empty">Không tìm thấy mẫu ngữ pháp.</div>`}</div>
        ${aiCard(raw, vr.length === 0)}`;
      wireAI(raw);
    };
    run(q);
    const runLater = debounce(v => { if (!location.hash.startsWith("#/search") || !$("#searchBox")) return; run(v); history.replaceState(null, "", "#/search/" + encodeURIComponent(v)); }, 200);
    onLeave(runLater.cancel);
    $("#searchBox").addEventListener("input", e => runLater(e.target.value));
  }

  /* =====================================================================
     TIẾN ĐỘ
     ===================================================================== */
  function progress() {
    setTitle("Tiến độ");
    const total = allLessons().length, done = Object.keys(store.done).length;
    const savedCount = Object.keys(store.saved).length;
    const srsKnown = Object.values(store.srs).filter(v => v > 0).length, srsHard = Object.values(store.srs).filter(v => v < 0).length;
    const quizzes = Object.entries(store.quiz);
    view.innerHTML = `
      <div class="page-head"><h1>Tiến độ học tập</h1><p>Dữ liệu được lưu trên trình duyệt này.</p></div>
      <div class="kpis">
        <div class="stat"><b>${done}/${total}</b><span>bài đã hoàn thành</span></div>
        <div class="stat"><b>${store.streak.count || 0}</b><span>ngày học liên tiếp</span></div>
        <div class="stat"><b>${srsKnown}</b><span>từ đã nhớ (flashcard)</span></div>
        <div class="stat"><b>${srsHard}</b><span>từ cần ôn thêm</span></div>
      </div>
      <div class="card"><h2>Theo cấp độ</h2>
        ${LEVELS().map(lv => { const p = levelProgress(lv); return `<div class="mb-5"><div class="row between"><span>${lvBadge(lv)} <b>${esc(lv.name)}</b> <span class="muted small">${esc(lv.nameJp)}</span></span><span class="small muted">${p.done}/${p.total} bài · ${p.pct}%</span></div><div class="progress mt-2"><div style="width:${p.pct}%;background:${lv.color}"></div></div></div>`; }).join("")}
      </div>
      <div class="card"><h2>Kết quả luyện tập theo bài</h2>
        ${quizzes.length ? `<table class="vtable"><tbody>${quizzes.map(([k, v]) => { const [lid, n] = k.split(":"); const r = findLesson(lid, n); if (!r) return ""; return `<tr><td>${lvBadge(r.lesson.level)} Bài ${n}</td><td class="jp"><a href="#/lesson/${lid}/${n}/luyentap">${esc(r.lesson.title.jp)}</a></td><td>Tốt nhất: <b>${v.best}/${v.total}</b></td><td class="muted">Lần cuối: ${v.last}/${v.total}</td></tr>`; }).join("")}</tbody></table>` : `<div class="empty">Chưa làm bài luyện tập nào.</div>`}
      </div>
      <div class="card"><h2>Từ đã lưu (${savedCount})</h2>
        ${savedCount ? `<p class="small muted">Ôn lại các từ này tại <a href="#/flashcards/saved">Flashcard › ★ Từ đã lưu</a>.</p>` : `<div class="empty">Chưa lưu từ nào. Vào bài học và nhấn ☆ cạnh từ để lưu.</div>`}
      </div>
      <div class="card"><h2>Tài khoản</h2>
        ${(() => { const u = AUTH.current(); return u
          ? `<p class="small">Đang đăng nhập: <b>${esc(u.name)}</b> (${u.kind === "cloud" ? "tài khoản đám mây, dữ liệu được đồng bộ lên Firestore" + (u.email ? " · " + esc(u.email) : "") : "hồ sơ trên thiết bị này"}). <a href="#/login">Đổi người dùng</a></p>`
          : `<p class="small">Bạn đang dùng ở chế độ <b>khách</b>: dữ liệu chỉ lưu trên trình duyệt này. <a href="#/login">Đăng nhập hoặc tạo hồ sơ</a> để tách riêng tiến độ cho từng người${AUTH.hasCloudConfig() ? " và đồng bộ giữa các thiết bị" : ""}.</p>`; })()}
      </div>
      <div class="card"><h2>Dữ liệu</h2>
        <div class="row"><button class="btn btn-ghost btn-sm" id="exportBtn">Xuất tiến độ (JSON)</button><label class="btn btn-ghost btn-sm" for="importFile">Nhập tiến độ</label><input type="file" id="importFile" accept="application/json" class="hidden"><button class="btn btn-ghost btn-sm" id="resetBtn" style="color:var(--accent)">Xoá toàn bộ tiến độ</button></div>
      </div>`;
    $("#exportBtn").addEventListener("click", () => { const a = document.createElement("a"); a.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(store, null, 2)); a.download = "marugoto-tien-do.json"; a.click(); });
    $("#importFile").addEventListener("change", e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { try { store = mergeStore(JSON.parse(rd.result)); save(); applyTheme(); renderStreak(); toast("Đã nhập tiến độ"); progress(); } catch { toast("File không hợp lệ"); } }; rd.readAsText(f); });
    $("#resetBtn").addEventListener("click", () => { if (confirm("Xoá toàn bộ tiến độ học? Hành động này không thể hoàn tác.")) { store = { ...defaultStore(), theme: store.theme }; save(); renderStreak(); toast("Đã xoá tiến độ"); progress(); } });
  }

  /* =====================================================================
     KHỞI TẠO & SỰ KIỆN TOÀN CỤC
     ===================================================================== */
  function closeSidebar() { $("#sidebar").classList.remove("open"); $("#overlay").classList.remove("show"); }
  $("#menuBtn").addEventListener("click", () => { $("#sidebar").classList.toggle("open"); $("#overlay").classList.toggle("show"); });
  $("#overlay").addEventListener("click", closeSidebar);

  // Theme
  const applyTheme = () => { document.documentElement.dataset.theme = store.theme || "light"; $("#themeToggle").textContent = store.theme === "dark" ? "Giao diện sáng" : "Giao diện tối"; };
  $("#themeToggle").addEventListener("click", () => { store.theme = store.theme === "dark" ? "light" : "dark"; save(); applyTheme(); });
  applyTheme();

  // TTS toggle
  const MUTED_SVG = '<svg width="16" height="16" style="stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
  const ON_SVG = '<svg width="16" height="16" style="stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  $("#ttsToggle").addEventListener("click", () => { ttsEnabled = !ttsEnabled; const b = $("#ttsToggle"); b.innerHTML = ttsEnabled ? ON_SVG : MUTED_SVG; b.setAttribute("aria-pressed", ttsEnabled ? "true" : "false"); b.classList.toggle("is-off", !ttsEnabled); toast(ttsEnabled ? "Đã bật tự động phát âm" : "Đã tắt tự động phát âm"); if (!ttsEnabled) stopSpeech(); });

  // Uỷ quyền sự kiện: phát âm, điều hướng chip
  document.addEventListener("click", e => {
    const sv = e.target.closest("[data-save]");
    if (sv) {
      const k = sv.dataset.save;
      if (store.saved[k]) { delete store.saved[k]; sv.textContent = "☆"; toast("Đã bỏ khỏi danh sách ôn tập"); }
      else { store.saved[k] = 1; sv.textContent = "★"; toast("Đã thêm vào flashcard ôn tập"); }
      save(); return;
    }
    if (!e.target.closest("a")) { const s = e.target.closest("[data-say]"); if (s) { e.preventDefault(); speak(s.dataset.say); return; } }
    const kd = e.target.closest("[data-kdetail]"); if (kd && !e.target.closest("a,button")) { kanjiDetail([...kd.dataset.kdetail], kd.dataset.k, kd.dataset.lv, kd.dataset.ls); return; }
    const all = e.target.closest("[data-say-all]"); if (all) { const texts = $$(".vtable [data-say]").map(b => b.dataset.say); speakSeq(texts, 0.9); return; }
    const g = e.target.closest("[data-go]"); if (g) { location.hash = g.dataset.go; }
  });

  // Người dùng & đồng bộ
  function renderUserBox() {
    const u = AUTH.current(), box = $("#userBox");
    if (!u) { box.innerHTML = `<a class="user-chip" href="#/login"><span class="avatar">?</span><span class="ut"><b>Khách</b><small>Nhấn để đăng nhập</small></span></a>`; return; }
    const st = AUTH.syncState();
    const sync = u.kind === "cloud" ? ({ idle: "đã đồng bộ", saving: "đang lưu…", saved: "đã đồng bộ", error: "lỗi đồng bộ", offline: "ngoại tuyến" }[st] || "") : "lưu trên thiết bị";
    const av = u.icon ? `<span class="avatar">${u.icon}</span>` : (u.customPhoto || u.photo) ? `<img class="avatar" src="${esc(u.customPhoto || u.photo)}" alt="" style="object-fit:cover">` : `<span class="avatar">${esc(u.name.slice(0, 1).toUpperCase())}</span>`;
    box.innerHTML = `<a class="user-chip" href="#/login" title="Tài khoản">${av}<span class="ut"><b>${esc(u.name)}</b><small>${sync}</small></span></a><button class="icon-btn" id="logoutBtn" title="Đăng xuất" aria-label="Đăng xuất"><svg width="16" height="16" viewBox="0 0 24 24" style="stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round" aria-hidden="true"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M14 8l4 4-4 4M18 12H9"/></svg></button>`;
    $("#logoutBtn").addEventListener("click", () => { AUTH.logout().catch(console.error); });
  }
  AUTH.onSync(renderUserBox);
  let lastUserKey = KEY();
  AUTH.onChange(async (u, info = {}) => {
    const k = KEY(), changedUser = k !== lastUserKey; lastUserKey = k;
    if (changedUser) store = loadStore();
    let pulled = false;
    if (u && u.kind === "cloud") {
      // Khôi phục phiên (info.silent) vẫn đối chiếu với đám mây để đồng bộ giữa các thiết bị, nhưng không chào lại
      try {
        const cloud = await AUTH.cloudPull();
        if (cloud && (cloud.updatedAt || 0) > (store.updatedAt || 0)) { store = mergeStore(cloud); localStorage.setItem(KEY(), JSON.stringify(store)); pulled = true; toast("Đã tải tiến độ từ đám mây"); }
        else if (store.updatedAt && !info.silent) AUTH.cloudPush(store);
      } catch (e) { console.error(e); if (!info.silent) toast("Không tải được dữ liệu đám mây"); }
    }
    if (changedUser || pulled) { applyTheme(); renderStreak(); }
    renderUserBox();
    if (!changedUser && !pulled) return;
    if (u) { if (info.fresh) { toast(`Xin chào, ${u.name}!`); if (location.hash.startsWith("#/login")) location.hash = "#/"; else navigate(); } else navigate(); }
    else { toast("Đã đăng xuất"); navigate(); }
  });
  renderUserBox();
  renderStreak();
  window.addEventListener("hashchange", navigate);
  navigate();
})();
