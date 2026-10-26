# Tranh minh hoạ kanji (tuỳ chọn)

Đặt ảnh vào thư mục này với tên là chính chữ kanji, ví dụ `豚.png`, `明.svg`.
Hộp chi tiết kanji sẽ tự hiển thị ảnh (thử lần lượt .png, .svg, .jpg, .webp) phía trên sơ đồ câu chuyện.
Không có ảnh thì phần này ẩn đi. Nên dùng ảnh rộng tối đa khoảng 600px, nền trắng hoặc trong suốt.

File `captions.js` (tuỳ chọn) chứa chú thích hiện dưới ảnh: `window.KANJI_ILLUS_CAP = { "明": "câu chú thích" }`.

File `captions.js` cũng chứa `window.KANJI_ILLUS_HAS = "一二三…"` (chuỗi các chữ có ảnh). Thêm ảnh mới thì thêm chữ vào chuỗi này, nếu không app sẽ không thử tải ảnh đó.
