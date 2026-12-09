/* TRANG CHỦ: 4 danh mục + banner. Cần product.js và common.js nạp trước. */
/* DANH MỤC TRÊN TRANG CHỦ
   anhDaiDien: ảnh đại diện từng danh mục, CÙNG THỨ TỰ với danhmuc / loaiKey trong product.js
   (Kem Que, Kem Ốc Quế, Kem Tươi, Kem Hộp). Muốn đổi ảnh chỉ cần đổi tên file ảnh trong images/. */
let anhDaiDien = ["sanpham1.png", "sanpham9.png", "sanpham13.png", "sanpham5.png"];

for (let k = 0; k < danhmuc.length; k++) {
    let soSP = ds.filter(a => a.loai == loaiKey[k]).length;       // đếm số sản phẩm của danh mục
    document.getElementById("catHome").innerHTML +=
        `<a class="cat-card" href="category.html?loai=${loaiKey[k]}">
            <div class="cat-img"><img src="images/${anhDaiDien[k]}" alt="${danhmuc[k]}"></div>
            <h2>${danhmuc[k]}</h2>
            <p>${soSP} sản phẩm</p>
            <span class="cat-btn">Xem sản phẩm</span>
        </a>`;
}

/* BANNER: banner1–5 */
let arr = [
    "images/banner1.png",
    "images/banner2.png",
    "images/banner3.png",
    "images/banner4.png",
    "images/banner5.png"
];
let i = 0;

// tạo các chấm tròn dưới banner
for (let k = 0; k < arr.length; k++) {
    document.getElementById("dots").innerHTML += `<span class="dot" id="dot${k}" onclick="showBanner(${k})"></span>`;
}

function showBanner(n) {
    i = n;
    document.getElementById("banner").src = arr[i];
    for (let k = 0; k < arr.length; k++) {      // chấm của banner đang xem thì sáng lên
        if (k == i) {
            document.getElementById("dot" + k).className = "dot on";
        } else {
            document.getElementById("dot" + k).className = "dot";
        }
    }
}

function right() {
    i++;
    if (i == arr.length) {
        i = 0;
    }
    showBanner(i);
}

function left() {
    i--;
    if (i < 0) {
        i = arr.length - 1;
    }
    showBanner(i);
}

showBanner(0);
setInterval(right, 2000);       // 2000 = 2 giây tự chuyển banner
