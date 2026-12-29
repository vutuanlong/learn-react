// MINI PROJECT TUẦN 2: fetch products.json, render bằng JS thuần, lọc theo vendor
// Chạy: npm run app  →  mở http://localhost:3000/app/
//
// Làm xong bai-tap.js trước (npm test đạt hết), vì file này dùng lại các hàm đó.
// Đây là lần cuối bạn tự tay "vẽ lại DOM". Từ tuần 3 React sẽ làm việc này thay bạn,
// nên hãy để ý: bạn phải tự gọi render() mỗi lần dữ liệu đổi. React tự động hoá đúng chỗ đó.

import { safeLoad, getVendors, filterByVendor } from "../bai-tap.js";
import { formatPrice } from "../utils/format.js";

// ---------- STATE: toàn bộ dữ liệu của trang nằm ở đây ----------
// Quy tắc: KHÔNG sửa state trực tiếp, luôn tạo object mới qua setState().
// (React tuần 4 có useState hoạt động gần giống hệt.)
let state = {
  products: [],
  selectedVendor: "all",
  loading: false,
  error: null,
};

const setState = (changes) => {
  state = { ...state, ...changes };
  render();
};

// ---------- Lấy các phần tử DOM ----------
const $grid = document.querySelector("#grid");
const $status = document.querySelector("#status");
const $count = document.querySelector("#count");
const $vendorSelect = document.querySelector("#vendor-select");
const $form = document.querySelector("#source-form");
const $url = document.querySelector("#source-url");

// ---------- Ví dụ mẫu: tạo 1 card từ 1 sản phẩm đã chuẩn hoá ----------
// Đã viết sẵn để bạn tham khảo cách dùng template literal sinh HTML.
const productCard = (p) => `
  <article class="card ${p.available ? "" : "sold-out"}">
    ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />` : `<div class="no-image">Chưa có ảnh</div>`}
    <div class="body">
      <h3>${p.title}</h3>
      <p class="vendor">${p.vendor}</p>
      <span class="price">${formatPrice(p.price)}</span>
      ${p.compareAtPrice ? `<span class="compare">${formatPrice(p.compareAtPrice)}</span>` : ""}
      ${p.available ? "" : `<div><span class="badge">Hết hàng</span></div>`}
    </div>
  </article>
`;

// ---------- RENDER: vẽ lại giao diện từ state ----------
const render = () => {
  // TODO 1. Trạng thái
  //   - loading → $status.textContent = "Đang tải..."
  //   - error   → hiện lỗi, thêm class "error" vào $status (classList.toggle)
  //   - còn lại → để trống

  // TODO 2. Ô chọn vendor
  //   - Dùng getVendors(state.products) để tạo các <option>, giữ option "Tất cả" ở đầu
  //   - Gán $vendorSelect.value = state.selectedVendor để không bị nhảy về "Tất cả"

  // TODO 3. Lưới sản phẩm
  //   - Dùng filterByVendor(state.products, state.selectedVendor)
  //   - map(productCard).join("") rồi gán vào $grid.innerHTML
  //   - Cập nhật $count, ví dụ: "Hiển thị 2 / 8 sản phẩm"
};

// ---------- Tải dữ liệu ----------
const load = async (url) => {
  // TODO 4.
  //   - setState: bật loading, xoá error
  //   - Gọi safeLoad(url) (nhớ await)
  //   - setState: tắt loading, lưu products và error, đặt lại selectedVendor = "all"
};

// ---------- Sự kiện ----------
// TODO 5. Khi đổi vendor ($vendorSelect, sự kiện "change") → setState({ selectedVendor: ... })

// TODO 6. Khi submit form ($form, sự kiện "submit"):
//   - e.preventDefault() để trang không reload
//   - Lấy URL từ $url.value.trim()
//   - Nếu là URL store thật (bắt đầu bằng "http") thì đi qua proxy để tránh lỗi CORS:
//       `/proxy?url=${encodeURIComponent(url)}`
//   - Gọi load(...)

// Tải lần đầu
load($url.value);

// ---------- THỬ THÁCH ----------
// a. Thêm checkbox "Chỉ hàng còn" vào index.html, lưu vào state.onlyAvailable và lọc thêm.
// b. Thêm ô tìm kiếm theo tên (sự kiện "input"). Tái sử dụng ý tưởng searchProducts ở tuần 1.
// c. Thử store Shopify thật: dán https://<tên-store>/products.json vào ô URL.
//    Một số store chặn hoặc giới hạn số lần gọi (lỗi 429): đó chính là lúc phần error của bạn phát huy tác dụng.
// d. Câu hỏi: vì sao render() vẽ lại TOÀN BỘ lưới mỗi lần đổi vendor? Có vấn đề gì nếu có 1000 sản phẩm?
//    (React giải quyết chuyện này thế nào là nội dung tuần 3–4.)
