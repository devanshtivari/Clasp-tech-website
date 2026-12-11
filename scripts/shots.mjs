// Screenshots of routes at 375×812 and 1440×900 into qa-screenshots/.
// Usage: node scripts/shots.mjs [/route ...]   (server from scripts/serve.mjs must be running)
// Env: BASE (default http://localhost:4321), WIDTHS (e.g. "360,768"), FULL=0 for viewport only, OUT dir.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = process.env.BASE ?? "http://localhost:4321";
const OUT = process.env.OUT ?? "qa-screenshots";
const sizes = (process.env.WIDTHS ?? "375,1440").split(",").map((w) => ({ width: Number(w), height: Number(w) < 1000 ? 812 : 900 }));
const routes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["/", "/product/", "/a-school-day/", "/pricing/", "/trust/", "/about/", "/book-a-visit/", "/refer/", "/privacy/", "/terms/", "/refund-policy/", "/missing-page/"];
const motion = process.env.MOTION === "1" ? "no-preference" : "reduce";

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const size of sizes) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1, reducedMotion: motion });
  const page = await ctx.newPage();
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    const name = (route.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home") + `-${size.width}.jpg`;
    await page.screenshot({ path: `${OUT}/${name}`, fullPage: process.env.FULL !== "0", type: "jpeg", quality: 72 });
    console.log("saved", name);
  }
  await ctx.close();
}
await browser.close();
