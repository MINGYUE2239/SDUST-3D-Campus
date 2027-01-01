// Check the seated camera against final geometry, independently of walk
// clearance. Slopes in the auditorium and curved sofas use local seat poses.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import assert from 'node:assert/strict';
import {gunzipSync as unpack} from 'node:zlib';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {beside} from './hall-actions.js';
const plan=JSON.parse(unpack(read('.cache/plan.gz')));
const {cast,objects}=geometryIndex(false,unpack(read('.cache/hall.gz')),plan.fittings);
const boxes=new Map(),{sin,cos}=Math,id=(x,y,z)=>Math.floor(x)*0x10000+Math.floor(y)*256+Math.floor(z);
const cell=v=>v/3;
const pos=([f,x,z,yaw,h])=>new Vector3(x,plan.levels[f]+h,z-433);
for(const obj of objects){
 const l=obj.box.min,r=obj.box.max;
 for(let x=Math.floor(cell(l.x-.72));x<=cell(r.x+.72);x++)
 for(let y=Math.floor(cell(l.y-.72));y<=cell(r.y+.72);y++)
 for(let z=Math.floor(cell(l.z-.72));z<=cell(r.z+.72);z++){
   const n=id(x,y,z);
   if(!boxes.has(n))boxes.set(n,[]);
   boxes.get(n).push(obj)
 }
}
const bad=[],counts={},rows=new Set(),links=new Map();
let rays=0;
for(const [index,q] of plan.seats.entries()){
 const [f,x,z,yaw,h,label]=q,p=pos(q),bin=boxes.get(id(cell(p.x),cell(p.y),cell(p.z)))||[];
 const pitch=/沙发|长椅|报告厅|脚凳/.test(label)?-.095:-.279;
 const near=bin.filter(v=>v.box.distanceToPoint(p)<1.15);
 function probe(start,dir,d,reason){
   const hit=cast(start,dir,d,near,true);rays++;
   if(hit){bad.push({index,q,reason,hit});counts[reason]=(counts[reason]||0)+1}
 }
 for(const dx of [-.11,0,.11]){
   const start=p.clone().add(new Vector3(cos(yaw)*dx,0,sin(yaw)*dx));
   const forward=new Vector3(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch));
   probe(start,forward,.32,'坐姿向前');
   probe(start,new Vector3(0,1,0),.147,'头顶');
   probe(start,new Vector3(0,-1,0),.17,'下颌');
   probe(start.clone().addScaledVector(forward,.21),forward.clone().negate(),.31,'靠背净空');
 }
 for(const side of [-1,1]){
   const other=beside(plan,q,side);if(!other)continue;
   const n=plan.seats.indexOf(other),pair=[index,n].sort((a,b)=>a-b).join(':');
   links.set(index+':'+n,side);
   if(rows.has(pair))continue;
   rows.add(pair);
   const direction=pos(other).sub(p),d=direction.length();
   for(const h of [-.1,0,.1])probe(p.clone().add(new Vector3(0,h,0)),direction.normalize(),d,'换座路线')
 }
}
const asymmetric=[];
for(const [pair,s] of links){
 const [a,b]=pair.split(':');
 if(links.get(b+':'+a)!==-s)asymmetric.push(pair)
}
const result={seats:plan.seats.length,seatPairs:rows.size,asymmetric:asymmetric.length,rays,issues:bad.length,counts};
console.log(result);
write('../outputs/坐姿视线检查.json',JSON.stringify({...result,asymmetricPairs:asymmetric,failures:bad},null,2));
assert.equal(result.issues,0);assert.equal(result.asymmetric,0);
