/* TRANG THANH TOÁN. Đơn hàng lấy từ giỏ hàng (localStorage, key giohang_Storage).
   Chỉ có phương thức COD (thanh toán khi nhận hàng); chưa có cổng thanh toán hay giao dịch thật. */
let giohang = getCart();

function veDonHang() {          // vẽ danh sách sản phẩm và tính tổng tiền
    let kq = "";
    let tong = 0;
    for (let i = 0; i < giohang.length; i++) {
        let thanhtien = giohang[i].gia * giohang[i].sl;
        tong += thanhtien;
        kq += `<div class="ck-item">
                <img src="images/${giohang[i].hinh}" alt="${giohang[i].ten}">
                <div class="ten">${giohang[i].ten}<small>${fmtGia(giohang[i].gia)} × ${giohang[i].sl}</small></div>
                <div class="tien">${fmtGia(thanhtien)}</div>
            </div>`;
    }
    document.getElementById("donHang").innerHTML = kq;
    document.getElementById("tongDon").innerText = fmtGia(tong);
}

if (giohang.length == 0) {      // giỏ trống: không hiện form, chỉ báo và dẫn về trang mua sắm
    document.getElementById("vungThanhToan").innerHTML =
        `<div class="empty-state"><h2>Giỏ hàng của bạn đang trống</h2>
        <p>Hãy chọn sản phẩm trước khi thanh toán.</p>
        <a class="sc-btn" href="index.html">Tiếp tục mua sắm</a></div>`;
} else {
    veDonHang();
}

function baoLoi(noidung, idO) {     // hiện thông báo lỗi và đưa con trỏ về ô bị lỗi
    document.getElementById("loi").innerText = noidung;
    document.getElementById(idO).focus();
    return false;
}

function datHang() {            // chạy khi bấm XÁC NHẬN ĐẶT HÀNG (onsubmit trong checkout.html)
    let ten = document.getElementById("hoten").value.trim();
    let sdt = document.getElementById("sdt").value.trim();
    let email = document.getElementById("email").value.trim();
    let diachi = document.getElementById("diachi").value.trim();
    document.getElementById("loi").innerText = "";

    // kiểm tra các trường bắt buộc
    if (ten == "") {
        return baoLoi("Vui lòng nhập họ và tên.", "hoten");
    }
    if (sdt.length < 10 || sdt.length > 11) {
        return baoLoi("Số điện thoại phải gồm 10 hoặc 11 chữ số.", "sdt");
    }
    for (let i = 0; i < sdt.length; i++) {
        if (sdt[i] < "0" || sdt[i] > "9") {
            return baoLoi("Số điện thoại chỉ được nhập chữ số.", "sdt");
        }
    }
    if (email == "") {
        return baoLoi("Vui lòng nhập email.", "email");
    }
    if (diachi == "") {
        return baoLoi("Vui lòng nhập địa chỉ nhận hàng.", "diachi");
    }
    giohang = getCart();        // đọc lại giỏ hàng phòng khi vừa thay đổi ở tab khác
    if (giohang.length == 0) {
        return baoLoi("Giỏ hàng đang trống.", "hoten");
    }

    // đặt hàng thành công
    let tong = 0;
    let soSP = 0;
    for (let i = 0; i < giohang.length; i++) {
        tong += giohang[i].gia * giohang[i].sl;
        soSP += giohang[i].sl;
    }
    document.getElementById("vungThanhToan").innerHTML =
        `<div class="ck-ok">
            <div class="ck-tick">✓</div>
            <h2>Đặt hàng thành công!</h2>
            <p>Cảm ơn <strong id="okTen"></strong>. Đơn hàng gồm <strong>${soSP}</strong> sản phẩm, tổng tiền <strong>${fmtGia(tong)}</strong>.</p>
            <p>Hình thức: Thanh toán khi nhận hàng (COD).</p>
            <p>Địa chỉ nhận hàng: <span id="okDiaChi"></span></p>
            <p>Chúng tôi sẽ liên hệ số điện thoại <strong id="okSdt"></strong> để xác nhận đơn.</p>
            <a class="sc-btn" href="index.html">Tiếp tục mua sắm</a>
        </div>`;
    document.getElementById("okTen").innerText = ten;           // dùng innerText để hiển thị đúng chữ người dùng nhập
    document.getElementById("okDiaChi").innerText = diachi;
    document.getElementById("okSdt").innerText = sdt;
    giohang.splice(0, giohang.length);      // xóa giỏ hàng sau khi đặt hàng
    saveCart(giohang);
    return false;               // không tải lại trang
}
