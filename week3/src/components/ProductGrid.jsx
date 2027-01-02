// ---------------------------------------------------------------
// BÀI 5. ProductGrid: danh sách sản phẩm
// <ProductGrid products={products} />
//   → <ul class="grid"> chứa mỗi sản phẩm một <li>, trong <li> là <ProductCard>
// <ProductGrid products={[]} />
//   → <p class="empty">Không có sản phẩm nào</p>
// - key đặt ở <li> (phần tử ngoài cùng trong map), dùng product.id, KHÔNG dùng index
// ---------------------------------------------------------------
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products }) {
  // TODO
  return (
	<>
		<ul className="grid">
          {products.map((product) => (
            <li key={product.id}>
				<ProductCard product={product} />
			</li>
          ))}
        </ul>

	  {/* {products.length === 0 ? (
		<p className="empty">Không có sản phẩm nào</p>
	  ) : (
		<ul className="grid">
		  {products.map((product) => (
			<li key={product.id}>
			  <ProductCard product={product} />
			</li>
		  ))}
		</ul>
	  )} */}
	</>
  );

}
