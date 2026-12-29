import { SITE_LOCALES, localeFromPath, withLocale } from "./routes.js";
import { createTranslator } from "./translate.js";

// The language comes from the address and stays fixed until the page reloads: switching
// language is an ordinary link to the other version of the page.
export const LOCALE = typeof window === "undefined" ? "en" : localeFromPath(window.location.pathname);
export const HTML_LANG = SITE_LOCALES.find((l) => l.code === LOCALE).htmlLang;
export const localPath = (path) => withLocale(path, LOCALE);

let translator = (text) => text;
export const tr = (text) => translator(text);

// Translations are downloaded only on Chinese pages, so the English site stays the same size.
export async function loadTranslations() {
  if (LOCALE === "en") return;
  const { getMessages } = await import("./messages.js");
  translator = createTranslator(getMessages(LOCALE));
}
