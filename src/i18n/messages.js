import homeAbout from "./translations/home-about.js";
import creators from "./translations/creators.js";
import contactLegal from "./translations/contact-legal.js";
import supplemental from "./translations/supplemental.js";
import weard from "./translations/weard.js";

// Chinese translations by James Huang (Mercury), except weard.js: WEARD's own additions and
// corrections, which win over the others. Keys are the exact English text on the site.
export const getMessages = (locale) => (locale === "en" ? null : Object.assign(
  {}, ...[homeAbout, creators, contactLegal, supplemental, weard].map((catalog) => catalog[locale])
));
