// Ngày 4: Immutability (bất biến): copy rồi sửa, KHÔNG sửa trực tiếp
// Chạy: npm run vd3
//
// Vì sao cần? React so sánh state cũ và mới bằng ===.
// Nếu bạn sửa trực tiếp, object vẫn là cái cũ → React nghĩ "không có gì đổi" → KHÔNG render lại.

// ---------- 1. Vấn đề: sửa trực tiếp ----------
const original = { id: 1, title: "Áo thun", price: 199000 };
const mutated = original;      // KHÔNG phải copy, chỉ là 2 cái tên cho cùng 1 object
mutated.price = 150000;
console.log("1. bản gốc bị đổi theo:", original.price);      // 150000 😱
console.log("   mutated === original:", mutated === original); // true → React không thấy thay đổi

// ---------- 2. Cách đúng: tạo object mới ----------
const product = { id: 1, title: "Áo thun", price: 199000 };
const updated = { ...product, price: 150000 };
console.log("2. gốc:", product.price, "| mới:", updated.price, "| khác object:", updated !== product);

// ---------- 3. Bảng "đổi" từ cách sửa trực tiếp sang cách bất biến ----------
const cart = [
  { productId: 1, qty: 2 },
  { productId: 5, qty: 1 },
];

// THÊM:  cart.push(x)                 →  [...cart, x]
const added = [...cart, { productId: 3, qty: 1 }];

// XOÁ:   cart.splice(i, 1)            →  filter
const removed = cart.filter((item) => item.productId !== 5);

// SỬA:   cart[0].qty = 9              →  map + spread
const edited = cart.map((item) => (item.productId === 1 ? { ...item, qty: 9 } : item));

// SẮP XẾP: cart.sort() sửa mảng gốc  →  copy trước, hoặc dùng toSorted() (ES2023)
const sorted = [...cart].sort((a, b) => b.qty - a.qty);
const sorted2 = cart.toSorted((a, b) => b.qty - a.qty);

// ĐẢO:   cart.reverse()               →  toReversed()
const reversed = cart.toReversed();

console.log("3. added:", added.length, "| removed:", removed.length, "| edited:", edited[0].qty);
console.log("   sorted:", sorted.map((i) => i.productId), sorted2.map((i) => i.productId), "| reversed:", reversed.map((i) => i.productId));
console.log("   cart gốc vẫn nguyên:", JSON.stringify(cart));

// ---------- 4. Object lồng nhau: phải copy TỪNG TẦNG ----------
const p = {
  id: 1,
  title: "Áo thun",
  seo: { title: "Áo thun basic", description: "..." },
  tags: ["ao"],
};

// SAI: spread chỉ copy 1 tầng, p2.seo vẫn là p.seo
const wrong = { ...p };
wrong.seo.title = "ĐÃ BỊ SỬA";
console.log("4. sai, p.seo.title bị đổi:", p.seo.title);
p.seo.title = "Áo thun basic"; // trả lại

// ĐÚNG: spread ở mọi tầng mình đi qua
const right = {
  ...p,
  seo: { ...p.seo, title: "Áo thun mới" },
  tags: [...p.tags, "sale"],
};
console.log("   đúng, p giữ nguyên:", p.seo.title, p.tags, "| right:", right.seo.title, right.tags);

// ---------- 5. structuredClone: deep copy toàn bộ ----------
// Dùng khi cần copy sâu hẳn. Nhưng trong React thường KHÔNG cần,
// vì copy cả những phần không đổi là lãng phí (và làm React render thừa).
const deep = structuredClone(p);
deep.seo.title = "khác";
console.log("5. structuredClone:", p.seo.title, "vs", deep.seo.title);

// ---------- 6. Object.freeze: bắt lỗi sửa nhầm ----------
const frozen = Object.freeze({ price: 100 });
try {
  frozen.price = 1; // trong module (luôn strict mode) sẽ báo lỗi
} catch (err) {
  console.log("6. freeze:", err.message);
}

// ---------- THỬ NGAY ----------
// 1. Viết removeTag(product, tag): trả về product mới không còn tag đó
// 2. Viết renameSeoTitle(product, newTitle) cho object p ở trên, kiểm tra p không bị đổi
// 3. Thử cart.sort() rồi in cart ra xem có bị đổi không

const removeTag = (p, tag) => ({
	...p,
	tags: p.tags.filter((t) => t !== tag),
});