// ---------------------------------------------------------------
// BÀI 4. ProductCard: ghép Badge, Price, ProductImage thành 1 thẻ sản phẩm
// <ProductCard product={product} /> →
//   <article class="card">            (hết hàng: class="card sold-out")
//     ảnh                              → dùng <ProductImage>, alt là tên sản phẩm
//     <div class="body">
//       <h3>tên sản phẩm</h3>
//       <p class="vendor">vendor</p>
//       giá                            → dùng <Price>
//       "Hết hàng"                     → dùng <Badge tone="danger">, chỉ khi hết hàng
//     </div>
//   </article>
// So sánh với hàm productCard trong week2/app/main.js: cùng kết quả, khác cách viết.
// ---------------------------------------------------------------
import Badge from "./Badge.jsx";
import Price from "./Price.jsx";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product }) {
  // TODO (gợi ý: destructuring product trước cho gọn)
  return null;
}
