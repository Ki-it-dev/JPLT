/* Lõi dữ liệu
   - Khi có js/pack/manifest.js (bản deploy): MARUGOTO.levels khởi tạo từ mục lục nhẹ, nội dung từng cấp
     được tải và giải nén khi cần qua MARUGOTO.load(id) / loadAll().
   - Khi nạp trực tiếp các file js/data/<level>.js (bản phát triển): addLevel/addTopics hoạt động như cũ.
   - loadScript(): bộ nạp script dùng chung (memo theo địa chỉ) cho gói dữ liệu, kana, ngữ pháp, từ điển, AI, Firebase.
   - version: tăng mỗi khi dữ liệu cấp thay đổi, để app biết khi nào phải tính lại các bảng đã cache. */
window.MARUGOTO = window.MARUGOTO || (function () {
  const PACK_TIMEOUT = 20000;
  const M = {
    levels: [],
    version: 0,
    _loaded: {}, _pending: {}, _resolvers: {}, _scripts: {},
    addLevel(level) {
      level.topics = level.topics || []; level.full = true;
      const i = this.levels.findIndex(l => l.id === level.id);
      if (i >= 0) this.levels[i] = level; else this.levels.push(level);
      this.levels.sort((a, b) => a.order - b.order);
      this._loaded[level.id] = true; this.version++;
      return level;
    },
    addTopics(levelId, topics) {
      const lv = this.levels.find(l => l.id === levelId);
      if (!lv) { console.error("Không tìm thấy level " + levelId); return; }
      lv.topics.push(...topics);
      lv.topics.sort((a, b) => a.num - b.num);
      this.version++;
    },
    isLoaded(id) { return !!this._loaded[id]; },
    /* Khởi tạo từ mục lục nhẹ */
    initManifest(man) {
      this.manifest = man;
      for (const m of man.levels) if (!this.levels.some(l => l.id === m.id)) this.levels.push({ ...m, full: false });
      this.levels.sort((a, b) => a.order - b.order);
      this.version++;
    },
    /* Nạp một script đúng một lần. check(): đã có sẵn (vd. window.KANA) thì không nạp. Lỗi thì xoá memo để thử lại được. */
    loadScript(src, check) {
      if (check && check()) return Promise.resolve(true);
      if (this._scripts[src]) return this._scripts[src];
      this._scripts[src] = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src; s.async = true;
        s.onload = () => resolve(true);
        s.onerror = () => { delete this._scripts[src]; s.remove(); reject(new Error("Không tải được " + src)); };
        document.head.appendChild(s);
      });
      return this._scripts[src];
    },
    /* Gói nén (deflate+base64) tự gọi lại MARUGOTO.unpack*/
    _loadPack(key, src, errMsg) {
      if (this._pending[key]) return this._pending[key];
      this._pending[key] = new Promise((resolve, reject) => {
        const timer = setTimeout(() => fail(new Error("Gói dữ liệu không phản hồi (" + key + ")")), PACK_TIMEOUT);
        const done = () => { clearTimeout(timer); delete this._pending[key]; delete this._resolvers[key]; };
        const fail = e => { done(); reject(e); };
        this._resolvers[key] = { resolve: v => { done(); resolve(v); }, reject: fail };
        this.loadScript(src).catch(async e => {
          // Có thể manifest trong bộ đệm đã cũ sau một lần deploy: kiểm tra và tải lại trang một lần
          if (await this._manifestStale()) { location.reload(); return; }
          fail(new Error(errMsg || e.message));
        });
      });
      return this._pending[key];
    },
    async _manifestStale() {
      if (!/^https?:$/.test(location.protocol) || sessionStorage.getItem("marugoto-reloaded")) return false;
      try {
        const txt = await (await fetch("js/pack/manifest.js", { cache: "no-store" })).text();
        const m = txt.match(/"built":"([^"]+)"/);
        if (m && this.manifest && m[1] !== this.manifest.built) { sessionStorage.setItem("marugoto-reloaded", "1"); return true; }
      } catch { /* bỏ qua */ }
      return false;
    },
    /* Tải gói của một hoặc nhiều cấp (hoặc "all") */
    load(ids) {
      if (ids === "all" || ids === undefined) ids = this.levels.map(l => l.id);
      if (!Array.isArray(ids)) ids = [ids];
      return Promise.all(ids.map(id => this._loadOne(id))).then(() => true);
    },
    loadAll() { return this.load("all"); },
    _loadOne(id) {
      if (this._loaded[id]) return Promise.resolve(true);
      const meta = (this.manifest && this.manifest.levels.find(l => l.id === id)) || null;
      if (!meta) return Promise.reject(new Error("Không có dữ liệu cho cấp " + id));
      return this._loadPack(id, meta.pack, "Không tải được dữ liệu cấp " + id);
    },
    /* Dữ liệu nét chữ kanji (KanjiVG) — tải khi mở trang luyện viết / chi tiết kanji */
    strokes: null,
    loadStrokes() {
      if (this.strokes) return Promise.resolve(true);
      const src = this.manifest && this.manifest.strokes;
      if (!src) return Promise.reject(new Error("Chưa có dữ liệu nét chữ (chạy node fetch-kanjivg.js && node build.js)"));
      return this._loadPack("strokes", src, "Không tải được dữ liệu nét chữ");
    },
    /* Gói kanji bổ sung: Hán Việt, nghĩa bộ phận, gợi nhớ, cấu tạo (số nét, bộ thủ, nhóm nét) */
    kanji: null,
    loadKanji() {
      if (this.kanji) return Promise.resolve(true);
      const src = this.manifest && this.manifest.kanji;
      if (!src) { this.kanji = { hv: {}, parts: {}, mn: {}, kinfo: {} }; return Promise.resolve(true); }
      return this._loadPack("kanji", src, "Không tải được dữ liệu kanji");
    },
    async _inflate(b64) {
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      if (typeof DecompressionStream !== "function") throw new Error("Trình duyệt không hỗ trợ giải nén dữ liệu (cần Chrome 103+, Edge 103+, Safari 16.4+, Firefox 113+).");
      return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    },
    _settle(key, fn) {
      const r = this._resolvers[key];
      return fn().then(v => { if (r) r.resolve(v); }, e => { if (r) r.reject(e); else console.error(e); });
    },
    /* Được gọi bởi các file gói: giải nén rồi đăng ký */
    unpack(id, b64) { return this._settle(id, async () => { this.addLevel(JSON.parse(await this._inflate(b64))); return true; }); },
    unpackStrokes(b64) { return this._settle("strokes", async () => { this.strokes = JSON.parse(await this._inflate(b64)); return true; }); },
    unpackKanji(b64) { return this._settle("kanji", async () => { this.kanji = JSON.parse(await this._inflate(b64)); return true; }); }
  };
  return M;
})();
if (window.MARUGOTO_MANIFEST) window.MARUGOTO.initManifest(window.MARUGOTO_MANIFEST);
