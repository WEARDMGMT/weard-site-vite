import { LOCALE, tr } from "../index.js";

// Translates the text of every element as React creates it, so App.jsx can stay in plain English.
// On the English site it hands the props straight back.
const TEXT_PROPS = ["placeholder", "aria-label", "alt", "title"];
const SKIP = new Set(["script", "style", "code"]);
const isText = (child) => typeof child === "string" || typeof child === "number";

function translateChildren(type, children) {
  if (isText(children)) return typeof children === "string" ? tr(children) : children;
  if (!Array.isArray(children)) return children;
  const out = [...children];
  for (let i = 0; i < out.length; i += 1) {
    if (!isText(out[i])) continue;
    let end = i;
    while (end + 1 < out.length && isText(out[end + 1])) end += 1;
    // "Enquire about {name}" arrives in pieces: try the whole sentence first, then each piece.
    const whole = out.slice(i, end + 1).join("");
    const translated = tr(whole);
    if (translated !== whole) {
      out[i] = translated;
      for (let j = i + 1; j <= end; j += 1) out[j] = null;
    } else {
      for (let j = i; j <= end; j += 1) {
        out[j] = out[j] === "." && type === "p" ? "。" : typeof out[j] === "string" ? tr(out[j]) : out[j];
      }
    }
    i = end;
  }
  return out;
}

export function translateProps(type, props) {
  if (LOCALE === "en" || !props || SKIP.has(type)) return props;
  if (props.hrefLang) return props; // Language links keep their own language's name.
  const next = { ...props };
  if (props.children !== undefined) next.children = translateChildren(type, props.children);
  // An <option> without a value submits its text, so keep the English in what the team receives.
  if (type === "option" && props.value === undefined && typeof props.children === "string") next.value = props.children;
  for (const key of TEXT_PROPS) if (typeof props[key] === "string") next[key] = tr(props[key]);
  return next;
}
