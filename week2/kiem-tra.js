// File tự chấm bài, không cần sửa. Chạy: npm test
import assert from "node:assert/strict";
import shopify from "./app/products.json" with { type: "json" };
import * as bt from "./bai-tap.js";

let pass = 0;
let fail = 0;

// test hỗ trợ cả hàm thường lẫn hàm async
const test = async (name, fn) => {
  try {
    await fn();
    console.log(`  ✅ ${name}`);
    pass++;
  } catch (e) {
    console.log(`  ❌ ${name}\n     ${e.message.split("\n")[0]}`);
    fail++;
  }
};

const raw = shopify.products;
const rawSnapshot = JSON.stringify(raw);

// fetch giả: trả về giống fetch thật (có ok, status, json())
const fakeFetch = (body, { status = 200 } = {}) => {
  const calls = [];
  const fn = async (url) => {
    calls.push(url);
    return { ok: status >= 200 && status < 300, status, json: async () => structuredClone(body) };
  };
  fn.calls = calls;
  return fn;
};
const brokenFetch = async () => { throw new Error("Failed to fetch"); };

// ---------------- PHẦN A ----------------
console.log("\nBài 1: updatePrice");
const list = [{ id: 1, price: 100 }, { id: 2, price: 200 }];
await test("đổi đúng giá", () => assert.deepEqual(bt.updatePrice(list, 2, 150), [{ id: 1, price: 100 }, { id: 2, price: 150 }]));
await test("không sửa mảng gốc", () => {
  const out = bt.updatePrice(list, 2, 150);
  assert.ok(Array.isArray(out), "hàm chưa trả về mảng");
  assert.equal(list[1].price, 200);
  assert.notEqual(out[1], list[1], "món bị đổi phải là object mới");
});
await test("món không đổi giữ nguyên object cũ", () => assert.equal(bt.updatePrice(list, 2, 150)[0], list[0]));

console.log("\nBài 2: removeFromCart");
const cart = [{ productId: 1, qty: 2 }, { productId: 5, qty: 1 }];
await test("xoá đúng món", () => assert.deepEqual(bt.removeFromCart(cart, 5), [{ productId: 1, qty: 2 }]));
await test("id không có → giữ nguyên nội dung", () => assert.deepEqual(bt.removeFromCart(cart, 99), cart));
await test("không sửa cart gốc", () => {
  assert.ok(Array.isArray(bt.removeFromCart(cart, 5)), "hàm chưa trả về mảng");
  assert.equal(cart.length, 2);
});

console.log("\nBài 3: setQty");
await test("cập nhật qty", () => assert.deepEqual(bt.setQty(cart, 1, 5), [{ productId: 1, qty: 5 }, { productId: 5, qty: 1 }]));
await test("qty = 0 → xoá", () => assert.deepEqual(bt.setQty(cart, 1, 0), [{ productId: 5, qty: 1 }]));
await test("qty âm → xoá", () => assert.deepEqual(bt.setQty(cart, 5, -1), [{ productId: 1, qty: 2 }]));
await test("không sửa cart gốc", () => {
  assert.ok(Array.isArray(bt.setQty(cart, 1, 5)), "hàm chưa trả về mảng");
  assert.deepEqual(cart, [{ productId: 1, qty: 2 }, { productId: 5, qty: 1 }]);
});

console.log("\nBài 4: toggleTag");
const tagged = { id: 1, tags: ["ao"] };
await test("thêm tag", () => assert.deepEqual(bt.toggleTag(tagged, "sale"), { id: 1, tags: ["ao", "sale"] }));
await test("bỏ tag", () => assert.deepEqual(bt.toggleTag({ id: 1, tags: ["ao", "sale"] }, "ao"), { id: 1, tags: ["sale"] }));
await test("không sửa object và mảng tags gốc", () => {
  const out = bt.toggleTag(tagged, "sale");
  assert.ok(out && out.tags, "hàm chưa trả về product");
  assert.deepEqual(tagged.tags, ["ao"]);
  assert.notEqual(out.tags, tagged.tags, "tags phải là mảng mới");
});

// ---------------- PHẦN B ----------------
console.log("\nBài 5: normalizeProduct");
await test("chuẩn hoá đúng", () =>
  assert.deepEqual(bt.normalizeProduct(raw[0]), {
    id: 1001, title: "Áo thun basic", handle: "ao-thun-basic", vendor: "Smind",
    price: 199000, compareAtPrice: 249000, available: true,
    image: "https://placehold.co/400x400?text=%C3%81o%20thun%20basic",
  }));
await test("compareAtPrice null → null", () => assert.equal(bt.normalizeProduct(raw[1])?.compareAtPrice, null));
await test("mọi variant hết hàng → available false", () => assert.equal(bt.normalizeProduct(raw[2])?.available, false));
await test("không có ảnh → image null", () => assert.equal(bt.normalizeProduct(raw[5])?.image, null));
await test("price là số, không phải chuỗi", () => assert.equal(typeof bt.normalizeProduct(raw[4])?.price, "number"));

console.log("\nBài 6: loadProducts");
await test("tải và chuẩn hoá", async () => {
  const f = fakeFetch(shopify);
  const out = await bt.loadProducts("/products.json", f);
  assert.deepEqual(f.calls, ["/products.json"], "phải gọi fetchFn đúng url");
  assert.equal(out.length, 8);
  assert.equal(out[4].price, 1890000);
});
await test("HTTP 404 → throw Error('HTTP 404')", async () => {
  await assert.rejects(bt.loadProducts("/x", fakeFetch({}, { status: 404 })), { message: "HTTP 404" });
});
await test("hàm trả về Promise (là async)", () => {
  const r = bt.loadProducts("/products.json", fakeFetch(shopify));
  assert.ok(r instanceof Promise);
  return r.catch(() => {});
});

console.log("\nBài 7: safeLoad");
await test("thành công", async () => {
  const r = await bt.safeLoad("/products.json", fakeFetch(shopify));
  assert.equal(r?.error, null);
  assert.equal(r?.products.length, 8);
});
await test("lỗi HTTP → không throw, trả error", async () =>
  assert.deepEqual(await bt.safeLoad("/x", fakeFetch({}, { status: 500 })), { products: [], error: "HTTP 500" }));
await test("mất mạng → không throw, trả error", async () =>
  assert.deepEqual(await bt.safeLoad("/x", brokenFetch), { products: [], error: "Failed to fetch" }));

// ---------------- PHẦN C ----------------
const normalized = raw.map((p) => ({ id: p.id, vendor: p.vendor }));
console.log("\nBài 8: getVendors");
await test("không trùng, A→Z", () => assert.deepEqual(bt.getVendors(normalized), ["Adidas", "Levis", "Nike", "Smind"]));
await test("mảng rỗng → []", () => assert.deepEqual(bt.getVendors([]), []));

console.log("\nBài 9: filterByVendor");
await test("lọc Nike", () => assert.deepEqual(bt.filterByVendor(normalized, "Nike")?.map((p) => p.id), [1004, 1005]));
await test('"all" → tất cả', () => assert.equal(bt.filterByVendor(normalized, "all")?.length, 8));
await test('"" → tất cả', () => assert.equal(bt.filterByVendor(normalized, "")?.length, 8));

console.log("\nThử thách: loadAllPages");
await test("gọi song song, gộp đúng thứ tự", async () => {
  const calls = [];
  const delays = { 1: 60, 2: 10, 3: 30 }; // trang 1 về chậm nhất
  const f = async (url) => {
    calls.push(url);
    const page = Number(new URL(url, "http://x").searchParams.get("page"));
    await new Promise((r) => setTimeout(r, delays[page]));
    return { ok: true, status: 200, json: async () => ({ products: [raw[page - 1]] }) };
  };
  const start = Date.now();
  const out = await bt.loadAllPages("/products.json", 3, f);
  assert.deepEqual(calls, ["/products.json?page=1", "/products.json?page=2", "/products.json?page=3"]);
  assert.deepEqual(out.map((p) => p.id), [1001, 1002, 1003]);
  assert.ok(Date.now() - start < 95, "có vẻ đang chạy tuần tự, hãy dùng Promise.all");
});

console.log("\nKiểm tra chung");
await test("không sửa dữ liệu Shopify gốc", () => {
  assert.ok(bt.normalizeProduct(raw[0]), "hàm chưa làm");
  raw.forEach((p) => bt.normalizeProduct(p));
  assert.equal(JSON.stringify(raw), rawSnapshot);
});

console.log(`\nKết quả: ${pass} đạt, ${fail} chưa đạt\n`);
if (fail === 0) console.log("🎉 Xong phần bài tập! Giờ chạy `npm run app` để làm mini project.\n");
