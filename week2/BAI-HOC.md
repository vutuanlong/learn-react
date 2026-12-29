# Tuần 2: Module, bất đồng bộ, bất biến

> Vì sao học cái này trước React?
> - **import/export**: mỗi component React là một file, và các file nối với nhau bằng import.
> - **async/await + fetch**: mọi dữ liệu thật (sản phẩm, giỏ hàng) đều đến từ API.
> - **Immutability**: React chỉ render lại khi state là **object mới**. Sửa trực tiếp là lỗi số 1 của người mới học React.

## Lịch học gợi ý (1–2 giờ/ngày)

| Ngày | Nội dung | File |
|------|----------|------|
| 1 | `import` / `export` | `01-import-export.js`, thư mục `utils/` |
| 2 | Promise, `async`/`await`, `try/catch` | `02-async-await.js` phần 1–6 |
| 3 | `fetch`, đọc dữ liệu Shopify | `02-async-await.js` phần 7, `app/products.json` |
| 4 | Immutability | `03-immutability.js` |
| 5 | Bài tập | `bai-tap.js`, chạy `npm test` |
| 6 | Mini project | `app/main.js`, chạy `npm run app` |
| 7 | Ôn lại, làm thử thách | phần cuối `bai-tap.js` và `app/main.js` |

**Cách học:** như tuần 1. Chạy từng ví dụ (`npm run vd1`, `vd2`, `vd3`), đọc comment, rồi **sửa thử** theo mục "THỬ NGAY" ở cuối mỗi file.

---

## 1. `import` / `export`

```js
// utils/format.js
export const formatPrice = (n) => ...;    // named export (bao nhiêu cũng được)
export default function createCart() {}   // default export (tối đa 1)

// file khác
import createCart, { formatPrice } from "./utils/format.js";
import { formatPrice as fmt } from "./utils/format.js";  // đổi tên
import * as format from "./utils/format.js";              // gom hết vào 1 object
```

| | Named export | Default export |
|---|---|---|
| Số lượng mỗi file | nhiều | tối đa 1 |
| Khi import | phải có `{}`, đúng tên | không có `{}`, đặt tên tuỳ ý |
| Trong React | hook, hàm tiện ích | thường là component chính của file |

- Đường dẫn file mình viết: bắt đầu bằng `./` hoặc `../`. Thư viện: chỉ ghi tên (`"react"`).
- Node thuần phải ghi đuôi `.js`. Vite (tuần 3) cho phép bỏ.
- Trình duyệt cần `<script type="module">` thì mới hiểu `import`.

## 2. Promise và `async` / `await`

Promise là "lời hứa sẽ có kết quả sau". Có 3 trạng thái: **pending** → **fulfilled** (thành công) hoặc **rejected** (lỗi).

```js
// Cách cũ
fetchProducts().then((data) => ...).catch((err) => ...);

// Cách hiện đại, đọc như code bình thường
const load = async () => {
  try {
    const data = await fetchProducts();   // chờ xong mới chạy dòng sau
    return data;
  } catch (err) {
    console.log(err.message);             // bắt cả lỗi mạng lẫn lỗi do mình throw
  } finally {
    // luôn chạy, hợp để tắt loading
  }
};
```

- `await` chỉ dùng trong hàm `async` (hoặc ở cấp cao nhất của module).
- Hàm `async` **luôn trả về Promise**, kể cả khi bạn `return 5`.
- Nhiều việc độc lập thì chạy song song: `await Promise.all([a(), b()])`.

## 3. `fetch`

```js
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);   // ← BẮT BUỘC
const data = await res.json();
```

> **Bẫy lớn nhất:** `fetch` **không** báo lỗi khi server trả 404 hay 500. Nó chỉ báo lỗi khi mất mạng.
> Luôn tự kiểm tra `res.ok`.

### Dữ liệu `/products.json` của Shopify

Store Shopify nào cũng có `https://<store>/products.json`. Mỗi sản phẩm có dạng (rút gọn):

```json
{
  "id": 1001, "title": "Áo thun basic", "handle": "ao-thun-basic", "vendor": "Smind",
  "tags": ["ao", "sale"],
  "variants": [{ "title": "S", "price": "199000.00", "compare_at_price": "249000.00", "available": true }],
  "images": [{ "src": "https://..." }]
}
```

Chú ý: **giá là chuỗi**, giá và tình trạng còn hàng nằm trong **variants**, ảnh có thể là mảng rỗng.
Vì vậy ta luôn "chuẩn hoá" dữ liệu về dạng gọn trước khi hiển thị (bài 5).

Hai cú pháp giúp đọc dữ liệu có thể thiếu:

```js
product.images[0]?.src        // ?. : nếu images[0] là undefined thì trả undefined, không báo lỗi
value ?? null                 // ?? : nếu value là null/undefined thì lấy null
```

## 4. Immutability (bất biến)

React so sánh state cũ và mới bằng `===`. Sửa trực tiếp thì object vẫn là cái cũ, nên React **không render lại**.

| Muốn | Đừng viết (sửa gốc) | Hãy viết (tạo mới) |
|------|---------------------|--------------------|
| Thêm | `arr.push(x)` | `[...arr, x]` |
| Xoá | `arr.splice(i, 1)` | `arr.filter(...)` |
| Sửa 1 phần tử | `arr[i].qty = 2` | `arr.map(x => x.id === id ? { ...x, qty: 2 } : x)` |
| Sắp xếp | `arr.sort()` | `arr.toSorted()` hoặc `[...arr].sort()` |
| Đảo | `arr.reverse()` | `arr.toReversed()` |
| Sửa field object | `obj.price = 1` | `{ ...obj, price: 1 }` |
| Sửa object lồng | `obj.seo.title = "x"` | `{ ...obj, seo: { ...obj.seo, title: "x" } }` |

Nhớ: spread chỉ copy **1 tầng**. Đi sâu tầng nào thì spread tầng đó.

---

## Bài tập

1. `npm test`: làm 9 bài trong `bai-tap.js` (immutability, chuẩn hoá dữ liệu Shopify, async), cộng 1 thử thách.
2. `npm run app` rồi mở http://localhost:3000/app/ : hoàn thành 6 TODO trong `app/main.js` để
   - tải `products.json` (mẫu có sẵn hoặc của store Shopify thật),
   - render lưới sản phẩm bằng JS thuần,
   - lọc theo vendor bằng ô chọn,
   - hiển thị trạng thái đang tải và lỗi.

`app/main.js` dùng lại hàm trong `bai-tap.js`, nên làm phần 1 trước.

## Lỗi hay gặp

1. Quên `await`: nhận về `Promise { <pending> }` thay vì dữ liệu.
2. Quên kiểm tra `res.ok`: lỗi 404 bị bỏ qua, rồi vỡ ở chỗ khác khó hiểu.
3. Dùng `await` trong `forEach`: không chờ được. Dùng `for...of` hoặc `Promise.all` + `map`.
4. Gọi tuần tự những request độc lập: chậm gấp nhiều lần so với `Promise.all`.
5. `arr.sort()` hay `arr.reverse()` sửa luôn mảng gốc.
6. Spread object nhưng quên spread mảng/object lồng bên trong.
7. Mở `index.html` bằng cách nhấp đúp (file://): import và fetch đều bị chặn. Phải chạy qua server.

## Tự kiểm tra cuối tuần

Trả lời được mà không cần nhìn tài liệu:
- Named export và default export khác nhau thế nào? Import mỗi loại ra sao?
- Hàm `async` trả về gì?
- Vì sao `fetch` trả 404 mà không vào `catch`? Xử lý thế nào?
- `Promise.all` dùng khi nào?
- Viết code đổi `qty` của 1 món trong giỏ mà không sửa mảng gốc.
- Vì sao React cần dữ liệu bất biến?
