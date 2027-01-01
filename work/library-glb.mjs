// Extract an editable, core glTF 2.0 library directly from the campus.
// Copy each original mesh, texture and instance once. Group by floor.
// Coordinates are rebased by one root translation. Positions inside each
// group and every camera therefore remain identical to the full export.
import {strict as assert} from 'node:assert';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {facilityCameras} from './hall-cameras.mjs';
import {gunzipSync} from 'node:zlib';
const buf=read('../outputs/山东科技大学青岛校区.glb');
const jsonEnd=20+buf.readUInt32LE(12),base=jsonEnd+8;
const g=JSON.parse(buf.toString('utf8',20,jsonEnd));
assert.equal(g.scene,0);assert.equal(g.buffers.length,1);
assert(!g.skins&&!g.animations&&!g.extensionsUsed);
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const h={asset:g.asset,scene:0,scenes:[{name:'图书信息中心',nodes:[0]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],images:[],textures:[],samplers:[],cameras:[]};
const align=n=>(n+3)&~3,chunks=[],saved=new Map();
let offset=0;
function keep(name,i){
 if(i==null)return;
 const key=name+':'+i;
 if(saved.has(key))return saved.get(key);
 const obj=structuredClone(g[name][i]);assert(obj,key);
 function id(k,group){if(obj[k]!=null)obj[k]=keep(group,obj[k])}
 const t=h[name].push(obj)-1;saved.set(key,t);
 switch(name){
 case 'meshes':
   for(const p of obj.primitives){
    assert(!p.targets&&!p.extensions);
    for(const k in p.attributes)p.attributes[k]=keep('accessors',p.attributes[k]);
    p.indices=keep('accessors',p.indices);p.material=keep('materials',p.material)
   }break;
 case 'materials':
   for(const fields of [obj,obj.pbrMetallicRoughness||{}])
     for(const [k,x] of Object.entries(fields))if(k.endsWith('Texture'))x.index=keep('textures',x.index);
   break;
 case 'textures':id('source','images');id('sampler','samplers');break;
 case 'images':case 'accessors':
   assert(!obj.sparse&&obj.bufferView!=null);
   id('bufferView','bufferViews');break;
 case 'bufferViews':{
   const start=base+(obj.byteOffset||0),size=obj.byteLength,pad=align(size)-size;
   assert(start+size<=buf.length);
   chunks.push(buf.subarray(start,start+size));
   if(pad)chunks.push(Buffer.alloc(pad));
   obj.byteOffset=offset;offset+=size+pad;break;
 }
 case 'cameras':case 'samplers':break;
 default:throw Error(name)
 }
 return t
}
function add(parent,fields){
 const idx=h.nodes.push(fields)-1;
 if(parent!=null)h.nodes[parent].children.push(idx);
 return idx
}
const group=(parent,name,extra={})=>add(parent,{name,children:[],...extra});
const root=group(null,'山东科技大学 · 图书信息中心',{translation:[0,-plan.levels[1],433]});
const outside=group(root,'图书馆外观');
const levels=Array.from({length:13},(_,i)=>group(root,(i+1)+'F · '+(i<8?'公共空间':'中庭可见部分'),{extras:{floor:i+1}}));
const cams=group(root,'馆内与外景相机');
function insert(parent,i){
 const n=g.nodes[i];assert(!n.children);
 const o={...n};
 if(n.mesh!=null)o.mesh=keep('meshes',n.mesh);
 if(n.camera!=null)o.camera=keep('cameras',n.camera);
 return add(parent,o)
}
const roots=g.scenes[0].nodes;
const find=name=>g.nodes[roots.find(i=>g.nodes[i].name===name)];
for(const i of find('图书信息中心').children)insert(outside,i);
for(const i of find('图书馆室内').children){
 const floor=Number(g.nodes[i].extras.kind.split('／')[1]);
 assert(levels[floor-1]);insert(levels[floor-1],i)
}
let furniture=0;
for(const i of find('绿化与设施').children){
 const n=g.nodes[i];
 if(!n.extras?.floor)continue;
 const [floor,proto]=plan.fittings[furniture++];
 assert.equal(floor,n.extras.floor);assert.equal(proto,g.meshes[n.mesh].name);
 insert(levels[floor-1],i)
}
assert.equal(furniture,plan.fittings.length);
for(const i of roots.filter(i=>{
 // Match the subject of the shot. The north underpass also has a
 // lightbox named after the library and is not an exterior view.
 const n=g.nodes[i];return n.camera!=null&&(n.extras?.room||/(?:^|·\s*)图书(?:馆|信息中心)/.test(n.name))
}).sort((i,j)=>{
 const score=n=>n.extras?.room==='atrium'?0:n.extras?.room?1:2;
 return score(g.nodes[i])-score(g.nodes[j])
}))insert(cams,i);
assert.equal(h.cameras.length,plan.spots.length+10);
assert.equal(h.nodes[h.nodes[cams].children[0]].extras.room,'atrium');
const inspections=group(root,'家具与设施相机');
for(const {name,position,rotation,perspective,...extras} of facilityCameras(plan)){
 const camera=h.cameras.push({type:'perspective',name,perspective})-1;
 add(inspections,{name,translation:position,rotation,extras,camera})
}
assert.equal(h.cameras.length,plan.spots.length+10+plan.amenities.length);
for(const k of [outside,...levels])assert(h.nodes[k].children.length>0);
h.buffers=[{byteLength:offset}];
const json=Buffer.from(JSON.stringify(h)),size=align(json.length);
const head=Buffer.alloc(28+size,32);
head.write('glTF',0);head.writeUInt32LE(2,4);head.writeUInt32LE(head.length+offset,8);
head.writeUInt32LE(size,12);head.write('JSON',16);json.copy(head,20);
head.writeUInt32LE(offset,20+size);head.write('BIN\0',24+size);
const result=Buffer.concat([head,...chunks]);
write('../outputs/图书馆室内外.glb',result);
console.log({meshes:h.meshes.length,cameras:h.cameras.length,furniture,layers:levels.length,bytes:result.length});
