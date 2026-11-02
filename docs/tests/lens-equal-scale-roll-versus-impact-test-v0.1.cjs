const assert = require('node:assert/strict');

function rating(raw, scale, difficulty, model) {
  const s = BigInt(model === 'roll' ? scale - 1 : 0);
  const d = BigInt(difficulty - 1);
  return Number(BigInt(raw) * 8n ** s * 98n * 3n ** d /
    (5n ** s * 100n * 5n ** d));
}
const effects = (final, completedRoll) => 1 + Math.floor(Math.max(0, final - completedRoll) / 10);
const cache = new Map();

function distribution(final, depth = 5) {
  const key = `${final}/${depth}`;
  if (cache.has(key)) return cache.get(key);
  const pmf = new Map();
  const add = (e, p) => pmf.set(e, (pmf.get(e) || 0) + p);
  add(0, 0.01); // All initial00 continuations fail; complications remain separate.
  for (let roll = 2; roll <= 99; roll++) {
    add(roll <= final ? effects(final, roll) : 0, 0.01);
  }
  // Enumerate terminal continuations after k repeated01s; this is not a rule cap.
  for (let k = 0; k <= depth; k++) {
    for (let terminal = 2; terminal <= 100; terminal++) {
      add(effects(final, 1 - 99 * k - (100 - terminal)), 0.01 ** (k + 2));
    }
  }
  const mass = [...pmf.values()].reduce((a, b) => a + b, 0);
  assert(Math.abs(mass - (1 - 0.01 ** (depth + 2))) < 1e-12);
  const result = { pmf, mass };
  cache.set(key, result);
  return result;
}

function matched(final, depth = 5) {
  const { pmf, mass } = distribution(final, depth);
  let through = 0, equal = 0, surplus = 0, net = 0, tenPlus = 0;
  let bothSuccessThrough = 0, bothSuccessNet = 0, defenseFailureNet = 0;
  for (const [a, ap] of pmf) for (const [d, dp] of pmf) {
    const probability = ap * dp;
    const remainder = Math.max(0, a - d);
    if (a > d) {
      through += probability;
      if (d > 0) {
        bothSuccessThrough += probability;
        bothSuccessNet += remainder * probability;
      } else defenseFailureNet += remainder * probability;
    } else if (d > a) surplus += probability;
    else equal += probability;
    net += remainder * probability;
    if (remainder >= 10) tenPlus += probability;
  }
  const success = mass - (pmf.get(0) || 0);
  assert(Math.abs(through + equal + surplus - mass * mass) < 1e-11);
  assert(Math.abs(through - surplus) < 1e-12);
  const omittedSuccessMass = 0.01 ** (depth + 2);
  assert(Math.abs(success - (Math.max(1, Math.min(99, final)) / 100 - omittedSuccessMass)) < 1e-12);
  assert(Math.abs(net - bothSuccessNet - defenseFailureNet) < 1e-11);
  return {
    final, successPercent: success * 100, penetrationPercent: through * 100,
    equalEffectsPercent: equal * 100, defensiveSurplusPercent: surplus * 100,
    meanRemainingPerExchange: net, meanRemainingOnPenetration: net / through,
    meanRemainingOnPenetrationWithBothSuccessful: bothSuccessNet / bothSuccessThrough,
    meanRemainingFromDefenseFailuresPerExchange: defenseFailureNet,
    tenPlusRemainingPercent: tenPlus * 100,
  };
}

assert.equal(rating(80, 1, 3, 'roll'), 28);
assert.equal(rating(80, 10, 10, 'roll'), 54);
assert.equal(rating(320, 10, 10, 'roll'), 217);
assert.equal(effects(0, 1), 1);
assert.equal(effects(80, -49), 13);
assert.equal(effects(0, -93), 10);

const rows = [];
let maxDepthDifference = 0;
for (const difficulty of [3, 10]) for (const raw of [80, 160, 320]) {
  for (const scale of [1, 5, 10]) for (const model of ['roll', 'impact']) {
    const final = rating(raw, scale, difficulty, model);
    const result = matched(final);
    const shorter = matched(final, 4);
    maxDepthDifference = Math.max(maxDepthDifference,
      Math.abs(result.meanRemainingPerExchange - shorter.meanRemainingPerExchange));
    rows.push({ difficulty, raw, scale, model, ...result });
    if (scale === 1) assert.equal(final, rating(raw, scale, difficulty, model === 'roll' ? 'impact' : 'roll'));
    if (model === 'impact') assert.equal(final, rating(raw, 1, difficulty, model));
  }
}
assert.equal(rows.length, 36);
assert(maxDepthDifference < 1e-8);

// Above the success ceiling, adding ten raises all successful outputs by one.
// That cancels if both succeed; it survives only against a failed defense.
const lower = matched(369);
const higher = matched(379);
assert(Math.abs(lower.penetrationPercent - higher.penetrationPercent) < 1e-10);
assert(Math.abs(higher.meanRemainingPerExchange - lower.meanRemainingPerExchange - 0.0099) < 1e-10);
assert(Math.abs(lower.meanRemainingOnPenetrationWithBothSuccessful -
  higher.meanRemainingOnPenetrationWithBothSuccessful) < 1e-10);

// Independent closed-form symmetry check: P(A>D) = (1 - P(A=D))/2.
for (const row of rows) {
  const { pmf, mass } = distribution(row.final);
  const tie = [...pmf.values()].reduce((sum, p) => sum + p * p, 0);
  assert(Math.abs(row.penetrationPercent / 100 - (mass * mass - tie) / 2) < 1e-12);
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({
    status: 'Test only; no adoption or physical-impact conversion.',
    controls: 'Equal raw Expression, Scale and Difficulty on both sides. Full Function, neutral context, permitted required checks. No other multipliers, mitigation, paid spending or extra attack. Equal-Scale impact model uses shared native-scale Effect units, not multiplied Load.',
    method: 'Deterministic distribution enumeration; repeated01 terminal paths through five repeats. Omitted probability 1e-14 per actor, less than 2e-14 per exchange. This is numerical truncation, not a gameplay cap. Initial00 has zero successful output; its separate complications are not opponent Effects.',
    maxDepthDifference, rows,
  }, null, 2));
} else {
  console.log('All assertions passed; 36 rows. Maximum mean difference from shorter continuation enumeration:', maxDepthDifference);
  console.log('| D | Raw | Scale | Model | Final | Success % | Through % | Mean net/exchange | Mean net/hit | Mean net/hit, both succeed | 10+ net % |');
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const r of rows.filter(r => r.model === 'roll' || r.scale === 1)) {
    console.log(`| ${r.difficulty} | ${r.raw} | ${r.model === 'impact' ? '1/5/10' : r.scale} | ${r.model} | ${r.final} | ${r.successPercent.toFixed(2)} | ${r.penetrationPercent.toFixed(2)} | ${r.meanRemainingPerExchange.toFixed(3)} | ${r.meanRemainingOnPenetration.toFixed(2)} | ${r.meanRemainingOnPenetrationWithBothSuccessful.toFixed(2)} | ${r.tenPlusRemainingPercent.toFixed(3)} |`);
  }
}
