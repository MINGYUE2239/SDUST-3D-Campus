// Optional stand-alone asset. The same builders and world coordinates keep
// all the shop origins, stairs and cameras registered with the main project.
// Run after world.mjs. A separate apron fills the surroundings in this export.
import {storeWalk} from './market-doors.js';
import {bayWalk} from './market-bays.js';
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
assert.deepEqual(data.street.vendors,loaded.street.vendors);
assert.deepEqual(data.street.extension,loaded.street.extension);
assert.deepEqual(data.street.west,loaded.street.west);
assert.deepEqual(data.places,loaded.places.filter(q=>q.type==='小吃街'));
const keep=new Set(instances.map(a=>a[0]));
for(const [k,b] of batches)if(!keep.has(b.name)&&!b.name.startsWith('北门小吃街／'))batches.delete(k);
const cameras=JSON.parse(read(dir+'视角.json','utf8')).filter(q=>q.kind==='航拍'?q.index>=47&&q.index<=53:q.kind==='步行'&&loaded.places[q.index]?.type==='小吃街');
assert.equal(cameras.length,data.places.length+7);
const doors=storeWalk(loaded.street),bays=bayWalk(loaded.street,doors);
for(const [i,q] of doors.entries()){
 const pose=cameraPose(loaded,16/9,'店招',i+1,q.name,q,q.fov,true);
 cameras.push({...pose,section:q.group,shop:i,bay:bays.find(u=>u.id===i).bay,sourcePlace:q.place})
}
for(const q of bays){
 if(!q.lens)continue;
 // Blender 4.4 names have a 63-byte UTF-8 limit. Keep the entire description
 // and physical slot in the extras when a long Chinese sign needs a short label.
 const full=q.section+' '+String(q.slot).padStart(2,'0')+' '+q.name;
 const label=Buffer.byteLength(full)>43?q.name:full;
 const pose=cameraPose(loaded,16/9,'格位',q.lens,label,q,q.fov,true);
 cameras.push({...pose,section:q.section,slot:q.slot,description:full,bay:q.bay,sourcePlace:q.place})
}
assert(cameras.every(c=>Buffer.byteLength(c.name)<=63),'Long Blender camera name');
group('北门小吃街／独立场景底板');
const bounds=[[-6,-1106],[22.86,-1106],[22.86,-1164],[98.019,-1164],[98.019,-1057],[164.996,-1057],[164.996,-1004.5],[245.112,-1004.5],[245.112,-897],[84,-897],[84,-871],[-79,-871],[-79,-974],[-6,-974]];
poly(bounds,.093,'#c1b8ab',stairHoles.map(q=>q.p),'石板',6.4);
for(let i=0;i<bounds.length;i++){
 const [x,z]=bounds[i],[X,Z]=bounds[(i+1)%bounds.length];
 face([[x,.093,z],[X,.093,Z],[X,-.341,Z],[x,-.341,z]],'#746d63')
}
const buffer=encode(false,cameras);
const validation=await validateBytes(new Uint8Array(buffer),{uri:'street.glb',maxIssues:50});
const v=validation.issues;
const stats={cameras:cameras.length,storefronts:doors.length,additionalBays:bays.length-doors.length,ground:data.places.length,rows:data.street.kiosks.length,
  cabins:data.street.kiosks.reduce((n,q)=>n+q.n,0),bays:data.street.bays.length+data.street.extension.length+data.street.west.length,vendors:data.street.vendors.length,
  positions:bays.length,openings:bays.filter(q=>q.note?.tag==='校正空间').length,
  instances:instances.length,triangles:validation.info.totalTriangleCount,bytes:buffer.length,
  errors:v.numErrors,warnings:v.numWarnings,findings:v.messages.filter(q=>q.severity<=1)};
write(dir+asset+'模型检查.json',JSON.stringify(stats,null,2)+'\n');
console.log(stats);
assert.equal(v.numErrors,0);assert.equal(v.numWarnings,0);
write(dir+asset+'.glb',buffer);
write(dir+asset+'视角.json',JSON.stringify(cameras,null,2)+'\n');
