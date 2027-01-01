// Reachability over the actual seat-selection rules, not just counts.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {walkHall} from './hall-walk.js';
import {pathfinder} from './hall-path.js';
import {landingFor} from './hall-section.js';
import {seatFinder,beside,cabinPoint,carAt} from './hall-actions.js';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const w=walkHall(plan),navigate=pathfinder(w),find=seatFinder(plan);
const {cos,sin,PI,abs,hypot,round}=Math;
const brief=n=>round(n*1000)/1000;
const errors=[],check=(ok,msg)=>{if(!ok)errors.push(msg)};
const spots=plan.amenities;
const counts={};
const groups=Object.groupBy(plan.lifts,q=>q.id);
let links=0;
for(const [id,items] of Object.entries(groups)){
  const start=id.startsWith('n')?1:id.startsWith('sw')?2:3;
  assert.deepEqual(items.map(item=>item.f),Array.from({length:9-start},(_,i)=>start+i));
  for(const a of items){
    const door=cabinPoint(a,0,1.107);
    check(navigate.connect(landingFor(a.f),door),'Unreachable car '+a.f+id);
    for(const b of items){
      if(a===b)continue;
      let valid=true;
      for(let u of [-.522,0,.522])for(let depth of [-1.908,-1.466,-.983]){
        const q=cabinPoint(a,u,depth);
        valid&&=!!w.spotAt(q)&&!!w.spotAt({...q,f:b.f})&&carAt(plan,b.f,q.x,q.z)?.id===id
      }
      check(valid,'Car registration '+id+' '+a.f+'→'+b.f);links++
    }
  }
}
check(plan.washrooms.filter(q=>q.type==='a').length===6,'Expected accessible bays on 4, 5, 8');
for(const q of plan.washrooms){
  check(q.type!=='a'||[4,5,8].includes(q.f),'Service location '+q.id);
  const start=cabinPoint(q,q.entrance,1.041),goal=cabinPoint(q,q.entrance,-.739);
  check(!!navigate.connect(start,goal),'No path through '+q.id)
}
const matches={crescent:'弧形沙发',ottoman:'独立脚凳',pod:'软垫椅','aud-seat':'报告厅座椅',swivel:'带轮会议椅','cinema-seat':'放映室双人沙发','bench-west':'休闲沙发',stool:'高脚凳','desk-7':'绿色阅读椅'};
const unique=new Set();
for(const q of plan.spots)check(w.current(q.f,q.x,q.z)===q.name,'Mislabelled reference '+q.id);
for(const q of spots){
  check(!unique.has(q.id),'Duplicate ID '+q.id);unique.add(q.id);
  const a=w.spotAt(q);
  check(!!a&&!!navigate.connect(landingFor(q.f),q),'Blocked stop '+q.id);
  const zone=w.current(q.f,q.x,q.z);
  if(/^(wc|lift)-/.test(q.id))check(zone===q.name,'Landing label '+q.id);
  if(q.id.startsWith('wash-'))check(q.name.endsWith(zone),'Bathroom label '+q.id);
  if(q.id.startsWith('cab-'))check(zone==='东北电梯','Car label '+q.id);
  if(['crescent','pod','ottoman','blue'].includes(q.id))check(zone==='冥想空间','Meditation label '+q.id);
  if(q.type==='座椅'){
    const seat=a&&find(q.f,q.x,q.z,q.yaw,a.y);
    check(seat&&(!matches[q.id]||seat[5]===matches[q.id]),'Chair selection '+q.id+' '+seat?.[5])
  }
}
const seats=plan.seats,index=new Map(seats.map((s,i)=>[s,i])),seen=new Set(),arrivals=[];
const neighbours=seats.map(s=>[-1,1].map(sign=>index.get(beside(plan,s,sign))).filter(i=>i!==undefined));
function register(i,at){
  const queue=[i],start=seen.size;
  while(queue.length){
    const k=queue.pop();if(seen.has(k))continue;
    seen.add(k);queue.push(...neighbours[k])
  }
  arrivals.push([i,...at.map(brief),seen.size-start])
}
function test(i,expensive=false){
  const q=seats[i],[f,x,z,yaw]=q;
  const dirs=expensive?Array.from({length:36},(_,i)=>i*PI/18):[0,8,4,-4,2,-2,6,-6,1,-1,3,-3,5,-5,7,-7].map(n=>n*PI/8);
  const steps=expensive?[.533,.619,.702,.821,.943,1.048,1.14,1.217,1.304]:[.793,1.079,.521,1.268,.886];
  for(const r of steps)for(const t of dirs){
    const b=yaw+t,u=x+sin(b)*r,v=z-cos(b)*r;
    const a={x:u,z:v,f},st=w.spotAt(a);
    if(!st||st.ramp||find(f,u,v,b+PI,st.y)!==q)continue;
    const path=navigate.connect(landingFor(f),a);
    if(!path)continue;
    register(i,[u,v,b+PI,path.length]);return
  }
}
for(const [i,q] of seats.entries()){
  const name=q[5];counts[name]=(counts[name]||0)+1;
  if(!seen.has(i))test(i);
  if(i%1000===0)console.log('checked',i,'reachable so far',seen.size)
}
for(const [i] of seats.entries())if(!seen.has(i))test(i,true);
const missing=seats.filter((_,i)=>!seen.has(i));
if(missing.length)errors.push('No walk-in approach to '+missing.length+' seats');
// Validate every chair-to-lamp assignment in the light's local frame.
const fixtures=new Set(),lampSeats=seats.filter(q=>q[6]);
for(const [f,x,z,yaw,,label,[u,v,a,half]] of lampSeats){
  const offset=(x-u)*cos(a)-(z-v)*sin(a),depth=(x-u)*sin(a)+(z-v)*cos(a);
  check(abs(offset)<.035&&depth>.526&&depth<.81&&cos(a+yaw)>.99&&half>.365,'Misaligned '+label+' '+[f,x,z]);
  const key=[f,u,v,brief(sin(a)),brief(cos(a))].join(',');
  check(!fixtures.has(key),'Shared light '+key);fixtures.add(key)
}
check(fixtures.size===plan.stats['独立阅读灯']&&fixtures.size>0,'Missing lamps');
const report={seats:seats.length,reachable:seen.size,readingLights:fixtures.size,approaches:arrivals.length,counts,
  stopCount:spots.length,roomLabels:plan.spots.length,openStalls:plan.cubicles.length,shaftCount:Object.keys(groups).length,landings:plan.lifts.length,
  floorPairs:links,washrooms:plan.washrooms.length,mirrors:plan.mirrors.length,errors};
console.log(report);
write('../outputs/室内设施通达检查.json',JSON.stringify({...report,missing,arrivals},null,1));
if(missing.length)console.log(missing.slice(0,8));
assert.deepEqual(errors,[]);
