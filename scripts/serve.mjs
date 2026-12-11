// Minimal static server for out/ (trailing-slash routes, 404.html fallback).
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "out");
const port = Number(process.argv[2] ?? process.env.PORT ?? 4321);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".webmanifest": "application/manifest+json",
};

async function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const p = join(root, clean);
  try {
    const s = await stat(p);
    if (s.isDirectory()) {
      const idx = join(p, "index.html");
      await stat(idx);
      return { file: idx, status: 200, redirect: !urlPath.endsWith("/") ? `${urlPath}/` : null };
    }
    return { file: p, status: 200 };
  } catch {
    return { file: join(root, "404.html"), status: 404 };
  }
}

createServer(async (req, res) => {
  const r = await resolve(req.url ?? "/");
  if (r.redirect) {
    res.writeHead(308, { Location: r.redirect });
    return res.end();
  }
  try {
    const body = await readFile(r.file);
    res.writeHead(r.status, { "Content-Type": types[extname(r.file)] ?? "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(body);
  } catch {
    res.writeHead(500);
    res.end("error");
  }
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
