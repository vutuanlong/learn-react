// File tự chấm bài, không cần sửa. Chạy: npm test
// Cách hoạt động: dùng Vite đọc file .jsx, render component ra chuỗi HTML rồi so sánh.
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  logLevel: "silent",
  optimizeDeps: { noDiscovery: true },
});

let pass = 0;
let fail = 0;
const test = (name, fn) => {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    pass++;
  } catch (e) {
    console.log(`  ❌ ${name}\n     ${e.message.split("\n")[0]}`);
    fail++;
  }
};

// Bài viết sai cú pháp thì chỉ bài đó hỏng, các bài khác vẫn chấm được
const load = async (path) => {
  try {
    return (await vite.ssrLoadModule(path)).default;
  } catch (e) {
    // Lỗi cú pháp: lấy đúng file:dòng:cột và lý do từ thông báo của Vite
    const text = e.message.replace(/\x1b\[\d+m/g, "");
    const where = text.match(/[\w./\\:-]+\.jsx?:\d+:\d+/)?.[0] ?? path;
    const why = text.match(/\[PARSE_ERROR\]\s*(?:Error:\s*)?(.*)/)?.[1] ?? text.split("\n")[0];
    return () => { throw new Error(`lỗi ở ${where}: ${why}`); };
  }
};

const html = (Component, props, ...children) => {
  const out = renderToStaticMarkup(h(Component, props, ...children));
  assert.ok(out, "component chưa trả về gì");
  return out;
};
const same = (actual, expected) =>
  assert.ok(actual === expected, `cần: ${expected} | nhận: ${actual}`);
const has = (out, part) => assert.ok(out.includes(part), `thiếu ${part} | nhận: ${out.slice(0, 200)}`);
const hasNot = (out, part) => assert.ok(!out.includes(part), `không được có ${part}`);
const count = (out, part) => out.split(part).length - 1;

// React báo thiếu key qua console.error: gom lại để chấm thay vì in ra
const warnings = [];
console.error = (...args) => warnings.push(args.join(" "));

const { products } = await vite.ssrLoadModule("/src/data/products.js");
const snapshot = JSON.stringify(products);
const [Badge, Price, ProductImage, ProductCard, ProductGrid, Section, VendorSections] = await Promise.all(
  ["Badge", "Price", "ProductImage", "ProductCard", "ProductGrid", "Section", "VendorSections"]
    .map((n) => load(`/src/components/${n}.jsx`))
);
const App = await load("/src/App.jsx");
const byId = (id) => products.find((p) => p.id === id);

console.log("\nBài 1: Badge");
test("tone danger", () => same(html(Badge, { tone: "danger" }, "Hết hàng"), '<span class="badge badge-danger">Hết hàng</span>'));
test("tone mặc định là neutral", () => same(html(Badge, null, "Mới"), '<span class="badge badge-neutral">Mới</span>'));

console.log("\nBài 2: Price");
const plain = '<p class="price">199.000đ</p>';
test("có giảm giá", () => same(html(Price, { price: 199000, compareAtPrice: 249000 }).replace(/\s+(?=<s )/, ""), '<p class="price">199.000đ<s class="compare">249.000đ</s></p>'));
test("compareAtPrice null → chỉ giá bán", () => same(html(Price, { price: 199000, compareAtPrice: null }), plain));
test("compareAtPrice bằng giá bán → chỉ giá bán", () => same(html(Price, { price: 199000, compareAtPrice: 199000 }), plain));
test("compareAtPrice = 0 → không in ra số 0", () => same(html(Price, { price: 199000, compareAtPrice: 0 }), plain));

console.log("\nBài 3: ProductImage");
test("có ảnh", () => {
  const out = html(ProductImage, { src: "https://a.co/1.png", alt: "Áo thun" });
  has(out, "<img");
  has(out, 'src="https://a.co/1.png"');
  has(out, 'alt="Áo thun"');
});
test("không có ảnh", () => same(html(ProductImage, { src: null, alt: "Áo polo" }), '<div class="no-image">Chưa có ảnh</div>'));

console.log("\nBài 4: ProductCard");
test("còn hàng: tên, vendor, giá, ảnh", () => {
  const out = html(ProductCard, { product: byId(1001) });
  has(out, '<article class="card">');
  has(out, "<h3>Áo thun basic</h3>");
  has(out, '<p class="vendor">Smind</p>');
  has(out, "199.000đ");
  has(out, "249.000đ");
  has(out, 'alt="Áo thun basic"');
});
test("còn hàng: không có nhãn Hết hàng", () => hasNot(html(ProductCard, { product: byId(1001) }), "Hết hàng"));
test("hết hàng: class sold-out và nhãn", () => {
  const out = html(ProductCard, { product: byId(1003) });
  has(out, '<article class="card sold-out">');
  has(out, '<span class="badge badge-danger">Hết hàng</span>');
});
test("không có ảnh: hiện khung thay thế", () => has(html(ProductCard, { product: byId(1006) }), "Chưa có ảnh"));

console.log("\nBài 5: ProductGrid");
test("đủ 8 sản phẩm trong ul.grid", () => {
  const out = html(ProductGrid, { products });
  has(out, '<ul class="grid">');
  const li = (out.match(/<li[ >]/g) ?? []).length; // không đếm nhầm thẻ <link>
  assert.equal(li, 8, `cần 8 <li>, nhận ${li}`);
  assert.equal(count(out, "<article"), 8, `cần 8 ProductCard, nhận ${count(out, "<article")}`);
});
test("mảng rỗng → thông báo", () => same(html(ProductGrid, { products: [] }), '<p class="empty">Không có sản phẩm nào</p>'));
test("<li> có key là product.id", () => {
  const items = [];
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node?.props) return;
    if (node.type === "li") items.push(node);
    walk(node.props.children);
  };
  walk(ProductGrid({ products }));
  assert.ok(items.length, "chưa có <li> nào");
  items.forEach((li, i) => assert.equal(li.key, String(products[i].id), `<li> thứ ${i + 1} cần key ${products[i].id}, nhận ${li.key}`));
});

console.log("\nBài 6: Section");
test("tiêu đề và children", () => same(html(Section, { title: "Khuyến mãi" }, h("p", null, "Nội dung")), '<section class="section"><h2>Khuyến mãi</h2><p>Nội dung</p></section>'));

console.log("\nBài 7: App");
test("mục Đang giảm giá có đúng 2 sản phẩm", () => {
  const part = html(App).split("<section").find((s) => s.includes("<h2>Đang giảm giá</h2>"));
  assert.ok(part, "chưa có Section Đang giảm giá");
  assert.equal(count(part, "<article"), 2, `cần 2 sản phẩm, nhận ${count(part, "<article")}`);
  has(part, "Áo thun basic");
  has(part, "Mũ lưỡi trai");
});
test("mục Tất cả sản phẩm có đủ 8", () => {
  const part = html(App).split("<section").find((s) => s.includes("<h2>Tất cả sản phẩm</h2>"));
  assert.ok(part, "chưa có Section Tất cả sản phẩm");
  assert.equal(count(part, "<article"), 8, `cần 8 sản phẩm, nhận ${count(part, "<article")}`);
});

const required = fail;

console.log("\nThử thách (không bắt buộc): VendorSections");
test("mỗi vendor một Section, đúng thứ tự và số lượng", () => {
  const titles = [...html(VendorSections, { products }).matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1]);
  same(titles.join(", "), "Smind (3), Levis (2), Nike (2), Adidas (1)");
});

console.log("\nKiểm tra chung");
test("không sửa mảng products gốc", () => assert.equal(JSON.stringify(products), snapshot, "products đã bị thay đổi"));
test("React không cảnh báo gì", () => assert.equal(warnings.length, 0, `React báo: ${warnings[0]}`));

console.log(`\nKết quả: ${pass} đạt, ${fail} chưa đạt\n`);
if (required === 0) console.log("🎉 Xong bài 1–7! Chạy `npm run dev` để xem trang của bạn.\n");
await vite.close();
