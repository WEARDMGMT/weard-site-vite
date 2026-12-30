// Builds the 1200x630 link-preview image for each campaign page (public/og/work/<name>.jpg),
// used when a campaign link is shared on WhatsApp, LinkedIn, email etc. Run after adding one:
//   node scripts/make-work-cards.mjs
// Needs Google Chrome installed (set CHROME_PATH to override).
import { chromium } from "playwright-core";
import { mkdir, readFile } from "node:fs/promises";
import { extname } from "node:path";
import { LISTED, STORIES, WORK } from "../src/weard/work.js";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const data = async (file) => `data:${TYPES[extname(file)]};base64,${(await readFile(`public${file}`)).toString("base64")}`;
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const cards = [
  { path: "/work", title: "Campaigns.", photos: LISTED.slice(0, 3).map((w) => w.image), logos: [], fact: ["", "Real work from the creators we represent"] },
  ...STORIES.map((s) => ({ path: s.path, title: s.title, photos: s.parts.slice(0, 3).map((w) => w.image), logos: s.parts.map((w) => w.logo), fact: s.results[0] })),
  ...WORK.map((w) => ({ path: w.path, title: w.title, photos: [w.image], logos: w.brands ? w.brands.slice(0, 3).map((b) => b[1]) : [w.logo], dark: w.logoDark, fact: w.fact })),
];

await mkdir("public/og/work", { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  const photos = await Promise.all(c.photos.map(data));
  const logos = await Promise.all(c.logos.filter(Boolean).map(data));
  await page.setContent(`<!doctype html><html><head><style>
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; display: flex; background: radial-gradient(circle at 100% 100%, #17364a, #0a0a0c 55%); color: #fff; font-family: "Helvetica Neue", Arial, sans-serif; overflow: hidden; }
    .photos { width: 450px; height: 630px; display: flex; gap: 6px; flex: none; }
    .photos img { flex: 1; min-width: 0; height: 100%; object-fit: cover; object-position: 50% 30%; }
    .text { flex: 1; min-width: 0; padding: 56px 60px 52px 56px; display: flex; flex-direction: column; }
    .brand { font-size: 26px; font-weight: 900; letter-spacing: .32em; background: linear-gradient(90deg,#3b82f6,#6366f1,#a855f7); -webkit-background-clip: text; color: transparent; }
    .brand small { font-size: 14px; letter-spacing: .4em; -webkit-text-fill-color: rgba(255,255,255,.6); margin-left: 14px; }
    .logo { margin-top: auto; align-self: flex-start; display: flex; align-items: center; gap: 28px; height: 92px; padding: 18px 26px; border-radius: 18px; background: ${c.dark ? "#111" : "#fff"}; }
    .logo img { height: 56px; max-width: ${logos.length > 1 ? 130 : 220}px; object-fit: contain; }
    h1 { margin-top: ${logos.length ? 30 : 0}px; ${logos.length ? "" : "margin-top: auto;"} font-size: ${c.title.length > 38 ? 54 : c.title.length > 24 ? 62 : 76}px; line-height: 1; font-weight: 800; letter-spacing: -.045em; text-wrap: balance; }
    .fact { margin-top: 28px; font-size: 25px; color: rgba(255,255,255,.75); } .fact b { color: #b8ff36; font-size: 34px; margin-right: 8px; letter-spacing: -.02em; }
  </style></head><body>
    <div class="photos">${photos.map((p) => `<img src="${p}">`).join("")}</div>
    <div class="text">
      <div class="brand">WEARD<small>MANAGEMENT</small></div>
      ${logos.length ? `<div class="logo">${logos.map((l) => `<img src="${l}">`).join("")}</div>` : ""}
      <h1>${esc(c.title)}</h1>
      <div class="fact">${c.fact[0] ? `<b>${esc(c.fact[0])}</b>` : ""}${esc(c.fact[1])}</div>
    </div></body></html>`, { waitUntil: "load" });
  await page.screenshot({ path: `public/og${c.path}.jpg`, type: "jpeg", quality: 82 });
}
await browser.close();
console.log("made", cards.length);
