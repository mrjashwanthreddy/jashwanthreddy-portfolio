import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const types = {
  html:"text/html", css:"text/css", js:"text/javascript", svg:"image/svg+xml",
  webp:"image/webp", png:"image/png", pdf:"application/pdf", woff2:"font/woff2"
};
createServer(async (req,res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname === "/" ? "/index.html" : url.pathname;
    if (!/^\/(index\.html|style\.css|views\.css|links\.js|theme\.js|music\.js|app\.js|assets\/(fonts\/)?[a-zA-Z0-9.-]+)$/.test(path)) throw Error();
    const file = await readFile(new URL("." + path, import.meta.url));
    res.writeHead(200, {"Content-Type":types[path.split(".").pop()] || "application/octet-stream"});
    res.end(file);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(4173,"127.0.0.1",() => console.log("http://127.0.0.1:4173"));
