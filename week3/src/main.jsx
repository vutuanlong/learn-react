// Điểm khởi đầu: tìm <div id="root"> trong index.html rồi giao cho React quản lý.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  // StrictMode: chế độ kiểm tra kỹ hơn khi đang phát triển, không ảnh hưởng bản build
  <StrictMode>
    <App />
  </StrictMode>
);
