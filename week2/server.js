// Server tĩnh siêu nhỏ để chạy app trên trình duyệt. Không cần sửa.
// Chạy: npm run app  →  mở http://localhost:3000/app/
//
// Vì sao cần server? Mở file index.html trực tiếp (file://) thì trình duyệt
// chặn cả `import` lẫn `fetch`. Phải chạy qua http://.
//
// Có thêm đường /proxy?url=... để lấy /products.json của store Shopify thật
// (trình duyệt thường bị CORS chặn khi gọi thẳng sang domain khác).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const ROOT = import.meta.dirname;
const PORT = 3000;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === "/proxy") {
    const target = url.searchParams.get("url") ?? "";
    if (!/^https:\/\/[^/]+\/products\.json(\?.*)?$/.test(target)) {
      res.writeHead(400).end("Chỉ hỗ trợ https://<store>/products.json");
      return;
    }
    try {
      const r = await fetch(target, { headers: { accept: "application/json" } });
      res.writeHead(r.status, { "content-type": "application/json" }).end(await r.text());
    } catch (err) {
      res.writeHead(502).end(err.message);
    }
    return;
  }

  let path = decodeURIComponent(url.pathname);
  if (path.endsWith("/")) path += "index.html";
  const file = normalize(join(ROOT, path));
  if (!file.startsWith(ROOT)) return res.writeHead(403).end();

  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "text/plain" }).end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
});

server.listen(PORT, () => console.log(`Mở http://localhost:${PORT}/app/  (Ctrl+C để dừng)`));
