// ---------------------------------------------------------------
// BÀI 3. ProductImage: ảnh, hoặc khung thay thế khi không có ảnh
// <ProductImage src="https://..." alt="Áo thun" /> → <img src="https://..." alt="Áo thun">
// <ProductImage src={null} alt="Áo polo" />       → <div class="no-image">Chưa có ảnh</div>
// Gợi ý: toán tử ba ngôi, hoặc if rồi return sớm. Nhớ thẻ <img /> phải tự đóng.
// ---------------------------------------------------------------
export default function ProductImage({ image, alt }) {
  // TODO
  return (
	<>
	  {image ? <img src={image} alt={alt} /> : <div className="no-image">Chưa có ảnh</div>}
	</>
  );
}
