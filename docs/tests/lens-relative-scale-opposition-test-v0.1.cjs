const assert = require('node:assert/strict');

// Test candidate only: boost the higher Scale once; do not penalize the lower.
const rating = (raw, difficulty, ownScale, otherScale) => Math.floor(
  raw * 1.6 ** Math.max(0, ownScale - otherScale) * 0.98 * 0.6 ** (difficulty - 1)
);
const effects = (final, roll) => 1 + Math.floor(Math.max(0, final - roll) / 10);
const cache = new Map();
function distribution(final, depth = 5) {
  const key = `${final}/${depth}`;
  if (cache.has(key)) return cache.get(key);
  const pmf = new Map();
  const add = (e, p) => pmf.set(e, (pmf.get(e) || 0) + p);
  add(0, 0.01); // Every initial 00 path fails; its separate complications are not attack output.
  for (let roll = 2; roll <= 99; roll++) {
    add(roll <= final ? effects(final, roll) : 0, 0.01);
  }
  // k is the number of repeated continuation 01s, not a gameplay limit.
  for (let k = 0; k <= depth; k++) {
    for (let end = 2; end <= 100; end++) {
      add(effects(final, 1 - 99 * k - (100 - end)), 0.01 ** (k + 2));
    }
  }
  const mass = [...pmf.values()].reduce((a, b) => a + b, 0);
  assert(Math.abs(mass - (1 - 0.01 ** (depth + 2))) < 1e-12);
  const result = { pmf, mass };
  cache.set(key, result);
  return result;
}
function oppose(attackRating, defenseRating, depth = 5) {
  const a = distribution(attackRating, depth);
  const d = distribution(defenseRating, depth);
  let through = 0, tied = 0, surplus = 0, bothFail = 0, net = 0, tenPlus = 0;
  for (const [ae, ap] of a.pmf) for (const [de, dp] of d.pmf) {
    const p = ap * dp;
    if (ae > de) through += p;
    else if (de > ae) surplus += p;
    else tied += p;
    if (ae === 0 && de === 0) bothFail += p;
    net += Math.max(0, ae - de) * p;
    if (ae - de >= 10) tenPlus += p;
  }
  assert(Math.abs(through + tied + surplus - a.mass * d.mass) < 1e-11);
  return {
    attackRating, defenseRating,
    attackSuccessPercent: 100 * (a.mass - (a.pmf.get(0) || 0)),
    defenseSuccessPercent: 100 * (d.mass - (d.pmf.get(0) || 0)),
    throughPercent: 100 * through,
    equalEffectsPercent: 100 * tied,
    defensiveSurplusPercent: 100 * surplus,
    bothFailPercent: 100 * bothFail,
    meanNetOffensiveEffects: net,
    meanNetEffectsWhenThrough: through ? net / through : 0,
    tenPlusNetEffectsPercent: 100 * tenPlus,
  };
}
function scenario(raw, difficulty, attackScale, defenseScale, defenseRaw = raw) {
  return { raw, defenseRaw, difficulty, attackScale, defenseScale,
    ...oppose(rating(raw, difficulty, attackScale, defenseScale),
      rating(defenseRaw, difficulty, defenseScale, attackScale)) };
}

assert.equal(rating(100, 3, 1, 1), 35);
assert.equal(rating(100, 3, 2, 1), 56);
assert.equal(rating(100, 3, 6, 1), 369);
assert.equal(rating(100, 3, 6, 6), 35);
assert.equal(effects(80, -49), 13);
assert.equal(effects(0, 1), 1);
assert.equal(effects(0, -93), 10);
assert.equal(effects(35, -192), 23);
assert(Math.abs(oppose(0, 0).attackSuccessPercent - 1) < 1e-10);
assert(Math.abs(oppose(369, 35).attackSuccessPercent - 99) < 1e-10);

const main = [[1, 1], [6, 6], [2, 1], [1, 2], [6, 1], [1, 6]]
  .map(([a, d]) => scenario(100, 3, a, d));
const sensitivity = [];
for (const raw of [40, 100, 320]) for (const difficulty of [1, 3, 5]) {
  for (const gap of [0, 1, 5]) {
    sensitivity.push(scenario(raw, difficulty, 1 + gap, 1));
    if (gap) sensitivity.push(scenario(raw, difficulty, 1, 1 + gap));
  }
}
const unevenTraining = [scenario(100, 3, 2, 1, 320), scenario(320, 3, 1, 2, 100)];
let largestMeanTailDifference = 0;
for (const row of [...main, ...sensitivity, ...unevenTraining]) {
  const reversed = oppose(row.defenseRating, row.attackRating);
  assert(Math.abs(row.throughPercent - reversed.defensiveSurplusPercent) < 1e-9);
  const shorter = oppose(row.attackRating, row.defenseRating, 4);
  largestMeanTailDifference = Math.max(largestMeanTailDifference,
    Math.abs(row.meanNetOffensiveEffects - shorter.meanNetOffensiveEffects));
}
for (const raw of [40, 100, 320]) for (const difficulty of [1, 3, 5]) {
  const control = oppose(rating(raw, difficulty, 1, 1), rating(raw, difficulty, 1, 1));
  assert(Math.abs(control.throughPercent - control.defensiveSurplusPercent) < 1e-9);
  const higherChances = [0, 1, 5].map(gap => scenario(raw, difficulty, 1 + gap, 1).throughPercent);
  assert(higherChances[0] <= higherChances[1] && higherChances[1] <= higherChances[2]);
}
assert(largestMeanTailDifference < 1e-8);

console.log(JSON.stringify({
  status: 'Tested candidate, not adopted; no core or app changes.',
  assumptions: 'Permitted opposed Expressions; same Difficulty on both sides; full Function; neutral context; no other multipliers, mitigation or paid rerolls. Each actor rolls independently. One relative Scale factor before final flooring. No second impact factor. Defensive surplus is only an opportunity for a fictionally supported counter, capped at one Effect. Initial 00 contributes zero successful Effects; separate complication severity is not quantified here.',
  method: 'Deterministic Effect-distribution enumeration, including natural01 continuations through five repeated continuation01s. Omitted per-actor probability is 1e-14, not a gameplay cap. Means also checked against one fewer continuation depth.',
  largestMeanTailDifference, main, sensitivity, unevenTraining,
}, null, 2));
