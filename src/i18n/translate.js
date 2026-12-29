// Looks English text up in a translation list. No match means the English is returned unchanged,
// so a missing translation never breaks a page. Keys may contain ${placeholders}.
export const normalise = (text) => text.replace(/\s+/g, " ").trim();
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function createTranslator(messages) {
  if (!messages) return (text) => text;
  const patterns = Object.entries(messages)
    .filter(([key]) => /\$\{\w+\}/.test(key))
    .map(([key, value]) => {
      const names = [...key.matchAll(/\$\{(\w+)\}/g)].map((m) => m[1]);
      const source = key.split(/\$\{\w+\}/).map(escapeRe).join("(.+?)");
      return { re: new RegExp(`^${source}$`), names, value };
    });
  return (text) => {
    if (typeof text !== "string") return text;
    const key = normalise(text);
    if (!key || !/[A-Za-z]/.test(key)) return text;
    const keep = (value) => text.match(/^\s*/)[0] + value + text.match(/\s*$/)[0];
    if (Object.hasOwn(messages, key)) return keep(messages[key]);
    for (const { re, names, value } of patterns) {
      const match = key.match(re);
      // Inserted words (a category, a country) are translated too when we know them.
      if (match) return keep(names.reduce((out, name, i) => out.replaceAll(`\${${name}}`, messages[match[i + 1]] ?? match[i + 1]), value));
    }
    return text;
  };
}
