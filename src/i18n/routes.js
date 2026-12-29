// Address rules for the Chinese versions of the site. Used by the app and by
// scripts/generate-seo-pages.mjs, so it must not touch the browser.
export const SITE_LOCALES = [
  { code: "en", htmlLang: "en-GB", label: "English", short: "EN" },
  { code: "zh-hans", htmlLang: "zh-Hans", label: "简体中文", short: "简" },
  { code: "zh-hant", htmlLang: "zh-Hant", label: "繁體中文", short: "繁" },
];
const PREFIX = /^\/(zh-hans|zh-hant)(?=\/|$)/;

export const localeFromPath = (path = "/") => path.match(PREFIX)?.[1] || "en";
// "/zh-hans/about" → "/about"
export const stripLocale = (path = "/") => path.replace(PREFIX, "").replace(/\/+$/, "") || "/";
// "/about" → "/zh-hans/about" (English addresses have no prefix)
export const withLocale = (path, locale) => {
  const base = stripLocale(path);
  return locale === "en" ? base : `/${locale}${base === "/" ? "" : base}`;
};
