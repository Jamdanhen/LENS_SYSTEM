"use strict";
// Authorized comparison, 2026-10-17. Toggle only overwhelming-defeat prohibition.
// Accepted ordinary injury escalation, status separation, and exchange costs stay.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++;};
const near=(a,b)=>{assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);checks++;};
const total=s=>s.t+s.x+s.a+s.r;
const fn=n=>n<=2?100:n<=5?75:n<=7?50:n<=9?25:0;
const targets={1:9,2:7,3:5};
function damage(s,h,k,otherStars=0) {
  const empty=10-s.t-s.x-s.a;
  const fill=Math.min(empty,h);
  let t=s.t+fill,x=s.x,a=s.a;
  let remaining=Math.max(0,h-empty-k);
  const promote=Math.min(t,remaining);t-=promote;x+=promote;remaining-=promote;
  const mortal=Math.min(x,remaining,10-otherStars-a);x-=mortal;a+=mortal;
  return {t,x,a,r:s.r,terminal:a+otherStars>=10,filled:fill,promoted:promote};
}
function damageReference(s,h,k,otherStars=0) {
  const out={t:s.t,x:s.x,a:s.a,r:s.r}; let left=h;
  while(out.t+out.x+out.a<10 && left>0) {out.t++;left--;}
  left=Math.max(0,left-k);
  while(out.t>0 && left>0) {out.t--;out.x++;left--;}
  while(out.x>0 && left>0 && out.a+otherStars<10) {out.x--;out.a++;left--;}
  return out;
}
function exchange(post,tier,relieveStatus=false) {
  if(post.terminal || total(post)<10) return null;
  const target=targets[tier], fixed=post.x+post.a+tier+(relieveStatus?0:post.r);
  if(fixed>target) return null;
  let remove=total(post)+tier-target;
  const removeDamage=Math.min(post.t,remove);remove-=removeDamage;
  if(remove>0 && (!relieveStatus || remove>post.r)) return null;
  const out={t:post.t-removeDamage,x:post.x+tier,a:post.a,r:post.r-remove,tier};
  if(out.t+out.x+out.a>10) return null;
  return out;
}
// Independent fit check: enumerate all permitted remaining ordinary marks,
// retaining every prior injury and adding the full X cost.
function exchangeReference(post,tier,relieveStatus) {
  if(post.terminal || total(post)<10) return false;
  for(let t=0;t<=post.t;t++) {
    for(let r=relieveStatus?0:post.r;r<=post.r;r++) {
      if(t+post.x+tier+post.a+r===targets[tier] && t+post.x+tier+post.a<=10) return true;
    }
  }
  return false;
}
function resolve(s,{h,k,attribute,gate,relieveStatus=false,used=false,supported=true,alreadyDefeated=false,otherStars=0}) {
  const post=damage(s,h,k,otherStars);
  const threshold=Math.max(0,10-total(s))+attribute;
  const overwhelming=h>0 && h>=threshold;
  const options=[];
  if(!used && supported && !alreadyDefeated && !(gate&&overwhelming))
    for(const tier of [3,2,1]) {const q=exchange(post,tier,relieveStatus);if(q)options.push(q);}
  const result=options[0]||{t:post.t,x:post.x,a:post.a,r:post.r,tier:0};
  const defeated=alreadyDefeated||post.terminal||(gate&&overwhelming)||total(result)>=10;
  return {threshold,overwhelming,post,options,result,defeated,terminal:post.terminal,
    function:defeated?0:fn(total(result)),exchangeUsed:used||options.length>0};
}
const state=(t=0,x=0,r=0)=>({t,x,a:0,r});
const fixtures=[
  {name:'Fresh, threshold hit, no cancellation',s:state(),h:15,k:0,attribute:5},
  {name:'Eight temporary, original threshold example',s:state(8),h:8,k:0,attribute:6},
  {name:'Below threshold, forced injury exhausts exchange room',s:state(8),h:9,k:0,attribute:10, overrideX:2},
  {name:'Nine lasting injuries naturally prevent exchange',s:state(),h:19,k:0,attribute:5},
  {name:'Mortal threshold naturally prevents exchange',s:state(),h:20,k:0,attribute:5},
  {name:'High cancellation preserves exchange room',s:state(),h:20,k:10,attribute:5},
  {name:'Status pressure, no damage overflow',s:state(3,0,6),h:3,k:0,attribute:2},
  {name:'Status pressure can be relieved by supported consequence',s:state(3,0,6),h:3,k:0,attribute:2,relieveStatus:true},
  {name:'Terminal endpoint cannot be exchanged',s:state(),h:30,k:0,attribute:5},
  {name:'Combined Physical Mental terminal endpoint',s:state(),h:21,k:0,attribute:5,otherStars:9},
  {name:'Prior exchange already used',s:state(),h:15,k:0,attribute:5,used:true},
  {name:'No supported debilitating consequence',s:state(),h:15,k:0,attribute:5,supported:false},
  {name:'Previously resolved defeat cannot be reversed',s:state(10),h:1,k:1,attribute:5,alreadyDefeated:true},
].map(f=>{
  // Mixed old X example: eight total occupied, six temporary and two lasting.
  if(f.overrideX) f.s=state(8-f.overrideX,f.overrideX);
  return {...f,withGate:resolve(f.s,{...f,gate:true}),withoutGate:resolve(f.s,{...f,gate:false})};
});
eq(fixtures[0].withoutGate.result,{t:0,x:7,a:0,r:0,tier:2});
eq(fixtures[1].withoutGate.result,{t:2,x:7,a:0,r:0,tier:1});
eq(fixtures[2].withGate.overwhelming,false);eq(fixtures[2].withoutGate.options.length,0);
eq(fixtures[3].withoutGate.options.length,0);eq(fixtures[4].withoutGate.options.length,0);
eq(fixtures[5].withoutGate.result,{t:2,x:3,a:0,r:0,tier:3});
eq(fixtures[6].withGate.post.promoted,0);eq(fixtures[6].withoutGate.result,{t:2,x:1,a:0,r:6,tier:1});
for(const i of [8,9,10,11,12]) eq(fixtures[i].withoutGate.options.length,0);

let states=0,damageCases=0,fitCases=0,thresholdComparisons=0;
const counts={gateChangesReturn:0,gateAlreadyBlockedByInjuryOrStatus:0,belowThreshold:0,terminal:0,
  changedWithNoForcedXs:0,changedWithForcedXs:0,changedAt25:0,changedAt50:0,changedAt75:0};
for(let t=0;t<=9;t++)for(let x=0;x<=9-t;x++)for(let r=0;r<=9-t-x;r++) {
  const s=state(t,x,r);states++;
  for(let h=0;h<=35;h++)for(const k of [...Array(21).keys(),30,40]) {
    const post=damage(s,h,k),ref=damageReference(s,h,k);damageCases++;
    eq({t:post.t,x:post.x,a:post.a,r:post.r},ref);
    eq(post.r,s.r);eq(post.x+post.a>=s.x+s.a,true);
    for(const relief of [false,true]) {
      const options=[];
      for(const tier of [3,2,1]) {
        const out=exchange(post,tier,relief);fitCases++;
        eq(!!out,exchangeReference(post,tier,relief));
        if(out) {
          eq(total(out),targets[tier]);eq(out.x,post.x+tier);eq(out.a,post.a);
          eq(out.t<=post.t && out.r<=post.r,true);
          eq(out.r===post.r || relief,true);options.push(out);
        }
      }
      for(let attribute=1;attribute<=10;attribute++) {
        thresholdComparisons++;
        const overwhelming=h>=10-total(s)+attribute;
        if(post.terminal)counts.terminal++;
        if(!overwhelming) {counts.belowThreshold++;continue;}
        // Supported and unused; actual restrictions continue in either branch.
        if(!options.length) {counts.gateAlreadyBlockedByInjuryOrStatus++;continue;}
        counts.gateChangesReturn++;
        counts[post.promoted===0?'changedWithNoForcedXs':'changedWithForcedXs']++;
        counts['changedAt'+fn(total(options[0]))]++;
        eq(total(post)>=10,true);
        eq(total(options[0])<10,true);
      }
    }
  }
}
// Exact capped survival distribution; all further 01 continuations merge once
// they necessarily cancel all the finite overflow. No finite-chain truncation.
function survivalDistribution(raw,cap) {
  cap=Math.max(1,cap);const rating=Math.floor(raw*.98+1e-12),p=Array(cap+1).fill(0);
  const eff=d=>1+Math.floor(Math.max(0,rating-d)/10);
  p[0]=.01;
  for(let d=2;d<=99;d++)p[d<=rating?Math.min(cap,eff(d)):0]+=.01;
  function walk(offset,mass) {
    if(eff(1-offset)>=cap) {p[cap]+=mass;return;}
    for(let d=2;d<=100;d++)p[Math.min(cap,eff(1-offset-(100-d)))]+=mass/100;
    walk(offset+99,mass/100);
  }
  walk(0,.01);near(p.reduce((a,b)=>a+b,0),1);return {rating,p};
}
const probabilities=[];
for(const h of [14,15,19,20,25,30])for(const raw of [7,50.625,160,320]) {
  const {rating,p}=survivalDistribution(raw,Math.max(0,h-10));
  const row={startingLoad:0,incomingAfterDefense:h,attribute:5,rawSurvival:raw,survivalRating:rating,
    withGateReturnPct:0,withoutGateReturnPct:0,withoutGate25Pct:0,withoutGate50Pct:0,withoutGate75Pct:0};
  p.forEach((prob,k)=>{
    const yes=resolve(state(),{h,k,attribute:5,gate:true}),no=resolve(state(),{h,k,attribute:5,gate:false});
    row.withGateReturnPct+=100*prob*(yes.function>0);
    row.withoutGateReturnPct+=100*prob*(no.function>0);
    if(no.function>0)row['withoutGate'+no.function+'Pct']+=100*prob;
  });
  probabilities.push(row);
}
// Separate genuine hits preserve the shared one-use exchange flag.
const first=resolve(state(8),{h:4,k:0,attribute:6,gate:true});
const second=resolve(first.result,{h:4,k:0,attribute:6,gate:true,used:first.exchangeUsed});
eq(first.result,{t:0,x:5,a:0,r:0,tier:3});eq(second.function,25);eq(second.options.length,0);
const results={date:'2026-10-17',status:'comparison only; retained provisional rule unchanged',checks,states,
  damageCases,fitCases,thresholdComparisons,counts,fixtures,probabilities,split:[first,second],
  assumptions:{incoming:'actual ordinary damaging Effects after opposition/protection at target Scale',
    survival:'full applicable D1 cancellation against damage overflow only',
    scopes:'Physical and Mental ordinary damage, not Framework destruction or direct X purchases',
    matrix:'active pre-hit combined Load below ten; no initial asterisks; old Xs and separate ordinary statuses',
    statuses:'both unrelievable and expressly relievable fixtures; removal always requires actual supported cause relief',
    exchange:'unused, supported and accepted; choose highest available general Function; actual specific restrictions persist',
    off:'remove only overwhelming-defeat prohibition; do not undo earlier resolved defeat',
    exclusions:'early voluntary exchanges, spending/rerolls, 00 complications, full combat/campaign frequency',
    counts:'enumerated arithmetic cases, not population frequencies',
    probabilities:'conditional on stated incoming hit already surviving defense; no extra damage from undefined 00 consequences'}};
fs.writeFileSync(path.join(__dirname,'lens-overwhelming-updated-tracking-results-v0.1.json'),JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify({checks,states,damageCases,fitCases,thresholdComparisons,counts,
  fixtures:fixtures.map(f=>({name:f.name,s:f.s,h:f.h,k:f.k,attribute:f.attribute,post:f.withGate.post,
    threshold:f.withGate.threshold,withGateFunction:f.withGate.function,withoutGateFunction:f.withoutGate.function,
    withoutGateResult:f.withoutGate.result})),probabilities},null,2));
