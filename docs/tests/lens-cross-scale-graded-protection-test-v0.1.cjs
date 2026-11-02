const assert = require('node:assert/strict');

// Diagnostic mitigation values only: no adopted Scale-to-armor conversion.
let checks = 0;
function check(condition) { assert(condition); checks++; }
const rating = (raw, d) => Math.floor(raw * 0.98 * 0.6 ** (d - 1));
const successfulEffects = (final, adjusted) =>
  1 + Math.floor(Math.max(0, final - adjusted) / 10);
const applied = (attack, defense, mitigation) =>
  Math.max(0, attack - defense - mitigation);

function distribution(final, depth = 5) {
  const pmf = new Map();
  const add = (e, p) => pmf.set(e, (pmf.get(e) || 0) + p);
  add(0, 0.01); // Initial 00 fails; its own complication is not attack output.
  for (let r = 2; r <= 99; r++) {
    add(r <= final ? successfulEffects(final, r) : 0, 0.01);
  }
  for (let k = 0; k <= depth; k++) {
    for (let end = 2; end <= 100; end++) {
      add(successfulEffects(final, 1 - 99 * k - (100 - end)), 0.01 ** (k + 2));
    }
  }
  check(Math.abs([...pmf.values()].reduce((a, b) => a + b, 0)
    - (1 - 0.01 ** (depth + 2))) < 1e-12);
  return pmf;
}
function combine(pmf, n) {
  let result = new Map([[0, 1]]);
  for (let i = 0; i < n; i++) {
    const next = new Map();
    for (const [a, pa] of result) for (const [b, pb] of pmf) {
      next.set(a + b, (next.get(a + b) || 0) + pa * pb);
    }
    result = next;
  }
  return result;
}
function stats(pmf, defense, mitigation) {
  let probability = 0, mean = 0;
  for (const [e, p] of pmf) {
    const left = applied(e, defense, mitigation);
    if (left > 0) probability += p;
    mean += left * p;
  }
  return { penetrationPercent: probability * 100,
    meanRemainder: mean,
    conditionalRemainder: probability ? mean / probability : 0 };
}

const final = rating(160, 3);
const ordinary = successfulEffects(final, 35);
const exceptional = successfulEffects(final, 1 - (100 - 70));
check(final === 56 && ordinary === 3 && exceptional === 9);
const examples = [];
for (const mitigation of [8, 2]) {
  for (const [name, contributions] of [
    ['ordinary', [ordinary]], ['exceptional 01 then 70', [exceptional]],
    ['two ordinary contributors', [ordinary, ordinary]],
    ['three ordinary contributors', [ordinary, ordinary, ordinary]],
    ['one successful, one failed contributor', [ordinary, 0]],
  ]) {
    const total = contributions.reduce((a, b) => a + b, 0);
    examples.push({ name, mitigation, contributions, total,
      noActiveCancellation: applied(total, 0, mitigation),
      twoCancellation: applied(total, 2, mitigation),
      separateHitsNoDefense: contributions.reduce((a, e) => a + applied(e, 0, mitigation), 0) });
  }
}

const probabilities = [];
for (const finalRating of [28, 56, 112, 313]) {
  const pmf = distribution(finalRating);
  for (const contributors of [1, 2, 3]) {
    const summed = combine(pmf, contributors);
    for (const mitigation of [0, 2, 4, 8, 12, 24, 32]) {
      for (const defense of [0, 2]) {
        probabilities.push({ finalRating, contributors, mitigation, defense,
          ...stats(summed, defense, mitigation) });
      }
    }
  }
}

for (let attack = 0; attack <= 120; attack++) {
  for (let defense = 0; defense <= 20; defense++) {
    for (let mitigation = 0; mitigation <= 32; mitigation++) {
      const left = applied(attack, defense, mitigation);
      check(left >= 0 && left <= attack);
      check(applied(attack, defense, mitigation + 1) <= left);
      check(applied(attack, defense + 1, mitigation) <= left);
      check(applied(attack + 1, defense, mitigation) >= left);
    }
  }
}
for (let a = 0; a <= 40; a++) for (let b = 0; b <= 40; b++) {
  for (const m of [0, 2, 8, 12, 32]) {
    check(applied(a + b, 0, m) >= applied(a, 0, m) + applied(b, 0, m));
  }
}
check(applied(3, 0, 8) === 0); // Failed dodge does not erase matching armor.
check(applied(3, 0, 0) === 3); // No invented armor against an unmatched effect.
check(applied(9, 2, 8) === 0);
check(applied(9, 0, 8) === 1);
check(applied(3, 0, 2) === 1);
check(successfulEffects(313, 99) === 22);
check(successfulEffects(313, 2) === 32);
const boundary = probabilities.find(r => r.finalRating === 313 && r.contributors === 1
  && r.mitigation === 12 && r.defense === 0);
check(Math.abs(boundary.penetrationPercent - 99) < 1e-9);

const shorter = stats(combine(distribution(56, 4), 3), 0, 8);
const longer = stats(combine(distribution(56, 5), 3), 0, 8);
check(Math.abs(shorter.penetrationPercent - longer.penetrationPercent) < 1e-8);
check(Math.abs(shorter.meanRemainder - longer.meanRemainder) < 1e-8);

console.log(JSON.stringify({
  status: 'Diagnostic test only; no core, equipment, Scale, or app adoption.',
  assumptions: 'Final Ratings isolate the post-roll protection question. No extra Scale multiplier. Mitigation 8 against the smaller weapon and 2 against the suitable weapon are stipulated relative thresholds, not a derived Scale relationship. Compatible contributions form one actual reinforced application; distinct hits meet armor separately. Defense is fixed 0 or 2, not a stochastic defense model. Remainders are attack-native accounting, not a validated conversion into walker Load.',
  method: 'Exact initial percentile enumeration, natural01 continuations truncated after five repeated continuation01s for computation only; missing probability 1e-14 per actor. Three-contributor error bound below 3e-14 for event probability. No gameplay continuation cap. No paid spending. Initial00 complications remain separate. No empirical playtest claim.',
  checks, examples, probabilities,
}, null, 2));
