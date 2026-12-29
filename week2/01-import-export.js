// Ngày 1: import / export
// Chạy: npm run vd1
//
// Vì sao cần? Code React chia thành rất nhiều file: mỗi component 1 file,
// hàm tiện ích 1 file, dữ liệu 1 file... Các file "nói chuyện" với nhau qua import/export.
// Để Node hiểu cú pháp import, package.json phải có "type": "module" (đã có sẵn).

// ---------- 1. Named import: dùng {} và phải ĐÚNG TÊN đã export ----------
import { formatPrice, slugify } from "./utils/format.js";

console.log(formatPrice(459000));
console.log(slugify("Áo khoác gió Đen"));

// ---------- 2. Đổi tên khi import bằng "as" ----------
import { formatPrice as fmt } from "./utils/format.js";
console.log("đổi tên:", fmt(1890000));

// ---------- 3. Default import: KHÔNG có {}, đặt tên tuỳ ý ----------
import createCart, { MAX_QTY } from "./utils/cart.js";
// import taoGioHang from "./utils/cart.js"   ← cũng đúng, vẫn là hàm createCart

console.log(createCart(), "MAX_QTY =", MAX_QTY);

// ---------- 4. Import tất cả vào 1 object ----------
import * as format from "./utils/format.js";
console.log(Object.keys(format)); // chỉ thấy những gì được export, không thấy CURRENCY

// ---------- 5. Import từ barrel file ----------
import { currencyLabel, createCart as newCart } from "./utils/index.js";
console.log(currencyLabel(), newCart().items);

// ---------- 6. Import dữ liệu từ tuần 1 ----------
import { products } from "../week1/data.js";
console.log("Lấy dữ liệu từ week1:", products.length, "sản phẩm");

// ---------- Lưu ý ----------
// - Trong Node (không có bundler) phải ghi rõ đuôi ".js". Khi dùng Vite (tuần 3) thì có thể bỏ.
// - import luôn được "kéo lên đầu" file và chạy trước mọi code khác,
//   nên dù viết rải rác như file này, thực tế nên gom hết import lên đầu file.
// - Import từ thư viện thì không có "./": import { useState } from "react"

// ---------- THỬ NGAY ----------
// 1. Tạo file utils/discount.js, export hàm applyDiscount(price, percent)
// 2. Import vào đây và in ra giá áo khoác sau khi giảm 15%
// 3. Thử import CURRENCY từ format.js xem lỗi gì
