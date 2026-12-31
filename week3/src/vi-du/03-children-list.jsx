// VÍ DỤ 3: children và render danh sách

// ---------- 1. children: thứ nằm giữa thẻ mở và thẻ đóng ----------
// Nhờ children, Box bọc được nội dung bất kỳ mà không cần biết trước bên trong là gì.
function Box({ title, children }) {
  return (
    <div className="box">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

const vendors = [
  { id: 1, name: "Smind", active: true },
  { id: 2, name: "Nike", active: true },
  { id: 3, name: "Levis", active: false },
];

export default function ChildrenListDemo() {
  // ---------- 2. Lọc trước return, map trong JSX ----------
  const activeVendors = vendors.filter((v) => v.active);

  return (
    <>
      <h2>3. children và danh sách</h2>

      <Box title="Bọc đoạn văn">
        <p>Đoạn này là children của Box.</p>
      </Box>

      <Box title="Bọc danh sách">
        {/* ---------- 3. map ra mảng JSX, mỗi phần tử cần key ---------- */}
        {/* key giúp React nhận ra phần tử nào là phần tử nào khi danh sách đổi. */}
        {/* key phải ổn định và không trùng giữa các anh em: dùng id, tránh dùng index. */}
        <ul>
          {activeVendors.map((v) => (
            <li key={v.id}>{v.name}</li>
          ))}
        </ul>
      </Box>
    </>
  );
}

// ---------- THỬ NGAY ----------
// 1. Xoá key={v.id}. Đọc cảnh báo trong Console, rồi trả lại.
// 2. Đổi ( ) sau dấu => thành { }. Vì sao danh sách biến mất? (Gợi ý: tuần 1, lỗi hay gặp số 1)
// 3. Đặt một <Box> bên trong một <Box> khác.
