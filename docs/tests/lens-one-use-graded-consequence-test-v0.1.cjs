"use strict";
const assert = require("node:assert/strict");
let checks = 0;
function eq(actual, expected) { assert.deepEqual(actual, expected); checks++; }
const fn = n => n <= 2 ? 100 : n <= 5 ? 75 : n <= 7 ? 50 : n <= 9 ? 25 : 0;
const tiers = [{ xs: 1, target: 9, function: 25 }, { xs: 2, target: 7, function: 50 }, { xs: 3, target: 5, function: 75 }];
function exchange(ordinary, oldXs, tier, used = false) {
  if (used) return null;
  const xs = oldXs + tier.xs;
  const remaining = tier.target - xs;
  if (remaining < 0 || remaining >= ordinary) return null;
  return { ordinary: remaining, xs, removed: ordinary - remaining, total: tier.target, function: fn(tier.target), used: true };
}
const rows = [];
for (const incomingTotal of [10, 12, 14]) {
  for (const tier of tiers) {
    const result = exchange(incomingTotal, 0, tier);
    eq(result.total, result.ordinary + result.xs);
    eq(result.function, tier.function);
    eq(incomingTotal - result.removed + result.xs, result.total);
    eq(exchange(result.ordinary + 10, result.xs, tier, result.used), null);
    rows.push({ incomingTotal, ...result });
  }
}
eq(rows.filter(r => r.incomingTotal === 10).map(r => r.removed), [2, 5, 8]);
eq(rows.filter(r => r.incomingTotal === 12).map(r => r.removed), [4, 7, 10]);
eq(rows.filter(r => r.incomingTotal === 14).map(r => r.removed), [6, 9, 12]);
eq(tiers.map(tier => Math.ceil((10 - tier.target) / 2)), [1, 2, 3]);
eq(tiers.map(tier => fn(tier.xs)), [100, 100, 75]);
eq(exchange(7, 3, tiers[2]), null);
eq(exchange(8, 2, tiers[2]).total, 5);
eq(exchange(7, 3, tiers[1]).total, 7);
const final = (functionPct, dissonancePct) => Math.floor(80 * functionPct * (100 - dissonancePct) * 98 / 1000000);
eq([final(25, 0), final(50, 0), final(75, 0)], [19, 39, 58]);
eq([final(25, 30), final(50, 50)], [13, 19]);
console.log(JSON.stringify({ checks, rows }, null, 2));
