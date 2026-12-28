// Optional stand-alone asset. The same builders and world coordinates keep
// all the shop origins, stairs and cameras registered with the main project.
// Run after world.mjs. A separate apron fills the surroundings in this export.
import {storeWalk} from './market-doors.js';
import {cameraPose} from './viewpoints.mjs';
import {strict as assert} from 'node:assert';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {market,marketViews} from './market.mjs';
import {stairHoles} from './market-plan.js';
import {encode} from './glb.mjs';
import {batches,instances,group,poly,face,mineral} from './mesh.mjs';
import {paints} from './paint.mjs';
import {pavingFinish} from './lanes.mjs';
import {finishing} from './surfaces.mjs';
import {localFinishes} from './site-kit.mjs';
import {forests,canopy} from './foliage.mjs';
import {validateBytes} from 'gltf-validator';
const dir='../outputs/',asset='北门小吃街';
const data={editable:true,blocks:[],places:[],testPaths:[],instances};
paints();finishing();localFinishes();mineral();pavingFinish();forests();canopy();
instances.length=0;
market(data,data.blocks);
marketViews(data);
const loaded=JSON.parse(read('modeldata.json','utf8'));
assert.deepEqual(data.street.bays,loaded.street.bays);
assert.deepEqual(data.street.kiosks,loaded.street.kiosks);
assert.deepEqual(data.places,loaded.places.filter(q=>q.type==='小吃街'));
const keep=new Set(instances.map(a=>a[0]));
for(const [k,b] of batches)if(!keep.has(b.name)&&!b.name.startsWith('北门小吃街／'))batches.delete(k);
const cameras=JSON.parse(read(dir+'视角.json','utf8')).filter(q=>q.kind==='航拍'?q.index>=47&&q.index<=49:q.kind==='步行'&&loaded.places[q.index]?.type==='小吃街');
assert.equal(cameras.length,data.places.length+3);
const doors=storeWalk(loaded.street);
for(const [i,q] of doors.entries()){
 const pose=cameraPose(loaded,16/9,'店招',i+1,q.name,q,q.fov,true);
 cameras.push({...pose,section:q.group,shop:i,sourcePlace:q.place})
}
group('北门小吃街／独立场景底板');
const bounds=[[-2,-1057],[164.996,-1057],[164.996,-997],[245.112,-997],[245.112,-907],[164.996,-907],[164.996,-897],[-2,-897]];
poly(bounds,.093,'#c1b8ab',stairHoles.map(q=>q.p),'石板',6.4);
for(let i=0;i<bounds.length;i++){
 const [x,z]=bounds[i],[X,Z]=bounds[(i+1)%bounds.length];
 face([[x,.093,z],[X,.093,Z],[X,-.341,Z],[x,-.341,z]],'#746d63')
}
const buffer=encode(false,cameras);
const validation=await validateBytes(new Uint8Array(buffer),{uri:'street.glb',maxIssues:50});
const v=validation.issues;
const stats={cameras:cameras.length,storefronts:doors.length,ground:data.places.length,rows:data.street.kiosks.length,
  cabins:data.street.kiosks.reduce((n,q)=>n+q.n,0),bays:data.street.bays.length,
  instances:instances.length,triangles:validation.info.totalTriangleCount,bytes:buffer.length,
  errors:v.numErrors,warnings:v.numWarnings,findings:v.messages.filter(q=>q.severity<=1)};
write(dir+asset+'模型检查.json',JSON.stringify(stats,null,2)+'\n');
console.log(stats);
assert.equal(v.numErrors,0);assert.equal(v.numWarnings,0);
write(dir+asset+'.glb',buffer);
write(dir+asset+'视角.json',JSON.stringify(cameras,null,2)+'\n');
