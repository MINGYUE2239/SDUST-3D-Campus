// Repeatable comparison against the three public photographs of the same
// shopfront. Correspondences are manual readings on a 1550 x 1048 browser
// image, including the margins. No photographs are copied into the project.
// https://qd.58.com/shangpu/89407795245532x.shtml  (19 Dec 2026 listing)
// Measurements and fitted cameras share input data. This is a registration
// check. It does not estimate survey accuracy or establish a current tenant.
import assert from 'node:assert/strict';
import {westProjection} from './market-west-check.mjs';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {frontage,fromFront,marketFloor,subway,stairGrade,lowerJoint,sillJoint,tierDepth,sillDepth,shopDatum,upperGrid,fasciaHeight} from './market-plan.js';
import {createCollision} from './collision.js';
import {levelAt} from './terrain.js';
const data=JSON.parse(read('modeldata.json','utf8'));
const S=data.street;
const shots=[
 {photo:8,cam:[-0.8268075,6.7670549,1.8623481,0.0924002,0.1189557,0.0094,716.0280302],groups:[
   [0,[4,300,150],[5,643,166],[6,954,190],[7,1172,201]],
   [1,[4,273,361],[5,635,375],[6,960,393],[7,1191,399]],
   [2,[4,239,498],[5,633,500],[6,954,517],[7,1185,513]],
   [3,[4,321,758],[5,624,754],[6,967,752],[7,1191,752]]
 ]},
 {photo:1,cam:[6.9626661,5.8980209,1.8985458,-0.7441091,0.1383041,0.0058199,687.3908282],groups:[
   [0,[0,318,480],[1,352,461],[2,391,443],[3,429,430],[4,510,394],[5,611,348],[6,757,275],[7,920,195]],
   [1,[0,317,538],[1,350,537],[2,387,529],[3,423,517],[4,502,500],[5,601,479],[6,754,452],[7,926,394]],
   [2,[2,390,580],[3,423,569],[4,508,565],[5,620,541],[6,772,538],[7,944,522],[8,1466,459]],
   [3,[3,415,672],[4,501,682],[5,611,724],[6,775,744],[7,965,763],[8,1444,875]]
 ]},
 {photo:4,cam:[-12.706786,5.8831124,1.8950552,0.8775132,0.0282071,-0.0081609,662.1058947],groups:[
   [0,[2,431,57],[3,624,155],[4,837,268],[5,933,321],[6,992,354],[7,1028,374],[8,1076,397]],
   [1,[2,428,285],[3,625,336],[4,843,403],[5,936,427],[6,994,446],[7,1031,456],[8,1078,471]],
   [2,[2,342,423],[3,605,456],[4,807,478],[5,922,489],[6,983,495],[7,1025,504],[8,1068,505]],
   [3,[2,341,729],[3,592,681],[4,801,635],[5,918,612],[6,986,606],[7,1024,599],[8,1081,591]]
 ]}
];
// The first index identifies fascia cap, bottom, lintel or doorway sill.
// Subsequent triples are [bay division, column, row].
const {sin,cos,hypot}=Math;
function project([cx,d,y,a,e,r,f],x,H,z){
 const u=(x-cx)*cos(a)-(d-z)*sin(a),t=(x-cx)*sin(a)+(d-z)*cos(a);
 const v=(H-y)*cos(e)-t*sin(e),b=(H-y)*sin(e)+t*cos(e);
 assert(b>0);
 return [775+f*(cos(r)*u+sin(r)*v)/b,524+f*(sin(r)*u-cos(r)*v)/b]
}
const front=S.bays.filter(b=>b.row==='八号楼南面'),west=S.bays.filter(b=>b.row==='西列');
assert.deepEqual(front.slice(0,8).map(b=>b.name),['古茗','刘八两牛肉板面','知音网咖','兰州拉面','自助小火锅','正新鸡排','啵啵鱼 石锅鸡','杨国福']);
assert.ok(front.slice(8).every(b=>!b.name),'Unverified sign beyond Yang Guo Fu');
assert.deepEqual(S.windowPiers,upperGrid);
assert.equal(upperGrid.length,9);
for(const [i,h] of [5.9,4.102,3.07,.54].entries())assert(Math.abs(fasciaHeight(h)-shopDatum[i])<1e-6);
assert.deepEqual(west.slice(0,2).map(b=>b.name),['友客','蜜雪冰城']);
assert.deepEqual(west.slice(-3).map(b=>b.name),['阿水大杯茶','品奈眼镜','7-ELEVEN']);
const bounds=[0];
for(const b of front){
 const [x,z]=fromFront(bounds.at(-1)+b.width/2,0);
 assert(hypot(x-b.xz[0],z-b.xz[1])<.001);
 assert(Math.abs(frontage.a-b.a)<.0001);
 bounds.push(bounds.at(-1)+b.width)
}
assert(Math.abs(bounds.at(-1)-frontage.w)<.0001);
// The first and last points on the south wall must coincide with OSM.
for(let i of [0,frontage.w]){
 const [x,z]=fromFront(i,0);
 assert(S.rings[2].some(([X,Z])=>hypot(X-x,Z-z)<.011))
}
const anchor=(bounds[5]+bounds[6])*.5;
const fmt=v=>Math.round(100*v)/100;
const rank=a=>{let sorted=a.slice().sort((x,y)=>x-y),n=sorted.length;return {count:n,
 median:fmt((sorted[n>>1]+sorted[(n-1)>>1])*.5),p90:fmt(sorted[Math.ceil(.9*n)-1]),max:fmt(sorted[n-1])}};
const samples=[],photos=[],abs=[];
for(let {photo,cam,groups} of shots){
 const errors=[];
 for(let [j,...pairs] of groups)for(let [k,u,v] of pairs){
    // Nominal construction planes. Small per-sign trim and steps need not
    // coincide with a single point where the photographed signs overlap.
    const adjust=j===2?lowerJoint[k]||0:j===3?sillJoint[k]||0:0;
    const v0=j===2&&k>=2&&k<=4?tierDepth:j===2?.29:j===3?sillDepth:.32;
    const [x,y]=project(cam,bounds[k]-anchor+adjust,shopDatum[j],v0);
    const e=hypot(x-u,y-v);
    samples.push([photo,j,k,u,v,fmt(x),fmt(y),fmt(e)]);errors.push(e);abs.push(e)
 }
 photos.push({photo,...rank(errors)})
}
const {test}=createCollision(data);
const stations=data.places.filter(p=>p.type==='小吃街');
for(let {name,x,z} of stations)assert(!test(x,z,.079),'Blocked viewpoint '+name);
let steps=0,maxChange=0;
for(let path of S.paths){
 for(let i=1;i<path.length;i++){
   let [a,b]=path[i-1],[x,z]=path[i],n=Math.ceil(hypot(x-a,z-b)/.05),last;
   for(let j=0;j<=n;j++){
      const X=a+(x-a)*j/n,Z=b+(z-b)*j/n,Y=levelAt(data,X,Z);
      assert(!test(X,Z,.058),'Path obstacle '+X+' '+Z);
      if(j)maxChange=Math.max(maxChange,Math.abs(last-Y));
      last=Y;steps++
   }
 }
}
assert(maxChange<=.19);
for(let w of [0,subway.run,subway.run+subway.landing,subway.flight]){
  for(let [x,z] of [[subway.start+w,subway.south],[subway.end-w,subway.north]])
    assert(Math.abs(marketFloor(x,z)-stairGrade(w))<.001)
}
const report={source:'https://qd.58.com/shangpu/89407795245532x.shtml',canvas:[1550,1048],
 basis:'八号楼前八间的共用门面分界线和四条高度线，拟合使用了同组照片。数值为图像内偏差，不能换算为建筑实测精度。',
 frontage:{wallMetres:fmt(frontage.w),upperSpans:upperGrid.length-1,
   visible:front.slice(0,8).map(b=>({shop:b.name,approxMetres:fmt(b.width)})),
   note:'挂牌称正新鸡排面宽 4 米。按建筑轮廓、窗柱和店招照片拟合的可见宽度约 3.05 米，不能认定二者口径相同。'},
 projected:rank(abs),photos,streetViews:stations.length,rows:S.kiosks.length,
 bays:S.bays.length,modules:S.kiosks.reduce((s,q)=>s+q.n,0),paths:S.paths.length,steps,maxChange:fmt(maxChange)};
const apartment=westProjection(S,project,rank,fmt);
console.log(report,'West',apartment.projected);
write('../outputs/北门小吃街核对.json',JSON.stringify({...report,samples,apartment},null,2)+'\n');
assert.equal(report.projected.count,73);
assert(report.projected.median<15&&report.projected.p90<39);
