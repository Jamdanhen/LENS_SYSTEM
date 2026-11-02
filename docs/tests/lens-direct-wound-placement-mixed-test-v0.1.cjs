"use strict";
// October 26 candidate diagnostic. No adoption; no removed defeat cutoff.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
let checks=0;
function eq(a,b){assert.deepEqual(a,b);checks++;}
const occupancy=s=>s.t+s.x+s.a;
const marks=s=>({t:s.t,x:s.x,a:s.a,r:s.r});
const start=(t=0,x=0,a=0,r=0,other=0)=>({t,x,a,r,other});

function resolve(s,ordinary,direct,cancellation){
  let out={...s};
  const empty=10-occupancy(s), filled=Math.min(empty,ordinary);
  out.t+=filled;
  const overflow=ordinary-filled;
  const rollNeeded=overflow>0||direct>=5;
  const effectiveCancellation=rollNeeded?cancellation:0;
  const cancelOrdinary=Math.min(overflow,effectiveCancellation);
  const cancelDirect=Math.min(direct,Math.max(0,effectiveCancellation-cancelOrdinary));
  const survivingOverflow=overflow-cancelOrdinary;
  const directRemaining=direct-cancelDirect;
  const purchases=Math.floor(directRemaining/5),remainder=directRemaining%5;
  let trigger=false,ordinaryApplied=0,directApplied=0;
  const terminal=()=>out.a+out.other>=10;
  function step(isDirect){
    if(terminal())return false;
    const beforeX=out.x;
    if(isDirect&&occupancy(out)<10)out.x++;
    else if(out.t>0){out.t--;out.x++;}
    else if(out.x>0){out.x--;out.a++;}
    else throw new Error('No eligible damage mark before terminal endpoint');
    if(out.x===10&&beforeX<10)trigger=true;
    return true;
  }
  for(let i=0;i<survivingOverflow;i++){if(!step(false))break;ordinaryApplied++;}
  const ordinaryStage=marks(out);
  for(let i=0;i<purchases;i++){if(!step(true))break;directApplied++;}
  return {out:marks(out),ordinaryStage,filled,overflow,cancelOrdinary,cancelDirect,
    survivingOverflow,directRemaining,purchases,remainder,rollNeeded,
    ordinaryApplied,directApplied,terminal:terminal(),trigger,
    newMortalSeverity:out.a>s.a,combinedLoad:occupancy(out)+out.r};
}

// Independent box-list reference: cancellation tokens delete ordinary-overflow
// tokens first, then direct-allocation tokens; each five remaining tokens buys
// one placement. No arithmetic batch promotions are used.
function reference(s,ordinary,direct,cancellation){
  const boxes=[...Array(s.t).fill(1),...Array(s.x).fill(2),...Array(s.a).fill(3)];
  while(boxes.length<10)boxes.push(0);
  let left=ordinary;
  while(left>0&&boxes.includes(0)){boxes[boxes.indexOf(0)]=1;left--;}
  const queue=[...Array(left).fill('ordinary'),...Array(direct).fill('direct')];
  queue.splice(0,cancellation);
  const count=n=>boxes.filter(v=>v===n).length;
  const finish=()=>({t:count(1),x:count(2),a:count(3),r:s.r});
  const terminal=()=>count(3)+s.other>=10;
  const deepen=()=>{const p=boxes.indexOf(1)>=0?boxes.indexOf(1):boxes.indexOf(2);boxes[p]++;};
  for(const token of queue){if(token!=='ordinary')break;if(terminal())break;deepen();}
  const ordinaryStage=finish();
  let budget=queue.filter(v=>v==='direct').length;
  while(budget>=5&&!terminal()){
    budget-=5;
    const blank=boxes.indexOf(0);
    if(blank>=0)boxes[blank]=2;else deepen();
  }
  return {out:finish(),ordinaryStage,terminal:terminal()};
}

// Independent accepted ordinary calculation, with no direct allocation.
function ordinaryReference(s,h,k){
  const fill=Math.min(h,10-occupancy(s));
  let t=s.t+fill,x=s.x,a=s.a,n=Math.max(0,h-fill-k);
  const toX=Math.min(t,n);t-=toX;x+=toX;n-=toX;
  const toStar=Math.min(x,n,10-s.other-a);x-=toStar;a+=toStar;
  return {t,x,a,r:s.r};
}
const fixtures=[
  {name:'Six minus three fails without fallback',s:start(),ordinary:0,direct:6,k:3,expected:{t:0,x:0,a:0,r:0}},
  {name:'Direct purchase below cost needs no survival roll',s:start(),ordinary:0,direct:4,k:0,expected:{t:0,x:0,a:0,r:0}},
  {name:'Empty box receives an X',s:start(8),ordinary:0,direct:5,k:0,expected:{t:8,x:1,a:0,r:0}},
  {name:'One empty then one slash promoted',s:start(7,2),ordinary:0,direct:10,k:0,expected:{t:6,x:4,a:0,r:0}},
  {name:'Full temporary track',s:start(10),ordinary:0,direct:10,k:0,expected:{t:8,x:2,a:0,r:0}},
  {name:'New tenth X then mortal severity',s:start(0,9),ordinary:0,direct:10,k:0,expected:{t:0,x:9,a:1,r:0}},
  {name:'Full lasting track, proposed mortal extension',s:start(0,10),ordinary:0,direct:5,k:0,expected:{t:0,x:9,a:1,r:0}},
  {name:'Full lasting track, failed purchase',s:start(0,10),ordinary:0,direct:6,k:3,expected:{t:0,x:10,a:0,r:0}},
  {name:'Mixed fresh target, no overflow',s:start(),ordinary:3,direct:7,k:2,expected:{t:3,x:1,a:0,r:0}},
  {name:'Mixed ordinary remains when direct fails',s:start(),ordinary:3,direct:6,k:3,expected:{t:3,x:0,a:0,r:0}},
  {name:'Shared cancellation crosses allocations',s:start(8),ordinary:4,direct:7,k:3,expected:{t:9,x:1,a:0,r:0}},
  {name:'Ordinary injury then direct injury',s:start(8),ordinary:4,direct:5,k:1,expected:{t:8,x:2,a:0,r:0}},
  {name:'Separate restraint persists',s:start(6,0,0,3),ordinary:1,direct:7,k:2,expected:{t:7,x:1,a:0,r:3}},
  {name:'Combined terminal endpoint stops further purchases',s:start(0,3,7,0,2),ordinary:0,direct:10,k:0,expected:{t:0,x:2,a:8,r:0}},
  {name:'Ordinary terminal endpoint stops direct allocation',s:start(),ordinary:30,direct:10,k:0,expected:{t:0,x:0,a:10,r:0}},
  {name:'One large direct event can reach endpoint',s:start(),ordinary:0,direct:100,k:0,expected:{t:0,x:0,a:10,r:0}},
].map(f=>{const result=resolve(f.s,f.ordinary,f.direct,f.k);eq(result.out,f.expected);return {...f,result};});
eq(fixtures[1].result.rollNeeded,false);
eq(fixtures[5].result.trigger,true);eq(fixtures[5].result.newMortalSeverity,true);
eq(fixtures[7].result.trigger,false);eq(fixtures[7].result.newMortalSeverity,false);
eq(fixtures[10].result.cancelOrdinary,2);eq(fixtures[10].result.cancelDirect,1);
eq(fixtures[10].result.remainder,1);
eq(fixtures[13].result.directApplied,1);eq(fixtures[13].result.terminal,true);
eq(fixtures[14].result.directApplied,0);eq(fixtures[14].result.terminal,true);

const states=[start(),start(8),start(5,3),start(7,2),start(10),start(0,9),start(1,9),
  start(0,10),start(0,7,3),start(0,3,7,0,2),start(6,0,0,3)];
let cases=0;
for(const s of states)for(let ordinary=0;ordinary<=12;ordinary++)
for(let direct=0;direct<=12;direct++)for(let k=0;k<=12;k++){
  const r=resolve(s,ordinary,direct,k),ref=reference(s,ordinary,direct,k);cases++;
  eq(r.out,ref.out);eq(r.ordinaryStage,ref.ordinaryStage);eq(r.terminal,ref.terminal);
  eq(r.ordinaryStage,ordinaryReference(s,ordinary,k));
  eq(r.cancelOrdinary+r.cancelDirect<=k,true);
  eq(r.filled+r.cancelOrdinary+r.survivingOverflow,ordinary);
  eq(r.cancelDirect+5*r.purchases+r.remainder,direct);
  eq(r.out.r,s.r);eq(occupancy(r.out)<=10,true);eq(r.out.a+s.other<=10,true);
  eq(r.out.x+r.out.a>=s.x+s.a,true);eq(occupancy(r.out)>=occupancy(s),true);
  eq(r.out.a>=s.a,true);
  if(direct===0)eq(r.out,ordinaryReference(s,ordinary,k));
  if(ordinary===0&&direct-k<5)eq(r.out,marks(s));
}
// No forced-wound removal through a later eligible exchange in one mixed fixture:
// 8 slashes + A4/D5, K1 => 8 slashes/2Xs; two-X exchange => 3 slashes/4Xs (Load7).
const mixed=fixtures[11].result.out;
eq(mixed,{t:8,x:2,a:0,r:0});
const afterExchange={t:7-(mixed.x+2),x:mixed.x+2,a:mixed.a,r:mixed.r};
eq(afterExchange,{t:3,x:4,a:0,r:0});
const report={date:'2026-10-26',status:'tested complete candidate; not adopted',checks,cases,
  fixtures,exchangeExample:{before:mixed,after:afterExchange},
  scope:'one permitted Physical or Mental damaging application at target Scale; ordinary/direct allocations committed before one survival result',
  candidate:'five Effects per direct placement; ordinary overflow cancellation first; residual cancellation against direct allocation; ordinary escalation before direct placements',
  extensions:'empty-to-X; otherwise slash-to-X; otherwise X-to-asterisk; no fallback or second roll',
  exclusions:'no balance simulation, no cross-locus attack permission, no automatic incapacitating Condition, no change to stabilization/recovery or removed defeat threshold',
  fileProtection:'October 17 script and results preserved unchanged'};
fs.writeFileSync(path.join(__dirname,'lens-direct-wound-placement-mixed-results-v0.1.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({checks,cases,fixtures:fixtures.map(f=>({name:f.name,start:f.s,ordinary:f.ordinary,direct:f.direct,cancellation:f.k,result:f.result}))},null,2));
