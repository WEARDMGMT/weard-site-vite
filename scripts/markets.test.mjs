import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANDING as MARKETS, marketFromPath } from "../src/weard/markets.js";
import { LISTED } from "../src/weard/work.js";

test("market pages are complete, unique and point at real creators", () => {
  const slugs = new Set(JSON.parse(readFileSync("src/weard/creator-share.json", "utf8")).map((c) => c.slug));
  for (const field of ["key", "path", "metaTitle", "metaDescription", "answer"]) assert.equal(new Set(MARKETS.map((m) => m[field])).size, MARKETS.length, field);
  for (const m of MARKETS) {
    assert.ok(m.metaTitle.length <= 70 && m.metaDescription.length <= 180, m.key);
    for (const [slug] of m.creators) assert.ok(slugs.has(slug), slug);
    for (const key of m.work || []) assert.ok(LISTED.some((w) => w.key === key), `${m.key}: ${key}`);
    assert.equal(marketFromPath(`${m.path}/`), m);
  }
  assert.equal(marketFromPath("/asiancy"), null);
});

test("the security setting is the same everywhere and lets the consented trackers report", () => {
  const rule = (file, find) => readFileSync(file, "utf8").match(find)[1];
  const rules = [rule("index.html", /Content-Security-Policy" content="([^"]+)"/), rule("vercel.json", /Content-Security-Policy",\s*"value": "([^"]+)"/), rule("public/_headers", /Content-Security-Policy: (.+)/)];
  assert.equal(new Set(rules.map((r) => r.trim())).size, 1);
  assert.match(rules[0], /connect-src[^;]*https:\/\/aplo-evnt\.com/);
  assert.match(rules[0], /script-src[^;]*https:\/\/js-eu1\.hs-analytics\.net/);
});
