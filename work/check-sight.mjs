// Optical tests on the exported triangles, independent of the route graph.
// A camera can clear a bounding polygon and still be behind a pier or a lamp.
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {levelAt} from './terrain.js';
const d=JSON.parse(readFileSync('modeldata.json'));
const scanAll=process.argv.includes('--full');
const {objects,cast:shoot}=geometryIndex(scanAll);
let candidates;
const cast=(o,d,h)=>shoot(o,d,h,candidates);
const {sin,cos,hypot}=Math;
const doors=d.buildings.filter(q=>q.door);
const errors=[],flagged=[];
let rays=0,wideRays=0;
const edgeChecks=[],floors=[];
for(const q of d.places){
 const {x,z,yaw,pitch,name}=q,o=new Vector3(x,levelAt(d,x,z)+1.77,z),door=doors.find(b=>b.tags.name===name||name==='GB3'&&b.tags.name.startsWith('B3 '));
 const len=door?hypot(x-door.door[0],z-door.door[1])-2.21:1.91;
 const limit=Math.max(len,3.86)+.001;
 candidates=scanAll?objects:objects.filter(t=>t.box.distanceToPoint(o)<=limit);
 const under=cast(o,new Vector3(0,-1,0),3.86);
 floors.push({name,under,delta:under?+(1.77-under[1]).toFixed(3):null});
 const blocked=[];
 for(const [dx,dy] of [[0,0],[.08,0],[-.08,0],[0,-.105],[0,.079]]){
   const a=yaw+dx,t=pitch+dy;
   const b=cast(o,new Vector3(sin(a)*cos(t),sin(t),-cos(a)*cos(t)),len);rays++;
   if(b)blocked.push([dx,dy,...b]);
 }
 // The wider fan samples the first few metres on both sides. Near
 // railings and foreground shrubs are logged separately from a blocked
 // centre or a front door. At 1.77 m the shallow lower rays miss the path.
 const edge=[];
 for(const dx of [-.65,-.49,-.33,-.18,0,.18,.33,.49,.65]){
   for(const dy of [-.14,.014,.21]){
     const a=yaw+dx,t=Math.max(-.18,pitch+dy);
     const h=cast(o,new Vector3(sin(a)*cos(t),sin(t),-cos(a)*cos(t)),3.86);wideRays++;
     if(h)edge.push({dx,dy,hit:h[0],distance:h[1]})
   }
 }
 if(edge.length)edgeChecks.push({name,count:edge.length,edge});
 if(blocked.length){
  flagged.push([name,blocked.length,blocked[0]]);
  if(blocked.length>=3||blocked[0][0]===0&&blocked[0][1]===0)errors.push(name)
 }
}
const uneven=floors.filter(f=>!f.under||Math.abs(f.delta)>.055);
const heightSamples=floors.map(f=>Math.abs(f.delta)).sort((a,b)=>a-b);
const underfoot={median:heightSamples[heightSamples.length>>1],p90:heightSamples[Math.ceil(heightSamples.length*.9)-1],max:heightSamples.at(-1)};
console.log({uneven,underfoot});
const summary={underfoot,views:d.places.length,doors:doors.length,rays,flagged,wideRays};
writeFileSync(process.env.SIGHT_REPORT||'../outputs/视线检查.json',JSON.stringify({...summary,edgeChecks,errors,floors,uneven},null,2));
console.log({...summary,edge:edgeChecks.map(q=>[q.name,q.count,q.edge[0].hit])});
assert.deepEqual(errors,[],'Near-field obstruction or blocked entrance');
assert.deepEqual(uneven,[],'Eye displacement relative to model ground');
