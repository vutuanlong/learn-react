// Module = 1 file. Mọi thứ trong file là "riêng tư", trừ khi bạn export.

// Named export: export nhiều thứ, import phải đúng tên
export const formatPrice = (price) => price.toLocaleString("vi-VN") + "đ";

export const slugify = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // bỏ dấu tiếng Việt
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Biến này KHÔNG export → file khác không dùng được
const CURRENCY = "VND";
export const currencyLabel = () => `Đơn vị: ${CURRENCY}`;
