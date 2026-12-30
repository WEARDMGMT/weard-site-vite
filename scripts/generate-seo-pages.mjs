import { existsSync } from "node:fs";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { execSync } from "node:child_process";
import { ASIANCY_COPY, ASIANCY_LANGS } from "../src/weard/asiancy-i18n.js";
import { LANDING, MARKETS, MARKET_STEPS, SERVICES } from "../src/weard/markets.js";
import { LISTED, STORIES, WORK } from "../src/weard/work.js";
import { ARTICLES, articleFor, linkParts } from "../src/weard/articles.js";
import { PAGE_META, creatorTitle } from "../src/weard/page-meta.js";
import { SITE_META } from "../src/i18n/meta.js";
import { getMessages } from "../src/i18n/messages.js";
import { SITE_LOCALES, withLocale } from "../src/i18n/routes.js";
import { createTranslator } from "../src/i18n/translate.js";

const origin = "https://weardmgmt.com";
const pages = [
  ["about", PAGE_META.about.title, PAGE_META.about.description, "WEARD represents distinctive creators who move culture, building long-term careers and meaningful partnerships across the UK and Asia."],
  ["roster", PAGE_META.roster.title, PAGE_META.roster.description, "A curated boutique roster of creators chosen for individuality, cultural fluency, and long-term potential."],
  ["asiancy", "Asiancy by WEARD | Talent. Culture. Markets.", "Asiancy is WEARD’s UK–Asia market capability, connecting APAC brands, British audiences, and Asian diaspora communities through culture-first influencer marketing.", "Talent. Culture. Markets. UK to Hong Kong, China, Thailand and APAC—and Asian brands and diaspora audiences in the UK."],
  ["contact", PAGE_META.contact.title, PAGE_META.contact.description, "Talk to WEARD about talent representation, creator partnerships, or a UK–Asia campaign."],
  ["privacy", PAGE_META.privacy.title, PAGE_META.privacy.description, "WEARD Management privacy policy and data protection information."],
  ["terms", PAGE_META.terms.title, PAGE_META.terms.description, "Terms governing the use of the WEARD Management website."],
];

// One entry per creator in src/weard/creator-share.json; the preview image comes from
// scripts/make-share-cards.mjs (public/og/<slug>.jpg).
const creators = JSON.parse(await readFile("src/weard/creator-share.json", "utf8")).map((c) => [
  `creators/${c.slug}`,
  creatorTitle(c.name),
  `${c.name} (${c.handle}): ${c.summary} Represented by WEARD Management.`,
  `${c.name} is part of WEARD’s curated boutique creator roster.`,
  { image: `/og/${c.slug}.jpg`, alt: `${c.name}, ${c.category}, represented by WEARD Management` },
]);

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const template = await readFile("dist/index.html", "utf8");

// Real page content for crawlers. React replaces #root as soon as the app starts, so visitors
// see the full design; Google and link previews get readable HTML and links without running JS.
const share = JSON.parse(await readFile("src/weard/creator-share.json", "utf8"));
// Date of the latest commit: used for sitemap <lastmod> and dateModified.
const lastUpdated = (() => { try { return execSync("git log -1 --format=%cs", { encoding: "utf8" }).trim(); } catch { return new Date().toISOString().slice(0, 10); } })();
const stats = JSON.parse(await readFile("src/weard/roster-stats.json", "utf8")).creators;
const appSource = await readFile("src/weard/App.jsx", "utf8");
const rosterBlock = appSource.slice(appSource.indexOf("const STARTER_CREATORS"), appSource.indexOf("\n];", appSource.indexOf("const STARTER_CREATORS")));
const bioFor = (name) => {
  const at = rosterBlock.search(new RegExp(`name:\\s*"${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
  const match = at < 0 ? null : rosterBlock.slice(at).match(/bio:\s*"((?:[^"\\]|\\.)*)"/);
  return match ? JSON.parse(`"${match[1]}"`) : "";
};
// The roster as the app has it, for audience figures, brands and emails. Pictures aren't needed here.
const anyMedia = new Proxy({}, { get: () => anyMedia });
const roster = new Function("MEDIA", `return ${rosterBlock.slice(rosterBlock.indexOf("["))}\n]`)(anyMedia);
const creatorFacts = (c) => {
  const r = roster.find((o) => o.name === c.name) || {};
  const a = r.audience_insights;
  const markets = a?.top_countries || [a?.top_location, a?.second_location].filter(Boolean);
  const audience = !a?.top_location ? "" : `<h2>Audience</h2><ul><li>Top markets: ${markets.map((m) => `${escapeHtml(m.name)} ${m.pct}%`).join(", ")}</li>`
    + (a.top_city ? `<li>Top city: ${escapeHtml(a.top_city)}</li>` : "") + (a.age_range ? `<li>Main age group: ${escapeHtml(a.age_range)}</li>` : "")
    + (a.gender_split ? `<li>${a.gender_split.female}% women, ${a.gender_split.male}% men</li>` : "") + `</ul>`;
  // Entries with a category are types of brand that would suit them, not past work.
  const brands = [...new Set([...(r.collaboration_groups || []).flatMap((g) => g.brands), ...(r.recent_campaigns || []).filter((o) => !o.category).map((o) => o.brand)])];
  return audience + (brands.length ? `<h2>Brands ${escapeHtml(c.name)} has worked with</h2><p>${brands.map(escapeHtml).join(", ")}</p>` : "")
    + `<h2>Book ${escapeHtml(c.name)}</h2><p>${escapeHtml(c.name)} is managed by WEARD Management. For campaigns, events and ambassadorships, ${r.email ? `email <a href="mailto:${r.email}">${r.email}</a> or ` : ""}<a href="/contact">send us a brief</a>.</p>`;
};
// "Comedy" becomes "Comedy creator"; "Actress & creator" already says it.
const asCreator = (category) => (/creator$/i.test(category) ? category : `${category} creator`);
const compact = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n));
const navHtml = `<nav aria-label="Primary"><a href="/">Home</a> <a href="/about">About Us</a> <a href="/roster">Roster</a> <a href="/work">Campaigns</a> <a href="/asiancy">Asiancy</a> <a href="/articles">Articles</a> <a href="/contact">Contact</a></nav>`;
const rosterLinks = `<h2>Our creators</h2><ul>${share.map((c) => `<li><a href="/creators/${c.slug}">${escapeHtml(c.name)}</a>: ${escapeHtml(c.category)}. ${escapeHtml(c.summary)}</li>`).join("")}</ul>`;
const footerHtml = `<footer><p>Launching in the UK? ${MARKETS.map((m) => `<a href="${m.path}">${escapeHtml(m.name)}</a>`).join(" · ")}</p><p><a href="/work">Campaigns</a> · <a href="/articles">Articles</a> · ${SERVICES.map((m) => `<a href="${m.path}">${escapeHtml(m.short)}</a>`).join(" · ")} · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="mailto:info@weardmgmt.com">info@weardmgmt.com</a></p><p>© WEARD Management Limited</p></footer>`;
const creatorHtml = (c) => {
  const s = stats[c.slug] || {};
  const reach = [
    s.instagram_followers && `<li><a href="https://www.instagram.com/${c.instagram}/" rel="noopener">Instagram</a>: ${compact(s.instagram_followers)} followers</li>`,
    s.tiktok_followers && `<li><a href="https://www.tiktok.com/@${c.tiktok}" rel="noopener">TikTok</a>: ${compact(s.tiktok_followers)} followers</li>`,
    s.youtube_subscribers && `<li>${c.youtube ? `<a href="${c.youtube}" rel="noopener">YouTube</a>` : "YouTube"}: ${compact(s.youtube_subscribers)} subscribers</li>`,
    s.facebook_followers && `<li>${c.facebook ? `<a href="${c.facebook}" rel="noopener">Facebook</a>` : "Facebook"}: ${compact(s.facebook_followers)} followers</li>`,
  ].filter(Boolean).join("");
  return `<article><h1>${escapeHtml(c.name)}</h1><p>${escapeHtml(asCreator(c.category))} (${escapeHtml(c.handle)}), represented by WEARD Management.</p>`
    + `<p>${escapeHtml(bioFor(c.name) || c.summary)}</p>${reach ? `<ul>${reach}</ul>` : ""}`
    + (WORK.some((w) => w.creators.includes(c.slug)) ? `<h2>Brand deals</h2><ul>${WORK.filter((w) => w.creators.includes(c.slug)).map((w) => `<li><a href="${w.path}">${escapeHtml(w.brand)}: ${escapeHtml(w.title)}</a></li>`).join("")}</ul>` : "")
    + `${creatorFacts(c)}<p><a href="/roster">See the full roster</a></p></article>`
    + `<h2>More WEARD creators</h2><ul>${share.filter((o) => o.slug !== c.slug).map((o) => `<li><a href="/creators/${o.slug}">${escapeHtml(o.name)}</a></li>`).join("")}</ul>`;
};
// Structured data Google reads for creator name searches: a profile page about a Person.
const creatorJsonLd = (c, locale = "en") => {
  const t = createTranslator(getMessages(locale));
  const s = stats[c.slug] || {};
  const url = `${origin}${withLocale(`/creators/${c.slug}`, locale)}`;
  const sameAs = [c.instagram && `https://www.instagram.com/${c.instagram}/`, c.tiktok && `https://www.tiktok.com/@${c.tiktok}`, c.youtube, c.facebook].filter(Boolean);
  // Couples and families are an Organization; entityName is the person behind a brand-style account name.
  const isPerson = c.entityType !== "Organization";
  const counter = (platform, count, label = "followers") => count && { "@type": "InteractionCounter", interactionType: "https://schema.org/FollowAction", userInteractionCount: count, description: `${platform} ${label}` };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: `${c.name} | ${t("WEARD Creator Roster")}`,
        inLanguage: SITE_LOCALES.find((l) => l.code === locale).htmlLang,
        dateModified: lastUpdated,
        isPartOf: { "@id": `${origin}/#website` },
        mainEntity: {
          "@type": isPerson ? "Person" : "Organization",
          "@id": `${url}#${isPerson ? "person" : "organization"}`,
          name: c.entityName || c.name,
          alternateName: c.entityName ? [c.name, c.handle] : c.handle,
          description: t(bioFor(c.name) || c.summary),
          image: `${origin}${c.image}`,
          ...(isPerson ? { jobTitle: locale === "en" ? asCreator(c.category) : /creator$/i.test(c.category) ? t(c.category) : `${t(c.category)}${t("creator")}`, memberOf: { "@id": `${origin}/#organization` } } : {}),
          url,
          sameAs,
          agentInteractionStatistic: [counter("Instagram", s.instagram_followers), counter("TikTok", s.tiktok_followers), counter("YouTube", s.youtube_subscribers, "subscribers"), counter("Facebook", s.facebook_followers)].filter(Boolean),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home"), item: `${origin}${withLocale("/", locale)}` },
          { "@type": "ListItem", position: 2, name: t("Roster"), item: `${origin}${withLocale("/roster", locale)}` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;
};
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c")}</script>`;
// Page type for About and Contact, and the full creator list for the roster.
const pageJsonLd = (path, title, locale = "en") => {
  const url = `${origin}${withLocale(`/${path}`, locale)}`;
  const type = { about: "AboutPage", contact: "ContactPage", roster: "CollectionPage" }[path];
  if (!type) return "";
  return jsonLd({
    "@type": type,
    "@id": `${url}#page`,
    url,
    name: title,
    inLanguage: SITE_LOCALES.find((l) => l.code === locale).htmlLang,
    dateModified: lastUpdated,
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#organization` },
    ...(path === "roster" ? { mainEntity: { "@type": "ItemList", numberOfItems: share.length, itemListElement: share.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${origin}${withLocale(`/creators/${c.slug}`, locale)}`, name: c.name })) } } : {}),
  });
};
const fallback = (inner) => `<div id="root"><div class="seo-fallback">${navHtml}<main>${inner}</main>${footerHtml}</div></div>`;

const write = async (file, html) => {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
};

// Tells Google which English, Simplified and Traditional pages are the same page.
const siteHreflang = (path) => [...SITE_LOCALES, { code: "en", htmlLang: "x-default" }]
  .map((l) => `<link rel="alternate" hreflang="${l.htmlLang}" href="${origin}${withLocale(path, l.code)}" />`).join("\n    ");

// Home page: keep its own meta, add content and links.
const homeHtml = template.replace('<div id="root"></div>', fallback(
  `<h1>WEARD Management: creator talent management, UK and Asia</h1><p>WEARD is a highly curated, culturally fluent talent company representing distinctive creators and building brand partnerships across the UK and Asia.</p>${rosterLinks}<p><a href="/work">Campaigns: creator campaign case studies</a></p>`
)).replace("</head>", `${siteHreflang("/")}\n  </head>`);
await write("dist/index.html", homeHtml);
// Business-card QR code address: the home page (its canonical tag still points to /), served directly
// instead of through the 404 redirect.
await write("dist/card.html", homeHtml);

const creatorPages = new Map(share.map((c) => [`creators/${c.slug}`, c]));
for (const [path, title, description, body, card] of [...pages, ...creators]) {
  const url = `${origin}/${path}`;
  const creator = creatorPages.get(path);
  const inner = creator
    ? creatorHtml(creator)
    : `<h1>${escapeHtml(title.split(" | ")[0])}</h1><p>${escapeHtml(description)}</p><p>${escapeHtml(body)}</p>${["about", "roster", "asiancy"].includes(path) ? rosterLinks : ""}`;
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(description)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(description)}$2`)
    .replace('<div id="root"></div>', fallback(inner));
  if (card) {
    const image = `${origin}${card.image}`;
    html = html
      .replace(/(<meta\s+property="og:image"\s+content=")[^"]*("\s*\/?>)/, `$1${image}$2`)
      .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*("\s*\/?>)/, `$1${image}$2`)
      .replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(card.alt)}$2`)
      .replace(/(<meta\s+name="twitter:image:alt"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(card.alt)}$2`)
      .replace(/(<meta\s+property="og:type"\s+content=")[^"]*("\s*\/?>)/, `$1profile$2`);
  }
  if (creator) html = html.replace("</head>", `${creatorJsonLd(creator)}\n  </head>`);
  const pageLd = pageJsonLd(path, title);
  if (pageLd) html = html.replace("</head>", `${pageLd}\n  </head>`);
  if (path !== "asiancy") html = html.replace("</head>", `${siteHreflang(`/${path}`)}\n  </head>`);
  // Written as dist/<path>.html (not <path>/index.html): GitHub Pages then serves /about directly,
  // matching the canonical tag and sitemap, instead of 301-redirecting to /about/.
  await write(join("dist", `${path}.html`), html);
}

// Market pages (English only): full wording, FAQ and service details for Google and AI tools.
for (const m of LANDING) {
  const url = `${origin}${m.path}`;
  const items = (rows) => rows.map(([title, body]) => `<li><strong>${escapeHtml(title)}</strong>: ${escapeHtml(body)}</li>`).join("");
  const inner = `<p>${m.label ? escapeHtml(m.label) : '<a href="/asiancy">Asiancy by WEARD</a>'}</p><h1>${escapeHtml(m.title.join(" "))}</h1><p>${escapeHtml(m.answer)}</p>`
    + `<h2>${escapeHtml(m.pointsTitle.join(" "))}</h2><ol>${items(m.points)}</ol>`
    + `<h2>${m.creatorsLabel || "Creators to consider"}</h2><p>${escapeHtml(m.experience)}</p><ul>${m.creators.map(([slug, why]) => `<li><a href="/creators/${slug}">${escapeHtml(share.find((c) => c.slug === slug).name)}</a>: ${escapeHtml(why)}</li>`).join("")}</ul>`
    + `<h2>How it works</h2><ol>${items(m.steps || MARKET_STEPS)}</ol>`
    + `<h2>Questions brands ask</h2>${m.faq.map(([q, a]) => `<h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p>`).join("")}`
    + `<h2>${SERVICES.includes(m) ? "Launching in the UK?" : "Other markets"}</h2><ul>${MARKETS.filter((o) => o !== m).map((o) => `<li><a href="${o.path}">${escapeHtml(o.name)} in the UK</a></li>`).join("")}</ul>`;
  let html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(m.metaTitle)}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace('<div id="root"></div>', () => fallback(inner));
  const social = { description: m.metaDescription, "og:title": m.metaTitle, "og:description": m.metaDescription, "og:url": url, "twitter:title": m.metaTitle, "twitter:description": m.metaDescription };
  for (const [name, value] of Object.entries(social)) html = html.replace(new RegExp(`(<meta\\s+(?:property|name)="${name}"\\s+content=")[^"]*("\\s*/?>)`, "s"), (_, a, b) => `${a}${escapeHtml(value)}${b}`);
  const ld = jsonLd({ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: m.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })
    + jsonLd({ "@type": "Service", "@id": `${url}#service`, name: m.title.join(" ").replace(/\.$/, ""), serviceType: m.serviceType || "Influencer marketing", description: m.metaDescription, url, provider: { "@id": `${origin}/#organization` }, ...(MARKETS.includes(m) ? { areaServed: "United Kingdom" } : m.area && { areaServed: m.area }) });
  await write(join("dist", `${m.path.slice(1)}.html`), html.replace("</head>", () => `${ld}\n  </head>`));
}

// Case studies (English only): the story, results and links to the live posts.
const WORK_INDEX = { path: "/work", metaTitle: PAGE_META.work.title, metaDescription: PAGE_META.work.description };
const videos = (w) => (w.parts || [w]).flatMap((o) => o.posts).flatMap((p) => p.items);
const creatorLink = (slug) => `<a href="/creators/${slug}">${escapeHtml(share.find((c) => c.slug === slug).name)}</a>`;
for (const w of [WORK_INDEX, ...WORK, ...STORIES]) {
  const url = `${origin}${w.path}`;
  const inner = w === WORK_INDEX
    ? `<h1>Campaigns</h1><p>${escapeHtml(w.metaDescription)}</p><ul>${LISTED.map((o) => `<li><a href="${o.path}">${escapeHtml(o.brand)}: ${escapeHtml(o.title)}</a>. ${escapeHtml(o.fact.join(" "))}.</li>`).join("")}</ul>`
    : `<p><a href="/work">Campaigns</a></p><h1>${escapeHtml(w.title)}</h1><p>${escapeHtml(w.intro)}</p><p>${w.parts ? `Brands: ${w.parts.map((o) => `<a href="${o.path}">${escapeHtml(o.brand)}</a>`).join(", ")}` : `Brand: ${escapeHtml(w.brand)}`}. Creators: ${w.creators.map(creatorLink).join(", ")}.</p>`
      + `<h2>Results</h2><ul>${w.results.map(([n, label]) => `<li>${escapeHtml(n)} ${escapeHtml(label)}</li>`).join("")}</ul><p>${escapeHtml(w.note)}</p>`
      + (w.parts ? w.parts.map((o) => `<h2>${escapeHtml(o.title)}</h2>${o.did.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}`).join("") : `<h2>${escapeHtml(w.headline)}</h2>${w.did.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}`)
      + (w.brands ? `<h2>Brand by brand</h2><ul>${w.brands.map(([b, , v, text]) => `<li>${escapeHtml(b)}: ${v} views. ${escapeHtml(text)}</li>`).join("")}</ul>` : "")
      + (videos(w).length ? `<h2>Videos</h2><ul>${videos(w).map((p) => `<li>${escapeHtml(p.label)}: ${p.links.map((l) => `<a href="${l.url}" rel="noopener">${l.platform}</a>, ${l.views} views`).join("; ")}</li>`).join("")}</ul>` : "")
      + (articleFor(w.key) ? `<h2>Worth a read</h2><p><a href="${articleFor(w.key).path}">${escapeHtml(articleFor(w.key).title)}</a></p>` : "")
      + `<h2>More campaigns</h2><ul>${LISTED.filter((o) => o !== w).map((o) => `<li><a href="${o.path}">${escapeHtml(o.brand)}: ${escapeHtml(o.title)}</a></li>`).join("")}</ul>`;
  let html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(w.metaTitle)}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace('<div id="root"></div>', () => fallback(inner));
  const social = { description: w.metaDescription, "og:title": w.metaTitle, "og:description": w.metaDescription, "og:url": url, "twitter:title": w.metaTitle, "twitter:description": w.metaDescription };
  // Link-preview picture, made by scripts/make-work-cards.mjs.
  const card = `/og${w.path}.jpg`;
  if (existsSync(`public${card}`)) {
    const alt = w === WORK_INDEX ? "Campaigns by WEARD Management creators" : `${w.brand || w.category}: ${w.title}`;
    Object.assign(social, { "og:image": `${origin}${card}`, "twitter:image": `${origin}${card}`, "og:image:alt": alt, "twitter:image:alt": alt });
  }
  for (const [name, value] of Object.entries(social)) html = html.replace(new RegExp(`(<meta\\s+(?:property|name)="${name}"\\s+content=")[^"]*("\\s*/?>)`, "s"), (_, a, b) => `${a}${escapeHtml(value)}${b}`);
  const crumbs = [["Home", "/"], ["Campaigns", "/work"], ...(w === WORK_INDEX ? [] : [[w.title, w.path]])];
  const ld = jsonLd({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${origin}${path}` })) });
  await write(join("dist", `${w.path.slice(1)}.html`), html.replace("</head>", () => `${ld}\n  </head>`));
}

// Articles (English only): full wording, sources and Article details for Google.
const ARTICLE_INDEX = { path: "/articles", title: "Articles", metaTitle: PAGE_META.articles.title, metaDescription: PAGE_META.articles.description };
const articleText = (text) => linkParts(text).map((p) => (typeof p === "string" ? escapeHtml(p) : `<a href="${escapeHtml(p[1])}" rel="noopener">${escapeHtml(p[0])}</a>`)).join("");
const articleList = (items) => `<ul>${items.map((a) => `<li><a href="${a.path}">${escapeHtml(a.title)}</a></li>`).join("")}</ul>`;
for (const a of [ARTICLE_INDEX, ...ARTICLES]) {
  const url = `${origin}${a.path}`;
  const isIndex = a === ARTICLE_INDEX;
  const inner = isIndex
    ? `<h1>Articles</h1><p>${escapeHtml(a.metaDescription)}</p>${articleList(ARTICLES)}`
    : `<article><p><a href="/articles">Articles</a></p><h1>${escapeHtml(a.title)}</h1><p>By WEARD Management</p><p>${escapeHtml(a.lead)}</p>`
      + a.sections.map(([h, ps]) => `<h2>${escapeHtml(h)}</h2>${ps.map((p) => `<p>${articleText(p)}</p>`).join("")}`).join("")
      + `<p><a href="${a.cta[1]}">${escapeHtml(a.cta[0])}</a></p></article><h2>More articles</h2>${articleList(ARTICLES.filter((o) => o !== a))}`;
  let html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(a.metaTitle)}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace('<div id="root"></div>', () => fallback(inner));
  // Link-preview picture, made by scripts/make-article-cards.mjs.
  const image = `${origin}/og${a.path}.jpg`;
  const social = { description: a.metaDescription, "og:title": a.metaTitle, "og:description": a.metaDescription, "og:url": url, "twitter:title": a.metaTitle, "twitter:description": a.metaDescription, "og:image": image, "twitter:image": image, "og:image:alt": a.title, "twitter:image:alt": a.title, ...(isIndex ? {} : { "og:type": "article" }) };
  for (const [name, value] of Object.entries(social)) html = html.replace(new RegExp(`(<meta\\s+(?:property|name)="${name}"\\s+content=")[^"]*("\\s*/?>)`, "s"), (_, x, y) => `${x}${escapeHtml(value)}${y}`);
  const crumbs = [["Home", "/"], ["Articles", "/articles"], ...(isIndex ? [] : [[a.title, a.path]])];
  const ld = jsonLd({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${origin}${path}` })) })
    + (isIndex ? "" : jsonLd({ "@type": "Article", "@id": `${url}#article`, headline: a.title, description: a.metaDescription, image, url, inLanguage: "en-GB", ...(a.published ? { datePublished: a.published, dateModified: a.updated || a.published } : {}), author: { "@id": `${origin}/#organization` }, publisher: { "@id": `${origin}/#organization` } }));
  await write(join("dist", `${a.path.slice(1)}.html`), html.replace("</head>", () => `${ld}\n  </head>`));
}

// Simplified and Traditional Chinese versions of every page except Asiancy (built below).
for (const { code: locale, htmlLang } of SITE_LOCALES.filter((l) => l.code !== "en")) {
  const t = createTranslator(getMessages(locale));
  const at = (path) => withLocale(path, locale);
  const e = (text) => escapeHtml(t(text));
  const nav = `<nav aria-label="${e("Primary")}">${[["/", "Home"], ["/about", "About Us"], ["/roster", "Roster"], ["/asiancy", "Asiancy"], ["/contact", "Contact"]].map(([path, label]) => `<a href="${at(path)}">${e(label)}</a>`).join(" ")}</nav>`;
  const footer = `<footer><p><a href="${at("/contact")}">${e("Contact")}</a> · <a href="${at("/privacy")}">${e("Privacy")}</a> · <a href="${at("/terms")}">${e("Terms")}</a> · <a href="mailto:info@weardmgmt.com">info@weardmgmt.com</a></p><p>© WEARD Management Limited</p></footer>`;
  const list = `<h2>${e("Roster")}</h2><ul>${share.map((c) => `<li><a href="${at(`/creators/${c.slug}`)}">${escapeHtml(c.name)}</a>：${e(c.category)}。${e(c.summary)}</li>`).join("")}</ul>`;
  const build = async (path, { title, description, body, image, alt, type, ld }) => {
    const url = `${origin}${at(path)}`;
    const attr = (html, name, value) => html.replace(new RegExp(`(<meta\\s+(?:property|name)="${name}"\\s+content=")[^"]*("\\s*/?>)`, "s"), (_, a, b) => `${a}${escapeHtml(value)}${b}`);
    let html = template
      .replace(/<html lang="[^"]*">/, `<html lang="${htmlLang}">`)
      .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
      .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
      .replace('<div id="root"></div>', () => `<div id="root"><div class="seo-fallback">${nav}<main>${body}</main>${footer}</div></div>`);
    const social = { description, "og:title": title, "og:description": description, "og:url": url, "twitter:title": title, "twitter:description": description };
    if (image) Object.assign(social, { "og:image": image, "twitter:image": image, "og:image:alt": alt, "twitter:image:alt": alt, "og:type": type });
    for (const [name, value] of Object.entries(social)) html = attr(html, name, value);
    html = html.replace("</head>", () => `${siteHreflang(path)}\n    ${ld || ""}\n  </head>`);
    const file = join("dist", `${at(path).slice(1)}.html`);
    await write(file, html);
    // /zh-hans is both a page and a folder; the copy inside the folder covers either way of serving it.
    if (path === "/") await write(join("dist", at(path).slice(1), "index.html"), html);
  };
  const meta = SITE_META[locale];
  await build("/", { ...meta.home, body: `<h1>${escapeHtml(meta.home.title)}</h1><p>${escapeHtml(meta.home.description)}</p>${list}` });
  for (const path of ["about", "roster", "contact", "privacy", "terms"]) {
    const { title, description } = meta[path];
    await build(`/${path}`, { title, description, ld: pageJsonLd(path, title, locale), body: `<h1>${escapeHtml(title.split(" | ")[0])}</h1><p>${escapeHtml(description)}</p>${["about", "roster"].includes(path) ? list : ""}` });
  }
  for (const c of share) {
    const s = stats[c.slug] || {};
    const reach = [["Instagram", s.instagram_followers], ["TikTok", s.tiktok_followers], ["YouTube", s.youtube_subscribers], ["Facebook", s.facebook_followers]].filter(([, n]) => n);
    await build(`/creators/${c.slug}`, {
      title: `${c.name} | ${t("WEARD Creator Roster")}`,
      description: `${c.name}（${c.handle}）：${t(c.summary)}由 WEARD Management 代理。`,
      image: `${origin}/og/${c.slug}.jpg`, alt: `${c.name}, WEARD Management`, type: "profile",
      ld: creatorJsonLd(c, locale),
      body: `<article><h1>${escapeHtml(c.name)}</h1><p>${e(c.category)}（${escapeHtml(c.handle)}）</p><p>${e(bioFor(c.name) || c.summary)}</p><ul>${reach.map(([p, n]) => `<li>${p}：${compact(n)}</li>`).join("")}</ul><p><a href="${at("/contact")}">${e("Contact")}</a> · <a href="${at("/roster")}">${e("Roster")}</a></p></article>`,
    });
  }
}

// Asiancy in each language: /asiancy (English) plus /<lang>/asiancy, each with its own title,
// description, html lang, translated content, and hreflang links to every other version.
const hreflangLinks = ASIANCY_LANGS.map((l) => `<link rel="alternate" hreflang="${l.htmlLang}" href="${origin}${l.path}" />`).join("\n    ")
  + `\n    <link rel="alternate" hreflang="x-default" href="${origin}/asiancy" />`;
for (const l of ASIANCY_LANGS) {
  const t = ASIANCY_COPY[l.code];
  const url = `${origin}${l.path}`;
  const switcher = `<p>${ASIANCY_LANGS.map((o) => `<a href="${o.path}" hreflang="${o.htmlLang}" lang="${o.htmlLang}">${escapeHtml(o.label)}</a>`).join(" · ")}</p>`;
  const inner = `${switcher}<h1>Asiancy</h1><p>${escapeHtml(t.kicker)}</p><h2>${escapeHtml(t.introLines.join(" "))}</h2><p>${escapeHtml(t.introCopy)}</p>`
    + (t.whoLine ? `<p>${escapeHtml(t.whoLine)}</p>` : "")
    + (t.ukLaunch ? `<h2>${escapeHtml(t.ukLaunch.title.join(" "))}</h2><p>${escapeHtml(t.ukLaunch.answer)}</p>` : "")
    + `<h2>${escapeHtml(t.statementTitle.join(""))}</h2><p>${escapeHtml(t.statementBody)}</p>`
    + `<ul>${t.services.map(([title, body]) => `<li><strong>${escapeHtml(title)}</strong>: ${escapeHtml(body)}</li>`).join("")}</ul>`
    + (t.faq ? `<h2>${escapeHtml(t.faqTitle)}</h2>${t.faq.map(([q, a]) => `<h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p>`).join("")}` : "")
    + (l.code === "en" ? `<h2>Choose your home market</h2><ul>${MARKETS.map((m) => `<li><a href="${m.path}">${escapeHtml(m.name)} in the UK</a></li>`).join("")}</ul>` : "")
    + `<p><a href="/contact">${escapeHtml(t.callButton)}</a></p>`;
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${l.htmlLang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(t.metaTitle)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(t.metaDescription)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${url}$2\n    ${hreflangLinks}`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(t.metaTitle)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(t.metaDescription)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(t.metaTitle)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/s, `$1${escapeHtml(t.metaDescription)}$2`)
    .replace('<div id="root"></div>', () => {
      // Chinese Asiancy pages link to the Chinese versions of the other pages.
      const page = fallback(inner);
      if (!SITE_LOCALES.some((o) => o.code === l.code && o.code !== "en")) return page;
      const tl = createTranslator(getMessages(l.code));
      return page.replace(/<a href="(\/(?:about|roster|contact|privacy|terms)?)">([^<]*)<\/a>/g, (_, href, text) => `<a href="${withLocale(href, l.code)}">${tl(text)}</a>`);
    });
  // FAQ structured data (English page only, where the FAQ exists) so search and AI tools can quote it.
  const faqLd = t.faq ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }).replaceAll("<", "\\u003c")}</script>\n  ` : "";
  const serviceLd = jsonLd({
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Asiancy by WEARD",
    serviceType: "UK–Asia influencer marketing and creator campaign management",
    description: t.metaDescription,
    url,
    provider: { "@id": `${origin}/#organization` },
    areaServed: ["United Kingdom", "Hong Kong", "China", "Thailand", "APAC"],
  });
  await write(join("dist", `${l.path.slice(1)}.html`), html.replace("</head>", `${faqLd}${serviceLd}\n  </head>`));
}

// Sitemap: the main pages from public/sitemap.xml, then one URL per creator in creator-share.json
// (so a new creator is listed automatically), then the Asiancy language pages, all with <lastmod>.
const sitemapUrl = (path, freq, priority) => `  <url>\n    <loc>${origin}${path}</loc>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
const sitemap = (await readFile("dist/sitemap.xml", "utf8")).replace(/[ \t]*<url>\s*<loc>[^<]*\/creators\/[^<]*<\/loc>[\s\S]*?<\/url>\n?/g, "");
const creatorUrls = share.map((c) => sitemapUrl(`/creators/${c.slug}`, "monthly", "0.6")).join("");
const chineseUrls = SITE_LOCALES.filter((l) => l.code !== "en").flatMap((l) => ["/", "/about", "/roster", "/contact", "/privacy", "/terms", ...share.map((c) => `/creators/${c.slug}`)].map((path) => sitemapUrl(withLocale(path, l.code), "monthly", "0.6"))).join("");
const languageUrls = ASIANCY_LANGS.filter((l) => l.code !== "en").map((l) => sitemapUrl(l.path, "monthly", "0.7")).join("");
await writeFile("dist/sitemap.xml", sitemap.replace("</urlset>", `${[WORK_INDEX, ...WORK, ...STORIES, ...LANDING, ARTICLE_INDEX, ...ARTICLES].map((m) => sitemapUrl(m.path, "monthly", "0.8")).join("")}${creatorUrls}${languageUrls}${chineseUrls}</urlset>`).replace(/(<loc>[^<]*<\/loc>)/g, `$1\n    <lastmod>${lastUpdated}</lastmod>`));

// /llms.txt and /llms-full.txt: a plain-text summary of WEARD for AI tools. The creator list comes from
// creator-share.json and the Asiancy text from asiancy-i18n.js, so both stay in step with the site.
const en = ASIANCY_COPY.en;
const contactBlock = `## Contact

- Email: info@weardmgmt.com
- Contact page: ${origin}/contact
- Instagram: https://www.instagram.com/weardmgmt
`;
await writeFile("dist/llms.txt", `# WEARD Management

> WEARD Management Limited is a creator talent management and influencer marketing agency connecting distinctive creators with brands across the UK, Asia and APAC. Asiancy is its UK–Asia service for market-entry and cross-border creator campaigns.

[Full WEARD reference, including every creator](${origin}/llms-full.txt)

## Primary pages

- [Home](${origin}/): Agency overview, creator highlights and brand partnerships.
- [About](${origin}/about): WEARD's creator-first, culturally fluent approach.
- [Creator roster](${origin}/roster): Every creator WEARD represents.
- [Asiancy](${origin}/asiancy): UK–Asia influencer marketing and UK launch campaigns for Asian brands.
${SERVICES.map((m) => `- [${m.name}](${origin}${m.path}): ${m.metaDescription}`).join("\n")}
- [Contact](${origin}/contact): Brand campaign enquiries and creator representation applications.

## Case studies

${WORK.map((w) => `- [${w.brand}: ${w.title}](${origin}${w.path}): ${w.intro.replaceAll("\n", " ")} ${w.fact.join(" ")}.`).join("\n")}

## Articles

${ARTICLES.map((a) => `- [${a.title}](${origin}${a.path}): ${a.metaDescription}`).join("\n")}

## Launching in the UK, by home market

${MARKETS.map((m) => `- [${m.name}](${origin}${m.path}): ${m.metaDescription}`).join("\n")}

## Full Chinese sites

- [简体中文](${origin}/zh-hans): Simplified Chinese
- [繁體中文](${origin}/zh-hant): Traditional Chinese

## Asiancy in other languages

${ASIANCY_LANGS.filter((l) => l.code !== "en").map((l) => `- [${l.label}](${origin}${l.path})`).join("\n")}

${contactBlock}`);
await writeFile("dist/llms-full.txt", `# WEARD Management: service and creator reference

WEARD Management Limited is a creator-first talent management and influencer marketing agency. It represents creators and manages brand partnerships across the UK, Asia and APAC.

## Asiancy

${en.whoLine}

### ${en.ukLaunch.title.join(" ")}

${en.ukLaunch.answer}

### ${en.faqTitle}

${en.faq.map(([q, a]) => `**${q}** ${a}`).join("\n\n")}

${LANDING.map((m) => `## ${m.title.join(" ")}\n\n${m.answer}\n\n${m.points.map(([t, b]) => `- ${t}: ${b}`).join("\n")}\n\n${m.experience}\n\n${m.faq.map(([q, a]) => `**${q}** ${a}`).join("\n\n")}`).join("\n\n")}

## Creator roster

${share.map((c) => `- [${c.name}](${origin}/creators/${c.slug}) (${c.handle}), ${c.category}: ${c.summary}`).join("\n")}

${contactBlock}
Last updated: ${lastUpdated}
`);

// GitHub Pages shows "not found" for /about/ when only about.html exists, and Google had listed one such address.
// The same page is saved as about/index.html too. Its canonical tag still names the address without the slash.
for (const file of await readdir("dist", { recursive: true })) {
  if (!file.endsWith(".html") || /(^|\/)(index|404)\.html$/.test(file)) continue;
  const folder = join("dist", file.slice(0, -5));
  await mkdir(folder, { recursive: true });
  await cp(join("dist", file), join(folder, "index.html"));
}
