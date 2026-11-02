"use strict";
// Authorized pacing check, 2026-10-14. Test assumptions are not adoption.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
let checks = 0;
function eq(a, b) { assert.deepEqual(a, b); checks++; }
function near(a, b) { assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`); checks++; }
const fixtures = [
  { name: "Bare 4+2", a: 4, d: 2, ranks: [0, 0, 0, 0] },
  { name: "Bare 5+3", a: 5, d: 3, ranks: [0, 0, 0, 0] },
  { name: "Bare 7+6", a: 7, d: 6, ranks: [0, 0, 0, 0] },
  { name: "Bare 10+10", a: 10, d: 10, ranks: [0, 0, 0, 0] },
  { name: "Applicable modest training", a: 4, d: 2, ranks: [3, 2, 0, 0] },
  { name: "Applicable trained expression", a: 5, d: 3, ranks: [5, 5, 5, 5] },
  { name: "Applicable specialist expression", a: 7, d: 6, ranks: [8, 8, 6, 3] },
  { name: "Six-layer maximum control", a: 10, d: 10, ranks: [10, 10, 10, 10] },
];
const environments = [
  { label: "Adverse 50%", percent: 50 },
  { label: "Adverse 20%", percent: 80 },
  { label: "Neutral", percent: 100 },
  { label: "Helpful 20%", percent: 120 },
  { label: "Helpful 50%", percent: 150 },
];
function rating(f, difficulty, contextPercent = 100, functionPercent = 100) {
  const n = (f.a + f.d) * f.ranks.reduce((v, r) => v * (10 + r), 1);
  const top = n * 98 * 6 ** (difficulty - 1) * contextPercent * functionPercent;
  const bottom = 10000 * 100 * 10 ** (difficulty - 1) * 100 * 100;
  assert.ok(Number.isSafeInteger(top) && Number.isSafeInteger(bottom));
  return { capability: n / 10000, final: Math.floor(top / bottom) };
}
// 01 guarantees success on permitted attempts; 00 fails. Continuations alter
// Effect count, which does not change this all-or-nothing recovery outcome.
function enumerate(final) {
  let count = 0;
  for (let die = 1; die <= 100; die++) {
    if (die === 1 || (die < 100 && die <= final)) count++;
  }
  return count / 100;
}
function recoveredBy(p, n) { return 1 - (1 - p) ** n; }
function quantile(p, target) { return Math.ceil(Math.log1p(-target) / Math.log1p(-p)); }
function metrics(p) {
  return {
    p, expectedDays: 1 / p, medianDays: quantile(p, 0.5), p90Days: quantile(p, 0.9),
    byDays: Object.fromEntries([1, 3, 7, 14, 30].map(n => [n, recoveredBy(p, n)])),
  };
}
for (let final = 0; final <= 500; final++) {
  eq(enumerate(final), Math.min(99, Math.max(1, final)) / 100);
}
for (let percent = 1; percent <= 99; percent++) {
  const p = percent / 100;
  let waiting = 1, completed = 0, sumWaiting = 0;
  for (let day = 1; day <= 10000; day++) {
    sumWaiting += waiting;
    completed += waiting * p;
    waiting *= 1 - p;
    if ([1, 3, 7, 14, 30].includes(day)) near(completed, recoveredBy(p, day));
  }
  near(sumWaiting, 1 / p);
  for (const target of [0.5, 0.9]) {
    const n = quantile(p, target);
    eq(recoveredBy(p, n) + 1e-12 >= target, true);
    eq(recoveredBy(p, n - 1) < target, true);
  }
}
const rows = [];
for (const f of fixtures) for (const difficulty of [1, 2]) for (const env of environments) {
  const r = rating(f, difficulty, env.percent);
  rows.push({ fixture: f.name, difficulty, environment: env.label, ...r, ...metrics(enumerate(r.final)) });
}
eq(rows.length, 80);
eq(rating(fixtures[1], 1).final, 7);
eq(rating(fixtures[5], 1).final, 39);
eq(rating(fixtures[6], 1).final, 85);
// Without the proposed Function exemption a zero-rating permitted attempt
// retains only the natural-01 success floor; permission itself is not supplied.
const withoutExemption = fixtures.map(f => {
  const r = rating(f, 1, 100, 0);
  eq(r.final, 0);
  return { fixture: f.name, ...metrics(enumerate(r.final)) };
});
function recover(state, column, success, completed, permitted = true) {
  const next = structuredClone(state);
  if (!completed || !permitted || !next.stable[column] || next.stars[0] + next.stars[1] >= 10) return next;
  if (success) { next.x[column] += next.stars[column]; next.stars[column] = 0; }
  return next;
}
let stateCases = 0;
for (let a = 1; a <= 9; a++) for (let other = 0; other < 10 - a; other++) {
  const initial = { x: [10 - a, 10 - other], stars: [a, other], stable: [true, true] };
  for (const column of [0, 1]) {
    const next = recover(initial, column, true, true);
    eq(next.x[column], 10);
    eq(next.stars[column], 0);
    eq(next.stars[1 - column], initial.stars[1 - column]);
    eq(next.x[1 - column], initial.x[1 - column]);
    eq(next.stable, initial.stable);
    eq(recover(initial, column, false, true), initial);
    eq(recover(initial, column, true, false), initial);
    eq(recover(initial, column, true, true, false), initial);
    const unstable = { ...initial, stable: [false, false] };
    eq(recover(unstable, column, true, true), unstable);
    stateCases++;
  }
}
const terminal = { x: [6, 4], stars: [4, 6], stable: [true, true] };
eq(recover(terminal, 0, true, true), terminal);
const results = {
  status: "Authorized test; candidate natural recovery package is not adopted",
  assumptions: [
    "Already stabilized, below ten combined asterisks, one addressed column per roll",
    "One independent permitted attempt after each completed 24-hour recovery period",
    "Fixed applicable capability and environment across attempts; no intervening damage",
    "Full-track Function exempted for the candidate natural recovery roll",
    "Training fixtures are conditional on actual passive recovery applicability, not healer labels",
    "Environment multipliers are sensitivity fixtures, not adopted bed/mud/rain ratings",
    "Success converts all addressed asterisks to Xs, frees no boxes, and heals no additional wounds",
    "No paid boosts/rerolls, new care, interruptions, changing conditions, or separate complication consequences modeled",
    "Results measure time carrying asterisks after stabilization, not survival or return to participation",
  ],
  formulas: { perAttempt: "min(99,max(1,FinalRating))/100 for a permitted attempt", cumulative: "1-(1-p)^days", mean: "1/p days", quantile: "ceil(log(1-target)/log(1-p))" },
  rows, withoutExemption, stateCases, checks,
};
const resultPath = path.join(__dirname, "lens-natural-asterisk-recovery-pacing-results-v0.1.json");
fs.writeFileSync(resultPath, JSON.stringify(results, null, 2) + "\n");
console.log(JSON.stringify({ checks, matrixCases: rows.length, stateCases, neutralD1: rows.filter(r => r.difficulty === 1 && r.environment === "Neutral"), bare8Environment: rows.filter(r => r.fixture === "Bare 5+3" && r.difficulty === 1), withoutExemption: withoutExemption[0] }, null, 2));
