// ---------------------------------------------------------------
// BÀI 6. Section: khung có tiêu đề, bọc được nội dung bất kỳ
// <Section title="Khuyến mãi"><p>Nội dung</p></Section>
//   → <section class="section"><h2>Khuyến mãi</h2><p>Nội dung</p></section>
// ---------------------------------------------------------------
export default function Section({ title, children }) {
  // TODO
  return (
	<>
		<section className="section">
			<h2>{title}</h2>
			{children}
		</section>
	</>
  );
}
