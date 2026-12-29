// BÀI TẬP TUẦN 2
// Viết code vào chỗ TODO, sau đó chạy: npm test
// Quy tắc: KHÔNG sửa mảng/object đầu vào (không push, splice, sort trực tiếp, không gán product.x = ...).
//
// Dữ liệu dùng ở phần B, C là định dạng thật của Shopify: xem app/products.json
// (giá là CHUỖI "199000.00", mỗi sản phẩm có nhiều variants và images).

// ===============================================================
// PHẦN A. IMMUTABILITY
// ===============================================================

// ---------------------------------------------------------------
// Bài 1. Đổi giá 1 sản phẩm, trả về MẢNG MỚI
// updatePrice([{id:1, price:100}, {id:2, price:200}], 2, 150)
//   → [{id:1, price:100}, {id:2, price:150}]
// Sản phẩm không bị đổi thì giữ nguyên object cũ (không cần copy).
// ---------------------------------------------------------------
export const updatePrice = (products, id, newPrice) => {
  // TODO (gợi ý: map + spread)
};

// ---------------------------------------------------------------
// Bài 2. Xoá 1 món khỏi giỏ
// removeFromCart([{productId:1, qty:2}, {productId:5, qty:1}], 5) → [{productId:1, qty:2}]
// ---------------------------------------------------------------
export const removeFromCart = (cart, productId) => {


  return cart.filter((item) => item.productId !== productId);
};

// ---------------------------------------------------------------
// Bài 3. Đặt số lượng cho 1 món
// - qty > 0: cập nhật qty
// - qty <= 0: xoá món đó khỏi giỏ
// setQty(cart, 1, 5) → [{productId:1, qty:5}, {productId:5, qty:1}]
// setQty(cart, 1, 0) → [{productId:5, qty:1}]
// ---------------------------------------------------------------
export const setQty = (cart, productId, qty) => {
  // TODO (gợi ý: dùng lại removeFromCart)
};

// ---------------------------------------------------------------
// Bài 4. Bật/tắt 1 tag (có rồi thì bỏ, chưa có thì thêm vào cuối)
// toggleTag({id:1, tags:["ao"]}, "sale") → {id:1, tags:["ao","sale"]}
// toggleTag({id:1, tags:["ao","sale"]}, "sale") → {id:1, tags:["ao"]}
// Lưu ý: tags là mảng nằm TRONG object → phải copy cả 2 tầng.
// ---------------------------------------------------------------
export const toggleTag = (product, tag) => {
  // TODO
};

// ===============================================================
// PHẦN B. DỮ LIỆU SHOPIFY + ASYNC
// ===============================================================

// ---------------------------------------------------------------
// Bài 5. Chuyển 1 sản phẩm Shopify thành dạng gọn để hiển thị
// normalizeProduct(shopifyProduct) → {
//   id, title, handle, vendor,
//   price:          số, lấy từ variant ĐẦU TIÊN       ("199000.00" → 199000)
//   compareAtPrice: số hoặc null, từ variant đầu tiên
//   available:      true nếu CÓ ÍT NHẤT 1 variant còn hàng
//   image:          src của ảnh đầu tiên, không có ảnh thì null
// }
// Gợi ý: destructuring, Number(), some(), optional chaining `?.` và `??`
// ---------------------------------------------------------------
export const normalizeProduct = (product) => {
  // TODO
};

// ---------------------------------------------------------------
// Bài 6. Tải danh sách sản phẩm
// - Gọi fetchFn(url), nếu res.ok là false thì throw new Error(`HTTP ${res.status}`)
// - Đọc JSON, lấy mảng `products`, chuẩn hoá từng cái bằng normalizeProduct
// fetchFn mặc định là fetch thật; file kiểm tra sẽ truyền vào một fetch giả.
// ---------------------------------------------------------------
export const loadProducts = async (url, fetchFn = fetch) => {
  // TODO
};

// ---------------------------------------------------------------
// Bài 7. Phiên bản "an toàn": KHÔNG BAO GIỜ throw
// - Thành công: { products: [...], error: null }
// - Lỗi bất kỳ (mạng, HTTP, JSON hỏng): { products: [], error: "thông báo lỗi" }
// Đây là đúng khuôn bạn sẽ dùng cho loading/error trong React tuần 6.
// ---------------------------------------------------------------
export const safeLoad = async (url, fetchFn = fetch) => {
  // TODO (gợi ý: try/catch quanh loadProducts)
};

// ===============================================================
// PHẦN C. CHUẨN BỊ CHO GIAO DIỆN
// ===============================================================

// ---------------------------------------------------------------
// Bài 8. Danh sách vendor không trùng, sắp xếp A→Z (dùng cho ô chọn vendor)
// getVendors(normalizedProducts) → ["Adidas", "Levis", "Nike", "Smind"]
// ---------------------------------------------------------------
export const getVendors = (products) => {
  // TODO (gợi ý: map + new Set + toSorted)
};

// ---------------------------------------------------------------
// Bài 9. Lọc theo vendor. vendor là "" hoặc "all" thì trả về tất cả
// ---------------------------------------------------------------
export const filterByVendor = (products, vendor) => {
  // TODO
};

// ---------------------------------------------------------------
// THỬ THÁCH NÂNG CAO (không bắt buộc)
// Shopify trả tối đa 250 sản phẩm/trang: /products.json?limit=250&page=2
// loadAllPages(baseUrl, pageCount, fetchFn): tải trang 1..pageCount SONG SONG
// rồi gộp thành 1 mảng (đúng thứ tự trang).
// loadAllPages("/products.json", 3) gọi:
//   /products.json?page=1, /products.json?page=2, /products.json?page=3
// ---------------------------------------------------------------
export const loadAllPages = async (baseUrl, pageCount, fetchFn = fetch) => {
  // TODO (gợi ý: Array.from({ length: pageCount }, ...), Promise.all, flat())
};
