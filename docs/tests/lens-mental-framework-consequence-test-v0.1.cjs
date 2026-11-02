"use strict";
const assert = require("node:assert/strict");
let checks = 0;
const eq = (a, b) => { assert.deepEqual(a, b); checks++; };
const functionPct = n => n <= 2 ? 100 : n <= 5 ? 75 : n <= 7 ? 50 : n <= 9 ? 25 : 0;
const upperBoxEdge = { 25: 9, 50: 7, 75: 5, 100: 2 };
const guide = { Physical: "Might", Mental: "Psyche", Framework: "Leverage" };
const governed = { Physical: ["Might", "Mobility"], Mental: ["Psyche", "Influence"], Framework: ["Leverage"] };

// One resolved application supplies finalized relevant Load; no fictional outcome is generated here.
function resolve(locus, ratings, state, incoming, tier = 0, supported = true) {
  const before = state.ordinary + state.xs;
  assert(before >= 0 && before < 10);
  const attribute = ratings[guide[locus]];
  assert(attribute >= 1 && attribute <= 10);
  const threshold = 10 - before + attribute;
  const raw = before + incoming;
  const overwhelming = incoming >= threshold;
  const capped = Math.min(10, raw);
  let ordinary = capped - state.xs;
  let xs = state.xs;
  let used = state.used;
  let accepted = false;
  const previousFunction = functionPct(capped);
  const desired = previousFunction + 25 * tier;
  if (!overwhelming && tier > 0 && !used && supported && desired <= 100) {
    const target = upperBoxEdge[desired];
    const newXs = xs + tier;
    if (newXs <= target && target - newXs < ordinary) {
      ordinary = target - newXs;
      xs = newXs;
      used = true;
      accepted = true;
    }
  }
  const total = ordinary + xs;
  return { ordinary, xs, used, total, function: functionPct(total), threshold, raw,
    discarded: raw - capped, overwhelming, accepted };
}

const start = { ordinary: 8, xs: 0, used: false };
const ratings = { Might: 6, Psyche: 4, Leverage: 3, Toughness: 10, Resolve: 10 };
const mental = resolve("Mental", ratings, start, 5, 2);
const framework = resolve("Framework", ratings, start, 4, 2);
eq([mental.threshold, mental.raw, mental.discarded, mental.total, mental.xs, mental.function], [6, 13, 3, 7, 2, 50]);
eq([framework.threshold, framework.raw, framework.discarded, framework.total, framework.xs, framework.function], [5, 12, 2, 7, 2, 50]);
for (const [locus, incoming] of [["Mental", 6], ["Framework", 5]]) {
  const result = resolve(locus, ratings, start, incoming, 3);
  eq(result.overwhelming, true);
  eq(result.accepted, false);
  eq(result.xs, 0);
  eq(result.total, 10);
}
for (const [locus, incoming] of [["Mental", 5], ["Framework", 4]]) {
  eq(resolve(locus, ratings, start, incoming, 0).function, 0);
  eq(resolve(locus, ratings, start, incoming, 2, false).accepted, false);
  const first = resolve(locus, ratings, start, incoming, 2);
  const second = resolve(locus, ratings, first, 3, 2);
  eq(second.accepted, false);
  eq(second.function, 0);
  eq(second.xs, 2);
  eq(resolve(locus, ratings, start, 0, 1).function, 50);
  eq(resolve(locus, ratings, start, 0, 3).accepted, false);
  eq(resolve(locus, ratings, { ordinary: 5, xs: 3, used: false }, incoming, 3).accepted, false);
}
eq(resolve("Framework", ratings, { ...start, used: mental.used }, 4, 2).accepted, false);
eq(resolve("Mental", ratings, { ...start, used: framework.used }, 5, 2).accepted, false);
eq(resolve("Mental", { ...ratings, Resolve: 1, Might: 1 }, start, 5, 2).threshold, 6);
eq(resolve("Framework", { ...ratings, Might: 10, Psyche: 10 }, start, 4, 2).threshold, 5);

const final = (functionValue, dissonance) => Math.floor(80 * functionValue * (100 - dissonance) * 98 / 1000000);
eq(final(50, 50), 19);
eq(final(50, 0), 39);
eq(final(100, 0), 78);
for (const locus of ["Mental", "Framework"]) {
  const applied = Object.fromEntries(["Might", "Mobility", "Psyche", "Influence", "Leverage"].map(a => [a, governed[locus].includes(a) ? 50 : 100]));
  eq(applied, locus === "Mental"
    ? { Might: 100, Mobility: 100, Psyche: 50, Influence: 50, Leverage: 100 }
    : { Might: 100, Mobility: 100, Psyche: 100, Influence: 100, Leverage: 50 });
}

// Attribute substitution must preserve the physical procedure's numerical result.
let mirroredCases = 0;
for (let total = 0; total < 10; total++) {
  for (let xs = 0; xs <= total; xs++) {
    for (let rank = 1; rank <= 10; rank++) {
      for (let incoming = 0; incoming <= 20; incoming++) {
        for (const tier of [0, 1, 2, 3]) {
          const state = { ordinary: total - xs, xs, used: false };
          const equalRanks = { Might: rank, Psyche: rank, Leverage: rank };
          const physical = resolve("Physical", equalRanks, state, incoming, tier);
          const m = resolve("Mental", equalRanks, state, incoming, tier);
          const f = resolve("Framework", equalRanks, state, incoming, tier);
          mirroredCases++;
          eq(m, physical);
          eq(f, physical);
          eq(m.overwhelming, total + incoming >= 10 + rank);
          eq(m.total, m.ordinary + m.xs);
          eq(m.xs >= xs, true);
          if (m.accepted) eq(m.function, functionPct(Math.min(10, total + incoming)) + tier * 25);
        }
      }
    }
  }
}
console.log(JSON.stringify({ checks, mirroredCases, mental, framework,
  mentalOverwhelming: resolve("Mental", ratings, start, 6, 2),
  frameworkOverwhelming: resolve("Framework", ratings, start, 5, 2) }, null, 2));
