# まるごと — Học tiếng Nhật theo giáo trình Marugoto

Trang web tĩnh (không cần cài đặt gì) để tự học tiếng Nhật theo cấu trúc giáo trình
「まるごと 日本のことばと文化」 của Japan Foundation, từ Nhập môn A1 đến Trung cấp B1.

## Cách dùng

Bản chính thức chạy tại https://jplnt-58acc.web.app (Firebase Hosting). Cũng có thể mở file
`index.html` trực tiếp bằng trình duyệt (Chrome/Edge 103+, Safari 16.4+, Firefox 113+) để học
ngoại tuyến; khi đó tính năng Hỏi AI không dùng được (reCAPTCHA không chạy trên file://).

Phát âm dùng Web Speech API của trình duyệt. Để nghe giọng Nhật tự nhiên hơn trên Windows,
vào Settings › Time & Language › Speech và thêm giọng tiếng Nhật; trên Chrome có sẵn giọng Google.

## Nội dung

| Cấp | Sách Marugoto | Chủ đề | Bài |
|-----|---------------|--------|-----|
| A1 | 入門 Starter | 9 | 18 |
| A2 | 初級1 Elementary 1 | 9 | 18 |
| A2 | 初級2 Elementary 2 | 9 | 18 |
| A2/B1 | 初中級 Pre-Intermediate | 9 | 9 (1 bài/chủ đề) |
| B1 | 中級1 Intermediate 1 | 9 | 9 (mỗi bài 5 phần) |
| B1 | 中級2 Intermediate 2 | 9 | 9 (mỗi bài 5 phần) |

Mỗi bài gồm: mục tiêu Can-do, từ vựng (có phát âm, lưu flashcard), ngữ pháp (giải thích
tiếng Việt + ví dụ), hội thoại mẫu, bài đọc (có bản dịch), kanji của bài và bài luyện tập.
Ngoài ra có bảng chữ cái, tra cứu kanji, **luyện viết kanji** (xem hoạt hình thứ tự nét, tập viết
bằng chuột/cảm ứng/bút với chấm điểm từng nét), flashcard, kiểm tra tổng hợp, tra cứu từ/ngữ pháp
và theo dõi tiến độ (lưu trong localStorage, có thể xuất/nhập file JSON).

Tiêu đề bài, mẫu câu cơ bản, danh sách kanji và tên bài đọc bám theo mục lục chính thức
của từng cuốn. Hội thoại, bài đọc, giải thích và câu hỏi là nội dung biên soạn lại theo
các mẫu câu đó, không phải nguyên văn sách.

## Đăng nhập và lưu dữ liệu người dùng

Vào menu **Tài khoản** (`#/login`). Có hai cách:

**1. Hồ sơ trên thiết bị** (không cần cài đặt gì): tạo tên và mã PIN tuỳ chọn. Mỗi hồ sơ có
tiến độ, từ đã lưu và kết quả luyện tập riêng, lưu trong localStorage của trình duyệt đó.
Dùng nút xuất/nhập JSON ở trang Tiến độ để sao lưu hoặc chuyển máy.

**2. Tài khoản đám mây (Firebase)**: đăng nhập bằng email/mật khẩu hoặc Google, tiến độ được
đồng bộ lên Firestore nên dùng được trên nhiều thiết bị. Cách bật (miễn phí):

1. Tạo project tại https://console.firebase.google.com.
2. **Authentication › Sign-in method**: bật *Email/Password*; bật thêm *Google* nếu muốn.
   Nếu đưa trang lên GitHub Pages/Netlify, thêm tên miền đó vào *Settings › Authorized domains*.
3. **Firestore Database › Create database** (chế độ production), rồi vào tab **Rules** dán:

   nội dung file `firestore.rules` của dự án (tiến độ `users/{uid}` chỉ chủ tài khoản đọc/ghi;
   kho Hỏi AI `aiDict` và cấu hình `config` chỉ người đã đăng nhập đọc được). Hoặc deploy bằng
   `firebase deploy --only firestore:rules`.
4. **Project settings › Your apps › Web app (</>)**: chép đoạn `firebaseConfig`.
5. Đổi tên `js/config.example.js` thành `js/config.js` và dán cấu hình vào.

Mỗi người dùng chỉ đọc/ghi được tài liệu `users/{uid}` của chính mình. Khi đăng nhập, bản
nào mới hơn (theo thời điểm cập nhật) sẽ được dùng; sau đó mọi thay đổi được tự động đẩy lên
sau khoảng 1,5 giây. Đăng nhập Google chỉ hoạt động khi mở trang qua http/https, không dùng
được khi mở trực tiếp file `index.html`; email/mật khẩu dùng được cả hai cách.

## Đóng gói dữ liệu (bắt buộc sau khi sửa bài học)

Nội dung bài học gốc nằm trong `js/data/<cấp>.js` (dễ đọc, dễ sửa) nhưng **không được đưa lên web**.
Trang web dùng các gói nén trong `js/pack/` do lệnh sau tạo ra:

```
node build.js --check   # chỉ kiểm tra dữ liệu (trường bắt buộc, đáp án quiz, Hán Việt/gợi nhớ/nét chữ đủ, khoá trùng)
node build.js           # kiểm tra rồi đóng gói; ghi vào js/pack.tmp rồi mới thay js/pack
```

Lệnh tạo trong `js/pack/`:

- `manifest.js` (~48 KB): mục lục nhẹ (tên cấp, chủ đề, tiêu đề bài, số lượng) — file duy nhất tải lúc mở trang.
- `<cấp>.<hash>.js`: nội dung từng cấp, nén deflate + base64, tải khi mở bài của cấp đó.
- `kanji.<hash>.js`: âm Hán Việt, nghĩa bộ phận, gợi nhớ, cấu tạo (từ `kanji-info.js`, `kanji-mn.js`, KanjiVG), tải khi mở trang kanji.
- `strokes.<hash>.js`: nét chữ KanjiVG, tải khi luyện viết hoặc mở chi tiết kanji.

Các file khác cũng chỉ nạp khi cần: `kana.js` (Bảng chữ cái), `grammar-ref.js` (Bảng chia), `dict-extra.js`
và `ai.js` (Tra cứu), Firebase SDK (khi đã đăng nhập đám mây, mở trang Đăng nhập hoặc Hỏi AI).
Người xem mã trong trình duyệt chỉ thấy khối chữ đã nén; đây là biện pháp gây khó sao chép, không
phải bảo mật tuyệt đối.

Các file có hash trong tên được cache 1 năm (`immutable`), còn `index.html` và `manifest.js` là
`no-cache`, nên sau mỗi lần deploy người dùng luôn nhận mục lục mới trỏ đúng gói mới.

### Dữ liệu nét chữ kanji (luyện viết)

Trang Luyện viết dùng dữ liệu thứ tự nét của [KanjiVG](https://kanjivg.tagaini.net) (giấy phép
CC BY-SA 3.0). Lần đầu, hoặc khi thêm kanji mới vào bài học, chạy:

```
node fetch-kanjivg.js
node build.js
```

`build.js` cũng đọc cây bộ phận (`kvg:element`) của KanjiVG để lấy số nét, bộ thủ và bộ phận cấu tạo
theo chỉ số nét, rồi gói chung với `kanji-info.js` (âm Hán Việt, nghĩa bộ phận) và `kanji-mn.js`
(câu gợi nhớ) thành `js/pack/kanji.<hash>.js`. Khi thêm kanji mới vào bài học, phải thêm âm Hán Việt
vào `hv` của `kanji-info.js` và câu gợi nhớ vào `kanji-mn.js`; `node build.js --check` sẽ báo nếu thiếu.

`fetch-kanjivg.js` tải file SVG của từng kanji vào thư mục `kanjivg/` (cache, không deploy);
`build.js` đóng gói thành `js/pack/strokes.<hash>.js`.

## Đưa lên mạng (Firebase Hosting)

Trang đang chạy tại https://jplnt-58acc.web.app. Cấu hình nằm trong `firebase.json` và
`.firebaserc`. Sau khi sửa nội dung, mở PowerShell trong thư mục dự án và chạy:

```
node build.js
firebase deploy --only hosting
```

Dự án có git cục bộ (không đẩy lên đâu). Trước khi sửa lớn hãy commit để quay lại được:

```
git add -A
git commit -m "mô tả thay đổi"
git log --oneline          # xem lịch sử
git checkout -- .          # bỏ mọi thay đổi chưa commit
git revert <mã commit>     # hoàn tác một commit đã deploy
```

File `js/config.js` không được đưa lên web (đã liệt kê trong mục `ignore` của `firebase.json`);
trên Hosting, `js/auth.js` tự lấy cấu hình từ địa chỉ `/__/firebase/init.json` do Firebase cung cấp.
`config.js` chỉ cần khi mở trang trực tiếp từ máy.

Nếu sửa cả `firestore.rules` thì chạy `firebase deploy --only hosting,firestore:rules`.
Lần đầu trên máy mới cần cài Node.js, chạy `npm install -g firebase-tools` và `firebase login`.

## Cấu trúc thư mục

```
index.html          Khung ứng dụng (SPA, điều hướng bằng #hash)
css/style.css       Giao diện (sáng/tối, responsive)
js/app.js           Toàn bộ logic: router, trang, quiz, flashcard, lưu tiến độ
js/auth.js          Đăng nhập: hồ sơ cục bộ + Firebase (Auth, Firestore)
js/ai.js            Hỏi AI khi tra cứu: Gemini qua Firebase AI Logic (SDK modular trên CDN), kho kết quả aiDict
js/config.example.js  Mẫu cấu hình Firebase (đổi tên thành config.js để bật)
js/data/_core.js    Đăng ký dữ liệu, bộ nạp script dùng chung (loadScript) và gói nén (load / loadKanji / loadStrokes)
js/data/kana.js     Bảng Hiragana/Katakana
js/data/grammar-ref.js  Bảng chia động từ/tính từ, trợ từ
js/data/kanji-info.js  Âm Hán Việt 562 kanji + nghĩa các bộ phận cấu tạo (nguồn, không deploy; vào gói kanji)
js/data/kanji-mn.js   Câu chuyện gợi nhớ cho 562 kanji (nguồn, không deploy; vào gói kanji)
img/kanji/          Tranh minh hoạ kanji tuỳ chọn, tên file là chữ kanji (xem README trong thư mục)
js/data/dict-extra.js  Từ điển bổ sung (~1000 từ thông dụng ngoài giáo trình) cho trang Tra cứu
js/data/a1.js …     Dữ liệu gốc từng cấp (xem js/data/SCHEMA.md); không deploy
js/pack/            Gói nén sinh ra bởi build.js (manifest.js, <cấp>/kanji/strokes.<hash>.js); deploy
build.js            Kiểm tra dữ liệu + đóng gói (node build.js, node build.js --check)
.gitignore          Loại config.js, kanjivg/, .firebase/ khỏi git
fetch-kanjivg.js    Tải dữ liệu nét chữ KanjiVG vào kanjivg/ (cache, không deploy)
```

## Thêm hoặc sửa nội dung

Mở file dữ liệu của cấp tương ứng trong `js/data/`, làm theo cấu trúc trong
`js/data/SCHEMA.md`. Trong chuỗi JS không dùng dấu `"`; dùng 「」 thay thế.
