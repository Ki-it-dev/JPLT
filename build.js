/* Đóng gói dữ liệu bài học: js/data/<level>.js  →  js/pack/manifest.js + js/pack/<level>.<hash>.js
   - manifest.js: mục lục nhẹ (tên cấp, chủ đề, tiêu đề bài, số lượng) để dựng trang chủ/danh sách
   - <level>.<hash>.js: toàn bộ nội dung đã nén (deflate) + mã hoá base64, chỉ tải khi cần
   Chạy: node build.js   (rồi firebase deploy --only hosting) */
const fs = require("fs"), path = require("path"), vm = require("vm"), zlib = require("zlib"), crypto = require("crypto");

const ROOT = __dirname, DATA = path.join(ROOT, "js", "data"), OUT = path.join(ROOT, "js", "pack");
const LEVEL_FILES = {
  "a1": ["a1.js", "a1-2.js"], "a2-1": ["a2-1.js", "a2-1-2.js"], "a2-2": ["a2-2.js", "a2-2-2.js"],
  "a2b1": ["a2b1.js", "a2b1-2.js"], "b1-1": ["b1-1.js", "b1-1-2.js"], "b1-2": ["b1-2.js", "b1-2-2.js"]
};

// Nạp các file dữ liệu gốc trong sandbox để lấy object cấp độ
const sandbox = { window: {}, console };
sandbox.MARUGOTO = sandbox.window.MARUGOTO = {
  levels: [],
  addLevel(l) { l.topics = l.topics || []; this.levels.push(l); return l; },
  addTopics(id, t) { const lv = this.levels.find(x => x.id === id); if (!lv) throw new Error("level " + id); lv.topics.push(...t); lv.topics.sort((a, b) => a.num - b.num); }
};
vm.createContext(sandbox);
for (const [id, files] of Object.entries(LEVEL_FILES)) for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), sandbox, { filename: f });
}
const levels = sandbox.MARUGOTO.levels.sort((a, b) => a.order - b.order);

fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const manifest = { built: new Date().toISOString(), totals: { lessons: 0, vocab: 0, grammar: 0, kanji: 0 }, levels: [] };
const kanjiSet = new Set();
for (const lv of levels) {
  // 1) Gói nội dung đầy đủ
  const json = JSON.stringify(lv);
  const packed = zlib.deflateRawSync(Buffer.from(json, "utf8"), { level: 9 }).toString("base64");
  const hash = crypto.createHash("sha1").update(packed).digest("hex").slice(0, 10);
  const file = `${lv.id}.${hash}.js`;
  fs.writeFileSync(path.join(OUT, file), `MARUGOTO.unpack(${JSON.stringify(lv.id)},"${packed}");\n`);

  // 2) Mục lục nhẹ
  const meta = {
    id: lv.id, order: lv.order, code: lv.code, name: lv.name, nameJp: lv.nameJp, nameEn: lv.nameEn, color: lv.color,
    description: lv.description, pack: "js/pack/" + file,
    topics: lv.topics.map(t => ({
      num: t.num, title: t.title, culture: t.culture || null,
      lessons: t.lessons.map(ls => {
        const c = { vocab: (ls.vocab || []).length, grammar: (ls.grammar || []).length, kanji: (ls.kanji || []).length, quiz: (ls.quiz || []).length };
        manifest.totals.lessons++; manifest.totals.vocab += c.vocab; manifest.totals.grammar += c.grammar;
        for (const k of (ls.kanji || [])) kanjiSet.add(k.k);
        return { num: ls.num, title: ls.title, counts: c };
      })
    }))
  };
  manifest.levels.push(meta);
  console.log(`${lv.id}: ${(json.length / 1024).toFixed(0)} KB → ${(packed.length / 1024).toFixed(0)} KB  (${file})`);
}
manifest.totals.kanji = kanjiSet.size;

/* Phân tích cấu tạo kanji từ cây nhóm của KanjiVG:
   n = số nét, r = bộ thủ (kvg:radical), g = [[bộ phận, [chỉ số nét...]], ...] theo các nhóm con trực tiếp của chữ */
function kanjiParts(svg) {
  const body = svg.slice(svg.indexOf('<g id="kvg:StrokePaths_'));
  const tags = [...body.matchAll(/<g\b([^>]*)>|<\/g>|<path\b([^>]*)\/?>/g)];
  const stack = []; let root = null, rootLen = 0, radical = "", radicalPri = 9; const groups = []; let strokeIdx = 0;
  const attr = (a, n) => { const m = a.match(new RegExp(n + '="([^"]*)"')); return m ? m[1] : ""; };
  for (const t of tags) {
    if (t[0] === "</g>") { stack.pop(); continue; }
    if (t[0].startsWith("<path")) {
      const i = strokeIdx++;
      const top = stack.find(g => g.depth === 1);
      if (top) top.strokes.push(i);
      continue;
    }
    const a = t[1] || "";
    const g = { el: attr(a, "kvg:element"), depth: root ? stack.length - rootLen + 1 : -1, strokes: [] };
    if (!root && /id="kvg:[0-9a-f]+"/.test(a)) { root = g; g.depth = 0; rootLen = stack.length + 1; }
    const rad = attr(a, "kvg:radical");
    if (rad && g.el) { const pri = rad === "general" ? 0 : rad === "tradit" ? 1 : 2; if (pri < radicalPri) { radical = g.el; radicalPri = pri; } }
    if (root && g.depth === 1) groups.push(g);
    stack.push(g);
  }
  if (!root) return null;
  const parts = groups.filter(g => g.el && g.strokes.length).map(g => [g.el.length > 2 ? "□" : g.el, g.strokes]);
  return { n: strokeIdx, r: radical, g: parts.length > 1 ? parts : [] };
}

// 3) Gói nét chữ KanjiVG (nếu đã chạy fetch-kanjivg.js)
const KVG = path.join(ROOT, "kanjivg");
if (fs.existsSync(KVG)) {
  const strokes = {}, kinfo = {};
  for (const ch of kanjiSet) for (const c of ch) {
    if (!/[一-鿿]/.test(c)) continue;
    const code = c.codePointAt(0).toString(16).padStart(5, "0");
    const f = path.join(KVG, code + ".svg");
    if (!fs.existsSync(f)) continue;
    const svg = fs.readFileSync(f, "utf8");
    const paths = [...svg.matchAll(/<path id="kvg:[0-9a-f]+-s(\d+)"[^>]*?\bd="([^"]+)"/g)].sort((a, b) => +a[1] - +b[1]).map(m => m[2]);
    if (paths.length) strokes[c] = paths;
    const info = kanjiParts(svg);
    if (info) kinfo[c] = info;
  }
  manifest.kinfo = kinfo;
  const sj = JSON.stringify(strokes);
  const sp = zlib.deflateRawSync(Buffer.from(sj, "utf8"), { level: 9 }).toString("base64");
  const sh = crypto.createHash("sha1").update(sp).digest("hex").slice(0, 10);
  const sf = `strokes.${sh}.js`;
  fs.writeFileSync(path.join(OUT, sf), `MARUGOTO.unpackStrokes("${sp}");\n`);
  manifest.strokes = "js/pack/" + sf;
  console.log(`strokes: ${Object.keys(strokes).length} kanji, ${(sj.length / 1024).toFixed(0)} KB → ${(sp.length / 1024).toFixed(0)} KB (${sf})`);
}

fs.writeFileSync(path.join(OUT, "manifest.js"), "window.MARUGOTO_MANIFEST=" + JSON.stringify(manifest) + ";\n");
console.log(`manifest.js: ${(fs.statSync(path.join(OUT, "manifest.js")).size / 1024).toFixed(0)} KB · tổng ${manifest.totals.lessons} bài, ${manifest.totals.vocab} từ, ${manifest.totals.grammar} mẫu câu, ${manifest.totals.kanji} kanji`);
