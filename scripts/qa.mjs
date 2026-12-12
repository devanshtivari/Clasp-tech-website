// QA checks from brief section 11. Run after `npm run build`:
//   node scripts/qa.mjs            (starts its own static server on out/)
// Env: BASE to test a server that is already running.
//
// 1. Copy: banned words, em dashes and exclamation marks in what a visitor or
//    search engine reads (innerText, alt, aria-label, title, <title>, meta description).
// 2. Colour: no hex colours or arbitrary colour classes in source (except
//    globals.css and src/lib/tokens.ts); no purple|indigo|violet|gradient in src/.
// 3. axe-core on every route at 375 and 1440: zero serious or critical violations.
// 4. Every internal link and in-page anchor resolves; one H1 per page; unique titles.
// 5. Pricing maths through the real calculator UI, and the home teaser.
// 6. Forms: inline validation and the configured hand-off message.
import { spawn } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PORT = 4400 + Math.floor(Math.random() * 400);
const BASE = process.env.BASE ?? `http://localhost:${PORT}`;
const ROUTES = ["/", "/product/", "/a-school-day/", "/pricing/", "/trust/", "/about/", "/book-a-visit/", "/refer/", "/privacy/", "/terms/", "/refund-policy/", "/missing-page/"];
const WIDTHS = [375, 1440];

const failures = [];
const notes = [];
const fail = (area, msg) => failures.push(`[${area}] ${msg}`);

/* ------------------------------------------------------------------ */
/* Server                                                              */
/* ------------------------------------------------------------------ */
let server;
if (!process.env.BASE) {
  server = spawn(process.execPath, [path.join(ROOT, "scripts/serve.mjs"), String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(BASE + "/");
      if (r.ok) break;
    } catch {}
    await sleep(100);
  }
}

/* ------------------------------------------------------------------ */
/* 1. Copy rules                                                       */
/* ------------------------------------------------------------------ */
const bannedWords = [
  "seamless", "seamlessly", "unlock", "empower", "revolutionise", "revolutionize",
  "transform", "transforms", "transformed", "transforming", "transformative",
  "cutting-edge", "state-of-the-art", "next-gen", "leverage", "robust", "holistic", "game-changer",
  "elevate", "effortless", "streamline", "supercharge", "innovative", "world-class", "best-in-class",
  "one-stop", "hassle-free", "delve", "tapestry", "landscape", "realm", "harness", "journey",
  "ecosystem", "synergy", "smart solution", "all-in-one solution", "in the loop",
  "in today's fast-paced world", "we're excited", "we're thrilled", "introducing", "it's not just",
  "whether you're", "say goodbye to", "look no further", "ai-powered", "money-back",
];
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]");
const bannedRe = new RegExp(`(?<![\\p{L}\\p{N}-])(${bannedWords.map(escapeRe).join("|")})(?![\\p{L}\\p{N}-])`, "giu");

function checkCopy(route, label, text) {
  if (!text) return;
  for (const m of text.matchAll(bannedRe)) fail("copy", `${route} ${label}: banned "${m[0]}" in "…${text.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, " ")}…"`);
  if (text.includes("\u2014")) fail("copy", `${route} ${label}: em dash in "…${text.slice(Math.max(0, text.indexOf("\u2014") - 40), text.indexOf("\u2014") + 20)}…"`);
  if (text.includes("!")) fail("copy", `${route} ${label}: exclamation mark in "…${text.slice(Math.max(0, text.indexOf("!") - 40), text.indexOf("!") + 10)}…"`);
}

/* ------------------------------------------------------------------ */
/* 2. Colour rules on source                                           */
/* ------------------------------------------------------------------ */
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const srcFiles = walk(path.join(ROOT, "src")).filter((f) => /\.(tsx?|css|mjs|js)$/.test(f));
const exempt = new Set([path.join(ROOT, "src/app/globals.css"), path.join(ROOT, "src/lib/tokens.ts")]);
const hexRe = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
for (const file of srcFiles) {
  const rel = path.relative(ROOT, file);
  const src = readFileSync(file, "utf8");
  if (/purple|indigo|violet|gradient/i.test(src)) fail("colour", `${rel}: contains purple|indigo|violet|gradient`);
  if (exempt.has(file)) continue;
  if (/\[#/.test(src)) fail("colour", `${rel}: arbitrary colour class "[#"`);
  if (file.endsWith(".css")) {
    for (const m of src.matchAll(hexRe)) fail("colour", `${rel}: hex colour ${m[0]} in CSS`);
    continue;
  }
  // Values of className, style, fill, stroke and colour-like style keys.
  const attrRe = /\b(className|style|fill|stroke|color|background|backgroundColor|borderColor|stopColor)\s*[=:]\s*(\{\{[\s\S]*?\}\}|\{[^}]*\}|"[^"]*"|'[^']*'|`[^`]*`)/g;
  for (const m of src.matchAll(attrRe)) {
    for (const h of m[2].matchAll(hexRe)) fail("colour", `${rel}: hex colour ${h[0]} in ${m[1]}`);
  }
  // Any other six-digit hex literal (anchors like #fees are not hex; entities like &#8377; are skipped).
  for (const m of src.matchAll(/(?<![&\w])#[0-9a-fA-F]{6}\b/g)) fail("colour", `${rel}: hex literal ${m[0]}`);
}

/* ------------------------------------------------------------------ */
/* Browser checks                                                      */
/* ------------------------------------------------------------------ */
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const browser = await chromium.launch();
const titles = new Map();
const linkTargets = new Set();

for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 1000 ? 812 : 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  for (const route of ROUTES) {
    consoleErrors.length = 0;
    const res = await page.goto(BASE + route, { waitUntil: "networkidle" });
    const expected = route === "/missing-page/" ? 404 : 200;
    if (res.status() !== expected) fail("route", `${route} returned ${res.status()}`);
    await page.evaluate(() => document.fonts.ready);

    const data = await page.evaluate(() => {
      const attrs = [];
      document.querySelectorAll("[alt],[aria-label],[title]").forEach((el) => {
        for (const a of ["alt", "aria-label", "title"]) if (el.hasAttribute(a)) attrs.push(`${a}=${el.getAttribute(a)}`);
      });
      const meta = (n) => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute("content") ?? "";
      const anchors = Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
      const missingIds = anchors
        .filter((h) => h.startsWith("#") && h.length > 1)
        .filter((h) => !document.getElementById(decodeURIComponent(h.slice(1))));
      return {
        text: document.body.innerText,
        attrs: attrs.join("\n"),
        title: document.title,
        description: meta("description"),
        og: `${meta("og:title")}\n${meta("og:description")}`,
        h1s: document.querySelectorAll("h1").length,
        anchors,
        missingIds,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      };
    });
    checkCopy(route, `text@${width}`, data.text);
    checkCopy(route, "attributes", data.attrs);
    checkCopy(route, "<title>", data.title);
    checkCopy(route, "meta description", data.description);
    checkCopy(route, "open graph", data.og);
    if (data.h1s !== 1) fail("structure", `${route}@${width}: ${data.h1s} H1 elements`);
    if (data.overflowX) fail("layout", `${route}@${width}: page scrolls sideways`);
    if (route !== "/missing-page/") {
      if (!data.description) fail("seo", `${route}: no meta description`);
      if (!data.canonical) fail("seo", `${route}: no canonical URL`);
      if (width === 1440) {
        if (titles.has(data.title)) fail("seo", `${route}: title "${data.title}" also used by ${titles.get(data.title)}`);
        titles.set(data.title, route);
      }
    }
    for (const id of data.missingIds) fail("links", `${route}: in-page link ${id} has no target`);
    for (const h of data.anchors) {
      if (h.startsWith("/")) linkTargets.add(h.split("#")[0]);
      else if (h.startsWith(BASE)) linkTargets.add(h.slice(BASE.length).split("#")[0]);
    }

    await page.addScriptTag({ content: axeSource });
    const axe = await page.evaluate(async () => {
      const r = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
    });
    for (const v of axe) {
      if (v.impact === "serious" || v.impact === "critical") fail("axe", `${route}@${width}: ${v.impact} ${v.id} (${v.help}) at ${v.nodes.join(" | ")}`);
      else notes.push(`axe ${v.impact} ${v.id} on ${route}@${width}: ${v.help}`);
    }
    for (const e of consoleErrors) if (!/404 \(Not Found\)/.test(e) || route !== "/missing-page/") fail("console", `${route}@${width}: ${e}`);
  }
  await ctx.close();
}

/* 4. Internal links resolve */
for (const target of linkTargets) {
  const r = await fetch(BASE + target, { redirect: "follow" });
  if (r.status !== 200) fail("links", `internal link ${target} returned ${r.status}`);
}
for (const asset of ["/og.png", "/favicon.ico", "/icon.png", "/apple-touch-icon.png", "/logo.svg", "/sitemap.xml", "/robots.txt"]) {
  const r = await fetch(BASE + asset);
  if (r.status !== 200) fail("links", `${asset} returned ${r.status}`);
}

/* ------------------------------------------------------------------ */
/* 5. Pricing maths through the calculator UI                          */
/* ------------------------------------------------------------------ */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/pricing/", { waitUntil: "networkidle" });
  const input = page.locator('input[type="number"]').first();
  const branch = page.getByLabel("We have more than one branch");
  const norm = (s) => s.replace(/\s+/g, " ");
  const card = async (plan) => norm(await page.locator(`[data-plan="${plan}"]`).first().innerText());
  const pick = async () => page.locator("[data-recommended]").first().getAttribute("data-plan");

  const cases = [
    { n: 800, branches: false, plan: "pragati", expect: ["₹79,200", "₹39,600 + ₹39,600", "₹8.25", "₹12,081 GST"] },
    { n: 400, branches: false, plan: "shuruaat", expect: ["₹34,999", "₹17,500 + ₹17,499", "₹7.29", "₹5,339 GST"] },
    { n: 1000, branches: true, plan: "shikhar", expect: ["₹1,69,000"] },
    { n: 900, branches: false, plan: "pragati", expect: ["₹89,100"] },
  ];
  for (const c of cases) {
    await input.fill(String(c.n));
    await input.blur();
    if ((await branch.isChecked()) !== c.branches) await branch.click();
    await page.waitForTimeout(400);
    const got = await pick();
    if (got !== c.plan) fail("pricing", `${c.n} students${c.branches ? " with branches" : ""}: recommended ${got}, expected ${c.plan}`);
    const text = await card(c.plan);
    for (const e of c.expect) if (!text.includes(e)) fail("pricing", `${c.n} students: "${e}" not found in ${c.plan} card: ${text.slice(0, 240)}`);
    notes.push(`pricing ${c.n}${c.branches ? "+branches" : ""}: pick ${got}; card shows ${c.expect.join(", ")}`);
  }
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const home = norm(await page.locator("body").innerText());
  if (!home.includes("For 900 students, that is ₹89,100 a year")) fail("pricing", "home teaser does not say ₹89,100 for 900 students");
  await ctx.close();
}

/* ------------------------------------------------------------------ */
/* 6. Forms                                                            */
/* ------------------------------------------------------------------ */
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(String(url));
      return null;
    };
    // Record analytics events (GA4 itself is not loaded here).
    window.__events = [];
    window.gtag = (...args) => window.__events.push(args[1]);
  });
  let posted = null;
  if (process.env.EXPECT_ENDPOINT) {
    await page.route(process.env.EXPECT_ENDPOINT, async (r) => {
      posted = r.request().postDataJSON();
      await r.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
  }
  await page.goto(BASE + "/book-a-visit/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Request a visit" }).click();
  const invalid = await page.locator('[aria-invalid="true"]').count();
  if (invalid < 4) fail("forms", `booking: empty submit marked ${invalid} fields invalid (expected the required ones)`);
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("aria-invalid"));
  if (focused !== "true") fail("forms", "booking: focus did not move to the first invalid field");
  await page.getByLabel("Your name").fill("Asha Gupta");
  await page.getByLabel("Your role").selectOption({ index: 1 });
  await page.getByLabel("School name").fill("Test Public School");
  await page.getByLabel("Phone number").fill("12345");
  await page.getByRole("button", { name: "Request a visit" }).click();
  if ((await page.getByLabel("Phone number").getAttribute("aria-invalid")) !== "true") fail("forms", "booking: phone 12345 was accepted");
  await page.getByLabel("Phone number").fill("98765 43210");
  await page.getByRole("button", { name: "Request a visit" }).click();
  await page.waitForTimeout(300);
  const after = await page.locator("main").innerText();
  const opened = await page.evaluate(() => window.__opened);
  const events = await page.evaluate(() => window.__events);
  const sentOk = !!(process.env.EXPECT_ENDPOINT || process.env.EXPECT_WHATSAPP);
  // The conversion event fires only when the booking was actually sent or handed off.
  if (sentOk !== events.includes("book_visit_submit")) fail("forms", `booking: book_visit_submit ${sentOk ? "missing after sending" : "fired although nothing was sent"}`);
  notes.push(`booking hand-off: opened ${JSON.stringify(opened)}; message: ${after.match(/(One last step[^\n]*|Thank you[^\n]*|[^\n]*connected yet[^\n]*)/)?.[0] ?? "(none)"}`);
  if (process.env.EXPECT_ENDPOINT) {
    if (!posted || posted.name !== "Asha Gupta") fail("forms", `booking: endpoint did not receive the form as JSON (${JSON.stringify(posted)})`);
    if (!after.includes("Thank you, Asha Gupta. We'll call you within one working day to fix a time.")) fail("forms", "booking: endpoint success text missing");
  }
  if (process.env.EXPECT_WHATSAPP) {
    if (!opened.length || !opened[0].startsWith("https://wa.me/")) fail("forms", "booking: WhatsApp hand-off did not open wa.me");
    else if (!decodeURIComponent(opened[0]).includes("Asha Gupta")) fail("forms", "booking: WhatsApp message lacks the form values");
    if (!after.includes("One last step: press Send in WhatsApp. We'll call you within one working day.")) fail("forms", "booking: hand-off success text missing");
    const retry = await page.getByRole("link", { name: "Open WhatsApp" }).getAttribute("href").catch(() => null);
    if (retry !== opened[0]) fail("forms", "booking: no 'Open WhatsApp' link in case the window was blocked");
  }

  await page.goto(BASE + "/refer/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Send referral" }).click();
  const rInvalid = await page.locator('[aria-invalid="true"]').count();
  if (rInvalid < 7) fail("forms", `referral: empty submit marked ${rInvalid} fields invalid (expected 7 incl. the checkbox)`);
  await ctx.close();
}

/* ------------------------------------------------------------------ */
/* 7. Interactions: mobile header, action bar, menu, toggles, filters  */
/* ------------------------------------------------------------------ */
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce", hasTouch: true });
  const page = await ctx.newPage();
  const headerState = () => page.evaluate(() => document.documentElement.dataset.header ?? "shown");
  const barShown = async () => ((await page.locator(".action-bar").count()) ? page.locator(".action-bar").getAttribute("data-show") : "absent");

  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  if ((await barShown()) === "true") fail("interaction", "action bar shows on the first screen");
  await page.mouse.wheel(0, 1400);
  await page.waitForTimeout(400);
  if ((await headerState()) !== "hidden") fail("interaction", "mobile header did not hide on scroll down");
  if ((await barShown()) !== "true") fail("interaction", "action bar did not appear after the first screen");
  await page.mouse.wheel(0, -300);
  await page.waitForTimeout(400);
  if ((await headerState()) !== "shown") fail("interaction", "mobile header did not return on scroll up");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  if ((await barShown()) === "true") fail("interaction", "action bar still shows near the footer");

  // Phone language toggle: opens in Hindi, switches to English.
  await page.evaluate(() => window.scrollTo(0, 0));
  const en = page.getByRole("button", { name: "English" }).first();
  if ((await page.getByRole("button", { name: "हिंदी" }).first().getAttribute("aria-pressed")) !== "true") fail("interaction", "phone does not open in Hindi");
  await en.click();
  if ((await en.getAttribute("aria-pressed")) !== "true") fail("interaction", "English toggle did not switch");
  if (!(await page.getByText("Aarav Mishra · Class 7-B").first().waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false))) fail("interaction", "English phone screen not visible after toggle");

  // Menu sheet by keyboard: opens, holds focus, closes on Escape and returns focus.
  const menuBtn = page.getByRole("button", { name: "Menu" });
  await menuBtn.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  const inDialog = await page.evaluate(() => !!document.activeElement?.closest("dialog[open]"));
  if (!inDialog) fail("interaction", "menu sheet did not take focus");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  const openAfter = await page.evaluate(() => !!document.querySelector("dialog[open]"));
  const back = await page.evaluate(() => document.activeElement?.textContent?.includes("Menu"));
  if (openAfter) fail("interaction", "menu sheet did not close on Escape");
  if (!back) fail("interaction", "focus did not return to the Menu button");

  // Action bar hides while an input has focus, and on /book-a-visit and /refer.
  await page.goto(BASE + "/pricing/", { waitUntil: "networkidle" });
  await page.mouse.wheel(0, 1400);
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('input[type="number"]').first().focus();
  await page.waitForTimeout(300);
  if ((await barShown()) === "true") fail("interaction", "action bar shows while an input has focus");
  for (const r of ["/book-a-visit/", "/refer/"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.mouse.wheel(0, 1400);
    await page.waitForTimeout(300);
    if ((await barShown()) === "true") fail("interaction", `action bar shows on ${r}`);
  }

  // A school day filters dim other roles without moving anything.
  await page.goto(BASE + "/a-school-day/", { waitUntil: "networkidle" });
  const firstBox = await page.locator("[data-role]").nth(3).boundingBox();
  await page.getByRole("button", { name: "Principal" }).click();
  await page.waitForTimeout(300);
  const colourOf = (sel) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).color);
  const dim = await colourOf('[data-role="teachers"] h2');
  const lit = await colourOf('[data-role="principal"] h2');
  if (dim === lit) fail("interaction", `day filter did not dim other roles (dim ${dim}, lit ${lit})`);
  // Dimmed entries must still pass contrast.
  await page.addScriptTag({ content: axeSource });
  const dimAxe = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } })).violations.map((v) => `${v.impact} ${v.nodes.length} nodes`));
  if (dimAxe.length) fail("interaction", `day filter dims below contrast: ${dimAxe.join(", ")}`);
  const afterBox = await page.locator("[data-role]").nth(3).boundingBox();
  if (Math.abs(firstBox.y - afterBox.y) > 0.5) fail("interaction", "day filter moved the entries");

  // Pricing plan switcher on mobile shows one plan column.
  await page.goto(BASE + "/pricing/", { waitUntil: "networkidle" });
  await page.getByRole("group", { name: "Show plan" }).getByRole("button", { name: "Shikhar" }).click();
  const shown = await page.evaluate(() => document.querySelector("[data-show]:not(.action-bar)")?.getAttribute("data-show"));
  if (shown !== "shikhar") fail("interaction", `plan switcher did not switch (data-show=${shown})`);

  // FAQ opens by keyboard.
  const summary = page.locator("details summary").first();
  await summary.focus();
  await page.keyboard.press("Enter");
  if (!(await page.locator("details").first().evaluate((d) => d.open))) fail("interaction", "FAQ item did not open by keyboard");

  // Calculator: an emptied field goes back to the current number, not the 50 minimum.
  const calc = page.locator('input[type="number"]').first();
  await calc.fill("");
  await calc.blur();
  if ((await calc.inputValue()) !== "800") fail("interaction", `emptied calculator field became ${await calc.inputValue()}, not 800`);

  // The page behind the open menu sheet does not scroll.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.waitForTimeout(200);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(300);
  if ((await page.evaluate(() => window.scrollY)) !== before) fail("interaction", "page scrolls behind the open menu sheet");
  await ctx.close();
}

// Without JavaScript: forms are replaced by a note (no GET with personal data
// in the URL), and "Menu" is a link to the footer.
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const r of ["/book-a-visit/", "/refer/"]) {
    await page.goto(BASE + r, { waitUntil: "load" });
    if (await page.locator("form").first().isVisible()) fail("no-js", `${r}: form shows without JavaScript`);
    // Playwright's no-JS mode does not render <noscript> (real browsers do), so read it.
    const notes = await page.evaluate(() => [...document.querySelectorAll("noscript")].map((n) => n.innerHTML));
    if (!notes.some((t) => t.includes("This form needs JavaScript to send."))) fail("no-js", `${r}: no note in place of the form`);
    if (!notes.some((t) => t.includes('href="#site-footer"'))) fail("no-js", `${r}: no Menu link to the footer`);
  }
  if (await page.getByRole("button", { name: "Menu" }).isVisible()) fail("no-js", "Menu button shows without JavaScript");
  await ctx.close();
}

await browser.close();
server?.kill();

/* ------------------------------------------------------------------ */
console.log(`Routes: ${ROUTES.length} × ${WIDTHS.join("/")}px · internal links checked: ${linkTargets.size} · source files scanned: ${srcFiles.length}`);
for (const n of notes) console.log("note:", n);
if (failures.length) {
  console.log(`\n${failures.length} failure(s):`);
  for (const f of failures) console.log(" ✗", f);
  process.exit(1);
}
console.log("\nAll QA checks passed.");
