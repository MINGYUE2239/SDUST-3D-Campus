import {academic,teachingIds} from './academic.mjs';
import {squareWings,squareIds} from './square-wings.mjs';
import {westLabs,westLabIds} from './west-labs.mjs';
import {westPark,parkIds} from './west-park.mjs';
import {housing,westernFlats} from './residences.mjs';
import {exchange,serviceIds} from './exchange.mjs';
import {eastHousing,bAreaIds} from './student-east.mjs';
import {community,dormIds} from './student-courts.mjs';
import {eastAcademic,eastIds} from './east-academic.mjs';
import {yanViews} from './yan-lake.mjs';
import {prepareLake} from './yan-plan.mjs';
import {waterfront} from './waterfront.mjs';
import {morning} from './morning.mjs';
import {gardenBorder} from './memorial-garden.mjs';
import {garden,pond} from './gardens.mjs';
import {culture} from './culture.mjs';
import {streets,pavingFinish} from './lanes.mjs';
import {alignWalks,yanCrossing} from './connections.mjs';
import {carving,lizhi,summitPavilion,mountainPath} from './stonework.mjs';
import {grade as hill} from './terrain.js';
import {buildTerrain,drape} from './landform.mjs';
import {clearPlanting} from './plant-clearance.mjs';
import planting from './geo/planting.json' with {type:'json'};
import {roofs} from './roofs.mjs';
import {visits} from './visits.mjs';
import {bakeWalks} from './navigation.mjs';
import {district} from './district.mjs';
import {market,marketViews} from './market.mjs';
import {downstream,riverfront,riverWater} from './riverfront.mjs';
import {forests,canopy} from './foliage.mjs';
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
import {viewpoints} from './viewpoints.mjs';
import {buildSports} from './sports.js';
import {scholarPlaza} from './scholar.mjs';
import {clockSquare} from './clock-square.mjs';
import {hospital,xueyuan} from './service.mjs';
import {northCampus,northIds} from './north.mjs';
import {southAxis,southGrove,riverside,riversideTrees} from './axis.mjs';
import {squareBeds,pondFlowers} from './taishan-gardens.mjs';
import {perimeter} from './perimeter.mjs';
import {eastGrounds,eastPlanting} from './east-grounds.mjs';
import {eastPortal} from './east-portal.mjs';
import {buildHike,isTrail} from './trail.mjs';
import {testGround} from './test-ground.mjs';
import {towers} from './towers.mjs';
import {localFinishes} from './site-kit.mjs';
import {landmarks,wall,blocks,block,stairs} from './landmarks.mjs';
const {box,poly,face,cyl,rect,sign,inside,dist,line,cos,sin,hypot,PI,choose,rand,group,circle,rock,rod,clamp,instantiate}=api;
const data=JSON.parse(readFileSync('geo/campus.json','utf8'));
const a=.1921,co=cos(a),si=sin(a),tr=([x,z])=>[+((x-295)*co-(z-223)*si).toFixed(2),+((x-295)*si+(z-223)*co).toFixed(2)];
data.boundary=data.boundary.map(tr);
for(let cat of ['buildings','roads','waters','greens','sports','plazas','waterways','context']){
  for(let item of data[cat]){item.p=item.p.map(tr);item.c=tr(item.c);item.holes=item.holes.map(h=>h.map(tr))}
}
data.pois.forEach(i=>i.p=tr(i.p));
// The OSM footway ends at the former stair landing. Cut it back to
// the surveyed portal to keep the paving outside the stair well.
const northApproach=data.roads.find(q=>q.id===1465498699);
if(northApproach)northApproach.p[0]=[42.39,-911];
alignWalks(data);squareBeds(data);
const lake=prepareLake(data);
const closed=p=>p.concat([p[0]]);
const bounds=p=>{let xs=p.map(v=>v[0]),zs=p.map(v=>v[1]);return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]};
function divide(p,step=4){let q=[p[0]];for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],n=Math.max(1,Math.ceil(hypot(a-c,b-d)/step));
 for(let k=1;k<=n;k++)q.push([a+(c-a)*k/n,b+(d-b)*k/n])
}return q}
paints();finishing();localFinishes();api.mineral();pavingFinish();
group('地形／校区地面');
downstream(data);data.crossRiver=true;
const surroundings=district(data);
import {excavation} from './b-dimensions.js';
import clipping from 'polygon-clipping';
import {stairHoles} from './market-plan.js';
// The south stair straddles the campus polygon. Subtract a notch instead of
// giving earcut an interior ring that extends outside its parent polygon.
for(let [edge,...holes] of clipping.difference([data.boundary],[stairHoles[0].p]))
 poly(edge.slice(0,-1),-.015,'#8da363',[...holes,excavation(),lake.p],'草甸',13);
buildTerrain(surroundings,lake.p);
group('园林／绿地');
for(let g of data.greens){
 if(g.id>=1457983420&&g.id<=1457983423||g.id===1474955301||g.id===510567749||g.id===1457983406)continue;
 const small=g.id>=1318451156&&g.id<=1318451166||g.id>=1463010694;
 poly(g.p,small?.061:.003,small?'#74914e':'#829e59',g.holes,'草甸',9);
 if(small)line(closed(g.p),.43,.079,'#ddd6c2')
}
group('园林／铺装');
for(let q of data.plazas){
 poly(q.p,.026,'#f4f2eb',q.holes,'石板',12);
}
group('园林／水系');
for(const q of data.waters){
 if(q.id===510567744)riverWater(q);
 else poly(q.p,q.level??.048,'#ffffff',q.holes,'湖水',21);
 if(q===lake)continue;
 line(closed(q.p),1.48,.055,'#bdbaa0');
 for(let h of q.holes){line(closed(h),1,.056,'#c8c3a8');poly(h,.04,'#91b667')}
}
data.waterways=data.waterways.filter(r=>r.id!==823060129);
for(const r of data.waterways){
 const w=r.tags.waterway==='canal'?7.8:5.6;
 line(r.p,w+2.25,.032,'#b4af96');line(r.p,w,.045,'#f6ffff','湖水',15);
}
const roadList=[],plantLines=[],laneRecords=[];
group('道路／校园道路');
function road(q){
 if(q.id===832523277||q.id===833453984)return;
 const {tags:t}=q,n=t.name||'',path=['path','footway','pedestrian','cycleway'].includes(t.highway);
 let wide=t.highway==='secondary'||t.highway==='trunk'||n==='前湾港路',avenue=/海天|致远|Haitian|Zhiyuan/.test(n);
 let w=wide?10.5:path?t.highway==='pedestrian'?5.7:3.1:avenue?8.2:6.2;
 if(q.id===1463010701)w=8;
 let p=q.p;
 if(p.length<2)return;
 const elevated=p.some(([x,z])=>x<-446);
 if(elevated&&p.some(([x])=>x>-1310))p=divide(p,path?1.37:2.36);
 else if(q.group==='roads')p=divide(p,9.81);
 const hillpath=isTrail(q.id);
 if(hillpath)w=2.11;
 const height=h=>elevated?h+(hillpath?.158:.108):h;
 const base=path?.073:avenue?.09:wide?.08:.086;
 if(!path)laneRecords.push({id:q.id,p:q.p,w,base:height(base),wide,avenue});
 if(!hillpath&&!q.customSurface)line(p,w+(path?.48:3.7),height(base-.021),path?'#cbc5b3':'#fafaf7',path?null:'人行道 · 透水砖',3.65);
 if(!hillpath&&!q.customSurface)line(p,w,height(base),path?'#c2b8a4':wide?'#5f6266':avenue?'#696f72':'#7c8184',path?'石板':'沥青',path?7:5);
 for(let i=1;i<p.length;i++){
   let u=p[i-1],v=p[i],len=hypot(u[0]-v[0],u[1]-v[1]);
   roadList.push([u,v,w/2+(path?.35:1.55)]);
   if(hillpath&&q.id>=1464155379&&q.id<=1464155381)mountainPath(u,v,i);

 }
 if(!path&&!wide&&q.c[0]>-1690)plantLines.push({p:q.p,w,avenue});
}
// The mapped approach ended through the folded canopy and planter.
// Retain its ID and campus connection. Register the last metres to the
// pedestrian opening and first nosing using the common survey line.
import {underWay} from './market-plan.js';
const gateApproach=data.roads.find(q=>q.id===1465498699);
gateApproach.p=[...underWay.slice(0,5).reverse(),[15.37,-891.955],[15.492,-887.765],...gateApproach.p.slice(-2)];
gateApproach.customSurface=true;
for(let r of data.roads)if(r.id!==1457983417)road(r);
// The old OSM ribbons span the west hillside and carry an extra .108 m
// offset. Stop both carriageways outside the rebuilt junction instead of
// drawing a higher median and narrower lanes through all three crossings.
function districtRoad(r){
 if(r.id!==510552633&&r.id!==510567778){road(r);return}
 for(let bound of [-108,271]){
   const p=[],inSide=x=>bound<0?x<bound:x>bound;
   for(let i=0;i<r.p.length;i++){
     const [x,z]=r.p[i];
     if(i){
        const [u,v]=r.p[i-1];
        if(inSide(x)!==inSide(u))p.push([bound,z+(v-z)*(bound-x)/(u-x)])
     }
     if(inSide(x))p.push(r.p[i])
   }
   if(p.length>1)road({...r,p})
 }
}
for(let r of data.context.filter(r=>r.group==='roads'&&['secondary','tertiary','trunk'].includes(r.tags.highway)))districtRoad(r);
group('道路／林间步道');
for(let {p} of data.pathLinks)road({p,tags:{highway:'footway'},c:p[0]});
group('体育场馆／跑道与球场');
buildSports(api,data,block);
const names={510567632:'J5',510567634:'J15',510567635:'J13',510567636:'J11',510567637:'S1',510567646:'J6',510567647:'行政楼',510567648:'J4',510567649:'J8',510567650:'S3',510567651:'S5',20022126:'J2',20030466:'J3',20030467:'J7',20146548:'J14',21430728:'J9',988812958:'大学生活动中心',1005578983:'校友之家',988812948:'学术交流中心',1331400238:'校医院'};
const skip=new Set([...northIds,...teachingIds,1005578990,1331400238,510567647,510567644,1329291642,1458907391,1467928730,1494852474,1478502611,1464155382,1330813498,1561659451,1463010684]);
import {drawBuilding} from './facades.mjs';
function building(item,approx=false){
 const {id,tags:t}=item;
 if(item.manual||westernFlats(id)||bAreaIds.includes(id)||dormIds.has(id)||serviceIds.has(id))return;
 if(skip.has(id)||squareIds.includes(id)||westLabIds.includes(id)||eastIds.includes(id)||parkIds.includes(id))return;
 const name=names[id]||t['name:zh']||t.name||'';
 drawBuilding(item,approx,name,blocks,bounds)
}
data.buildings.forEach(b=>building(b));
housing(data,block);
exchange(data,blocks);
landmarks();administration(block,data);
towers(data,block);
clockSquare(data,block);scholarPlaza(data,block);
southAxis(data,block);riverside(data,block);pondFlowers(data);
northCampus(data,block);academic(data,block);
eastHousing(data,block);
community(data,block);
squareWings(data,block);
westLabs(data,block);
westPark(data,block);
eastAcademic(data,block);
carving();garden(data,block);pond(data,block);lizhi(data,block);summitPavilion(data,block);
waterfront(data,block);
yanCrossing(data,block);
culture(data,block);
hospital(data,block);xueyuan(data,block);
eastPortal(data,block);eastGrounds(data,block);
streets(data,block,laneRecords);riverfront(data,block);
perimeter(data,block);
const reserved=(x,z)=>data.noTrees.some(([u,v,w,d])=>Math.abs(x-u)<w&&Math.abs(z-v)<d);

forests();canopy();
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
// A facade's public approach should not depend on where the forest PRNG
// happened to leave a gap on this build. Keep street trees off entrance axes.
for(let b of data.buildings)if(b.door){
 const [x,z,turn]=b.door,at=t=>[x+sin(turn)*t,z+cos(turn)*t],a=at(0),v=at(13.5);
 index([a,v],{a,b:v,margin:2.17},2.2)
}
for(let q of [...data.waters,...data.sports,...data.plazas])index(q.p,{p:q.p,margin:.95},.95);
for(let [a,b,w] of roadList)index([a,b],{a,b,margin:w+.54},w+1);
for(let q of data.walks||[])for(let i=1;i<q.p.length;i++)index([q.p[i-1],q.p[i]],{a:q.p[i-1],b:q.p[i],margin:q.w*.5+1.211},q.w*.5+1.28);
for(let v of data.waterways)for(let i=1;i<v.p.length;i++)index([v.p[i-1],v.p[i]],{a:v.p[i-1],b:v.p[i],margin:4.8},5);
function occupied(x,z){
 if(reserved(x,z))return true;
 if(Math.abs(x)<100&&z< -348&&z> -508||Math.abs(x)<51&&z> -75||Math.abs(x)<16&&z>-400&&z<0)return true;
 for(let item of O.get(key(Math.floor(x/cs),Math.floor(z/cs)))||[]){
   let {p,a,b,margin}=item;
   if(p?(inside(x,z,p)||p.some((a,i)=>dist(x,z,a,p[(i+1)%p.length])<margin)):dist(x,z,a,b)<margin)return true
 }return false;
}
const trees=[];
// Surveyed rows take precedence over the general planting passes.
for(let [n,x,,z] of api.instances)if(n.startsWith('proto_tree')){
 let k=key(Math.floor(x/9),Math.floor(z/9));
 if(!used.has(k))used.set(k,[]);used.get(k).push([x,z]);
}
function tree(x,z,scale=1,force=false,type,space=5.95){
 if(reserved(x,z))return;
 if(!force&&occupied(x,z))return;
 if(x<-91&&x>-157&&z<20&&z>-43||x<-445&&x>-477&&z>-567&&z<-526||x>494&&x<521&&z>-565&&z<-526)return;
 const X=Math.floor(x/9),Z=Math.floor(z/9);
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  let A=used.get(key(X+i,Z+j));if(A&&A.some(([a,b])=>hypot(x-a,z-b)<space))return;
 }
 let k=key(X,Z);if(!used.has(k))used.set(k,[]);used.get(k).push([x,z]);
 let n=type??(rand()<.19?9+Math.floor(rand()*3):Math.floor(rand()*9));
 const h=0;
 instantiate('proto_tree'+n,x,h,z,scale,rand()*PI*2,scale*(.91+rand()*.21));
 trees.push([x,z,scale,n]);
 return true;
}
function bush(x,z,k=1){instantiate('proto_bush'+Math.floor(rand()*4),x,.03,z,k,rand()*PI)}
// Stable initial state from the reviewed planting layout. Subdividing
// sculpture, masonry or signage above must not rearrange lamps and trees.
api.startSequence(2667985153);
for(const s of [-1,1]){
  for(let i=0;i<7;i++){
    // The new paved forecourt has its own planted grid. Keep the landscape seed.
    rand();rand();
    tree(s*(27+i*10),-493,1.02,true,2);
  }
  for(let i=0;i<7;i++)tree(s*(35+i*9),-263-i*i*.25,1.07,false,5);
  for(let i=0;i<11;i++)tree(s*(30+i*8),-324-i*i*.17,.86+rand()*.25,false,choose([2,4,9]));
}
for(let g of data.greens.filter(r=>r.id>=1318451156&&r.id<=1318451166)){
 for(let i=0;i<g.p.length;i++){let [x,z]=g.p[i],[u,v]=g.p[(i+1)%g.p.length],L=hypot(u-x,v-z);
   for(let j=0;j<L;j+=1.65){const a=x+(u-x)*j/L,b=z+(v-z)*j/L;if(Math.abs(a)>9.5&&!(Math.abs(b+201.52)<3.13||b< -184.6&&Math.abs(a)<27.4))bush(a,b,.73+rand()*.24)}
 }
}
// South bank of the Moshui. Interleave willows along the water with the
// taller ginkgos by the walk. Leave every bridge and crossing clear.
for(const {id,p} of data.waterways.filter(q=>q.id===510567629)){
 let off=3.57;
 for(let j=1;j<p.length;j++){
  let [x,z]=p[j-1],[a,b]=p[j],l=hypot(a-x,b-z);
  for(;off<l;off+=8.961){
    let dx=(a-x)/l,dz=(b-z)/l;
    if(Math.abs(x+off*dx)<55)continue;
    let i=Math.round(off/8.961)+j;
    let gap=i%3?6.751:7.75;
    let X=x+off*dx-dz*gap,Z=z+off*dz+dx*gap;
    const grew=tree(X,Z,.91+rand()*.154,false,i%3===0?'Ginkgo':'Willow',5.382);
    if(grew&&i%3===2){
      const u=X+dx*4.69,v=Z+dz*4.69;
      tree(u,v,.617+rand()*.158,false,'Bloom2',3.239)
    }
  }
  off-=l
 }
}
// Keep road and forest generation independent of work on the lakeshore.
// Checkpoints use the sequence of the previously reviewed planting plan.
for(const [index,{p,w,avenue}] of plantLines.entries()){
 const checkpoint=planting.roads[index];
 if(checkpoint&&hypot(p[0][0]-checkpoint[0][0],p[0][1]-checkpoint[0][1])<.01)api.startSequence(checkpoint[1]);
 let offset=rand()*5;
 for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[u,v]=p[i],L=hypot(u-x,v-z);if(L<.05)continue;
   const dx=(u-x)/L,dz=(v-z)/L;
   const oldCampus=x>-543&&x<648;
   let j=0;
   for(;offset<L;offset+=avenue?7.932:oldCampus?8.683:10.58,j++){
     for(let s of [-1,1]){
       let spacing=(w/2+2.97+rand()*.426)*s,X=x+offset*dx-dz*spacing,Z=z+offset*dz+dx*spacing;
       if(!inside(X,Z,data.boundary))continue;
       if(avenue||rand()>(oldCampus?.04:.128)){
         const tp=avenue?'Plane'+((j+1)%2):oldCampus?choose(['Plane0','Plane1','Plane1','Ginkgo',1,4,5]):undefined;
         let grew=tree(X,Z,(avenue?1.053:.91)+rand()*.22,false,tp);
         if(grew&&oldCampus&&j%4!==0){
           for(let a=-2;a<=2;a++){
             let u=X+dx*a*1.187-.049*dz,v=Z+dz*a*1.187+.049*dx;
             if(!occupied(u,v))instantiate(j%3?'proto_bush2':'proto_winePom',u,.026,v,.824+rand()*.091,j+rand(),.438+rand()*.103)
           }
         }
       }
       if((j+(s+1))%4===0&&offset>3.38&&L-offset>4.62){
         let u=X+dx*3.29+.68*dz*s,v=Z+dz*3.29-.68*dx*s;
         if(!occupied(u,v))instantiate('proto_lamp',u,0,v,.991,-Math.atan2(dz,dx)+(s>0?PI:0))
       }
     }
   }offset-=L;
 }
}
for(let j=0;j<18000;j++){
 if(planting.scatter[j]!==undefined)api.startSequence(planting.scatter[j]);
 const x=-1730+rand()*2835,z=-907+rand()*1162;
 if(!inside(x,z,data.boundary))continue;
 const wood=hill(x,z)>20&&x>-1198||x>-410&&x<695&&z< -340&&z> -535;
 if(!wood&&rand()<.6)continue;
 tree(x,z,.68+rand()*.77,false,undefined,wood?6.2:8.4)
}
api.startSequence(planting.garden);
for(let j=0;j<1500;j++){
 const x=rand()*1090-420,z=-536+rand()*204;
 if(!occupied(x,z)&&rand()<.67)bush(x,z,.57+rand()*.91);
}
for(let j=0;j<600;j++){
 const x=-1135+rand()*411,z=-428+rand()*469;
 if(hill(x,z)>13.5)tree(x,z,.79+rand()*.62,false,undefined,5)
}
details(data,block);
// Fill the mixed woods above the mountain paths. Keep the overlook and the
// measured route approaches clear. A lighter foliage mesh is used at depth.
api.startSequence(planting.hill);
for(let j=0;j<9700;j++){
 const x=-1246+rand()*520,z=-427+rand()*492;
 if(!inside(x,z,data.boundary)||hill(x,z)<17||hypot(x+850,z+180)<21.7)continue;
 const near=roadList.some(([a,b,w])=>x>=Math.min(a[0],b[0])-10&&x<=Math.max(a[0],b[0])+10&&z>=Math.min(a[1],b[1])-10&&z<=Math.max(a[1],b[1])+10&&dist(x,z,a,b)<w+4.17);
 if(near)continue;
 tree(x,z,.86+rand()*.813,false,'Wood'+Math.floor(4*rand()),4.693)
}
surroundings.render(blocks,tree);
testGround(data,block,blocks);
buildHike(data,block);
morning(data,block);gardenBorder(data);
eastPlanting(api.instances);
data.places=[
 ['南大门',0,52,0,.114,'校门'],['泰山广场',0,-61,0,.081,'广场'],['J1 公共教学楼',-1.19,-211.338,.014,.169,'教学'],['图书信息中心',0,-330,0,.365,'图书馆'],['砚湖',-226.18,-646.49,-.362,-.029,'湖畔'],['若水园',545.46,-413.21,.079,.022,'湖畔'],['风雨操场',229,-583,.37,.008,'运动'],['太和钟楼',-402,-555,.614,.301,'广场'],['学苑餐厅',-.55,-553,0,.273,'生活'],['J14 公共教学楼',-333.82,-314.24,3.112,.254,'教学'],['学者餐厅',-422.734,-553.248,-.831,.237,'生活'],['学海餐厅',509,-532,0,.209,'生活'],['高地操场',-618,-342,0,.02,'运动'],['东门体育运动场',604,-184,0,.03,'运动'],['北大门',.5,-933,PI,.045,'校门'],['工程实训中心',-1524,-254,0,.14,'教学'],['科技创新中心',871,-268,0,.2,'教学'],['笔架山乾惕亭',-864.644,-181.491,1.686,.183,'山景'],['行政楼',-90.237,3.205,-.792,.356,'教学'],['学生公寓',-84,-547,-.68,.14,'生活']
].map(([name,x,z,yaw,pitch,type])=>({name,x,z,yaw,pitch,type}));
data.places[10].fov=55.19;
Object.assign(data.places[15],{x:-1584.38,z:-309.67,yaw:.798,pitch:.516});
data.places.push(
 {name:'东大门',x:1144,z:-446.22,yaw:-PI/2+.033,pitch:.07,type:'校门'},
 {name:'智能无人系统创新研究院',x:1038.68,z:-511.8,yaw:0,pitch:.392,type:'科研'},
 {name:'尤洛卡广场',x:1.53,z:-867.4,yaw:-3.074,pitch:.037,type:'广场'},
 {name:'繁星广场',x:-1.3,z:-658.7,yaw:.01,pitch:.136,type:'广场'},
 {name:'大学生活动中心',x:18.022,z:-772.988,yaw:-2.603,pitch:.242,type:'文体'},
 {name:'校医院',x:-467.24,z:-442.42,yaw:-1.52,pitch:.153,type:'服务'},
 {name:'励志坊',x:262.731,z:-402.58,yaw:-.029,pitch:.147,type:'园林'},
 {name:'笔架山登山道',x:-1060.058,z:-34.196,yaw:.745,pitch:.18,type:'山景'},
 {name:'名人园',x:-304.754,z:-419.773,yaw:.165,pitch:-.121,fov:59,type:'园林',alias:'名人园铜像 冰裂纹 弧形石廊'},
 {name:'半亩塘 · 观书亭',x:-694.04,z:-269.91,yaw:.662,pitch:.061,type:'园林'},
 {name:'砚湖题名石',x:-273.42,z:-689.52,yaw:-1.23,pitch:.017,type:'湖畔'},
 {name:'若水园木栈道',x:478.21,z:-421.771,yaw:.279,pitch:-.032,type:'湖畔'},
 {name:'若水园东广场',x:674.215,z:-447.341,yaw:-1.645,pitch:.006,type:'湖畔'},
 {name:'S1 综合实验室',x:406.31,z:-260.12,yaw:.013,pitch:.184,type:'教学'},
 {name:'J6 测绘与地科',x:-186.77,z:-157.59,yaw:-1.545,pitch:.361,type:'教学'},
 {name:'J4 教学楼',x:-190.28,z:4.993,yaw:-1.183,pitch:.221,fov:56,type:'教学'},
 {name:'珠山园实验楼',x:435.41,z:-220.3,yaw:.826,pitch:.107,type:'教学'},
 {name:'J2 教学楼',x:-43.661,z:-156.239,yaw:-1.376,pitch:.235,type:'教学'},
 {name:'J3 教学楼',x:51.113,z:-152.329,yaw:1.23,pitch:.267,type:'教学'},
 {name:'小九曲 · 能成其大',x:107.622,z:-216.911,yaw:.797,pitch:.062,type:'园林'},
 {name:'J8 机械电子工程学院',x:-332.343,z:30.956,yaw:-1.61,pitch:.29,type:'教学',alias:'J8 教学楼 机电楼 机电学院'},
 {name:'S3 实验楼',x:-372.103,z:-95.421,yaw:-2.891,pitch:.246,type:'教学',alias:'西教学区实验楼 机电学院 北楼'},
 {name:'杨树林荫道',x:-327.044,z:-56.872,yaw:-.03,pitch:.047,type:'园林'},
 {name:'J5 逸夫教学楼',x:183.77,z:-93.85,yaw:1.746,pitch:.246,type:'教学'},
 {name:'J7 公共教学楼',x:178.57,z:-201.102,yaw:1.557,pitch:.234,type:'教学'},
 {name:'J9 教学楼',x:399.483,z:-95.794,yaw:-1.682,pitch:.201,type:'教学'},
 {name:'J11 教学楼',x:400.32,z:-183.208,yaw:-1.327,pitch:.224,type:'教学'},
 {name:'J13 计算机学院',x:395.566,z:-117.194,yaw:1.836,pitch:.216,type:'教学'},
 {name:'J15 土建楼',x:409.489,z:-185.176,yaw:1.569,pitch:.232,type:'教学'},
 {name:'陈子荫纪念像',x:406.53,z:-188.322,yaw:.002,pitch:.032,type:'广场'},
 {name:'风雨操场西看台',x:278.385,z:-649.172,yaw:-1.484,pitch:.052,type:'运动'},
 {name:'科创园运动场西看台',x:614.332,z:-256.474,yaw:-1.571,pitch:.052,fov:47,type:'运动'},
 {name:'高地操场西侧',x:-649.472,z:-391.391,yaw:-.934,pitch:.043,fov:56,type:'运动'},
 {name:'砚湖畔篮球场',x:-273.233,z:-586.177,yaw:-.428,pitch:.021,type:'运动'},
 {name:'国家大学科技园',x:-1521.237,z:-227.571,yaw:-.112,pitch:.328,type:'科研'},
 {name:'西大门',x:-1748.833,z:-210.281,yaw:1.533,pitch:.085,type:'校门'},
 {name:'U创广场',x:-1423.634,z:-270.026,yaw:-1.128,pitch:.013,type:'运动'},
 {name:'山海花园',x:-989.91,z:218.088,yaw:-.901,pitch:.104,type:'生活'},
 {name:'人才公寓',x:-1406.47,z:-118.13,yaw:-.186,pitch:.393,type:'生活'},
 {name:'B1 学生公寓',x:589.25,z:-529.452,yaw:.607,pitch:.184,type:'生活'},
 {name:'B5 学生公寓',x:716.068,z:-510.649,yaw:.109,pitch:.214,type:'生活'},
 {name:'裴秀像',x:-172.416,z:-139.172,yaw:3.018,pitch:.002,type:'园林'},
 {name:'日晷',x:-213.279,z:-211.379,yaw:-1.469,pitch:-.039,type:'园林'},
 {name:'孔子像',x:270.465,z:-400.815,yaw:-.181,pitch:.037,type:'园林'},
 {name:'读书少女',x:-64.948,z:-223.51,yaw:-2.226,pitch:-.231,fov:48,type:'园林',alias:'化工学院 J2 北侧花园 墨水河 柳荫道'},
 {name:'山高水长石',x:609.302,z:-387.143,yaw:-.091,pitch:-.084,type:'湖畔'},
 {name:'J6 南路口',x:-195.927,z:-80.716,yaw:-.207,pitch:-.031,type:'街景'},
 {name:'海天路',x:370.181,z:-393.285,yaw:1.754,pitch:-.014,type:'街景'},
 {name:'致远路',x:136.474,z:-542.273,yaw:1.547,pitch:.015,type:'街景'},
 {name:'学术交流中心宾馆',x:-517.326,z:-669.401,yaw:.274,pitch:.356,type:'服务'},
 {name:'广场西侧花径',x:-79.661,z:-47.011,yaw:.097,pitch:.045,type:'园林'},
 {name:'人才公寓花园',x:-1401.77,z:-121.089,yaw:-.041,pitch:.27,type:'生活'},
 {name:'GA13 学生社区',x:125.541,z:-790.278,yaw:-1.18,pitch:.077,type:'生活'},
 {name:'C 区共享书屋',x:-531.631,z:-834.097,yaw:2.946,pitch:.073,type:'生活'},
 {name:'C 区公寓',x:-431.203,z:-781.77,yaw:-2.487,pitch:.262,type:'生活'},
 {name:'B 区北院',x:336.781,z:-732.434,yaw:1.538,pitch:.083,type:'生活'},
 {name:'A 区公寓',x:51,z:-561,yaw:1.064,pitch:.244,type:'生活'},
 {name:'校友之家',x:-119.351,z:-826.646,yaw:.139,pitch:.206,type:'生活'},
 {name:'科大文创',x:-168.004,z:-652.457,yaw:1.563,pitch:.046,type:'生活'},
 {name:'快递服务中心',x:-235.16,z:-880.672,yaw:-.422,pitch:.071,type:'生活'},
 {name:'乒羽馆与篮球训练馆',x:219.26,z:-814.77,yaw:.439,pitch:.141,type:'运动',alias:'风雨操场北 乒乓球馆 羽毛球馆 篮球馆 体育训练馆'},
 {name:'海天路东段',x:970.6,z:-383.8,yaw:-1.53,pitch:.038,type:'街景'},
 {name:'东门内广场',x:1033.27,z:-442.67,yaw:-1.563,pitch:.026,type:'广场'},
 {name:'科创中心北侧',x:897.53,z:-394.236,yaw:-2.592,pitch:.445,type:'科研'},
 {name:'西北门',x:-477.246,z:-919.27,yaw:-2.929,pitch:.021,type:'校门',alias:'北二门 C区北门 思贤路西口'},
 {name:'涌泉路指引牌',x:-201.694,z:-107.847,yaw:-.199,pitch:-.209,type:'街景',alias:'涌泉路 步云路 导向牌 路名牌'}
);
data.places.push({name:'南门双拱桥',x:-42.419,z:90.983,yaw:-2.161,pitch:.013,type:'街景',alias:'前湾港路 南门外 河岸'},
 {name:'办公楼前庭',x:-135.361,z:-10.265,yaw:-.222,pitch:.427,type:'教学',alias:'行政楼 南门西侧'});
data.places.push({name:'S5 实验楼',x:-406.382,z:-39.062,yaw:2.76,pitch:.296,type:'教学',alias:'机电学院 实验楼'},
 {name:'S2 蓝顶实验楼',x:-201.913,z:-88.452,yaw:-2.23,pitch:.269,type:'教学',alias:'西教学区 蓝顶实验室 测绘学院 S2实验楼'});
data.places.push({name:'地球科学馆',x:-318.541,z:-158.313,yaw:1.59,pitch:.29,type:'文体',alias:'地质文化广场 J6西门 地球仪'},
 {name:'地质文化广场',x:-316.55,z:-150.42,yaw:1.031,pitch:.168,type:'广场',alias:'地球科学馆 J6西门 石球'});
data.places.push({name:'泰山广场升旗台',x:.659,z:-161.245,yaw:-.012,pitch:.143,type:'广场',alias:'国旗 旗杆 思源双鼎 墨水河'},
 {name:'J1 西翼',x:-75.62,z:-248.971,yaw:.327,pitch:.238,type:'教学',alias:'公共教学楼 海天路'});
data.places.push({name:'数智广场',x:-547.328,z:-831.421,yaw:1.544,pitch:.086,type:'广场',alias:'C12 C14 GC12 GC14 数学学院 U+空间 一站式学生社区 智慧e站'});
data.places.push({name:'测绘楼南侧连廊',x:-253.445,z:-100.996,yaw:-2.623,pitch:.269,type:'教学',alias:'S2 北立面 实验楼 J6 跨街连廊'},
 {name:'前湾港路候车区',x:91.81,z:15.857,yaw:1.208,pitch:.035,type:'街景',alias:'南门 公交站 候车亭'});
data.places.push({name:'郭守敬像',x:-172.39,z:-177.658,yaw:.118,pitch:.015,type:'园林',alias:'J6 测绘学院 石雕 郭守敬'});
data.places.push({name:'学海东侧路口',x:529.4,z:-556.15,yaw:.976,pitch:.177,type:'街景',alias:'B区东院 学海餐厅东 B1 B3 致远路'},
 {name:'学海西侧路口',x:488.6,z:-556.15,yaw:-.976,pitch:.177,type:'街景',alias:'B区西院 学海餐厅西 B2 B4 致远路'});
data.places.push({name:'学子广场',x:-559.997,z:-584.771,yaw:1.557,pitch:.113,type:'广场',alias:'GC2 GC4 C2 C4 U+ 学生社区 智慧e站 领才书院'},
 {name:'C 区北院连廊',x:-386.313,z:-831.26,yaw:-1.516,pitch:.208,type:'生活',alias:'GC5 GC7 GC9 C9 公寓连廊 寓建坊'});
data.places.push({name:'乾坤两仪',x:-18.872,z:-257.626,yaw:.782,pitch:.073,type:'广场',alias:'J1南门 太极 双石球 墨水河北岸'});
data.places.push({name:'U创空间',x:-1382.442,z:-277.013,yaw:1.531,pitch:.328,type:'科研',alias:'2号产业研发楼 C座 综合办事大厅 电梯 省大学生创业孵化示范基地'},
 {name:'1号实验研发楼',x:-1556.724,z:-235.5,yaw:-1.164,pitch:.399,type:'科研',alias:'实验研发楼1号 科技园 西区'},
 {name:'1号产业研发楼',x:-1494.79,z:-232.032,yaw:.845,pitch:.377,type:'科研',alias:'产业化研发楼 产业研发楼1号 科技园 西区 玻璃电梯'});
data.places.push(
 {name:'智能无人车测试场',x:888.241,z:-521.314,yaw:.667,pitch:.108,type:'科研',alias:'试车场 研究院 无人驾驶 测试场地'},
 {name:'研究院东立面',x:1089.641,z:-620.36,yaw:-2.597,pitch:.505,fov:76,type:'科研',alias:'无人系统 东北面 转角挑檐'});
data.places.push(
 {name:'笔架山主阶',x:-1095.447,z:6.261,yaw:.712,pitch:.202,type:'山景',alias:'登山步道 分叉 山脚'},
 {name:'林间修读点',x:-1170.67,z:-42.121,yaw:.944,pitch:-.088,type:'山景',alias:'石桌 休读点 休憩 笔架山'},
 {name:'乾惕亭观景台',x:-849.627,z:-179.766,yaw:1.593,pitch:-.033,type:'山景',alias:'山顶 览校 六角亭 眺望'});
data.places.push(
 {name:'晨读园',x:-250.209,z:-434.929,yaw:-.15,pitch:-.166,type:'园林',alias:'晨读园题名石 J14北 海棠 早读'},
 {name:'晨读园青石坐凳',x:-241.459,z:-440.616,yaw:-.285,pitch:-.056,type:'园林',alias:'法桐 鸢尾 林下'},
 {name:'流苏花径',x:-265.171,z:-429.942,yaw:-.347,pitch:-.046,type:'园林',alias:'绣球 名人园 晨读园 学生生活区'});
data.places.push(
 {name:'运动场望科技创新中心',x:570.927,z:-252.421,yaw:1.154,pitch:.066,fov:29,type:'运动',alias:'毕业典礼 科创园运动场 西翼'},
 {name:'科技创新中心西翼',x:752.784,z:-318.113,yaw:1.223,pitch:.314,fov:51,type:'科研',alias:'百叶 科创园区教学楼 西立面'});
data.places.push({name:'研究院西庭',x:1003.875,z:-581.322,yaw:1.113,pitch:.507,fov:72,type:'科研',alias:'研究院北楼 玻璃窗墙 内院'});
data.places.push({name:'思源鼎与墨水河',x:-12.582,z:-208.678,yaw:1.293,pitch:.042,fov:36.4,type:'广场',alias:'升旗台东望 思源双鼎 J1东翼 银杏 河岸'});
data.places.push({name:'名人园树池旁',x:-295.051,z:-413.139,yaw:-.816,pitch:-.107,fov:59,type:'园林',alias:'名人园 坐像 石牌 科学家'});
data.places.push(
 {name:'图书馆南门廊',x:-.629,z:-375.804,yaw:.0196,pitch:.342,fov:61,type:'图书馆',alias:'图书信息中心 南正门 牌匾 台阶'},
 {name:'图书馆东翼',x:103.493,z:-449.041,yaw:-2.001,pitch:.301,fov:62,type:'图书馆',alias:'裙楼 格栅 侧门'},
 {name:'图书馆北门',x:-6.383,z:-497.973,yaw:2.921,pitch:.388,fov:62,type:'图书馆',alias:'图书信息中心 背面 北门厅'}
);
data.places.push({name:'J11 东门雨篷',x:387.0530566,z:-190.2876661,yaw:-1.5382,pitch:.193,fov:49,type:'教学',alias:'电子信息工程学院 电气与自动化工程学院 桁架 玻璃雨篷'});
data.places.push({name:'J4 门廊',x:-266.84953,z:17.4163003,yaw:-.019875,pitch:.138,fov:54,type:'教学',alias:'能源学院 安全学院 矿业 工程学院 入口'});
data.places.push({name:'J4 南侧前庭',x:-266.423,z:35.642,yaw:-.019,pitch:.253,fov:61,type:'教学',alias:'能源学院 安全学院 J4 东西两翼'});
data.places.push({name:'J2 文化广场南院',x:-125.614,z:-146.224,yaw:1.545,pitch:.146,fov:75,type:'教学',alias:'化工学院 天井 活动场 架空通道'});
data.places.push({name:'J2 文化广场北院',x:-103.798,z:-179.684,yaw:-1.517,pitch:.135,fov:74,type:'教学',alias:'化工学院 天井 北侧院'});
data.places.push({name:'J2 楼前',x:-72.091,z:-183.811,yaw:-2.702,pitch:.202,fov:63,type:'教学',alias:'化工学院 门前广场'});
data.places.push({name:'J3 楼前',x:71.074,z:-143.287,yaw:.428,pitch:.222,fov:63,type:'教学',alias:'外国语学院 门前广场'});
data.places.push({name:'风雨操场北篮球场',x:261.992,z:-755.022,yaw:-.427,pitch:.047,type:'运动',alias:'B区 球场 篮架'});
data.places.push({name:'风雨操场北排球场',x:256.683,z:-789.008,yaw:.622,pitch:.016,type:'运动',alias:'B区 球场 排球网'});
data.places.push({name:'风雨操场跳远区',x:309.774,z:-595.024,yaw:-.159,pitch:-.021,type:'运动',alias:'东侧沙坑 长跑道'});
data.places.push({name:'墨水河睡莲',x:6.255,z:-213.733,yaw:-.023,pitch:-.324,fov:43,type:'湖畔',alias:'墨水荷香 泰山广场北莲池 水景 荷花'});
data.places.push({name:'J3 外国语学院西门',x:73.16147,z:-162.7942,yaw:1.61056,pitch:.135,fov:55,type:'教学',alias:'外国语学院 玻璃雨篷 西门 求职驿站'});
data.places.push({name:'J1 北面连廊',x:-34.96496,z:-390.60684,yaw:2.60036,pitch:.135,fov:36,type:'教学',alias:'图书馆南广场 东楼梯 外走廊 公共教学楼'});
data.places.push({name:'J1 北广场',x:.02,z:-371.396,yaw:3.14159,pitch:.167,fov:48,type:'广场',alias:'公共教学楼 背面 西塔 双塔 过街楼'});
data.places.push({name:'泰山广场看 J1',x:-.80091,z:-177.36489,yaw:.012557,pitch:.119,fov:29,type:'教学',alias:'一教 南楼 七开间连廊 外墙 楼号'});
data.testPaths.push({label:'J3 西门四级台阶',path:[[65.921,-162.762],[73,-162.68],[78.425,-162.53]]});
data.testPaths.push({label:'图书馆南广场至二层门口',path:[[0,-330],[0,-380],[0,-399.635]]});
for(const s of [-1,1])data.testPaths.push({label:'图书馆南面'+(s<0?'西':'东')+'侧行道',path:[[0,-376.352],[s*83,-376.352],[s*82.6,-395]]});
data.testPaths.push({label:'J4 门廊五级踏步',path:[[-266.276,38.742],[-266.994,9.65]]});
data.testPaths.push({label:'J11 东门三级台阶',path:[[387.06,-190.79],[371.778,-191.00]]});
for(const s of [-1,1])data.testPaths.push({label:'图书馆'+(s===1?'东':'西')+'翼踏步',path:[[s*82.679,-433],[s*72.442,-433]]});
data.testPaths.push({label:'试车场南口至研究院西环路',path:[[896,-487],[896,-541],[1006,-541]]});
data.testPaths.push({label:'乾坤两仪前横向通道',path:[[-19.429,-258.603],[19.4,-258.603]]});
data.testPaths.push({label:'逸夫教学楼门前至讲堂',path:[[194.782,-88.731],[213.351,-87.902],[221.641,-87.958]]});
data.testPaths.push({label:'J7西廊中段',path:[[195.196,-201.019],[214.851,-202.533],[219.721,-202.533]]});
data.testPaths.push({label:'学苑餐厅正门踏步',path:[[-.31,-546],[-.35,-570],[-.36,-575.65]]});
for(let s of [-1,1])data.testPaths.push({label:'学苑餐厅'+(s>0?'东':'西')+'坡道',path:[[-.35+4.968*s,-562],[-.35+4.968*s,-575.34]]});
data.testPaths.push({label:'学海正门三级台阶',path:[[509,-532],[509,-557.91]]});
for(let k of [-1,1])data.testPaths.push({label:'学海餐厅'+(k>0?'东':'西')+'侧门廊',path:[[509+20.4*k,-556.15],[509+29.63*k,-559.2],[509+36.75*k,-565.8],[509+36.76*k,-589.11]]});
delete data.noTrees;
data.context=data.context.filter(r=>r.group==='roads'||r.group==='waters');data.blocks=blocks;data.stairs=stairs;
data.buildings=data.buildings.filter(b=>b.id!==1329291642);
// Keep the entrance axes open at the dining halls and the innovation centre.
for(let i=api.instances.length-1;i>=0;i--){
  const [n,x,,z]=api.instances[i];
  if(x<-1510&&z<-199&&z>-221&&(n.startsWith('proto_tree')||n.startsWith('proto_bush')||n==='proto_lamp')){
    const inWalk=(a,b)=>data.walks.some(q=>q.p.some((v,j)=>j&&dist(a,b,v,q.p[j-1])<q.w/2+(n.startsWith('proto_bush')?.69:.389)));
    if(inWalk(x,z)){
      const gap=[-1.35,1.62,-2.91,2.95].find(k=>!inWalk(x+k,z));
      if(gap)api.instances[i][1]+=gap;
      else {api.instances.splice(i,1);continue}
    }
  }
  if(n==='proto_lamp'&&hypot(x+202.229,z+110.366)<1.91)api.instances.splice(i,1);
  else if(n==='proto_lamp'&&Math.abs(x-270)<2&&Math.abs(z+407)<2)api.instances.splice(i,1);
  else
  if(n==='proto_lamp'&&(Math.abs(x-1042)<9.1&&z>-576&&z<-464||Math.abs(x+313)<18&&Math.abs(z+222)<16||Math.abs(x+462)<5&&z< -531&&z> -560||Math.abs(x-509)<5&&z< -530&&z> -559)
    ||n.startsWith('proto_tree')&&(Math.abs(x-871)<6.5&&z< -268&&z> -332 ||
      Math.abs(x+379)<8.5&&z< -551&&z> -598))api.instances.splice(i,1);
}
data.instances=api.instances;
southGrove(data);riversideTrees(data);
buildForecourt(api,data);
clearPlanting(data);
// Preserve the modelled path and the tree bases. Turn the long overhanging
// branches toward the planting strip, clear of the walking camera.
for(const [type,x,z,turn] of [
  ['Willow',566.99,-472.64,-1.932],['Bloom0',-258,-465.01,1.428],
  ['Willow',-63.04,-225.35,-2.268],['Willow',-68.19,-230.09,.756]
]){
 const tree=api.instances.find(t=>t[0]==='proto_tree'+type&&hypot(t[1]-x,t[3]-z)<.027);
 if(!tree)throw Error('Missing tree beside path '+x+' '+z);
 tree[5]+=turn
}
market(data,blocks);
drape();
import {bakePaving} from './bake-paving.mjs';
data.paving=bakePaving(api.batches.values());
data.roofs=roofs();
data.treeTops={};
for(const {name,p} of api.batches.values())if(name.startsWith('proto_tree')){
 let h=0;
 for(let i=1;i<p.length;i+=3)h=Math.max(h,p[i]);
 data.treeTops[name]=Math.ceil(h*100)/100;
}
data.route=[[0,52],[0,-23],[0,-37],[4.01,-46],[4.09,-51.5],[3.85,-55],[0,-63],[3,-72],[12,-79],[16,-86],[16.74,-94],[14,-102],[7,-109],[1,-115],[0,-144],[0,-179],[0,-192],[-2,-198],[-9,-201.39],[-19,-201.51],[-29,-201.52],[-43,-201.53],[-50,-202.819],[-54.57,-211],[-54.42,-229],[-54.23,-247],[-50,-255],[-38,-255.89],[-20,-254.17],[-7,-253.82],[-1,-258],[0,-270],[0,-300],[0,-318],[0,-340],[0,-356]];
visits(data);
// Append after the residence list so existing links retain their numbers.
data.places.push({name:'山科大购物广场',x:-398.55,z:-577.49,yaw:.376,pitch:.189,fov:46,type:'生活',alias:'山科大购物广场 购物中心 钟楼南广场 C区连廊'});
for(const q of data.scholar.portals){
 const {x,z,heading,r}=data.scholar;
 for(const k of [-1,1]){
   const a=(q.a+4.8*k)*PI/180+heading;
   data.testPaths.push({label:'学者餐厅 '+q.a+'° '+k,path:[r+q.d+2.67,r+.921].map(l=>[x+sin(a)*l,z+cos(a)*l])})
 }
}
{
 const q=data.shopSteps;
 data.testPaths.push({label:'购物广场蓝牌入口',path:
   [[-3.283,19.774],[-3.283,8.172],[-2.314,6.576],[0,5.102],[0,.978]].map(([u,v])=>
    [q.x+cos(q.a)*u+sin(q.a)*v,q.z-sin(q.a)*u+cos(q.a)*v])});
}
data.places.push({name:'校医院南翼',x:-513.78,z:-391.747,yaw:-.194,pitch:.102,fov:39,type:'服务',alias:'校医院南门 南翼 格栅 玻璃挑篷'});
for(let q of data.clinicDoors)data.testPaths.push({label:'校医院 '+q.name,path:[q.out,q.p]});
for(let [k,path] of data.stagePaths.entries())data.testPaths.push({label:'繁星广场'+(k?'东':'西')+'侧台阶',path});
data.places.push({name:'繁星广场舞台',x:-.376,z:-694.12,yaw:3.134,pitch:-.116,fov:58,type:'广场',alias:'大活 舞台 两侧踏步'});
// The C6 viewpoint used to stand on the 218 mm kerb. Start it on the
// pavement parallel to the road instead, clear of the door approach.
const c6=data.places.find(q=>q.name==='GC6');
c6.x-=.639;
yanViews(data);marketViews(data);
data.navigation=bakeWalks(data);
console.log('trees',trees.length,'blocks',blocks.length,'prototypes',api.instances.length);
writeFileSync('modeldata.json',JSON.stringify(data));
// The interior is loaded as a second GLB by pack.mjs. The modelling file
// contains both layers in the original campus coordinates.
writeFileSync('view.gz',gzipSync(encode(true),{level:6}));
import {makeHall} from './hall.mjs';
const hall=makeHall();
const cameras=viewpoints(data,16/9,hall);
writeFileSync('../outputs/视角.json',JSON.stringify(cameras,null,2));
writeFileSync('../outputs/山东科技大学青岛校区.glb',encode(false,cameras,hall));
