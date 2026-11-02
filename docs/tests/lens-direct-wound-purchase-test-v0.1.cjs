"use strict";
// Authorized diagnostic only: five Effects per direct X, pre-conversion D1
// cancellation, no fallback damage. Does not adopt a rule or simulate a campaign.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
let checks = 0;
function eq(a,b) { assert.deepEqual(a,b); checks++; }
function near(a,b,t=1e-11) { assert.ok(Math.abs(a-b)<t, `${a} != ${b}`); checks++; }
const add=(m,k,p)=>m.set(k,(m.get(k)||0)+p);
const total=m=>[...m.values()].reduce((a,b)=>a+b,0);
const rating=(raw,fn=1)=>Math.floor(raw*0.98*fn+1e-12);
const effects=(r,d)=>1+Math.floor(Math.max(0,r-d)/10);
const cache=new Map();
// Enumerate normal outcomes and 01 chains with 0..5 repeated continuation 01s.
// Omitted probability is 1e-14 per rolled Expression, not a rule cap.
// Natural 00 contributes zero Effects; unassigned narrative complications excluded.
function distribution(r) {
  if(r===null) return new Map([[0,1]]); // no active defense
  if(cache.has(r)) return cache.get(r);
  const m=new Map([[0,.01]]);
  for(let d=2;d<=99;d++) add(m,d<=r?effects(r,d):0,.01);
  for(let n=0;n<6;n++) for(let terminal=2;terminal<=100;terminal++)
    add(m,effects(r,1-99*n-(100-terminal)),.01**(n+2));
  near(total(m),1-1e-14);
  cache.set(r,m); return m;
}
// Independent finite aggregation: all continuing branches merge when their
// minimum output meets a requested cap. Used only to validate distributions.
function cappedReference(r,cap) {
  const p=Array(cap+1).fill(0); p[0]=.01;
  for(let d=2;d<=99;d++) p[d<=r?Math.min(cap,effects(r,d)):0]+=.01;
  function walk(offset,mass) {
    if(effects(r,1-offset)>=cap) { p[cap]+=mass; return; }
    for(let t=2;t<=100;t++) p[Math.min(cap,effects(r,1-offset-(100-t)))]+=mass/100;
    walk(offset+99,mass/100);
  }
  walk(0,.01); return p;
}
const direct=(h,c)=>Math.floor(Math.max(0,h-c)/5);
// Ordinary accepted sequence, starting with n temporary damage boxes, no Xs,
// no statuses, same Scale, no exchange. Damage continues after defeat.
function ordinary(n,h,c,attribute=5) {
  const fill=Math.min(10-n,h);
  const overflow=Math.max(0,h-(10-n));
  const severity=Math.max(0,overflow-c);
  const injured=Math.min(10,severity);
  const stars=Math.min(10,Math.max(0,severity-10));
  return {filled:fill,injured,stars,occupied:n+fill,
    defeat:n+fill>=10,overwhelming:h>0 && h>=10-n+attribute};
}
function ordinaryReference(n,h,c) {
  let slashes=n, xs=0, stars=0, left=h;
  while(slashes<10 && left>0) {slashes++;left--;}
  left=Math.max(0,left-c);
  while(left>0 && slashes>0) {slashes--;xs++;left--;}
  while(left>0 && xs>0) {xs--;stars++;left--;}
  return {occupied:slashes+xs+stars,injured:xs+stars,stars};
}
eq(direct(6,3),0); eq(direct(7,2),1); eq(direct(10,0),2);
eq(direct(10,1),1); eq(direct(5,1),0); eq(direct(4,0),0);
eq(rating(50.625),49); eq(rating(320),313);
for(let n=0;n<=10;n++) for(let h=0;h<=100;h++) for(let c=0;c<=100;c++) {
  const a=ordinary(n,h,c), b=ordinaryReference(n,h,c);
  eq({occupied:a.occupied,injured:a.injured,stars:a.stars},b);
  let budget=Math.max(0,h-c), count=0;
  while(budget>=5) {count++;budget-=5;}
  eq(direct(h,c),count);
  // With <=4 empty boxes, ordinary damage reaches at least as many injured
  // boxes as capped direct-X purchases, regardless of shared cancellation draw.
  if(n>=6) eq(a.injured>=Math.min(10,direct(h,c)),true);
}
for(const r of [0,6,19,39,49,78,156,313]) {
  const m=distribution(r), ref=cappedReference(r,40), capped=Array(41).fill(0);
  for(const [e,p] of m) capped[Math.min(40,e)]+=p;
  ref.forEach((p,i)=>near(p,capped[i]));
}
const fixed=[];
for(const raw of [7,20,50.625,80,160,320]) for(const h of [4,5,6,7,10,15,20,30]) {
  let wound=0,mean=0;
  for(const [c,p] of distribution(rating(raw))) {const x=direct(h,c);wound+=p*(x>0);mean+=p*x;}
  fixed.push({rawSurvival:raw,finalSurvival:rating(raw),incomingEffects:h,directInjuryPct:100*wound,meanPurchasedXs:mean});
}
const scenarios=[];
for(const rawAttack of [40,80,160,320])
for(const rawDefense of [null,40,80,160])
for(const rawSurvival of [7,50.625,160,320])
for(const mitigation of [0,2])
for(const n of [0,5,9]) {
  const fn=n<=2?1:n<=5?.75:n<=7?.5:n<=9?.25:0;
  const ar=rating(rawAttack), dr=rawDefense===null?null:rating(rawDefense,fn), cr=rating(rawSurvival);
  const harms=new Map();
  for(const [a,pa] of distribution(ar)) for(const [d,pd] of distribution(dr))
    add(harms,Math.max(0,a-d-mitigation),pa*pd);
  const out={rawAttack,rawDefense,rawSurvival,mitigation,startingSlashes:n,attackRating:ar,defenseRating:dr,survivalRating:cr,
    directInjuryPct:0,directNoResultPct:0,meanPurchasedXs:0,directPurchasesExceedEmptySpacePct:0,
    ordinaryInjuryPct:0,ordinaryNoDamagePct:0,ordinaryDefeatPct:0,ordinaryOverwhelmingPct:0,
    meanOrdinaryNewOccupied:0,meanOrdinaryInjuredBoxes:0,ordinaryMortalThresholdPct:0,ordinaryTerminalPct:0,
    directMoreInjuredBoxesPct:0,ordinaryMoreInjuredBoxesPct:0};
  for(const [h,ph] of harms) for(const [c,pc] of distribution(cr)) {
    const p=ph*pc, x=direct(h,c), o=ordinary(n,h,c);
    out.directInjuryPct+=100*p*(x>0);
    out.directNoResultPct+=100*p*(x===0);
    out.meanPurchasedXs+=p*x;
    out.directPurchasesExceedEmptySpacePct+=100*p*(x>10-n);
    out.ordinaryInjuryPct+=100*p*(o.injured>0);
    out.ordinaryNoDamagePct+=100*p*(h===0);
    out.ordinaryDefeatPct+=100*p*o.defeat;
    out.ordinaryOverwhelmingPct+=100*p*o.overwhelming;
    out.meanOrdinaryNewOccupied+=p*o.filled;
    out.meanOrdinaryInjuredBoxes+=p*o.injured;
    out.ordinaryMortalThresholdPct+=100*p*(o.injured===10);
    out.ordinaryTerminalPct+=100*p*(o.stars===10);
    out.directMoreInjuredBoxesPct+=100*p*(Math.min(x,10)>o.injured);
    out.ordinaryMoreInjuredBoxesPct+=100*p*(o.injured>Math.min(x,10));
  }
  near(out.directInjuryPct+out.directNoResultPct,100,1e-9);
  // Direct purchases can only succeed if the same ordinary attack lands.
  eq(out.directInjuryPct<=100-out.ordinaryNoDamagePct+1e-9,true);
  scenarios.push(out);
}
const results={date:'2026-10-17',status:'Authorized test; no adoption',checks,scenarioCount:scenarios.length,
  omittedRollProbabilityBoundPerScenario:3e-14,
  assumptions:{price:5,difficulty:1,allocation:'all surviving Effects to direct injury; no ordinary fallback',
    scale:'equal',attackRatings:'current applicable raw capability; D1, neutral context',
    activeDefense:'independent D1; current target Function applied',
    survival:'independent D1; full capability unaffected by Function',
    ordinary:'accepted overflow sequence; no consequence exchange; attribute 5; opposite track empty',
    noResult:'no damage output from tested allocation, not no possible narrative consequence',
    directDefeat:'not calculated: overwhelming-hit integration and mark placement beyond empty space unresolved',
    directMean:'purchased X outputs before unresolved placement and saturation; not guaranteed recorded marks',
    exclusions:'mixed allocation, new precision Difficulty, boosts/rerolls, special 00 consequences, Condition-specific restrictions, recovery times, campaign simulation'},
  fixed,scenarios};
fs.writeFileSync(path.join(__dirname,'lens-direct-wound-purchase-results-v0.1.json'),JSON.stringify(results,null,2)+'\n');
const display=scenarios.filter(s=>s.rawDefense===80 && s.rawSurvival===50.625 && s.mitigation===0);
console.log(JSON.stringify({checks,scenarioCount:scenarios.length,display,
  fixed:fixed.filter(s=>s.rawSurvival===50.625)},null,2));
