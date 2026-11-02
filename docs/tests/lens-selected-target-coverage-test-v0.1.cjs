// Authorized candidate comparison; this script does not adopt selected targeting.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
let assertions = 0;
function equal(actual, expected, label) {
  assertions++;
  assert.deepEqual(actual, expected, label);
}
function band(value, first, growth, zeroAt = null) {
  if (zeroAt !== null && value <= zeroAt) return 0;
  let ceiling = first, result = 1;
  while (value > ceiling) { ceiling *= growth; result++; }
  return result;
}
const subjectBand = n => band(n, 5, 2, 1);
const rangeBand = r => band(r, 25, 2);
const durationBand = t => band(t, 6, 10, 0);
const areaBand = a => band(a, 10, 2, 1);
function finalRating(rating, difficulty) {
  if (difficulty < 1 || difficulty > 10) throw new RangeError('Outside D1-D10');
  const k = BigInt(difficulty - 1);
  return Number(BigInt(rating) * 98n * (3n ** k) / (100n * (5n ** k)));
}
// Independently specified ceilings and exact decimal curve, rather than reusing
// the iterative lookup or rational exponent formula under comparison.
const subjectCeilings = [1, 5, 10, 20, 40, 80];
const rangeCeilings = [25, 50, 100, 200, 400];
const durationCeilings = [0, 6, 60, 600, 6000, 60000];
const curve = ['0.98', '0.588', '0.3528', '0.21168', '0.127008',
  '0.0762048', '0.04572288', '0.027433728', '0.0164602368', '0.00987614208'];
function referenceFinal(rating, d) {
  const digits = curve[d - 1].split('.')[1];
  return Number(BigInt(rating) * BigInt(digits) / (10n ** BigInt(digits.length)));
}
// Ordinary-roll controls only. Natural 01/00 and continuation are deliberately
// excluded here; these examples are not a probability or expected-harm model.
function effects(final, roll) {
  if (roll < 2 || roll > 99) throw new RangeError('Use ordinary rolls 02-99');
  return roll <= final ? 1 + Math.floor((final - roll) / 10) : 0;
}
const ratings = [80, 160, 320, 640];
const ranges = [25, 50, 100, 200, 400];
const durations = [0, 6, 60, 600, 6000, 28800];
let combinations = 0, supported = 0, aboveD10 = 0;
const difficultyCounts = {};
for (const r of ratings) for (const reach of ranges) for (const duration of durations)
for (let subjects = 1; subjects <= 80; subjects++) {
  combinations++;
  const d = rangeBand(reach) + durationBand(duration) + subjectBand(subjects);
  const reference = rangeCeilings.findIndex(x => reach <= x) + 1
    + durationCeilings.findIndex(x => duration <= x)
    + subjectCeilings.findIndex(x => subjects <= x);
  equal(d, reference, 'independent component lookup');
  difficultyCounts[d] = (difficultyCounts[d] || 0) + 1;
  if (d > 10) { aboveD10++; continue; }
  supported++;
  equal(finalRating(r, d), referenceFinal(r, d), 'exact final floor');
}
equal(combinations, 9600, 'reported input grid size');
// Report prior-count agreement; do not force an asserted historical result.
const priorCountAgreement = supported === 6084 && aboveD10 === 3516;
for (const [n, expected] of [[1,0],[2,1],[5,1],[6,2],[10,2],[11,3],
  [20,3],[21,4],[40,4],[41,5],[80,5],[81,6]]) equal(subjectBand(n), expected, 'subject edge');
for (const [r, expected] of [[25,1],[26,2],[50,2],[51,3],[100,3],[101,4]])
  equal(rangeBand(r), expected, 'range edge');
for (const [t, expected] of [[0,0],[6,1],[7,2],[60,2],[61,3],
  [6000,4],[6001,5],[28800,5]]) equal(durationBand(t), expected, 'duration edge');
for (const [a, expected] of [[1,0],[2,1],[10,1],[11,2],[20,2],[21,3],[40,3]])
  equal(areaBand(a), expected, 'adopted area edge');
const boundaryControls = [1,2,5,6,10,11,20,21].map(subjects => {
  const difficulty = rangeBand(25) + subjectBand(subjects);
  const final = finalRating(160, difficulty);
  const strength = effects(final, 30);
  return {subjects, difficulty, final, roll:30, strengthPerRecipient:strength,
    sumBeforeOpposition:subjects * strength};
});
equal(boundaryControls.find(x => x.subjects === 5),
  {subjects:5,difficulty:2,final:94,roll:30,strengthPerRecipient:7,sumBeforeOpposition:35}, 'five-target control');
equal(boundaryControls.find(x => x.subjects === 6),
  {subjects:6,difficulty:3,final:56,roll:30,strengthPerRecipient:3,sumBeforeOpposition:18}, 'six-target control');
equal(boundaryControls.find(x => x.subjects === 11),
  {subjects:11,difficulty:4,final:33,roll:30,strengthPerRecipient:1,sumBeforeOpposition:11}, 'eleven-target control');
// Freeze one resolved pre-opposition strength to isolate application semantics.
const fullStrength = 7;
const splitAllocation = [2,2,1,1,1];
equal(splitAllocation.reduce((a,b) => a+b, 0), fullStrength, 'one finite shared budget');
const defense = [0,2,4];
function applyPersonal(strength, cancellation, mitigation = 0) {
  return Math.max(0, strength - cancellation - mitigation);
}
const personalOnly = defense.map(c => applyPersonal(fullStrength, c));
equal(personalOnly, [7,5,3], 'independent personal defense');
const changedPersonal = [0,7,4].map(c => applyPersonal(fullStrength, c));
equal(changedPersonal, [7,0,3], 'one improved personal response affects only its recipient');
const wholeCancellation = 2;
const wholeThenPersonal = defense.map(c => applyPersonal(fullStrength - wholeCancellation, c));
equal(wholeThenPersonal, [5,3,1], 'genuinely whole-effect intervention before personal responses');
const matchingMitigation = [0,1,2];
const afterMitigation = defense.map((c,i) => applyPersonal(fullStrength,c,matchingMitigation[i]));
equal(afterMitigation, [7,4,1], 'matching mitigation applied once after cancellation');
// These opportunities require actual permission. The inputs do not establish it.
const examples = [
  {use:'Direct assault',subjects:5,reach:25,duration:0,roll:30},
  {use:'Shared warning at one resolved quality',subjects:5,reach:25,duration:0,roll:30},
  {use:'Matching permitted temporary healing',subjects:5,reach:25,duration:0,roll:30},
  {use:'Defined protection for six seconds',subjects:5,reach:25,duration:6,roll:30},
  {use:'Defined communication for one minute',subjects:5,reach:25,duration:60,roll:30}
].map(row => {
  const difficulty = rangeBand(row.reach) + durationBand(row.duration) + subjectBand(row.subjects);
  const final = finalRating(160,difficulty);
  return {...row,difficulty,final,matchingEffects:effects(final,row.roll)};
});
equal(examples.map(x => [x.difficulty,x.final,x.matchingEffects]),
  [[2,94,7],[2,94,7],[2,94,7],[3,56,3],[4,33,1]], 'cross-domain controls');
const areaComparisons = [10,20,40].map(coveredUnits => {
  const difficulty = rangeBand(25) + areaBand(coveredUnits);
  const final = finalRating(160,difficulty);
  return {coveredUnits,difficulty,final,strengthPerExposedTarget:effects(final,30)};
});
equal(areaComparisons.map(x => [x.difficulty,x.final,x.strengthPerExposedTarget]),
  [[2,94,7],[3,56,3],[4,33,1]], 'actual-footprint controls');
const result = {
  status:'Candidate arithmetic reproduced; selected-target rules not adopted',
  assumptions:{ratings,ranges,durations,subjects:'1 through 80',
    profile:'ordinary six-second duration increment; range in applicable increments',
    candidate:'1/+0, 2-5/+1, 6-10/+2, 11-20/+3, 21-40/+4, 41-80/+5',
    scope:'one permitted coherent manifestation; full strength per recipient is an unadopted assumption',
    omitted:'Special percentile outcomes, empirical balance, paid spending, surplus-recipient rounding, beyond-D10 resolution'},
  matrix:{combinations,supported,aboveD10,priorCountAgreement,difficultyCounts},
  assertions,boundaryControls,
  application:{fullStrength,splitAllocation,personalOnly,changedPersonal,
    wholeCancellation,wholeThenPersonal,matchingMitigation,afterMitigation},
  examples,areaComparisons
};
const output = path.join(__dirname,'lens-selected-target-coverage-results-v0.1.json');
fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({assertions,matrix:result.matrix,boundaryControls,examples,output},null,2));
