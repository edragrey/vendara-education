import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { models, questions, walletAfter } from "../src/course-lab-model.js";

test("EN and ES mount the same exercises in the same lessons", () => {
  const instances = new Set();
  for (const name of readdirSync("content/course").filter((f) =>
    f.endsWith(".md"),
  )) {
    const keys = (dir) =>
      Array.from(
        readFileSync(dir + "/course/" + name, "utf8").matchAll(
          /data-lab="([^"]+)"/g,
        ),
        (m) => m[1],
      );
    const en = keys("content");
    if (!en.length) continue;
    assert.deepEqual(en, keys("content-es"), name);
    for (const id of en) {
      assert(questions[id], id);
      instances.add(id);
    }
  }
  assert.deepEqual(instances, new Set(Object.keys(questions)));
  for (const [id, [q, correct, ...answers]] of Object.entries(questions)) {
    assert(q.split("|").length === 2, id);
    assert(answers[correct] && answers.length >= 2, id);
    for (const [label, reason] of answers) {
      assert(label && reason.split("|").length === 2, id);
      if (!label.includes("|")) assert(/\d/.test(label), id);
    }
  }
});
test("permission alone never moves funds, unused permission depends on the limit", () => {
  assert.deepEqual(walletAfter(0, false), [100, 0, 0]);
  assert.deepEqual(walletAfter(100, false), [100, 0, 100]);
  assert.deepEqual(walletAfter(20, true), [80, 10, 0]);
  assert.deepEqual(walletAfter(100, true), [80, 10, 80]);
  assert.throws(() => walletAfter(0, true), RangeError);
});
test("all slider positions give finite values and contain the initial point", () => {
  for (const [key, m] of Object.entries(models)) {
    const [min, max, step, initial] = m.range;
    assert(questions[key] && step > 0 && min <= initial && initial <= max, key);
    assert(Number.isInteger((initial - min) / step));
    for (let x = min; x <= max; x += step) {
      assert(Number.isFinite(m.value(x)), key);
      if (m.compare) assert(Number.isFinite(m.compare(x)), key);
      for (const [, num] of m.details(x)) assert(Number.isFinite(num), key);
    }
  }
});
test("DeFi examples agree with the worked calculations", () => {
  const { swap, pool, peg, loan, yield: income, stress } = models;
  assert.equal(swap.value(100), 101);
  assert.equal(swap.value(1000), 110);
  assert.equal(swap.details(1000)[0][1].toFixed(2), "9.09");
  assert.equal(pool.value(2000), 0);
  assert.equal(pool.value(3000).toFixed(2), "-101.02");
  assert.equal(peg.value(94), 940);
  assert.equal(loan.value(1562.5), 0);
  assert.equal(loan.value(1500), -100);
  assert.equal(income.value(4).toFixed(2), "2.08");
  assert.equal(stress.value(90).toFixed(2), "-197.12");
  assert.equal(stress.compare(90).toFixed(2), "-100.63");
  assert(stress.value(99) > -25 && stress.compare(99) > -25);
});
test("check costs, prices and weights in the other courses", () => {
  const { exit, book, percent, recovery, index, contract, inflation } = models;
  assert.equal(exit.value(93.5), -7.8);
  assert.equal(book.value(4), 10.5);
  assert.equal(percent.value(10), 50);
  assert.equal(recovery.value(65), -35);
  assert.equal(index.value(80), 3.6);
  assert.equal(contract.value(70), -10);
  assert.equal(contract.compare(70), -2);
  assert.equal(contract.compare(90), 8);
  assert.equal(inflation.value(2), 112.2);
});
