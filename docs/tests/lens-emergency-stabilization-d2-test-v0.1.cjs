"use strict";

// User-authorized comparison, 2026-10-12. Test results do not adopt rules.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
let checks = 0;
const eq = (a, b) => { assert.deepEqual(a, b); checks++; };
const near = (a, b) => { assert.ok(Math.abs(a - b) < 1e-11, `${a} != ${b}`); checks++; };

const fixtures = [
  { name: "Modest", attribute: 4, derived: 2, training: [3, 2, 0, 0] },
  { name: "Trained", attribute: 5, derived: 3, training: [5, 5, 5, 5] },
  { name: "Specialist", attribute: 7, derived: 6, training: [8, 8, 6, 3] },
];
function rating(f, difficulty = 2) {
  // Integer-ratio calculation avoids intermediate flooring and floating-point
  // errors at integer boundaries. All values here are safe JS integers.
  const numerator = (f.attribute + f.derived) * f.training.reduce((p, r) => p * (10 + r), 1);
  return { raw: numerator / 10000,
    final: Math.floor(numerator * 98 * 6 ** (difficulty - 1) / (10000 * 100 * 10 ** (difficulty - 1))) };
}
function successProbability(final) {
  // For an unopposed one-Effect threshold, every natural-01 continuation
  // succeeds and every natural-00 continuation fails. Extra Effects and
  // complication fiction do not change this binary calculation.
  let wins = 0;
  for (let roll = 1; roll <= 100; roll++) {
    if (roll === 1 || (roll !== 100 && roll <= final)) wins++;
  }
  return wins / 100;
}
function rescue(p, startingStars) {
  const attempts = 10 - startingStars;
  const successes = Array.from({ length: attempts }, (_, failures) => ({
    attempt: failures + 1, seconds: 15 * (failures + 1),
    finalStars: startingStars + failures, probability: (1 - p) ** failures * p,
  }));
  const death = (1 - p) ** attempts;
  const success = successes.reduce((s, x) => s + x.probability, 0);
  near(success + death, 1);
  near(success, 1 - (1 - p) ** attempts);
  return { startingStars, attemptsAvailable: attempts, success, endpoint: death,
    meanSecondsUntilSuccessOrEndpoint: 15 * success / p, successes };
}
function enumerateSequences(p, n) {
  // Independent finite enumeration of all pre-drawn binary outcome strings.
  let rescued = 0;
  for (let mask = 0; mask < 2 ** n; mask++) {
    let weight = 1;
    let anySuccess = false;
    for (let bit = 0; bit < n; bit++) {
      const success = Boolean(mask & (1 << bit));
      weight *= success ? p : 1 - p;
      anySuccess ||= success;
    }
    if (anySuccess) rescued += weight;
  }
  return rescued;
}
// Timing model for confirmed rules. One tick is a three-second round.
function column(start = 0, stars = 0) {
  return { now: start, stars, active: true, next: start + 5, treatment: null, events: [] };
}
function advance(c, to) {
  assert.ok(to >= c.now);
  if (c.treatment) assert.ok(to <= c.treatment.end, "Resolve the due treatment before advancing");
  while (c.active && !c.treatment && c.next <= to) {
    c.events.push({ round: c.next, type: "natural", stars: ++c.stars });
    c.next += 5;
    if (c.stars === 10) { c.active = false; c.next = null; }
  }
  c.now = to;
}
function start(c, round, helper) {
  advance(c, round);
  assert.ok(c.active && !c.treatment);
  c.treatment = { end: round + 5, helper };
  c.next = null;
}
function handoff(c, round, helper) {
  advance(c, round);
  assert.ok(c.treatment);
  c.treatment.helper = helper;
}
function worsen(c, type) {
  c.events.push({ round: c.now, type, stars: ++c.stars });
  c.treatment = null;
  c.active = c.stars < 10;
  c.next = c.active ? c.now + 5 : null;
}
function finish(c, success) {
  assert.ok(c.treatment && c.now === c.treatment.end);
  if (success) { c.treatment = null; c.active = false; c.next = null; }
  else worsen(c, "natural-after-unsuccessful-treatment");
}
function interrupt(c, round) {
  advance(c, round);
  assert.ok(c.treatment);
  worsen(c, "natural-after-interruption");
}

const results = fixtures.map(f => {
  const r = rating(f);
  const p = successProbability(r.final);
  for (let stars = 0; stars < 10; stars++) {
    const result = rescue(p, stars);
    near(result.success, enumerateSequences(p, 10 - stars));
  }
  return { ...f, ...r, perAttempt: p, outcomes: [0, 5, 8, 9].map(s => rescue(p, s)),
    difficultySensitivity: [1, 2, 3].map(d => ({ difficulty: d, ...rating(f, d),
      perAttempt: successProbability(rating(f, d).final) })) };
});
eq(results.map(r => r.final), [5, 23, 51]);
eq(successProbability(0), 0.01);
eq(successProbability(99), 0.99);
eq(successProbability(200), 0.99);

const late = column(); start(late, 4, "Modest"); advance(late, 9);
eq(late.stars, 0); finish(late, false); eq([late.stars, late.next], [1, 14]);
const transfer = column(); start(transfer, 0, "Modest"); handoff(transfer, 3, "Specialist");
eq(transfer.treatment, { end: 5, helper: "Specialist" });
advance(transfer, 5); finish(transfer, true); advance(transfer, 20); eq(transfer.stars, 0);
const broken = column(); start(broken, 0, "Modest"); interrupt(broken, 3);
eq([broken.stars, broken.next], [1, 8]);
const multipleHandoffs = column(); start(multipleHandoffs, 0, "Modest");
handoff(multipleHandoffs, 2, "Trained"); handoff(multipleHandoffs, 4, "Specialist");
eq(multipleHandoffs.treatment.end, 5);
advance(multipleHandoffs, 5); finish(multipleHandoffs, false);
eq([multipleHandoffs.stars, multipleHandoffs.next], [1, 10]);
const lastChance = column(0, 9); start(lastChance, 0, "Trained");
advance(lastChance, 5); finish(lastChance, false); eq(lastChance.active, false);
const retries = column();
for (let i = 0; i < 10; i++) { start(retries, i * 5, "Modest"); advance(retries, (i + 1) * 5); finish(retries, false); }
eq([retries.stars, retries.now, retries.active], [10, 50, false]);
const physical = column(); const mental = column(2);
start(physical, 0, "Specialist"); advance(physical, 5); finish(physical, true);
advance(physical, 12); advance(mental, 12);
eq([physical.stars, mental.stars], [0, 2]);

// Two dedicated helpers, each addressing one independent countdown. The sum
// of failures before both successes must stay below the remaining star budget.
function bothRescued(p1, p2, budget) {
  let total = 0;
  for (let f1 = 0; f1 < budget; f1++) {
    for (let f2 = 0; f1 + f2 < budget; f2++) total += p1 * (1 - p1) ** f1 * p2 * (1 - p2) ** f2;
  }
  return total;
}
function dualStateReference(p1, p2, budget, active1 = true, active2 = true, memo = new Map()) {
  if (budget <= 0) return 0;
  if (!active1 && !active2) return 1;
  const key = `${budget}:${active1}:${active2}`;
  if (memo.has(key)) return memo.get(key);
  const outcomes = (active, p) => active ? [[false, 0, p], [true, 1, 1 - p]] : [[false, 0, 1]];
  let total = 0;
  for (const [a1, f1, w1] of outcomes(active1, p1)) {
    for (const [a2, f2, w2] of outcomes(active2, p2)) {
      total += w1 * w2 * dualStateReference(p1, p2, budget - f1 - f2, a1, a2, memo);
    }
  }
  memo.set(key, total);
  return total;
}
const dual = results.map(r => {
  const p = r.perAttempt;
  const success = bothRescued(p, p, 10);
  near(success, 1 - (1 - p) ** 10 * (1 + 10 * p));
  return { helperOnEachColumn: r.name, bothStabilizedBeforeEndpoint: success };
});
for (const first of results) for (const second of results) for (let budget = 1; budget <= 10; budget++) {
  near(bothRescued(first.perAttempt, second.perAttempt, budget),
    dualStateReference(first.perAttempt, second.perAttempt, budget));
}
const output = {
  status: "User-authorized test, not rule adoption", date: "2026-10-12", checks,
  assumptions: ["Synthetic applicable rank fixtures, not character averages",
    "D2, full helper Function, neutral context, matching ordinary Access and Scale",
    "One successful matching Effect stops one countdown",
    "One affected countdown unless explicitly labeled dual; zero other new harm",
    "Immediate consecutive complete attempts, independent rolls, no paid boosts/rerolls",
    "Natural 01 and 00 included in binary results; complication consequences are not assigned",
    "00 failures may have fiction-dependent complications outside this isolated comparison",
    "No ordinary recovery, extra Effects, or healing of existing marks credited"],
  results, dual,
  timingChecks: { lateFailedTreatment: late.events, handoff: transfer,
    interruption: broken.events, tenFailedAttemptsEndAtRound: retries.now,
    untreatedOtherColumn: mental.events }
};
if (process.argv.includes("--write-results")) {
  fs.writeFileSync(path.join(__dirname, "lens-emergency-stabilization-d2-results-v0.1.json"), JSON.stringify(output, null, 2) + "\n");
}
console.log(JSON.stringify({ checks, results: results.map(({ name, raw, final, perAttempt, outcomes, difficultySensitivity }) =>
  ({ name, raw, final, perAttempt, outcomes: outcomes.map(({ successes, ...rest }) => rest), difficultySensitivity })), dual }, null, 2));
