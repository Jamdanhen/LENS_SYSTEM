"use strict";

// Candidate test only. No core rule, character, or app is changed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
let checks = 0;
const eq = (a, b) => { assert.deepEqual(a, b); checks++; };
const near = (a, b, epsilon = 1e-10) => { assert.ok(Math.abs(a - b) <= epsilon, `${a} != ${b}`); checks++; };
const sum = xs => xs.reduce((a, b) => a + b, 0);
const mean = p => sum(p.map((v, i) => v * i));
const finalRating = (raw, difficulty = 1, context = 1, fn = 1) =>
  Math.floor(raw * 0.98 * 0.6 ** (difficulty - 1) * context * fn + 1e-12);
const effects = (rating, roll) => 1 + Math.floor(Math.max(0, rating - roll) / 10);

function resolveSequence(rating, dice) {
  let used = 1, roll = dice[0], success;
  if (roll === 1) {
    let next;
    do { next = dice[used++]; assert.ok(next >= 1 && next <= 100); roll -= 100 - next; } while (next === 1);
    success = true;
  } else if (roll === 100) {
    let next;
    do { next = dice[used++]; assert.ok(next >= 1 && next <= 100); roll += next; } while (next === 100);
    success = false;
  } else success = roll <= rating;
  return { roll, success, effects: success ? effects(rating, roll) : 0,
    severity: dice[0] === 100 ? Math.floor(Math.max(0, roll - rating) / 10) : 0 };
}

// Exact finite aggregation of an unbounded 01 continuation: once the minimum
// possible output meets cap, every remaining branch has identical tested output.
function effectDistribution(rating, cap = 20) {
  const p = Array(cap + 1).fill(0);
  for (let roll = 2; roll <= 99; roll++) {
    p[roll <= rating ? Math.min(cap, effects(rating, roll)) : 0] += 0.01;
  }
  p[0] += 0.01; // Natural 00 always fails; complications are a separate analysis.
  function continuation(offset, mass) {
    if (effects(rating, 1 - offset) >= cap) { p[cap] += mass; return; }
    for (let die = 2; die <= 100; die++) {
      p[Math.min(cap, effects(rating, 1 - offset - (100 - die)))] += mass / 100;
    }
    continuation(offset + 99, mass / 100);
  }
  continuation(0, 0.01);
  near(sum(p), 1);
  return p;
}

// Independent reference: explicitly enumerate up to four repeated 01s and
// bound the omitted unconditional probability by 1e-10.
function referenceDistribution(rating, cap) {
  const p = Array(cap + 1).fill(0);
  for (let r = 2; r <= 99; r++) p[r <= rating ? Math.min(cap, effects(rating, r)) : 0] += 0.01;
  p[0] += 0.01;
  for (let n = 0; n < 4; n++) {
    for (let terminal = 2; terminal <= 100; terminal++) {
      const roll = 1 - n * 99 - (100 - terminal);
      p[Math.min(cap, effects(rating, roll))] += 0.01 ** (n + 2);
    }
  }
  return p;
}

function conversionDistribution(rating, harm, temporary = 10) {
  const p = Array(temporary + 1).fill(0);
  effectDistribution(rating, Math.max(1, harm)).forEach((prob, e) => {
    p[Math.min(temporary, Math.max(0, harm - e))] += prob;
  });
  near(sum(p), 1);
  return p;
}

function applyEvent(state, { harm, resilience = 0, damaging = true }) {
  const total = state.temporary + state.wounds + state.durable + state.other;
  assert.ok(total <= 10);
  const triggered = total === 10 && damaging && harm > 0;
  const converted = triggered ? Math.min(state.temporary, Math.max(0, harm - resilience)) : 0;
  return { ...state, temporary: state.temporary - converted, wounds: state.wounds + converted,
    triggered, converted, occupied: total };
}

function metric(rating, harm, temporary = 10) {
  const p = conversionDistribution(rating, harm, temporary);
  return { rating, harm, temporary, noWoundPercent: 100 * p[0], meanWounds: mean(p),
    allTemporaryConvertedPercent: 100 * p[temporary], distribution: p };
}

function repeated(rating, harm, events, temporary = 10, probabilityOverride) {
  const per = probabilityOverride || conversionDistribution(rating, harm, temporary);
  let p = Array(temporary + 1).fill(0); p[0] = 1;
  for (let n = 0; n < events; n++) {
    const next = Array(temporary + 1).fill(0);
    for (let w = 0; w <= temporary; w++) for (let k = 0; k < per.length; k++) {
      next[Math.min(temporary, w + k)] += p[w] * per[k];
    }
    p = next;
  }
  near(sum(p), 1);
  return { meanWounds: mean(p), allTemporaryConvertedPercent: 100 * p[temporary], distribution: p };
}

function expectedEvents(rating, harm, temporary = 10, override) {
  const p = override || conversionDistribution(rating, harm, temporary);
  const times = Array(temporary + 1).fill(0);
  for (let remaining = 1; remaining <= temporary; remaining++) {
    let numerator = 1;
    for (let k = 1; k < p.length; k++) numerator += p[k] * times[Math.max(0, remaining - k)];
    times[remaining] = numerator / (1 - p[0]);
  }
  return times[temporary];
}

// No-wound-seeking policy: reroll whenever any conversion would occur. This
// maximizes avoiding all conversion, not necessarily minimum expected wounds.
// The replacement is compulsory even when worse; 00 severity is not optimized.
function rerollDistribution(p) {
  return p.map((v, k) => k === 0 ? p[0] + (1 - p[0]) * p[0] : (1 - p[0]) * v);
}

function minimumMeanReroll(p) {
  const average = mean(p), out = Array(p.length).fill(0);
  let rerollProbability = 0;
  p.forEach((prob, k) => {
    if (k > average) {
      rerollProbability += prob;
      p.forEach((v, j) => { out[j] += prob * v; });
    } else out[k] += prob;
  });
  near(sum(out), 1);
  eq(mean(out) <= mean(rerollDistribution(p)) + 1e-10, true);
  return { meanWounds: mean(out), noWoundPercent: 100 * out[0], rerollProbability };
}

// Unconditional severity distribution for natural 00, capped at 10 solely for
// a saturation sensitivity bound, NOT an adopted complication-to-wound mapping.
function failureSeverityDistribution(rating, cap = 10) {
  const p = Array(cap + 1).fill(0);
  let mass = 0.01, hundreds = 100;
  while (true) {
    if (Math.floor(Math.max(0, hundreds + 1 - rating) / 10) >= cap) {
      p[cap] += mass; break;
    }
    for (let terminal = 1; terminal <= 99; terminal++) {
      const severity = Math.floor(Math.max(0, hundreds + terminal - rating) / 10);
      p[Math.min(cap, severity)] += mass / 100;
    }
    hundreds += 100; mass /= 100;
  }
  near(sum(p), 0.01);
  return p;
}

function severitySensitivity(rating, harm) {
  const base = metric(rating, harm);
  const p = failureSeverityDistribution(rating);
  const extra = sum(p.map((v, k) => v * (Math.min(10, harm + k) - Math.min(10, harm))));
  return { rating, harm, baseMean: base.meanWounds,
    meanIfEachSeverityPromotedOneMoreBox: base.meanWounds + extra,
    extraMean: extra, mapping: "Unadopted adverse sensitivity only" };
}

// Deterministic arithmetic and outcome checks.
eq(finalRating(7), 6);
eq(finalRating(320), 313);
eq(finalRating(80, 2), 47);
eq(effects(40, 40), 1);
eq(effects(40, 31), 1);
eq(effects(40, 30), 2);
eq(effects(0, 1), 1); // Only valid for guaranteed natural-01 success.
eq(effects(80, -49), 13);
eq(effects(0, -93), 10);
eq(effects(0, -192), 20);
near(effectDistribution(99)[0], 0.01);
near(effectDistribution(0)[0], 0.99);
eq(resolveSequence(0, [1, 100]), { roll: 1, success: true, effects: 1, severity: 0 });
eq(resolveSequence(80, [1, 50]), { roll: -49, success: true, effects: 13, severity: 0 });
eq(resolveSequence(0, [1, 1, 6]), { roll: -192, success: true, effects: 20, severity: 0 });
eq(resolveSequence(80, [100, 50]), { roll: 150, success: false, effects: 0, severity: 7 });
eq(resolveSequence(160, [100, 50]), { roll: 150, success: false, effects: 0, severity: 0 });
eq(resolveSequence(80, [100, 100, 20]), { roll: 220, success: false, effects: 0, severity: 14 });
eq(resolveSequence(99, [99]).success, true);

const full = { temporary: 10, wounds: 0, durable: 0, other: 0, defeated: true, exchangeUsed: true };
eq(applyEvent(full, { harm: 4, resilience: 2 }).converted, 2);
eq(applyEvent(full, { harm: 4, resilience: 4 }).converted, 0);
eq(applyEvent(full, { harm: 4, resilience: 9 }).converted, 0);
eq(applyEvent(full, { harm: 4, resilience: 0 }).occupied, 10);
eq(applyEvent(full, { harm: 4, resilience: 0 }).exchangeUsed, true);
eq(applyEvent(full, { harm: 4, resilience: 0 }).defeated, true);
eq(applyEvent(full, { harm: 4, damaging: false }).triggered, false);
eq(applyEvent(full, { harm: 0 }).triggered, false);
eq(applyEvent({ ...full, temporary: 9 }, { harm: 1 }).triggered, false);
eq(applyEvent({ ...full, temporary: 2, wounds: 8 }, { harm: 9 }).converted, 2);
eq(applyEvent({ ...full, temporary: 0, wounds: 10 }, { harm: 9 }).converted, 0);
eq(applyEvent({ ...full, temporary: 0, other: 10 }, { harm: 9 }).converted, 0);

let stateCases = 0;
for (let t = 0; t <= 10; t++) for (let w = 0; w <= 10 - t; w++) {
  const state = { ...full, temporary: t, wounds: w, durable: 10 - t - w };
  for (let h = 1; h <= 20; h++) for (let r = 0; r <= 21; r++) {
    const result = applyEvent(state, { harm: h, resilience: r }); stateCases++;
    eq(result.occupied, 10);
    eq(result.temporary + result.wounds + result.durable + result.other, 10);
    eq(result.converted <= t && result.converted <= h && result.converted >= 0, true);
    eq(result.wounds - w, t - result.temporary);
    eq(result.durable, state.durable);
    eq(result.defeated && result.exchangeUsed, true);
    eq(applyEvent(state, { harm: h, resilience: r + 1 }).converted <= result.converted, true);
  }
}

for (const rating of [0, 1, 6, 19, 20, 39, 40, 79, 80, 99, 100, 156, 160, 313, 627]) {
  for (const cap of [1, 2, 4, 10, 20]) {
    const exact = effectDistribution(rating, cap), ref = referenceDistribution(rating, cap);
    exact.forEach((v, i) => near(v, ref[i], 1.01e-10));
  }
}
for (let r = 0; r < 321; r++) for (const h of [1, 2, 4, 5, 10, 20]) {
  const a = metric(r, h), b = metric(r + 1, h);
  eq(b.meanWounds <= a.meanWounds + 1e-10, true);
  eq(b.noWoundPercent >= a.noWoundPercent - 1e-10, true);
}
near(expectedEvents(160, 1), 1000, 1e-7);
near(expectedEvents(160, 4), 300, 1e-7);
near(repeated(160, 4, 3).allTemporaryConvertedPercent, 0.0001, 1e-10);

const routes = [
  { name: "Mara: unranked applicable route", a: 6, d: 1, training: [], axis: 0, aspect: 0, source: "packet section 10; no applicable training granted" },
  { name: "Ilen: unranked applicable route", a: 5, d: 2, training: [], axis: 0, aspect: 0, source: "packet section 11; no applicable training granted" },
  { name: "Maximum foundation, no training", a: 10, d: 10, training: [], axis: 0, aspect: 0 },
  { name: "Hypothetical 5/5 foundation, four training ranks 5", a: 5, d: 5, training: [5, 5, 5, 5], axis: 0, aspect: 0 },
  { name: "Hypothetical maximum foundation and Task only", a: 10, d: 10, training: [10], axis: 0, aspect: 0 },
  { name: "Hypothetical maximum foundation, Task and Field", a: 10, d: 10, training: [10, 10], axis: 0, aspect: 0 },
  { name: "Hypothetical full ordinary six-layer maximum", a: 10, d: 10, training: [10, 10, 10, 10], axis: 0, aspect: 0 },
  { name: "Hypothetical maximum ordinary route and Axis 10", a: 10, d: 10, training: [10, 10, 10, 10], axis: 10, aspect: 0 },
].map(row => {
  const raw = (row.a + row.d) * row.training.reduce((p, r) => p * (1 + r / 10), 1) * (1 + row.axis / 10);
  return { ...row, raw, d1: finalRating(raw), d2: finalRating(raw, 2),
    fourIncoming: metric(finalRating(raw), 4) };
});

const grid = [0, 6, 19, 20, 39, 40, 49, 78, 80, 99, 156, 160, 313, 627]
  .flatMap(r => [1, 2, 4, 5, 8, 10, 20].map(h => metric(r, h)));
const repeatedRows = [6, 20, 40, 80, 160, 313].flatMap(r => [1, 4, 10].map(h => ({
  rating: r, harm: h, expectedEventsToConvertTen: expectedEvents(r, h),
  afterThree: repeated(r, h, 3), afterFive: repeated(r, h, 5), afterTen: repeated(r, h, 10),
})));
const functionRows = [20, 80, 320].flatMap(raw => [1, 0.75, 0.5, 0.25, 0].map(fn => ({
  raw, function: fn, final: finalRating(raw, 1, 1, fn), ...metric(finalRating(raw, 1, 1, fn), 4),
})));
const difficultyRows = [7, 20, 50.625, 80, 160, 320].flatMap(raw => [1, 2, 3].map(d => ({
  raw, difficulty: d, final: finalRating(raw, d), ...metric(finalRating(raw, d), 4),
})));
const spendingRows = [7, 20, 80, 160, 320].map(raw => {
  const r = finalRating(raw), boosted = finalRating(raw, 1, 1.2);
  const base = conversionDistribution(r, 4), boost = conversionDistribution(boosted, 4);
  const rerolled = rerollDistribution(base), both = rerollDistribution(boost);
  near(sum(rerolled), 1); near(sum(both), 1);
  return { raw, rating: r, boostedRating: boosted,
    baseMean: mean(base), boostMean: mean(boost), rerollMean: mean(rerolled), bothMean: mean(both),
    baseNoWoundPercent: base[0] * 100, bothNoWoundPercent: both[0] * 100,
    expectedRerollSpendPerEvent: 1 - base[0], expectedBothSpendPerEvent: 2 - boost[0],
    expectedEventsWithBoth: expectedEvents(boosted, 4, 10, both),
    minimumMeanReroll: minimumMeanReroll(base), minimumMeanBoostAndReroll: minimumMeanReroll(boost) };
});
const scopeRows = [6, 20, 40, 80, 160].map(r => ({ rating: r,
  oneEventFour: metric(r, 4), twoEventsTwo: repeated(r, 2, 2), fourEventsOne: repeated(r, 1, 4) }));
const sensitivities = [0, 6, 20, 40, 80, 160, 313].map(r => severitySensitivity(r, 4));
const partialRows = [1, 2, 5, 10].flatMap(t => [6, 40, 80, 160].map(r => metric(r, 4, t)));
const extremeRows = [313, 627].flatMap(r => [20, 40, 80, 100].map(h => metric(r, h)));
// When R >= 99 + 10(H-1), every ordinary successful die cancels H.
for (const h of [1, 4, 10, 20]) near(metric(99 + 10 * (h - 1), h).noWoundPercent, 99);
const data = {
  status: "TESTED CANDIDATE ONLY; trigger selected, full procedure not adopted",
  method: "Exact percentile aggregation including unbounded 01; 00 complications reported separately; no simulation sampling",
  checks, stateCases, routes, grid, repeatedRows, functionRows, difficultyRows, spendingRows,
  scopeRows, sensitivities, partialRows, extremeRows,
};
if (process.argv.includes("--write-results")) {
  fs.writeFileSync(path.join(__dirname, "lens-full-load-resilience-cancellation-results-v0.1.json"), JSON.stringify(data, null, 2) + "\n");
}
console.log(JSON.stringify({ checks, stateCases, routes: routes.map(({ name, raw, d1, fourIncoming }) => ({
  name, raw, d1, noWoundPercent: fourIncoming.noWoundPercent, meanWounds: fourIncoming.meanWounds,
})), grid: grid.filter(r => [6,20,40,80,160,313].includes(r.rating) && [1,4,10].includes(r.harm))
  .map(({ rating, harm, noWoundPercent, meanWounds }) => ({ rating, harm, noWoundPercent, meanWounds })),
  repeat: repeatedRows.filter(r => r.harm === 4).map(r => ({ rating: r.rating,
    expectedEvents: r.expectedEventsToConvertTen, fiveEventsMean: r.afterFive.meanWounds,
    fiveEventsAllPercent: r.afterFive.allTemporaryConvertedPercent })),
  scope: scopeRows.map(r => ({ rating: r.rating, oneFour: r.oneEventFour.meanWounds,
    twoTwo: r.twoEventsTwo.meanWounds, fourOne: r.fourEventsOne.meanWounds })),
  spendingRows, sensitivities }, null, 2));
