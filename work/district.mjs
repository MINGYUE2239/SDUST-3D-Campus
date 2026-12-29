import {marketIds} from './market.mjs';
// Neighbourhood context. Keep the two sources separate and prefer explicit OSM
// outlines to remotely detected roofs. Nothing here replaces a campus building.
import osm from './geo/district.json' with {type:'json'};
import cmab from './geo/cmab.json' with {type:'json'};
import {texture,group,instantiate,face,poly,inside,dist,clamp,sin,cos,hypot,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {horizon} from './terrain.js';

const name='西海岸 · 周边用地',uv=(x,z)=>[(x+2690)/4720,(z+2110)/3540];
const {min,max,abs,floor,round}=Math;
const roads=osm.records.filter(q=>q.kind==='highway');
const water=osm.records.filter(q=>q.kind==='natural'&&q.type==='water');
const uses=osm.records.filter(q=>q.kind==='landuse'||q.kind==='natural'&&q.type==='wood'||q.kind==='leisure');
const streams=osm.records.filter(q=>q.kind==='waterway');
const isStreet=q=>/^(trunk|primary|secondary|tertiary|unclassified)/.test(q.type);
const width=q=>q.lanes?clamp(q.lanes*3.37+1,5,25):({trunk:11.1,primary:11,secondary:10.6,tertiary:8,residential:6,service:5.8,river:13,stream:5,canal:7}[q.type]||3.9);
function bounds(p,r=0){
 const X=p.map(v=>v[0]),Z=p.map(v=>v[1]);
 return [min(...X)-r,min(...Z)-r,max(...X)+r,max(...Z)+r]
}
function ring(p,x,z,r){return inside(x,z,p)||p.some((a,i)=>dist(x,z,a,p[(i+1)%p.length])<r)}
function area(p){
 let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[i][0]*p[j][1]-p[i][1]*p[j][0];return abs(a/2)
}
function index(){
 const cells=new Map(),step=68;
 function each([a,b,c,d],fn){
  for(let i=floor(a/step);i<=floor(c/step);i++)for(let j=floor(b/step);j<=floor(d/step);j++)fn(i*65536+j)
 }
 return {add(q,r=0){
   each(bounds(q.p,r),k=>{if(!cells.has(k))cells.set(k,[]);cells.get(k).push(q)})
 },near(b){
   let out=new Set();each(b,k=>{for(let v of cells.get(k)||[])out.add(v)});return [...out]
 }}
}
function touches(q,r){
 const [a,b]=r.p;
 if(inside(...a,q.p)||inside(...b,q.p))return true;
 const L=hypot(a[0]-b[0],a[1]-b[1]);
 for(let j=0;j<q.p.length;j++){
    const p=q.p[j],n=q.p[(j+1)%q.p.length];
    if(dist(...p,a,b)<r.r||dist(...a,p,n)<r.r||dist(...b,p,n)<r.r)return true;
    if(L<.01)continue;
    const side=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
    if(side(a,b,p)*side(a,b,n)<0&&side(p,n,a)*side(p,n,b)<0)return true
 }
 return false
}
function sortBuildings(data){
 const streets=index(),seen=index(),all=[];
 for(const q of [...roads,...streams,...data.roads.map(v=>({p:v.p,type:v.tags.highway})),...data.waterways.map(v=>({p:v.p,type:v.tags.waterway}))]){
   const r=width(q)*.5+1.23;
   for(let i=1;i<q.p.length;i++)streets.add({p:[q.p[i-1],q.p[i]],r},r)
 }
 const campus=data.boundary;
 const add=(q,detected)=>{
   const p=q.p,A=area(p);
   if(A<43||p.length<3)return;
   const b=bounds(p),[a,l,c,t]=b,x=(a+c)*.5,z=(l+t)*.5;
   if(x< -2644||x>2142||z<-3935||z>1400||c-a>340||t-l>340)return;
   if(ring(campus,x,z,5)||p.some(v=>ring(campus,...v,2)))return;
   if(data.waters.some(v=>inside(x,z,v.p))||water.some(v=>inside(x,z,v.p)))return;
   if(streets.near(b).some(r=>touches(q,r)))return;
   if(detected&&seen.near(b).some(r=>ring(r.p,x,z,1.6)||inside(r.x,r.z,p)||p.some(v=>inside(...v,r.p))))return;
   const tag=uses.find(v=>/industrial|residential|retail|commercial/.test(v.type)&&inside(x,z,v.p))?.type;
   const plant=tag==='industrial'||q.type==='industrial'||q.type==='warehouse'||!tag&&A>1680&&q.use==='Office';
   const home=!plant&&(tag==='residential'||/residential|apartments/.test(q.type)||q.use==='Residence');
   // ML heights can be implausible. Bound them by footprint and broad use,
   // without inventing labels, door numbers or interior features.
   let h=q.floors?q.floors*3.24:plant?clamp(.36*(q.h||14)+5,6.8,17.2):clamp(q.h||(home?16:13.5),4.3,A<195?12.5:home?72:51);
   if(!q.floors&&x<-590&&x>-1390&&z<-543&&z>-914)h=min(h,8.05);
   const H=p.map(v=>horizon(...v)),low=min(...H),high=max(...H);
   if(high-low>max(8,.68*h))return;
   const levels=q.floors||max(1,round(h/(plant?6.5:3.27)));
   const obj={id:q.id,p,x,z,h,A,levels,plant,home,low,high,b,detected};
   all.push(obj);seen.add(obj)
 };
 for(const q of osm.records.filter(q=>q.kind==='building'))add(q,false);
 for(const q of [...cmab.records].sort((a,b)=>area(b.p)-area(a.p)))add(q,true);
 return {all,seen,streets}
}
function paintDistrict(data,all){
 const random=seeded(2832);
 texture(name,4096,3072,(g,w,h)=>{
   g.scale(w/4720,h/3540);g.translate(2690,2110);
   g.fillStyle='#87996b';g.fillRect(-2690,-2110,4720,3540);
   const path=(p,close=true)=>{g.beginPath();for(const [x,y] of p)g.lineTo(x,y);if(close)g.closePath()};
   const stroke=(c,d)=>{g.lineWidth=d;g.strokeStyle=c;g.stroke()};
   const fill=c=>{g.fillStyle=c;g.fill()};
   for(let {p,type} of uses){
     path(p);
     const c=({industrial:'#acada2',commercial:'#bbb3a4',residential:'#999e80',grass:'#879964',wood:'#5e794a',forest:'#587345',farmland:'#929462',park:'#72905f',retail:'#b6ad97',brownfield:'#a3957b',basin:'#647e76'})[type];
     if(!c)continue;
     if(type==='wood'||type==='forest'){
       g.lineJoin='round';stroke('#5a74461e',213);stroke('#506f4129',134);
       stroke('#54734343',78);stroke('#5d774a99',31);
     }
     fill(c)
   }
   // Blend mapped woodland into the surrounding scrub at crown scale.
   // A hand-drawn land-use edge should never read as an asphalt kerb.
   const wild=uses.filter(q=>/wood|forest/.test(q.type));
   for(let q of wild){
     for(let j=1;j<q.p.length;j++){
       const [x,z]=q.p[j-1],[u,v]=q.p[j],L=hypot(u-x,v-z);
       for(let t=0;t<L;t+=1.81){
         let a=x+(u-x)*t/L,b=z+(v-z)*t/L;
         if(a<-2770||a>2110||b<-2200||b>1550)continue;
         let s=9+random()*23,d=(random()-.5)*132;
         g.beginPath();g.arc(a+d*(z-v)/L,b+d*(u-x)/L,s,0,Math.PI*2);
         fill(['#5e7d4931','#475d433b','#7a915640','#6c834a47'][floor(4*random())])
       }
     }
   }
   for(let i=0;i<23863;i++){
      const x=-2690+4720*random(),z=-2110+3540*random();
      if(x>-1733&&z<220&&z>-981)continue;
      const w=68*random()+12;
      g.beginPath();g.ellipse(x,z,w,w*(.26+.61*random()),.245+.23*sin(.002*x+.007*z),0,Math.PI*2);
      fill(random()<.5?'#93885817':'#3146360d')
   }
   path(data.boundary);fill('#8ca068');
   for(let q of [...water,...streams]){
     path(q.p,q.kind==='natural');stroke('#8c9978',width(q)+6);
     if(q.kind==='natural')fill('#557c78');else stroke('#567d7c',width(q))
   }
   g.lineJoin='round';g.lineCap='round';
   for(let q of [...roads].sort((a,b)=>Number(!!a.bridge)-Number(!!b.bridge))){
     path(q.p,false);stroke('#aaa998',width(q)+3.2);
     stroke(isStreet(q)?'#666768':'#858681',width(q));
     if(isStreet(q)){g.setLineDash([5.7,6.6]);stroke('#c5c4b7',.79);g.setLineDash([])}
   }
   for(let {p,plant,h} of all){
     path(p);stroke(plant?'#a9a997':'#acaa98',plant?11:6.86);
     g.save();g.translate(-min(14,h*.34),-min(11,h*.32));
     path(p);fill('#151f2959');g.restore();
     path(p);stroke('#24292258',3.57);fill('#475242')
   }
   // Soften the outer border into the relief. The inner model uses full
   // paving and asphalt geometry over this low-frequency base.
   for(let [x,y,u,v] of [[-2690,0,-2540,0],[2030,0,1890,0],[0,-2110,0,-1940],[0,1430,0,1260]]){
      const gradient=g.createLinearGradient(x,y,u,v);
      gradient.addColorStop(0,'#748465');gradient.addColorStop(1,'#74846500');
      g.fillStyle=gradient;g.fillRect(-2690,-2110,4720,3540)
   }
 })
}
export function district(data){
 const {all,seen,streets}=sortBuildings(data);
 paintDistrict(data,all);
 const selected=all.filter(a=>a.detected).length;
 data.contextStatistics={osm:all.length-selected,cmab:selected};
 return {name,uv,onSite:(x,z)=>inside(x,z,data.boundary),render:(...args)=>skyline(data,all,seen,streets,...args)}
}

function skyline(data,all,seen,streets,blocks,tree){
 const R=seeded(90825);
 const finish=texture('片区 · 厂房',512,256,(g,w,h)=>{
   g.fillStyle='#e2e3de';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=8){
      g.fillStyle='#43484b2a';g.fillRect(x,0,1.577,h);
      g.fillStyle='#ecefe7';g.fillRect(x+2,0,1.2,h)
   }
   g.fillStyle='#717a7d';g.fillRect(0,h-31,w,31);
   for(let x=0;x<512;x+=128){
      g.fillStyle='#525f67';g.fillRect(x+7,77,111,77);
      g.fillStyle='#aab8b9';g.fillRect(x+7,93,111,3);
      for(let i=1;i<5;i++)g.fillRect(x+7+i*22.2,77,2.6,77)
   }
   g.fillStyle='#586d7b';g.fillRect(0,0,w,8)
 });
 const facade=texture('片区 · 民用楼',512,384,(g,w,h)=>{
   g.fillStyle='#eceadd';g.fillRect(0,0,w,h);
   for(let i=0;i<4;i++)for(let j=0;j<3;j++){
     const x=i*128,y=j*128;
     g.fillStyle='#9e9b92';g.fillRect(x,y,128,2.5);g.fillRect(x,y,4.2,128);
     g.fillStyle='#504e4d';g.fillRect(x+22,y+25,79,67);
     g.fillStyle=R()<.36?'#8998a3':'#62707a';g.fillRect(x+23,y+32,76,60);
     g.fillStyle='#ced0c9';g.fillRect(x+58,y+27,4,64);g.fillRect(x+23,y+47,76,4);
     g.fillStyle='#13141660';g.fillRect(x+16,y+94,93,8);
     g.fillStyle='#e3ddcb';g.fillRect(x+16,y+89,93,5)
   }
 });
 const pick=a=>a[floor(R()*a.length)];
 for(let q of all){
   const {x,z,p,h,A,levels,home,plant,low,high,b,detected}=q;
   group(detected?'周边／屋顶推演':'周边／沿街建筑');
   let roof=plant?pick(['#bac1bf','#93a7ac','#7f989e','#799db3','#567da2','#b9bcaf']):home?pick(['#ac7967','#b19783','#a8aba5','#a38378']):pick(['#b7b7af','#959fa0','#b5b5a8']);
   let wall=plant?pick(['#b8bfc2','#cbc9b8','#a8b9c7','#ced3d6']):home?pick(['#d2bab1','#dcd2bb','#d4cbbf','#caaea0']):'#c8cbd0';
   if(!detected&&marketIds.has(q.id)||detected&&x>36&&x<150&&z< -944&&(z> -1030||x<93&&z> -1160))continue;
   const top=high+h;
   poly(p,top,roof);
   for(let j=0;j<p.length;j++){
     const [a,b]=p[j],[u,v]=p[(j+1)%p.length],L=hypot(a-u,b-v);
     if(L<.05)continue;
     const count=max(1,round(L/(plant?9:13))),vert=plant?levels:levels/3;
     const edge=[a,low-1.2,b],end=[u,low-1.2,v];
     face([edge,end,[u,top,v],[a,top,b]],wall,plant?finish:facade,[[0,vert],[count,vert],[count,0],[0,0]],false,[.63,.63,1,1])
   }
   if(!(b[0]>1178||b[1]>312||b[2]<-1803||b[3]<-978&&!(x>30&&x<170&&b[3]>-1042)))blocks.push({p,holes:[]})
 }
 function plant(x,z,k,near){
   if(inside(x,z,data.boundary)||water.some(q=>inside(x,z,q.p)))return;
   const b=[x-1.7,z-1.7,x+1.7,z+1.7];
   if(seen.near(b).some(q=>ring(q.p,x,z,1.69)))return;
   if(streets.near(b).some(q=>dist(x,z,...q.p)<q.r+.47))return;
   tree(x,z,k,false,near&&R()<.5?floor(R()*8):'Wood'+floor(4*R()),near?6.38:8.91)
 }
 for(const q of roads){
    if(!isStreet(q)&&q.type!=='residential')continue;
    for(let i=1;i<q.p.length;i++){
      const [x,z]=q.p[i-1],[u,v]=q.p[i],L=hypot(x-u,z-v);
      const near=abs(x+290)<1715&&abs(z+367)<904;
      const step=near?11.782:19.271,dir=(u-x)/L,s=(v-z)/L;
      for(let t=step*.5;t<L;t+=step)for(let r of [-1,1]){
        if(R()>(near?.884:.61))continue;
        const d=(width(q)*.5+3.52+R()*.818)*r;
        const X=x+t*dir-s*d,Z=z+t*s+dir*d;
        if(X<-2470||X>1840||Z<-1755||Z>1080)continue;
        plant(X,Z,.75+R()*.453,near)
      }
    }
 }
 // Woodland swath west of the reservoir. Leave known roads and roofs clear.
 for(let j=0;j<1450;j++){
    const x=-1726+R()*1082,z=-903+R()*537;
    if(uses.some(q=>/industrial|residential|commercial/.test(q.type)&&inside(x,z,q.p)))continue;
    plant(x,z,.774+R()*.76,false)
 }
 forestMass(data,seen,streets);
 console.log('District context',data.contextStatistics)
}

// The hilly woods west of the outer road are a distant backdrop only. Draw
// clumps as a few linked canopies, with a deep skirt that intersects the slope.
function forestMass(data,buildings,streets){
 const wild=uses.filter(q=>/wood|forest/.test(q.type));
 const R=seeded(82294),tau=2*Math.PI;
 const occupied=uses.filter(q=>/industrial|commercial|residential|farmland/.test(q.type));
 const base=['#526838','#485e37','#637740','#58694a','#495f36','#536835','#667738'];
 for(let k=0;k<4;k++){
   group('proto_ridge'+k);
   for(let j=0;j<12;j++){
     let x=(j%4-1.5)*7.43+R()*6-3,z=(floor(j/4)-1)*8.16+R()*6-3;
     const h=5.5+5.8*R(),w=3.73+3.54*R(),v=3.91+3.74*R();
     const c=base[floor(base.length*R())],peak=[x+R()*3-1.5,h,z+R()*2-1],ring=[];
     for(let m=0;m<6;m++){
       let a=(m+R()*.37)*tau/6;
       ring.push([x+w*sin(a),h*(.434+.372*R()),z+v*cos(a)])
     }
     for(let i=0;i<6;i++){
       let a=ring[i],b=ring[(i+1)%6];
       face([a,b,peak],c,null,null,false,[.75,.74,1.28]);
       face([[a[0],-6.1,a[2]],[b[0],-6.1,b[2]],b,a],c,null,null,false,[.39,.39,.75,.75])
     }
   }
 }
 let count=0;
 const insideArea=(q,x,z)=>inside(x,z,q.p);
 for(let z=-2030;z<1615;z+=22)for(let x=-3200;x<-1551;x+=22){
   const a=x+R()*20,b=z+R()*20;
   if(inside(a,b,data.boundary)||a> -1789&&b<270)continue;
   const box=[a-16,b-16,a+16,b+16],inWood=wild.some(q=>insideArea(q,a,b));
   if(!inWood&&(R()<.73||horizon(a,b)<38)||occupied.some(q=>insideArea(q,a,b)))continue;
   if(water.some(q=>ring(q.p,a,b,14))||buildings.near(box).some(q=>ring(q.p,a,b,18))||streets.near(box).some(q=>dist(a,b,...q.p)<q.r+16))continue;
   const scale=(inWood?.83:.495)+R()*.46;
   instantiate('proto_ridge'+floor(R()*4),a,0,b,scale,R()*tau,scale*(.94+.17*R()));count++
 }
 data.contextStatistics.canopyPatches=count;
}
