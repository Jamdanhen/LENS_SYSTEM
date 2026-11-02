"use strict";
// User-authorized D5 test, 2026-10-14. Candidates and fixtures are not adoption.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
let checks = 0;
function eq(actual, expected) { assert.deepEqual(actual, expected); checks++; }
function near(actual, expected) { assert.ok(Math.abs(actual - expected) < 1e-12); checks++; }
const fixtures = [
  { name: "Modest fixture", a: 4, d: 2, training: [3, 2, 0, 0] },
  { name: "Trained fixture", a: 5, d: 3, training: [5, 5, 5, 5] },
  { name: "Specialist fixture", a: 7, d: 6, training: [8, 8, 6, 3] },
  { name: "Ordinary six-layer maximum", a: 10, d: 10, training: [10, 10, 10, 10] },
];
function rating(f, difficulty, foundationOnly = false, functionPercent = 100) {
  const ranks = foundationOnly ? [0, 0, 0, 0] : f.training;
  const numerator = (f.a + f.d) * ranks.reduce((p, r) => p * (10 + r), 1);
  const top = numerator * 98 * 6 ** (difficulty - 1) * functionPercent;
  const bottom = 10000 * 100 * 10 ** (difficulty - 1) * 100;
  assert.ok(Number.isSafeInteger(top) && Number.isSafeInteger(bottom));
  return { capability: numerator / 10000, final: Math.floor(top / bottom) };
}
function succeeds(final, roll) {
  return roll === 1 || (roll !== 100 && roll <= final);
}
function enumerate(final) {
  let successes = 0;
  for (let roll = 1; roll <= 100; roll++) successes += Number(succeeds(final, roll));
  return successes / 100;
}
// Independent closed-form comparison, including the 01 floor and 00 ceiling.
for (let final = 0; final <= 400; final++) {
  near(enumerate(final), Math.max(1, Math.min(99, final)) / 100);
}
const rows = fixtures.map(f => {
  assert.ok(f.d <= f.a && f.training.every(rank => rank >= 0 && rank <= 10));
  const full = rating(f, 5);
  const foundation = rating(f, 5, true);
  const zeroFunction = rating(f, 5, false, 0);
  const sensitivity = [4, 5, 6].map(d => ({ difficulty: d, final: rating(f, d).final,
    probability: enumerate(rating(f, d).final) }));
  return { ...f, capability: full.capability, finalD5: full.final,
    probabilityD5: enumerate(full.final), foundationOnlyFinal: foundation.final,
    foundationOnlyProbability: enumerate(foundation.final),
    permittedZeroRatingProbability: enumerate(zeroFunction.final), sensitivity };
});
eq(rows.map(r => r.finalD5), [1, 5, 11, 40]);
eq(rows.map(r => r.foundationOnlyFinal), [0, 1, 1, 2]);
eq(rows.map(r => r.permittedZeroRatingProbability), [0.01, 0.01, 0.01, 0.01]);
// Physical and Mental use the same computation with their own eligible ranks.
const dual = rows.map(r => {
  let both = 0;
  for (let physical = 1; physical <= 100; physical++) {
    for (let mental = 1; mental <= 100; mental++) {
      both += Number(succeeds(r.finalD5, physical) && succeeds(r.finalD5, mental));
    }
  }
  near(both / 10000, r.probabilityD5 ** 2);
  return { fixture: r.name, bothStabilized: both / 10000 };
});
const mixedDual = [];
for (const physical of rows) for (const mental of rows) {
  let both = 0;
  for (let p = 1; p <= 100; p++) for (let m = 1; m <= 100; m++) {
    both += Number(succeeds(physical.finalD5, p) && succeeds(mental.finalD5, m));
  }
  near(both / 10000, physical.probabilityD5 * mental.probabilityD5);
  mixedDual.push({ physical: physical.name, mental: mental.name, bothStabilized: both / 10000 });
}
function initial(stars = [5, 4], active = [true, false], held = [false, false]) {
  return { stars: [...stars], active: [...active], held: [...held], checks: 0,
    removed: stars[0] + stars[1] >= 10 };
}
function total(s) { return s.stars[0] + s.stars[1]; }
// Proposed interrupt of a terminal NATURAL event; never an extra countdown.
function natural(s, locus, success, releaseHeld = false) {
  if (s.removed || !s.active[locus] || (s.held[locus] && !releaseHeld)) return;
  if (total(s) === 9) {
    s.checks++;
    if (success) { s.active[locus] = false; return; }
  }
  s.stars[locus]++;
  s.removed = total(s) >= 10;
}
function damage(s, locus, n) {
  if (s.removed || n <= 0) return;
  s.stars[locus] += Math.min(n, 10 - total(s));
  s.active[locus] = true;
  s.removed = total(s) >= 10;
}
const success = initial(); natural(success, 0, true);
eq(success, { stars: [5, 4], active: [false, false], held: [false, false], checks: 1, removed: false });
natural(success, 0, true); eq(success.checks, 1); // No repeat without a new progression.
const failure = initial(); natural(failure, 0, false);
eq([failure.stars, failure.checks, failure.removed], [[6, 4], 1, true]);
natural(failure, 0, true); eq(failure.checks, 1); // No post-endpoint rerun.
const below = initial([4, 4]); natural(below, 0, true);
eq([below.stars, below.checks, below.active], [[5, 4], 0, [true, false]]);
const incoming = initial(); damage(incoming, 1, 1);
eq([incoming.stars, incoming.checks, incoming.removed], [[5, 5], 0, true]);
const crossing = initial([3, 4]); damage(crossing, 0, 5);
eq([crossing.stars, crossing.checks, crossing.removed], [[6, 4], 0, true]);
const cancelled = initial(); damage(cancelled, 0, 0);
eq([cancelled.stars, cancelled.checks, cancelled.active], [[5, 4], 0, [true, false]]);
const maintained = initial([5, 4], [true, false], [true, false]);
natural(maintained, 0, false); eq([maintained.stars, maintained.checks], [[5, 4], 0]);
// Failed external care or actual interruption releases the same natural event.
for (const cause of ["failed external stabilization", "actual interruption"]) {
  const s = initial([5, 4], [true, false], [true, false]);
  natural(s, 0, true, true);
  eq([s.stars, s.active, s.checks, s.removed], [[5, 4], [false, false], 1, false]);
}
for (const order of [[0, 1], [1, 0]]) {
  for (const p of [true, false]) for (const m of [true, false]) {
    const s = initial([5, 4], [true, true]);
    for (const locus of order) natural(s, locus, [p, m][locus]);
    eq(!s.removed, p && m); // Also holds for offset events when no rescue intervenes.
  }
}
const result = { status: "Authorized test, not adoption", date: "2026-10-14", checks,
  assumptions: ["Unopposed matching one-Effect threshold; ordinary natural 01/00 rules",
    "Proposed full-track Function exception for this involuntary check only",
    "Physical Might + Resilience; Mental Psyche + Resolve are proposed mappings",
    "Training applies only when it genuinely supports personal stabilization",
    "Neutral context, matched Scale; no additional factors or resource spending",
    "Only a pending terminal natural event triggers the candidate; direct damage does not",
    "Success halts one progression without clearing marks, returning Function, or granting actions",
    "Dual figures assume both progressions require their own check before other rescue"],
  rows, dual, mixedDual,
  conclusions: { fullTrackWithoutException: "No ordinary usable Function; a specially permitted zero-Rating check would be 1% for every fixture",
    pureFoundation: "1-2% at D5 for these fixtures; the ordinary maximum foundation is 20",
    matchedTraining: "1%, 5%, 11%, 40%; final value is ordinary six-layer maximum, not a universal cap" } };
if (process.argv.includes("--write-results")) {
  fs.writeFileSync(path.join(__dirname, "lens-natural-stabilization-d5-results-v0.1.json"), JSON.stringify(result, null, 2) + "\n");
}
console.log(JSON.stringify(result, null, 2));
