'use strict';
const assert = require('node:assert/strict');

let checks = 0;
function equal(actual, expected) { assert.equal(actual, expected); checks++; }
function check(value) { assert.ok(value); checks++; }
function references(q) {
  assert.ok(Number.isInteger(q) && q > 0);
  return { unencumbered: 20 * q, poundsPerLevel: q, fullyEngaged: 30 * q };
}
function encumbranceLoad(q, pounds) {
  const excess = pounds - references(q).unencumbered;
  if (excess <= 0) return 0;
  return Math.floor(excess / q);
}
function physicalFunction(load) {
  return load < 3 ? 100 : load < 6 ? 75 : load < 8 ? 50 : load < 10 ? 25 : 0;
}
function applicableFunction(encumbrance, independentLoad, carryingSameLoad) {
  return physicalFunction(independentLoad + (carryingSameLoad ? 0 : encumbrance));
}
function finalRating(a, d, ranks, difficulty = 1, functionPercent = 100) {
  const numerator = BigInt(a + d) * ranks.reduce((n, r) => n * BigInt(10 + r), 1n)
    * 98n * 3n ** BigInt(difficulty - 1) * BigInt(functionPercent);
  const denominator = 10n ** BigInt(ranks.length) * 100n
    * 5n ** BigInt(difficulty - 1) * 100n;
  return Number(numerator / denominator);
}
function ordinaryEffects(rating, roll) {
  assert.ok(roll >= 2 && roll <= 99);
  return roll <= rating ? 1 + Math.floor((rating - roll) / 10) : 0;
}
function pushedOutput(q, allocatedLevels) {
  assert.ok(Number.isInteger(allocatedLevels) && allocatedLevels >= 0);
  return allocatedLevels === 0 ? null : 30 * q + 20 * allocatedLevels;
}

for (let a = 1; a <= 10; a++) for (let d = 0; d <= a; d++) {
  const q = a + d;
  const r = references(q);
  equal(r.fullyEngaged / r.unencumbered, 1.5);
  equal((r.fullyEngaged - r.unencumbered) / 10, q);
  equal(encumbranceLoad(q, 0), 0);
  for (let load = 0; load <= 10; load++) {
    const threshold = r.unencumbered + q * load;
    equal(encumbranceLoad(q, threshold), load);
    equal(encumbranceLoad(q, threshold + q - 0.5), load);
    if (load > 0) equal(encumbranceLoad(q, threshold - 0.5), load - 1);
  }
  equal(encumbranceLoad(q, r.fullyEngaged), 10);
  equal(applicableFunction(10, 0, false), 0);
  equal(applicableFunction(10, 0, true), 100);
  equal(pushedOutput(q, 0), null);
  for (let levels = 1; levels <= 40; levels++) {
    equal(pushedOutput(q, levels), r.fullyEngaged + levels * 20);
    if (levels > 1) equal(pushedOutput(q, levels) - pushedOutput(q, levels - 1), 20);
  }
  // A stronger foundation cannot increase encumbrance for the same load.
  if (q < 20) for (let pounds = 0; pounds <= 800; pounds++) {
    const oldLoadRatio = encumbranceLoad(q, pounds);
    const newLoadRatio = encumbranceLoad(q + 1, pounds);
    check(newLoadRatio <= oldLoadRatio);
  }
}

equal(encumbranceLoad(12, 251), 0);
equal(encumbranceLoad(12, 252), 1);
equal(encumbranceLoad(12, 359), 9);
equal(encumbranceLoad(12, 360), 10);
equal(encumbranceLoad(12, 240 + 6 + 6), 1);
equal(encumbranceLoad(12, 276), 3);
equal(encumbranceLoad(12, 312), 6);
equal(encumbranceLoad(12, 336), 8);
equal(physicalFunction(5), 75);
equal(physicalFunction(6), 50);
equal(applicableFunction(6, 3, false), 25);
equal(applicableFunction(6, 3, true), 75);
equal(applicableFunction(0, 3, false), 75);
equal(applicableFunction(10, 10, true), 0);

const fixtures = [
  ['Lower foundation', 2, 2, [2, 0, 0, 0]],
  ['Farmer', 6, 6, [6, 0, 0, 0]],
  ['Maximum general Exert', 10, 10, [10, 0, 0, 0]],
  ['Full specialization', 10, 10, [10, 10, 10, 10]],
];
const rows = fixtures.map(([name, a, d, ranks]) => {
  const q = a + d;
  const rating = finalRating(a, d, ranks);
  const levels = ordinaryEffects(rating, 2);
  return { name, q, ...references(q), ratingAtTestD1: rating,
    bestOrdinaryLevels: levels, pushedLb: pushedOutput(q, levels) };
});
equal(rows[0].pushedLb, 140);
equal(rows[1].ratingAtTestD1, 18);
equal(rows[1].pushedLb, 400);
equal(rows[2].ratingAtTestD1, 39);
equal(rows[2].pushedLb, 680);
equal(rows[3].ratingAtTestD1, 313);
equal(rows[3].pushedLb, 1240);
equal(pushedOutput(12, ordinaryEffects(18, 19)), null);
equal(pushedOutput(12, ordinaryEffects(18, 18)), 380);
equal(pushedOutput(20, ordinaryEffects(313, 50)), 1140);
equal(pushedOutput(20, ordinaryEffects(313, 99)), 1040);
equal(finalRating(6, 6, [6, 0, 0, 0], 1, applicableFunction(10, 3, true)), 14);

console.table(rows);
console.log(`${checks} assertions passed.`);
console.log('Approved proportional formulas; fixtures use the straightforward controlled-push default D1.');
console.log('Completed encumbrance increments are counted after totaling weight. Natural 01 can exceed ordinary peaks.');
