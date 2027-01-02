// ---------------------------------------------------------------
// BÀI 2. Price: giá bán và giá gốc
// <Price price={199000} compareAtPrice={249000} />
//   → <p class="price">199.000đ<s class="compare">249.000đ</s></p>
// <Price price={899000} compareAtPrice={null} />
//   → <p class="price">899.000đ</p>
// - Chỉ hiện <s> khi compareAtPrice LỚN HƠN price
// - Bẫy: {compareAtPrice && <s>...} sẽ in ra số 0 khi compareAtPrice là 0
// ---------------------------------------------------------------
import { formatPrice } from "../utils/format.js";

export default function Price({ price, compareAtPrice }) {
  return (
	<>
	  <p className="price">
		{formatPrice(price)}
		{compareAtPrice && compareAtPrice > price && (
		  <s className="compare">{formatPrice(compareAtPrice)}</s>
		)}
	  </p>
	</>
  );
}
