'use strict';

// Authorized diagnostic fixtures; no governing rules or existing files changed.
// node this-file.cjs [--save] ; --save creates a NEW sibling results.json (wx).
const assert = require('node:assert/strict');
let checks = 0;
function eq(a, b) { assert.deepEqual(a, b); checks++; }
function near(a, b, tolerance = 1e-10) {
  assert(Math.abs(a - b) <= tolerance, `${a} != ${b}`); checks++;
}
function ok(value) { assert(value); checks++; }
const unit = scale => 10n ** BigInt(scale - 1);
const max0 = value => value > 0n ? value : 0n;
function rating(raw, equipmentPercent = 100, difficulty = 3, functionPercent = 100) {
  const n = BigInt(raw) * BigInt(equipmentPercent) * BigInt(functionPercent)
    * 98n * 3n ** BigInt(difficulty - 1);
  const d = 1000000n * 5n ** BigInt(difficulty - 1);
  return Number(n / d);
}
function resolve(final, dice) {
  assert(dice.length && dice.every(d => Number.isInteger(d) && d >= 1 && d <= 100));
  let completed = dice[0];
  const success = dice[0] === 1 || (dice[0] !== 100 && dice[0] <= final);
  if (dice[0] === 1 || dice[0] === 100) {
    const continuingDie = dice[0];
    let i = 1;
    do {
      assert(i < dice.length, 'A special-result sequence must be complete');
      const d = dice[i++];
      completed += continuingDie === 1 ? -(100 - d) : d;
      if (d !== continuingDie) { assert.equal(i, dice.length); break; }
    } while (true);
  } else assert.equal(dice.length, 1);
  return {success, completed, effects: success ? 1 + Math.floor(Math.max(0, final - completed) / 10) : 0,
    complication: dice[0] === 100 ? Math.floor(Math.max(0, completed - final) / 10) : 0};
}
function impact(attack, attackScale = 1, defense = 0, defenseScale = 1,
  armor = 0, armorScale = 1, targetScale = 1, matchingCovered = true) {
  const a = BigInt(attack) * unit(attackScale);
  const d = BigInt(defense) * unit(defenseScale);
  const m = matchingCovered ? BigInt(armor) * unit(armorScale) : 0n;
  const afterDefense = max0(a - d);
  const remainder = max0(afterDefense - m);
  const canceled = a - afterDefense;
  const mitigated = afterDefense - remainder;
  assert.equal(a, canceled + mitigated + remainder);
  return {targetUnits: Number(remainder) / Number(unit(targetScale)),
    wounds: Number(remainder / unit(targetScale)),
    canceled: canceled.toString(), mitigated: mitigated.toString()};
}
// All initial dice; 01 with 0..5 repeated continuation-01 dice before a terminal.
// Omitted initial01 + at least SIX further01: probability 100^-7 = 1e-14.
// 00 has zero successful output for every continuation; its separate fictional
// complications are not converted into additional incoming attack Wounds here.
const omittedPerRoll = 1e-14;
function distribution(final) {
  const map = new Map();
  const add = (effects, probability) => map.set(effects, (map.get(effects) || 0) + probability);
  for (let first = 2; first <= 99; first++) add(resolve(final, [first]).effects, 0.01);
  add(0, 0.01); // Every initial00 fails.
  for (let repeats = 0; repeats <= 5; repeats++) {
    for (let terminal = 2; terminal <= 100; terminal++) {
      add(resolve(final, [1, ...Array(repeats).fill(1), terminal]).effects, 100 ** -(repeats + 2));
    }
  }
  return map;
}
function summarize(attackRating, defenseRating = null, armor = 0,
  attackScale = 1, defenseScale = 1, armorScale = 1, targetScale = 1) {
  const ad = distribution(attackRating);
  const dd = defenseRating === null ? new Map([[0, 1]]) : distribution(defenseRating);
  let pWound = 0, meanWounds = 0, pImpact = 0;
  for (const [a, ap] of ad) for (const [d, dp] of dd) {
    const out = impact(a, attackScale, d, defenseScale, armor, armorScale, targetScale);
    if (out.wounds > 0) pWound += ap * dp;
    if (out.targetUnits > 0) pImpact += ap * dp;
    meanWounds += out.wounds * ap * dp;
  }
  return {pWound, meanWounds, pImpact};
}
const builds = [
  {id: 'lower', attribute: 5, derived: 5, ranks: [10, 10, 0, 0], raw: 40},
  {id: 'middle', attribute: 5, derived: 5, ranks: [10, 10, 10, 10], raw: 160},
  {id: 'higher', attribute: 10, derived: 10, ranks: [10, 10, 10, 10], raw: 320}
];
for (const b of builds) eq((b.attribute + b.derived) * b.ranks.reduce((a, r) => a * (1 + r / 10), 1), b.raw);
const weapons = [{id: 'no-bonus control', percent: 100}, {id: 'compact', percent: 110}, {id: 'reach', percent: 130}];
eq(builds.map(b => weapons.map(w => rating(b.raw, w.percent))), [[14, 15, 18], [56, 62, 73], [112, 124, 146]]);
eq(rating(160, 120), 67);
eq(rating(160, 120, 3, 75), 50);
eq(rating(160, 130, 3, 75), 55);
eq(resolve(0, [1, 100]), {success: true, completed: 1, effects: 1, complication: 0});
eq(resolve(62, [1, 2]).effects, 16);
eq(resolve(73, [1, 2]).effects, 18);
eq(resolve(73, [1, 1, 2]).effects, 27);
eq(resolve(73, [100, 50]), {success: false, completed: 150, effects: 0, complication: 7});
eq(resolve(73, [100, 100, 50]).complication, 17);
eq(resolve(124, [99]).effects, 3);
eq(resolve(73, [99]).effects, 0);
eq(resolve(1630, [1, 2]).effects, 173);
for (const f of [0, 1, 14, 15, 18, 50, 56, 62, 67, 73, 99, 112, 124, 146, 1630]) {
  const dist = distribution(f);
  near([...dist.values()].reduce((a, p) => a + p, 0), 1 - omittedPerRoll);
  const pSuccess = [...dist].reduce((a, [effects, p]) => a + (effects > 0 ? p : 0), 0);
  near(pSuccess, Math.min(99, Math.max(1, f)) / 100 - omittedPerRoll);
  // Independent finite reference sum: one initial01 with no repeated01,
  // plus ordinary dice and all initial00 failures. This mass is exactly .9999.
  let refMean = 0, finiteMean = 0;
  for (let r = 2; r <= 99; r++) refMean += (r <= f ? 1 + Math.floor((f - r) / 10) : 0) / 100;
  for (let end = 2; end <= 100; end++) refMean += (1 + Math.floor(Math.max(0, f + 99 - end) / 10)) / 10000;
  for (let r = 2; r <= 99; r++) finiteMean += resolve(f, [r]).effects / 100;
  for (let end = 2; end <= 100; end++) finiteMean += resolve(f, [1, end]).effects / 10000;
  near(refMean, finiteMean);
}
const matrix = [];
for (const b of builds) for (const w of weapons) {
  const f = rating(b.raw, w.percent);
  matrix.push({build: b.id, weapon: w.id, final: f,
    successPercent: Math.min(99, f) || 1,
    ordinarySuccessMin: f >= 2 ? resolve(f, [Math.min(f, 99)]).effects : null,
    ordinarySuccessMax: f >= 2 ? resolve(f, [2]).effects : null,
    bounded01Effects: resolve(f, [1, 2]).effects,
    noActiveDefense: [0, 1, 2, 3].map(armor => ({armor, ...summarize(f, null, armor)})),
    noBonusBlock56: [0, 1, 2].map(armor => ({armor, ...summarize(f, 56, armor)})),
    shieldBlock67: [0, 1, 2].map(armor => ({armor, ...summarize(f, 67, armor)}))});
}
for (const row of matrix) {
  for (const mode of ['noActiveDefense', 'noBonusBlock56', 'shieldBlock67']) {
    for (let i = 1; i < row[mode].length; i++) {
      ok(row[mode][i].pWound <= row[mode][i - 1].pWound + 1e-12);
      ok(row[mode][i].meanWounds <= row[mode][i - 1].meanWounds + 1e-12);
    }
  }
  for (let i = 0; i < 3; i++) {
    ok(row.shieldBlock67[i].pWound <= row.noBonusBlock56[i].pWound + 1e-12);
    ok(row.shieldBlock67[i].meanWounds <= row.noBonusBlock56[i].meanWounds + 1e-12);
  }
}
const worked = {
  compactMiddleRoll35: resolve(62, [35]).effects,
  reachMiddleRoll35: resolve(73, [35]).effects,
  noBonusBlockRoll35: resolve(56, [35]).effects,
  shieldBlockRoll35: resolve(67, [35]).effects,
  reachVersusLight: impact(4, 1, 3, 1, 1).wounds,
  reachVersusHeavyFailedBlock: impact(4, 1, 0, 1, 2).wounds,
  compactExceptionalVsHeavy: impact(16, 1, 4, 1, 2).wounds,
  shieldSurplus: Math.min(1, Math.max(0, 4 - 3)),
  shieldCounterVsMatchingLight: impact(1, 1, 0, 1, 1).wounds,
  nonmatchingProtection: impact(4, 1, 0, 1, 2, 1, 1, false).wounds,
  uncoveredHit: impact(4, 1, 0, 1, 2, 1, 1, false).wounds,
  separateThreeHitsVsArmor2: 3 * impact(3, 1, 0, 1, 2).wounds,
  genuineReinforcedNineVsArmor2: impact(9, 1, 0, 1, 2).wounds,
  reinforcedWithOneFailedContributor: impact(6, 1, 0, 1, 2).wounds,
  S1ThreeAgainstS2Armor1OnS1: impact(3, 1, 0, 1, 1, 2, 1).wounds,
  S1SixteenAgainstS2Armor1OnS1: impact(16, 1, 0, 1, 1, 2, 1).wounds,
  S2ThreeAgainstS1Armor2OnS1: impact(3, 2, 0, 1, 2, 1, 1).wounds,
  S2ThreeAgainstS2Block1S2Armor1OnS2: impact(3, 2, 1, 2, 1, 2, 2).wounds,
  lowerScaleFraction: impact(16, 1, 0, 1, 1, 2, 2),
  maximumS1IntoS3: impact(173, 1, 1, 3, 0, 1, 3),
  maximumS2IntoS3: impact(173, 2, 1, 3, 0, 1, 3)
};
eq(worked.compactMiddleRoll35, 3); eq(worked.reachMiddleRoll35, 4);
eq(worked.noBonusBlockRoll35, 3); eq(worked.shieldBlockRoll35, 4);
eq(worked.reachVersusLight, 0); eq(worked.reachVersusHeavyFailedBlock, 2);
eq(worked.compactExceptionalVsHeavy, 10);
eq(worked.shieldCounterVsMatchingLight, 0);
eq(worked.nonmatchingProtection, 4); eq(worked.uncoveredHit, 4);
eq(worked.separateThreeHitsVsArmor2, 3); eq(worked.genuineReinforcedNineVsArmor2, 7);
eq(worked.reinforcedWithOneFailedContributor, 4);
eq(worked.S1ThreeAgainstS2Armor1OnS1, 0);
eq(worked.S1SixteenAgainstS2Armor1OnS1, 6);
eq(worked.S2ThreeAgainstS1Armor2OnS1, 28);
eq(worked.S2ThreeAgainstS2Block1S2Armor1OnS2, 1);
near(worked.lowerScaleFraction.targetUnits, 0.6); eq(worked.lowerScaleFraction.wounds, 0);
near(worked.maximumS1IntoS3.targetUnits, 0.73); eq(worked.maximumS1IntoS3.wounds, 0);
near(worked.maximumS2IntoS3.targetUnits, 16.3); eq(worked.maximumS2IntoS3.wounds, 16);
// Fractional native fixture: 73/100 S2 units => 730/100 S1 units; floor last.
eq(Number(73n * unit(2) / (100n * unit(1))), 7);
for (let s = 1; s < 50; s++) {
  eq(unit(s + 1) / unit(s), 10n);
  eq(impact(3, s + 1, 1, s + 1, 2, s + 1, s).wounds, 0);
  eq(impact(3, s + 1, 1, s + 1, 1, s + 1, s).wounds, 10);
}
const crossScale = [15, 62, 73, 124, 146, 1630].map(final => ({final,
  againstS2Armor1OnS1: summarize(final, null, 1, 1, 1, 2, 1),
  againstS2Armor1OnS2: summarize(final, null, 1, 1, 1, 2, 2)}));
function encumbrance(q, weight) {
  const levels = Math.max(0, Math.floor((weight - 20 * q) / q));
  const percent = levels <= 2 ? 100 : levels <= 5 ? 75 : levels <= 7 ? 50 : levels <= 9 ? 25 : 0;
  return {q, weight, levels, functionPercent: percent, fullyEngaged: levels >= 10};
}
const weightCases = [
  {id: 'light compact only', ...encumbrance(10, 10 + 2)},
  {id: 'heavy reach shield only', ...encumbrance(10, 40 + 7 + 6)},
  {id: 'loaded light compact shield', ...encumbrance(10, 210 + 10 + 2 + 6)},
  {id: 'loaded heavy compact shield', ...encumbrance(10, 210 + 40 + 2 + 6)},
  {id: 'loaded light reach no shield', ...encumbrance(10, 210 + 10 + 7)},
  {id: 'loaded heavy reach no shield', ...encumbrance(10, 210 + 40 + 7)}
];
eq(weightCases.map(w => [w.levels, w.functionPercent]), [[0, 100], [0, 100], [2, 100], [5, 75], [2, 100], [5, 75]]);
eq(encumbrance(12, 251).levels, 0); eq(encumbrance(12, 252).levels, 1);
eq(encumbrance(12, 359).levels, 9); eq(encumbrance(12, 360).fullyEngaged, true);
const loadedArmorComparison = [
  {id: 'light armor, active shield', defenseFinal: 67, armor: 1, ...summarize(73, 67, 1)},
  {id: 'heavy armor, active shield, loaded', defenseFinal: 50, armor: 2, ...summarize(73, 50, 2)},
  {id: 'heavy armor, active shield, unburdened', defenseFinal: 67, armor: 2, ...summarize(73, 67, 2)}
];
const equipmentBandControl = [100, 105, 110, 115, 120, 125, 130].map(percent => ({
  percent, final: rating(40, percent)
}));
eq(equipmentBandControl.map(r => r.final), [14, 14, 15, 16, 16, 17, 18]);
const difficultyControl = [1, 2, 3].map(difficulty => {
  const final = rating(40, 110, difficulty);
  return {difficulty, final, ...summarize(final, null, 2)};
});
eq(difficultyControl.map(r => r.final), [43, 25, 15]);
near(difficultyControl[0].pWound, 0.23);
near(difficultyControl[1].pWound, 0.05);
// Independent threshold reference for a covered S1 hit vs armor2, no defense:
// ordinary success penetrates iff completed <= Final - 20;01 still requires
// enough margin to earn three Effects, including every enumerated continuation.
for (const final of [14, 15, 18, 43, 62, 73, 124, 146]) {
  let direct = Math.max(0, Math.min(99, final - 20) - 1) / 100;
  for (let k = 0; k <= 5; k++) for (let terminal = 2; terminal <= 100; terminal++) {
    if (final - (terminal - 99 - 99 * k) >= 20) direct += 100 ** -(k + 2);
  }
  near(summarize(final, null, 2).pWound, direct);
}
// Same-scale counters retain their own cap and matching mitigation. Extra
// armor from a failed shield is absent, not silently inferred from its bonus.
eq(impact(4, 1, resolve(67, [70]).effects, 1, 2).wounds, 2);
eq(Math.min(1, Math.max(0, resolve(67, [1, 2]).effects - 4)), 1);
const results = {
  status: 'Diagnostic fixtures and recommendations only; no adoption.',
  method: {difficulty: 3, functionPercent: 100, context: 1, axis: 1, aspect: 1,
    beforeRollScaleFactor: 1, paidBoost: false, paidReroll: false,
    defense: 'Matching contact block only, raw160 at D3;56 without bonus,67 with shield.',
    protection: 'Armor matches the covered mechanical contact in each scalar row.',
    omittedProbabilityPerRoll: omittedPerRoll, opposedProbabilityErrorBound: 2e-14,
    meanWoundErrorBoundForS1Matrix: 1e-11,
    complicationTreatment: '00 successful output is zero; own separate consequences require fiction and are not counted as incoming attack Wounds.',
    metric: 'Final incoming Wounds per attempted event, before track, defeat, exchange, severity or mortality handling.'},
  builds, matrix, worked, crossScale, weightCases, loadedArmorComparison,
  equipmentBandControl, difficultyControl, checks
};
if (process.argv.includes('--save')) {
  const fs = require('node:fs');
  const path = require('node:path');
  const output = path.join(__dirname, 'lens-equipment-protection-diagnostic-2026-10-14-v0.1.results.json');
  fs.writeFileSync(output, JSON.stringify(results, null, 2) + '\n', {flag: 'wx'});
  console.log(`Created ${output}`);
}
if (process.argv.includes('--json')) console.log(JSON.stringify(results, null, 2));
else {
  console.log(`PASS: ${checks} assertions, exact-integer Scale ledgers and deterministic probability enumeration.`);
  console.log(JSON.stringify({matrix, crossScale, loadedArmorComparison, equipmentBandControl, difficultyControl}, null, 2));
}
