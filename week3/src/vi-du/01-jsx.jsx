// VÍ DỤ 1: JSX

// ---------- 1. JSX là giá trị JavaScript, không phải chuỗi HTML ----------
// Gán vào biến, truyền đi, return được như số hay object.
const hello = <strong>Xin chào</strong>;

// Mở Console của trình duyệt (F12) để xem: nó chỉ là một object mô tả giao diện.
console.log("JSX là object:", hello);

export default function JsxDemo() {
  const title = "Áo thun basic";
  const price = 199000;
  const stock = 3;
  const image = "https://placehold.co/120x120?text=Ao";

  // ---------- 2. Component chỉ return được 1 phần tử gốc ----------
  // Muốn trả nhiều phần tử mà không thêm <div> thừa thì bọc bằng <>...</> (Fragment).
  return (
    <>
      <h2>1. JSX</h2>
      <div className="box">
        {hello}

        {/* ---------- 3. {} là cửa vào JavaScript ---------- */}
        {/* Trong {} đặt được BIỂU THỨC (có giá trị), không đặt được câu lệnh if/for */}
        <p>{title.toUpperCase()}: {price.toLocaleString("vi-VN")}đ</p>
        <p>Mua 2 cái: {(price * 2).toLocaleString("vi-VN")}đ</p>

        {/* ---------- 4. Thuộc tính: "" cho chuỗi cố định, {} cho giá trị JS ---------- */}
        {/* class → className, và mọi thẻ đều phải đóng: <img />, <br />, <input /> */}
        <img src={image} alt={title} width={120} />

        {/* ---------- 5. style nhận object: {} ngoài là cửa JS, {} trong là object ---------- */}
        <p style={{ color: "green", fontWeight: 600 }}>Chữ xanh đậm</p>

        {/* ---------- 6. Điều kiện ---------- */}
        <p>{stock > 0 ? `Còn ${stock} cái` : "Hết hàng"}</p>
        {stock < 5 && <p>Sắp hết hàng!</p>}

        {/* ---------- 7. true, false, null, undefined không hiện gì. Số 0 thì CÓ hiện ---------- */}
        <p>false: [{false}] null: [{null}] số 0: [{0}]</p>
      </div>
    </>
  );
}

// ---------- THỬ NGAY ----------
// 1. Đổi stock thành 0, rồi 10. Đoán kết quả trước khi lưu file.
// 2. Xoá <> và </> ở trên. Đọc thông báo lỗi trên trình duyệt, rồi trả lại.
// 3. Đổi className="box" thành class="box". Xem cảnh báo trong Console.
