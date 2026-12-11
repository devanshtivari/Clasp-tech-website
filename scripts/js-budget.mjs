// First-load JS per route: sums gzipped size of every <script src> in out/<route>/index.html.
// Usage: node scripts/js-budget.mjs  (after npm run build)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const OUT = "out";
const BUDGET = 160 * 1024;
const OWN_BUDGET = 30 * 1024;
// Chunks holding our own client code, recognised by strings that only our code contains.
// Everything else is Next.js / React runtime.
const OWN_MARKERS = ["Quick contact", "site-menu", "data-swap", "pricing_calc_change", "book_visit_submit", "refer_submit", "whatsapp_click", "data-filter", "Show plan"];

function htmlFiles(dir, base = "") {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name === "_next") continue;
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p, `${base}/${name}`));
    else if (name === "index.html") out.push({ route: base || "/", file: p });
  }
  return out;
}

const fwCache = new Map();
function isFramework(src) {
  if (!fwCache.has(src)) {
    const p = join(OUT, src.replace(/^\//, "").split("?")[0]);
    const text = existsSync(p) ? readFileSync(p, "utf8") : "";
    fwCache.set(src, !OWN_MARKERS.some((m) => text.includes(m)));
  }
  return fwCache.get(src);
}

const cache = new Map();
function gz(src) {
  if (!cache.has(src)) {
    const p = join(OUT, src.replace(/^\//, "").split("?")[0]);
    cache.set(src, existsSync(p) ? gzipSync(readFileSync(p)).length : 0);
  }
  return cache.get(src);
}

let fail = false;
const rows = [];
for (const { route, file } of htmlFiles(OUT)) {
  const html = readFileSync(file, "utf8");
  // noModule scripts (legacy polyfills) are never loaded by modern browsers.
  const tags = [...html.matchAll(/<script([^>]+)>/g)].map((m) => m[1]).filter((a) => /src="/.test(a) && !/nomodule/i.test(a));
  const srcs = [...new Set(tags.map((a) => a.match(/src="([^"]+)"/)[1]))];
  const total = srcs.reduce((n, s) => n + gz(s), 0);
  const own = srcs.filter((s) => !isFramework(s)).reduce((n, s) => n + gz(s), 0);
  const inline = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].reduce((n, m) => n + gzipSync(m[1]).length, 0);
  if (total > BUDGET || own > OWN_BUDGET) fail = true;
  rows.push({ route, totalKb: (total / 1024).toFixed(1), ownKb: (own / 1024).toFixed(1), inlineKb: (inline / 1024).toFixed(1), scripts: srcs.length });
}
rows.sort((a, b) => a.route.localeCompare(b.route));
console.table(rows);
console.log(`Budget: ${BUDGET / 1024} KB gzipped per route, own code ${OWN_BUDGET / 1024} KB. ${fail ? "OVER BUDGET" : "OK"}`);
process.exit(fail ? 1 : 0);
