'use strict';
const assert = require('node:assert/strict');

let checks = 0;
function equal(actual, expected) { assert.equal(actual, expected); checks++; }
function check(value) { assert.ok(value); checks++; }
function finalRating(a, d, ranks, difficulty = 1) {
  const numerator = BigInt(a + d) * ranks.reduce((n, r) => n * BigInt(10 + r), 1n)
    * 98n * 3n ** BigInt(difficulty - 1);
  const denominator = 10n ** BigInt(ranks.length) * 100n * 5n ** BigInt(difficulty - 1);
  return Number(numerator / denominator);
}
function effects(rating, roll) {
  assert.ok(roll >= 2 && roll <= 99);
  return roll <= rating ? 1 + Math.floor((rating - roll) / 10) : 0;
}
function output(baseline, levels, factor = 2.5, poundsPerLevel = 20) {
  return levels > 0 ? baseline * factor + levels * poundsPerLevel : null;
}
function encumbrance(foundation, pounds) {
  return Math.max(0, Math.floor((pounds - 10 * foundation) / foundation));
}
function otherFunction(load) {
  return load < 3 ? 100 : load < 6 ? 75 : load < 8 ? 50 : load < 10 ? 25 : 0;
}
// Natural 01 subtracts 100 minus its continuation; another 01 continues.
function continuationTail(required) {
  if (required <= 0) return 1;
  return Math.max(0, 99 - required) / 100 + continuationTail(required - 99) / 100;
}
function requiredEffects(baseline, pounds) {
  return Math.max(1, Math.ceil((pounds - 2.5 * baseline) / 20));
}
function probabilityPercent(rating, baseline, pounds) {
  const required = requiredEffects(baseline, pounds);
  let count = 0;
  for (let roll = 2; roll <= 99; roll++) if (effects(rating, roll) >= required) count++;
  return count + (required === 1 ? 1 : continuationTail(10 * (required - 1) - rating + 1));
}

const fixtures = [
  ['Lower foundation', 3, 3, [3, 0, 0, 0]],
  ['Farmer', 6, 6, [6, 0, 0, 0]],
  ['Strong generalist', 8, 8, [8, 0, 0, 0]],
  ['Maximum foundation, no Task ranks', 10, 10, [0, 0, 0, 0]],
  ['Maximum foundation + general Exert', 10, 10, [10, 0, 0, 0]],
  ['Full specialized stack', 10, 10, [10, 10, 10, 10]],
];
const rows = fixtures.map(([name, a, d, ranks]) => {
  const baseline = 10 * (a + d);
  const rating = finalRating(a, d, ranks);
  const levels = effects(rating, 2);
  return { name, baseline, engagement: baseline * 2, liftReference: baseline * 2.5,
    rating, levels, bestOrdinaryLb: output(baseline, levels) };
});
equal(rows[1].rating, 18);
equal(rows[1].bestOrdinaryLb, 340);
equal(rows[4].rating, 39);
equal(rows[4].bestOrdinaryLb, 580);
equal(rows[5].rating, 313);
equal(rows[5].bestOrdinaryLb, 1140);
equal(output(120, 0), null);
equal(probabilityPercent(18, 120, 320), 18);
equal(probabilityPercent(18, 120, 340), 8);
equal(probabilityPercent(39, 200, 580), 9);
equal(probabilityPercent(313, 200, 1140), 3);
check(Math.abs(probabilityPercent(39, 200, 600) - 0.98) < 1e-12);

for (let a = 1; a <= 10; a++) for (let d = 0; d <= a; d++) {
  const foundation = a + d;
  const baseline = 10 * foundation;
  equal(encumbrance(foundation, baseline), 0);
  equal(encumbrance(foundation, baseline + foundation - 1), 0);
  equal(encumbrance(foundation, baseline + foundation), 1);
  equal(encumbrance(foundation, 1.5 * baseline), 5);
  equal(encumbrance(foundation, 2 * baseline - 1), 9);
  equal(encumbrance(foundation, 2 * baseline), 10);
  equal(otherFunction(encumbrance(foundation, 2 * baseline)), 0);
  equal(encumbrance(foundation, 0), 0);
  let previousLoad = -1;
  for (let pounds = 0; pounds <= baseline * 3; pounds++) {
    const load = encumbrance(foundation, pounds);
    check(load >= previousLoad);
    previousLoad = load;
  }
  let previousOutput = 0;
  for (let task = 0; task <= 10; task++) {
    const rating = finalRating(a, d, [task, 0, 0, 0]);
    const amount = output(baseline, effects(rating, 2)) || 0;
    check(amount >= previousOutput);
    previousOutput = amount;
  }
}
console.table(rows);
console.table([[2,20],[2,25],[2,50],[2.5,20],[3,20]].map(([factor, step]) => ({
  formula: `${factor}B + ${step}E`,
  maximumGeneralExertLb: output(200, 4, factor, step),
  maximumSpecializedLb: output(200, 32, factor, step),
})));
console.table([120,150,180,190,220,239,240].map(lb => ({
  farmerTotalLb: lb, load: encumbrance(12, lb), otherPhysicalFunction: otherFunction(encumbrance(12, lb)),
})));
console.table([250,300,320,340,360].map(lb => ({
  farmerDeclaredLb: lb, requiredEffects: requiredEffects(120, lb),
  chancePercentAtD1: probabilityPercent(18, 120, lb),
})));
console.log(`${checks} assertions passed. Proposal only; no core changes.`);
