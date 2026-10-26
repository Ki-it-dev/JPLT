/* Cấu hình Firebase (tuỳ chọn) — để bật đăng nhập email/Google và đồng bộ dữ liệu giữa các thiết bị.
   1. Tạo project tại https://console.firebase.google.com
   2. Authentication › Sign-in method: bật Email/Password (và Google nếu muốn)
   3. Firestore Database › Create database, rồi vào tab Rules dán quy tắc trong README.md
   4. Project settings › Your apps › Web app (</>) › chép firebaseConfig vào dưới đây
   5. Đổi tên file này thành js/config.js
*/
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
