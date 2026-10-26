/* =====================================================================
   Đăng nhập & lưu dữ liệu người dùng
   - Hồ sơ cục bộ: nhiều người dùng trên cùng trình duyệt (tên + mã PIN)
   - Tài khoản đám mây: Firebase Auth + Firestore (khi có js/config.js)
   ===================================================================== */
(function () {
  "use strict";
  const USERS_KEY = "marugoto_users", CUR_KEY = "marugoto_current";
  /* Cấu hình Firebase: ưu tiên js/config.js (window.FIREBASE_CONFIG); nếu không có và trang chạy trên
     Firebase Hosting thì lấy tự động từ /__/firebase/init.json (không cần đưa config.js lên web). */
  let cfg = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
  const cfgReady = (async () => {
    if (cfg) return cfg;
    if (/^https?:$/.test(location.protocol)) {
      try {
        const r = await fetch("/__/firebase/init.json", { cache: "no-store" });
        if (r.ok) { const j = await r.json(); if (j && j.apiKey) cfg = j; }
      } catch { /* không chạy trên Firebase Hosting */ }
    }
    if (!cfg) {
      // Mở từ máy (file://) hoặc host khác: thử nạp js/config.js nếu có
      try { await loadScript("js/config.js"); if (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey) cfg = window.FIREBASE_CONFIG; } catch { /* không có config.js */ }
    }
    return cfg;
  })();
  let cfgResolved = false; cfgReady.then(() => { cfgResolved = true; });
  const listeners = [];
  let current = null;      // { id, name, kind: "local"|"cloud", email?, photo?, icon?, customPhoto? }
  const AVATARS = ["🧑‍🎓","👩‍🎓","👨‍🎓","🐱","🐶","🐼","🦊","🐸","🐧","🦉","🌸","🌻","🍀","🌙","⭐","🔥","💎","🎯","🎨","📚"];
  function resizeImage(file, size) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas"); c.width = c.height = size;
        const ctx = c.getContext("2d");
        const s = Math.min(img.width, img.height), sx = (img.width - s) / 2, sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        resolve(c.toDataURL("image/jpeg", 0.8));
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => { URL.revokeObjectURL(img.src); reject(new Error("Không đọc được ảnh.")); };
      img.src = URL.createObjectURL(file);
    });
  }
  let fb = null;           // { auth, db }
  let syncTimer = null, syncState = "idle"; // idle | saving | saved | error | offline
  let restoredCloud = null, fbReady = false, fbPromise = null;

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const emit = (info = {}) => listeners.forEach(f => { try { f(current, info); } catch (e) { console.error(e); } });

  /* ---------- Hồ sơ cục bộ ---------- */
  const loadUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; } };
  const saveUsers = u => localStorage.setItem(USERS_KEY, JSON.stringify(u));
  async function hash(s) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("marugoto|" + s));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 5381; for (const ch of "marugoto|" + s) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return "x" + h.toString(16);
  }
  async function localRegister(name, pin) {
    name = (name || "").trim(); if (!name) throw new Error("Hãy nhập tên.");
    const users = loadUsers();
    if (users.some(u => u.name.toLowerCase() === name.toLowerCase())) throw new Error("Tên này đã có. Hãy chọn tên khác hoặc đăng nhập.");
    const u = { id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, pin: pin ? await hash(pin) : "", icon: "", createdAt: Date.now() };
    users.push(u); saveUsers(users);
    if (fb && fb.auth.currentUser) { try { await fb.auth.signOut(); } catch { /* bỏ qua */ } }
    return setCurrent({ id: u.id, name: u.name, kind: "local", icon: "" });
  }
  async function localLogin(id, pin) {
    const u = loadUsers().find(x => x.id === id); if (!u) throw new Error("Không tìm thấy hồ sơ.");
    if (u.pin && (await hash(pin || "")) !== u.pin) throw new Error("Mã PIN không đúng.");
    if (fb && fb.auth.currentUser) { try { await fb.auth.signOut(); } catch { /* bỏ qua */ } }
    return setCurrent({ id: u.id, name: u.name, kind: "local", icon: u.icon || "" });
  }
  function localDelete(id) {
    saveUsers(loadUsers().filter(u => u.id !== id));
    localStorage.removeItem("marugoto_v1_" + id);
    if (current && current.kind === "local" && current.id === id) logout();
  }
  async function updateProfile(newName, newIcon, newCustomPhoto) {
    if (!current) return;
    newName = (newName || "").trim(); if (!newName) throw new Error("Tên không được để trống.");
    const patch = { ...current, name: newName, icon: newIcon || "", customPhoto: newCustomPhoto || "" };
    if (current.kind === "local") {
      const users = loadUsers();
      const u = users.find(x => x.id === current.id);
      if (u) {
        if (newName.toLowerCase() !== u.name.toLowerCase() && users.some(x => x.id !== u.id && x.name.toLowerCase() === newName.toLowerCase())) throw new Error("Tên này đã có. Hãy chọn tên khác.");
        u.name = newName; u.icon = newIcon || ""; saveUsers(users);
      }
    } else {
      if (fb && fb.auth.currentUser) { await fb.auth.currentUser.updateProfile({ displayName: newName }); }
    }
    setCurrent(patch, false);
  }
  function setCurrent(u, fresh = true) {
    const same = current && current.kind === u.kind && current.id === u.id;
    current = { ...u }; delete current.fresh;
    const save = { kind: u.kind, id: u.id, name: u.name || "", email: u.email || "", photo: u.photo || "", icon: u.icon || "" };
    if (u.customPhoto) save.customPhoto = u.customPhoto;
    localStorage.setItem(CUR_KEY, JSON.stringify(save));
    if (!same || fresh) emit({ fresh }); else emit({ fresh: false, silent: true });
    return current;
  }
  async function logout() {
    const u = current; current = null; localStorage.removeItem(CUR_KEY);
    clearTimeout(syncTimer); syncTimer = null;
    if (u && u.kind === "cloud") {
      // Xoá bản sao cục bộ khi đã đồng bộ xong để người dùng sau trên cùng máy không đọc được tiến độ
      if (syncState === "saved" || syncState === "idle") localStorage.removeItem("marugoto_v1_fb_" + u.id);
      if (fb) { try { await fb.auth.signOut(); } catch { /* bỏ qua */ } }
    }
    syncState = "idle"; emit({ fresh: true });
  }
  const storageKey = () => !current ? "marugoto_v1" : current.kind === "cloud" ? "marugoto_v1_fb_" + current.id : "marugoto_v1_" + current.id;

  /* ---------- Firebase (tuỳ chọn) ---------- */
  const loadScript = src => window.MARUGOTO.loadScript(src);
  let fbError_ = null; // lỗi nạp SDK (mạng, CDN bị chặn) → trang đăng nhập hiện thông báo thay vì chờ mãi
  const ensureFirebase = () => fbPromise || (fbPromise = initFirebase().then(r => { fbError_ = null; return r; }).catch(e => { fbPromise = null; fbError_ = e; throw e; }));
  async function initFirebase() {
    await cfgReady;
    if (!cfg) { fbReady = true; return false; }
    const v = "10.14.1";
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
    await Promise.all([loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-auth-compat.js`), loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore-compat.js`)]);
    firebase.initializeApp(cfg);
    fb = { auth: firebase.auth(), db: firebase.firestore() };
    try { await fb.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); } catch { /* bỏ qua */ }
    fb.auth.onAuthStateChanged(u => {
      if (u) { const prev = current && current.id === u.uid ? current : null; setCurrent({ id: u.uid, name: u.displayName || (u.email || "").split("@")[0], kind: "cloud", email: u.email, photo: u.photoURL, icon: prev ? prev.icon || "" : "" }, !restoredCloud || restoredCloud.id !== u.uid); }
      else if (current && current.kind === "cloud") { current = null; localStorage.removeItem(CUR_KEY); emit({ fresh: true }); }
      restoredCloud = null;
    });
    fbReady = true;
    return true;
  }
  const fbError = e => ({
    "auth/invalid-email": "Email không hợp lệ.", "auth/user-not-found": "Không tìm thấy tài khoản.", "auth/wrong-password": "Mật khẩu không đúng.",
    "auth/invalid-credential": "Email hoặc mật khẩu không đúng.", "auth/email-already-in-use": "Email này đã được đăng ký.", "auth/weak-password": "Mật khẩu cần ít nhất 6 ký tự.",
    "auth/popup-closed-by-user": "Bạn đã đóng cửa sổ đăng nhập.", "auth/unauthorized-domain": "Tên miền này chưa được cho phép trong Firebase Authentication › Settings › Authorized domains.",
    "auth/operation-not-allowed": "Phương thức đăng nhập này chưa được bật trong Firebase Console.", "auth/network-request-failed": "Lỗi mạng. Kiểm tra kết nối Internet."
  }[e && e.code] || (e && e.message) || "Có lỗi xảy ra.");
  async function cloudLogin(email, pass) { await fb.auth.signInWithEmailAndPassword(email, pass); }
  async function cloudRegister(name, email, pass) {
    const cred = await fb.auth.createUserWithEmailAndPassword(email, pass);
    if (name) { await cred.user.updateProfile({ displayName: name }); setCurrent({ id: cred.user.uid, name, kind: "cloud", email, photo: cred.user.photoURL }, false); }
  }
  async function cloudGoogle() { await fb.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); }
  async function cloudReset(email) { await fb.auth.sendPasswordResetEmail(email); }
  const docRef = () => fb.db.collection("users").doc(current.id);
  async function cloudPull() {
    if (!fb || !current || current.kind !== "cloud") return null;
    const snap = await docRef().get(); if (!snap.exists) return null;
    const d = snap.data(); try { return d.json ? JSON.parse(d.json) : null; } catch { return null; }
  }
  async function cloudPush(store) {
    if (!fb || !current || current.kind !== "cloud") return;
    syncState = "saving"; emitSync();
    try { await docRef().set({ json: JSON.stringify(store), updatedAt: store.updatedAt || Date.now(), name: current.name || "", email: current.email || "" }, { merge: true }); syncState = "saved"; }
    catch (e) { console.error(e); syncState = navigator.onLine ? "error" : "offline"; }
    emitSync();
  }
  function scheduleSync(store) {
    if (!fb || !current || current.kind !== "cloud") return;
    clearTimeout(syncTimer); syncState = "saving"; emitSync();
    syncTimer = setTimeout(() => cloudPush(store), 1500);
  }
  const syncListeners = []; const emitSync = () => syncListeners.forEach(f => f(syncState));

  /* ---------- Giao diện đăng nhập ---------- */
  function renderLogin(el) {
    if ((!cfg && !cfgResolved) || (cfg && !fbReady && !fbError_)) {
      el.innerHTML = `<div class="card empty"><div class="spinner"></div>Đang tải…</div>`;
      ensureFirebase().catch(() => {}).then(() => { if (document.body.contains(el)) renderLogin(el); });
      return;
    }
    const cloudDown = !!(cfg && !fbReady && fbError_);
    const users = loadUsers();
    const isFile = location.protocol === "file:";

    const avatarHtml = u => u.icon ? `<span class="avatar" style="width:56px;height:56px;font-size:28px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--raised)">${u.icon}</span>` : (u.customPhoto || u.photo) ? `<img class="avatar" src="${esc(u.customPhoto || u.photo)}" alt="" style="width:56px;height:56px;border-radius:50%;object-fit:cover">` : `<span class="avatar" style="width:56px;height:56px;font-size:24px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--raised)">${esc((u.name || "?").slice(0, 1).toUpperCase())}</span>`;
    if (current) {
      el.innerHTML = `
        <div class="page-head"><h1>Tài khoản</h1><p>Bạn đang đăng nhập. Quản lý tài khoản và hồ sơ tại đây.</p></div>
        <div class="card mb-6">
          <div class="row" style="gap:16px;align-items:center">
            ${avatarHtml(current)}
            <div style="flex:1">
              <div style="font-size:var(--fs-section);font-weight:600">${esc(current.name)}</div>
              <div class="small muted">${current.kind === "cloud" ? "Tài khoản đám mây" + (current.email ? " · " + esc(current.email) : "") : "Hồ sơ trên thiết bị này"}</div>
              ${current.kind === "cloud" ? `<div class="small muted">Dữ liệu được đồng bộ giữa các thiết bị qua Firestore.</div>` : `<div class="small muted">Dữ liệu lưu trên trình duyệt này. Hãy <a href="#/progress">xuất file dự phòng</a> để tránh mất.</div>`}
            </div>
            <button class="btn btn-ghost btn-sm" data-auth="edit-profile" title="Đổi tên & icon">Sửa</button>
          </div>
          <div id="profileEditor" class="hidden mt-4" style="border-top:1px solid var(--border);padding-top:12px">
            <label class="small" style="font-weight:600">Tên hiển thị</label>
            <input type="text" id="editName" value="${esc(current.name)}" maxlength="30" style="margin:6px 0 12px;width:100%;max-width:300px">
            <label class="small" style="font-weight:600">Ảnh đại diện</label>
            <div style="display:flex;align-items:center;gap:10px;margin:6px 0 12px">
              <div id="avatarPreview" style="width:56px;height:56px;border-radius:50%;overflow:hidden;background:var(--raised);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">${current.icon ? current.icon : current.customPhoto ? `<img src="${esc(current.customPhoto)}" style="width:100%;height:100%;object-fit:cover">` : current.photo ? `<img src="${esc(current.photo)}" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:24px">${esc(current.name.slice(0, 1).toUpperCase())}</span>`}</div>
              <div>
                <label class="btn btn-ghost btn-sm" for="avatarFile" style="cursor:pointer">Tải ảnh lên</label>
                <input type="file" id="avatarFile" accept="image/*" class="hidden">
                ${current.customPhoto ? `<button class="btn btn-ghost btn-sm" data-auth="remove-photo" style="color:var(--accent)">Xoá ảnh</button>` : ""}
              </div>
            </div>
            <label class="small" style="font-weight:600">Hoặc chọn icon</label>
            <div class="avatar-grid" style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px">${AVATARS.map(a => `<button type="button" class="avatar-pick${current.icon === a ? " active" : ""}" data-icon="${a}" style="width:40px;height:40px;font-size:22px;border-radius:50%;border:2px solid ${current.icon === a ? "var(--accent)" : "var(--border)"};background:var(--raised);cursor:pointer;display:flex;align-items:center;justify-content:center">${a}</button>`).join("")}
              <button type="button" class="avatar-pick${!current.icon && !current.customPhoto ? " active" : ""}" data-icon="" style="width:40px;height:40px;font-size:13px;border-radius:50%;border:2px solid ${!current.icon && !current.customPhoto ? "var(--accent)" : "var(--border)"};background:var(--raised);cursor:pointer;display:flex;align-items:center;justify-content:center" title="Mặc định (chữ cái đầu)">Aa</button>
            </div>
            <div class="row" style="gap:8px">
              <button class="btn btn-primary btn-sm" data-auth="save-profile">Lưu</button>
              <button class="btn btn-ghost btn-sm" data-auth="cancel-edit">Huỷ</button>
            </div>
            <div class="auth-msg" id="editMsg"></div>
          </div>
          <div class="row mt-5" style="gap:8px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" data-auth="logout">Đăng xuất</button>
            <a class="btn btn-ghost btn-sm" href="#/progress">Xem tiến độ</a>
          </div>
        </div>
        ${users.length > (current.kind === "local" ? 1 : 0) ? `<div class="card"><h2>Đổi sang hồ sơ khác</h2><div class="user-list">${users.filter(u => !(current.kind === "local" && u.id === current.id)).map(u => `<div class="user-row"><span class="avatar">${esc(u.name.slice(0, 1).toUpperCase())}</span><b>${esc(u.name)}</b>${u.pin ? `<span class="tag">PIN</span>` : ""}<button class="btn btn-primary btn-sm" data-auth="local-login" data-id="${u.id}" data-pin="${u.pin ? 1 : 0}">Chuyển</button><button class="icon-btn" title="Xoá hồ sơ" data-auth="local-delete" data-id="${u.id}"></button></div>`).join("")}</div></div>` : ""}
        <div class="auth-msg" id="localMsg"></div>`;
    } else {
      el.innerHTML = `
        <div class="page-head"><h1>Đăng nhập</h1><p>Mỗi người dùng có tiến độ, từ đã lưu và kết quả luyện tập riêng. ${cfg ? "Tài khoản đám mây đồng bộ dữ liệu giữa các thiết bị." : "Hiện dữ liệu được lưu trên trình duyệt này."}</p></div>
        <div class="grid grid-2">
          <div class="card">
            <h2>Hồ sơ trên thiết bị này</h2>
            <p class="small muted mb-4">Không cần Internet. Dữ liệu nằm trong trình duyệt này; xoá dữ liệu trình duyệt sẽ mất tiến độ (hãy xuất file dự phòng ở trang Tiến độ).</p>
            ${users.length ? `<div class="user-list">${users.map(u => `<div class="user-row"><span class="avatar">${esc(u.name.slice(0, 1).toUpperCase())}</span><b>${esc(u.name)}</b>${u.pin ? `<span class="tag">PIN</span>` : ""}<button class="btn btn-primary btn-sm" data-auth="local-login" data-id="${u.id}" data-pin="${u.pin ? 1 : 0}">Đăng nhập</button><button class="icon-btn" title="Xoá hồ sơ" data-auth="local-delete" data-id="${u.id}"></button></div>`).join("")}</div>` : `<div class="empty small">Chưa có hồ sơ nào.</div>`}
            <form id="localRegForm" class="auth-form"><h3>Tạo hồ sơ mới</h3>
              <input type="text" name="name" placeholder="Tên của bạn" required maxlength="30">
              <input type="password" name="pin" placeholder="Mã PIN (tuỳ chọn, để trống nếu không cần)" inputmode="numeric" maxlength="20" autocomplete="off">
              <button class="btn btn-ghost" type="submit">Tạo & đăng nhập</button>
            </form>
          </div>
          <div class="card">
            <h2>Tài khoản đám mây</h2>
            ${cloudDown ? `<p class="small muted">Không tải được dịch vụ đăng nhập đám mây (kiểm tra kết nối Internet). <button class="btn btn-ghost btn-sm" data-auth="retry">Thử lại</button></p>` : cfg ? `
              <p class="small muted mb-4">Đồng bộ tiến độ giữa máy tính và điện thoại. ${isFile ? "Đăng nhập Google cần mở trang qua địa chỉ http/https (ví dụ GitHub Pages); email/mật khẩu dùng được ngay." : ""}</p>
              <div class="chips" id="cloudTabs"><button class="chip active" data-tab="login">Đăng nhập</button><button class="chip" data-tab="register">Đăng ký</button></div>
              <form id="cloudLoginForm" class="auth-form">
                <input type="email" name="email" placeholder="Email" required autocomplete="email">
                <input type="password" name="pass" placeholder="Mật khẩu" required autocomplete="current-password">
                <button class="btn btn-primary" type="submit">Đăng nhập</button>
                <button class="btn btn-ghost btn-sm" type="button" data-auth="reset">Quên mật khẩu?</button>
              </form>
              <form id="cloudRegForm" class="auth-form hidden">
                <input type="text" name="name" placeholder="Tên hiển thị" maxlength="30">
                <input type="email" name="email" placeholder="Email" required autocomplete="email">
                <input type="password" name="pass" placeholder="Mật khẩu (từ 6 ký tự)" required minlength="6" autocomplete="new-password">
                <button class="btn btn-primary" type="submit">Đăng ký</button>
              </form>
              ${isFile ? "" : `<div class="mt-4"><button class="btn btn-ghost" data-auth="google">Đăng nhập bằng Google</button></div>`}
              <div class="auth-msg" id="cloudMsg"></div>`
            : `
              <p class="small" style="color:var(--muted)">Chưa được cấu hình. Để bật đăng nhập bằng email/Google và đồng bộ dữ liệu giữa các thiết bị:</p>
              <ol class="small" style="margin:10px 0 0 18px;color:var(--muted);line-height:1.7">
                <li>Tạo project miễn phí tại <b>console.firebase.google.com</b>.</li>
                <li>Bật <b>Authentication</b> › Sign-in method: Email/Password (và Google nếu muốn).</li>
                <li>Tạo <b>Firestore Database</b> và dán quy tắc bảo mật trong README.</li>
                <li>Project settings › Your apps › Web app: chép đoạn <b>firebaseConfig</b>.</li>
                <li>Đổi tên <b>js/config.example.js</b> thành <b>js/config.js</b> rồi dán cấu hình vào.</li>
              </ol>
              <p class="small muted mt-3">Xem hướng dẫn chi tiết trong README.md.</p>`}
          </div>
        </div>
        <div class="auth-msg" id="localMsg"></div>`;
    }

    const show = (id, msg, ok) => { const m = el.querySelector(id); if (m) { m.textContent = msg; m.className = "auth-msg " + (ok ? "ok" : "err"); } };
    if (el._authClick) el.removeEventListener("click", el._authClick);
    el._authClick = async e => {
      const b = e.target.closest("[data-auth]"); if (!b) return;
      const act = b.dataset.auth;
      try {
        if (act === "logout") await logout();
        else if (act === "retry") { fbError_ = null; renderLogin(el); }
        else if (act === "edit-profile") { const ed = el.querySelector("#profileEditor"); if (ed) ed.classList.toggle("hidden"); }
        else if (act === "cancel-edit") { const ed = el.querySelector("#profileEditor"); if (ed) ed.classList.add("hidden"); }
        else if (act === "save-profile") {
          const nameVal = (el.querySelector("#editName") || {}).value;
          const picked = el.querySelector(".avatar-pick.active");
          const icon = picked ? picked.dataset.icon || "" : "";
          const previewImg = el.querySelector("#avatarPreview img");
          const customPhoto = icon ? "" : (previewImg ? previewImg.src : "");
          await updateProfile(nameVal, icon, customPhoto);
          renderLogin(el);
        }
        else if (act === "remove-photo") {
          const preview = el.querySelector("#avatarPreview");
          if (preview) preview.innerHTML = `<span style="font-size:24px">${esc(current.name.slice(0, 1).toUpperCase())}</span>`;
          el._pendingPhoto = "";
          const rmBtn = b; if (rmBtn) rmBtn.remove();
        }
        else if (act === "local-login") { const pin = b.dataset.pin === "1" ? prompt("Nhập mã PIN:") : ""; if (pin === null) return; await localLogin(b.dataset.id, pin); }
        else if (act === "local-delete") { if (confirm("Xoá hồ sơ này cùng toàn bộ tiến độ của nó?")) { localDelete(b.dataset.id); renderLogin(el); } }
        else if (act === "google") await cloudGoogle();
        else if (act === "reset") { const em = el.querySelector("#cloudLoginForm input[name=email]"); if (!em || !em.value) return show("#cloudMsg", "Nhập email trước rồi bấm Quên mật khẩu."); await cloudReset(em.value); show("#cloudMsg", "Đã gửi email đặt lại mật khẩu.", true); }
      } catch (err) { const msg = typeof err === "string" ? err : err.message || fbError(err); show(act.startsWith("save") || act.startsWith("edit") || act.startsWith("remove") ? "#editMsg" : act.startsWith("cloud") || act === "google" || act === "reset" ? "#cloudMsg" : "#localMsg", msg); }
    };
    el.addEventListener("click", el._authClick);
    if (current) {
      const grid = el.querySelector(".avatar-grid");
      const preview = el.querySelector("#avatarPreview");
      if (grid) grid.addEventListener("click", e => {
        const pick = e.target.closest(".avatar-pick"); if (!pick) return;
        grid.querySelectorAll(".avatar-pick").forEach(p => { p.classList.remove("active"); p.style.borderColor = "var(--border)"; });
        pick.classList.add("active"); pick.style.borderColor = "var(--accent)";
        if (preview && pick.dataset.icon) preview.innerHTML = pick.dataset.icon;
        else if (preview && !pick.dataset.icon) preview.innerHTML = `<span style="font-size:24px">${esc(current.name.slice(0, 1).toUpperCase())}</span>`;
      });
      const fileInput = el.querySelector("#avatarFile");
      if (fileInput) fileInput.addEventListener("change", async e => {
        const file = e.target.files[0]; if (!file) return;
        if (file.size > 5 * 1024 * 1024) { show("#editMsg", "Ảnh quá lớn (tối đa 5 MB)."); return; }
        try {
          const dataUrl = await resizeImage(file, 96);
          if (preview) preview.innerHTML = `<img src="${dataUrl}" style="width:100%;height:100%;object-fit:cover">`;
          if (grid) grid.querySelectorAll(".avatar-pick").forEach(p => { p.classList.remove("active"); p.style.borderColor = "var(--border)"; });
        } catch (err) { show("#editMsg", err.message); }
      });
      return;
    }
    const regForm = el.querySelector("#localRegForm");
    if (regForm) regForm.addEventListener("submit", async e => {
      e.preventDefault(); const f = e.target;
      try { await localRegister(f.name.value, f.pin.value); } catch (err) { show("#localMsg", err.message); }
    });
    if (cfg && !cloudDown) {
      el.querySelector("#cloudTabs").addEventListener("click", e => {
        const b = e.target.closest("[data-tab]"); if (!b) return;
        el.querySelectorAll("#cloudTabs .chip").forEach(c => c.classList.toggle("active", c === b));
        el.querySelector("#cloudLoginForm").classList.toggle("hidden", b.dataset.tab !== "login");
        el.querySelector("#cloudRegForm").classList.toggle("hidden", b.dataset.tab !== "register");
      });
      el.querySelector("#cloudLoginForm").addEventListener("submit", async e => { e.preventDefault(); const f = e.target; show("#cloudMsg", "Đang đăng nhập…", true); try { await cloudLogin(f.email.value, f.pass.value); } catch (err) { show("#cloudMsg", fbError(err)); } });
      el.querySelector("#cloudRegForm").addEventListener("submit", async e => { e.preventDefault(); const f = e.target; show("#cloudMsg", "Đang tạo tài khoản…", true); try { await cloudRegister(f.name.value, f.email.value, f.pass.value); } catch (err) { show("#cloudMsg", fbError(err)); } });
    }
  }

  /* ---------- Khởi tạo ---------- */
  function init() {
    try {
      const c = JSON.parse(localStorage.getItem(CUR_KEY) || "null");
      if (c && c.kind === "local") { const u = loadUsers().find(x => x.id === c.id); if (u) current = { id: u.id, name: u.name, kind: "local", icon: u.icon || "", customPhoto: c.customPhoto || "" }; }
      else if (c && c.kind === "cloud" && c.id) { current = { id: c.id, name: c.name || "", kind: "cloud", email: c.email || "", photo: c.photo || "", icon: c.icon || "", customPhoto: c.customPhoto || "" }; restoredCloud = current; }
    } catch { /* bỏ qua */ }
    // Chỉ tải Firebase SDK khi có phiên đám mây đã lưu; khách / hồ sơ cục bộ không tải gì (trang Đăng nhập và Hỏi AI tự gọi ensureFirebase)
    if (current && current.kind === "cloud") ensureFirebase().catch(e => { console.warn("Firebase:", e.message); });
    return current;
  }

  window.AUTH = {
    init, current: () => current, storageKey, isCloudReady: () => !!fb, hasCloudConfig: () => !!cfg,
    onChange: f => listeners.push(f), onSync: f => syncListeners.push(f), syncState: () => syncState,
    logout, renderLogin, updateProfile, cloudPull, cloudPush, scheduleSync, users: loadUsers, ensureFirebase,
    config: () => cfgReady, db: () => (fb ? fb.db : null), cloudUser: () => (fb && fb.auth ? fb.auth.currentUser : null)
  };
})();
