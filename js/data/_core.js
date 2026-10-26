/* Lõi dữ liệu
   - Khi có js/pack/manifest.js (bản deploy): MARUGOTO.levels khởi tạo từ mục lục nhẹ, nội dung từng cấp
     được tải và giải nén khi cần qua MARUGOTO.load(id) / loadAll().
   - Khi nạp trực tiếp các file js/data/<level>.js (bản phát triển): addLevel/addTopics hoạt động như cũ. */
window.MARUGOTO = window.MARUGOTO || (function () {
  const M = {
    levels: [],
    _loaded: {}, _pending: {},
    addLevel(level) {
      level.topics = level.topics || []; level.full = true;
      const i = this.levels.findIndex(l => l.id === level.id);
      if (i >= 0) this.levels[i] = level; else this.levels.push(level);
      this.levels.sort((a, b) => a.order - b.order);
      this._loaded[level.id] = true;
      return level;
    },
    addTopics(levelId, topics) {
      const lv = this.levels.find(l => l.id === levelId);
      if (!lv) { console.error("Không tìm thấy level " + levelId); return; }
      lv.topics.push(...topics);
      lv.topics.sort((a, b) => a.num - b.num);
    },
    isLoaded(id) { return !!this._loaded[id]; },
    /* Khởi tạo từ mục lục nhẹ */
    initManifest(man) {
      this.manifest = man;
      for (const m of man.levels) if (!this.levels.some(l => l.id === m.id)) this.levels.push({ ...m, full: false });
      this.levels.sort((a, b) => a.order - b.order);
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
      if (this._pending[id]) return this._pending[id];
      const meta = (this.manifest && this.manifest.levels.find(l => l.id === id)) || null;
      if (!meta) return Promise.reject(new Error("Không có dữ liệu cho cấp " + id));
      this._pending[id] = new Promise((resolve, reject) => {
        this._resolvers = this._resolvers || {};
        this._resolvers[id] = { resolve, reject };
        const s = document.createElement("script");
        s.src = meta.pack; s.async = true;
        s.onerror = () => { delete this._pending[id]; reject(new Error("Không tải được dữ liệu cấp " + id)); };
        document.head.appendChild(s);
      });
      return this._pending[id];
    },
    /* Dữ liệu nét chữ kanji (KanjiVG) — tải khi mở trang luyện viết */
    strokes: null,
    loadStrokes() {
      if (this.strokes) return Promise.resolve(true);
      if (this._strokesPending) return this._strokesPending;
      const src = this.manifest && this.manifest.strokes;
      if (!src) return Promise.reject(new Error("Chưa có dữ liệu nét chữ (chạy node fetch-kanjivg.js && node build.js)"));
      this._strokesPending = new Promise((resolve, reject) => {
        this._strokesResolver = { resolve, reject };
        const s = document.createElement("script"); s.src = src; s.async = true;
        s.onerror = () => { this._strokesPending = null; reject(new Error("Không tải được dữ liệu nét chữ")); };
        document.head.appendChild(s);
      });
      return this._strokesPending;
    },
    async unpackStrokes(b64) {
      try { this.strokes = JSON.parse(await this._inflate(b64)); this._strokesPending = null; if (this._strokesResolver) this._strokesResolver.resolve(true); }
      catch (e) { this._strokesPending = null; if (this._strokesResolver) this._strokesResolver.reject(e); }
    },
    async _inflate(b64) {
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      if (typeof DecompressionStream !== "function") throw new Error("Trình duyệt không hỗ trợ giải nén dữ liệu (cần Chrome 103+, Edge 103+, Safari 16.4+, Firefox 113+).");
      return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    },
    /* Được gọi bởi file gói: giải nén và đăng ký cấp độ */
    async unpack(id, b64) {
      try {
        const level = JSON.parse(await this._inflate(b64));
        this.addLevel(level);
        delete this._pending[id];
        if (this._resolvers && this._resolvers[id]) this._resolvers[id].resolve(true);
      } catch (e) {
        delete this._pending[id];
        if (this._resolvers && this._resolvers[id]) this._resolvers[id].reject(e);
      }
    }
  };
  return M;
})();
if (window.MARUGOTO_MANIFEST) window.MARUGOTO.initManifest(window.MARUGOTO_MANIFEST);
