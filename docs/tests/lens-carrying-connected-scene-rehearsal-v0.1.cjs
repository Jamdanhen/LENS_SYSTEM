'use strict';
const assert = require('node:assert/strict');
let checks = 0;
function eq(actual, expected) { assert.equal(actual, expected); checks++; }
function load(q, pounds) { return Math.max(0, Math.floor((pounds - 20 * q) / q)); }
function fn(levels) { return levels < 3 ? 100 : levels < 6 ? 75 : levels < 8 ? 50 : levels < 10 ? 25 : 0; }
// D1, matched Scale and neutral context; exact integer products, one final floor.
function rating(q, ranks, functionPercent, aspectRank = 0) {
  const numerator = BigInt(q) * ranks.reduce((n, r) => n * BigInt(10 + r), 1n)
    * BigInt(10 + aspectRank) * BigInt(functionPercent) * 98n;
  return Number(numerator / (10n ** BigInt(ranks.length + 1) * 100n * 100n));
}
function effects(final, roll) { return roll <= final ? 1 + Math.floor((final - roll) / 10) : 0; }
function output(q, levels) { return levels > 0 ? 30 * q + 20 * levels : null; }

const q = 11, enc = load(q, 286);
eq(enc, 6);
eq(fn(enc), 50);
eq(6 * fn(enc) / 100, 3);
eq(12 * fn(enc) / 100, 6);
const attack = rating(10, [5, 5, 6], 100);
const defense = rating(q, [5, 5], fn(enc));
eq(attack, 35);
eq(defense, 12);
eq(effects(attack, 4), 4);
eq(effects(defense, 10), 1);
const injury = Math.max(0, effects(attack, 4) - effects(defense, 10));
eq(injury, 3);
eq(fn(enc + injury), 25);
eq(6 * fn(enc + injury) / 100, 1.5);
eq(load(q, 286 - 264), 0);
eq(fn(load(q, 22) + injury), 75);
eq(6 * fn(injury) / 100, 4.5);
eq(12 * fn(injury) / 100, 9);
eq(rating(q, [5, 5], 100), 24);
eq(rating(q, [5, 5], 75), 18);
eq(348 + 22, 370);
const lift = rating(q, [7, 5, 6, 0], fn(injury), 1);
eq(lift, 36);
eq(effects(lift, 20), 2);
eq(output(q, effects(lift, 20)), 370);
eq(output(q, effects(lift, 30)), 350);
eq(output(q, effects(lift, 37)), null);
eq(load(q, 370), 13);
eq(fn(load(q, 370) + injury), 0);
eq(fn(injury), 75); // Own encumbrance excluded from the supporting Expression.
eq(load(q, 370 - 348), 0);
eq(fn(load(q, 370 - 348) + injury), 75);
console.log(`${checks} connected-scene assertions passed.`);
console.table([
  { stage: 'Loaded', burdenLb: 286, encumbrance: enc, injury: 0, otherFunction: fn(enc) },
  { stage: 'Hit', burdenLb: 286, encumbrance: enc, injury, otherFunction: fn(enc + injury) },
  { stage: 'Unloaded', burdenLb: 22, encumbrance: 0, injury, otherFunction: fn(injury) },
  { stage: 'Gate held', burdenLb: 370, encumbrance: 13, injury, otherFunction: 0 },
  { stage: 'Released', burdenLb: 22, encumbrance: 0, injury, otherFunction: fn(injury) },
]);
console.log('Fixed-roll rehearsal only. No rules or existing character records changed.');
