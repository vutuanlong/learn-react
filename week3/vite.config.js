import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()], // giúp Vite hiểu JSX và tự cập nhật trang khi bạn lưu file
});
