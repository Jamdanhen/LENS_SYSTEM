const assert = require('node:assert/strict');

const difficultyFactor = d => 0.98 * 0.6 ** (d - 1);
const final = (raw, scale, reference, d, base = 1.6) =>
  Math.floor(raw * base ** (scale - reference) * difficultyFactor(d));
const chance = rating => Math.max(1, Math.min(99, rating));
const ordinaryEffects = (rating, roll) => roll <= rating ? 1 + Math.floor((rating - roll) / 10) : 0;

function distribution(rating, depth = 4) {
  const pmf = new Map();
  const add = (e, p) => pmf.set(e, (pmf.get(e) || 0) + p);
  add(0, 0.01);
  for (let r = 2; r <= 99; r++) add(ordinaryEffects(rating, r), 0.01);
  for (let k = 0; k <= depth; k++) for (let end = 2; end <= 100; end++) {
    const completed = 1 - 99 * k - (100 - end);
    add(1 + Math.floor(Math.max(0, rating - completed) / 10), 0.01 ** (k + 2));
  }
  const mass = [...pmf.values()].reduce((s, p) => s + p, 0);
  assert(Math.abs(mass - (1 - 0.01 ** (depth + 2))) < 1e-12);
  assert(Math.abs(100 * (mass - (pmf.get(0) || 0)) - chance(rating)) < 1e-8);
  return pmf;
}
function opposed(a, d) {
  let through = 0, mean = 0;
  for (const [ae, ap] of distribution(a)) for (const [de, dp] of distribution(d)) {
    if (ae > de) through += ap * dp;
    mean += Math.max(0, ae - de) * ap * dp;
  }
  return { attackRating: a, defenseRating: d, penetrationPercent: 100 * through, meanNet: mean };
}

const fixedProfile = [];
for (const raw of [40, 100, 320]) for (const scale of [1, 2, 3, 6, 10]) {
  for (const difficulty of [1, 3, 5, 10]) {
    const rating = final(raw, scale, 1, difficulty);
    fixedProfile.push({ raw, scale, difficulty, rating, successPercent: chance(rating) });
  }
}
assert.deepEqual(fixedProfile.filter(r => r.raw === 100 && r.difficulty === 5).map(r => r.rating),
  [12, 20, 32, 133, 872]);
assert.deepEqual(fixedProfile.filter(r => r.raw === 320 && r.difficulty === 10).map(r => r.rating),
  [3, 5, 8, 33, 217]);
const ownFrameControl = fixedProfile.map(r => ({ ...r,
  rating: final(r.raw, r.scale, r.scale, r.difficulty),
  successPercent: chance(final(r.raw, r.scale, r.scale, r.difficulty)) }));
for (const r of ownFrameControl) assert.equal(r.rating, final(r.raw, 1, 1, r.difficulty));

const equalScaleD5 = [1, 3, 6, 10].map(scale => {
  const rating = final(100, scale, 1, 5);
  return { scale, ...opposed(rating, rating) };
});
const multiplierSensitivity = [1, 1.2, 1.4, 1.6].map(base => ({ base,
  scale10D5Rating: final(100, 10, 1, 5, base),
  scale10D5Success: chance(final(100, 10, 1, 5, base)),
  scale10D10Rating: final(100, 10, 1, 10, base),
  scale10D10Success: chance(final(100, 10, 1, 10, base)),
}));

// Diagnostic alternative, not an adopted challenge-Scale assignment procedure.
// D is defined at the challenge's own Scale here, NOT first discounted for the actor.
const challengeFrame = [];
for (const challengeScale of [1, 6]) for (const actorScale of [1, 3, 6, 10]) {
  const rating = final(100, actorScale, challengeScale, 5);
  challengeFrame.push({ actorScale, challengeScale, difficultyAtChallengeScale: 5,
    rating, successPercent: chance(rating) });
}
function sharedExample(actorScale, challengeScale, targetScales) {
  const attackRating = final(100, actorScale, challengeScale, 3);
  const generated = ordinaryEffects(attackRating, 20);
  const growth = Math.min(5, Math.max(0, generated - 1));
  const impact = generated - growth;
  return { actorScale, challengeScale, attackRating, generated, growth, impact,
    footprint: generated ? 10 * (1 + 0.2 * growth) : 0,
    targets: targetScales.map(targetScale => {
      const defenseRating = final(100, targetScale, challengeScale, 3);
      return { targetScale, defenseRating,
        net: Math.max(0, impact - ordinaryEffects(defenseRating, 20)) };
    }) };
}
const sharedExamples = [sharedExample(6, 1, [1, 5, 6]), sharedExample(6, 6, [1, 5, 6])];
for (const example of sharedExamples) {
  assert.equal(example.generated, example.growth + example.impact);
  assert.equal(sharedExample(example.actorScale, example.challengeScale, []).footprint, example.footprint);
  assert.deepEqual(sharedExample(example.actorScale, example.challengeScale, [6, 5, 1]).targets.reverse(),
    example.targets);
}
// Translating all Scales together preserves the numerical challenge, without changing its band.
const shifted = sharedExample(9, 4, [4, 8, 9]);
assert.equal(shifted.attackRating, sharedExamples[0].attackRating);
assert.equal(shifted.footprint, sharedExamples[0].footprint);
assert.deepEqual(shifted.targets.map(t => t.net), sharedExamples[0].targets.map(t => t.net));
for (const raw of [40, 100, 320]) for (const d of [1, 3, 5, 10]) {
  const descending = [1, 3, 6, 10].map(c => final(raw, 6, c, d));
  assert(descending.every((v, i) => i === 0 || v <= descending[i - 1]));
}

console.log(JSON.stringify({
  status: 'Test only; fixed-Profile proposal fails the actor-relative Difficulty control. Challenge-relative reference is a diagnostic alternative requiring a substantive definition, not an adopted replacement.',
  assumptions: 'Permitted required rolls; neutral context, full Function, no other factors or paid rerolls. Fixed Profile reference1. Success percentages exactly enumerate initial percentile outcomes;01 always succeeds and00 always fails. Opposed figures enumerate01 continuation to four repeats with omitted probability1e-12 per actor; separate00 complications not measured.',
  fixedProfile, ownFrameControl, equalScaleD5, multiplierSensitivity, challengeFrame, sharedExamples,
}, null, 2));
