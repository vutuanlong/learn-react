// Ngày 2–3: Promise, async/await, fetch, try/catch
// Chạy: npm run vd2
//
// Vì sao cần? Mọi dữ liệu thật trong React (sản phẩm, giỏ hàng, user...) đều đến từ API.
// Gọi API thì mất thời gian → JS không đứng chờ mà nhận về một Promise: "lời hứa sẽ có kết quả sau".

import { products } from "../week1/data.js";

// ---------- 1. Hàm giả lập API: trả về Promise sau `ms` mili giây ----------
const fakeApi = (data, ms = 500, shouldFail = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("Server lỗi 500"));
      else resolve(data);
    }, ms);
  });

// Promise có 3 trạng thái: pending (đang chờ) → fulfilled (thành công) hoặc rejected (thất bại)

// ---------- 2. Code KHÔNG chờ Promise ----------
console.log("A. bắt đầu");
const promise = fakeApi(products);
console.log("B. promise lúc này:", promise); // Promise { <pending> } — chưa có dữ liệu!
console.log("C. dòng này chạy luôn, không đợi");

// ---------- 3. Cách cũ: .then / .catch ----------
fakeApi(products, 300)
  .then((data) => data.filter((p) => p.available))
  .then((available) => console.log("D. [.then] còn hàng:", available.length))
  .catch((err) => console.log("lỗi:", err.message));

// ---------- 4. Cách hiện đại: async / await ----------
// - "await" = dừng HÀM NÀY lại chờ Promise xong, rồi lấy giá trị ra
// - Chỉ dùng await bên trong hàm "async" (hoặc ở cấp cao nhất của module)
// - Hàm async LUÔN trả về Promise
const getAvailableProducts = async () => {
  const data = await fakeApi(products, 600);
  return data.filter((p) => p.available);
};

const getProductById = async (id) => {
	const data = await fakeApi(products, 600);
	return data.find((p) => p.id === id) || (() => { throw new Error("Không tìm thấy"); })();
}

// ---------- 5. Bắt lỗi bằng try / catch / finally ----------
const loadWithError = async () => {
  let loading = true;
  try {
    console.log("E. đang tải... loading =", loading);
    await fakeApi(products, 400, true); // cố tình cho lỗi
    console.log("dòng này không bao giờ chạy");
  } catch (err) {
    console.log("F. [catch] bắt được lỗi:", err.message);
  } finally {
    loading = false; // luôn chạy dù thành công hay lỗi → hợp để tắt loading
    console.log("G. [finally] loading =", loading);
  }
};

// ---------- 6. Chạy song song bằng Promise.all ----------
const loadParallel = async () => {
  console.time("H. tuần tự");
  await fakeApi("a", 300);
  await fakeApi("b", 300);
  console.timeEnd("H. tuần tự"); // ~600ms

  console.time("I. song song");
  const [a, b] = await Promise.all([fakeApi("a", 300), fakeApi("b", 300)]);
  console.timeEnd("I. song song"); // ~300ms
  console.log("   kết quả:", a, b);
};

// ---------- 7. fetch thật ----------
// fetch có sẵn trong trình duyệt và Node 18+.
// Lưu ý quan trọng: fetch KHÔNG báo lỗi khi server trả 404/500!
// Nó chỉ lỗi khi mất mạng. Phải tự kiểm tra res.ok.
const fetchJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json(); // res.json() cũng trả về Promise
};

const tryRealFetch = async () => {
  const url = "https://jsonplaceholder.typicode.com/todos/1";
  try {
    const todo = await fetchJson(url);
    console.log("J. fetch thật OK:", todo.title);
  } catch (err) {
    console.log("J. fetch thật lỗi (có thể do không có mạng):", err.message);
  }
};

// ---------- Chạy lần lượt từng phần ----------
// Top-level await: được dùng await ngay ngoài hàm vì đây là module
await fakeApi(null, 350); // chờ phần 3 in xong cho dễ đọc
const available = await getAvailableProducts();
console.log("D2. [await] còn hàng:", available.map((p) => p.title));
await loadWithError();
await loadParallel();
await tryRealFetch();

// ---------- THỬ NGAY ----------
// 1. Bỏ chữ "await" ở dòng `const data = await fakeApi(...)` trong getAvailableProducts. Lỗi gì? Vì sao?
// 2. Viết hàm async getProductById(id): dùng fakeApi(products), trả về sản phẩm có id tương ứng,
//    nếu không có thì throw new Error("Không tìm thấy"). Gọi thử với id = 99 trong try/catch.
// 3. Đổi URL trong tryRealFetch thành ".../todos/999999". Có vào catch không? Vì sao?
