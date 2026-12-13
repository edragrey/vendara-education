import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const theme = readFileSync(new URL("../src/theme.js", import.meta.url), "utf8");

test("Black is distinct from Dark, and Auto clears the shared and legacy choices", () => {
  const values = new Map([["tb-theme", "dark"], ["ccc-theme", "light"]]);
  const root = { dataset: {} };
  const buttons = ["light", "dark", "black", "auto"].map(set => ({
    dataset: { set },
    setAttribute(key, value) { this[key] = value; },
    addEventListener(key, fn) { this[key] = fn; },
    closest() { return null; },
  }));
  const doc = {
    documentElement: root,
    querySelectorAll: selector => selector === "[data-theme-pick] button" ? buttons : [],
    addEventListener() {},
  };
  runInNewContext(theme, {
    document: doc,
    window: { addEventListener() {} },
    localStorage: { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v), removeItem: k => values.delete(k) },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
  });
  assert.equal(root.dataset.theme, "dark");
  for (const button of buttons) {
    button.click();
    const value = button.dataset.set === "auto" ? undefined : button.dataset.set;
    assert.equal(root.dataset.theme, value);
    assert.equal(values.get("tb-theme"), value);
    assert.deepEqual(buttons.filter(b => b["aria-pressed"] === "true"), [button]);
  }
  assert.equal(values.size, 0);
});
