// Exact rational replay avoids intermediate rounding of the historical controls.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

function decimal(value) {
  const [whole, fraction = ''] = String(value).split('.');
  return [BigInt(whole + fraction), 10n ** BigInt(fraction.length)];
}

function finalRating(capability, scale, difficulty) {
  const [n, d] = decimal(capability);
  return Number((n * 8n ** BigInt(scale - 1) * 98n * 3n ** BigInt(difficulty - 1)) /
    (d * 5n ** BigInt(scale - 1) * 100n * 5n ** BigInt(difficulty - 1)));
}

function currentCapability(rank, narrowLayers) {
  const r = BigInt(rank);
  // Only two additional layers, Specialty and Precision, vary across fixtures.
  const count = BigInt(2 + narrowLayers);
  return Number(2n * r * (10n + r) ** count) / Number(10n ** count);
}

const original = fs.readFileSync(path.join(__dirname, '../math/lens-scale-x1.6-test-record-v0.1.md'), 'utf8');
const selected = original.split('## Exponential x1.6 Selected Results')[1].split('## Max Specialized Comparison')[0];
const historical = { Common: '16.875', Elite: '46.656', Peak: '61.731', Max: '80' };
let comparisons = 0;
for (const section of selected.split('### Magnitude ').slice(1)) {
  const scale = Number(section.match(/^\d+/)[0]);
  const rows = [...section.matchAll(/^(Common|Elite|Peak|Max) Specialized\s+([\d ]+)$/gm)];
  assert.equal(rows.length, 4);
  for (const [, name, values] of rows) {
    const expected = values.trim().split(/\s+/).map(Number);
    assert.equal(expected.length, 10);
    expected.forEach((value, index) => {
      assert.equal(finalRating(historical[name], scale, index + 1), value,
        `${name} Scale ${scale} D${index + 1}`);
      comparisons++;
    });
  }
}
assert.equal(comparisons, 200);

const fixtures = [
  { name: 'Rank 5 foundation, Task and Field', rank: 5, narrow: 0 },
  { name: 'Rank 5 with Specialty and Precision', rank: 5, narrow: 2 },
  { name: 'Rank 8 foundation, Task and Field', rank: 8, narrow: 0 },
  { name: 'Rank 10 foundation, Task and Field', rank: 10, narrow: 0 },
  { name: 'Rank 10 with Specialty and Precision', rank: 10, narrow: 2 },
];
const samples = [[1, 5], [3, 5], [6, 5], [10, 10]];
const matrix = fixtures.map(fixture => {
  const capability = currentCapability(fixture.rank, fixture.narrow);
  return {
    ...fixture, capability,
    samples: samples.map(([scale, difficulty]) => {
      const rating = finalRating(capability, scale, difficulty);
      return { scale, difficulty, rating, currentUnopposedSuccessPercent: Math.max(1, Math.min(99, rating)) };
    }),
  };
});
assert.equal(currentCapability(10, 0), 80);
assert.equal(currentCapability(10, 2), 320);
assert.equal(finalRating(80, 10, 10), 54);
assert.equal(finalRating(320, 10, 10), 217);

const diagonal = [1, 3, 5, 7, 10].map(band => ({
  scale: band, difficulty: band,
  original80: finalRating(80, band, band),
  current320: finalRating(320, band, band),
}));

console.log(JSON.stringify({
  historicalCellsVerified: comparisons,
  controls: 'Isolated absolute-Scale formula only; permitted required unopposed checks; no Axis, Aspect, context, impairment or opposition. Not an adoption or a budget-equivalent rebuild.',
  matrix, diagonal,
  pairedStepRetention: 1.6 * 0.6,
}, null, 2));
