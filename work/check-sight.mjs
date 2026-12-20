// Optical tests on the exported triangles, independent of the route graph.
// A camera can clear a bounding polygon and still be behind a pier or a lamp.
import {Vector3,Quaternion,BufferGeometry,BufferAttribute,Mesh,MeshBasicMaterial,DoubleSide,Raycaster,Matrix4,Box3} from 'three';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {levelAt} from './terrain.js';
const d=JSON.parse(readFileSync('modeldata.json'));
const bin=readFileSync('../outputs/山东科技大学青岛校区.glb');
const start=bin.readUInt32LE(12)+20,gl=JSON.parse(bin.toString('utf8',20,start));
const material=new MeshBasicMaterial({side:DoubleSide});
function attribute(id,n){
 const a=gl.accessors[id],v=gl.bufferViews[a.bufferView],size=a.componentType===5126?Float32Array:a.componentType===5123?Uint16Array:Uint32Array;
 return new BufferAttribute(new size(bin.buffer,bin.byteOffset+start+8+v.byteOffset,a.count*n),n);
}
const parts=gl.meshes.map(({name,primitives:[p]})=>{
 const g=new BufferGeometry();
 g.setAttribute('position',attribute(p.attributes.POSITION,3));
 g.setIndex(attribute(p.indices,1));g.computeBoundingBox();g.computeBoundingSphere();
 const m=new Mesh(g,material);m.name=name;return m;
});
const objects=[],v=new Vector3();
const scanAll=process.argv.includes('--full');
for(let n of gl.nodes){
 if(n.mesh===undefined)continue;
 const model=parts[n.mesh],mat=new Matrix4();
 if(n.translation)mat.compose(new Vector3().fromArray(n.translation),new Quaternion().fromArray(n.rotation),new Vector3().fromArray(n.scale));
 const box=model.geometry.boundingBox.clone().applyMatrix4(mat);
 const geo=model.geometry,indices=geo.index,positions=geo.attributes.position;
 // Consecutive triangles typically belong to the same wall or road.
 // Splitting only static batches keeps the repeated plant meshes shared.
 if(!scanAll&&!n.translation&&indices.count>768){
   for(let start=0;start<indices.count;start+=384){
     const size=Math.min(384,indices.count-start),part=new Box3();
     for(let j=start;j<start+size;j++)part.expandByPoint(v.fromBufferAttribute(positions,indices.getX(j)));
     objects.push({model,box:part,mat,start,size})
   }
 }else objects.push({model,box,mat,start:0,size:indices.count})
}
let candidates;
const ray=new Raycaster(),hits=[],range=new Box3(),p=new Vector3();
function cast(from,dir,len){
 let nearest=len,occluder;
 ray.set(from,dir);ray.near=.065;
 range.setFromPoints([from,p.copy(dir).multiplyScalar(len).add(from)]);
 for(const {model,box,mat,start,size} of candidates){
   if(!range.intersectsBox(box)||!ray.ray.intersectsBox(box))continue;
   model.geometry.setDrawRange(start,size);
   model.matrixWorld.copy(mat);ray.far=nearest;
   hits.length=0;model.raycast(ray,hits);
   for(const hit of hits)if(hit.distance<nearest){occluder=model.name;nearest=hit.distance}
 }
 return occluder&&[occluder,+nearest.toFixed(3)]
}
const {sin,cos,hypot}=Math;
const doors=d.buildings.filter(q=>q.door);
const errors=[],flagged=[];
let rays=0,wideRays=0;
const edgeChecks=[];
for(const q of d.places){
 const {x,z,yaw,pitch,name}=q,o=new Vector3(x,levelAt(d,x,z)+1.77,z),door=doors.find(b=>b.tags.name===name||name==='GB3'&&b.tags.name.startsWith('B3 '));
 const len=door?hypot(x-door.door[0],z-door.door[1])-2.21:1.91;
 const limit=Math.max(len,3.86)+.001;
 candidates=scanAll?objects:objects.filter(t=>t.box.distanceToPoint(o)<=limit);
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
const summary={views:d.places.length,doors:doors.length,rays,flagged,wideRays};
writeFileSync(process.env.SIGHT_REPORT||'../outputs/视线检查.json',JSON.stringify({...summary,edgeChecks,errors},null,2));
console.log({...summary,edge:edgeChecks.map(q=>[q.name,q.count,q.edge[0].hit])});
assert.deepEqual(errors,[],'Near-field obstruction or blocked entrance');
