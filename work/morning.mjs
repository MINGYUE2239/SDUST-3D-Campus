// The 2011 unveiling photo fixes the rock profile, red script and planted
// foreground. The two paths are surveyed separately on the campus map.
// The actual offsets between the rock, paths and benches are estimates.
import {frame,seeded,inscription,sides} from './site-kit.mjs';
import {group,PI,sin,cos,face,stoneFacet,tone,rock,instances,dist} from './mesh.mjs';
import {solid} from './streetscape.mjs';
const R=seeded(113882),{atan2,hypot,abs}=Math;
const blue='#657478',mist='#a0a9a6',cool='#899596';
const V=()=>frame(-244.636,-451.738,.269);

export function readerSeat(A,u,v,turn){
 const H=A.sub(u,v,turn);
 for(let s of sides){
   H.b(s*.725,.279,0,.242,.321,.473,blue);
   H.b(s*.725,.15,0,.308,.084,.521,cool)
 }
 H.b(0,.492,0,2.078,.142,.526,cool);
 H.b(0,.559,0,2.044,.021,.487,mist);
 H.b(0,.415,0,1.992,.037,.493,blue);
 H.block(0,0,2.038,.515)
}
function marker(F){
 group('晨读园／题名石与迎花台');
 // Flat writing surface, broad toe at left and fractured shoulders.
 const p=[[-1.356,.052],[-1.326,.372],[-1.195,.55],[-1.054,1.07],[-.832,1.348],[-.836,1.72],[-.607,1.892],[.487,1.974],[.861,1.914],[1.039,1.631],[1.236,.962],[1.337,.247],[.921,.027],[-.73,.01]];
 const rings=[[.744,-.65],[1,.007],[.914,.383],[.807,.512]].map(([r,t],i)=>p.map(([u,y],j)=>
   F.p((u+.078*i)*r-.066,.899+(y-.899)*r,t+(i===3?0:(R()-.5)*.207))));
 const col=['#a7a69b','#918e7e','#989997','#a4a59c','#8f918c','#95968e'];
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length;
  for(let n=0;n<3;n++){
    const a=rings[n],b=rings[n+1],c=col[(i+n)%col.length];
    stoneFacet([a[i],b[i],a[j]],c,[.87,.98,.93],2.72);
    stoneFacet([b[i],b[j],a[j]],c,[.98,1,.92],2.72)
  }
  const a=rings[0],b=rings[3];
  stoneFacet([a[i],a[j],F.p(0,.78,-.72)],'#94918c',[.82,.82,.92],2.777);
  stoneFacet([b[j],b[i],F.p(.207,1.027,.512)],'#989d9a',[.966,.957,1],2.777)
 }
 inscription(F,'晨读园',.161,1.139,.518,1.399,.386,'#c63e32',false,'STXingkai');
 F.block(0,0,2.427,1.172);
 rock(...F.p(-.826,.161,.369),.755,.275,.396,'#b6ae98',.254,1);
 rock(...F.p(.752,.115,.311),.677,.185,.345,'#a09987',.27,1);
 // No inferred donor inscription. The red/yellow planting is taken from
 // the inauguration, not a claim that the bed is replanted identically.
 const b=[[-2.14,-.354],[-1.388,-.93],[1.574,-.846],[2.063,-.114],[2.152,1.111],[1.612,1.514],[-.849,1.49],[-1.983,1.211]];
 solid(F,b,-.053,.115,'#786844','#aca597');
 for(let i=-6;i<=6;i++)for(let j=0;j<4;j++){
   const x=i*.287+(R()-.5)*.123,z=.596+j*.248+.06*R();
   F.instance(j===3||Math.abs(i)===6?'proto_flowerSalvia':'proto_flowerGold',x,.11,z,.777+R()*.431,R()*6.28)
 }
}
// Each clump is one instanced mesh. Thin folded leaves remain legible at
// eye level; the flowers are grouped by species for seasonal changes.
function flowerBeds(){
 const F=frame(0,0);
 for(let species of ['Gold','Salvia','Iris','Hydrangea']){
   group('proto_flower'+species);
   const iris=species==='Iris',blue=species==='Hydrangea',K=iris?1.5:blue?2.276:1;
   const colors=iris?['#516c37','#678449','#4d703b']:['#43622d','#426c32','#63823c'];
   for(let j=0;j<(iris?23:15);j++){
     const a=j*2.3996,b=(.125+R()*.116)*K,c=(.184+R()*.193)*K;
     const L=F.sub(sin(a)*.041,cos(a)*.041,a),m=iris?.018:blue?.084:.053;
     const p=[L.p(0,.005,0),L.p(-m,c*.683,b*.613),L.p(0,c,b),L.p(m,c*.687,b*.615)];
     face([p[0],p[1],p[2]],colors[j%3],null,null,false,[.6,.82,1]);
     face([p[0],p[2],p[3]],colors[j%3],null,null,false,[.52,1,.91])
   }
   for(let j=0;j<(blue?4:iris?5:6);j++){
     let a=j*2.3996,b=(j===0?.026:.119+R()*.014)*K;
     let u=sin(a)*b,v=cos(a)*b,y=(.312+R()*.089+(iris?.039:0))*K;
     let col=iris?['#9c76c3','#7961ae','#7958bb'][j%3]:blue?['#7b9dd3','#abc7eb','#758fcc'][j%3]:species==='Gold'?'#f0bf28':'#cb3832';
     F.link([u*.4,.029,v*.4],[u,y,v],.0081,'#50713d',4,.004);
     if(iris){
       for(let k=0;k<6;k++){
         const A=F.sub(u,v,a+k*PI/3),x=k%2?.033:.024,h=k%2?-.029:.067,d=k%2?.079:.045;
         face([A.p(0,y,0),A.p(-x,y+.021,d*.66),A.p(0,y+h,d),A.p(x,y+.018,d*.694)],k%2?col:'#afa1e4',null,null,false,[.707,.879,1,1]);
         if(k%2)face([A.p(0,y+.005,0),A.p(-.009,y+.018,.032),A.p(.009,y+.018,.032)],'#f1ce67')
       }
     }else if(blue){
       rock(u,y,v,.149,.124,.151,col,.165);
       for(let m=0;m<28;m++){
         const t=(m+.471)/28,rx=.137*Math.sqrt(1-t*t),O=F.sub(u+rx*sin(m*2.398),v+rx*cos(m*2.398),m*2.398),Y=y+t*.117;
         for(let j=0;j<4;j++){
           const a=j*PI/2,z=.034*cos(a),x=.034*sin(a),h=-z*(1-t)*.839+.012;
           face([O.p(0,Y,0),O.p(x*.73-z*.539,Y+h*.88,z*.73+x*.539),O.p(x,Y+h,z),O.p(x*.73+z*.522,Y+h*.77,z*.73-x*.522)],tone(col,.95+.268*R()))
         }
       }
     }else{
       rock(u,y,v,.046,.043,.046,col,.115);
       for(let i=0;i<4;i++){
         const A=F.sub(u,v,i*PI/2);
         face([A.p(0,y+.004,0),A.p(-.039,y+.015,.033),A.p(0,y+.037,.064),A.p(.039,y+.026,.033)],tone(col,1.04))
       }
     }
   }
 }
}
function clearForTrees(X,Z,r){
 for(let j=instances.length-1;j>=0;j--){
   const [name,x,,z]=instances[j];
   if(abs(x-X)>r||abs(z-Z)>r||!/^proto_(tree[0-9]|bush)/.test(name))continue;
   if(hypot(x-X,z-Z)<(name.startsWith('proto_tree')?r:1.34))instances.splice(j,1)
 }
}
export function morning(data,block){
 const B=V(),W=frame(0,0),road=id=>data.roads.find(q=>q.id===id).p;
 flowerBeds();
 const gate=frame(-250.846,-439.107,.643,block);
 clearForTrees(gate.x,gate.z,3.212);
 marker(gate);
 const entry=road(510567572).at(-1),end=road(510567573)[0];
 const path=[entry,B.xz(-1.92,12.999),B.xz(0,12.321),B.xz(0,10.079),B.xz(0,-10.337),B.xz(0,-12.118),B.xz(-1.942,-12.738),end];
 group('晨读园／花径与青石铺地');
 W.line(path,2.214,.086,'#cac6b9','石板',4.14);
 data.walks.push({kind:'晨读园南北通道',p:path,w:2.214,estimated:true});
 // J14 to the south. Keep a gap at each junction and under the mature
 // plane trees, as in the school description of the walk to the dorms.
 const edge=road(510567567),links=[];
 for(const q of [...data.roads,...data.pathLinks,...data.walks]){
   for(let i=1;i<q.p.length;i++)links.push([q.p[i-1],q.p[i]])
 }
 const safe=(x,z,gap)=>!links.some(([a,b])=>dist(x,z,a,b)<gap);
 const plant=(x,z,kind,k)=>{clearForTrees(x,z,3.61);W.instance(kind,x,.024,z,k,R()*6.28)};
 for(let side of sides){
   for(let j=-3;j<=2;j++){
     let [x,z]=B.xz(5.091*j+R(),side*(16.061+R()*1.451));
     if(safe(x,z,3.115)&&hypot(x-gate.x,z-gate.z)>5.2)plant(x,z,'proto_treeBloom0',.739+R()*.238)
   }
   for(let j=3;j<edge.length;j++){
     const [x,z]=edge[j-1],[a,b]=edge[j],A=frame(x,z,atan2(a-x,b-z)),L=hypot(a-x,b-z);
     for(let t=3.713;t<L-1.124;t+=6.866){
       const [u,v]=A.xz(side*(3.979+R()*.571),t);
       if(safe(u,v,3.137))plant(u,v,'proto_treeBloom1',.811+R()*.219)
     }
     for(let t=.421;t<L-.28;t+=.937){
       const [u,v]=A.xz(side*(2.568+R()*.337),t);
       if(safe(u,v,2.312))W.instance('proto_flowerHydrangea',u,.041,v,.73+R()*.361,R()*6.28)
     }
   }
   for(let j=-15;j<=15;j++)for(let i=0;i<4;i++){
     let u=side*(4.082+.342*i+.199*R()),v=.631*j+.222*R();
     let [x,z]=B.xz(u,v);
     if(safe(x,z,2.064)&&hypot(x-gate.x,z-gate.z)>2.742)B.instance('proto_flowerIris',u,.037,v,.799+R()*.383,R()*6.28)
   }
 }
}
