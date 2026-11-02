const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

// Candidate: each comparison uses the same attack roll, with one relative factor.
const finalRating = (raw, difficulty, ownScale, opposingScale) => Math.floor(
  raw * 0.98 * 0.6 ** (difficulty - 1) * 1.6 ** Math.max(0, ownScale - opposingScale)
);
function outcomes(depth = 5) {
  const rows = [];
  for (let r = 2; r <= 99; r++) rows.push({ kind: 'ordinary', roll: r, p: 0.01 });
  rows.push({ kind: 'failure', roll: 100, p: 0.01 });
  for (let k = 0; k <= depth; k++) for (let end = 2; end <= 100; end++) {
    rows.push({ kind: 'success', roll: 1 - 99 * k - (100 - end), p: 0.01 ** (k + 2) });
  }
  assert(Math.abs(rows.reduce((n, r) => n + r.p, 0) - (1 - 0.01 ** (depth + 2))) < 1e-12);
  return rows;
}
function output(rating, result) {
  if (result.kind === 'failure') return 0;
  if (result.kind !== 'success' && result.roll > rating) return 0;
  return 1 + Math.floor(Math.max(0, rating - result.roll) / 10);
}
const ordinary = roll => ({ kind: 'ordinary', roll });
function local(raw, difficulty, attackScale, defenseScale, attack, defense) {
  const attackRating = finalRating(raw, difficulty, attackScale, defenseScale);
  const defenseRating = finalRating(raw, difficulty, defenseScale, attackScale);
  const attackEffects = output(attackRating, attack);
  const defenseEffects = output(defenseRating, defense);
  return { defenseScale, attackRating, defenseRating, attackEffects, defenseEffects,
    remainder: Math.max(0, attackEffects - defenseEffects) };
}
function volley(raw, difficulty, attackScale, targetScales, attack, defenses) {
  return targetScales.map((s, i) => local(raw, difficulty, attackScale, s, attack, defenses[i]));
}
function probabilities(raw, difficulty, attackScale, targetScales, depth = 5) {
  const rolls = outcomes(depth);
  const targets = targetScales.map(defenseScale => {
    const attackRating = finalRating(raw, difficulty, attackScale, defenseScale);
    const defenseRating = finalRating(raw, difficulty, defenseScale, attackScale);
    const defense = new Map();
    for (const r of rolls) {
      const e = output(defenseRating, r);
      defense.set(e, (defense.get(e) || 0) + r.p);
    }
    return { defenseScale, attackRating, defenseRating, defense,
      through: 0, meanNet: 0 };
  });
  const mass = rolls.reduce((sum, r) => sum + r.p, 0);
  let any = 0, all = 0, none = 0;
  for (const attack of rolls) {
    let allGivenRoll = 1, noneGivenRoll = 1;
    for (const target of targets) {
      const ae = output(target.attackRating, attack);
      let throughGivenRoll = 0, meanNetGivenRoll = 0;
      for (const [de, p] of target.defense) {
        if (ae > de) throughGivenRoll += p;
        meanNetGivenRoll += Math.max(0, ae - de) * p;
      }
      target.through += attack.p * throughGivenRoll;
      target.meanNet += attack.p * meanNetGivenRoll;
      allGivenRoll *= throughGivenRoll;
      noneGivenRoll *= mass - throughGivenRoll;
    }
    all += attack.p * allGivenRoll;
    none += attack.p * noneGivenRoll;
    any += attack.p * (mass ** targets.length - noneGivenRoll);
  }
  assert(Math.abs(any + none - mass ** (targets.length + 1)) < 1e-10);
  assert(all <= any + 1e-12);
  return { raw, difficulty, attackScale,
    anyPercent: 100 * any, allPercent: 100 * all, nonePercent: 100 * none,
    targets: targets.map(t => ({ defenseScale: t.defenseScale,
      attackRating: t.attackRating, defenseRating: t.defenseRating,
      throughPercent: 100 * t.through, meanNetEffects: t.meanNet })) };
}

const examples = [20, 50, 99].map(roll => ({ attack: String(roll),
  targets: volley(100, 3, 6, [1, 5, 6], ordinary(roll), [20, 20, 20].map(ordinary)) }));
examples.push({ attack: '01 then 50', targets: volley(100, 3, 6, [1, 5, 6],
  { kind: 'success', roll: -49 }, [20, 20, 20].map(ordinary)) });
examples.push({ attack: '00 with any continuation', targets: volley(100, 3, 6, [1, 5, 6],
  { kind: 'failure', roll: 150 }, [20, 20, 20].map(ordinary)) });
assert.deepEqual(examples.map(e => e.targets.map(t => t.remainder)),
  [[33, 2, 0], [30, 0, 0], [26, 0, 0], [40, 9, 7], [0, 0, 0]]);

const scenarios = [
  probabilities(100, 3, 6, [1, 5, 6]),
  probabilities(100, 3, 1, [1, 2, 6]),
  probabilities(100, 3, 2, [1, 2, 3]),
  probabilities(100, 3, 1, [1, 1, 1]),
  probabilities(100, 3, 6, [6, 6, 6]),
];
assert.deepEqual(scenarios[3].targets.map(t => t.throughPercent),
  scenarios[4].targets.map(t => t.throughPercent));
assert.equal(scenarios[3].allPercent, scenarios[4].allPercent);

// Adding or reordering occupants cannot change an existing target's local result.
for (const a of outcomes()) {
  const group = volley(100, 3, 6, [1, 5, 6], a, [20, 20, 20].map(ordinary));
  const reversed = volley(100, 3, 6, [6, 5, 1], a, [20, 20, 20].map(ordinary));
  for (let i = 0; i < group.length; i++) {
    assert.deepEqual(group[i], local(100, 3, 6, [1, 5, 6][i], a, ordinary(20)));
    assert.deepEqual(group[i], reversed[2 - i]);
  }
}
const before = volley(100, 3, 6, [1, 5, 6], ordinary(20), [20, 20, 20].map(ordinary));
const oneDefenseChanges = volley(100, 3, 6, [1, 5, 6], ordinary(20),
  [{ kind: 'success', roll: -192 }, ordinary(20), ordinary(20)]);
assert.deepEqual(before.slice(1), oneDefenseChanges.slice(1));
assert.equal(before[1].remainder, 2); // Can allocate 1 + 1, not spend 2 twice.

const prior = JSON.parse(execFileSync(process.execPath,
  [path.join(__dirname, 'lens-relative-scale-opposition-test-v0.1.cjs')], { encoding: 'utf8' }));
let largestMeanDepthDifference = 0;
for (const scenario of scenarios) {
  const short = probabilities(scenario.raw, scenario.difficulty, scenario.attackScale,
    scenario.targets.map(t => t.defenseScale), 4);
  for (let i = 0; i < scenario.targets.length; i++) {
    const t = scenario.targets[i];
    const previous = prior.main.find(p => p.attackRating === t.attackRating && p.defenseRating === t.defenseRating);
    assert(previous);
    assert(Math.abs(t.throughPercent - previous.throughPercent) < 1e-9);
    largestMeanDepthDifference = Math.max(largestMeanDepthDifference,
      Math.abs(t.meanNetEffects - short.targets[i].meanNetEffects));
  }
  assert(Math.abs(scenario.allPercent - short.allPercent) < 1e-8);
}
assert(largestMeanDepthDifference < 1e-8);

const naiveIndependentAll = 100 * scenarios[3].targets.reduce((p, t) => p * t.throughPercent / 100, 1);
console.log(JSON.stringify({
  status: 'Mixed-Scale application candidate tested, not adopted.',
  controls: 'Permitted area/exposure; pre-Scale Expression 100 and total D3 each, not a newly assigned area difficulty. One shared completed attack roll/01 continuation; independent personal defenses. No paid rerolls, additional mitigation, or second Scale factor. All generated local output assigned to impact. No global surplus growth or 00 complication severity conversion decided.',
  method: 'Deterministic shared-roll enumeration including five repeated01 continuations. Omitted probability 1e-14 per roll, not a rule cap. Joint probabilities condition all targets on the same attack, not independent attack rolls.',
  examples, scenarios, largestMeanDepthDifference,
  correlationCheck: { actualAllEqualTargetsPercent: scenarios[3].allPercent,
    incorrectIndependentAttacksAllPercent: naiveIndependentAll },
  findings: [
    'One random attack result supports multiple local opposed outputs with the original duel marginals.',
    'Ratings and success can differ by target: ordinary50 succeeds against Scale1 and Scale5 here but fails against Scale6.',
    'Keeping one universal attack output instead would not reproduce the tested candidate.',
    'Local output cannot silently become global footprint, duration, or another target output. Such use needs a resolved scope; no new rule is adopted here.',
    'Shared00 fails everywhere; one shared01 continuation supplies each local comparison. No additional special roll per target.',
  ],
}, null, 2));
