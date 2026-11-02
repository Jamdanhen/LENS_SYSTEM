const assert = require('node:assert/strict');

// All reference and allocation choices here are candidates, not adopted rules.
const rating = (raw, d, actor, reference) => Math.floor(
  raw * 0.98 * 0.6 ** (d - 1) * 1.6 ** Math.max(0, actor - reference)
);
const ordinary = roll => ({ roll, kind: 'ordinary' });
function effects(r, result) {
  if (result.kind === 'failure' || (result.kind === 'ordinary' && result.roll > r)) return 0;
  return 1 + Math.floor(Math.max(0, r - result.roll) / 10);
}
function rolls(depth = 4) {
  const out = [];
  for (let r = 2; r <= 99; r++) out.push({ ...ordinary(r), p: 0.01 });
  out.push({ roll: 100, kind: 'failure', p: 0.01 });
  for (let k = 0; k <= depth; k++) for (let end = 2; end <= 100; end++) {
    out.push({ roll: 1 - 99 * k - (100 - end), kind: 'success', p: 0.01 ** (k + 2) });
  }
  return out;
}
function resolve({ actor = 6, reference = 6, targets = [1, 5, 6], raw = 100,
  difficulty = 3, original = 10, growth = 0, result = ordinary(20), gate = true }) {
  const sharedRating = rating(raw, difficulty, actor, reference);
  const sharedEffects = effects(sharedRating, result);
  const allowedGrowth = Math.max(0, sharedEffects - 1);
  assert(Number.isInteger(growth) && growth >= 0 && growth <= allowedGrowth);
  const manifests = gate ? sharedEffects > 0 : true;
  return { actor, reference, sharedRating, sharedEffects, growth, manifests,
    footprint: manifests ? original * (1 + 0.2 * growth) : 0,
    targets: targets.map(scale => {
      const attackRating = rating(raw, difficulty, actor, scale);
      const defenseRating = rating(raw, difficulty, scale, actor);
      const localGenerated = effects(attackRating, result);
      // Debit the chosen shared allocation in every authorized local application.
      // This subtraction is a tested accounting proposal, not a second Scale factor.
      const impact = manifests ? Math.max(0, localGenerated - growth) : 0;
      return { scale, attackRating, defenseRating, localGenerated, impact,
        netAgainstDefense20: Math.max(0, impact - effects(defenseRating, ordinary(20))) };
    }) };
}
function probabilities({ actor = 6, reference = 6, target = 1, gate = true,
  growUpTo = 0, depth = 4 }) {
  const outcomes = rolls(depth);
  const ar = rating(100, 3, actor, target);
  const dr = rating(100, 3, target, actor);
  const sr = rating(100, 3, actor, reference);
  const defense = new Map();
  for (const r of outcomes) {
    const e = effects(dr, r);
    defense.set(e, (defense.get(e) || 0) + r.p);
  }
  let through = 0, meanNet = 0, manifest = 0, expectedGrowth = 0;
  for (const a of outcomes) {
    const shared = effects(sr, a);
    const g = Math.min(growUpTo, Math.max(0, shared - 1));
    if (shared) manifest += a.p;
    expectedGrowth += a.p * g;
    const local = gate && !shared ? 0 : Math.max(0, effects(ar, a) - g);
    for (const [de, dp] of defense) {
      if (local > de) through += a.p * dp;
      meanNet += a.p * dp * Math.max(0, local - de);
    }
  }
  return { actor, reference, target, gate, growUpTo,
    sharedRating: sr, attackRating: ar, defenseRating: dr,
    sharedSuccessPercent: manifest * 100, throughPercent: through * 100,
    meanNetEffects: meanNet, expectedGrowthEffects: expectedGrowth };
}

const worked = {
  nativeOneGrowth: resolve({ growth: 1 }),
  nativeFiveGrowth: resolve({ raw: 200, result: ordinary(10), growth: 5 }),
  nativeFailed: resolve({ result: ordinary(50) }),
  ungatedFailedReference: resolve({ result: ordinary(50), gate: false }),
  assignedLowerReference: resolve({ reference: 1, result: ordinary(50), growth: 5 }),
  shared01: resolve({ result: { kind: 'success', roll: -49 }, growth: 5 }),
  shared00: resolve({ result: { kind: 'failure', roll: 150 } }),
};
assert.equal(worked.nativeOneGrowth.footprint, 12);
assert.deepEqual(worked.nativeOneGrowth.targets.map(t => t.netAgainstDefense20), [32, 1, 0]);
assert.equal(worked.nativeFiveGrowth.footprint, 20);
assert.equal(worked.nativeFailed.footprint, 0);
assert(worked.nativeFailed.targets.every(t => t.impact === 0));
assert.equal(worked.ungatedFailedReference.targets[0].impact, 32);
assert.equal(worked.assignedLowerReference.footprint, 20);
assert.equal(worked.assignedLowerReference.targets[0].impact, 27);
assert(worked.shared00.targets.every(t => t.impact === 0));
assert.equal(worked.shared01.footprint, 20);

// Empty areas, new occupants, and reordered occupants do not change shared growth.
for (const a of rolls()) {
  const e = effects(rating(100, 3, 6, 6), a);
  const g = Math.min(5, Math.max(0, e - 1));
  const base = resolve({ result: a, growth: g });
  const empty = resolve({ result: a, growth: g, targets: [] });
  const reordered = resolve({ result: a, growth: g, targets: [6, 5, 1] });
  const expanded = resolve({ result: a, growth: g, targets: [1, 5, 6, 2] });
  assert.equal(base.footprint, empty.footprint);
  assert.equal(base.footprint, expanded.footprint);
  assert.deepEqual(base.targets, reordered.targets.reverse());
  assert.deepEqual(base.targets, expanded.targets.slice(0, 3));
  const unspent = resolve({ result: a });
  base.targets.forEach((t, i) => assert(t.impact <= unspent.targets[i].impact));
  if (e) assert(g + (e - g) === e && e - g >= 1);
}
const occupantSelectedReferences = [6, 1].map(reference => resolve({
  reference, targets: [6], result: ordinary(50), growth: reference === 1 ? 5 : 0,
}));
assert.equal(occupantSelectedReferences[0].footprint, 0);
assert.equal(occupantSelectedReferences[1].footprint, 20);

const comparisons = [];
for (const target of [1, 5, 6]) {
  comparisons.push(probabilities({ target, gate: false }));
  comparisons.push(probabilities({ target }));
  comparisons.push(probabilities({ target, growUpTo: 1 }));
  comparisons.push(probabilities({ target, reference: 1 }));
}
const reverseReferenceCounterexample = {
  actor1Reference1: rating(100, 3, 1, 1),
  actor1Reference6: rating(100, 3, 1, 6),
};
assert.equal(reverseReferenceCounterexample.actor1Reference1, reverseReferenceCounterexample.actor1Reference6);

// Revision: one common, predeclared reference, not one attacker-target reference each.
// Signed exponents normalize each Expression once. Their ratio is 1.6^(A-D),
// not 1.6^(2*(A-D)); there is no additional target gap multiplier afterward.
const commonRating = (raw, d, scale, reference) => Math.floor(
  raw * 0.98 * 0.6 ** (d - 1) * 1.6 ** (scale - reference)
);
function commonFrame(reference, growth = 0, result = ordinary(20), targetScales = [1, 5, 6]) {
  const attackRating = commonRating(100, 3, 6, reference);
  const generated = effects(attackRating, result);
  assert(growth >= 0 && growth <= Math.max(0, generated - 1));
  const impact = generated - growth;
  return { reference, attackRating, generated, growth, impact,
    footprint: generated ? 10 * (1 + 0.2 * growth) : 0,
    targets: targetScales.map(scale => {
      const defenseRating = commonRating(100, 3, scale, reference);
      const defenseEffects = effects(defenseRating, ordinary(20));
      return { scale, defenseRating, defenseEffects, net: Math.max(0, impact - defenseEffects) };
    }) };
}
function commonChance(reference, target, growthLimit = 0, depth = 4) {
  const ar = commonRating(100, 3, 6, reference);
  const dr = commonRating(100, 3, target, reference);
  const defense = new Map();
  for (const d of rolls(depth)) {
    const e = effects(dr, d);
    defense.set(e, (defense.get(e) || 0) + d.p);
  }
  let through = 0, meanNet = 0;
  for (const a of rolls(depth)) {
    const e = effects(ar, a);
    const g = Math.min(growthLimit, Math.max(0, e - 1));
    for (const [de, dp] of defense) {
      if (e - g > de) through += a.p * dp;
      meanNet += a.p * dp * Math.max(0, e - g - de);
    }
  }
  return { reference, target, growthLimit, ar, dr, throughPercent: through * 100, meanNet };
}
const commonExamples = [commonFrame(1, 5), commonFrame(6, 1), commonFrame(1, 5, ordinary(50)),
  commonFrame(6, 0, ordinary(50)), commonFrame(6, 5, { kind: 'success', roll: -49 }),
  commonFrame(1, 0, { kind: 'failure', roll: 150 })];
assert.deepEqual(commonExamples[0].targets.map(t => t.net), [28, 8, 0]);
assert.deepEqual(commonExamples[1].targets.map(t => t.net), [1, 0, 0]);
assert.equal(commonExamples[0].generated, commonExamples[0].growth + commonExamples[0].impact);
for (const ref of [1, 3, 6]) for (const a of rolls()) {
  const generated = effects(commonRating(100, 3, 6, ref), a);
  const g = Math.min(5, Math.max(0, generated - 1));
  const full = commonFrame(ref, g, a);
  const empty = commonFrame(ref, g, a, []);
  const reordered = commonFrame(ref, g, a, [6, 5, 1]);
  assert.equal(full.footprint, empty.footprint);
  assert.equal(full.impact, empty.impact);
  assert.deepEqual(full.targets, reordered.targets.reverse());
  assert.equal(full.generated, full.impact + full.growth);
  assert(full.impact <= full.generated);
  for (const target of [1, 5, 6]) {
    const relative = 1.6 ** (6 - ref) / 1.6 ** (target - ref);
    assert(Math.abs(relative - 1.6 ** (6 - target)) < 1e-10);
  }
}
const commonProbabilities = [1, 6].flatMap(ref => [1, 5, 6].map(target => commonChance(ref, target)));
assert.equal(commonRating(100, 3, 1, 6), 3);
let largestMeanDepthDifference = 0;
for (const row of comparisons) {
  const longer = probabilities({ ...row, depth: 5 });
  largestMeanDepthDifference = Math.max(largestMeanDepthDifference,
    Math.abs(row.meanNetEffects - longer.meanNetEffects));
  assert(Math.abs(row.throughPercent - longer.throughPercent) < 1e-8);
}
assert(largestMeanDepthDifference < 1e-8);
for (const row of commonProbabilities) {
  const longer = commonChance(row.reference, row.target, row.growthLimit, 5);
  assert(Math.abs(row.throughPercent - longer.throughPercent) < 1e-8);
  assert(Math.abs(row.meanNet - longer.meanNet) < 1e-8);
}
console.log(JSON.stringify({
  status: 'Test only. Target-relative variants compared with a fixed common-frame revision. The common-frame revision gives one shared output budget but changes the earlier duel probabilities. No adoption.',
  assumptions: 'Permitted shared manifestation; neutral context; one completed attack roll. Earlier variants use local output with a proposed growth debit and optional shared success gate. Common-frame revision instead scales each Expression once into the same predeclared reference and spends growth from its single output budget before personal cancellation. No whole-effect counter or paid replacement. Initial00 complication severity remains separate and unquantified.',
  worked, comparisons, occupantSelectedReferences, reverseReferenceCounterexample,
  commonExamples, commonProbabilities,
  largestMeanDepthDifference,
}, null, 2));
