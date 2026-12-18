import {forests} from './foliage.mjs';
import {buildForecourt} from './forecourt.mjs';
import {administration} from './admin.mjs';
import {finishing} from './surfaces.mjs';
import {mkdirSync} from 'node:fs'; mkdirSync('../outputs',{recursive:true});
import {details} from './details.mjs';
import * as api from './mesh.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {paints} from './paint.mjs';
import {encode} from './glb.mjs';
import {buildSports} from './sports.js';
import {landmarks,wall,blocks,block,stairs} from './landmarks.mjs';
const {box,poly,face,cyl,rect,sign,inside,dist,line,cos,sin,hypot,PI,choose,rand,group,circle,rock,rod,clamp,instantiate}=api;
const data=JSON.parse(readFileSync('geo/campus.json','utf8'));
const a=.1921,co=cos(a),si=sin(a),tr=([x,z])=>[+((x-295)*co-(z-223)*si).toFixed(2),+((x-295)*si+(z-223)*co).toFixed(2)];
data.boundary=data.boundary.map(tr);
for(let cat of ['buildings','roads','waters','greens','sports','plazas','waterways','context']){
  for(let item of data[cat]){item.p=item.p.map(tr);item.c=tr(item.c);item.holes=item.holes.map(h=>h.map(tr))}
}
data.pois.forEach(i=>i.p=tr(i.p));
const hill=(x,z)=>{
  const u=(x+925)/210,v=(z+194)/234;
  const s=Math.max(0,1-(u*u+v*v));return s*s*(82+6*cos(x*.042)*sin(z*.03)+7*sin(x*.028+z*.019));
};
const ground=(x,z)=>hill(x,z);
const level=h=>(x,z)=>h+ground(x,z);
const closed=p=>p.concat([p[0]]);
const bounds=p=>{let xs=p.map(v=>v[0]),zs=p.map(v=>v[1]);return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]};
function divide(p,step=4){let q=[p[0]];for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],n=Math.max(1,Math.ceil(hypot(a-c,b-d)/step));
 for(let k=1;k<=n;k++)q.push([a+(c-a)*k/n,b+(d-b)*k/n])
}return q}
paints();finishing();
group('地形／校区地面');
rect(-310,-360,4550,3090,-.12,'#91a37a','草甸',18);
poly(data.boundary,-.015,'#8da363',[],'草甸',13);
group('地形／笔架山');
for(let i=-1140;i<-710;i+=6)for(let j=-432;j<48;j+=6){
 let p=[[i,j],[i,j+6],[i+6,j+6],[i+6,j]].map(([x,z])=>[x,ground(x,z)-.008,z]);
 if(p.every(v=>v[1]<.01))continue;
 for(let t of [[p[0],p[1],p[2]],[p[0],p[2],p[3]]])face(t,choose(['#779d58','#7fa25b','#86a95f','#80a25a']));
}
group('地形／校园周边');
for(let i=0;i<3;i++){
 let rows=[],N=136;
 for(let k=0;k<=N;k++){
   let t=PI*2*k/N,r=2160+i*385+170*sin(t*5+i),x=-294+r*sin(t),z=-377+r*cos(t)*.79;
   let H=100+37*i+40*cos(t*12+i)+33*sin(t*7)+rand()*46;
   if(k===N){rows.push(rows[0]);break}
   rows.push([[x*.76,-2,z*.73],[x*.91,H*.55,z*.88],[x,H,z],[x*1.13,2,z*1.13]])
 }
 for(let k=1;k<=N;k++)for(let j=0;j<3;j++){
   let [p,q,r,s]=[rows[k-1][j],rows[k][j],rows[k][j+1],rows[k-1][j+1]];
   let c=['#82a587','#7ca199','#89a6a9'][i];
   face([p,q,r],c,null,null,true);face([p,r,s],c,null,null,true)
 }
}
group('园林／绿地');
for(let g of data.greens){
 if(g.id===510567749||g.id===1457983406)continue;
 const small=g.id>=1318451156&&g.id<=1318451166||g.id>=1463010694;
 poly(g.p,small?.061:.003,small?'#74914e':'#829e59',g.holes,'草甸',9);
 if(small)line(closed(g.p),.43,.079,'#ddd6c2')
}
group('园林／铺装');
for(let q of data.plazas){
 poly(q.p,.026,'#f4f2eb',q.holes,'石板',12);
}
rect(0,-118,18,208,.067,'#f9f6ef','石板',10);
rect(-1,-190,93,6,.049,'#e6decf','石板',11);
rect(-1,-98,111,10,.055,'#e4d5bf','石板',10);
rect(-1,-31,104,23,.033,'#efebe2','石板',12);
for(const s of [-1,1]){
  for(const x of [8.7,10])rect(s*x,-120,.38,185,.075,'#b8a88e');
  for(let i=0;i<11;i++)rect(s*26,-43-16*i,51,.26,.042,'#bcb6a8');
}
group('园林／水系');
for(const q of data.waters){
 poly(q.p,.048,'#ffffff',q.holes,'湖水',21);
 line(closed(q.p),1.48,.055,'#bdbaa0');
 for(let h of q.holes){line(closed(h),1,.056,'#c8c3a8');poly(h,.04,'#91b667')}
}
data.waterways=data.waterways.filter(r=>r.id!==823060129);
for(const r of data.waterways){
 const w=r.tags.waterway==='canal'?7.8:5.6;
 line(r.p,w+2.25,.032,'#b4af96');line(r.p,w,.045,'#f6ffff','湖水',15);
}
const roadList=[],plantLines=[];
group('道路／校园道路');
function road(q){
 const {tags:t}=q,n=t.name||'',path=['path','footway','pedestrian','cycleway'].includes(t.highway);
 let wide=t.highway==='secondary'||n==='前湾港路',avenue=/海天|致远|Haitian|Zhiyuan/.test(n);
 let w=wide?10.5:path?t.highway==='pedestrian'?5.7:3.1:avenue?8.2:6.2;
 if(q.id===1463010701)w=8;
 let p=q.p;
 if(p.length<2)return;
 const elevated=p.some(([x,z])=>x<-695&&x>-1205&&z>-500&&z<90);
 if(elevated)p=divide(p,3.5);
 const height=h=>elevated?level(h+.086):h;
 const base=path?.073:avenue?.09:wide?.08:.086;
 line(p,w+(path?.48:3.7),height(base-.021),path?'#cbc5b3':'#e0daca');
 line(p,w,height(base),path?'#c2b8a4':wide?'#5f6266':avenue?'#696f72':'#7c8184',path?'石板':'沥青',path?7:5);
 for(let i=1;i<p.length;i++){
   let u=p[i-1],v=p[i],len=hypot(u[0]-v[0],u[1]-v[1]);
   roadList.push([u,v,w/2+(path?.35:1.55)]);
   if((wide||avenue)&&len>3){
     let x=(v[0]-u[0])/len,z=(v[1]-u[1])/len;
     for(let k=1;k<len-2;k+=8){
       rect(u[0]+x*k+.85*x,u[1]+z*k+.85*z,2.9,.145,base+.009,'#f8edc9',null,1,-Math.atan2(z,x));
     }
   }
 }
 if(!path&&!wide&&q.c[0]>-1690)plantLines.push({p:q.p,w,avenue});
}
for(let r of data.roads)road(r);
for(let r of data.context.filter(r=>r.group==='roads'&&['secondary','tertiary','trunk'].includes(r.tags.highway)))road(r);
group('道路／林间步道');
const scenic=[
 [[-8,-350],[-51,-333],[-92,-336],[-129,-356],[-163,-373],[-192,-390],[-260,-419],[-330,-405],[-409,-434]],
 [[0,-352],[44,-335],[84,-343],[146,-376],[191,-405],[222,-452],[322,-481],[381,-495]],
 [[-322,-642],[-282,-635],[-235,-632],[-184,-638],[-181,-711],[-197,-763],[-245,-768]],
 [[-311,-692],[-293,-676],[-265,-655],[-236,-637]],
 [[421,-409],[466,-403],[503,-402],[531,-389],[557,-386],[603,-393],[657,-404],[669,-450],[647,-495],[580,-516],[522,-519],[485,-507],[458,-486],[422,-451],[421,-409]],
 [[540,-390],[548,-428],[554,-455],[567,-474],[565,-498],[565,-518]]
];
for(let p of scenic)road({p,tags:{highway:'footway'},c:p[0]});
group('景观／东侧水榭');
function pavilion(x,z,y,r=4){
  cyl(x,y+.18,z,r+.4,r+.5,.36,'#dcd3ba',8);
  for(let i=0;i<8;i++){let t=i*PI/4;cyl(x+.83*r*sin(t),y+2.1,z+.83*r*cos(t),.14,.18,3.98,'#903e2e',8)}
  cyl(x,y+4.28,z,r*1.22,r*1.31,.44,'#344d53',8);
  cyl(x,y+5.23,z,r*.33,r*1.27,1.54,'#436162',8);
  cyl(x,y+6.21,z,.12,r*.49,.84,'#3b5055',8);
  cyl(x,y+6.73,z,.06,.18,.48,'#bc9052',8)
}
pavilion(-279,-673,.14,4.4);pavilion(664,-453,0,5);
pavilion(-850,-180,hill(-850,-180),5.2);
group('体育场馆／跑道与球场');
buildSports(api,data.sports);
const names={510567632:'J5',510567634:'J15',510567635:'J13',510567636:'J11',510567637:'S1',510567646:'J6',510567647:'行政楼',510567648:'J4',510567651:'J8',20022126:'J2',20030466:'J3',20030467:'J7',20146548:'J14',21430728:'J9',988812958:'大学生活动中心',1005578983:'校友之家',988812948:'学术交流中心',1331400238:'校医院'};
const skip=new Set([510567647,510567644,1329291642,1458907391,1467928730,1494852474,1478502611,1464155382]);
import {drawBuilding} from './facades.mjs';
function building(item,approx=false){
 const {id,tags:t}=item;
 if(skip.has(id))return;
 const name=names[id]||t['name:zh']||t.name||'';
 drawBuilding(item,approx,name,blocks,bounds)
}
data.buildings.forEach(b=>building(b));
function housing(x,z,w,d,ang=0){
 const p=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*cos(ang)+v*sin(ang),z-u*sin(ang)+v*cos(ang)]);
 if(p.some(([x,z])=>!inside(x,z,data.boundary)))return;
 if(blocks.some(b=>p.some(([x,z])=>inside(x,z,b.p))||inside(...b.p[0],p)))return;
 if(roadList.some(([a,b,w1])=>dist(x,z,a,b)<d*.5+w1+1&&Math.abs(b[1]-a[1])<Math.abs(b[0]-a[0])))return;
 const b={p,holes:[],id:20000000+data.buildings.length,tags:{building:'residential'},c:[x,z],approx:true};
 data.buildings.push(b);building(b,true);
}
for(let j=0;j<4;j++)for(let i=0;i<8;i++)housing(-1464+69*i,74+j*39+(i<5?(i-3)*10:0),53,15,i<4?-.19:.06);
for(let j=0;j<7;j++)for(let i=0;i<3;i++)housing(-1447+i*75,-194+j*35,56,15,.05);
for(let j=0;j<4;j++)for(let i=0;i<5;i++)housing(-909+i*76,94+j*29-i*13,56,15,.22);
for(let j=0;j<6;j++)for(let i=0;i<2;i++)housing(-601+i*83,-202+j*46,59,17,.06);
landmarks();administration(block);
group('教学与服务建筑／科技创新中心南庭');
rect(870.6,-316,63,33,.062,'#e3e0d7','石板',8);
rect(870.6,-283,9.4,34,.063,'#eeebe5','石板',8);
for(const s of [-1,1]){
  for(const u of [4.36,4.55])rect(870.6+s*u,-299,.109,65,.069,'#9f998d');
  for(let j=0;j<5;j++)rect(870.6+s*17,-329.6+j*6.9,23.7,.147,.068,'#a8a399');
}


forests();
group('proto_lamp');cyl(0,2.97,0,.082,.125,5.94,'#3c5052',7);cyl(0,.41,0,.153,.22,.82,'#364547',8);
box(0,6.03,0,.32,.25,1.25,'#435a5c');box(0,5.87,.35,.34,.13,.62,'#fff2d1');
group('proto_bench');
for(let h=0;h<4;h++)box(0,.47,-.235+.155*h,2.14,.085,.13,'#a7683f');
for(let j=0;j<2;j++)box(0,.72+j*.22,-.3,2.14,.16,.095,'#a96b46');
for(let s of [-1,1]){
  box(s*.81,.45,-.29,.084,.91,.085,'#364644');
  box(s*.81,.235,.21,.085,.46,.085,'#364644');
  box(s*.81,.39,0,.12,.09,.64,'#364644')
}
let O=new Map(),used=new Map();
const key=(i,j)=>i*10000+j,cs=40;
function index(p,entry,pad=0){
 const [x,z,u,v]=bounds(p);
 for(let i=Math.floor((x-pad)/cs);i<=Math.floor((u+pad)/cs);i++)
 for(let j=Math.floor((z-pad)/cs);j<=Math.floor((v+pad)/cs);j++){let k=key(i,j);if(!O.has(k))O.set(k,[]);O.get(k).push(entry)}
}
for(let b of blocks)index(b.p,{p:b.p,margin:2.4},2.4);
for(let q of [...data.waters,...data.sports,...data.plazas])index(q.p,{p:q.p,margin:.95},.95);
for(let [a,b,w] of roadList)index([a,b],{a,b,margin:w+.54},w+1);
for(let v of data.waterways)for(let i=1;i<v.p.length;i++)index([v.p[i-1],v.p[i]],{a:v.p[i-1],b:v.p[i],margin:4.8},5);
function occupied(x,z){
 if(Math.abs(x)<100&&z< -348&&z> -508||Math.abs(x)<51&&z> -75||Math.abs(x)<16&&z>-400&&z<0)return true;
 for(let item of O.get(key(Math.floor(x/cs),Math.floor(z/cs)))||[]){
   let {p,a,b,margin}=item;
   if(p?(inside(x,z,p)||p.some((a,i)=>dist(x,z,a,p[(i+1)%p.length])<margin)):dist(x,z,a,b)<margin)return true
 }return false;
}
const trees=[];
function tree(x,z,scale=1,force=false,type,space=5.95){
 if(!force&&occupied(x,z))return;
 if(x<-91&&x>-157&&z<20&&z>-43||x<-445&&x>-477&&z>-567&&z<-526||x>494&&x<521&&z>-565&&z<-526)return;
 const X=Math.floor(x/9),Z=Math.floor(z/9);
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  let A=used.get(key(X+i,Z+j));if(A&&A.some(([a,b])=>hypot(x-a,z-b)<space))return;
 }
 let k=key(X,Z);if(!used.has(k))used.set(k,[]);used.get(k).push([x,z]);
 let n=type??(rand()<.19?9+Math.floor(rand()*3):Math.floor(rand()*9));
 const h=ground(x,z);
 instantiate('proto_tree'+n,x,h,z,scale,rand()*PI*2,scale*(.91+rand()*.27));
 trees.push([x,z,scale,n]);
}
function bush(x,z,k=1){instantiate('proto_bush'+Math.floor(rand()*4),x,ground(x,z)+.03,z,k,rand()*PI)}
for(const s of [-1,1]){
  for(let j=0;j<15;j++){
    const z=-44-j*11.65;
    if(Math.abs(z+98)>6){tree(48*s,z,.95+rand()*.33,true,j%4===1?3:2);
    tree(65*s,z,.94+rand()*.36,false,7)}
    if(j%2===0)instantiate('proto_lamp',s*44,.05,z,1,0);
  }
  for(let i=0;i<3;i++){
    const z=-58-i*62;
    for(let k=0;k<4;k++)tree(s*(21+rand()*17),z-rand()*17,.7+rand()*.45,true,choose([0,2,5,9,11]));
  }
  for(let j=0;j<8;j++){
    instantiate('proto_bench',s*10.7,.06,-43-21.7*j,1,-s*PI/2);
    instantiate('proto_lamp',s*11.8,.06,-48-21.7*j,.86,0);
  }
  for(let i=0;i<7;i++){
    tree(s*(21+i*10),-368,.93,true,9);
    tree(s*(27+i*10),-493,1.02,true,2);
  }
  for(let i=0;i<4;i++)tree(s*(26+i*15),-36,.96,true,3);
  for(let i=0;i<7;i++)tree(s*(35+i*9),-263-i*i*.25,1.07,false,5);
  for(let i=0;i<11;i++)tree(s*(30+i*8),-324-i*i*.17,.86+rand()*.25,false,choose([2,4,9]));
}
for(let g of data.greens.filter(r=>r.id>=1318451156&&r.id<=1318451166||r.id>=1463010694&&r.id<=1463010697)){
 for(let i=0;i<g.p.length;i++){let [x,z]=g.p[i],[u,v]=g.p[(i+1)%g.p.length],L=hypot(u-x,v-z);
   for(let j=0;j<L;j+=1.65){const a=x+(u-x)*j/L,b=z+(v-z)*j/L;if(Math.abs(a)>8)bush(a,b,.73+rand()*.24)}
 }
}
for(const {p,w,avenue} of plantLines){
 let offset=rand()*5;
 for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[u,v]=p[i],L=hypot(u-x,v-z);if(L<.05)continue;
   const dx=(u-x)/L,dz=(v-z)/L;
   for(;offset<L;offset+=avenue?10.2:13.3){
     for(let s of [-1,1]){
       let spacing=(w/2+3.36+rand())*s,X=x+offset*dx-dz*spacing,Z=z+offset*dz+dx*spacing;
       if(!inside(X,Z,data.boundary))continue;
       if(avenue||rand()>.21)tree(X,Z,.79+rand()*.53,false,avenue?choose([1,2,3,5,6]):undefined);
       if(rand()<.26&&!occupied(X,Z))instantiate('proto_lamp',X+dx*2.49,ground(X,Z),Z+dz*2.49,.98,-Math.atan2(dz,dx));
     }
   }offset-=L;
 }
}
for(let j=0;j<18000;j++){
 const x=-1730+rand()*2835,z=-907+rand()*1162;
 if(!inside(x,z,data.boundary))continue;
 const wood=hill(x,z)>1||x>-410&&x<695&&z< -340&&z> -535;
 if(!wood&&rand()<.6)continue;
 tree(x,z,.68+rand()*.77,false,undefined,wood?6.2:8.4)
}
for(let j=0;j<1500;j++){
 const x=rand()*1090-420,z=-536+rand()*204;
 if(!occupied(x,z)&&rand()<.67)bush(x,z,.57+rand()*.91);
}
for(let j=0;j<600;j++){
 const x=-1135+rand()*411,z=-428+rand()*469;
 if(hill(x,z)>2.5)tree(x,z,.79+rand()*.62,false,undefined,5)
}
details(data,block);
group('周边／远景建筑');
for(let j=0;j<340;j++){
 const x=-2120+rand()*3600,z=-1470+rand()*2370;
 if(inside(x,z,data.boundary)||data.boundary.some((a,i)=>dist(x,z,a,data.boundary[(i+1)%data.boundary.length])<125))continue;
 if(z>115&&z<550&&x>-800||z<-1070||x<-1870||x>1200){
   let h=9+rand()*23,w=24+rand()*38,d=17+rand()*28;
   box(x,h/2-.2,z,w,h,d,choose(['#ccd0c2','#d0cabb','#d2c5b4','#adbcba']));
   box(x,h,z,w+.9,.72,d+.9,'#d9dbd0');for(let s of [-1,1])wall([x-w*.49*s,z+s*(d*.5+.05)],[x+w*.49*s,z+s*(d*.5+.05)],.38,h-.83,'银灰窗格',Math.round(h/3.6),3.78);
 }
}
data.places=[
 ['南大门',0,52,0,.114,'校门'],['泰山广场',0,-138,0,.085,'广场'],['J1 公共教学楼',-5,-206,.014,.143,'教学'],['图书信息中心',0,-330,0,.365,'图书馆'],['砚湖',-237,-640,-.26,.003,'湖畔'],['若水园',546,-383,-.39,.026,'湖畔'],['风雨操场',229,-583,.37,.008,'运动'],['钟楼广场',-382,-555,.087,.317,'广场'],['学苑餐厅',0,-551,0,.095,'生活'],['J14 公共教学楼',-316,-227,-.93,.12,'教学'],['学者餐厅',-462,-534,0,.187,'生活'],['学海餐厅',509,-532,0,.209,'生活'],['高地操场',-618,-342,0,.02,'运动'],['东门体育运动场',604,-184,0,.03,'运动'],['北大门',0,-931,PI,.104,'校门'],['工程实训中心',-1524,-254,0,.14,'教学'],['科技创新中心',871,-268,0,.2,'教学'],['笔架山',-908,-193,1.31,-.13,'山景'],['行政楼',-92,20,-.552,.284,'教学'],['学生公寓',-84,-547,-.68,.14,'生活']
].map(([name,x,z,yaw,pitch,type])=>({name,x,z,yaw,pitch,type}));
data.context=data.context.filter(r=>r.group==='roads'||r.group==='waters');data.blocks=blocks;data.stairs=stairs;
data.buildings=data.buildings.filter(b=>b.id!==1329291642);
// Keep the entrance axes open at the dining halls and the innovation centre.
for(let i=api.instances.length-1;i>=0;i--){
  const [n,x,,z]=api.instances[i];
  if(n==='proto_lamp'&&(Math.abs(x+462)<5&&z< -531&&z> -560||Math.abs(x-509)<5&&z< -530&&z> -559)
    ||n.startsWith('proto_tree')&&(Math.abs(x-871)<6.5&&z< -268&&z> -332 ||
      Math.abs(x+379)<8.5&&z< -551&&z> -598))api.instances.splice(i,1);
}
data.instances=api.instances;
buildForecourt(api,data);
data.route=[[0,52],[0,-23],[0,-55],[-1,-71],[-10,-80],[-16,-86],[-18.5,-94],[-15,-102],[-6,-111],[-1,-119],[0,-144],[0,-193],[0,-254],[0,-318],[0,-340],[0,-356]];
console.log('trees',trees.length,'blocks',blocks.length,'prototypes',api.instances.length);
writeFileSync('modeldata.json',JSON.stringify(data));
writeFileSync('../outputs/山东科技大学青岛校区.glb',encode(false));
writeFileSync('view.gz',gzipSync(encode(true),{level:6}));
