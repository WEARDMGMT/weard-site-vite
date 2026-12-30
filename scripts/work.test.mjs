import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { WORK, dealsFor, workFromPath } from "../src/weard/work.js";

test("case studies are complete, unique and point at real creators and files", () => {
  const slugs = new Set(JSON.parse(readFileSync("src/weard/creator-share.json", "utf8")).map((c) => c.slug));
  for (const field of ["key", "path", "title", "metaTitle", "metaDescription"]) assert.equal(new Set(WORK.map((w) => w[field])).size, WORK.length, field);
  for (const w of WORK) {
    assert.ok(!/\b(saves|impressions|watch time|story views|link clicks|sign-ups)\b/i.test(JSON.stringify(w)), `${w.key}: private insight`);
    assert.ok(w.metaTitle.length <= 70 && w.metaDescription.length <= 180, w.key);
    assert.equal(workFromPath(`${w.path}/`), w);
    for (const slug of w.creators) {
      assert.ok(slugs.has(slug), slug);
      assert.ok(dealsFor(slug).some((d) => d.to === w.key), slug);
    }
    const items = w.posts.flatMap((p) => p.items);
    for (const p of items) assert.ok(w.creators.includes(p.by) && p.links.length, p.label);
    for (const file of [w.logo, w.image, w.video, w.loop, ...(w.brands || []).map((b) => b[1]), ...items.flatMap((p) => [p.video, p.image])]) assert.ok(!file || existsSync(`public${file}`), file);
  }
});
