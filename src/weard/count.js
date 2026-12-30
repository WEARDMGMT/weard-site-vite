// Counts visits, article reads and clicks for the Website page in WEARD's hub. Totals only: no cookies, no visitor
// IDs, nothing saved in the browser. Anyone who has declined cookies, or whose browser asks not to be tracked, is left out.
const COUNTER = "https://weard-count.weard-team.workers.dev/";
let first = true, lastPath = "";

const allowed = () => {
  if (!["weardmgmt.com", "www.weardmgmt.com"].includes(window.location.hostname) || navigator.webdriver || navigator.globalPrivacyControl) return false;
  try { return window.localStorage.getItem("weard-cookie-consent") !== "declined"; } catch { return true; }
};
const here = () => window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
const send = (data) => {
  if (!allowed()) return;
  try { navigator.sendBeacon(COUNTER, JSON.stringify({ p: here(), ...data })); } catch { /* Counting must never get in the way. */ }
};

export const countView = (found) => {
  const path = found ? here() : "/not-found";
  if (path === lastPath) return;
  lastPath = path;
  const data = { e: "view", p: path };
  if (first) {
    // Only the name of the site someone came from, never the full address.
    let from = "";
    try { from = new URL(document.referrer).hostname; } catch { /* Came straight here. */ }
    if (!/(^|\.)weardmgmt\.com$/.test(from)) Object.assign(data, { n: 1, r: from, d: window.innerWidth < 640 ? "phone" : window.innerWidth < 1024 && navigator.maxTouchPoints > 0 ? "tablet" : "computer" });
  }
  first = false;
  send(data);
};
export const countRead = () => send({ e: "read" });
export const countClick = (label) => send({ e: "click", l: label });

const labelFor = (link) => {
  if (link.protocol === "mailto:") return "Email address";
  if (link.protocol === "tel:") return "Phone number";
  if (link.host === window.location.host) return link.matches(".article-card") ? link.pathname : /\/contact$/.test(link.pathname) ? "Contact button" : "";
  if (link.closest(".article-body")) return "Source in an article";
  return /instagram\.com$/.test(link.hostname) ? "Instagram" : /tiktok\.com$/.test(link.hostname) ? "TikTok" : /(youtube\.com|youtu\.be)$/.test(link.hostname) ? "YouTube" : /^https?:$/.test(link.protocol) ? "Other website" : "";
};
export const watchClicks = () => {
  const onClick = (event) => { const link = event.target.closest?.("a[href]"); const label = link && labelFor(link); if (label) countClick(label); };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
};

// An article counts as read once its end has been on screen and it has been open, in view, for 20 seconds.
export const watchReading = (endOfArticle) => {
  let seen = false, seconds = 0;
  const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) seen = true; });
  eye.observe(endOfArticle);
  const stop = () => { eye.disconnect(); clearInterval(timer); };
  const timer = setInterval(() => { if (document.visibilityState === "visible") seconds += 1; if (seen && seconds >= 20) { stop(); countRead(); } }, 1000);
  return stop;
};
