import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const types = {
  html:"text/html", css:"text/css", js:"text/javascript", svg:"image/svg+xml",
  webp:"image/webp", png:"image/png", pdf:"application/pdf", woff2:"font/woff2"
};
const port = Number(process.env.PORT || 4173);

createServer(async (req,res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const isPortfolio = /^\/(?:v[12]\/?)?$/i.test(url.pathname);
    const path = isPortfolio ? "/index.html" : url.pathname;
    if (!/^\/(index\.html|assets\/(fonts\/)?[a-zA-Z0-9.-]+)$/.test(path)) throw Error();
    const file = await readFile(new URL("." + path, import.meta.url));
    if (path === "/index.html") res.setHeader("Cache-Control", "no-cache");
    res.writeHead(200, {"Content-Type":types[path.split(".").pop()] || "application/octet-stream"});
    res.end(file);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(port,"127.0.0.1",() => console.log(`http://127.0.0.1:${port}`));
