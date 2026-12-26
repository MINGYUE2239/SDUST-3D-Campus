// Compare height under the eye with the first actual triangle under it.
// Art, walls and planters are included so an accidental collision is visible.
import {readFileSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {levelAt} from './terrain.js';
import assert from 'node:assert/strict';
const data=JSON.parse(readFileSync('modeldata.json'));
const {cast,objects}=geometryIndex();
const log=[],head=new Vector3(),down=new Vector3(0,-1,0),off=[],step=.24;
const ranked=values=>{
 const d=values.map(q=>Math.abs(q.delta)).sort((a,b)=>a-b);
 return {count:d.length,median:d[d.length>>1],p95:d[Math.ceil(.95*d.length)-1],max:d.at(-1)}
};
const paths=[];
for(const {label,path} of data.testPaths){
 const obs=[],entry={name:label};
 for(let k=1;k<path.length;k++){
   const [x0,z0]=path[k-1],[x1,z1]=path[k];
   const count=Math.ceil(Math.hypot(x1-x0,z1-z0)/step);let old=0;
   const opts=objects.filter(({box:b})=>b.min.x<=Math.max(x0,x1)&&b.max.x>=Math.min(x0,x1)&&b.min.z<=Math.max(z0,z1)&&b.max.z>=Math.min(z0,z1));
   for(let i=0;i<=count;i++){
     const x=x0+(x1-x0)*i/count,z=z0+(z1-z0)*i/count,y=levelAt(data,x,z);
     head.set(x,y+1.77,z);
     const hit=cast(head,down,4,opts);
     const info={x:+x.toFixed(3),z:+z.toFixed(3),y:+y.toFixed(3),surface:hit?.[0]||'无交点',delta:hit?+(1.77-hit[1]).toFixed(3):4};
     if(Math.abs(info.delta)>.202)off.push({label,...info});
     if(i&&Math.abs(y-old)>(entry.change||0))entry.change=+Math.abs(y-old).toFixed(3);
     old=y;obs.push(info);log.push(info)
   }
 }
 entry.worst=obs.sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))[0];Object.assign(entry,ranked(obs));
 paths.push(entry)
}
const report={step,...ranked(log),paths,off};
writeFileSync('../outputs/沿途高度检查.json',JSON.stringify(report,null,2)+'\n');
console.log('Surface samples',ranked(log),'above .202',off.length);
for(const p of paths.filter(q=>q.max>.165))console.log(p.name,p.p95,p.max,p.worst.surface,p.worst.x,p.worst.z);
assert(log.length>5000&&paths.length>=40);
assert.deepEqual(off,[],'Surface discontinuity or obstacle within walking height');
