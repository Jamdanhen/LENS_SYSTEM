const assert = require('node:assert/strict');

function distanceBand(units) {
  assert(units > 0);
  for (let d = 1; d <= 10; d++) if (units <= 25 * 2 ** (d - 1)) return d;
  return null;
}
function areaComponent(units) {
  assert(units > 0);
  if (units <= 1) return 0;
  for (let d = 1; d <= 10; d++) if (units <= 10 * 2 ** (d - 1)) return d;
  return null;
}
function finalRating(raw, scale, difficulty) {
  const s = BigInt(scale - 1), d = BigInt(difficulty - 1);
  return Number(BigInt(raw) * 8n ** s * 98n * 3n ** d /
    (5n ** s * 100n * 5n ** d));
}
function ordinaryEffects(final, roll) {
  assert(roll >= 2 && roll <= 99);
  return roll <= final ? 1 + Math.floor((final - roll) / 10) : 0;
}
const extend = (original, allocated) => original * (1 + allocated / 5);

assert.equal(distanceBand(25), 1);
assert.equal(distanceBand(25.001), 2);
assert.equal(distanceBand(50), 2);
assert.equal(distanceBand(12800), 10);
assert.equal(distanceBand(12801), null);
assert.equal(areaComponent(1), 0);
assert.equal(areaComponent(1.001), 1);
assert.equal(areaComponent(10), 1);
assert.equal(areaComponent(10.001), 2);
assert.equal(areaComponent(5120), 10);
assert.equal(areaComponent(5121), null);

// Square-shaped footprint is a measuring fixture, not a required map geometry.
const fixtures = [{ scale: 1, metersPerLinearUnit: 1 }, { scale: 2, metersPerLinearUnit: 100 }];
const spatial = fixtures.map(({ scale, metersPerLinearUnit: u }) => ({
  scale, trialMetersPerLinearUnit: u,
  declaredDistanceUnits: 25, declaredDistanceMeters: 25 * u,
  declaredCoveredUnits: 10, declaredAreaSquareMeters: 10 * u * u,
  distanceDifficulty: distanceBand(25), areaDifficulty: areaComponent(10),
  totalDifficulty: distanceBand(25) + areaComponent(10),
  oneRangeEffectMeters: extend(25, 1) * u,
  oneAreaEffectSquareMeters: extend(10, 1) * u * u,
  fiveRangeEffectsMeters: extend(25, 5) * u,
  fiveAreaEffectsSquareMeters: extend(10, 5) * u * u,
}));
assert.equal(spatial[0].totalDifficulty, spatial[1].totalDifficulty);
assert.equal(spatial[1].declaredDistanceMeters / spatial[0].declaredDistanceMeters, 100);
assert.equal(spatial[1].declaredAreaSquareMeters / spatial[0].declaredAreaSquareMeters, 10000);
assert.equal(spatial[1].oneRangeEffectMeters, 3000);
assert.equal(spatial[1].oneAreaEffectSquareMeters, 120000);
assert.equal(extend(25, 5), 50);
assert.equal(extend(10, 5), 20);
const fixedReach = fixtures.map(f => ({
  scale: f.scale, fixedMeters: 2500,
  distanceUnits: 2500 / f.metersPerLinearUnit,
  distanceDifficulty: distanceBand(2500 / f.metersPerLinearUnit),
}));
assert.equal(fixedReach[0].distanceDifficulty, 8);
assert.equal(fixedReach[1].distanceDifficulty, 1);

const fullSpatial = fixtures.map(f => {
  const final = finalRating(80, f.scale, 2);
  const generated = ordinaryEffects(final, 40);
  const range = f.scale === 2 ? 1 : 0;
  const area = f.scale === 2 ? 1 : 0;
  const impact = generated - range - area;
  assert(impact >= 1);
  assert.equal(range + area + impact, generated);
  return {
    scale: f.scale, raw: 80, difficulty: 2, final, roll: 40, generated,
    allocated: { range, area, impact },
    finalReachMeters: extend(25, range) * f.metersPerLinearUnit,
    finalAreaSquareMeters: extend(10, area) * f.metersPerLinearUnit ** 2,
    impactMeaning: 'Native manifestation magnitude; target Load not computed.',
  };
});
assert.equal(fullSpatial[0].final, 47);
assert.equal(fullSpatial[0].generated, 1);
assert.equal(fullSpatial[1].final, 75);
assert.equal(fullSpatial[1].generated, 4);

// D10 and Scale10 are fixtures for producing a one-Level result, not assignments
// of a universal Difficulty or Scale to throwing a planet or psychic shock.
const largeFrame = [80, 160, 320].map(raw => {
  const final = finalRating(raw, 10, 10);
  return { raw, scale: 10, difficulty: 10, final, roll: 50, generated: ordinaryEffects(final, 50) };
});
assert.deepEqual(largeFrame.map(r => r.generated), [1, 6, 17]);
const equalFrameOpposition = {
  attack: largeFrame[0], defense: largeFrame[0],
  remaining: Math.max(0, largeFrame[0].generated - largeFrame[0].generated),
};
assert.equal(equalFrameOpposition.remaining, 0);

console.log(JSON.stringify({
  status: 'Test only. Unit sizes are illustrations; no physical harm, mixed-Scale cancellation, or death conversion adopted.',
  spatial, fixedReach, fullSpatial, largeFrame, equalFrameOpposition,
  findings: {
    sameUnitCountPreservesDifficulty: true,
    largerUnitsAlsoReduceBandsForTheSameFixedDistance: true,
    relativeAreaGrowthPreservesCoveredFootprint: true,
    fullResolutionIncludesBothFrameAndRollBenefits: true,
    planetaryAndPsychicConsequences: 'Fiction/procedure walkthrough in companion record, not a numerical harm simulation.',
    differentFrameCancellation: 'Cannot compute from bare Effect counts without an established common magnitude or applicable capability boundary.',
  },
}, null, 2));
