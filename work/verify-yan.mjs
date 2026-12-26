// Independent read-back from the campus binary, not the construction primitives.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {Vector3,Box3} from 'three';
import {createCollision} from './collision.js';
import {levelAt} from './terrain.js';
import {geometryIndex} from './optical.mjs';
import {planner} from './route.js';
import {walkCurve} from './excursions.js';
const d=JSON.parse(readFileSync('modeldata.json','utf8')),q=d.yan;
const {test}=createCollision(d),route=planner(d,test);
const {objects,cast}=geometryIndex();
const down=new Vector3(0,-1,0),up=down.clone().negate();
const zone=new Box3(new Vector3(-365,-4,-829),new Vector3(-179,25,-634));
const local=objects.filter(({box})=>box.intersectsBox(zone));
const ray=(p,dir,L=8)=>cast(new Vector3(...p),dir,L,local);
assert.equal(q.posts.length,6);
for(const [x,z] of q.posts){
 assert.match(test(x,z),/wall|building/);
 const [mesh,h]=ray([x,2,z],up);
 assert.match(mesh,/yanPosts|彩枋/);assert(h>.68)
}
const report={};
const roofs=local.filter(o=>o.model.name==='proto_yanHips');
assert.equal(roofs.length,6);
const p=ray([q.pavilion[0],10,q.pavilion[1]],down);
assert(p[0].includes('宝顶'));
report.roof={top:10-p[1],posts:q.posts.length,sectors:roofs.length,contact:q.floor};
// Clearance is measured against actual solid geometry as well as the
// controller's collider. A complete loop must fit between table and seats.
const ringSamples=144;
for(let i=0;i<ringSamples;i++){
 const az=i*2*Math.PI/ringSamples;
 const x=q.pavilion[0]+.815*Math.sin(az),z=q.pavilion[1]+.815*Math.cos(az);
 assert.equal(test(x,z,.036),'','Table route '+i);
 const feet=levelAt(d,x,z);
 assert(Math.abs(feet-q.floor)<.008);
 const [name,len]=ray([x,feet+1.77,z],down,2);
 assert.match(name,/须弥台/);assert(Math.abs(len-1.77)<.01);
}
report.roof.tableLoop={samples:ringSamples,radius:.815,bodyRadius:.23,margin:.036};
let treads=0;
for(let [i,row] of q.treads.entries()){
 assert.equal(row.length,3);
 for(const [x,z] of row){
    const y=levelAt(d,x,z),hit=ray([x,y+1.77,z],down,4);
    assert.equal(test(x,z),'','Stone blocked '+i+' '+[x,z]);
    assert.match(hit?.[0]||'',/三列汀步/);
    assert(Math.abs(hit[1]-1.77)<.056,'Step height '+hit);
    treads++
 }
}
assert.equal(treads,54);
let water=0;
for(const [x,z] of [[-214,-693],[-226,-714],[-230,-748],[-251,-729],[-294,-790],[-265,-706],[-288,-728],[-212,-684],[-265,-730]]){
 assert.equal(test(x,z),'water');
 let [m,h]=ray([x,3,z],down,5);assert(m.includes('水系')&&Math.abs(3-h-q.level)<.007,JSON.stringify([x,z,m,h]));
 water++
}
report.shore={water,level:q.level,treads,handrailSections:q.rail.length-1};
let chain=0;
for(let i=1;i<q.spill.points.length;i++){
 const [x,z]=q.spill.points[i-1],[a,b]=q.spill.points[i];
 const mark=[x+.368*(a-x),.52,z+.368*(b-z)];
 const [name,len]=ray(mark,down,2);
 assert.match(name,/弧形石堰/);
 assert(Math.abs(.52-len-q.spill.top)<.051,[name,len]);
 chain+=Math.hypot(a-x,b-z);
}
report.shore.spillway={segments:q.spill.points.length-1,length:+chain.toFixed(3)};
const loc=i=>[d.places[i].x,d.places[i].z];
let routes=[],n=0;
for(const [i,j] of [[185,186],[186,185],[187,186],[186,187],[185,187],[187,185],[4,186],[186,4],[188,186],[190,30],[191,188],[189,191]]){
  const a=loc(i),b=loc(j),points=route(a,b);assert(points,'No path from '+i+' to '+j);
  const curve=walkCurve(points,d,test);
  let old=levelAt(d,...a),max=0;
  for(let m=0;m<curve.length;m+=.054){
    let [x,z]=curve.at(m),h=levelAt(d,x,z);assert.equal(test(x,z),'','Off course '+[i,j,x,z]);
    max=Math.max(max,Math.abs(h-old));n++;old=h
  }
  assert(max<.225,'Abrupt approach '+[i,j,max]);
  routes.push([i,j,+curve.length.toFixed(3),+max.toFixed(3)])
}
report.paths={routes,samples:n};
// Reprojection check, using fitted cameras in three reference frames. The
// angles and lens are not survey values. Residuals are in source pixels.
import {cameras} from './yan-lens.js';
import {eastCrossing,gauges} from './yan-plan.mjs';
function project([cx,cy,x,y,z,a,b,r,f],[u,h,v]){
 const dir=new Vector3(u-x,h-y,v-z),{sin,cos}=Math;
 const right=new Vector3(cos(a),0,sin(a)),look=new Vector3(sin(a)*cos(b),sin(b),-cos(a)*cos(b)),up=right.clone().cross(look);
 const S=f/dir.dot(look),X=dir.dot(right),Y=dir.dot(up);
 return [cx+S*(X*cos(r)+Y*sin(r)),cy-S*(Y*cos(r)-X*sin(r))]
}
const pt=([x,z],h)=>[x,h,z];
const readings=[
 ['红亭柱基中心',pt(q.pavilion,q.floor),[697,237],[278,204],[851,418]],
 ['宝顶',pt(q.pavilion,report.roof.top),[697,210],[278,191],[851,377]],
 ['北石塔',pt(q.towers[0],q.level),[528,375],[423,205],[491,450]],
 ['东石塔',pt(q.towers[1],q.level),[616,407],[412,196],[601,467]],
 ['西石塔',pt(q.towers[2],q.level),[518,438],[448,199],[340,466]]];
report.photo=readings.map(([name,p,...pixels])=>({name,p,views:pixels.map(([x,y],i)=>{
 const [u,v]=project(cameras[i],p);return {source:[x,y],fit:[u,v].map(g=>+g.toFixed(1)),error:+Math.hypot(u-x,v-y).toFixed(2)}
})}));
// The arc, pitch and relative alignment of the three files were adjusted
// against the fourth (portrait) photograph without moving the pavilion.
const approach=[
 ['宝顶',pt(q.pavilion,report.roof.top),[650,627]],
 ['柱基中心',pt(q.pavilion,q.floor),[661,886]],
 ['横枋',pt(q.pavilion,3.815),[658,747]],
 ['栏杆末端',pt(q.rail.at(-1),eastCrossing.railHeight),[611,890]],
 ['接岸台阶',pt(q.trace.at(-1),.122),[663,962]]
];
const rows=[
 [[598,981],[646,987],[699,992]],[[580,991],[626,998],[687,1005]],
 [[562,1003],[611,1013],[683,1021]],[[546,1019],[606,1030],[682,1040]],
 [[530,1040],[601,1053],[683,1065]],[[518,1066],[601,1084],[695,1097]],
 [[510,1102],[604,1127],[715,1145]],[[503,1155],[618,1196]],[[497,1228],[656,1293]]
];
for(let [i,row] of rows.entries()){
 for(const [k,uv] of row.entries())approach.push(['亭侧第'+(i+1)+'排 · '+'左中右'[k],pt(q.treads.at(-1-i)[2-k],q.stoneTop),uv])
}
report.approach=approach.map(([name,p,source])=>{
 const fit=project(cameras[3],p).map(v=>+v.toFixed(1));
 return {name,p,source,fit,error:+Math.hypot(fit[0]-source[0],fit[1]-source[1]).toFixed(2)}
});
// The telescope view was fitted only after the six sectors had been built.
// In this view, near and far posts almost coincide. Use the visible near row.
const tip=i=>q.posts[i].map((v,k)=>q.pavilion[k]+(v-q.pavilion[k])*3.147/1.636);
const westFence=[[566,545],[478,547],[389,548],[295,550],[204,552],[107,552],[24,553]];
report.winter=[
 ['宝顶',pt(q.pavilion,report.roof.top),[400,202]],
 ['横枋中线',pt(q.pavilion,q.floor+3.191),[402,392]],
 ['左侧翘角',pt(tip(2),q.floor+4.617),[249,316]],
 ['右侧翘角',pt(tip(4),q.floor+4.617),[549,314]],
 ...[2,3,4].map((n,k)=>['左中右'[k]+'柱身',pt(q.posts[n],2.817),[[321,453],[406,453],[481,453]][k]]),
 ['柱基中心',pt(q.pavilion,q.floor),[402,585]],
 ...westFence.map(([u,v],i)=>{
   const [x,z,h]=q.fence[i+1];
   return ['西侧栏柱 '+(i+1),[x,h,z],[u,v]]
 })
].map(([name,p,source])=>{
 const fit=project(cameras[4],p).map(v=>+v.toFixed(1));
 return {name,p,source,fit,error:+Math.hypot(fit[0]-source[0],fit[1]-source[1]).toFixed(2)}
});
assert(Math.max(...report.winter.slice(0,8).map(r=>r.error))<15,'Winter telephoto alignment');
assert(Math.max(...report.winter.slice(8).map(r=>r.error))<19,'Wooden rail drift');
for(let i=0;i<3;i++){
 for(const [type,p,y] of [['塔',q.towers[i],.82],['标杆',gauges[i],.106]]){
   const [u]=project(cameras[4],pt(p,y));assert(u< -50||u>950,type+'遮挡红亭');
 }
}
report.other=[];
for(const [i,px] of [[0,[[524,404],[571,390],[565,419]]],[2,[[427,457],[538,457],[457,467]]]]){
 for(const [n,source] of px.entries()){
   const p=pt(gauges[n],q.level),fit=project(cameras[i],p).map(v=>+v.toFixed(1));
   const error=+Math.hypot(fit[0]-source[0],fit[1]-source[1]).toFixed(2);
   assert(error<5,'Gauge alignment');
   report.other.push({i,p,name:'水中细杆 '+(n+1),source,fit,error})
 }
}
report.notice='照片拟合与回投使用同一组图，单位为像素。可用于发现机位或物体错位，不能代表实地尺寸精度。第四张为近景，靠近镜头的点对站位及焦距变化更敏感。第五张用隔湖长焦估计亭子的外轮廓，柱基中心有遮挡。';
writeFileSync('../outputs/砚湖核查.json',JSON.stringify(report,null,2)+'\n');
const error=report.photo.flatMap(r=>r.views.map(v=>v.error));
console.log({geometry:report.roof,treads,water,routes:routes.length,samples:n,photoErrors:error});
assert(Math.max(...error)<13,'Reference registration drift');
const close=report.approach.map(q=>q.error).sort((a,b)=>a-b);
console.log({near:close.length,median:close[close.length/2],max:close.at(-1)});
assert(close[close.length/2]<10&&close.at(-1)<45,'Check east-bank approach');
