'use strict';

// Reproduce the complete Scale handoff without modifying files.
// One natural 01 at most is a test restriction, not a change to the core rule.
const assert = require('node:assert/strict');
let checks = 0;
function near(a, b, tol = 1e-10) {
  assert(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} != ${b}`);
  checks++;
}
function eq(a, b) { assert.equal(a, b); checks++; }
const LY = 9.46e15;
const AU = 149597870700;
const secondsPerYear = 365.25 * 86400;
const finalRating = (raw, d) => Math.floor(raw * 0.98 * 0.6 ** (d - 1));
const adjusted01 = end => 1 - (100 - end);
const effects = (rating, roll) => 1 + Math.floor(Math.max(0, rating - roll) / 10);
const area = s => 10 ** (s - 1);
const diameter = s => 2 * Math.sqrt(area(s) / Math.PI);
function timeLabel(seconds) {
  if (seconds >= secondsPerYear) return `${Number((seconds / secondsPerYear).toPrecision(4)).toLocaleString('en-US')} years`;
  if (seconds >= 86400) return `${Number((seconds / 86400).toPrecision(4))} days`;
  if (seconds >= 3600) return `${Number((seconds / 3600).toPrecision(4))} hours`;
  if (seconds >= 60) return `${Number((seconds / 60).toPrecision(4))} minutes`;
  if (seconds >= 1) return `${Number(seconds.toPrecision(4))} seconds`;
  if (seconds >= 1e-3) return `${Number((seconds * 1e3).toPrecision(4))} milliseconds`;
  if (seconds >= 1e-6) return `${Number((seconds * 1e6).toPrecision(4))} microseconds`;
  return `${Number((seconds * 1e9).toPrecision(4))} nanoseconds`;
}
eq(adjusted01(2), -97);
eq(finalRating(1664, 10), 16);
eq(finalRating(1664, 1), 1630);
eq(effects(16, -97), 12);
eq(effects(1630, -97), 173);
const raw = 1664;
const roll = -97;
const pushBands = Array.from({length: 10}, (_, i) => {
  const d = i + 1;
  const f = finalRating(raw, d);
  const count = effects(f, roll);
  const declared = 10 * 2 ** i;
  return {d, final: f, effects: count, declared, growthEffects: count - 1,
    units: declared * (1 + 0.20 * (count - 1))};
});
const best = pushBands.reduce((a, b) => a.units > b.units ? a : b);
eq(best.d, 10);
eq(best.units, 16384);
near(Math.sqrt(best.units), 128);
const maximumTravel = {
  ...best, levelsAboveBase: Math.log10(best.units),
  spanAU: diameter(25) * Math.sqrt(best.units) / AU,
  fourLYMinutes: 4 * LY * 3 / (diameter(25) * Math.sqrt(best.units)) / 60,
  hundredLYHours: 100 * LY * 3 / (diameter(25) * Math.sqrt(best.units)) / 3600,
  galaxyDays: 100000 * LY * 3 / (diameter(25) * Math.sqrt(best.units)) / 86400
};
near(maximumTravel.fourLYMinutes, 13.099541741848578);
near(maximumTravel.hundredLYHours, 5.4581423924369075);
near(maximumTravel.galaxyDays, 227.42259968487116);
for (let s = 1; s <= 50; s++) {
  near(area(s + 1) / area(s), 10);
  near(diameter(s + 1) / diameter(s), Math.sqrt(10));
  near(Math.log10(area(s) * best.units) + 1 - s, Math.log10(best.units));
}
const travel = Array.from({length: 30}, (_, i) => {
  const scale = i + 21;
  const widthLY = diameter(scale) / LY;
  return {scale, areaM2: area(scale), widthLY,
    fourLY: timeLabel(4 / widthLY * 3),
    hundredLY: timeLabel(100 / widthLY * 3),
    galaxy: timeLabel(100000 / widthLY * 3),
    universe: timeLabel(92e9 / widthLY * 3)};
});
near(3 / (diameter(26) / LY) * 100 / 86400, 9.2054, 1e-5);
near(3 / (diameter(50) / LY) * 92e9 / 60, 12.1953, 1e-5);
const universeFootprint = Math.PI * (92e9 * LY / 2) ** 2;
const universal = Array.from({length: 6}, (_, i) => ({
  scale: 50 + i, unitsNeeded: universeFootprint / area(50 + i)
}));
assert(universal[0].unitsNeeded > best.units); checks++;
assert(universal[1].unitsNeeded <= 5120 * 1.20); checks++;
assert(universal[5].unitsNeeded < 1); checks++;
const directEffects = 173;
const combat = [];
for (const attackerScale of [1, 2]) {
  for (const targetScale of [3, 4]) {
    const attackCommon = directEffects * 10 ** (attackerScale - 1);
    const targetUnit = 10 ** (targetScale - 1);
    const outcomes = [0, 1, 3].map(defensiveEffects => {
      const remainder = Math.max(0, attackCommon - defensiveEffects * targetUnit);
      const native = remainder / targetUnit;
      near(native * targetUnit, remainder);
      return {defensiveEffects, targetUnits: native, wounds: Math.floor(native)};
    });
    assert(outcomes[0].targetUnits >= outcomes[1].targetUnits); checks++;
    assert(outcomes[1].targetUnits >= outcomes[2].targetUnits); checks++;
    combat.push({attackerScale, targetScale, outcomes});
  }
}
eq(combat[0].outcomes[0].wounds, 1);
eq(combat[1].outcomes[0].wounds, 0);
eq(combat[2].outcomes[0].wounds, 17);
eq(combat[3].outcomes[0].wounds, 1);
eq(Math.floor(0.73), 0);
near(0.73 * 10, 7.3);
eq(Math.floor(0.73 * 10), 7);
eq(Math.floor(0.73) * 10, 0); // Premature flooring loses valid smaller-scale magnitude.
const calledWounds = (f, base, first, end) => {
  if (first === 100 || (first !== 1 && first > f)) return 0;
  const completed = first === 1 ? adjusted01(end) : first;
  return base + Math.floor(Math.max(0, f - completed) / 10);
};
const calledDamage = [1, 3, 5].map(d => {
  const final = finalRating(100, d);
  let hits = 0, total = 0;
  for (let first = 1; first <= 100; first++) {
    for (let end = 2; end <= 100; end++) {
      const w = calledWounds(final, d, first, end);
      total += w;
      if (w > 0) hits++;
    }
  }
  const ordinaryMean = Array.from({length: 98}, (_, i) => i + 2)
    .reduce((sum, first) => sum + calledWounds(final, d, first, 2), 0) / 100;
  const single01Mean = Array.from({length: 99}, (_, i) => i + 2)
    .reduce((sum, end) => sum + calledWounds(final, d, 1, end), 0) / 9900;
  near(total / 9900, ordinaryMean + single01Mean);
  near(hits / 9900, Math.max(1, Math.min(99, final)) / 100);
  return {difficulty: d, startingWounds: d, final, hitPercent: hits / 99,
    woundsPerHit: total / hits, woundsPerAttempt: total / 9900,
    roll10: calledWounds(final, d, 10, 2),
    roll30: calledWounds(final, d, 30, 2),
    best01: calledWounds(final, d, 1, 2)};
});
eq(calledDamage[0].best01, 20);
eq(calledDamage[1].best01, 16);
eq(calledDamage[2].best01, 15);
assert(calledDamage[0].woundsPerAttempt > calledDamage[1].woundsPerAttempt); checks++;
assert(calledDamage[1].woundsPerAttempt > calledDamage[2].woundsPerAttempt); checks++;
console.log(JSON.stringify({checks, constants: {LY, AU, secondsPerYear},
  maximumTravel, pushBands, travel, universal, combat,
  directImpactLevelsAboveBase: Math.log10(directEffects), calledDamage}, null, 2));
