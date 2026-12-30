// Builds the 1200x630 link-preview image for each article (public/og/articles/<name>.jpg). Run after adding one:
//   node scripts/make-article-cards.mjs
// Needs Google Chrome installed (set CHROME_PATH to override).
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import { ARTICLES } from "../src/weard/articles.js";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
await mkdir("public/og/articles", { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const a of [{ path: "/articles", category: "UK trends and creators", title: "Articles." }, ...ARTICLES]) {
  await page.setContent(`<!doctype html><html><head><style>
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; padding: 64px 72px; display: flex; flex-direction: column; background: radial-gradient(circle at 100% 100%, #17364a, #0a0a0c 60%); color: #fff; font-family: "Helvetica Neue", Arial, sans-serif; }
    .brand { font-size: 28px; font-weight: 900; letter-spacing: .32em; background: linear-gradient(90deg,#3b82f6,#6366f1,#a855f7); -webkit-background-clip: text; color: transparent; }
    .brand small { font-size: 15px; letter-spacing: .4em; -webkit-text-fill-color: rgba(255,255,255,.6); margin-left: 14px; }
    .k { margin-top: auto; color: #b8ff36; font-size: 26px; font-weight: 700; }
    h1 { margin-top: 20px; font-size: ${a.title.length > 50 ? 72 : a.title.length > 12 ? 82 : 130}px; line-height: 1.04; font-weight: 800; letter-spacing: -.045em; text-wrap: balance; }
  </style></head><body><div class="brand">WEARD<small>MANAGEMENT</small></div><div class="k">${esc(a.category)}</div><h1>${esc(a.title)}</h1></body></html>`, { waitUntil: "load" });
  await page.screenshot({ path: `public/og${a.path}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();
console.log("made", ARTICLES.length + 1);
