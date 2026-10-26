/* Hỏi AI khi tra cứu: Gemini qua Firebase AI Logic (Gemini Developer API, gói Spark miễn phí).
   - Gọi thẳng từ trình duyệt bằng SDK modular trên CDN, không cần Cloud Functions.
   - Khoá API do Firebase quản lý; App Check (reCAPTCHA Enterprise, score-based) chặn người lạ gọi chùa.
   - Mở trực tiếp bằng file:// thì reCAPTCHA không chạy (origin null) → Hỏi AI chỉ dùng được trên hosting hoặc localhost.
   - Kết quả được lưu lại (localStorage + Firestore aiDict) để mỗi từ chỉ hỏi một lần. */
(() => {
  "use strict";
  const SDK_VERSION = "13.1.0";
  const MODEL = "gemini-3.5-flash";               // không cần gói Blaze; 3.7/3.8 suy nghĩ lâu, hay quá hạn
  const MODEL_FALLBACK = "gemini-3.5-flash-lite";  // dùng khi model chính quá 25 giây
  const TIMEOUT_MS = 25000;
  // Site key reCAPTCHA Enterprise không nằm trong mã nguồn: đọc từ Firestore config/appcheck (chỉ người đã đăng nhập đọc được)
  async function siteKey() {
    await AUTH.ensureFirebase();
    const db = AUTH.db(), u = AUTH.cloudUser();
    if (!db || !u) throw new Error("Hỏi AI cần đăng nhập bằng tài khoản đám mây (email hoặc Google).");
    const d = await db.collection("config").doc("appcheck").get();
    const k = d.exists && d.data().appCheckSiteKey;
    if (!k) throw new Error("Thiếu cấu hình App Check (config/appcheck).");
    return k;
  }
  const DAILY_LIMIT = 60;                           // số lượt hỏi AI mỗi ngày trên một trình duyệt
  const CACHE_KEY = "marugoto-ai-cache-v1", CACHE_MAX = 400;

  const SYSTEM = `Bạn là từ điển Nhật–Việt dành cho người Việt học tiếng Nhật theo giáo trình Marugoto.
Người dùng gửi một từ hoặc cụm từ: có thể là tiếng Việt, tiếng Nhật (kanji/kana) hoặc romaji.
Chỉ trả về JSON thuần, không markdown, đúng dạng:
{"found": true, "entries": [{"jp": "cách viết thông thường (có kanji nếu thường dùng)", "kana": "cách đọc bằng hiragana/katakana", "romaji": "romaji Hepburn", "vi": "nghĩa tiếng Việt ngắn gọn", "type": "loại từ (danh từ / động từ nhóm 1, 2, 3 / tính từ い / tính từ な / trạng từ / cụm từ…)", "hanviet": "âm Hán Việt từng kanji cách nhau bằng dấu cách, hoặc chuỗi rỗng", "level": "JLPT ước lượng N5–N1", "examples": [{"jp": "câu ví dụ tiếng Nhật ngắn, trình độ sơ–trung cấp", "vi": "dịch tiếng Việt"}], "note": "ghi chú cách dùng, phân biệt từ gần nghĩa; rỗng nếu không có"}]}
Tối đa 4 mục, ưu tiên từ thông dụng nhất; mỗi mục 2 ví dụ. Nếu đầu vào không phải từ ngữ có nghĩa, trả {"found": false, "entries": []}.`;

  const norm = q => String(q || "").normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
  async function keyOf(q) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(norm(q)));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
  }
  const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch { return {}; } };
  function writeCache(c) {
    const keys = Object.keys(c);
    if (keys.length > CACHE_MAX) keys.sort((a, b) => c[a].t - c[b].t).slice(0, keys.length - CACHE_MAX).forEach(k => delete c[k]);
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch { /* đầy bộ nhớ */ }
  }
  const quotaKey = () => "marugoto-ai-quota-" + new Date().toISOString().slice(0, 10);
  const quotaUsed = () => +(localStorage.getItem(quotaKey()) || 0);
  const quotaLeft = () => Math.max(0, DAILY_LIMIT - quotaUsed());

  let modelPromise = null, appCheck = null;
  function model() {
    if (modelPromise) return modelPromise;
    modelPromise = (async () => {
      const cfg = await AUTH.config();
      if (!cfg) throw new Error("Tính năng Hỏi AI cần cấu hình Firebase (trang chưa chạy trên Firebase Hosting hoặc thiếu js/config.js).");
      const base = `https://www.gstatic.com/firebasejs/${SDK_VERSION}/`;
      const key = await siteKey();
      const [appMod, aiMod, acMod] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-ai.js"), import(base + "firebase-app-check.js")]);
      const app = appMod.getApps().find(a => a.name === "ai") || appMod.initializeApp(cfg, "ai");
      if (acMod) {
        if (window.APPCHECK_DEBUG) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true; // gỡ lỗi: đặt window.APPCHECK_DEBUG = true trước, token in ra console, đăng ký trong Console › App Check
        appCheck = acMod.initializeAppCheck(app, { provider: new acMod.ReCaptchaEnterpriseProvider(key), isTokenAutoRefreshEnabled: true });
      }
      const ai = aiMod.getAI(app, { backend: new aiMod.GoogleAIBackend(), useLimitedUseAppCheckTokens: true }); // token dùng một lần: khớp chế độ Replay protection đã Enforce
      const mk = name => aiMod.getGenerativeModel(ai, { model: name, systemInstruction: SYSTEM, generationConfig: { responseMimeType: "application/json", temperature: 0.2, maxOutputTokens: 1500 } });
      return { main: mk(MODEL), lite: mk(MODEL_FALLBACK) };
    })();
    modelPromise.catch(() => { modelPromise = null; });
    return modelPromise;
  }

  function parse(text) {
    const t = String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
    const j = JSON.parse(t);
    if (!j || typeof j !== "object" || !Array.isArray(j.entries)) throw new Error("bad shape");
    j.entries = j.entries.slice(0, 4).map(e => ({
      jp: String(e.jp || ""), kana: String(e.kana || ""), romaji: String(e.romaji || ""), vi: String(e.vi || ""), type: String(e.type || ""),
      hanviet: String(e.hanviet || ""), level: String(e.level || ""), note: String(e.note || ""),
      examples: (Array.isArray(e.examples) ? e.examples : []).slice(0, 3).map(x => ({ jp: String(x.jp || ""), vi: String(x.vi || "") }))
    })).filter(e => e.jp || e.kana);
    j.found = !!j.found && j.entries.length > 0;
    return { found: j.found, entries: j.entries };
  }

  async function cloudGet(id) {
    const db = AUTH.db(); if (!db) return null;
    try { const d = await db.collection("aiDict").doc(id).get(); return d.exists ? parse(d.data().json) : null; } catch { return null; } // parse(): kho dùng chung, không tin dữ liệu lạ
  }
  async function cloudPut(id, q, data) {
    const db = AUTH.db(), u = AUTH.cloudUser(); if (!db || !u) return;
    try { await db.collection("aiDict").doc(id).set({ q: norm(q), json: JSON.stringify(data), model: MODEL, t: Date.now(), by: u.uid }); } catch { /* đã có hoặc không có quyền */ }
  }

  /* Tra trong kho (không tốn lượt). Trả về dữ liệu hoặc null. */
  async function cached(q) {
    const id = await keyOf(q);
    const c = readCache();
    if (c[id]) return c[id].data;
    const cloud = await cloudGet(id);
    if (cloud) { c[id] = { t: Date.now(), data: cloud }; writeCache(c); return cloud; }
    return null;
  }

  /* Hỏi AI thật sự (tốn 1 lượt). */
  async function lookup(q) {
    const hit = await cached(q);
    if (hit) return { ...hit, fromCache: true };
    if (quotaLeft() <= 0) throw new Error(`Bạn đã dùng hết ${DAILY_LIMIT} lượt hỏi AI hôm nay. Mai hỏi tiếp nhé.`);
    const m = await model();
    const withTimeout = p => { let t; return Promise.race([p, new Promise((_, rej) => { t = setTimeout(() => rej(new Error("timeout")), TIMEOUT_MS); })]).finally(() => clearTimeout(t)); };
    const prompt = `Tra từ: ${String(q).trim()}`;
    let res;
    try {
      try { res = await withTimeout(m.main.generateContent(prompt)); }
      catch (e1) { if (!/timeout|429|503|quota|RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded/i.test(String(e1 && e1.message))) throw e1; res = await withTimeout(m.lite.generateContent(prompt)); }
    }
    catch (e) {
      const msg = String(e && e.message || e);
      if (/429|quota|RESOURCE_EXHAUSTED/i.test(msg)) throw new Error("Gemini đã hết hạn mức miễn phí trong hôm nay hoặc đang quá tải. Vui lòng thử lại sau (hạn mức làm mới hằng ngày).");
      if (/403|PERMISSION_DENIED|not enabled|api-not-enabled|requires the Firebase AI API|API has not been used/i.test(msg)) throw new Error("Firebase AI Logic chưa được bật cho dự án này (Firebase Console › AI Logic › Get started).");
      if (/app check|appcheck|401/i.test(msg)) throw new Error("App Check từ chối yêu cầu. Kiểm tra khoá reCAPTCHA hoặc đăng ký token gỡ lỗi.");
      if (/timeout/i.test(msg)) throw new Error("AI phản hồi quá chậm, vui lòng thử lại.");
      throw new Error("Không gọi được AI: " + msg.slice(0, 160));
    }
    let data; try { data = parse(res.response.text()); } catch { throw new Error("AI trả lời sai định dạng, vui lòng thử lại."); }
    localStorage.setItem(quotaKey(), String(quotaUsed() + 1));
    const id = await keyOf(q);
    const c = readCache(); c[id] = { t: Date.now(), data }; writeCache(c);
    cloudPut(id, q, data);
    return { ...data, fromCache: false };
  }

  window.AI = { lookup, cached, quotaLeft, DAILY_LIMIT, MODEL, SYSTEM, enabled: () => true, appCheck: () => appCheck };
})();
