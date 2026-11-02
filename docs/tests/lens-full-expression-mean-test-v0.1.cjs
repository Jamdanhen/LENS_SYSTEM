'use strict';
// Exact arithmetic, supplied fixtures, stdout only. No character or rule writes.
const assert = require('node:assert/strict');
let checks = 0;
const check = (value, label) => { assert.ok(value, label); checks++; };
const q = (n, d = 1) => ({ n: BigInt(n), d: BigInt(d) });
const add = (a, b) => q(a.n * b.d + b.n * a.d, a.d * b.d);
const mul = (a, b) => q(a.n * b.n, a.d * b.d);
const mean = (a, b) => mul(add(a, b), q(1, 2));
const eq = (a, b) => a.n * b.d === b.n * a.d;
const floor = a => Number(a.n / a.d);
const value = a => Number(a.n) / Number(a.d);
const mult = r => q(10 + r, 10);
const difficulty = d => q(98n * 6n ** BigInt(d - 1), 100n * 10n ** BigInt(d - 1));
function raw({ a, d, t, f, s = 0, p = 0, axis = 0, open = true }) {
  check(a >= 1 && a <= 10 && d >= 0 && d <= a, 'parent cap');
  for (const r of [t, f, s, p, axis]) check(r >= 0 && r <= 10, 'rank horizon');
  if (!open) return null;
  return [t, f, s, p, axis].reduce((v, r) => mul(v, mult(r)), q(a + d));
}
function combine(a, b) { return a === null || b === null ? null : mean(a, b); }
function resolve(final, completedRoll, special = null) {
  const success = special === '01' || (special !== '00' && completedRoll <= final);
  return { success, effects: success ? 1 + Math.floor(Math.max(0, final - completedRoll) / 10) : 0 };
}
const successPercent = final => Math.min(99, Math.max(1, final));
const describe = rating => ({ raw: value(rating), finals: [1, 2, 3].map(d => floor(mul(rating, difficulty(d)))) });

for (let a = 0; a <= 100; a++) {
  for (let b = 0; b <= 100; b++) {
    const m = mean(q(a), q(b));
    check(eq(m, mean(q(b), q(a))), 'symmetry');
    check(value(m) >= Math.min(a, b) && value(m) <= Math.max(a, b), 'bounded mean');
    check(eq(mul(m, difficulty(3)), mean(mul(q(a), difficulty(3)), mul(q(b), difficulty(3)))), 'shared difficulty once');
  }
  check(eq(mean(q(a), q(a)), q(a)), 'equal components');
}
// An identical base makes the former Axis-only mean numerically equivalent.
check(eq(mean(mul(q(40), mult(8)), mul(q(40), mult(2))), mul(q(40), mean(mult(8), mult(2)))), 'common base equivalence');
check(floor(mean(q(609, 10), q(591, 10))) === 60, 'one final floor');
check(Math.floor((60 + 59) / 2) === 59, 'premature floors lose one');

// One character, Influence 8; both D ranks stay under their actual parent.
const wave = raw({ a: 8, d: 8, t: 8, f: 6, s: 5, axis: 8 });
const creatures = raw({ a: 8, d: 4, t: 4, f: 6, axis: 2 });
const combined = combine(wave, creatures);
check(eq(combined, q(78336, 1000)), 'worked mean');
check(describe(combined).finals.join(',') === '76,46,27', 'worked bands');
const ordinaryRolls = [80, 74, 64, 54].map(roll => ({ roll, ...resolve(76, roll) }));
check(ordinaryRolls.map(r => r.effects).join(',') === '0,1,2,3', 'low medium high output');
check(resolve(0, 1, '01').effects === 1, 'natural 01 baseline at zero');
check(resolve(76, -20, '01').effects === 10, 'natural 01 continuation uses mean');
check(resolve(76, 150, '00').effects === 0, '00 no successful output');
check(resolve(100, 99).success, '99 ordinary');

const commonD3 = floor(mul(combined, difficulty(3)));
const splitD = floor(mean(mul(wave, difficulty(3)), mul(creatures, difficulty(1))));
const doubleD = floor(mul(mul(combined, difficulty(3)), difficulty(3)));
check(commonD3 === 27 && splitD === 37 && doubleD === 9, 'scope leakage and double charging');
const context = {
  waveOnlyHalf: floor(mul(mean(mul(wave, q(1, 2)), creatures), difficulty(1))),
  commonHalf: floor(mul(mean(mul(wave, q(1, 2)), mul(creatures, q(1, 2))), difficulty(1))),
};
check(context.waveOnlyHalf === 46 && context.commonHalf === 38, 'actual factor scope');
// Shared Mental Function 75%; shared +.10/-.30 context; wave-only +.20.
const workedFactors = {
  wave: mul(mul(mul(wave, difficulty(2)), q(3, 4)), q(10, 10)),
  creatures: mul(mul(mul(creatures, difficulty(2)), q(3, 4)), q(8, 10)),
};
const workedMean = mean(workedFactors.wave, workedFactors.creatures);
check(eq(workedMean, q(331236864, 10000000)) && floor(workedMean) === 33, 'shared and local factors');
check(floor(mean(mul(q(100), q(98, 100)), mul(mul(q(60), q(1, 2)), q(98, 100)))) === 63, 'one impaired component');
const forbidden = raw({ a: 8, d: 4, t: 4, f: 6, axis: 2, open: false });
check(combine(wave, forbidden) === null, 'cannot average Access open');
const neutral = raw({ a: 8, d: 4, t: 4, f: 6 });
check(value(neutral) > 0, 'Axis zero is neutral, not no capability');

// Distinct training lines and Axes, same parent and one Access purchase.
function build(name, ds, ts, axes) {
  const components = ds.map((d, i) => raw({ a: 6, d, t: ts[i], f: 5, axis: axes[i] }));
  const cost = 5 * 60 + ds.reduce((x, y) => x + y, 0) * 20
    + ts.reduce((x, y) => x + y, 0) * 10 + 2 * 5 * 10
    + axes.reduce((x, y) => x + y, 0) * 20 + 20;
  return { name, cost, components: components.map(describe), compound: describe(mean(...components)) };
}
const builds = [build('balanced', [4, 4], [5, 5], [5, 5]), build('concentrated', [6, 2], [8, 2], [8, 2])];
check(builds.every(b => b.cost === 880), 'equal relevant budgets');
check(builds[0].compound.raw === 33.75 && builds[1].compound.raw === 37.8, 'concentration advantage');
const extreme = floor(mean(q(120), q(10)));
check(extreme === 65 && resolve(extreme, 40).effects === 3 && resolve(10, 40).effects === 0, 'weak component carried');
check(floor(mean(q(640), q(640))) === 640, 'same-frame one-Axis full stack maximum unchanged');

// Condition prices and priority are fixtures, not adoption: impact first, stun cost 1 or 2.
function allocation(effects, stunCost) {
  const impact = Math.min(1, effects);
  const stun = effects - impact >= stunCost ? stunCost : 0;
  return { impact, stun, remaining: effects - impact - stun };
}
const allocationRows = [0, 1, 2, 3].map(effects => ({ effects, one: allocation(effects, 1), two: allocation(effects, 2) }));
for (const r of allocationRows) for (const a of [r.one, r.two]) check(a.impact + a.stun + a.remaining === r.effects, 'conservation');
check(allocation(1, 1).impact === 1, 'no delivery toll');
const protection = { generated: 3, assignedImpact: 2, assignedStun: 1, cancelImpact: 1, mitigateStun: 1, appliedImpact: 1, appliedStun: 0 };
check(protection.generated === protection.cancelImpact + protection.mitigateStun + protection.appliedImpact + protection.appliedStun, 'one traceable protection accounting');
const twoActors = resolve(121, 54).effects + resolve(31, 20).effects;
check(twoActors === 9 && resolve(76, 54).effects === 3, 'separate actors not averaged');
// Subsequent adopted policy; earlier component-local factor cases remain comparisons.
const historicalChecks = checks;
function adoptedFinal(a, b, requiredFunctionQuarters, band, combinedContext = q(1)) {
  assert.ok(requiredFunctionQuarters.length > 0);
  const fn = q(Math.min(...requiredFunctionQuarters), 4);
  return mul(mul(mul(mean(a, b), fn), difficulty(band)), combinedContext);
}
const adoptedCases = [
  { required: [3, 4], afterFunction: 45 },
  { required: [3, 2], afterFunction: 30 },
  { required: [4], afterFunction: 60 },
  { required: [3, 3], afterFunction: 45 },
];
for (const row of adoptedCases) {
  check(eq(mul(mean(q(80), q(40)), q(Math.min(...row.required), 4)), q(row.afterFunction)), 'adopted lowest required Function');
}
const adoptedExample = adoptedFinal(q(80), q(40), [3, 2], 2, q(8, 10));
check(eq(adoptedExample, q(14112, 1000)) && floor(adoptedExample) === 14, 'adopted final-only floor');
for (const f1 of [1, 2, 3, 4]) for (const f2 of [1, 2, 3, 4]) {
  check(eq(adoptedFinal(q(80), q(40), [f1, f2], 2), adoptedFinal(q(40), q(80), [f2, f1], 2)), 'adopted order independence');
}
console.log(JSON.stringify({ checks, status: 'PASS', wave: describe(wave), creatures: describe(creatures), combined: describe(combined),
  successPercent: describe(combined).finals.map(successPercent), ordinaryRolls,
  challenge: { commonD3, splitD, doubleD }, context,
  workedFactors: { wave: value(workedFactors.wave), creatures: value(workedFactors.creatures), mean: value(workedMean), final: floor(workedMean) },
  builds, extreme, allocationRows, protection, twoActors,
  adoptedPlacement: { assertions: checks - historicalChecks, cases: adoptedCases, example: value(adoptedExample), final: floor(adoptedExample) },
  limits: 'Original component-local context/Function examples are superseded comparisons. Adopted placement is explicitly identified. No new Access scope, Task/Field names, Condition prices, priorities, unequal Scale, purchases, or Monte Carlo claims.' }, null, 2));
