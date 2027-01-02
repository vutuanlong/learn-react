// ---------------------------------------------------------------
// BÀI 1. Badge: nhãn nhỏ
// <Badge>Mới</Badge>                  → <span class="badge badge-neutral">Mới</span>
// <Badge tone="danger">Hết hàng</Badge> → <span class="badge badge-danger">Hết hàng</span>
// - tone không truyền thì mặc định là "neutral"
// - Nội dung bên trong lấy từ props children
// Gợi ý: className nhận chuỗi JS → className={`...`}
// ---------------------------------------------------------------
export default function Badge({ tone, children }) {
 return (
	<>
		<span className={`badge badge-${tone || "neutral"}`}>
			{children}
		</span>
	</>
 );
}
