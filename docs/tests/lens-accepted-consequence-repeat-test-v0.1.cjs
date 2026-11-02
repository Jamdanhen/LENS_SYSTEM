"use strict";

const assert = require("node:assert/strict");
let checks = 0;
function equal(actual, expected) {
  assert.deepEqual(actual, expected);
  checks += 1;
}
function functionPercent(load) {
  return load <= 2 ? 100 : load <= 5 ? 75 : load <= 7 ? 50 : load <= 9 ? 25 : 0;
}

// Fixed successful harm isolates exchange accounting; these are not rounds.
function trace(limit, relief = 6) {
  let ordinary = 8;
  let xs = 0;
  const rows = [];
  for (let hit = 1; hit <= 40; hit += 1) {
    ordinary += 4;
    const before = ordinary + xs;
    let exchanged = false;
    if (before >= 10 && xs < limit && ordinary >= relief) {
      ordinary -= relief;
      xs += 1;
      exchanged = true;
    }
    const total = ordinary + xs;
    rows.push({ hit, before, exchanged, ordinary, xs, total, function: functionPercent(total) });
    if (total >= 10) return rows;
  }
  throw new Error("Fixture failed to terminate");
}

const none = trace(0);
const once = trace(1);
const repeated = trace(5);
equal(none.length, 1);
equal(once.length, 2);
equal(repeated.length, 7);
equal(repeated.map(row => row.total), [7, 6, 5, 9, 8, 7, 11]);
equal(repeated.map(row => row.xs), [1, 2, 3, 3, 4, 5, 5]);
equal(repeated.map(row => row.function), [50, 50, 75, 25, 25, 50, 0]);
for (const rows of [none, once, repeated, trace(3)]) {
  for (const row of rows) {
    equal(row.total, row.ordinary + row.xs);
    equal(row.total, 8 + 4 * row.hit - 5 * row.xs);
  }
}
equal(trace(3).length, 5);
equal([1, 2, 3, 5, 10].map(functionPercent), [100, 100, 75, 75, 0]);

// Integer factors avoid floating-point flooring artifacts at exact boundaries.
function finalRating(functionPct, dissonancePct) {
  return Math.floor(80 * functionPct * (100 - dissonancePct) * 98 / 1000000);
}
equal([finalRating(50, 50), finalRating(50, 70), finalRating(75, 90)], [19, 11, 5]);
equal([finalRating(50, 50), finalRating(50, 50), finalRating(75, 50)], [19, 19, 29]);
const sensitivity = [4, 6, 8].map(relief => ({
  relief,
  oneExchange: trace(1, relief).length,
  threeXs: trace(3, relief).length,
  fiveXs: trace(5, relief).length,
}));
equal(sensitivity, [
  { relief: 4, oneExchange: 2, threeXs: 2, fiveXs: 2 },
  { relief: 6, oneExchange: 2, threeXs: 5, fiveXs: 7 },
  { relief: 8, oneExchange: 3, threeXs: 6, fiveXs: 10 },
]);
console.log(JSON.stringify({ checks, none, once, repeated, sensitivity }, null, 2));
