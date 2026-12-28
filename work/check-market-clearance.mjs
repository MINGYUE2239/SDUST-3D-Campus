// Probe the actual street meshes at the shoulders and head, including
// hinged signs, scooters, awnings and the underpass. The 2D walkability
// check alone cannot see an overhanging element.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {levelAt} from './terrain.js';
import {storeWalk} from './market-doors.js';
import {fromFront,booth,gableRow,returnRow} from './market-plan.js';
const dir='../outputs/';
const d=JSON.parse(readFileSync('modeldata.json'));
const {objects,cast}=geometryIndex(false,readFileSync(dir+'北门小吃街.glb'));
const UP=new Vector3(0,1,0),problems=[],paths=[],groups=new Map();
const f=v=>Math.round(1000*v)/1000;
function nearby(x,z){
  const i=Math.floor(x/5)*5,j=Math.floor(z/5)*5,k=i+' '+j;
  if(!groups.has(k))groups.set(k,objects.filter(({box:b})=>b.min.x<i+5.1&&b.max.x>i-.1&&b.min.z<j+5.1&&b.max.z>j-.1));
  return groups.get(k)
}
let count=0;
function check(x,z,y,path){
  const origin=new Vector3(x,y+.222,z);
  const hit=cast(origin,UP,1.92-.222,nearby(x,z));
  count++;
  if(hit)problems.push({path,x:f(x),z:f(z),y:f(y),height:f(hit[1]+.222),object:hit[0]})
}
for(const [i,p] of d.street.paths.entries()){
  const start=count;
  for(let j=1;j<p.length;j++){
    const [a,b]=p[j-1],u=p[j][0]-a,v=p[j][1]-b,L=Math.hypot(u,v);
    if(L<.001)continue;
    const steps=Math.ceil(L/.123);
    for(let k=0;k<=steps;k++){
       const X=a+u*k/steps,Z=b+v*k/steps,y=levelAt(d,X,Z);
       for(let off of [-.19,0,.19])check(X-off*v/L,Z+off*u/L,y,i)
    }
  }
  paths.push({id:i,probes:count-start})
}
for(let [i,place] of d.places.entries())if(place.type==='小吃街'){
  const {x,z}=place,y=levelAt(d,x,z);
  check(x,z,y,'P'+i);
  for(let a=0;a<8;a++)check(x+.19*Math.cos(a*Math.PI/4),z+.19*Math.sin(a*Math.PI/4),y,'P'+i)
}
// Also check the lane right below the leading edge of the raised shutters
// wherever a pedestrian isn't already blocked by a signboard or scooter.
const {createCollision}=await import('./collision.js');
const {test}=createCollision(d);
const start=count;
for(let x=100.7;x<124.9;x+=.11){
   const z=-957.426+(x-100.7)*.0095;
   if(!test(x,z,.04))check(x,z,levelAt(d,x,z),'canopy')
}
const alongEaves=count-start;
assert(alongEaves>80);
const fronts=d.street.bays.filter(b=>b.row==='八号楼南面').slice(0,8);
const signs=[];let u=0;
for(const [i,q] of fronts.entries()){
   const t=u+q.width*.5;u+=q.width;
   const [x,z]=fromFront(t,4.391);
   const [X,Z]=fromFront(t,.46);
   const origin=new Vector3(x,levelAt(d,x,z)+1.71,z);
   const dirTo=new Vector3(X,i===5?3.434:4.986,Z).sub(origin);
   const hit=cast(origin,dirTo.clone().normalize(),dirTo.length(),objects);
   signs.push({name:q.name,clear:!hit,object:hit?.[0]})
}
// Viewpoints must see the named subject, including the upper edge of the
// sign. A standing person can fit under an awning and still not see it.
const views=[];
function sight(point,name,X,Y,Z){
 const q=d.places[point],src=new Vector3(q.x,levelAt(d,q.x,q.z)+1.77,q.z);
 const delta=new Vector3(X,Y,Z).sub(src),U=new Vector3(Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),-Math.cos(q.yaw)*Math.cos(q.pitch));
 const H=new Vector3(Math.cos(q.yaw),0,Math.sin(q.yaw)),V=H.clone().cross(U);
 const t=delta.dot(U)*Math.tan(q.fov*Math.PI/360);
 const nx=delta.dot(H)/(t*16/9),ny=delta.dot(V)/t;
 const obstacle=cast(src,delta.clone().normalize(),delta.length(),objects);
 const clear=!obstacle&&t>0&&Math.abs(nx)<1&&Math.abs(ny)<1;
 views.push({point,name,nx:f(nx),ny:f(ny),clear,obstacle:obstacle?.[0],distance:obstacle?.[1]})
}
let edge=0;
for(let [i,q] of fronts.entries()){
 const [x,z]=fromFront(edge+q.width/2,.515);
 edge+=q.width;
 if(i<2)continue;
 for(let h of i===5?[3.433,3.822]:[4.992,5.766]){
   sight((i===5||i===4)?197:i<4?198:203,q.name,x,h,z)
 }
}
const bend=d.street.kiosks.find(a=>a.row==='冰糖葫芦转角');
// Check the readable width of the entire inscription. Its centre can
// be clear while the edge of the next awning still hides two characters.
for(const h of [2.525,2.763,3.059])for(let du of [-1.203,-.936,-.39,0,.39,.936,1.203]){
  sight(206,bend.row,bend.start[0]+.246,h,bend.start[1]-bend.width*.5-du)
}
// The same camera should see the second face around the corner.
for(const h of [2.788,3.071])for(let du of [.3,1.57,2.83]){
  sight(206,bend.row+'南侧',bend.start[0]-du,h,bend.start[1]+.151)
}
// Sample the actual ink plane, not the front of the awning. A thick
// concrete fascia can erase half the lettering even with a clear walkway.
const doorChecks=[];
const west=d.street.bays.filter(q=>q.name&&q.row==='西列');
const doors=storeWalk(d.street);
for(const [i,b] of west.entries()){
 const q=doors.find(t=>t.name===b.name);
 const depth=({'友客':.446,'蜜雪冰城':.446,'阿水大杯茶':.479,'品奈眼镜':.49,'7-ELEVEN':.446,'温州眼镜':.461})[b.name]??.449;
 const rx=b.name==='7-ELEVEN'?.084:.26;
 for(const look of [-1.45,0,1.45]){
   const eye=new Vector3(q.x,levelAt(d,q.x,q.z)+1.77,q.z+look);
   for(const u of [-rx,0,rx])for(const h of b.name==='温州眼镜'?[2.597,2.732,2.898]:[3.41,3.69,3.92]){
     const goal=new Vector3(b.xz[0]-.036+depth+.006,h,b.xz[1]+b.width*u);
     const delta=goal.sub(eye),hit=cast(eye,delta.clone().normalize(),delta.length(),objects);
     doorChecks.push({name:b.name,look,u,h,clear:!hit,occluder:hit?.[0],distance:hit?.[1]})
   }
 }
}
// Check the sign plane of each relocated booth, including both edges.
const counterChecks=[];
for(const row of d.street.kiosks)for(const i of Object.keys(row.titles)){
 const b=booth(row,Number(i)),q=doors.find(o=>o.name===b.name),{x,z}=q;
 for(let j=0;j<8;j++)check(x+.201*Math.cos(j*Math.PI/4),z+.201*Math.sin(j*Math.PI/4),levelAt(d,x,z),q.name);
 if(row.row===bend.row)continue;
 const [depth,mid]=row.row==='巷中西窗'?[.178,2.821]:row.row===returnRow&&i>6?[.187,+i===7?2.921:3.011]:[.18,2.893];
 const eye=new Vector3(x,levelAt(d,x,z)+1.77,z);
 for(const y of [mid-.15,mid,mid+.15])for(const du of [-.39,0,.39]){
    const h=b.width*du,a=b.a,goal=new Vector3(b.xz[0]+h*Math.cos(a)+depth*Math.sin(a),y,b.xz[1]-h*Math.sin(a)+depth*Math.cos(a));
    const off=goal.sub(eye),hit=cast(eye,off.clone().normalize(),off.length(),objects);
    counterChecks.push({name:b.name,y,du,clear:!hit,occluder:hit?.[0],distance:hit?.[1]})
 }
}
// Check the actual sign plane at every new northern/return view, including
// the low signs through the parasol, stair canopy and overhead cables. Use
// the visible lettering region only (the Mango fragment sits at left).
const returnChecks=[];
const surfaces={
 '庆客隆':[.594,7.451,.371,0,.318],
 '京华眼镜':[.464,3.605,.29,.064], '幸运咖':[.473,3.599,.293,.039],
 '原浆啤酒':[.472,3.685,.302], '芒果（残字）':[.469,3.609,.133,-.213],
 '益禾堂':[.278,2.937,.257], '济南大包':[.27,2.941,.252],
 '悦强超市':[.27,2.969,.238], '好时光美食广场':[.388,3.416,.314],
 '可临宁':[.361,3.333,.342], '南京灌汤包':[.402,3.038,.251,-.159],
 '烧烤大排档':[.343,3.1,.244,.088]
};
for(const [name,[depth,y,r,centre=0,span=.151]] of Object.entries(surfaces)){
  const b=d.street.bays.find(t=>t.name===name),q=doors.find(t=>t.name===name);
  const {x,z}=q,origin=new Vector3(x,levelAt(d,x,z)+1.77,z);
  for(let j=0;j<8;j++)check(x+.204*Math.cos(j*Math.PI/4),z+.204*Math.sin(j*Math.PI/4),levelAt(d,x,z),name);
  for(const f of [-r,0,r])for(const dy of [-span,0,span]){
    const {a,xz,width}=b,h=(centre+f)*width;
    const delta=new Vector3(xz[0]+Math.cos(a)*h+Math.sin(a)*depth,y+dy,xz[1]-Math.sin(a)*h+Math.cos(a)*depth).sub(origin);
    const U=new Vector3(Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),-Math.cos(q.yaw)*Math.cos(q.pitch));
    const H=new Vector3(Math.cos(q.yaw),0,Math.sin(q.yaw)),V=H.clone().cross(U);
    const t=delta.dot(U)*Math.tan(q.fov*Math.PI/360);
    const hit=cast(origin,delta.clone().normalize(),delta.length(),objects);
    const inFrame=t>0&&Math.abs(delta.dot(H))<t*16/9&&Math.abs(delta.dot(V))<t;
    returnChecks.push({name,f,dy,inFrame,clear:!hit&&inFrame,occluder:hit?.[0],distance:hit?.[1]});
  }
}
// Some sign/counter checks already run from the aisle, in addition to
// the per-camera walk. Keep these aligned with the registry.
const sampled=new Set([...returnChecks,...doorChecks,...counterChecks,...signs].map(x=>x.name));
sampled.add('冰糖葫芦'); // Both faces exercised from P206 above.
assert.deepEqual([...sampled].sort(),doors.map(q=>q.name).sort());
const summary={views,doorChecks,counterChecks,returnChecks,probes:count,pathCount:paths.length,paths,alongEaves,probeWidth:.38,probeHeight:1.92,problems,signs};
writeFileSync(dir+'小吃街净空检查.json',JSON.stringify(summary,null,2)+'\n');
console.log({blockedViews:views.filter(v=>!v.clear),count,alongEaves,hits:problems.length,examples:problems.slice(0,3),signs:signs.filter(v=>!v.clear)});
console.log('West lettering',doorChecks.length,'obstructions',doorChecks.filter(a=>!a.clear).slice(0,4));
console.log('Counter lettering',counterChecks.length,'obstructions',counterChecks.filter(a=>!a.clear).slice(0,8));
console.log('Return street lettering',returnChecks.length,'obstructions',returnChecks.filter(a=>!a.clear).slice(0,5));
assert(returnChecks.length===108&&returnChecks.every(a=>a.clear),'Obstructed return sign');
assert(counterChecks.length===135&&counterChecks.every(a=>a.clear),'Obstructed serving window sign');
assert(doorChecks.length===324&&doorChecks.every(a=>a.clear),'Obstructed west fascia');
assert.equal(problems.length,0,'Street obstacle in walking space');
assert(signs.length===8&&signs.every(a=>a.clear),'Fascia blocked from lane centre');
assert(views.length===39&&views.every(v=>v.clear),'Named shop not visible from its main camera');
