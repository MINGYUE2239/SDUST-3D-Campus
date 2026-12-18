import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {inside,dist} from './mesh.mjs';
const bytes=readFileSync('../outputs/山东科技大学青岛校区.glb');
assert.equal(bytes.toString('ascii',0,4),'glTF');assert.equal(bytes.readUInt32LE(4),2);assert.equal(bytes.length,bytes.readUInt32LE(8));
const off=20+bytes.readUInt32LE(12),gl=JSON.parse(bytes.toString('utf8',20,off));
assert.equal(off+8+gl.buffers[0].byteLength,bytes.length);
for(const v of gl.bufferViews)assert(v.byteOffset+v.byteLength<=gl.buffers[0].byteLength);
for(const img of gl.images) assert(img.bufferView!==undefined&&!img.uri);
let tris=0;
for(const m of gl.meshes)for(const prim of m.primitives){
  let size=gl.accessors[prim.attributes.POSITION].count,idx=gl.accessors[prim.indices];
  for(const key of Object.values(prim.attributes)){
    const a=gl.accessors[key];assert.equal(a.count,size);
    if(a.componentType===5126){
      const v=gl.bufferViews[a.bufferView],nums=new Float32Array(bytes.buffer,bytes.byteOffset+off+8+v.byteOffset,v.byteLength/4);
      assert(nums.every(Number.isFinite))
    }
  }
  const tp=idx.componentType===5123?Uint16Array:Uint32Array,ids=new tp(bytes.buffer,bytes.byteOffset+off+8+gl.bufferViews[idx.bufferView].byteOffset,idx.count);
  assert(ids.every(n=>n<size));assert.equal(idx.count%3,0);tris+=idx.count/3;
}
const d=JSON.parse(readFileSync('modeldata.json'));
const trees=d.instances.filter(i=>i[0].startsWith('proto_tree'));
function free(x,z){
  for(const o of d.blocks){
    if(inside(x,z,o.p)&&!o.holes.some(r=>inside(x,z,r)))return false;
    if(o.p.some((a,i)=>dist(x,z,a,o.p[(i+1)%o.p.length])<.46))return false
  }
  if(d.waters.some(w=>!(w.id===1465498701&&Math.abs(x)<6.15)&&inside(x,z,w.p)&&!w.holes.some(h=>inside(x,z,h))))return false;
  if(trees.some(([,a,,b,s])=>(x-a)**2+(z-b)**2<(.28+.24*s)**2))return false;
  return true
}
for(const p of d.places)assert(free(p.x,p.z),'Obstacle at '+p.name);
const route=new THREE.CatmullRomCurve3(d.route.map(([x,z])=>new THREE.Vector3(x,0,z)));
const samples=4000;let near=1000;
for(let i=0;i<samples;i++){
 const {x,z}=route.getPointAt(i/(samples-1));
 assert(free(x,z),'Route blocked near '+[x,z]);
 for(let [n,u,,v] of d.instances)if(n.startsWith('proto_bush'))near=Math.min(near,(x-u)**2+(z-v)**2);
}
assert(near>1);
console.log({triangles:tris,images:gl.images.length,meshes:gl.meshes.length,trees:trees.length,destinations:d.places.length,samples,routeMetres:route.getLength().toFixed(1),bushClearance:Math.sqrt(near).toFixed(2)});
