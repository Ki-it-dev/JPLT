/* Tải dữ liệu nét chữ KanjiVG (CC BY-SA 3.0, https://kanjivg.tagaini.net) cho mọi kanji trong giáo trình
   vào thư mục kanjivg/ (cache, không deploy). Chạy: node fetch-kanjivg.js */
const fs = require("fs"), path = require("path"), vm = require("vm"), https = require("https");
const ROOT = __dirname, DATA = path.join(ROOT, "js", "data"), CACHE = path.join(ROOT, "kanjivg");
fs.mkdirSync(CACHE, { recursive: true });
const sandbox = { window: {}, console };
sandbox.MARUGOTO = sandbox.window.MARUGOTO = { levels: [], addLevel(l) { l.topics = l.topics || []; this.levels.push(l); return l; }, addTopics(id, t) { this.levels.find(x => x.id === id).topics.push(...t); } };
vm.createContext(sandbox);
for (const f of ["a1.js","a1-2.js","a2-1.js","a2-1-2.js","a2-2.js","a2-2-2.js","a2b1.js","a2b1-2.js","b1-1.js","b1-1-2.js","b1-2.js","b1-2-2.js"]) vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), sandbox, { filename: f });
const chars = new Set();
for (const lv of sandbox.MARUGOTO.levels) for (const t of lv.topics) for (const ls of t.lessons) for (const k of (ls.kanji || [])) for (const ch of k.k) if (/[一-鿿]/.test(ch)) chars.add(ch);
const list = [...chars];
console.log("Kanji cần tải:", list.length);
const get = url => new Promise((res, rej) => https.get(url, { headers: { "User-Agent": "marugoto-site" } }, r => {
  if (r.statusCode === 302 || r.statusCode === 301) return get(r.headers.location).then(res, rej);
  if (r.statusCode !== 200) { r.resume(); return rej(new Error("HTTP " + r.statusCode)); }
  let d = ""; r.setEncoding("utf8"); r.on("data", c => d += c); r.on("end", () => res(d));
}).on("error", rej));
(async () => {
  let ok = 0, skip = 0, fail = [];
  for (const ch of list) {
    const code = ch.codePointAt(0).toString(16).padStart(5, "0");
    const file = path.join(CACHE, code + ".svg");
    if (fs.existsSync(file)) { skip++; continue; }
    try { fs.writeFileSync(file, await get(`https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${code}.svg`)); ok++; }
    catch (e) { fail.push(ch + "(" + code + "): " + e.message); }
    if ((ok + skip + fail.length) % 50 === 0) console.log("…", ok + skip + fail.length, "/", list.length);
  }
  console.log(`Tải mới: ${ok}, đã có: ${skip}, lỗi: ${fail.length}`); if (fail.length) console.log(fail.join("\n"));
})();
