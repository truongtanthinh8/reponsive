/* =====================================================================
   NGUỒN DỮ LIỆU SẢN PHẨM DUY NHẤT
   Mọi trang (index, category, detail, cart, checkout, news, about) đều đọc từ mảng `ds` bên dưới.
   Muốn đổi tên, giá, mô tả, ảnh hay danh mục của sản phẩm chỉ cần sửa ĐÚNG MỘT DÒNG của sản phẩm đó.

   Ý nghĩa các trường:
     id    : số thứ tự sản phẩm (KHÔNG trùng nhau, KHÔNG đổi sau khi đã bán vì giỏ hàng lưu theo id)
     ten   : tên hiển thị
     gia   : giá bán (số nguyên, đơn vị VND, không có dấu chấm)
     hinh  : TÊN FILE ảnh trong thư mục images/ (giữ đúng đuôi .png hoặc .jpg)
     loai  : mã danh mục: 'kemque' | 'kemocque' | 'kemtuoi' | 'kemhop'
     mota  : mô tả hiển thị ở trang chi tiết

   Dòng có ghi [MẪU] là tên / giá / mô tả MẪU (sản phẩm 17–28): hãy thay bằng thông tin thật.
   Thêm sản phẩm mới: thêm 1 dòng cuối mảng (id tiếp theo, vd 29) và bỏ ảnh vào images/.
   ===================================================================== */
let ds = [
    /* ---------- KEM QUE ---------- */
    {id:1, ten:'Kem Que Ổi Hồng', gia:10000, hinh:'sanpham1.png', loai:'kemque', mota:'Kem que vị ổi hồng thơm nhẹ, ngọt thanh và mát lạnh, hợp để giải nhiệt trong những ngày nắng.'},
    {id:2, ten:'Kem Que Trà Xanh Socola', gia:12000, hinh:'sanpham2.png', loai:'kemque', mota:'Vị trà xanh đậm đà kết hợp socola, hơi chát nhẹ rồi hậu ngọt, dành cho người thích hương trà.'},
    {id:3, ten:'Kem Que Socola Đậu Phộng', gia:11000, hinh:'sanpham3.png', loai:'kemque', mota:'Kem que socola béo ngậy cùng đậu phộng bùi giòn, lớp kem mịn tan chậm trong miệng.'},
    {id:4, ten:'Kem Que Mè Đen', gia:10000, hinh:'sanpham4.png', loai:'kemque', mota:'Hương mè đen rang bùi bùi, vị ngọt vừa phải, một lựa chọn quen thuộc mà không nhàm chán.'},
    {id:17, ten:'Kem Que Cacao', gia:11000, hinh:'sanpham17.png', loai:'kemque', mota:'Kem que cacao đậm vị, hơi đắng nhẹ ở hậu, dành cho người mê hương cacao.'}, // [MẪU]
    {id:18, ten:'Kem Que Sữa Dừa', gia:12000, hinh:'sanpham18.png', loai:'kemque', mota:'Kem que sữa dừa béo thơm, mát lạnh và dễ ăn.'}, // [MẪU]
    {id:19, ten:'Kem Que Đậu Xanh', gia:10000, hinh:'sanpham19.png', loai:'kemque', mota:'Kem que đậu xanh ngọt bùi, gợi nhớ những món chè quen thuộc.'}, // [MẪU]
    {id:20, ten:'Kem Que Mơ Tây', gia:12000, hinh:'sanpham20.png', loai:'kemque', mota:'Kem que vị mơ tây chua ngọt thanh mát, thơm mùi trái cây.'}, // [MẪU]

    /* ---------- KEM ỐC QUẾ ---------- */
    {id:9, ten:'Kem Ốc Quế Dâu', gia:15000, hinh:'sanpham9.png', loai:'kemocque', mota:'Kem dâu hồng nhạt đặt trong ốc quế giòn, vị chua ngọt hài hòa.'},
    {id:10, ten:'Kem Ốc Quế Dừa', gia:16000, hinh:'sanpham10.png', loai:'kemocque', mota:'Kem dừa thơm béo, ăn cùng vỏ ốc quế giòn rụm tạo nên cảm giác trọn vẹn.'},
    {id:11, ten:'Kem Ốc Quế Trà Xanh', gia:18000, hinh:'sanpham11.png', loai:'kemocque', mota:'Kem trà xanh thanh mát, lớp ốc quế giòn giúp cân bằng vị đậm của trà.'},
    {id:12, ten:'Kem Ốc Quế Đậu Xanh', gia:15000, hinh:'sanpham12.png', loai:'kemocque', mota:'Hương đậu xanh dân dã, ngọt bùi, gợi nhớ những món chè quen thuộc.'},
    {id:25, ten:'Kem Ốc Quế Cacao', gia:16000, hinh:'sanpham25.png', loai:'kemocque', mota:'Kem cacao đậm đà trong vỏ ốc quế giòn thơm.'}, // [MẪU]
    {id:26, ten:'Kem Ốc Quế Sầu Riêng', gia:20000, hinh:'sanpham26.jpg', loai:'kemocque', mota:'Kem sầu riêng béo ngậy, thơm nồng, ăn cùng ốc quế giòn rụm.'}, // [MẪU] – ảnh là file .jpg
    {id:27, ten:'Kem Ốc Quế Vani', gia:15000, hinh:'sanpham27.png', loai:'kemocque', mota:'Kem vani thơm dịu, dễ ăn với mọi lứa tuổi.'}, // [MẪU]
    {id:28, ten:'Kem Ốc Quế Khoai Môn', gia:17000, hinh:'sanpham28.png', loai:'kemocque', mota:'Kem khoai môn màu tím nhạt, vị bùi thơm đặc trưng.'}, // [MẪU]

    /* ---------- KEM TƯƠI ---------- */
    {id:13, ten:'Kem Tươi Dâu', gia:20000, hinh:'sanpham13.png', loai:'kemtuoi', mota:'Kem tươi xoắn vị dâu, mềm mịn và nhẹ, ăn ngay sau khi làm để giữ độ xốp.'},
    {id:14, ten:'Kem Tươi Socola', gia:22000, hinh:'sanpham14.png', loai:'kemtuoi', mota:'Kem tươi socola đậm vị, lớp kem xốp mịn, phù hợp với người mê vị ngọt đậm.'},
    {id:15, ten:'Kem Tươi Matcha', gia:18000, hinh:'sanpham15.png', loai:'kemtuoi', mota:'Kem tươi matcha dịu mát, vị trà nhẹ nhàng và ít ngọt.'},
    {id:16, ten:'Kem Tươi Vani', gia:20000, hinh:'sanpham16.png', loai:'kemtuoi', mota:'Kem tươi vani trắng mịn, thơm nhẹ mùi vani, mát lạnh và dễ ăn.'},

    /* ---------- KEM HỘP ---------- */
    {id:5, ten:'Kem Hộp Sữa Dừa', gia:80000, hinh:'sanpham5.png', loai:'kemhop', mota:'Hộp kem sữa dừa béo thơm, thích hợp chia sẻ cho cả gia đình hoặc buổi tụ họp bạn bè.'},
    {id:6, ten:'Kem Hộp Cacao', gia:75000, hinh:'sanpham6.png', loai:'kemhop', mota:'Kem cacao đậm vị, hơi đắng nhẹ ở hậu, ăn kèm trái cây hoặc bánh quy đều ngon.'},
    {id:7, ten:'Kem Hộp Khoai Môn', gia:80000, hinh:'sanpham7.png', loai:'kemhop', mota:'Kem khoai môn màu tím dịu, vị bùi và thơm đặc trưng, kết cấu mềm mịn.'},
    {id:8, ten:'Kem Hộp Vani', gia:78000, hinh:'sanpham8.png', loai:'kemhop', mota:'Vị vani cổ điển, dễ ăn với mọi lứa tuổi, cũng là nền hoàn hảo để thêm topping tùy thích.'},
    {id:21, ten:'Kem Hộp Dâu Tây', gia:78000, hinh:'sanpham21.png', loai:'kemhop', mota:'Hộp kem dâu tây chua ngọt, màu hồng bắt mắt, thích hợp chia sẻ.'}, // [MẪU]
    {id:22, ten:'Kem Hộp Sầu Riêng', gia:85000, hinh:'sanpham22.png', loai:'kemhop', mota:'Hộp kem sầu riêng béo ngậy, thơm nồng cho người mê sầu riêng.'}, // [MẪU]
    {id:23, ten:'Kem Hộp Trà Xanh', gia:80000, hinh:'sanpham23.png', loai:'kemhop', mota:'Hộp kem trà xanh thanh mát, hơi chát nhẹ, ít ngọt.'}, // [MẪU]
    {id:24, ten:'Kem Hộp Đậu Xanh', gia:78000, hinh:'sanpham24.png', loai:'kemhop', mota:'Hộp kem đậu xanh ngọt bùi, hương vị dân dã quen thuộc.'}, // [MẪU]
];

/* Danh mục: tên hiển thị (danhmuc) và mã (loaiKey). Hai mảng PHẢI cùng thứ tự.
   Thứ tự này cũng là thứ tự trong menu và trang chủ. */
let danhmuc = [
    "Kem Que","Kem Ốc Quế","Kem Tươi","Kem Hộp"
];

/* Mã danh mục tương ứng từng phần tử của danhmuc (cùng thứ tự) – khớp với trường `loai` của ds */
let loaiKey = ["kemque","kemocque","kemtuoi","kemhop"];
