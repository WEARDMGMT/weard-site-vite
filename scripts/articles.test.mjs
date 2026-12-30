import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { ARTICLES, articleFor, articleFromPath, linkParts } from "../src/weard/articles.js";
import { STORIES, WORK } from "../src/weard/work.js";

test("articles are complete, unique and have a link-preview picture", () => {
  for (const field of ["key", "path", "title", "metaTitle", "metaDescription", "lead"]) assert.equal(new Set(ARTICLES.map((a) => a[field])).size, ARTICLES.length, field);
  for (const a of ARTICLES) {
    assert.ok(a.metaTitle.length <= 70 && a.metaDescription.length <= 180, a.key);
    assert.equal(articleFromPath(`${a.path}/`), a);
    assert.ok(a.sections.length > 2 && a.sections.every(([h, ps]) => h && ps.length), a.key);
    assert.ok(a.cta[1].startsWith("/"), a.key);
    for (const text of a.sections.flatMap(([, ps]) => ps)) for (const part of linkParts(text)) assert.ok(typeof part === "string" ? !/[[\]]/.test(part) : part[1].startsWith("https://"), `${a.key}: ${part}`);
    assert.ok(existsSync(`public/og${a.path}.jpg`), `${a.key}: run scripts/make-article-cards.mjs`);
  }
  const pages = new Set([...WORK, ...STORIES].map((w) => w.key));
  const linked = ARTICLES.flatMap((a) => a.campaigns);
  assert.equal(new Set(linked).size, linked.length);
  for (const key of linked) assert.ok(pages.has(key) && articleFor(key), key);
  assert.ok(existsSync("public/og/articles.jpg"));
  assert.equal(articleFromPath("/work"), null);
});
