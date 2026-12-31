# Tuần 3: Vite, JSX, component, props

> Tuần 2 bạn tự ghép chuỗi HTML rồi gán vào `innerHTML`. Từ tuần này bạn chỉ **mô tả** giao diện trông thế nào,
> còn React lo việc đưa nó lên trang.
> Tuần này mọi thứ còn **tĩnh**: chưa có click, chưa có state. Đó là việc của tuần 4.

**Cần có từ trước:** destructuring, `map`, `filter` (tuần 1) và `import`/`export` (tuần 2).
Nếu chưa làm bài 1 tuần 1 (`filterByPrice`) thì nên làm trước, vì bài 5 và 7 dùng đúng kỹ năng đó.

## Bắt đầu

```bash
cd week3
npm install      # chỉ chạy 1 lần
npm run dev      # để chạy suốt lúc học, dừng bằng Ctrl + C
```

- Ví dụ: http://localhost:5173/vi-du.html
- Bài tập: http://localhost:5173 (lúc đầu chỉ có tiêu đề, làm tới đâu hiện tới đó sau khi ghép ở bài 7)
- Chấm bài: mở terminal thứ hai, chạy `npm test`

Nếu cổng 5173 đang bận, Vite sẽ dùng cổng khác. Xem địa chỉ in ra trong terminal.

## Lịch học gợi ý (1–2 giờ/ngày)

| Ngày | Nội dung | File |
|------|----------|------|
| 1 | Vite: tự tạo thử một project | mục 1 bên dưới |
| 2 | JSX | `src/vi-du/01-jsx.jsx` |
| 3 | Component, props | `src/vi-du/02-component-props.jsx`, bài 1–3 |
| 4 | `children`, danh sách, `key` | `src/vi-du/03-children-list.jsx`, bài 6 |
| 5 | Ghép component | bài 4–5 |
| 6 | Trang hoàn chỉnh | bài 7 (`src/App.jsx`) |
| 7 | Đọc "Describing the UI", làm thử thách | https://react.dev/learn/describing-the-ui |

**Cách học:** như hai tuần trước. Mở trang ví dụ cạnh editor, sửa theo mục "THỬ NGAY", lưu file và xem trang tự đổi.

---

## 1. Vite

Trình duyệt không hiểu JSX. Vite dịch JSX thành JavaScript, chạy server khi phát triển và đóng gói khi đưa lên mạng.

Tự tạo thử một project để biết quy trình (đứng trong `week3`, thư mục `thu-vite` đã được git bỏ qua):

```bash
npm create vite@latest thu-vite     # chọn React, rồi JavaScript
cd thu-vite
npm install
npm run dev
```

Xem xong thì dừng server và xoá `thu-vite`. Các file chính, cũng có trong `week3`:

| File | Vai trò |
|------|---------|
| `index.html` | trang duy nhất, có `<div id="root">` trống |
| `src/main.jsx` | gắn React vào `#root` |
| `src/App.jsx` | component gốc |
| `package.json` | danh sách thư viện và lệnh |
| `node_modules/` | thư viện đã tải, không đưa lên git |

## 2. JSX

```jsx
const card = <h3 className="title">{product.title}</h3>;
```

JSX trông như HTML nhưng là JavaScript. Khác biệt cần nhớ:

| HTML | JSX |
|------|-----|
| `class="card"` | `className="card"` |
| `<img src="...">` | `<img src="..." />` (thẻ nào cũng phải đóng) |
| `style="color: red"` | `style={{ color: "red" }}` |
| `<!-- ghi chú -->` | `{/* ghi chú */}` |

- `{}` chứa **biểu thức** JS: biến, phép tính, gọi hàm, ba ngôi. Không chứa được `if` hay `for`.
- Chỉ return **1 phần tử gốc**. Cần nhiều thì bọc `<>...</>`.
- JSX nhiều dòng thì bọc `( )` sau `return`.

### Hiển thị theo điều kiện

```jsx
{available ? <p>Còn hàng</p> : <p>Hết hàng</p>}   // chọn 1 trong 2
{!available && <Badge>Hết hàng</Badge>}           // có hoặc không
if (!src) return <div>Chưa có ảnh</div>;          // return sớm, viết trước return chính
```

> **Bẫy:** `{count && <p>...</p>}` khi `count` là `0` sẽ in ra số `0`. Hãy viết `{count > 0 && ...}`.

## 3. Component và props

```jsx
function PriceTag({ title, price, currency = "đ" }) {
  return <p>{title}: {price}{currency}</p>;
}

<PriceTag title="Áo" price={199000} />
```

- Component là **hàm trả về JSX**, tên viết hoa chữ đầu.
- Dữ liệu đi **từ cha xuống con** qua props. Con không được sửa props.
- Chuỗi truyền bằng `""`, mọi thứ khác bằng `{}`.
- Component nên **thuần**: cùng props thì ra cùng kết quả, không sửa gì bên ngoài. Đây là lý do tuần 2 học immutability.

## 4. `children`

```jsx
function Section({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>;
}

<Section title="Khuyến mãi">
  <ProductGrid products={saleProducts} />   {/* đây là children */}
</Section>
```

Dùng khi component là cái khung và không cần biết bên trong có gì.

## 5. Danh sách và `key`

```jsx
<ul>
  {products.map((p) => (
    <li key={p.id}>{p.title}</li>
  ))}
</ul>
```

- `key` đặt ở phần tử **ngoài cùng** trong `map`.
- Dùng `id` ổn định. Dùng index thì khi thêm, xoá, sắp xếp, React có thể nhầm phần tử này với phần tử kia.
- So với tuần 2: không cần `.join("")`, vì React nhận thẳng mảng.

---

## Bài tập

Đề nằm ở đầu mỗi file trong `src/components/`. CSS đã viết sẵn.

| Bài | File | Luyện |
|-----|------|-------|
| 1 | `Badge.jsx` | props mặc định, `children` |
| 2 | `Price.jsx` | điều kiện |
| 3 | `ProductImage.jsx` | điều kiện, thuộc tính |
| 4 | `ProductCard.jsx` | ghép component (cần bài 1–3) |
| 5 | `ProductGrid.jsx` | danh sách, `key` (cần bài 4) |
| 6 | `Section.jsx` | `children` |
| 7 | `src/App.jsx` | trang hoàn chỉnh (cần tất cả) |
| Thử thách | `VendorSections.jsx` | nhóm dữ liệu rồi render |

## Lỗi hay gặp

1. Tên component viết thường: `<productCard />` bị coi là thẻ HTML.
2. Dùng `{ }` sau `=>` trong `map` mà quên `return`: danh sách trống, không báo lỗi.
3. Quên destructuring: viết `function Card(product)` thì `product` là cả object props, phải là `function Card({ product })`.
4. Render thẳng một object: `{product}` báo "Objects are not valid as a React child". Phải lấy field: `{product.title}`.
5. Xuống dòng ngay sau `return` mà không có `(`: hàm trả về `undefined`.
6. Truyền số bằng chuỗi: `price="1000"` rồi cộng ra kết quả sai.
7. Trang trắng: mở Console (F12), dòng lỗi đỏ đầu tiên thường chỉ đúng file và dòng.

## Tự kiểm tra cuối tuần

Trả lời được mà không cần nhìn tài liệu:
- JSX khác HTML ở những điểm nào?
- Props là gì? Vì sao component con không được sửa props?
- Khi nào dùng `children` thay vì một props thường?
- `key` để làm gì? Vì sao không nên dùng index?
- `{0 && <p>A</p>}` hiện ra gì?
- So với `week2/app/main.js`, React đã làm thay bạn việc gì?

Xong hết thì tick tuần 3 trong `react-roadmap.md`.
