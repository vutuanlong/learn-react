// BÀI 7: ghép các component thành trang hoàn chỉnh. Làm sau khi xong bài 1–6.
// Xem kết quả: npm run dev → mở http://localhost:5173
import { products } from "./data/products.js";
import ProductGrid from "./components/ProductGrid.jsx";
import Section from "./components/Section.jsx";

export default function App() {
  // TODO 1. Tạo mảng saleProducts: các sản phẩm có compareAtPrice lớn hơn price.
  //         Tính ngay ở đây, trước return. Thân component là JS bình thường.

  return (
    <main>
      <h1>Cửa hàng của tôi</h1>

      {/* TODO 2. <Section title="Đang giảm giá"> bọc một <ProductGrid> nhận saleProducts */}

      {/* TODO 3. <Section title="Tất cả sản phẩm"> bọc một <ProductGrid> nhận products */}
    </main>
  );
}
