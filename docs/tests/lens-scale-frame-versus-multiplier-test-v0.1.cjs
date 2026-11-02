const assert = require('node:assert/strict');

// Audit the existing isolated Scale test model, not a new cross-Scale rule.
const factor = m => 1.6 ** (m - 1);
const final = (base, magnitude, difficulty) =>
  Math.floor(base * factor(magnitude) * 0.98 * 0.6 ** (difficulty - 1));
const succeeds = (rating, roll) => roll === 1 || (roll !== 100 && roll <= rating);
const chance = rating => Array.from({ length: 100 }, (_, i) => i + 1)
  .filter(roll => succeeds(rating, roll)).length;
const ordinaryEffects = (rating, roll = 50) => {
  assert(roll >= 2 && roll <= 99);
  return roll <= rating ? 1 + Math.floor((rating - roll) / 10) : 0;
};

const rows = [1, 2, 3, 5, 10].map(magnitude => ({
  magnitude,
  multiplier: factor(magnitude),
  literalOneMeterHypothesis: factor(magnitude),
  raw100D1: final(100, magnitude, 1),
  raw100D1SuccessPercent: chance(final(100, magnitude, 1)),
  raw100D1EffectsRoll50: ordinaryEffects(final(100, magnitude, 1)),
  raw320D10: final(320, magnitude, 10),
  raw320D10SuccessPercent: chance(final(320, magnitude, 10)),
  raw320D10EffectsRoll50: ordinaryEffects(final(320, magnitude, 10)),
}));

assert.equal(factor(1), 1);
assert(Math.abs(factor(3) - 2.56) < 1e-12);
assert(Math.abs(factor(10) - 68.719476736) < 1e-10);
assert.deepEqual(rows.map(r => r.raw320D10), [3, 5, 8, 20, 217]);
assert.deepEqual(rows.map(r => r.raw100D1EffectsRoll50), [5, 11, 21, 60, 669]);
assert.equal(chance(0), 1);
assert.equal(chance(99), 99);
assert.equal(chance(217), 99);

const oldAndCurrent = [80, 320].map(base => ({
  base, magnitude: 10, difficulty: 10,
  final: final(base, 10, 10),
  successPercent: chance(final(base, 10, 10)),
  effectsRoll50: ordinaryEffects(final(base, 10, 10)),
}));
assert.deepEqual(oldAndCurrent.map(r => r.final), [54, 217]);

const sameMagnitude = rows.map(r => ({
  magnitude: r.magnitude,
  bothUseRaw100D1AndRoll50: r.raw100D1EffectsRoll50,
  canceledRemainder: 0,
}));
const lowScaleTrainingComparison = {
  raw100Magnitude2: final(100, 2, 1),
  raw320Magnitude1: final(320, 1, 1),
  fixedRoll50Effects: [ordinaryEffects(final(100, 2, 1)), ordinaryEffects(final(320, 1, 1))],
};
assert.deepEqual(lowScaleTrainingComparison.fixedRoll50Effects, [11, 27]);

// This is a hypothetical normalized control, not an adopted replacement.
const equalFrameControl = rows.map(r => ({
  magnitude: r.magnitude,
  assumedScaleFactorAgainstMatchingFrame: factor(r.magnitude) / factor(r.magnitude),
  raw320D10Final: final(320, 1, 10),
}));
assert(equalFrameControl.every(r => r.raw320D10Final === 3));

console.log(JSON.stringify({
  status: 'Read-only numerical comparison; no rule adopted.',
  assumptions: 'Permission stipulated; neutral context, full Function, no equipment or Aspects. Absolute Scale factor follows the historical isolated test. Exact binary success enumerates initial rolls 01-00; continuations change output, not success. Effect examples use ordinary roll50 only, before protection and Conditions. Literal physical units and normalized frames are hypotheses, not established conversions.',
  rows, oldAndCurrent, sameMagnitude, lowScaleTrainingComparison, equalFrameControl,
  scaleUpDifficultyUpFactor: 1.6 * 0.6,
  ninePairedSteps: (1.6 * 0.6) ** 9,
}, null, 2));
