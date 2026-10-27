/* Đóng gói dữ liệu bài học: js/data/<level>.js  →  js/pack/manifest.js + js/pack/<level>.<hash>.js
   - manifest.js: mục lục nhẹ (tên cấp, chủ đề, tiêu đề bài, số lượng) để dựng trang chủ/danh sách
   - <level>.<hash>.js: toàn bộ nội dung đã nén (deflate) + mã hoá base64, chỉ tải khi cần
   - strokes.<hash>.js: nét chữ KanjiVG (cần chạy node fetch-kanjivg.js trước)
   Chạy: node build.js          đóng gói (có kiểm tra dữ liệu trước)
         node build.js --check  chỉ kiểm tra dữ liệu, không ghi gì */
const fs = require("fs"), path = require("path"), vm = require("vm"), zlib = require("zlib"), crypto = require("crypto");

const CHECK_ONLY = process.argv.includes("--check");
const ROOT = __dirname, DATA = path.join(ROOT, "js", "data"), OUT = path.join(ROOT, "js", "pack"), TMP = path.join(ROOT, "js", "pack.tmp");
const LEVEL_FILES = {
  "a1": ["a1.js", "a1-2.js"], "a2-1": ["a2-1.js", "a2-1-2.js"], "a2-2": ["a2-2.js", "a2-2-2.js"],
  "a2b1": ["a2b1.js", "a2b1-2.js"], "b1-1": ["b1-1.js", "b1-1-2.js"], "b1-2": ["b1-2.js", "b1-2-2.js"],
  "riki": ["riki.js"]
};
const EXTRA_FILES = ["kanji-info.js", "kanji-mn.js", "dict-extra.js"];
const RE_KANJI = /[一-鿿]/;

// Nạp các file dữ liệu gốc trong sandbox để lấy object cấp độ
const sandbox = { window: {}, console };
sandbox.MARUGOTO = sandbox.window.MARUGOTO = {
  levels: [],
  addLevel(l) { l.topics = l.topics || []; this.levels.push(l); return l; },
  addTopics(id, t) { const lv = this.levels.find(x => x.id === id); if (!lv) throw new Error("level " + id); lv.topics.push(...t); lv.topics.sort((a, b) => a.num - b.num); }
};
vm.createContext(sandbox);
const runFile = f => vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), sandbox, { filename: f });
for (const files of Object.values(LEVEL_FILES)) for (const f of files) runFile(f);
for (const f of EXTRA_FILES) runFile(f);
const levels = sandbox.MARUGOTO.levels.sort((a, b) => a.order - b.order);
const KANJI_INFO = sandbox.window.KANJI_INFO || { hv: {}, parts: {} };
const KANJI_MN = sandbox.window.KANJI_MN || {};
const DICT_EXTRA = sandbox.window.DICT_EXTRA || [];
const KVG = path.join(ROOT, "kanjivg");

/* ---------- Kiểm tra dữ liệu (theo js/data/SCHEMA.md) ---------- */
function validate() {
  const errors = [], warns = [];
  const err = m => errors.push(m), warn = m => warns.push(m);
  const kanjiChars = new Set();
  for (const lv of levels) {
    for (const k of ["id", "order", "code", "name", "nameJp", "nameEn", "color", "description"]) if (lv[k] === undefined) err(`${lv.id}: thiếu trường cấp "${k}"`);
    if (lv.topics.length !== 9) warn(`${lv.id}: có ${lv.topics.length} chủ đề (giáo trình: 9)`);
    const seenLesson = new Set();
    for (const t of lv.topics) {
      if (!t.title || !t.title.jp || !t.title.vi) err(`${lv.id} chủ đề ${t.num}: thiếu title.jp/vi`);
      for (const ls of (t.lessons || [])) {
        const tag = `${lv.id} bài ${ls.num}`;
        if (seenLesson.has(ls.num)) err(`${tag}: số bài trùng`); seenLesson.add(ls.num);
        for (const k of ["cando", "vocab", "grammar", "dialogue", "reading", "kanji", "quiz"]) if (ls[k] === undefined) err(`${tag}: thiếu trường "${k}"`);
        if (!ls.title || !ls.title.jp) err(`${tag}: thiếu title.jp`);
        for (const v of (ls.vocab || [])) { if (!v.jp || !v.vi) err(`${tag}: từ vựng thiếu jp/vi (${JSON.stringify(v).slice(0, 60)})`); }
        for (const g of (ls.grammar || [])) { if (!g.pattern || !g.meaning) err(`${tag}: mẫu câu thiếu pattern/meaning`); if (!g.examples || !g.examples.length) warn(`${tag}: mẫu "${g.pattern}" không có ví dụ`); }
        (ls.quiz || []).forEach((q, i) => {
          if (!Array.isArray(q.options) || q.options.length < 2) err(`${tag} câu ${i + 1}: cần ≥2 lựa chọn`);
          else if (!(q.answer >= 0 && q.answer < q.options.length)) err(`${tag} câu ${i + 1}: answer=${q.answer} ngoài phạm vi`);
          else if (new Set(q.options).size !== q.options.length) warn(`${tag} câu ${i + 1}: lựa chọn trùng nhau`);
        });
        for (const k of (ls.kanji || [])) { if (!k.k || !k.vi) err(`${tag}: kanji thiếu k/vi`); for (const c of String(k.k || "")) if (RE_KANJI.test(c)) kanjiChars.add(c); }
      }
    }
  }
  // Hán Việt, gợi nhớ, nét chữ cho mọi kanji trong giáo trình
  const noHv = [...kanjiChars].filter(c => KANJI_INFO.hv[c] === undefined), noMn = [...kanjiChars].filter(c => !KANJI_MN[c]);
  if (noHv.length) err(`kanji-info.js thiếu âm Hán Việt: ${noHv.join("")}`);
  if (noMn.length) err(`kanji-mn.js thiếu gợi nhớ: ${noMn.join("")}`);
  if (fs.existsSync(KVG)) {
    const noSvg = [...kanjiChars].filter(c => !fs.existsSync(path.join(KVG, c.codePointAt(0).toString(16).padStart(5, "0") + ".svg")));
    if (noSvg.length) warn(`kanjivg/ thiếu nét chữ (chạy node fetch-kanjivg.js): ${noSvg.join("")}`);
  } else warn("Chưa có thư mục kanjivg/: sẽ KHÔNG đóng gói nét chữ và cấu tạo kanji (chạy node fetch-kanjivg.js)");
  // Khoá trùng trong object literal (khoá sau ghi đè khoá trước mà JS không báo)
  // (mỗi object literal xét riêng: kanji-info.js có hv và parts, một chữ được phép có ở cả hai)
  const dupKeys = src => { const seen = new Map(); for (const m of src.matchAll(/"((?:[^"\\]|\\.)+)"\s*:/g)) seen.set(m[1], (seen.get(m[1]) || 0) + 1); return [...seen].filter(([, n]) => n > 1).map(([k]) => k); };
  const kiSrc = fs.readFileSync(path.join(DATA, "kanji-info.js"), "utf8"), cut = kiSrc.indexOf("parts:");
  for (const [name, src] of [["kanji-info.js (hv)", kiSrc.slice(0, cut)], ["kanji-info.js (parts)", kiSrc.slice(cut)], ["kanji-mn.js", fs.readFileSync(path.join(DATA, "kanji-mn.js"), "utf8")]]) {
    const dup = dupKeys(src); if (dup.length) err(`${name}: khoá trùng ${dup.join(" ")}`);
  }
  // Từ điển bổ sung: cùng kana và cùng kanji hoặc cùng nghĩa đầu ở hai chỗ (đồng âm khác nghĩa thì được)
  const firstSense = x => String(x).split(/\s*[;,]\s*/)[0].trim().toLowerCase();
  const seenKana = new Map();
  for (const [cat, items] of DICT_EXTRA) for (const [kana, kanji, vi] of items) {
    if (!kana || !vi) err(`dict-extra "${cat}": mục thiếu kana/nghĩa`);
    const prev = seenKana.get(kana) || [];
    const same = prev.find(p => (kanji && p.kanji === kanji) || firstSense(p.vi) === firstSense(vi));
    if (same) warn(`dict-extra: "${kana}" (${vi}) trùng với mục ở "${same.cat}"`);
    prev.push({ cat, kanji, vi }); seenKana.set(kana, prev);
  }
  return { errors, warns, kanjiChars };
}

const v = validate();
for (const w of v.warns) console.warn("CẢNH BÁO: " + w);
for (const e of v.errors) console.error("LỖI: " + e);
console.log(`Kiểm tra dữ liệu: ${levels.length} cấp, ${v.kanjiChars.size} kanji, ${v.errors.length} lỗi, ${v.warns.length} cảnh báo`);
if (v.errors.length) { console.error("Dừng: sửa lỗi dữ liệu rồi chạy lại."); process.exit(1); }
if (CHECK_ONLY) process.exit(0);

/* ---------- Đóng gói (ghi vào thư mục tạm, xong mới thay js/pack) ---------- */
fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
const pack = (obj) => {
  const json = JSON.stringify(obj);
  const packed = zlib.deflateRawSync(Buffer.from(json, "utf8"), { level: 9 }).toString("base64");
  return { json, packed, hash: crypto.createHash("sha1").update(packed).digest("hex").slice(0, 10) };
};

const manifest = { built: new Date().toISOString(), totals: { lessons: 0, vocab: 0, grammar: 0, kanji: 0 }, levels: [] };
const kanjiSet = new Set();
for (const lv of levels) {
  // 1) Gói nội dung đầy đủ
  const { json, packed, hash } = pack(lv);
  const file = `${lv.id}.${hash}.js`;
  fs.writeFileSync(path.join(TMP, file), `MARUGOTO.unpack(${JSON.stringify(lv.id)},"${packed}");\n`);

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

// 3) Gói kanji bổ sung (Hán Việt, nghĩa bộ phận, gợi nhớ, cấu tạo) + nét chữ KanjiVG (nếu đã chạy fetch-kanjivg.js)
const kanjiExtra = { hv: KANJI_INFO.hv, parts: KANJI_INFO.parts, mn: KANJI_MN, kinfo: {} };
if (fs.existsSync(KVG)) {
  const strokes = {}, kinfo = {};
  for (const c of v.kanjiChars) {
    const f = path.join(KVG, c.codePointAt(0).toString(16).padStart(5, "0") + ".svg");
    if (!fs.existsSync(f)) continue;
    const svg = fs.readFileSync(f, "utf8");
    const paths = [...svg.matchAll(/<path id="kvg:[0-9a-f]+-s(\d+)"[^>]*?\bd="([^"]+)"/g)].sort((a, b) => +a[1] - +b[1]).map(m => m[2]);
    if (paths.length) strokes[c] = paths;
    const info = kanjiParts(svg);
    if (info) kinfo[c] = info;
  }
  manifest.kinfoCount = Object.keys(kinfo).length;
  kanjiExtra.kinfo = kinfo;
  const { json: sj, packed: sp, hash: sh } = pack(strokes);
  const sf = `strokes.${sh}.js`;
  fs.writeFileSync(path.join(TMP, sf), `MARUGOTO.unpackStrokes("${sp}");\n`);
  manifest.strokes = "js/pack/" + sf;
  console.log(`strokes: ${Object.keys(strokes).length} kanji, ${(sj.length / 1024).toFixed(0)} KB → ${(sp.length / 1024).toFixed(0)} KB (${sf})`);
} else {
  console.warn("CẢNH BÁO: không có kanjivg/ → gói này KHÔNG có nét chữ (trang Luyện viết và cấu tạo kanji sẽ không chạy).");
}

{
  const { json: kj, packed: kp, hash: kh } = pack(kanjiExtra);
  const kf = `kanji.${kh}.js`;
  fs.writeFileSync(path.join(TMP, kf), `MARUGOTO.unpackKanji("${kp}");\n`);
  manifest.kanji = "js/pack/" + kf;
  console.log(`kanji: ${Object.keys(kanjiExtra.hv).length} chữ, ${(kj.length / 1024).toFixed(0)} KB → ${(kp.length / 1024).toFixed(0)} KB (${kf})`);
}
fs.writeFileSync(path.join(TMP, "manifest.js"), "window.MARUGOTO_MANIFEST=" + JSON.stringify(manifest) + ";\n");
// Thay thư mục js/pack bằng kết quả mới chỉ khi mọi thứ đã ghi xong
fs.rmSync(OUT, { recursive: true, force: true }); fs.renameSync(TMP, OUT);
console.log(`manifest.js: ${(fs.statSync(path.join(OUT, "manifest.js")).size / 1024).toFixed(0)} KB · tổng ${manifest.totals.lessons} bài, ${manifest.totals.vocab} từ, ${manifest.totals.grammar} mẫu câu, ${manifest.totals.kanji} kanji`);
