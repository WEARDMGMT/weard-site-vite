// Lists English text still showing on the Chinese pages, so gaps are easy to spot after a wording
// change. Needs Chrome: CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
// Usage: node scripts/find-untranslated.mjs [zh-hans|zh-hant]
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:net";

const locale = process.argv[2] || "zh-hans";
const port = await new Promise((resolve) => {
  const probe = createServer().listen(0, "127.0.0.1", () => { const { port: free } = probe.address(); probe.close(() => resolve(free)); });
});
const origin = `http://127.0.0.1:${port}`;
const creators = JSON.parse(readFileSync("src/weard/creator-share.json", "utf8"));
const pages = ["", "/about", "/roster", "/contact", "/asiancy", "/privacy", "/terms", "/no-such-page", ...creators.map((c) => `/creators/${c.slug}`)];
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--host", "127.0.0.1", "--port", String(port), "--strictPort"], { stdio: "ignore" });
let browser;
try {
  for (let i = 0; i < 100; i += 1) {
    try { if ((await fetch(origin)).ok) break; } catch { /* starting */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await context.route("**/*", (r) => (new URL(r.request().url()).hostname === "127.0.0.1" && r.request().resourceType() !== "media" ? r.continue() : r.abort()));
  const scan = (page) => page.evaluate(() => {
    const found = new Set();
    const add = (t) => { const s = (t || "").replace(/\s+/g, " ").trim(); const cjk = /[\u3400-\u9fff]/.test(s);
      // English on its own, or an English phrase of three lower-case words inside a Chinese line.
      if (/[A-Za-z]{2,}/.test(s) && !/@|^https?:/.test(s) && (!cjk || /\b[a-z]+ [a-z]+ [a-z]+\b/.test(s))) found.add(s); };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("script,style,code,.asiancy-langs")) add(walker.currentNode.data);
    document.querySelectorAll("[placeholder],[aria-label],[alt],[title]").forEach((el) => ["placeholder", "aria-label", "alt", "title"].forEach((a) => add(el.getAttribute(a))));
    return [...found];
  });
  const results = new Map();
  const record = (where, items) => items.forEach((t) => results.set(t, [...(results.get(t) || []), where]));
  const errors = [];
  const visit = async (path) => {
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on("pageerror", (e) => errors.push(`${path}: ${e.message}`));
    page.on("console", (m) => { if (m.type() === "error" && !/frame-ancestors|ERR_FAILED/.test(m.text())) errors.push(`${path}: ${m.text().slice(0, 300)}`); });
    await page.goto(`${origin}/${locale}${path}`);
    await page.waitForFunction(() => document.querySelector("#main-content")?.innerText.length > 40).catch(() => errors.push(`${path}: page did not load`)); await page.waitForTimeout(700);
    record(path || "/", await scan(page));
    if (path === "/roster") {
      for (const b of await page.locator("main button[aria-expanded=false]").all()) await b.click();
      await page.locator(".shortlist-toggle").first().click();
      await page.waitForTimeout(400); record("/roster open", await scan(page));
    }
    if (path === "/contact") for (const b of await page.locator("main button[type=button]").all()) {
      if (await b.isVisible()) { await b.click({ timeout: 1000 }).catch(() => {}); await page.waitForTimeout(300); record("/contact tabs", await scan(page)); }
    }
    if (path === "/about") for (const b of await page.locator("main button[aria-expanded=false], main [role=tab]").all()) {
      await b.click({ timeout: 1000 }).catch(() => {}); await page.waitForTimeout(500); record("/about open", await scan(page));
    }
    await page.close();
  };
  for (let i = 0; i < pages.length; i += 4) await Promise.all(pages.slice(i, i + 4).map((path) => visit(path).catch((e) => errors.push(`${path}: ${e.message.split("\n")[0]}`))));
  const names = new Set(["WEARD", "Management", "Asiancy", "Mercury", "EN", "Cookie", ...creators.flatMap((c) => [c.name, c.entityName, ...c.name.split(/ & | /)])]);
  for (const text of names) results.delete(text);
  if (process.argv[3] !== "all") { console.log("Single names and brands hidden; add 'all' to see them."); for (const text of [...results.keys()]) if (/^[A-Z0-9&+.' -]+$|^([A-Z0-9][\w&+.'-]*|&)( [A-Z0-9&][\w&+.'-]*)*$/.test(text)) results.delete(text); }
  for (const [text, where] of results) console.log(`${where.length > 4 ? "everywhere" : [...new Set(where)].join(" ")} | ${text}`);
  console.log(`${results.size} pieces of English text on ${pages.length} pages; ${errors.length} page errors`, errors.slice(0, 8));
} finally { await browser?.close(); server.kill(); }
