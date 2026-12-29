// Default export: mỗi file tối đa 1 cái, import đặt tên gì cũng được.
// Trong React, mỗi component thường là 1 default export: export default function ProductCard() {}

const createCart = () => ({ items: [], createdAt: new Date().toISOString() });

export default createCart;

// Một file có thể vừa có default vừa có named export
export const MAX_QTY = 10;
