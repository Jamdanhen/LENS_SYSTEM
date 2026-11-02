const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function rating(raw, scale, difficulty, model) {
  const s = BigInt(model === 'roll' ? scale - 1 : 0);
  const d = BigInt(difficulty - 1);
  return Number(BigInt(raw) * 8n ** s * 98n * 3n ** d /
    (5n ** s * 100n * 5n ** d));
}
const effects = (final, roll) => 1 + Math.floor(Math.max(0, final - roll) / 10);
const cache = new Map();
function distribution(final, depth = 5) {
  const key = `${final}/${depth}`;
  if (cache.has(key)) return cache.get(key);
  const pmf = new Map();
  const add = (e, p) => pmf.set(e, (pmf.get(e) || 0) + p);
  add(0, 0.01);
  for (let roll = 2; roll <= 99; roll++) add(roll <= final ? effects(final, roll) : 0, 0.01);
  for (let k = 0; k <= depth; k++) for (let end = 2; end <= 100; end++) {
    add(effects(final, 1 - 99 * k - (100 - end)), 0.01 ** (k + 2));
  }
  const mass = [...pmf.values()].reduce((a, b) => a + b, 0);
  const success = mass - (pmf.get(0) || 0);
  assert(Math.abs(mass - (1 - 0.01 ** (depth + 2))) < 1e-12);
  assert(Math.abs(success - (Math.max(1, Math.min(99, final)) / 100 - 0.01 ** (depth + 2))) < 1e-12);
  const result = { pmf, mass, success };
  cache.set(key, result);
  return result;
}

// Integer weights compare magnitudes exactly before converting to target units.
function weights(attackScale, defenseScale, model) {
  if (model === 'roll') return [1, 1];
  const gap = Math.abs(attackScale - defenseScale);
  const larger = 8 ** gap, smaller = 5 ** gap;
  return attackScale >= defenseScale ? [larger, smaller] : [smaller, larger];
}

function scenario(raw, difficulty, attackScale, defenseScale, model, depth = 5) {
  const attackRating = rating(raw, attackScale, difficulty, model);
  const defenseRating = rating(raw, defenseScale, difficulty, model);
  const a = distribution(attackRating, depth), d = distribution(defenseRating, depth);
  const [aw, dw] = weights(attackScale, defenseScale, model);
  let positive = 0, oneFull = 0, equal = 0, defensiveSurplus = 0, net = 0;
  let positiveWithDefenseFailure = 0, positiveWithDefenseSuccess = 0, netWithDefenseFailure = 0;
  let tenFull = 0;
  for (const [ae, ap] of a.pmf) for (const [de, dp] of d.pmf) {
    const p = ap * dp;
    const numerator = ae * aw - de * dw;
    assert(Number.isSafeInteger(numerator));
    if (numerator > 0) {
      positive += p;
      net += p * numerator / dw;
      if (de === 0) {
        positiveWithDefenseFailure += p;
        netWithDefenseFailure += p * numerator / dw;
      } else positiveWithDefenseSuccess += p;
    } else if (numerator === 0) equal += p;
    else defensiveSurplus += p;
    if (numerator >= dw) oneFull += p;
    if (numerator >= 10 * dw) tenFull += p;
  }
  assert(Math.abs(positive + equal + defensiveSurplus - a.mass * d.mass) < 1e-11);
  assert(Math.abs(positive - positiveWithDefenseFailure - positiveWithDefenseSuccess) < 1e-11);
  assert(positive <= a.success + 1e-12);
  assert(oneFull <= positive + 1e-12);
  if (model === 'roll') assert(Math.abs(positive - oneFull) < 1e-12);
  return {
    raw, difficulty, attackScale, defenseScale, model, attackRating, defenseRating,
    attackSuccessPercent: 100 * a.success, defenseSuccessPercent: 100 * d.success,
    positiveRemainderPercent: 100 * positive, atLeastOneFullTargetUnitPercent: 100 * oneFull,
    positiveBelowOneTargetUnitPercent: 100 * (positive - oneFull),
    equalMagnitudePercent: 100 * equal, defensiveSurplusPercent: 100 * defensiveSurplus,
    meanRemainderPerExchange: net, meanRemainderWhenPositive: net / positive,
    positiveWithFailedDefensePercent: 100 * positiveWithDefenseFailure,
    positiveWithSuccessfulDefensePercent: 100 * positiveWithDefenseSuccess,
    meanRemainderWhenDefenseFailsAndAttackSucceeds: netWithDefenseFailure / positiveWithDefenseFailure,
    tenFullTargetUnitsPercent: 100 * tenFull,
  };
}

assert.equal(rating(80, 6, 3, 'roll'), 295);
assert.equal(rating(80, 6, 3, 'impact'), 28);
assert.equal(effects(0, 1), 1);
assert.equal(effects(80, -49), 13);
assert.deepEqual(weights(6, 1, 'impact'), [32768, 3125]);

const rows = [];
let maxDepthDifference = 0;
for (const difficulty of [3, 10]) for (const raw of [80, 160, 320]) {
  for (const gap of [1, 5]) for (const direction of ['higher', 'lower']) {
    const a = direction === 'higher' ? 1 + gap : 1;
    const d = direction === 'higher' ? 1 : 1 + gap;
    for (const model of ['roll', 'impact']) {
      const result = scenario(raw, difficulty, a, d, model);
      rows.push(result);
      const reversed = scenario(raw, difficulty, d, a, model);
      assert(Math.abs(result.positiveRemainderPercent - reversed.defensiveSurplusPercent) < 1e-9);
      const shorter = scenario(raw, difficulty, a, d, model, 4);
      maxDepthDifference = Math.max(maxDepthDifference,
        Math.abs(result.meanRemainderPerExchange - shorter.meanRemainderPerExchange));
      if (model === 'impact') {
        const translated = scenario(raw, difficulty, a + 4, d + 4, model);
        assert(Math.abs(result.positiveRemainderPercent - translated.positiveRemainderPercent) < 1e-12);
        assert(Math.abs(result.meanRemainderPerExchange - translated.meanRemainderPerExchange) < 1e-12);
      }
    }
  }
}
assert.equal(rows.length, 48);
assert(maxDepthDifference < 1e-8);
for (const raw of [80, 160, 320]) for (const difficulty of [3, 10]) {
  const a = scenario(raw, difficulty, 1, 1, 'roll');
  const b = scenario(raw, difficulty, 1, 1, 'impact');
  assert.equal(a.positiveRemainderPercent, b.positiveRemainderPercent);
  assert.equal(a.meanRemainderPerExchange, b.meanRemainderPerExchange);
  for (const model of ['roll', 'impact']) {
    const high = [1, 5].map(g => scenario(raw, difficulty, 1 + g, 1, model));
    const low = [1, 5].map(g => scenario(raw, difficulty, 1, 1 + g, model));
    assert(high[1].positiveRemainderPercent >= high[0].positiveRemainderPercent - 1e-10);
    assert(low[1].positiveRemainderPercent <= low[0].positiveRemainderPercent + 1e-10);
  }
}

const result = {
  status: 'Test candidate, not adopted. No physical conversion or rounding rule.',
  method: 'Deterministic distribution enumeration; five repeated01 continuation paths, omitted probability 1e-14 per actor. Ratings use exact rational final flooring. Magnitude comparisons use integer weights; remainders are displayed in target-native comparison units without intermediate flooring.',
  controls: 'Same raw capability and Difficulty on each side. Original absolute-Scale roll multiplier versus no roll multiplier and a single pre-cancellation impact conversion. Raw80/160/320; D3/D10; Scale2vs1 and6vs1, both directions. No mitigation, context, impairment, paid spending, automatic counter, passive defense or new permission. Initial00 supplies no successful Effects; separate complications excluded from offensive output.',
  maxDepthDifference, rows,
};
if (process.argv.includes('--write-results')) {
  fs.writeFileSync(path.join(__dirname, 'lens-unequal-scale-roll-versus-impact-test-v0.1.results.json'), JSON.stringify(result, null, 2) + '\n');
}
console.log('All assertions passed; 48 rows. Maximum mean difference:', maxDepthDifference);
console.log('| D | Raw | A:D Scale | Model | A/D success % | Positive % | >=1 target unit % | Mean/positive | Mean/failed defense |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const r of rows) {
  console.log(`| ${r.difficulty} | ${r.raw} | ${r.attackScale}:${r.defenseScale} | ${r.model} | ${r.attackSuccessPercent.toFixed(0)}/${r.defenseSuccessPercent.toFixed(0)} | ${r.positiveRemainderPercent.toFixed(2)} | ${r.atLeastOneFullTargetUnitPercent.toFixed(2)} | ${r.meanRemainderWhenPositive.toFixed(2)} | ${r.meanRemainderWhenDefenseFailsAndAttackSucceeds.toFixed(2)} |`);
}
