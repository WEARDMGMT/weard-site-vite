import test from "node:test";
import assert from "node:assert/strict";
import { getMessages } from "../src/i18n/messages.js";
import { createTranslator } from "../src/i18n/translate.js";
import { localeFromPath, stripLocale, withLocale } from "../src/i18n/routes.js";

test("both Chinese versions translate the same text and keep every placeholder", () => {
  const hans = getMessages("zh-hans"), hant = getMessages("zh-hant");
  assert.deepEqual(Object.keys(hans).filter((k) => !(k in hant)), []);
  assert.deepEqual(Object.keys(hant).filter((k) => !(k in hans)), []);
  for (const catalog of [hans, hant]) for (const [key, value] of Object.entries(catalog)) {
    assert.ok(value.trim(), key);
    for (const [slot] of key.matchAll(/\$\{\w+\}/g)) assert.ok(value.includes(slot), `${key} lost ${slot}`);
  }
});
test("sentences with names translate; unknown text stays English", () => {
  const t = createTranslator(getMessages("zh-hans"));
  assert.equal(t("why brands collab with Joshua"), "品牌为何与 Joshua 合作");
  assert.equal(t("Remove Immi Faith from your shortlist"), "将 Immi Faith 从候选名单移除");
  assert.equal(t(" combined followers across 13 creators").trim(), "粉丝总数，来自 13 位创作者");
  assert.equal(t("Something brand new"), "Something brand new");
  assert.equal(createTranslator(null)("Home"), "Home");
});
test("addresses convert between languages", () => {
  assert.equal(localeFromPath("/zh-hant/about"), "zh-hant");
  assert.equal(localeFromPath("/zh-hansom"), "en");
  assert.equal(stripLocale("/zh-hans/"), "/");
  assert.equal(withLocale("/", "zh-hans"), "/zh-hans");
  assert.equal(withLocale("/zh-hans/roster", "zh-hant"), "/zh-hant/roster");
  assert.equal(withLocale("/zh-hans/roster", "en"), "/roster");
});
