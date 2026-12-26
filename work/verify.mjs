import {auditoriumFloor} from './hall-section.js';
import {b5,b1Height,b5Level} from './b-dimensions.js';
import {deckSurface,grade,levelAt} from './terrain.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {createCollision} from './collision.js';
import {excursions,walkCurve,oval} from './excursions.js';
import {airspace,views} from './airspace.js';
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
const section=d.buildings.find(b=>b.id==='west-blue-lab').studySection;
const distance2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
for(let i=0;i<4;i++)assert(Math.abs(distance2(section[i],section[(i+1)%4])-[48.22,19.2][i%2])<.02,'S2 study section dimension');
const viewsFile=JSON.parse(readFileSync('../outputs/视角.json'));
const cameraNodes=gl.nodes.filter(n=>n.camera!==undefined);
import {gunzipSync} from 'node:zlib';
const hall=JSON.parse(gunzipSync(readFileSync('.cache/plan.gz')));
assert.equal(viewsFile.length,d.places.length+views.length+3+hall.spots.length);
assert.equal(gl.nodes.filter(n=>n.mesh!==undefined&&n.extras?.floor).length,hall.fittings.length);
assert.equal(viewsFile.filter(v=>v.kind==='馆内').length,hall.spots.length);
assert.equal(gl.cameras.length,viewsFile.length);
assert.equal(cameraNodes.length,viewsFile.length);
assert.equal(new Set(cameraNodes.map(n=>n.name)).size,cameraNodes.length);
for(let n of cameraNodes){
  const q=viewsFile[n.camera],v=gl.cameras[n.camera],r=new THREE.Quaternion().fromArray(n.rotation);
  assert.equal(n.name,q.name);assert.equal(v.name,n.name);
  assert(Math.abs(r.length()-1)<1e-6);
  assert.deepEqual(n.translation,q.position);assert.deepEqual(v.perspective,q.perspective);
  assert(q.position.every(Number.isFinite)&&q.perspective.yfov>0&&q.perspective.yfov<Math.PI);
  if(q.kind==='馆内'){
    const p=hall.spots[q.index-1],{yaw,pitch}=p;
    assert.equal(q.room,p.id);assert.equal(n.extras.floor,p.f);
    assert.equal(n.extras.reference,p.ref);
    const f=new THREE.Vector3(0,0,-1).applyQuaternion(r);
    assert(f.distanceTo(new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)))<1e-6);
    assert.deepEqual(n.translation,[p.x,hall.levels[p.f]+1.77+(p.f===1?auditoriumFloor(p.x,p.z):0),p.z-433]);
  }
  if(q.kind==='步行'||q.kind==='楼号'){
    const {yaw,pitch,x,z}=d.places[q.index];
    const f=new THREE.Vector3(0,0,-1).applyQuaternion(r);
    assert(f.distanceTo(new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)))<1e-6);
    assert.deepEqual(n.translation,[x,levelAt(d,x,z)+1.77,z])
  }
}
console.log({cameras:cameraNodes.length});
import {plantConflicts} from './plant-clearance.mjs';
assert.deepEqual(plantConflicts(d),[],'Tree overlaps structure or entrance');
const trees=d.instances.filter(i=>i[0].startsWith('proto_tree'));
const {test,blocked,safe}=createCollision(d);
const free=(x,z)=>!blocked(x,z);
assert.equal(d.memorialGarden.records.length,10);
const {position:reader,marker:plate}=d.readingGarden;
assert(blocked(...reader)&&blocked(...plate),'Reader and inclined plaque');
const chemistry=d.buildings.find(q=>q.tags?.name?.startsWith('J2 '));
assert(reader[1]<Math.min(...chemistry.p.map(v=>v[1]))&&reader[0]>chemistry.c[0]&&
  distance2(reader,[d.places[64].x,d.places[64].z])<4,'Garden north of J2');
for(const [i,{position,marker}] of d.memorialGarden.records.entries()){
  const casts=gl.nodes.filter(n=>n.translation&&gl.meshes[n.mesh]?.name==='proto_bronze'+i);
  assert.equal(casts.length,1,'Missing or repeated garden bronze '+i);
  const [x,y,z]=casts[0].translation;
  assert(distance2(position,[x,z])<.008&&Math.abs(levelAt(d,x,z)-y)<.022,'Garden bronze base '+i);
  assert(blocked(...position)&&blocked(...marker),'Garden collision '+i);
  assert(distance2(position,marker)>.61,'Stone marker separation '+i)
}
for(const [id,key] of [[510567569,1],[510567570,1],[510567571,0]]){
  const p=d.roads.find(a=>a.id===id).p[key];
  assert(levelAt(d,...p)>.108&&free(...p),'Garden threshold '+id)
}
// The axis is interrupted by water. Both flanking road bridges remain usable.
for(const x of [-5.72,0,5.72])assert.equal(test(x,-225),'water');
for(const x of [-54.4,53.1])assert(free(x,-225));
assert(test(0,-206.38)&&levelAt(d,1.95,-206.38)>.7,'Flag plinth and stairs');
for(const {name,x,z} of d.places){
 assert(free(x,z),name+' touches '+test(x,z));
 assert.deepEqual([x,z],safe(x,z));
 assert(Number.isFinite(levelAt(d,x,z)));
}
let tested=0,lines=0,walkLength=0,worst=0;
function trace(name,path,step=.2,limit=.31){
  assert(path.length>=2,'Empty path '+name);
  let length=0,y=levelAt(d,...path[0]);
  for(let i=1;i<path.length;i++){
    let [a,b]=path[i-1],[c,g]=path[i],L=Math.hypot(c-a,g-b),n=Math.max(1,Math.ceil(L/step));
    length+=L;
    for(let j=0;j<=n;j++){
      const x=a+(c-a)*j/n,z=b+(g-b)*j/n,reason=test(x,z),h=levelAt(d,x,z);
      if(reason||!Number.isFinite(h)||Math.abs(h-y)>limit)throw new Error(name+' at '+[x,z]+': '+(reason||'step '+Math.abs(h-y)));
      worst=Math.max(worst,Math.abs(h-y));tested++;y=h;
    }
  }
  walkLength+=length;lines++;
  return length
}
const stand=d.highStand;
const fieldPt=(u,v)=>[stand.center[0]+v,stand.center[1]-u];
for(let s of [-1,1]){
 const u=s*(stand.half+stand.end)/2,z=stand.front-stand.run-.571;
 trace('高地操场主席台 '+s,[fieldPt(u,9.13),fieldPt(u,z),fieldPt(0,z),fieldPt(0,-.52)],.069,.2);
 assert(blocked(...fieldPt(s*3.2,stand.front-.08)));
 assert(blocked(...fieldPt(s*stand.half,-1)));
}
for(let v of [...d.roads,...d.walks,...d.pathLinks])trace(v.id||v.kind||'path',v.p);
for(let {label,path} of d.testPaths)trace(label,path,.16,.22);
assert(Math.abs(levelAt(d,509,-557.91)-.661)<.01&&levelAt(d,509,-553)<.18,'Xuehai entrance stairs');
assert.equal(levelAt(d,0,-398),6);
// The paving has a 101 mm field and a slightly higher central inlay.
for(const x of [0,-12,12]){
  const h=levelAt(d,x,-380);
  assert(h>=.099&&h<=.125&&free(x,-380),'Library forecourt '+x);
  for(let j=1,prev=h;j<=70;j++){
    const cur=levelAt(d,x,-380-.027*j);
    assert(cur>=prev-.009&&Math.abs(cur-prev)<.027,'Stair foot '+x+' '+j);
    prev=cur
  }
}
for(const [z,h] of [[-385.64,2],[-390.74,4],[-396.171,6]]){
  for(const x of [0,-12,12])assert(Math.abs(levelAt(d,x,z)-h)<.001&&free(x,z),'Library terrace '+x+' '+z)
}
assert(d.libraryRows.length>=28&&new Set(d.libraryRows.map(q=>q[1])).size===3);
for(const [x,z] of d.libraryRows){
  assert(trees.some(([,u,,v])=>Math.hypot(x-u,z-v)<.01),'Missing tree above plaza grille');
  assert(test(x,z),'Library plaza tree collision');
}
for(let id of [1464155379,1464155380]){
 const p=[...d.roads.find(r=>r.id===id).p,...d.roads.find(r=>r.id===1464155381).p.slice(1),[-849.62,-179.79]];
 assert(Math.abs(grade(...p.at(-1))-90.16)<.1 && grade(...p.at(-1))>grade(...p[0])+30);
 trace('pavilion '+id,p,.15,.4);
}
assert.equal(d.tracks.length,3);
for(let q of d.tracks)for(let k=0;k<q.lanes;k++){
 const {lane}=q,points=oval(q,k);
 const length=trace(q.name+' lane '+(k+1),points,.19,.035);
 assert(Math.abs(length-(400+Math.PI*2*lane*k))<.01)
}
const walks=excursions(d);
for(const [site,marker] of [['若水园木栈道','若水园南北栈道'],['若水园石拱桥','若水园石拱桥至北岸']]){
 const path=walks.find(v=>v.name===site).line;
 assert.deepEqual(path,d.testPaths.find(q=>q.label===marker).path);
 assert(path.every(([x,z])=>x>450&&x<600&&z<-380&&z>-516)&&path[0][1]>path.at(-1)[1]+68,site+' water crossing')
}
for(let q of walks){
 const c=walkCurve(q.line,d,test,q.id===0);
 const length=trace(q.name,c.path,.12,.259);
 assert(Math.abs(c.length-length)<.001);
 assert(Object.values(c.pose(length/2)).every(Number.isFinite));
}
const air=airspace(d);
for(let q of views)assert(q.y>air.clearance(q.x,q.z),q.name);
// The southern test starts at the third calibration camera, reverses
// toward the tall off-campus block and then takes the same crossing in both directions.
let flightMotion=0;
for(const q of views){
 for(const a of [0,Math.PI,.7,-.7]){
   const pos={...q},normal=q.yaw+a;
   for(let i=0;i<60;i++){
     const prev={...pos},step=i<32?1.2:4.19;
     air.move(pos,Math.sin(normal)*step,-step*.52,-Math.cos(normal)*step);
     assert(Math.hypot(pos.x-prev.x,pos.y-prev.y,pos.z-prev.z)<step*1.129,q.name+' climb');
     assert(pos.y>=air.clearance(pos.x,pos.z)-.001&&pos.y>=air.top(pos.x,pos.z)+2.65,q.name+' clearance');
     flightMotion++
   }
 }
}
let flightSamples=0;
for(let z=-976;z<361;z+=5.137)for(let x=-1810;x<1189;x+=3.617){
 const y=air.clearance(x,z);
 assert(y>=air.top(x,z)+2.65&&y<210);
 flightSamples++
}
const peak=(part)=>Math.max(...gl.meshes.filter(m=>m.name.startsWith(part)).map(m=>gl.accessors[m.primitives[0].attributes.POSITION].max[1]));
assert.equal(peak('图书信息中心／主楼与裙楼'),70);
const changes=['学生生活区／B1东段与两层连廊','学生生活区／B5北塔楼','学生生活区／B5南楼'];
for(const [i,h] of [.297+6*b1Height,b5Level(12),b5Level(6)].entries()){
  const roof=peak(changes[i]);assert(roof>h-.08&&roof<h+5.8,changes[i]+' '+roof)
}
assert.equal(hall.stats['报告厅座席'],1000);
assert(Math.abs(levelAt(d,b5.x,b5.z)-(b5.patio-b5.drop))<.007);
console.log({highPoints:changes.map(peak),hall:hall.stats,libraryViews:hall.spots.length});
// Physical checks on the exported ridge, not just values carried by tags.
function verticesOf(mesh){
 const attr=gl.accessors[mesh.primitives[0].attributes.POSITION],v=gl.bufferViews[attr.bufferView];
 return new Float32Array(bytes.buffer,bytes.byteOffset+off+8+v.byteOffset+(attr.byteOffset||0),3*attr.count)
}
function summitExtent(name){
 let radius=0,y=-Infinity;
 for(const item of gl.meshes.filter(m=>m.name===name)){
    const arr=verticesOf(item),{x,z}=d.summitDeck;
    for(let j=0;j<arr.length;j+=3){
       radius=Math.max(radius,Math.hypot(arr[j]-x,arr[j+2]-z));
       y=Math.max(y,arr[j+1])
    }
 }
 return {diameter:+(radius*2).toFixed(3),top:+y.toFixed(3)}
}
const summitRoof=summitExtent('笔架山／乾惕亭六角重檐');
const height=+(summitRoof.top-d.summitDeck.h-grade(d.summitDeck.x,d.summitDeck.z)).toFixed(3);
assert(Math.abs(height-7.87)<.005,'Pavilion height');
assert(Math.abs(summitRoof.diameter-7.57)<.004,'Pavilion diagonal '+summitRoof.diameter);
let radius=0;
const stairs=gl.meshes.find(m=>m.name==='山径／登山道与踏步'&&gl.materials[m.primitives[0].material].name==='建筑与景观');
let risers=0;
for(const m of gl.meshes.filter(m=>m.name==='笔架山／环形石基与栏板')){
 const a=verticesOf(m);
 for(let j=0;j<a.length;j+=3){
   if(Math.abs(a[j+1]-grade(d.summitDeck.x,d.summitDeck.z)-.6225)<.002)radius=Math.max(radius,Math.hypot(a[j]-d.summitDeck.x,a[j+2]-d.summitDeck.z))
 }
}
const treads=verticesOf(stairs);
for(let i=0;i<treads.length;i+=3){
 // A discrete rise has two vertices on the lower edge across the trail
 // and two on the upper, separated by exactly the full paved width.
 if(i+11>=treads.length)break;
 if(Math.abs(Math.hypot(treads[i]-treads[i+3],treads[i+2]-treads[i+5])-2.278)>.001)continue;
 const rise=Math.abs(treads[i+1]-treads[i+7]);
 if(rise<.12||rise>.193||treads[i+1]!==treads[i+4]||treads[i+7]!==treads[i+10])continue;
 if(treads[i]===treads[i+9]&&treads[i+2]===treads[i+11])risers++
}
assert(Math.abs(radius*2-10.7)<.001,'Stone platform base width');
assert.equal(risers,399);
assert.equal(d.trail.steps,risers);
assert.equal(d.trail.stops.length,5);
assert(d.trail.length>=758&&d.trail.length<782);
const count=d.trail.stops.length;
console.log({pavilionHeight:height,pavilionWidth:summitRoof.diameter,plinth:+(2*radius).toFixed(3),trail:d.trail.length,risers,stops:count});
const plantRoof=peak('图书信息中心／屋面设备');
assert(plantRoof>70&&plantRoof<73);
assert(air.clearance(-11.96,-407.66)>plantRoof+2.5);
for(let side of ['北','南'])assert(Math.abs(peak('东大门／'+side+'门厅')-9.9)<.001);
console.log({lines,tested,walkLength:Math.round(walkLength),worstRise:+worst.toFixed(3),walks:walks.length,aerial:views.length,flightSamples,flightMotion});
const route=new THREE.CatmullRomCurve3(d.route.map(([x,z])=>new THREE.Vector3(x,0,z)));
const samples=4000;let near=1000;
for(let i=0;i<samples;i++){
 const {x,z}=route.getPointAt(i/(samples-1));
 assert(free(x,z),'Route blocked near '+[x,z]);
 for(let [n,u,,v] of d.instances)if(n.startsWith('proto_bush'))near=Math.min(near,(x-u)**2+(z-v)**2);
}
assert(near>1);
console.log({triangles:tris,images:gl.images.length,meshes:gl.meshes.length,trees:trees.length,destinations:d.places.length,samples,routeMetres:route.getLength().toFixed(1),bushClearance:Math.sqrt(near).toFixed(2)});
