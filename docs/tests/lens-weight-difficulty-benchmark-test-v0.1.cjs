'use strict';
const assert = require('node:assert/strict');

// Exact rational ratings keep final-only flooring independent of float error.
const fixtures = [
  ['A/D/T/F 5; S/P 0', 225n, 10n],
  ['All six ordinary ranks 5', 50625n, 1000n],
  ['All six ordinary ranks 7', 1169294n, 10000n],
  ['All six ordinary ranks 10', 320n, 1n],
  ['Ordinary maximum plus permitted Axis 10', 640n, 1n],
];
function finalRating([, n, d], band) {
  return Number(n * 98n * 3n ** BigInt(band - 1)
    / (d * 100n * 5n ** BigInt(band - 1)));
}
function successCount(rating) {
  let successes = 0;
  for (let roll = 1; roll <= 100; roll++) {
    if (roll === 1 || (roll !== 100 && roll <= rating)) successes++;
  }
  return successes;
}
assert.equal(finalRating(fixtures[1], 1), 49);
assert.equal(finalRating(fixtures[3], 5), 40);
assert.equal(finalRating(fixtures[3], 6), 24);
assert.equal(finalRating(fixtures[4], 6), 48);
assert.equal(successCount(0), 1);
assert.equal(successCount(1000), 99);
for (const fixture of fixtures) {
  let previous = Infinity;
  for (let band = 1; band <= 10; band++) {
    const rating = finalRating(fixture, band);
    const chance = successCount(rating);
    assert.ok(rating <= previous);
    assert.equal(chance, Math.max(1, Math.min(99, rating)));
    previous = rating;
  }
}
function ordinaryEffects(rating, roll) {
  assert.ok(roll >= 2 && roll <= 99);
  return roll <= rating ? 1 + Math.floor((rating - roll) / 10) : 0;
}
assert.equal(finalRating(fixtures[3], 1), 313);
assert.equal(ordinaryEffects(313, 2), 32);
assert.equal(ordinaryEffects(313, 99), 22);
assert.equal(ordinaryEffects(49, 49), 1);
assert.equal(ordinaryEffects(49, 50), 0);
assert.equal(ordinaryEffects(finalRating(fixtures[3], 2), 2), 19);
console.log('Current test: fixed D1 output calibration; no weight rule adopted.');
console.table([10, 15, 16, 20].map(kgPerEffect => ({
  kgPerEffect,
  approximateLbPerEffect: Math.round(kgPerEffect / 0.45359237),
  peakKg: 32 * kgPerEffect,
  approximatePeakLb: Math.round(32 * kgPerEffect / 0.45359237),
})));
console.table(fixtures.map(f => {
  const rating = finalRating(f, 1);
  const levels = Array.from({ length: 98 }, (_, i) => ordinaryEffects(rating, i + 2));
  const maximum = Math.max(...levels);
  return {
    fixture: f[0], rating, maximumOrdinaryEffectLevels: maximum,
    candidateKg: maximum * 16,
    approximateLb: Math.round(maximum * 16 / 0.45359237),
  };
}));
// Retain the rejected approach only as explicitly requested historical output.
if (process.argv.includes('--historical-placement')) for (const recordBand of [5, 6]) {
  console.log('WITHDRAWN APPROACH: not the requested output calibration.');
  console.log(`Candidate: 512 kg (about 1,129 lb) at D${recordBand}`);
  console.table(Array.from({ length: 10 }, (_, i) => {
    const band = i + 1;
    const kg = 512 * 2 ** (band - recordBand);
    return {
      band, kg, approximateLb: Math.round(kg / 0.45359237),
      ...Object.fromEntries(fixtures.map(f => [f[0], `${successCount(finalRating(f, band))}%`])),
    };
  }));
}
// Probability that the natural-01 continuation subtracts at least this amount.
// Rolls 02-00 terminate with contributions 98-0; 01 adds 99 and continues.
function continuationTail(required) {
  if (required <= 0) return 1;
  return Math.max(0, 99 - required) / 100 + continuationTail(required - 99) / 100;
}
function enumeratedTail(required, depth = 8) {
  if (required <= 0) return 1;
  if (depth === 0) return 0;
  let probability = 0;
  for (let roll = 1; roll <= 100; roll++) {
    probability += (roll === 1
      ? enumeratedTail(required - 99, depth - 1)
      : Number(100 - roll >= required)) / 100;
  }
  return probability;
}
function liftChancePercent(rating, kg) {
  assert.ok(kg > 0);
  const required = Math.ceil(kg / 16);
  let ordinaryCount = 0;
  for (let roll = 2; roll <= 99; roll++) {
    if (ordinaryEffects(rating, roll) >= required) ordinaryCount++;
  }
  const conditional01 = required === 1 ? 1
    : continuationTail(10 * (required - 1) - rating + 1);
  return ordinaryCount + conditional01;
}
for (let threshold = 0; threshold <= 700; threshold++) {
  assert.ok(Math.abs(continuationTail(threshold) - enumeratedTail(threshold)) < 1e-12);
}
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-12);
close(liftChancePercent(49, 64), 19);
close(liftChancePercent(49, 100), 0.88);
close(liftChancePercent(114, 128), 44);
close(liftChancePercent(68, 128), 0.97);
close(liftChancePercent(313, 400), 73);
close(liftChancePercent(313, 512), 3);
close(liftChancePercent(188, 512), 0.0076);
close(liftChancePercent(313, 513), 0.92);
close(liftChancePercent(0, 16), 1);
assert.equal(ordinaryEffects(114, 40), 8);
assert.equal(ordinaryEffects(114, 45), 7);
assert.equal(ordinaryEffects(114, 20), 10);
for (const f of fixtures) {
  for (const difficulty of [1, 2, 3]) {
    const rating = finalRating(f, difficulty);
    let previous = 100;
    for (const kg of [1, 16, 17, 32, 48, 64, 80, 81, 100, 128, 256, 400, 480, 511, 512, 513, 1024]) {
      const chance = liftChancePercent(rating, kg);
      assert.ok(chance <= previous);
      assert.ok(chance >= 0 && chance <= successCount(rating));
      previous = chance;
    }
  }
}
console.log('Declared-load candidate: full lift requires ceil(kg / 16) allocated Effect Levels.');
console.table([16, 32, 64, 80, 100, 128, 256, 400, 480, 511, 512, 513].map(kg => ({
  kg, approximateLb: Math.round(kg / 0.45359237), requiredLevels: Math.ceil(kg / 16),
  ...Object.fromEntries(fixtures.slice(1, 4).map(f => [f[0], liftChancePercent(finalRating(f, 1), kg)])),
})));
console.log('Percentages include natural 01 continuations; 00 never completes the lift.');
console.log('All arithmetic, continuation, and declared-load checks passed. No lifting rule adopted.');
