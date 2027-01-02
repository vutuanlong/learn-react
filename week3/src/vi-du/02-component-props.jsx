// VÍ DỤ 2: Component và props

// ---------- 1. Component = hàm trả về JSX, tên VIẾT HOA chữ đầu ----------
// Viết thường (<logo />) thì React tưởng là thẻ HTML.
function Logo() {
  return <strong>SMIND</strong>;
}

// ---------- 2. Props: tham số của component ----------
// React gom mọi thuộc tính thành 1 object rồi truyền vào tham số đầu tiên.
function PriceTagLong(props) {
  return <p>{props.title}: {props.price}</p>;
}

// Cách hay dùng: destructuring ngay trong tham số (tuần 1), kèm giá trị mặc định.
function PriceTag({ title, price, currency = "đ" }) {
  return <p>{title}: {price}{currency}</p>;
}

function GrettingName ({ name = "bạn" }) {
	return <p>Xin chào, {name}</p>
}

// ---------- 3. Props là chỉ đọc ----------
// SAI: price = price * 0.9;  (sửa props)
// ĐÚNG: tính ra biến mới.
function SalePrice({ price, percent }) {
  const finalPrice = price * (1 - percent / 100);
  return <p>Giảm {percent}%: còn {finalPrice}đ</p>;
}

// ---------- 4. Truyền cả object ----------
function Vendor({ product }) {
  const { title, vendor } = product;
  return <p>{title} của {vendor}</p>;
}

// KHÔNG khai báo component bên trong component khác: mỗi lần render sẽ thành component mới.
export default function PropsDemo() {
  const product = { title: "Mũ lưỡi trai", vendor: "Nike" };

  return (
    <>
      <h2>2. Component và props</h2>
      <div className="box">
        <Logo />
        <PriceTagLong title="Áo" price={100} />
        {/* Chuỗi dùng "", còn số, biến, object, true/false dùng {} */}
        <PriceTag title="Quần" price={200} />
        <PriceTag title="Mũ" price={10} currency="$" />
        <SalePrice price={1000} percent={20} />
        <Vendor product={product} />
		<GrettingName name="Long" />
		<GrettingName />
      </div>
    </>
  );
}

// ---------- THỬ NGAY ----------
// 1. Truyền price="1000" (chuỗi) vào SalePrice. Vẫn đúng? Thử đổi phép nhân thành price + 100.
// 2. Xoá props product ở <Vendor />. Đọc lỗi trong Console, tìm xem lỗi chỉ vào dòng nào.
// 3. Viết component Greeting nhận name, mặc định là "bạn", rồi dùng 2 lần.
