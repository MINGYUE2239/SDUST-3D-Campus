// Re-project actual exported vertices into approximate archival camera
// frames. The normalized reference pixel coordinates below are hand-picked.
// This is an in-sample diagnostic, never a field measurement.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {views} from './airspace.js';
import assert from 'node:assert/strict';
const {sin,cos,abs,hypot,min,max}=Math;
const file=readFileSync('../outputs/山东科技大学青岛校区.glb');
const start=20+file.readUInt32LE(12);
const doc=JSON.parse(file.toString('utf-8',20,start));
const base='../outputs/几何核对/';
mkdirSync(base,{recursive:true});
function points(name,material){
 const row=doc.meshes.find(m=>m.name===name&&doc.materials[m.primitives[0].material].name===material);
 assert(row,'Missing '+name+' / '+material);
 const a=doc.accessors[row.primitives[0].attributes.POSITION],v=doc.bufferViews[a.bufferView];
 const p=new Float32Array(file.buffer,file.byteOffset+start+8+v.byteOffset,a.count*3);
 return Array.from({length:a.count},(_,i)=>Array.from(p.subarray(i*3,i*3+3)))
}
const front=points('J1 公共教学楼／双塔与连廊','J1 烧结砖').filter(([x,y,z])=>z>-275&&y>30);
const step=points('J1 公共教学楼／双塔与连廊','J1 花岗岩基座').filter(([x,y,z])=>z>-284&&y>=10);
const glazing=points('J1 公共教学楼／双塔与连廊','J1 铝窗3').filter(([x,y,z])=>z>-280);
const outerZ=max(...front.map(p=>p[2]));
const corners=front.filter(p=>abs(p[2]-outerZ)<.005);
const fields=corners.map(p=>abs(p[0])),half=min(...fields),edge=max(...fields);
const ctr=(half+edge)/2,top=corners[0][1];
assert(Math.abs(half*2-28.6)<.04);
assert.equal(glazing.length,7*2*4);
assert.equal(new Set(glazing.map(p=>p[1].toFixed(2))).size,4);
const beam=min(...step.map(p=>p[1])),depth=max(...step.map(p=>p[2]));
assert(beam>=11.7&&beam<13.1);
const gates=points('南大门／双弧门楼','建筑与景观').filter(([x,y,z])=>y>15.24&&z>0);
const outside=gates.reduce((a,b)=>a[0]>b[0]||a[0]===b[0]&&a[2]>b[2]?a:b);
const b=JSON.parse(readFileSync('modeldata.json'));
const roof=points('图书信息中心／主楼与裙楼','建筑与景观').filter(([x,y,z])=>y>=69.995&&z>-406);
const roofEdge=roof.reduce((a,b)=>a[0]>b[0]||a[0]===b[0]&&a[2]>b[2]?a:b);
// F20–F23 match position and direction. Their interactive lens is wider so
// that the differently cropped reference frames fit a common 16:9 canvas.
import {lenses as common} from './survey-lens.js';
function cast(q,p){
 const v=q.pose||views[q.i],x=p[0]-v.x,y=p[1]-v.y,z=v.z-p[2],t=v.yaw,j=-v.pitch;
 const X=x*cos(t)-z*sin(t),Z=x*sin(t)+z*cos(t);
 const Y=Z*sin(j)+y*cos(j),D=Z*cos(j)-y*sin(j);
 return [q.cx+q.f*(X*cos(q.roll)-Y*sin(q.roll))/D,q.cy-q.f*(X*sin(q.roll)+Y*cos(q.roll))/D]
}
const rows=[];
const round=v=>+v.toFixed(2);
function pair(name,[x,h,z],a,b,c){
 for(const [key,uv] of [['A',a],['B',b],['C',c]]){
   if(!uv)continue;
   for(let j=0;j<2;j++){
     const p=[(j*2-1)*x,h,z],screen=cast(common[key],p);
     const ref=uv.slice(2*j,2*j+2);
     rows.push([key,name+(j?'东':'西'),...p.map(round),...ref,...screen.map(round),round(hypot(ref[0]-screen[0],ref[1]-screen[1]))])
   }
 }
}
pair('J1 双塔正面砖墙上沿中心 · ',[ctr,top,outerZ],[659,413,767,413],[673,190,791,191],[609,129,709,129]);
pair('J1 门洞过梁下边 · ',[half,beam,depth],[674,472,753,472],[690,258,775,259],[622,187,696,187]);
pair('南大门弧顶端点 · ',outside,[384,872,933,870]);
pair('图书馆檐口 · ',roofEdge,[647,286,796,286],[650,83,808,85]);
const columns=doc.nodes.filter(n=>doc.meshes[n.mesh]?.name==='proto_dragon'&&n.translation?.[0]>0).sort((a,b)=>b.translation[2]-a.translation[2]);
assert.equal(columns.length,3);
const highest=points('proto_dragon','建筑与景观').reduce((h,p)=>max(h,p[1]),0);
for(let [index,tag,a] of [[0,'南',[613,740,759,739]],[1,'中',[628,668,761,668]],[2,'北',[638,609,763,609]]]){
 const [x,y,z]=columns[index].translation;
 assert(hypot(x-Math.abs(b.dragonColumns[index][0]),z-b.dragonColumns[index][1])<.012);
 pair('龙柱底座 · '+tag,[x,y,z],a);
 pair('龙柱顶部 · '+tag,[x,y+highest,z],null,null,[[577,266,740,266],[588,242,730,242],[596,227,722,227]][index]);
}
// Find the actual GLB corner near each design point. No substitute coordinates
// are projected if an author moves the tower or changes its mesh.
const train='工程实训中心／塔楼与玻璃幕墙';
const skin=points(train,'建筑与景观'),glass=points(train+'／镀膜玻璃','镀膜玻璃');
const podium=points('工程实训中心／实训裙房','建筑与景观'),office=points('科技园／综合服务楼','建筑与景观');
function westPair(name,pool,u,h,v,uv){
 const [x,z,a]=pool===office?[-1528.05,-286.957,.0458]:[-1533,-366,.043];
 for(let j=0;j<2;j++){
   const l=(j*2-1)*u,target=[x+l*cos(a)+v*sin(a),39.721+h,z-l*sin(a)+v*cos(a)];
   const dist=p=>hypot(p[0]-target[0],p[1]-target[1],p[2]-target[2]);
   const actual=pool.reduce((m,p)=>dist(p)<dist(m)?p:m);
   assert(dist(actual)<.05,name+' failed to locate vertex '+dist(actual).toFixed(3));
   const screen=cast(common.D,actual),ref=uv.slice(j*2,j*2+2);
   const gap=hypot(ref[0]-screen[0],ref[1]-screen[1]);
   assert(gap<6,name+' image deviation '+gap.toFixed(2));
   rows.push(['D',name+' · '+(j?'东':'西'),...actual.map(round),...ref,...screen.map(round),round(gap)])
 }
}
westPair('塔楼外沿',skin,33.1005,91.642,-6.665,[260,32,419,32]);
westPair('中央顶冠',skin,27.051,93.8965,-6.305,[274,26,406,26]);
westPair('玻璃上沿',glass,22.38,88.31,-7.1515,[286,40,393,40]);
westPair('裙房上沿',podium,33.171,29.543,27.363,[246,191,430,191]);
westPair('服务楼檐',office,38.69,20.626,.05,[204,242,493,242]);
westPair('入口上沿',office,9.9445,21.74,2.0815,[311,239,386,239]);
// Ground views reference south-facing facade coordinates. Use the nearest
// GLB mesh vertex, retaining millimetre precision for the close-up plates.
const hotel='学术交流中心／宾馆与书香酒店',lab='研究院／南立面十列窗及悬挑';
const cornersE=points('研究院／庭院与北翼','建筑与景观'),beltE=points(lab,'建筑与景观');
const doorE=points('研究院／南门厅、雨篷和金字牌匾','建筑与景观');
const skinF=points(hotel,'建筑与景观'),brickF=points(hotel,'J1 烧结砖');
const doorF=points('学术交流中心／门头、首层廊窗及花台','建筑与景观');
function groundPair(key,label,pool,l,r,h,depth,uv){
 const a=key==='E'?0:-Math.atan2(1.94,30.16);
 const reg=b.buildings.find(q=>q.registration?.court==='west').registration;
 const k=key==='E'?reg.k:1;
 const [x,z]=key==='E'?reg.front:[-512.07,-689.86];
 for(let j=0;j<2;j++){
   const u=(j?r:l)+(key==='F'?4.071:0);
   const target=[x+k*(u*cos(a)+depth*sin(a)),h*k,z+k*(-u*sin(a)+depth*cos(a))];
   const dist=p=>hypot(...p.map((v,i)=>v-target[i]));
   const found=pool.reduce((a,b)=>dist(a)<dist(b)?a:b);
   assert(dist(found)<.041,label+' could not locate mesh vertex. Gap '+dist(found).toFixed(4));
   const ref=uv.slice(2*j,2*j+2),screen=cast(common[key],found);
   const err=hypot(...screen.map((v,i)=>v-ref[i]));
   assert(err<(key==='E'?5:6),label+' image deviation '+err.toFixed(2));
   rows.push([key,label+' · '+(j?'东':'西'),...found.map(f=>+f.toFixed(5)),...ref,...screen.map(round),round(err)])
 }
}
groundPair('E','女儿墙上沿',cornersE,-30.962,30.962,59.6,0,[172,35,841,25]);
groundPair('E','砖墙下沿',cornersE,-30.962,30.962,18.6,0,[70,454,934,452]);
groundPair('E','裙房檐口',beltE,-31.2665,31.2665,15.8645,.503,[53,489,955,488]);
groundPair('E','最高层挑檐',beltE,-14.2,30.69,47.74,2.227,[333,115,872,107]);
groundPair('E','最低层挑檐',beltE,-14.2,30.69,24.79,2.227,[303,362,927,359]);
groundPair('E','牌匾顶角',doorE,-10.53,10.53,12,3.671,[329,534,660,534]);
groundPair('E','雨篷边缘',doorE,-11.675,11.675,10.24,3.671,[309,562,681,562]);
groundPair('F','砖墙外角',brickF,-6.366,6.366,20.066,2.506,[474,52,814,116]);
groundPair('F','砖墙内角',brickF,-3.03,3.03,20.066,2.506,[572,69,733,101]);
groundPair('F','顶层西窗台',skinF,-5.683,-3.713,16.671,2.612,[498,146,555,154]);
groundPair('F','顶层东窗台',skinF,3.713,5.683,16.671,2.612,[757,186,805,194]);
groundPair('F','二楼西窗台',skinF,-5.683,-3.713,7.671,2.612,[496,407,558,411]);
groundPair('F','二楼东窗台',skinF,3.713,5.683,7.671,2.612,[777,430,833,432]);
groundPair('F','门楣上沿',doorF,-9.3545,-2.5255,4.1155,5.6425,[363,511,637,517]);
groundPair('F','玻璃雨篷',doorF,-8.575,-3.305,4.753,7.363,[401,470,633,478]);
const westG=points('科技创新中心／西翼七层楼','建筑与景观'),eastG=points('科技创新中心／东翼七层楼','建筑与景观');
const capGW=points('科技创新中心／西侧塔冠分格','建筑与景观'),capGE=points('科技创新中心／东侧塔冠分格','建筑与景观');
function pitchPoint(label,pool,u,h,v,X,Y){
 const a=-.0027,pt=[871+u*cos(a)+v*sin(a),h,-345.42-u*sin(a)+v*cos(a)];
 fieldCheck(label,pool,pt,X,Y)
}
function fieldCheck(label,pool,pt,X,Y){
 const dis=p=>hypot(p[0]-pt[0],p[1]-pt[1],p[2]-pt[2]);
 const found=pool.reduce((a,b)=>dis(a)<dis(b)?a:b);
 assert(dis(found)<.02,label+' missing by '+dis(found).toFixed(5));
 const ref=[X,Y],screen=cast(common.G,found);
 const err=hypot(...screen.map((v,i)=>v-ref[i]));
 assert(err<8,label+' deviation '+err.toFixed(2));
 rows.push(['G',label,...found.map(f=>+f.toFixed(5)),...ref,...screen.map(round),round(err)])
}
// Independent viewing direction for the two wings of the institute.
// The points constrain roof relationships, not a survey datum.
const northG=points('研究院／北楼玻璃窗墙与百叶','建筑与景观');
const {front:[fu,fv],k:scale,frontHeight}=b.buildings.find(q=>q.registration?.court==='west').registration;
for(const [name,u,v,x,y,north] of [
 ['北翼西北角',-33.012,-73.2,298,196.7,true],['北翼西南角',-33.012,-52,339,194.75,true],
 ['南楼西北角',-30.962,-21.451,403.2,212.5],['南楼西南角',-30.962,0,449,209.25],['南楼东南角',30.962,0,535.5,222]
])fieldCheck('研究院'+name,north?northG:cornersE,[fu+scale*u,north?59.6:frontHeight,fv+scale*v],x,y);
pitchPoint('西翼北檐',westG,-72.166,31.587,-12.733,710.5,173);
pitchPoint('西翼南檐',westG,-72.166,31.587,36.723,1013.5,153);
pitchPoint('西翼回折',westG,-44.5345,31.587,36.948,1053,172);
pitchPoint('西屏北角',westG,-73.214,22.416,-13.605,700.5,231.5);
pitchPoint('西屏南角',westG,-73.214,22.416,37.595,1021,217);
pitchPoint('西屏回折',westG,-44.4215,22.8,37.4035,1063.5,227);
pitchPoint('塔顶西北',capGW,-30.796,54.25,-13.324,798,71);
pitchPoint('塔顶西南',capGW,-30.796,54.25,13.324,935.5,58);
pitchPoint('塔顶东南',capGE,30.796,54.25,13.324,1019.5,106.5);
pitchPoint('东翼西檐',eastG,44.5345,31.587,36.948,1152.5,219);
pitchPoint('东翼东檐',eastG,71.9415,31.587,36.948,1174,229);
pitchPoint('东屏西角',eastG,44.4215,22.8,37.4035,1159.5,262.5);
pitchPoint('东屏东角',eastG,72.0545,22.8,37.4035,1180,268);
// The canopy, solid wall, door heads and window heads can be read above
// the audience. Each point is taken from actual vertices, even for the
// middle of an opening, where we average the two mesh corners.
const gymH='东门体育运动场／西看台';
const concreteH=points(gymH,'建筑与景观'),glassH=points(gymH+'／镀膜玻璃','镀膜玻璃'),windowH=points(gymH,'银边窗');
function stadium(label,pool,u,y,z,half,uv){
 for(let i=0;i<2;i++){
   const corners=[-1,1].map(s=>{
     const target=[558.735+z,y,-256.635-u*(i?1:-1)+s*half];
     const d=v=>hypot(...v.map((x,j)=>x-target[j]));
     const p=pool.reduce((a,b)=>d(a)<d(b)?a:b);
     assert(d(p)<.015,label+' missing by '+d(p).toFixed(4));
     return p
   });
   const found=corners[0].map((q,i)=>(q+corners[1][i])/2);
   const ref=uv.slice(i*2,i*2+2),screen=cast(common.H,found);
   const err=hypot(...screen.map((v,i)=>v-ref[i]));
   assert(err<6,label+' deviation '+err.toFixed(2));
   rows.push(['H',label+' · '+(i?'北':'南'),...found.map(f=>+f.toFixed(5)),...ref,...screen.map(round),round(err)])
 }
}
stadium('挑檐上角',concreteH,17.418,11.434,2.311,0,[299,132,755,131]);
stadium('挑檐下角',concreteH,17.418,10.682,2.311,0,[300,142,754,140]);
stadium('主席台墙顶',concreteH,16.205,8.062,-7.692,0,[348,189,705,188]);
stadium('门楣中心',glassH,14.242,6.261,-7.5825,.9635,[369,208,683,208]);
stadium('窗顶中心',windowH,9.487,6.258,-7.607,.73,[422,208,630,208]);
stadium('窄窗下沿',windowH,9.487,4.306,-7.607,.73,[422,228,630,228]);
stadium('下层柱顶',concreteH,14.791,3.242,.3595,.311,[342,239,711,239]);
// Test the fitted wing by floor. Only the first three bays on each side
// of each tower have the sixth floor seen in the frontal aerial.
const wingJ='J1 公共教学楼／弧形楼与金属挑檐';
const storeys=Array(6).fill(0);
for(let i=0;i<3;i++){
 const glazing=points(wingJ,'J1 铝窗'+i);
 assert.equal(glazing.length%4,0);
 for(let j=0;j<glazing.length;j+=4){
  const y=glazing.slice(j,j+4).reduce((a,p)=>a+p[1]/4,0);
  const level=Math.round((y-2.498)/4.35);
  if(level===5)assert(abs(glazing[j][0])<43,'Sixth floor extended to the outer wing');
  storeys[level]++
 }
}
assert.deepEqual(storeys,[68,68,68,68,68,12]);
// Use actual exported vertices for each reference point. For spherical
// objects and lamp heads, reconstruct the centre from antipodal vertices.
function landmark(key,label,pool,targets,ref,limit){
 const vertices=targets.map(target=>{
   const dist=p=>hypot(...p.map((v,i)=>v-target[i]));
   const found=pool.reduce((a,b)=>dist(a)<dist(b)?a:b);
   assert(dist(found)<.025,label+' missing by '+dist(found).toFixed(4));
   return found
 });
 const p=vertices[0].map((_,i)=>vertices.reduce((a,v)=>a+v[i]/vertices.length,0));
 const screen=cast(common[key],p),err=hypot(...screen.map((v,i)=>v-ref[i]));
 assert(err<limit,label+' deviation '+err.toFixed(2));
 rows.push([key,label,...p.map(f=>+f.toFixed(5)),...ref,...screen.map(round),round(err)])
}
const flagScene='泰山广场／升旗台与思源双鼎';
const flagI=points(flagScene,'建筑与景观'),globeI=points(flagScene,'两仪石 · 晶粒');
const baseI=points('J1 公共教学楼／双塔与连廊','J1 花岗岩基座');
const signs=[-1,1];
for(const s of signs){
 const a=-s*.28,x=s*(s>0?14.832:14.616),direction=s>0?'东':'西';
 const pixels=s<0?[[53,55],[258,60],[70,178],[265,173]]:[[774,53],[992,45],[767,170],[976,176]];
 for(let j=0;j<4;j++){
  const u=(j%2?1:-1)*4.2365,y=j<2?9.903:4.989;
  const pt=[x+u*cos(a)+.187*sin(a),y,-194.156-u*sin(a)+.187*cos(a)];
  landmark('I',direction+'屏 · '+['左上','右上','左下','右下'][j],flagI,[pt],pixels[j],10)
 }
 landmark('I',direction+'塔基座内角',baseI,[[s*14.3,7.52,-274.472]],[s>0?636:405,85],10);
 landmark('I',direction+'塔基座外角',baseI,[[s*23.58,7.52,-274.472]],[s>0?712:328,84],10);
 landmark('I',direction+'侧石球中心',globeI,signs.map(q=>[s*12.979,1.057+q*.799,-263.472]),[s>0?634:404,144],10);
 landmark('I','北岸'+direction+'侧灯顶',flagI,signs.map(q=>[s*18.215+q*.396,3.7435,-242.913+q*.396]),[s>0?723:317,133],10)
}
landmark('I','南岸东侧灯脚',flagI,signs.map(q=>[18.117+q*.1535,.8755,-214.079+q*.0785]),[807,208],10);
landmark('I','升旗台正中基座',flagI,signs.map(q=>[q*1.5455,1.0805,-206.38+q*1.2505]),[512,226],10);
const endJ=points(wingJ,'建筑与景观'),redJ=points(wingJ,'J1 烧结砖');
const topJ=points('J1 公共教学楼／双塔与连廊','建筑与景观');
const bankJ=points('墨水河／青石护坡、岸边坐凳和两侧平桥','建筑与景观');
// Low-resolution 2015 archive. Do not align with more recent buildings
// or vegetation. The distance to the bridge and back of the roof is loose.
for(const [pool,label,x,y,z,u,v] of [
 [endJ,'楼梯间西北角',-124.53627,30.0825,-327.06424,79,96],
 [endJ,'楼梯间西南角',-127.3378,30.0825,-321.46609,95,94],
 [endJ,'楼梯间东南角',-110.74373,30.0825,-313.16177,158,94],
 [endJ,'楼梯间顶饰上沿',-127.49992,28.3855,-321.44269,95,102.5],
 [endJ,'楼梯间顶饰下沿',-127.49992,26.5345,-321.44269,95.5,114.5],
 [endJ,'山墙上横带',-127.35728,21.6475,-321.37576,98.8,140.6],
 [endJ,'山墙第四横带',-127.35728,17.2675,-321.37576,99.2,164],
 [endJ,'山墙第三横带',-127.35728,12.8875,-321.37576,100.6,187.2],
 [endJ,'山墙第二横带',-127.35728,8.5075,-321.37576,102,209.8],
 [endJ,'山墙底横带',-127.35728,4.1275,-321.37576,103.5,228.8],
 [topJ,'西塔背面檐角',-23.0725,35.3615,-302.157,291.5,84],
 [topJ,'西塔正面檐角',-23.5935,35.3615,-274.51501,371.5,80],
 [topJ,'高檐后角',-42.8545,28.4565,-294.831,300,99.5],
 [topJ,'高檐前角',-42.8545,28.4565,-279.901,340,97.5],
 [bankJ,'西桥北端',-58.8611,0.3945,-237.92699,477,191],
 [bankJ,'西桥南端',-58.10873,0.369,-219.66298,534,194],
 [redJ,'西翼红砖外角',-123.48408,23.44,-304.84814,169,130]
])landmark('J',label,pool,[[x,y,z]],[u,v],14);
const libraryBody='图书信息中心／主楼与裙楼';
const library=points(libraryBody,'建筑与景观'),ticker=points(libraryBody,'标识_书香弥漫四周_灯箱');
// At two different heights in the source image the vertical louvres
// give 61 brightness peaks. Verify the 122 actual edges in the GLB.
const finCount=y=>new Set(library.filter(([x,h])=>abs(x-33.55)<.001&&abs(h-y)<.001).map(p=>p[2])).size/2;
assert.equal(finCount(67.9),61);
assert.equal(finCount(17.2),24);
assert.equal(finCount(55.8),37);
for(const [label,x,y,z,u,v] of [
  ['东立面檐口南',33.8,70,30.075,372,185],
  ['东立面檐口北',33.8,70,-33.075,640,155],
  ['西北檐口',-32.89,70,-35.285,747,204],
  ['东侧大窗外框南',33.82,55.8,14.91,429,241],
  ['东侧大窗外框北',33.82,55.8,-17.15,564,233],
  ['东侧大窗内框南',33.84,50.48,10.02,445,266],
  ['东侧大窗内框北',33.84,50.48,-12.26,545,261],
  ['东翼檐口南端',75.11,16.85,38.43,163,438],
  ['东翼檐口北端',75.11,16.85,-38.43,563,472],
  ['东翼南角下边',75.11,3.85,38.43,163,521],
  ['东翼北角下边',75.11,3.85,-38.43,563,566],
  ['北侧东裙房檐线',40.635,16.815,-38.655,667,440],
  ['北侧东裙房下沿',40.635,3.995,-38.5,667,520],
  ['北侧西裙房檐线',-74.885,16.815,-38.655,798,399],
  ['北侧西裙房下沿',-74.885,3.995,-38.5,798,453],
  ['东翼南格内角上',75.11,16.85,9.748,295,450],
  ['东翼北格内角上',75.11,16.85,-15.66,424,460],
  ['东翼南格内角下',75.11,3.85,9.748,295,541],
  ['东翼北格内角下',75.11,3.85,-15.66,424,557]
])landmark('K',label,library,[[x,y,z-433]],[u,v],11);
for(const [label,z,u,v] of [['南端遮阳片上端',24.92,391,192],['北端遮阳片上端',-27.16,613,169]]){
  landmark('K',label,library,signs.map(t=>[33.55,67.9,z-433+t*.182]),[u,v],8)
}
for(const [label,x,y,z,u,v] of [
  ['外门楣西',-16.395,18.77,35.56,95,181],
  ['外门楣东',16.395,18.77,35.56,1041,155],
  ['外门框西内角',-13.594,15.98,35.46,168,251],
  ['外门框东内角',13.594,15.98,35.46,974,232],
  ['内门框西内角',-12.712,14.836,34.68,199,293],
  ['内门框东内角',12.712,14.836,34.68,940,276],
  ['玻璃西上角',-12.55,14.507,31.335,243,339],
  ['玻璃东上角',12.55,14.507,31.335,895,326],
  ['屏幕左上',-5.59,11.3205,31.708,416,411],
  ['屏幕右上',5.59,11.3205,31.708,717,406],
  ['屏幕左下',-5.59,10.5055,31.708,416,433],
  ['屏幕右下',5.59,10.5055,31.708,720,428]
])landmark('L',label,label.startsWith('屏幕')?ticker:library,[[x,y,z-433]],[u,v],7);
// Project the actual arc and both complete rings of each J11 web joint.
const autoWall=points('J11／东门弧墙和双语院名','建筑与景观');
const truss=points('J11／东门钢桁架','建筑与景观');
const autoAngle=Math.PI/2-.013;
const atJ11=(u,y,v)=>[370.916+cos(autoAngle)*u+sin(autoAngle)*v,y,-191.013-sin(autoAngle)*u+cos(autoAngle)*v];
for(const [label,u,h,x,y] of [
  ['门墙左内角',-6.011,5.134,144,308],['门墙右内角',6.011,5.134,1158,317],
  ['左端上沿',-6.011,8.168,143,61],['门楣上沿',0,8.168,650,77],['右端上沿',6.011,8.168,1144,71],['门楣下沿',0,5.134,652,311]
]){
 const v=3.556+38.41-Math.sqrt(38.41**2-u**2);
 landmark('M',label,autoWall,[atJ11(u,h,v)],[x,y],12)
}
const trussTop=[[113,334],[282,333],[468,334],[659,337],[847,339],[1027,341],[1189,344]];
const trussLow=[[210,394],[380,394],[562,397],[742,397],[923,401],[1091,402]];
for(const high of [true,false]){
 const xs=high?[-5.647,-3.919,-1.965,0,1.965,3.919,5.647]:[-4.85,-2.996,-0.989,0.989,2.996,4.85];
 for(const [i,u] of xs.entries()){
   const center=atJ11(u,high?4.615:4.066,high?5.272:4.6575);
   const targets=Array.from({length:18},(_,j)=>{
     const a=Math.PI*2*j/9,r=high?(j<9?.063:.065):.059;
     return [center[0]+sin(a)*r,center[1]+(j<9?-.5:.5)*(high?.094:.091),center[2]+cos(a)*r]
   });
   landmark('M',(high?'上弦':'下弦')+'节点'+(i+1),truss,targets,(high?trussTop:trussLow)[i],6)
 }
}
// The J4 photo has no distant facade. These are local returns and stairs
// only; moving the complete portal would preserve these measurements.
const miningSteps=points('J4／南侧门廊和石阶','建筑与景观');
const miningDetails=points('J4／门框、电子屏与铭牌','建筑与景观');
const atJ4=(u,y,v)=>[-266.943+cos(.024)*u+sin(.024)*v,y,11.682-sin(.024)*u+cos(.024)*v];
for(const [label,x,y,z,u,v] of [
 ['左墙转角',-3.305,4.701,-3.13,208,64],
 ['中梁左',-.19,4.274,-3.13,526,106],['中梁右',.092,4.274,-3.13,554,106],
 ['第一级左',-3.259,.219,-.099,26,602],['第一级右',3.219,.219,-.099,1064,599],
 ['第二级左',-3.259,.366,-.438,53,567],['第二级右',3.219,.366,-.438,1031,564]
])landmark('N',label,miningSteps,[atJ4(x,y,z)],[u,v],7);
for(const [label,x,y,z,u,v] of [
 ['门框左上',-1.343,3.57,-2.99,405,173],['门框右上',1.343,3.57,-2.99,685,173],
 ['顶窗下沿左',-1.343,3.052,-2.99,405,227],['顶窗下沿右',1.343,3.052,-2.99,685,227],
 ['屏幕左上',-2.98,4.11,-2.917,233,116],['屏幕右上',3.286,4.11,-2.917,889,116],
 ['屏幕左下',-2.98,3.529,-2.917,233,176],['屏幕右下',3.286,3.529,-2.917,889,176],
 ['左铭牌上沿左',-2.87,3.353,-3.079,250,197],['左铭牌上沿右',-1.56,3.353,-3.079,385,197],
 ['右一上沿左',1.52,3.353,-3.079,702,197],['右一上沿右',2.84,3.353,-3.079,838,197],
 ['右二上沿左',3.006,3.353,-3.079,853,197],['右二上沿右',4.23,3.353,-3.079,980,197],
 ['右一下沿右',2.84,2.627,-3.079,838,273],['右二下沿右',4.23,2.627,-3.079,980,273]
])landmark('N',label,miningDetails,[atJ4(x,y,z)],[u,v],5);
// O and P are independent near-vertical photographs, each with its
// own square-pixel camera and principal point. North faces page right.
const carpetO=points('泰山广场／红苋花坛','红苋花毯');
const unitO=points('J2／泰山广场立面','建筑与景观');
const otherO=points('J3／泰山广场立面','建筑与景观');
const paintedO=points('J2／双内院和南北翼','塑胶颗粒');
landmark('O','圆花坛中心',carpetO,[-1,1].map(s=>[0,.471,-93.64+s*12.027]),[104,300],7);
const dragonO=doc.nodes.filter(n=>doc.meshes[n.mesh]?.name==='proto_dragon').map(n=>n.translation);
assert.equal(dragonO.length,6);
for(const [j,west,east] of [[0,[59,265],[58,334]],[1,[148,265],[146,337]],[2,[241,263],[239,340]]]){
  for(const s of signs){
    const [x,y,z]=columns[j].translation;
    landmark('O',['南','中','北'][j]+(s<0?'排西柱':'排东柱'),dragonO,[[s*x,y,z]],s<0?west:east,9)
  }
}
landmark('O','旗台基座',flagI,signs.map(i=>[i*1.5455,1.0805,-206.38+i*1.2505]),[343,304],8);
for(const [name,pool,x,y,z,u,v] of [
 ['西桥近水处南端',flagI,-49.2245,.254,-214.6815,362,198],
 ['西桥近水处北端',flagI,-49.634,.247,-237.88,413,200],
 ['东桥近水处北端',flagI,46.6487,.2435,-237.4625,410,410],
 ['J2 南檐角',unitO,-80.8255,20.533,-115.7898,115,106],
 ['J2 北檐角',unitO,-80.1416,20.465,-210.0778,358,116],
 ['J3 南檐角',otherO,77.7055,20.533,-116.5617,110,495],
 ['J3 北檐角',otherO,78.4406,20.533,-208.4518,351,497],
 ['J2 南院红地坪西南',paintedO,-122.7718,.106,-142.5441,209,37],
 ['J2 北院红地坪西南',paintedO,-122.5049,.106,-175.9046,282,38],
 ['J2 北院红地坪西北',paintedO,-122.4319,.106,-185.0313,301,38]
])landmark('O',name,pool,[[x,y,z]],[u,v],14);
for(const s of signs){
 landmark('O','J1 '+(s<0?'西':'东')+'塔前楼顶中心',topJ,signs.map(j=>[s*18.94+4.6535*j,35.3615,j<0?-274.515:-287.011]),s<0?[530,256]:[529,356],12);
 landmark('O','J1 '+(s<0?'西':'东')+'塔后楼顶中心',topJ,signs.map(j=>[s*19.104+3.9685*j,35.3615,j<0?-290.165:-302.157]),s<0?[572,258]:[571,356],12);
 landmark('O','J1 '+(s<0?'西':'东')+'端墙内侧北角',endJ,[[s*107.9422,30.0825,-318.7599]],[s<0?617:613,s<0?28:587],11)
}
const pitchP=points('风雨操场／场地','建筑与景观');
const blueP=points('风雨操场／西看台','建筑与景观');
landmark('P','足球场中心点',pitchP,signs.map(i=>[258.86+i*.3,.203,-656.76]),[451,383],5);
for(let i of signs)for(let j of signs){
 const corner=(i<0?'西':'东')+(j<0?'北':'南');
 landmark('P','足球场'+corner+'角',pitchP,signs.map(s=>[258.86+33.665*i+.0375*s,.19,-656.76+50*j+.0375*s]),[j<0?620:282,i<0?267:498],7);
 landmark('P','跑道'+corner+'切点',pitchP,[[258.86+46.193*i,.166,-656.76+42.1947*j]],[j<0?594:311,i<0?222:544],8)
}
for(const s of signs){
 const t=s<0?'北':'南';
 landmark('P','跑道'+t+'弯顶',pitchP,[[258.86,.166,-656.76+s*88.3877]],[s<0?750:152,383],8);
 landmark('P','看台'+t+'端前角',blueP,[[206.433,3.3185,-656.76+s*62.5505]],[s<0?670:229,199],8);
 landmark('P','看台'+t+'端背墙',blueP,[[191.6035,8.6098,-656.76+s*62.704]],[s<0?668:231,141],8)
}
for(const [kind,no,sport,centres,x,dx,dz] of [
 ['篮球',510567723,'basketball',[192,255,317,377,439,502,563],833,7.85,14.35],
 ['排球',510567725,'volleyball',[179,221,263,305,354,401,451,492,534,577],942,4.6,9.1]
]){
 const pool=points('运动场地／'+kind+' '+no,'塑胶颗粒');
 const courts=b.northCourts.filter(q=>q.sport===sport);
 assert.equal(courts.length,centres.length);
 for(const [i,q] of courts.entries()){
   const h=sport==='basketball'?.144:.145;
   landmark('P',kind+'场 '+(i+1)+' 中心',pool,signs.map(s=>[q.x+dx*s,h,q.z+dz*s]),[x,centres[i]],8)
 }
}

// Compare the same south-front corners in two independent photographs.
// Fit views Q and R separately. The original R is only 689 px across.
const southPoints=[
  ["主楼檐口",32.89,70,32.285,[357,55,668,57],[218,88,468,87]],
  ["朱红外框",9.6,65.35,32.785,[466,78,558,79],[305,101,379,101]],
  ["中窗竖框",13.36,67.76,32.25,[447,65,577,67],[290,95,395,95]],
  ["遮阳片带内上角",15.78,67.76,32.25,[436,65,589,67],[281,95,404,94]],
  ["外侧首片遮阳",29.242857,67.71,32.245,[377,65,648,67],[233,95,453,94]],
  ["南门楣",16.395,18.77,35.56,[442,276,578,277],[276,260,409,259]],
  ["门框上转角",13.594,15.98,35.46,[454,288,566,289],[287,271,398,271]],
  ["裙房檐线内角",38.72,17.84,38.655,[342,284,681,291],[167,254,520,252]],
  ["裙房檐线外角",74.885,17.84,38.655,[175,285,845,293],[8,254,682,252]],
  ["裙房外底角",74.885,3.995,38.5,[182,345,838,352],[6,317,684,316]],
  ["裙房内底角",38.72,3.995,38.5,[342,347,680,353],[166,317,520,316]],
  ["横格外上角",73.285,16.32,38.535,[184,292,836,300],[17,259,673,258]],
  ["横格内上角",49.27,16.32,38.535,[289,294,729,299],[122,259,566,258]],
  ["横格内下角",49.27,4.535,38.535,[295,340,725,346],[121,312,566,311]],
  ["横格外下角",73.285,4.535,38.535,[192,337,822,348],[16,312,672,311]],
  ["入口首级台阶",13.58,0,51.68,[445,395,570,396],[265,338,420,338]],
  ["红色翼墙外角",34.105,16.92,37.438,[359,289,661,293],[194,261,494,260]]
];
for(const [key,index] of [['Q',4],['R',5]]){
  for(const item of southPoints)for(const s of signs){
    const [name,x,y,z]=item,ref=item[index].slice(s<0?0:2,s<0?2:4);
    landmark(key,(s<0?'西 · ':'东 · ')+name,library,[[s*x,y,z-433]],ref,key==='R'&&name==='入口首级台阶'?15:11)
  }
}
const southFins=new Set(library.filter(([x,y,z])=>abs(z+400.755)<.001&&abs(y-67.71)<.001&&abs(x)>15.78&&abs(x)<30.475).map(p=>p[0]));
assert.equal(southFins.size/2,26,'South elevation has 13 stone fins on each side');
const mullions=new Set(library.filter(([x,y,z])=>abs(y-18.69)<.001&&abs(z+401.02)<.001&&abs(x)<7.25).map(p=>p[0]));
assert.equal(mullions.size/2-1,13,'Red screen opening count');
// S. Check jambs, full glass edges and bracket centres from exported vertices.
const j3Entry=points('J3／西门玻璃门厅','建筑与景观');
const j3EntryGlass=points('J3／西门玻璃门厅／镀膜玻璃','镀膜玻璃');
const j3LED=points('J3／西门玻璃门厅','标识_J3_求职驿站');
const j3Beam=points('J3／白钢挑梁','建筑与景观');
const j3Point=(x,y,z)=>[79.792+cos(-Math.PI/2-.008)*x+sin(-Math.PI/2-.008)*(z+.1),y,-162.493-sin(-Math.PI/2-.008)*x+cos(-Math.PI/2-.008)*(z+.1)];
for(const [name,x,y,v,ref,halfWidth] of [
 ['屏顶',3.739,3.964,0.543,[11,148,1019,159],0],
 ['屏底',3.739,3.244,0.543,[5,247,1023,253],0],
 ['玻璃侧窗上角',3.31,3.248,0.324,[88,252,948,258],0],
 ['玻璃侧窗下角',3.31,0.61,0.324,[74,605,964,599],0],
 ['上亮子外竖框',2.046,2.818,0.372,[254,306,789,309],0.032],
 ['门扇上角',0.99,2.818,0.372,[393,306,654,309],0.032],
 ['门扇下角',0.99,0.61,0.372,[388,606,658,604],0.032],
 ['立柱底',2.046,0.61,0.372,[241,607,800,603],0.032],
 ['外侧雨篷锚板',3.5425,4.222,0.378,[49,119,980,132],0.1215],
 ['中间雨篷锚板',2.1255,4.222,0.378,[242,123,801,129],0.1215],
 ['内侧雨篷锚板',0.7085,4.222,0.378,[431,126,616,127],0.1215]
])for(const s of signs){
 const pool=v===.543?j3LED:v===.324?j3EntryGlass:v===.378?j3Beam:j3Entry;
 const pts=(halfWidth?signs:[0]).map(d=>j3Point(s*x+d*halfWidth,y,v));
 landmark('S',(s<0?'北 · ':'南 · ')+name,pool,pts,s<0?ref.slice(0,2):ref.slice(2),8)
}
// North portrait T is occluded from just below the second waist line.
// Use the visible right edge of the west slot lintel and the east-side
// ends of the connecting gallery. Its opposite ends are behind the tower.
const j1Glass=points('J1 公共教学楼／双塔与连廊／镀膜玻璃','镀膜玻璃');
const northRefs=[[521,54],[590,45],[521,96],[590,88],[521,138],[590,132],[521,181],[590,176],[521,225],[590,220],[910,202],[910,150],[910,97],[910,44]];
for(const [i,ref] of northRefs.entries()){
 const east=i<10,x=east?i%2===0?23.059:15.149:-15.149;
 const n=east?5-Math.floor(i/2):i-9;
 const targets=signs.map(q=>[x,9.144+n*4.209+q*.1075,-302.4415]);
 landmark('T',(east?(i%2?'东塔内':'东塔外'):'西塔内')+' · 腰线 '+(n+1),topJ,targets,ref,7)
}
for(const s of signs){
 landmark('T','东塔高窗'+(s>0?'左上':'右上'),j1Glass,[[19.104+s*1.842,31.147,-302.437]],s>0?[538,39]:[571,34],8);
 landmark('T','西塔小檐'+(s>0?'左':'右'),topJ,signs.map(q=>[-19.104+s*2.155,27.754+q*.139,-303.016]),s>0?[933,16]:[979,11],11)
}
const bands=[[628,192],[628,152],[628,113],[628,99]];
for(const [i,ref] of bands.entries()){
 const y=i<3?16.693+i*4.22:26.388;
 landmark('T','北连廊东端 · 横线 '+(i+1),topJ,signs.map(q=>[15.149,y+q*(i===3?.088:.103),i===3?-296.225:-296.145]),ref,10)
}
// South portrait U uses both towers, glazing and beam edges independently.
for(const [name,x,y,z,ref,r,pool] of [
 ['双塔外顶',23.616,35.354,-274.3555,[244,143,713,145],0,topJ],
 ['双塔内顶',14.264,35.354,-274.3555,[332,143,627,145],0,topJ],
 ['玻璃窗顶',21,31.147,-274.235,[267,183,692,185],0,j1Glass],
 ['玻璃窗内顶',16.88,31.147,-274.235,[308,183,650,185],0,j1Glass],
 ['塔檐',21.598,27.754,-273.656,[259,214,698,216],0.139,topJ],
 ['首道腰线',23.58,30.189,-274.2305,[242,195,716,197],0.1075,topJ],
 ['次道腰线',23.58,25.98,-274.2305,[242,237,717,238],0.1075,topJ],
 ['三道腰线',23.58,21.771,-274.2305,[240,278,718,280],0.1075,topJ],
 ['四道腰线',23.58,17.562,-274.2305,[239,319,720,320],0.1075,topJ],
 ['五道腰线',23.58,13.353,-274.2305,[238,361,721,363],0.1075,topJ],
 ['连廊顶',14.409,26.388,-277.115,[337,232,622,233],0.088,topJ],
 ['上窗',13.8857,23.954,-277.272,[341,257,617,258],0,glazing],
 ['下窗',13.8857,19.87,-277.272,[341,296,617,297],0,glazing],
 ['上横线',14.3275,25.133,-277.195,[337,247,622,248],0.103,topJ],
 ['中横线',14.3275,20.913,-277.195,[337,286,622,287],0.103,topJ],
 ['下横线',14.3275,16.693,-277.195,[337,326,622,327],0.103,topJ],
 ['玻璃幕窗',14.2525,13.1995,-279.104,[341,375,616,376],0,j1Glass],
 ['梁底',14.3,12.145,-278.88,[341,389,615,390],0,baseI],
 ['挑檐',14.3275,29.088,-276.525,[337,215,621,215],0,topJ]
])for(const s of signs){
 const target=(r?signs:[0]).map(j=>[s*x,y+r*j,z]);
 landmark('U',(s<0?'西 · ':'东 · ')+name,pool,target,s<0?ref.slice(0,2):ref.slice(2),name==='梁底'?13:9)
}
const message=Object.keys(common).filter(k=>k!=='C').join('、')+' 的检查点参与了模型或相机调整。C 另用校门和图书馆定机位，以 J1 和龙柱做交叉观察。缺少实测控制点，图像偏差不代表现场精度。';
const cols=['参考图','特征','模型 X','模型 Y','模型 Z','照片 u','照片 v','模型 u','模型 v','图像距离 (px)'];
writeFileSync(base+'中轴照片投影.csv','\ufeff'+[cols,...rows].map(r=>r.join(',')).join('\r\n')+'\r\n');
const data={message,cameras:Object.fromEntries(Object.entries(common).map(([k,v])=>[k,{...v,...(v.pose||views[v.i])}])),portal:round(2*half),towerSpacing:round(2*ctr),bayCount:glazing.length/4,wingBaysByFloor:storeys,libraryFins:{full:finCount(17.2),short:finCount(55.8),total:finCount(67.9),south:southFins.size/2,screenGaps:mullions.size/2-1},features:rows.length};
writeFileSync(base+'中轴相机.json',JSON.stringify(data,null,2)+'\n');
console.log({opening:data.portal,towerDistance:data.towerSpacing,windows:data.bayCount,manualProjections:rows.length})
