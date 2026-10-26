# Báo cáo rà soát bảo mật — まるごと Học tiếng Nhật

Ngày: 2026-10-25 · Phạm vi: toàn bộ mã nguồn trong thư mục dự án (`index.html`, `css/`, `js/app.js`, `js/auth.js`, `js/data/*`, `firebase.json`, `firestore.rules`) và cấu hình Firebase (Auth, Firestore, Hosting) của project `jplnt-58acc`.
Phương pháp: theo quy trình của [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) ở chế độ *quick* (một lượt săn lỗi, một lượt kiểm chứng), áp dụng thủ công vì không cài được skill trong môi trường này. Chỉ kết luận "xác nhận" khi tái hiện được trên bản chạy cục bộ; những gì phụ thuộc cấu hình phía Google được ghi "cần kiểm chứng".

## Ranh giới tin cậy

| Chủ thể ít tin cậy hơn | Tài nguyên cần bảo vệ | Cơ chế kiểm soát |
|---|---|---|
| Người lạ trên Internet (chưa đăng nhập) | Tiến độ học của người dùng trên Firestore | Firestore Rules + Firebase Auth |
| Người dùng A đã đăng nhập | Dữ liệu của người dùng B | Firestore Rules (`users/{uid}` chỉ chủ sở hữu) |
| Trang web/link do kẻ xấu tạo | Phiên đăng nhập và dữ liệu của nạn nhân trong trình duyệt | Cùng-nguồn-gốc của trình duyệt; mã client phải không bị XSS |
| Người dùng khác trên cùng máy | Hồ sơ cục bộ, bản sao cục bộ của tài khoản đám mây | localStorage (không có ranh giới thực sự) |

## Phát hiện đã xác nhận

### 1. DOM XSS qua tham số trên URL (hash) — mức **Cao** — ĐÃ VÁ

- **Vị trí:** `js/app.js`, các hàm `grammarPage` (tham số cấp độ, nhóm), `quiz` (loại bài), `kana` (chế độ, mục).
- **Nguyên nhân:** giá trị lấy từ `location.hash` được chèn thẳng vào thuộc tính `data-go="…"` trong chuỗi HTML gán bằng `innerHTML`, không qua hàm `esc()` và không kiểm tra giá trị.
- **Tái hiện (cục bộ):** mở `index.html#/quiz/a1/%22%3E%3Cimg%20src%3Dx%20onerror%3D…` → mã trong `onerror` chạy (ảnh chụp headless hiện "XSS PROVED"). Tương tự với `#/grammar/<payload>/all`.
- **Tác động:** kẻ xấu gửi link `https://jplnt-58acc.web.app/#/quiz/a1/<payload>`; nạn nhân đang đăng nhập bấm vào → script chạy trong nguồn gốc của trang, đọc được token Firebase trong IndexedDB và toàn bộ localStorage → chiếm quyền tài khoản/đọc-ghi tiến độ của nạn nhân.
- **Cách vá:** (a) mỗi trang chỉ chấp nhận tham số nằm trong danh sách cho phép, giá trị lạ bị thay bằng mặc định; (b) lớp bảo vệ chung trong `navigate()`: mọi tham số định danh chỉ được gồm chữ, số, gạch ngang; tham số tìm kiếm (vốn đã được escape khi hiển thị) được giữ nguyên; (c) thêm Content-Security-Policy trên Hosting để giảm thiệt hại nếu còn sót điểm chèn khác.
- **Kiểm chứng sau vá:** 5 route có tham số được thử lại với cùng payload, không còn thực thi.

## Cần kiểm chứng → đã giải quyết (cập nhật 2026-10-25)

| Giả thuyết | Kết quả |
|---|---|
| Lạm dụng API key từ ngoài website để tiêu quota | **Đã xử lý.** Chủ dự án đặt Website restrictions cho Browser key = `jplnt-58acc.web.app`, `jplnt-58acc.firebaseapp.com`, `localhost`. Kiểm chứng từ ngoài: lời gọi không có Referer hoặc Referer lạ → 403 "Requests from referer … are blocked"; từ website chính thức → được chấp nhận. Hệ quả: mở `index.html` trực tiếp từ máy không dùng được đăng nhập đám mây (hồ sơ thiết bị vẫn dùng được). |
| Dò tài khoản tồn tại qua thông báo lỗi | **Đã xử lý.** "Email enumeration protection" đang bật (Authentication › Settings › User actions). Kiểm chứng: đăng nhập email không tồn tại trả về `INVALID_LOGIN_CREDENTIALS` chung, không lộ email có tồn tại hay không. |
| Tạo tài khoản rác hàng loạt | Giảm đáng kể nhờ giới hạn key theo website; Firebase Auth còn giới hạn tốc độ sẵn có. Bước tiếp theo nếu cần: bật App Check (reCAPTCHA v3), chưa làm. |

## Đã kiểm tra, không có lỗi

- **Firestore Rules:** `users/{uid}` chỉ cho đọc/ghi khi `request.auth.uid == uid`; mọi đường dẫn khác bị chặn. Đã thử bằng REST: đọc khi chưa đăng nhập → 403; đọc tài liệu người khác khi đã đăng nhập → 403; đọc/ghi tài liệu của mình → 200.
- **Bí mật trong mã nguồn:** không có. Cấu hình Firebase client (apiKey, appId…) là định danh công khai theo thiết kế; không có service account hay private key. `js/config.js` không được đưa lên Hosting.
- **Chèn HTML từ dữ liệu người dùng:** tên hồ sơ, tên hiển thị, email, ảnh đại diện, chuỗi tìm kiếm, nội dung bài học đều qua `esc()` trước khi vào `innerHTML`. Ảnh đại diện chỉ vào `src` của `<img>`.
- **Dữ liệu nhập từ file JSON / đám mây:** chỉ ảnh hưởng chính chủ (tự nhập), không vượt ranh giới người dùng khác.
- **postMessage, Service Worker, WebSocket, CORS có cookie:** không sử dụng.
- **Chuyển hướng:** điều hướng chỉ bằng `location.hash` nội bộ, không có open redirect.

## Tăng cường đã áp dụng

- Header trên Hosting: `Content-Security-Policy` (script chỉ từ chính trang, gstatic, apis.google.com và một inline script được băm), `frame-ancestors 'none'` + `X-Frame-Options: DENY` (chống clickjacking), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Đăng xuất tài khoản đám mây sẽ xoá bản sao tiến độ cục bộ (khi đã đồng bộ xong) để người dùng kế tiếp trên cùng máy không xem được.
- Loại tất cả file `.md`, script tạm, file cấu hình khỏi gói deploy.

## Lưu ý thiết kế (thông tin)

- Mã PIN của hồ sơ cục bộ chỉ là tiện ích tránh bấm nhầm, không phải lớp bảo mật: ai có quyền dùng trình duyệt đều đọc được localStorage. Giao diện đã ghi rõ dữ liệu nằm trên trình duyệt.
- SDK Firebase và font tải từ CDN của Google theo URL có phiên bản cố định; chưa dùng Subresource Integrity (Google không công bố hash cho các file này).
