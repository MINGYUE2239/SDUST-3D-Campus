// Test live browser geometry, including every instanced fitting. Do not
// silently read a previous campus export when building the library alone.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync as unpack} from 'node:zlib';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {walkHall} from './hall-walk.js';
import {stairPath,eastPath,sidePath,wingPath} from './hall-section.js';
const plan=JSON.parse(unpack(read('.cache/plan.gz'))),walk=walkHall(plan);
const {objects,cast}=geometryIndex(false,unpack(read('.cache/hall.gz')),plan.fittings);
const err={},groups=[],down=new Vector3(0,-1,0),up=new Vector3(0,1,0);
let rays=0,samples=0,minHeight=Infinity;
const eye=(x,y,z)=>new Vector3(x,y+1.77,z-433);
function issue(type,p,hit){
  const label=type+' / '+(hit?.[0]||'空');
  const item=err[label]??={n:0,examples:[]};
  if(++item.n<=2)item.examples.push([p.toArray().map(x=>+x.toFixed(3)),hit])
}
function around(p,r){return objects.filter(o=>o.box.distanceToPoint(p)<r)}
function probe(p,v,r,parts){rays++;return cast(p,v,r,parts,true)}
function body(p,name,parts){
  samples++;
  const below=probe(p,down,2.148,parts);
  const obstruction=probe(p,up,.25,parts);
  if(obstruction)issue(name+' 上方',p,obstruction);
  // The navigation profile is a continuous interpolation of each riser.
  if(!below||below[1]<1.577||below[1]>1.971)issue(name+' 足下',p,below);
}
function route(f,points,title){
  let [x,z]=points[0],s=walk.spotAt({f,x,z});
  assert(s,title+' 起点 '+[x,z]);
  let prev=eye(x,s.y,z);
  const n0=samples;
  for(const [u,v] of points.slice(1)){
    const dist=Math.hypot(u-x,v-z),count=Math.ceil(dist/.118);
    if(!count)continue;
    const near=around(prev,dist*1.23+3.63);
    for(let j=1;j<=count;j++){
      const a=x+(u-x)*j/count,b=z+(v-z)*j/count;
      s=walk.move(s,a,b);assert(s,title+' '+[a,b]);
      const p=eye(a,s.y,b);
      for(let side of [-.203,0,.203]){
        const across=new Vector3(side*(v-z)/dist,0,-side*(u-x)/dist);
        const r=p.clone().add(across);
        body(r,title,near);
        if(side===0){
          const cap=probe(r,up,5.231,near);
          if(cap)minHeight=Math.min(minHeight,cap[1]+1.77);
        }
        const d=p.clone().sub(prev),len=d.length();d.normalize();
        for(let height of [.356,1.125,1.751]){
          const start=prev.clone().add(across).addScaledVector(up,height-1.77).addScaledVector(d,-.084);
          const hit=probe(start,d,len+.087,near);
          if(hit)issue(title+' 通道',r,hit);
        }
      }
      prev=p
    }
    x=u;z=v;
  }
  groups.push([title,samples-n0]);
  return s
}
for(let i=1;i<=7;i++){
 const points=stairPath(i),s=route(i,points,i+'F 上行');assert.equal(s.f,i+1);
 const t=route(i+1,points.reverse(),(i+1)+'F 下行');assert.equal(t.f,i)
}
for(const [title,p] of [['东厅',eastPath()],['西侧折梯',sidePath(-1)],['东侧折梯',sidePath(1)]])
for(const [i,points] of [[1,p],[2,p.slice().reverse()]]){
  const s=route(i,points,title+(i===1?'上行':'下行'));
  assert.equal(s.f,3-i)
}
for(let i of [2,3]){
  const p=wingPath(-1),s=route(i,i===2?p:p.reverse(),i===2?'中庭西侧上行':'中庭西侧下行');
  assert.equal(s.f,5-i)
}
for(const q of plan.spots){
  const r=walk.spotAt(q);assert(r,q.id);
  const p=eye(q.x,r.y,q.z),v=new Vector3(Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),-Math.cos(q.yaw)*Math.cos(q.pitch));
  const near=around(p,3.2);
  body(p,q.name,near);
  const hit=probe(p,v,.46,near);if(hit)issue(q.name+' 视线',p,hit);
  if(q.plate){
    const {x,y,z,pitch,yaw}=q.plate;
    const aligned=new Vector3(x,y,z);
    const hit=probe(aligned,new Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)),.317,around(aligned,2.17));
    if(hit)issue(q.name+' 比对视线',aligned,hit)
  }
}
const result={samples,rays,minHeight:+minHeight.toFixed(3),stops:plan.spots.length,groups,err};
write('../outputs/馆内净空检查.json',JSON.stringify(result,null,2));
console.log({samples,rays,minHeight:result.minHeight,stops:plan.spots.length,paths:groups.length,errors:Object.keys(err).length});
for(let [label,row] of Object.entries(err))console.log(label,row.n,JSON.stringify(row.examples[0]));
assert.equal(Object.keys(err).length,0);
