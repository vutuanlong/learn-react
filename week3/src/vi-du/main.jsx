// Trang ví dụ: npm run dev → mở http://localhost:5173/vi-du.html
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../style.css";
import JsxDemo from "./01-jsx.jsx";
import PropsDemo from "./02-component-props.jsx";
import ChildrenListDemo from "./03-children-list.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <main>
      <h1>Ví dụ tuần 3</h1>
      <JsxDemo />
      <PropsDemo />
      <ChildrenListDemo />
    </main>
  </StrictMode>
);
