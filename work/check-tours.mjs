// Test the exact camera trajectory on every named walking tour. Cast short
// swept segments at eye level using the GLB, independently of path planning.
import {Vector3} from 'three';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {excursions,walkCurve} from './excursions.js';
import {createCollision} from './collision.js';
import {geometryIndex} from './optical.mjs';
const data=JSON.parse(readFileSync('modeldata.json'));
// Keep the final view connected after moving a photo-matched camera.
for(const trip of excursions(data).slice(20)){
  assert(trip.target===data.places[trip.dest]&&trip.target,trip.name+' did not finish at its destination')
}
const {test}=createCollision(data),{objects,cast}=geometryIndex(),size=16;
const map=new Map(),B=Math.floor;
const cell=(x,z)=>B(x/size)+B(z/size)*1024;
const relevant=objects.filter(({model})=>!model.name.startsWith('proto_lib')&&!model.name.startsWith('图书馆室内／'));
const index=p=>{
 const k=cell(p.x,p.z);
 if(!map.has(k)){
   const x=B(p.x/size)*size,z=B(p.z/size)*size;
   const candidates=relevant.filter(({box:b})=>b.min.x<=x+size+1&&b.max.x>=x-1&&b.min.z<=z+size+1&&b.max.z>=z-1);
   map.set(k,candidates)
 }
 return map.get(k)
};
const paths=[],r=(v,n=3)=>+v.toFixed(n),pos=q=>new Vector3(q.x,q.y,q.z);
for(const tour of excursions(data)){
 const c=walkCurve(tour.line,data,test,!tour.id);
 const n=Math.ceil(c.length/.424),hits=[];
 let before=pos(c.pose(0));
 for(let j=1;j<=n;j++){
   const after=pos(c.pose(j*c.length/n)),dir=after.clone().sub(before),len=dir.length();
   if(len>1e-5){
     dir.normalize();
     const src=before.clone().addScaledVector(dir,-.071);
     const options=index(before);
     const hit=cast(src,dir,len+.079,options,true);
     if(hit){
       const pt=src.addScaledVector(dir,hit[1]);
       hits.push({at:r(c.length*(j-1)/n+hit[1]-.071),object:hit[0],p:pt.toArray().map(a=>r(a)),
         placement:hit[2].map(x=>r(x))})
     }
   }
   before=after
 }
 paths.push({id:tour.id,name:tour.name,length:r(c.length),segments:n,hits});
 if(hits.length)console.log(tour.id,tour.name,hits.length,[...new Set(hits.map(h=>h.object))])
}
const summary={metres:r(paths.reduce((r,d)=>r+d.length,0)),tours:paths.length,segments:paths.reduce((r,d)=>r+d.segments,0),intersections:paths.reduce((r,d)=>r+d.hits.length,0)};
console.log(summary);writeFileSync('../outputs/漫游路线视线检查.json',JSON.stringify({...summary,paths},null,2)+'\n');
assert.equal(paths.length,30);
assert.deepEqual(paths.slice(19).map(p=>p.name),['踏石入红亭','从北门到小吃街','小吃街两侧店铺','横街到八号楼西墙','后巷到长生美食城','北门过街看横街','八号楼到九号楼','后巷穿过连棚','沿公寓北行','从后巷东口到济南大包','从美食城回到街角']);
assert.equal(summary.intersections,0,'Eye-level collision on automatic walk');
