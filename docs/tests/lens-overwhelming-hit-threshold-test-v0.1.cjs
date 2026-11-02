"use strict";
const assert = require("node:assert/strict");
let checks = 0;
const eq = (a, b) => { assert.deepEqual(a, b); checks++; };
const fn = n => n <= 2 ? 100 : n <= 5 ? 75 : n <= 7 ? 50 : n <= 9 ? 25 : 0;
const targets = { 1: 9, 2: 7, 3: 5 };

// Only finalized, relevant Load from one resolved hit enters this fixture.
function hit(state, might, incoming, tier = 0, supported = true) {
  assert(state.ordinary >= 0 && state.xs >= 0 && state.ordinary + state.xs < 10);
  assert(might >= 1 && might <= 10 && incoming >= 0);
  const before = state.ordinary + state.xs;
  const rawTotal = before + incoming;
  const threshold = 10 - before + might;
  const overwhelming = incoming >= threshold;
  const capped = Math.min(10, rawTotal);
  let ordinary = capped - state.xs;
  let xs = state.xs;
  let used = state.used;
  let accepted = false;
  let reason = overwhelming ? "overwhelming" : rawTotal >= 10 ? "function-lost" : "operational";
  if (!overwhelming && rawTotal >= 10 && tier && !used && supported) {
    const nextXs = xs + tier;
    if (nextXs <= targets[tier]) {
      ordinary = targets[tier] - nextXs;
      xs = nextXs;
      used = true;
      accepted = true;
      reason = "accepted-consequence";
    }
  }
  return {
    ordinary, xs, used, accepted, reason, threshold, rawTotal,
    discarded: rawTotal - capped,
    total: ordinary + xs,
    function: fn(ordinary + xs),
  };
}

const start = { ordinary: 8, xs: 0, used: false };
const boundary = [1, 2, 7, 8, 9].map(incoming => ({ incoming, ...hit(start, 6, incoming, 2) }));
eq(boundary.map(r => r.reason), ["operational", "accepted-consequence", "accepted-consequence", "overwhelming", "overwhelming"]);
eq(boundary.map(r => r.total), [9, 7, 7, 10, 10]);
eq(boundary.map(r => r.discarded), [0, 0, 5, 6, 7]);
eq([1, 2, 3].map(tier => hit(start, 6, 7, tier).function), [25, 50, 75]);
eq([1, 2, 3].map(tier => hit(start, 6, 8, tier).accepted), [false, false, false]);
eq(hit(start, 6, 7, 2, false).reason, "function-lost");
eq(hit({ ...start, used: true }, 6, 7, 2).accepted, false);

const oldXs = { ordinary: 5, xs: 3, used: false };
eq(hit(oldXs, 6, 7, 3).accepted, false);
eq(hit(oldXs, 6, 7, 2).total, 7);
eq(hit(oldXs, 6, 7, 2).xs, 5);
eq(hit(oldXs, 6, 8, 1).threshold, 8);
eq(hit(oldXs, 6, 8, 1).xs, 3);

const firstSplit = hit(start, 6, 4, 3);
const secondSplit = hit(firstSplit, 6, 4, 3);
eq([firstSplit.total, secondSplit.total, secondSplit.function], [5, 9, 25]);
eq(secondSplit.xs, 3);
eq(hit(start, 6, 8, 3).reason, "overwhelming");
const firstHalf = hit(start, 6, 4, 2);
eq(hit(firstHalf, 6, 4, 2).reason, "function-lost");
eq(hit({ ordinary: 0, xs: firstHalf.xs, used: true }, 6, 8, 2).accepted, false);
eq(hit(start, 6, 8 - 1, 2).accepted, true);

// Exhaustive integer sweep of operational starting states, including old Xs.
let cases = 0;
for (let before = 0; before < 10; before++) {
  for (let xs = 0; xs <= before; xs++) {
    for (let might = 1; might <= 10; might++) {
      for (let incoming = 0; incoming <= 30; incoming++) {
        for (const tier of [0, 1, 2, 3]) {
          const state = { ordinary: before - xs, xs, used: false };
          const r = hit(state, might, incoming, tier);
          cases++;
          eq(r.reason === "overwhelming", before + incoming >= 10 + might);
          eq(r.total, r.ordinary + r.xs);
          eq(r.total <= 10, true);
          eq(r.xs >= xs, true);
          eq(r.discarded, Math.max(0, before + incoming - 10));
          const shouldAccept = before + incoming >= 10 && before + incoming < 10 + might && tier > 0 && xs + tier <= targets[tier];
          eq(r.accepted, shouldAccept);
          if (r.accepted) {
            eq(r.total, targets[tier]);
            eq(r.function, tier * 25);
          }
        }
      }
    }
  }
}
const mightTable = [1, 3, 6, 10].map(might => ({ might, fresh: 10 + might, twoBoxesLeft: 2 + might }));
console.log(JSON.stringify({ checks, cases, boundary, mightTable, split: [firstSplit, secondSplit] }, null, 2));
