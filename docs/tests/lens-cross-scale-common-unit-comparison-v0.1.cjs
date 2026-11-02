// Authorized focused test, 2026-10-10. No rule or equipment value is adopted.
// Run: node docs/tests/lens-cross-scale-common-unit-comparison-v0.1.cjs
const assert = require('node:assert/strict');
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
function Q(n, d = 1n) {
  n = BigInt(n); d = BigInt(d); assert(d > 0n);
  const g = gcd(n < 0n ? -n : n, d);
  return { n: n / g, d: d / g };
}
const add = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Q(a.n * b.n, a.d * b.d);
const div = (a, b) => { assert(b.n > 0n); return Q(a.n * b.d, a.d * b.n); };
const cmp = (a, b) => a.n * b.d < b.n * a.d ? -1 : a.n * b.d > b.n * a.d ? 1 : 0;
const min = (a, b) => cmp(a, b) <= 0 ? a : b;
const max = (a, b) => cmp(a, b) >= 0 ? a : b;
const zero = Q(0), one = Q(1);
const pow = (q, k) => { assert(Number.isInteger(k) && k >= 0); return Q(q.n ** BigInt(k), q.d ** BigInt(k)); };
const eq = (a, b) => assert.deepEqual(a, b);
const number = q => Number(q.n) / Number(q.d);
const show = q => q.d === 1n ? String(q.n) : `${q.n}/${q.d} (${number(q).toFixed(6)})`;
const unit = (rate, scale) => pow(rate, scale - 1);
const amount = (count, weight) => mul(Q(count), weight);

// Inputs already have permitted matching form, target, timing and scope.
// This function cannot establish those facts. The defense parameter represents
// a directly opposing matching magnitude, not generic evasion or every defense.
function resolve(attack, defense, mitigation, targetUnit) {
  for (const x of [attack, defense, mitigation]) assert(cmp(x, zero) >= 0);
  assert(cmp(targetUnit, zero) > 0);
  const canceled = min(attack, defense);
  const afterDefense = sub(attack, canceled);
  const stopped = min(afterDefense, mitigation);
  const residual = sub(afterDefense, stopped);
  eq(add(add(canceled, stopped), residual), attack);
  return { canceled, stopped, residual, target: div(residual, targetUnit) };
}
const native = (rate, count, scale) => amount(count, unit(rate, scale));
const unopposed = (rate, ac, as, mc, ms, ts) => resolve(native(rate, ac, as), zero, native(rate, mc, ms), unit(rate, ts)).target;

function rating(raw, scale, difficulty) {
  const s = BigInt(scale - 1), d = BigInt(difficulty - 1);
  return Number(BigInt(raw) * 8n ** s * 98n * 3n ** d / (5n ** s * 100n * 5n ** d));
}
function output(final, dice) {
  const first = dice[0]; assert(first >= 1 && first <= 100);
  if (first === 100) return 0; // Separate 00 complication is not attack output.
  if (first !== 1) {
    assert.equal(dice.length, 1);
    return first <= final ? 1 + Math.floor((final - first) / 10) : 0;
  }
  assert(dice.length >= 2);
  let adjusted = 1;
  for (let i = 1; i < dice.length; i++) {
    const r = dice[i]; assert(r >= 1 && r <= 100);
    adjusted -= 100 - r;
    assert.equal(r === 1, i < dice.length - 1);
  }
  return 1 + Math.floor(Math.max(0, final - adjusted) / 10);
}

const rates = [Q(8, 5), Q(4), Q(10)];
const comparisons = rates.map(rate => ({
  rate: show(rate),
  equal3vs1: show(unopposed(rate, 3, 2, 1, 2, 2)),
  small3vsHigher1: show(unopposed(rate, 3, 1, 1, 2, 2)),
  small9vsHigher1: show(unopposed(rate, 9, 1, 1, 2, 2)),
  small32vsHigher1: show(unopposed(rate, 32, 1, 1, 2, 2)),
  high1vsLower1InHighUnits: show(unopposed(rate, 1, 2, 1, 1, 2)),
  high1vsLower1InLowUnits: show(unopposed(rate, 1, 2, 1, 1, 1)),
  small3vsFiveStepsHigher1: show(unopposed(rate, 3, 1, 1, 6, 6)),
  high1vsFiveStepsLower1: show(unopposed(rate, 1, 6, 1, 1, 1)),
}));

// Meaningful invariants: exact boundaries, reciprocity, denomination invariance,
// conserved output, no premature flooring, and monotonic matching protection.
for (const rate of rates) {
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) {
    eq(mul(div(unit(rate, a), unit(rate, b)), div(unit(rate, b), unit(rate, a))), one);
    for (let c = 1; c <= 10; c++) {
      eq(mul(div(unit(rate, a), unit(rate, b)), div(unit(rate, b), unit(rate, c))), div(unit(rate, a), unit(rate, c)));
    }
  }
  for (let ac = 0; ac <= 12; ac++) for (let dc = 0; dc <= 4; dc++) for (let mc = 0; mc <= 4; mc++) {
    const A = native(rate, ac, 1), D = native(rate, dc, 2), M = native(rate, mc, 2), T = unit(rate, 2);
    const r = resolve(A, D, M, T);
    const k = Q(7, 3);
    eq(resolve(mul(A, k), mul(D, k), mul(M, k), mul(T, k)).target, r.target);
    assert(cmp(resolve(A, D, add(M, T), T).target, r.target) <= 0);
    eq(resolve(add(native(rate, 3, 1), native(rate, 6, 1)), D, M, T).target,
      resolve(native(rate, 9, 1), D, M, T).target);
  }
  eq(unopposed(rate, 3, 5, 1, 5, 5), Q(2));
  eq(resolve(unit(rate, 2), unit(rate, 2), zero, one).target, zero);
}

const q = Q(4), low = one, high = unit(q, 2);
const finalPersonal = rating(160, 1, 3), finalSuitable = rating(160, 2, 3);
assert.equal(finalPersonal, 56); assert.equal(finalSuitable, 90);
assert.equal(output(finalPersonal, [35]), 3); assert.equal(output(finalSuitable, [35]), 6);
assert.equal(output(finalPersonal, [1, 70]), 9);
assert.equal(output(0, [1, 100]), 1); assert.equal(output(80, [1, 1, 6]), 28);
assert.equal(output(313, [99]), 22); assert.equal(output(56, [100, 50]), 0);
const worked = [];
function record(name, A, D, M, T) {
  const r = resolve(A, D, M, T);
  worked.push({ name, incomingCommon: show(A), canceledCommon: show(r.canceled), stoppedCommon: show(r.stopped), remainderCommon: show(r.residual), remainderTarget: show(r.target) });
  return r.target;
}
eq(record('Personal: ordinary3, intact higher protection1', Q(3), zero, high, high), zero);
eq(record('Suitable: ordinary6, same intact protection1', mul(Q(6), high), zero, high, high), Q(5));
eq(record('Personal: exceptional9, same intact protection1', Q(9), zero, high, high), Q(5, 4));
eq(record('Personal: three genuine coordinated3 contributions', Q(9), zero, high, high), Q(5, 4));
eq(record('Personal: two successful3 plus one failed contributor', Q(6), zero, high, high), Q(1, 2));
const separate = [3, 3, 3].map(n => resolve(Q(n), zero, high, high).target).reduce(add, zero);
eq(separate, zero);
eq(record('Personal9 opposed by one higher matching Effect, then armor1', Q(9), high, high, high), Q(1, 4));
eq(record('Personal3 at actual exposed lower-magnitude component, mitigation1', Q(3), zero, low, low), Q(2));
eq(record('Mixed coordinated3 low plus3 high, matching defense1 high, armor1 high', add(Q(3), mul(Q(3), high)), high, high, high), Q(7, 4));

// Earlier eight-versus-two diagnostic implies r4 if the two cancellation units
// denote this SAME matching magnitude. It then leaves only 1/4 higher unit.
eq(record('Earlier diagnostic: nine personal vs two higher mitigation units', Q(9), zero, mul(Q(2), high), high), Q(1, 4));
// Flooring each incoming component loses a genuine partial result: two3/4
// units total1.5, and mitigation1 leaves0.5. Fractional application is unresolved.
eq(resolve(add(Q(3), Q(3)), zero, high, high).target, Q(1, 2));
eq(record('Four independent one-unit sources, genuine combined application, no armor', Q(4), zero, zero, high), one);

const huge = unit(q, 6); // Trial five-step intensity gap, NOT a continental label.
eq(record('Psychic1 high vs ordinary matching protection1, ordinary target', huge, zero, one, one), Q(1023));
eq(record('Psychic1 high vs matching high protection1, ordinary target', huge, zero, huge, one), zero);
eq(record('Psychic2 high vs matching high protection1, ordinary target', mul(Q(2), huge), zero, huge, one), Q(1024));
eq(record('Higher1 vs one-step-lower matching protection1, higher target', high, zero, low, high), Q(3, 4));
eq(record('Lower3 vs one-step-higher matching protection1, lower target', Q(3), zero, high, low), zero);
// Partial exposure: full intensity where actually exposed; local protection
// changes only that application. No invented fraction based on visible area.
const exposed = [resolve(high, zero, high, low).target, resolve(high, zero, zero, low).target];
eq(exposed[0], zero); eq(exposed[1], Q(4));
eq(resolve(high, high, zero, low).target, zero); // Feasible whole-effect stop.

// Unit conversion is distinguishable from an extra bonus. Converting back
// preserves3 native higher units. A second application of the same conversion
// wrongly reports12 native higher units.
eq(div(mul(Q(3), high), high), Q(3));
eq(div(mul(mul(Q(3), high), high), high), Q(12));

// Check the outcome-derived interval independently at both inclusive edges.
for (const r of [Q(3), Q(4), Q(9, 2)]) {
  eq(unopposed(r, 3, 1, 1, 2, 2), zero);
  assert(cmp(unopposed(r, 9, 1, 1, 2, 2), one) >= 0);
}
assert(cmp(unopposed(Q(299, 100), 3, 1, 1, 2, 2), zero) > 0);
assert(cmp(unopposed(Q(451, 100), 9, 1, 1, 2, 2), one) < 0);
eq(unopposed(Q(32), 32, 1, 1, 2, 2), zero);
assert(cmp(unopposed(Q(3199, 100), 32, 1, 1, 2, 2), zero) > 0);
eq(unopposed(Q(3), 9, 1, 2, 2, 2), one);
assert(cmp(unopposed(Q(301, 100), 9, 1, 2, 2, 2), one) < 0);

console.log(JSON.stringify({
  status: 'Comparison only: no rate, armor value, target Load conversion, fractional handling, or rule adopted.',
  method: 'Exact rational common-unit subtraction; ordinary output plus explicit01/00 edges, no probabilities or random sampling.',
  assumptions: 'Matching additive intensity units; known target consequence unit; uniform rates1.6/4/10 solely for contrasts. q4 narrative fixtures are not Profile assignments. Final Ratings retain active before-roll1.6 control.',
  comparisons, finalRatings: { personal: finalPersonal, suitable: finalSuitable }, worked,
  separateThreeOrdinaryRemainder: show(separate),
  partialExposureLocalRemainders: exposed.map(show),
  derivedBounds: {
    stopOrdinary3ButAllowFullUnitFrom9AgainstHigherMitigation1: '3 <= r <= 4.5 (one-step fixture only)',
    stopEveryOrdinarySuccessAtFinal313AgainstHigherMitigation1: 'r >= 32',
    exceptional9ReachesFullUnitAtEarlierHigherMitigation2: 'r <= 3',
  },
  verification: 'All assertions passed. Exact ledger, ratio reciprocity/transitivity, denomination invariance, equal-magnitude reduction, monotonicity, combined identity, full-roll worked cases, scope and double-conversion checks.',
}, null, 2));
