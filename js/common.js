/* DÙNG CHUNG: giỏ hàng (localStorage), thẻ sản phẩm, menu và footer.
   Nạp SAU product.js. Menu/footer được chèn vào #site-header và #site-footer.
   Mỗi trang khai báo trước: let trang = "index"; (dùng để tô sáng mục menu hiện tại). */

/* Thông tin liên hệ – chỉnh tại đây, footer mọi trang sẽ tự cập nhật */
let SITE = {
    ten: "Kem Tấn Thịnh",
    diachi: "215 Nguyễn Văn Luông, Phường Bình Phú, TP. Hồ Chí Minh",     // MẪU: thay bằng địa chỉ thật (hiện ở footer và trang liên hệ)
    dienthoai: "0961 300 246",
    tel: "0961300246",
    email: "ktkthcm@hotec.edu.vn"
};

/* ---------- Tiện ích dữ liệu ---------- */
function fmtGia(n) {
    return n + " VND";
}

function timSP(id) {
    return ds.find(a => a.id === Number(id));
}

function tenLoai(k) {
    for (let i = 0; i < loaiKey.length; i++) {
        if (loaiKey[i] == k) {
            return danhmuc[i];
        }
    }
    return "";
}

function detail(id) {
    window.location.href = `detail.html?id=${id}`;   // chuyển sang trang detail.html
}

/* ---------- Giỏ hàng (key localStorage: giohang_Storage) ---------- */
function getCart() {
    return JSON.parse(localStorage.getItem("giohang_Storage")) || [];
}

function saveCart(arr) {
    localStorage.setItem("giohang_Storage", JSON.stringify(arr));
    updateBadge();
}

function addToCart(id, qty) {
    let p = timSP(id);
    if (p == undefined) {
        return 0;
    }
    if (!(qty >= 1)) {      // qty sai (rỗng, chữ, nhỏ hơn 1) thì lấy 1
        qty = 1;
    }
    let giohang = getCart();
    let i;
    for (i = 0; i < giohang.length; i++) {
        // th1: trùng id => tăng số lượng
        if (giohang[i].id == id) {
            giohang[i].sl = giohang[i].sl + qty;
            break;
        }
    }
    // th2: không trùng => thêm 1 dòng sản phẩm
    if (i == giohang.length) {
        giohang.push({ id: p.id, ten: p.ten, gia: p.gia, hinh: p.hinh, loai: p.loai, sl: qty });
    }
    if (giohang[i].sl > 99) {
        giohang[i].sl = 99;
    }
    saveCart(giohang);
    return giohang[i].sl;
}

function coTrongGio(id) {   // sản phẩm đã có trong giỏ hàng chưa? (true / false)
    let giohang = getCart();
    for (let i = 0; i < giohang.length; i++) {
        if (giohang[i].id == id) {
            return true;
        }
    }
    return false;
}

function muaNgay(id) {      // nút "Mua ngay": chuyển sang trang thanh toán, giỏ hàng được giữ nguyên
    if (coTrongGio(id) == false) {      // phòng trường hợp chưa có trong giỏ thì thêm 1 sản phẩm
        addToCart(id, 1);
    }
    window.location.href = "checkout.html";
}

function updateBadge() {
    let giohang = getCart();
    let tong = 0;
    for (let i = 0; i < giohang.length; i++) {
        tong = tong + giohang[i].sl;
    }
    let el = document.getElementById("cartCount");
    if (el != null) {
        el.innerText = tong;
    }
}

/* ---------- Thông báo nhỏ (hiện 1,8 giây rồi tự ẩn) ---------- */
let toastTimer;
function thongBao(noidung) {
    let t = document.getElementById("toast");
    t.innerText = noidung;
    t.className = "toast show";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        t.className = "toast";
    }, 1800);
}

/* ---------- Thẻ sản phẩm (dùng cho category, detail, cart, news) ----------
   Nút có 2 trạng thái, lấy từ giỏ hàng:
   - Chưa có trong giỏ: "Thêm vào giỏ"
   - Đã có trong giỏ  : "Mua ngay" (chuyển sang checkout.html) */
function nutHTML(id, mode) {
    if (coTrongGio(id)) {
        return `<button class="btn-buy" id="mua${id}" onclick="muaNgay(${id})">Mua ngay</button>`;
    }
    if (mode == "cart") {       // ở trang giỏ hàng: thêm xong phải vẽ lại bảng giỏ hàng
        return `<button onclick="addCart(${id})">Thêm vào giỏ</button>`;
    }
    return `<button onclick="themTuThe(${id})">Thêm vào giỏ</button>`;
}

function themTuThe(id, mode) {      // bấm "Thêm vào giỏ" trên thẻ sản phẩm
    addToCart(id, 1);               // mỗi lần bấm thêm đúng 1 sản phẩm
    document.getElementById("nut" + id).innerHTML = nutHTML(id, mode);     // đổi nút thành "Mua ngay"
    thongBao("Đã thêm vào giỏ hàng");
    khoaMuaNgay(id);
}

function khoaMuaNgay(id) {          // khóa nút Mua ngay 0,7 giây để bấm đúp không bị chuyển trang ngoài ý muốn
    let b = document.getElementById("mua" + id);
    b.disabled = true;
    setTimeout(function () {
        b.disabled = false;
    }, 700);
}

function cardHTML(p, mode) {
    return `<div class="col3 m3">
            <a class="card-img" href="detail.html?id=${p.id}"><img src="images/${p.hinh}" alt="${p.ten}"></a>
            <h2><a href="detail.html?id=${p.id}">${p.ten}</a></h2>
            <h3>${fmtGia(p.gia)}</h3>
            <div class="card-btn" id="nut${p.id}">${nutHTML(p.id, mode)}</div>
        </div>`;
}

/* ---------- Menu + Footer ---------- */
function act(k) {           // mục menu của trang hiện tại thì thêm class active
    if (trang == k) {
        return ' class="active"';
    }
    return "";
}

function toggleMenu() {     // nút ba gạch trên điện thoại
    let h = document.getElementById("scHeader");
    if (h.className == "sc-header") {
        h.className = "sc-header open";
    } else {
        h.className = "sc-header";
    }
}

function renderHeader() {
    let host = document.getElementById("site-header");
    if (host == null) {
        return;
    }
    let sub = "";
    for (let i = 0; i < danhmuc.length; i++) {
        sub += `<li><a href="category.html?loai=${loaiKey[i]}">${danhmuc[i]}</a></li>`;
    }
    host.innerHTML = `<header class="sc-header" id="scHeader"><div class="sc-bar">
        <a class="sc-brand" href="index.html"><img src="images/logo.png" alt="${SITE.ten}"><span>KEM TẤN THỊNH</span></a>
        <button type="button" class="sc-burger" id="scBurger" onclick="toggleMenu()"><span></span><span></span><span></span></button>
        <div class="sc-nav" id="scNav"><ul>
            <li><a href="index.html"${act("index")}>TRANG CHỦ</a></li>
            <li><a href="about.html"${act("about")}>GIỚI THIỆU</a></li>
            <li class="has-sub"><a href="category.html"${act("category")}>SẢN PHẨM</a><ul id="danhmuc">${sub}</ul></li>
            <li><a href="news.html"${act("news")}>TIN TỨC</a></li>
            <li><a href="contact.html"${act("contact")}>LIÊN HỆ</a></li>
        </ul></div>
        <div class="sc-icons">
            <a href="index.html?login=1" id="btnLogin" aria-label="Tài khoản"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></a>
            <a href="cart.html" aria-label="Giỏ hàng"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 11h10.6l2-8H6.3"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><span id="cartCount">0</span></a>
        </div></div></header><div class="toast" id="toast"></div>`;
    updateBadge();
}

function renderFooter() {
    let host = document.getElementById("site-footer");
    if (host == null) {
        return;
    }
    host.innerHTML = `<div class="sc-footer" id="lienhe"><div class="sc-foot-grid">
        <div class="sc-foot-brand"><img src="images/logo.png" alt="${SITE.ten}">
            <div class="sc-foot-name">${SITE.ten.toUpperCase()}</div>
            <p>Kem que, kem ốc quế, kem hộp và kem tươi cho mọi khoảnh khắc ngọt ngào.</p></div>
        <div class="sc-foot-col"><h4>THÔNG TIN LIÊN HỆ</h4><ul class="sc-contact">
            <li><img src="images/ref_icon7.png" alt=""><span>Địa chỉ: ${SITE.diachi}</span></li>
            <li><img src="images/ref_icon8.png" alt=""><span>Hotline: <a href="tel:${SITE.tel}">${SITE.dienthoai}</a></span></li>
            <li><img src="images/ref_icon9.png" alt=""><span>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></span></li></ul></div>
        <div class="sc-foot-col"><h4>VỀ KEM TẤN THỊNH</h4><ul>
            <li><a href="about.html">Câu chuyện thương hiệu</a></li>
            <li><a href="category.html">Tất cả sản phẩm</a></li>
            <li><a href="news.html">Tin tức</a></li>
            <li><a href="contact.html">Liên hệ</a></li></ul></div>
        <div class="sc-foot-col"><h4>HỖ TRỢ KHÁCH HÀNG</h4><ul>
            <li>Chính sách vận chuyển</li><li>Chính sách đổi trả</li>
            <li>Chính sách đại lý</li><li>Giải quyết khiếu nại</li><li>Chính sách bảo mật</li></ul></div>
        <div class="sc-foot-col"><h4>KẾT NỐI VỚI CHÚNG TÔI</h4><div class="sc-social">
            <a href="#" aria-label="Facebook"><img src="images/ref_icon10.png" alt="Facebook"></a>
            <a href="#" aria-label="YouTube"><img src="images/ref_icon11.png" alt="YouTube"></a>
            <a href="#" aria-label="Instagram"><img src="images/ref_icon12.png" alt="Instagram"></a></div></div>
        </div><div class="sc-foot-bottom">© 2026 ${SITE.ten}. Bảo lưu mọi quyền.</div></div>`;
}

renderHeader();
renderFooter();
