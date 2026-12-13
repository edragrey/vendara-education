import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { marked } from "marked";
import { addExperiment } from "../lib/lesson-experiments.js";

const cases = JSON.parse(readFileSync("content/lesson-experiments.json", "utf8"));
test("every core lesson has a single exercise in both languages", () => {
  for (const [dir, lang] of [["content", "en"], ["content-es", "es"]]) {
    const used = [];
    for (const name of readdirSync(dir + "/course").filter(f => f.endsWith(".md"))) {
      const [, meta, body] = readFileSync(dir + "/course/" + name, "utf8").split(/^---\n/m);
      if (/^kind:/m.test(meta)) continue;
      const slug = name.split("--")[1].replace(/^\d+-|\.md$/g, "");
      const labs = body.match(/data-lab=/g) || [];
      assert.equal(labs.length + Number(Object.hasOwn(cases, slug)), 1, name);
      if (labs.length) continue;
      used.push(slug);
      const html = marked.parse(addExperiment(body, slug, lang));
      assert.equal(html.split("data-experiment=").length, 2, name);
      assert(html.indexOf("<p>") < html.indexOf("data-experiment="), name);
      if (slug === "replay-the-narrative") {
        assert(html.indexOf("data-experiment=") < html.indexOf("<details>"));
      }
    }
    assert.deepEqual(used.sort(), Object.keys(cases).sort());
  }
});

test("each prediction has one unambiguous answer and a bilingual explanation", () => {
  for (const [slug, entry] of Object.entries(cases)) {
    for (const lang of ["en", "es"]) {
      const { question, choices, why } = entry[lang];
      assert(question.length > 20 && why.length > 20, slug);
      if (choices) {
        assert.equal(new Set(choices).size, 2, slug);
        assert(choices[entry.correctIndex], slug);
        assert.equal(entry.answer, undefined, slug);
      } else {
        assert(Number.isFinite(entry.answer) && entry.answer >= 0, slug);
        assert.equal(entry.correctIndex, undefined, slug);
      }
    }
  }
});
