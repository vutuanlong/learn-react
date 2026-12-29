// "Barrel file": gom export từ nhiều file về 1 chỗ để import gọn hơn.
// Thay vì import từ "./utils/format.js" và "./utils/cart.js" riêng lẻ,
// có thể viết: import { formatPrice, MAX_QTY } from "./utils/index.js"
export * from "./format.js";
export { default as createCart, MAX_QTY } from "./cart.js";
