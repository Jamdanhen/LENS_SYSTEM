'use strict';

// Authorized candidate evaluation. No rule adoption or source-file mutation.
const assert = require('node:assert/strict');

const LY = 9.46e15;
const C = 299792458;
const DAY = 86400;
const YEAR = 365.25 * DAY;
const shapes = {
  mappedCircle: 2 / Math.sqrt(Math.PI),
  square: 1,
  sphereSurface: 1 / Math.sqrt(Math.PI),
};
let checks = 0;
function check(condition, message) {
  assert.ok(condition, message);
  checks++;
}
function close(actual, expected, message) {
  check(Math.abs(actual - expected) <= Math.max(Math.abs(expected), 1) * 1e-12, message);
}
function nativeArea(scale) { return 10 ** (scale - 1); }
function span(scale, shape = 'mappedCircle', fieldUnits = 1) {
  return shapes[shape] * Math.sqrt(nativeArea(scale) * fieldUnits);
}
function tripSeconds(scale, distanceLY, stepSeconds = 3, shape = 'mappedCircle', fieldUnits = 1) {
  return distanceLY * LY / span(scale, shape, fieldUnits) * stepSeconds;
}
function firstScale(predicate) {
  for (let s = 1; s <= 50; s++) if (predicate(s)) return s;
  return null;
}
function areaComponent(units) {
  if (units <= 1) return 0;
  for (let d = 1; d <= 10; d++) if (units <= 10 * 2 ** (d - 1)) return d;
  return null;
}

for (const shape of Object.keys(shapes)) {
  for (let s = 1; s <= 50; s++) {
    if (s < 50) {
      close(span(s + 1, shape) / span(s, shape), Math.sqrt(10), 'One Scale increases span by sqrt(10)');
      close(tripSeconds(s, 100, 3, shape) / tripSeconds(s + 1, 100, 3, shape), Math.sqrt(10), 'Journey time decreases by sqrt(10)');
    }
    close((span(s, shape) / shapes[shape]) ** 2, nativeArea(s), 'Span recovers field area');
  }
}

const intervals = [1, 3, 6, 60];
const thresholds = intervals.map(seconds => {
  const row = {
    stepSeconds: seconds,
    firstFasterThanLight: firstScale(s => span(s) / seconds > C),
    fourLYWithinDay: firstScale(s => tripSeconds(s, 4, seconds) <= DAY),
    galaxyWithinDay: firstScale(s => tripSeconds(s, 1e5, seconds) <= DAY),
    galaxyWithinHour: firstScale(s => tripSeconds(s, 1e5, seconds) <= 3600),
    universeWithinYear: firstScale(s => tripSeconds(s, 92e9, seconds) <= YEAR),
    universeWithinDay: firstScale(s => tripSeconds(s, 92e9, seconds) <= DAY),
  };
  for (const [distance, allowance, key] of [[4, DAY, 'fourLYWithinDay'], [1e5, DAY, 'galaxyWithinDay'], [1e5, 3600, 'galaxyWithinHour'], [92e9, YEAR, 'universeWithinYear'], [92e9, DAY, 'universeWithinDay']]) {
    // Independent inverse calculation: area required to meet the chosen time.
    const requiredArea = Math.PI / 4 * (distance * LY * seconds / allowance) ** 2;
    const inverseScale = Math.ceil(1 + Math.log10(requiredArea));
    check(row[key] === inverseScale, 'Forward travel and inverse area agree: ' + key);
  }
  return row;
});
check(thresholds[1].firstFasterThanLight === 19, 'Three-second mapped-circle light-speed boundary is 19');
check(thresholds[1].galaxyWithinDay === 34, 'Three-second galaxy/day threshold is 34');
check(thresholds[3].galaxyWithinDay === 37, 'Minute galaxy/day threshold is 37');

const scenarios = [26, 28, 30, 31, 34, 36, 40, 43, 46, 50].map(scale => {
  const near = tripSeconds(scale, 4);
  const galaxy = tripSeconds(scale, 1e5);
  const wider = tripSeconds(scale, 2.5e6);
  const universe = tripSeconds(scale, 92e9);
  close(galaxy / near, 25000, 'Time proportional to distance');
  close(tripSeconds(scale, 1e5, 60) / galaxy, 20, 'Minute interval makes travel twenty times slower');
  const jumps = Math.ceil(4 * LY / span(scale));
  const discrete = jumps * 3;
  check(discrete >= near && discrete - near < 3, 'Discrete field-step timing adds less than one interval');
  return {
    scale, spanLY: span(scale) / LY,
    near4LYHours: near / 3600,
    region100LYHours: tripSeconds(scale, 100) / 3600,
    galaxyHours: galaxy / 3600,
    wider2_5MillionLYDays: wider / DAY,
    universeDays: universe / DAY,
    minuteIntervalGalaxyHours: tripSeconds(scale, 1e5, 60) / 3600,
    fixedThreeSecondJumpsNearTripSeconds: discrete,
  };
});

const declarations = [1, 10, 20, 40, 80, 5120].map(units => ({
  fieldUnits: units,
  addedAreaDifficulty: areaComponent(units),
  spanFactor: Math.sqrt(units),
  conditionalGalaxyAt31Hours: tripSeconds(31, 1e5, 3, 'mappedCircle', units) / 3600,
}));
check(areaComponent(1) === 0 && areaComponent(10) === 1 && areaComponent(5120) === 10, 'Accepted area endpoints retained');
check(areaComponent(5120.0001) === null, 'No invented beyond-D10 area component');

const growth = [0, 1, 5, 10, 54].map(effects => {
  const areaFactor = 1 + 0.2 * effects;
  const spanFactor = Math.sqrt(areaFactor);
  close(span(31, 'mappedCircle', 40 * areaFactor) / span(31, 'mappedCircle', 40), spanFactor, 'Surplus area conversion affects span through square root');
  if (effects > 0) check(spanFactor < areaFactor, 'Area increase is not also a matching linear increase');
  return {allocatedGrowthEffects: effects, areaFactor, spanFactor};
});
close(growth.find(x => x.allocatedGrowthEffects === 5).spanFactor, Math.sqrt(2), 'Five growth Effects double area, multiplying span by sqrt(2)');

const geometry = Object.keys(shapes).map(shape => ({
  shape,
  firstFTLAtThreeSeconds: firstScale(s => span(s, shape) / 3 > C),
  galaxyAt36Hours: tripSeconds(36, 1e5, 3, shape) / 3600,
}));
close(geometry[2].galaxyAt36Hours / geometry[0].galaxyAt36Hours, 2, 'Literal spherical-boundary area doubles times relative to mapped circle');

// A fixed-width corridor does not create the candidate's area law.
const corridorWidth = 10;
const corridorDistance1 = 1000;
const corridorDistance2 = 2000;
close((corridorWidth * corridorDistance2) / (corridorWidth * corridorDistance1), 2, 'Fixed-width corridor area grows linearly with distance');
close((Math.PI * corridorDistance2 ** 2 / 4) / (Math.PI * corridorDistance1 ** 2 / 4), 4, 'Broad envelope area grows quadratically with span');

const result = {
  status: 'User-authorized candidate test; no adoption',
  verifiedChecks: checks,
  assumptions: {baseFieldAreaSquareMeters: 1, areaMultiplierPerScale: 10, primaryShape: 'mappedCircle', primaryStepSeconds: 3, primaryTravelMode: 'continuous rate', journeyModel: 'successive spatial envelopes'},
  thresholds, scenarios, declarations, growth, geometry,
  conditions: [
    'The mechanism must require field breadth to grow with supported forward span.',
    'The area-derived conversion applies to this proposed travel mechanism, not all distance demands.',
    'Expanded-field speed is conditional on a supported manifestation and sustainable operation; actual challenge components combine normally.',
    'Area growth and linear distance growth cannot both be credited for the same field extension.',
    'Continuous travel and fixed-time jumps are distinct timing choices; neither is adopted.',
    'No preparation time, fuel rule, roll frequency, universal speed cap or new purchase is introduced.',
  ],
};
console.log(JSON.stringify(result, null, 2));
