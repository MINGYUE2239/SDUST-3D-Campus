// Innovation district in the university's section and site plans. Model only
// the completed/topped-out main volumes. The light grey reserve plots in the
// concept views are left open. Unmapped service-lane positions are estimates.
import {PI,group,hypot,cos,sin} from './mesh.mjs';
import {frame,sides,keepClear,seeded} from './site-kit.mjs';
import {bed,shrubs,concrete} from './streetscape.mjs';
const R=seeded(59006), stripe='#f3efdf';
function access(data,F,p,w=6.42,foot=false){
 const y=.102+R()*.007;
 (data.walks??=[]).push({kind:foot?'步道':'科创园支路',p,w,estimated:true});
 F.line(p,w+(foot?.41:2.38),y-.014,foot?'#b7b6aa':'#d1cbc0',foot?'道路 · 侧石':'人行道 · 透水砖',4.2);
 F.line(p,w,y,foot?'#e1dbca':'#6f7474',foot?'石板':'沥青',foot?5.27:6.04)
}
function field(data,F){
 // The university's 2025 exercise report names the northwest gate of the
 // athletics ground and its connection with Haitian Road.
 group('科创园区／运动场外侧通道');
 access(data,F,[[527,-368],[527,-153],[535,-136],[541,-120]],5.8);
 access(data,F,[[527,-332],[546,-332],[550,-329],[585,-329]],4.37,true);
 access(data,F,[[693,-375],[692,-312],[696,-291],[697,-263]],4.18,true);
 access(data,F,[[695,-188],[761,-201],[786,-224]],3.91,true);

 keepClear(data,[[541,-335,33,21]]);
 const gate=F.sub(546.33,-331.636);
 for(let k of sides){
   const z=k*3.92;
   gate.b(0,1.384,z,.897,2.647,.836,'#a9634a');gate.block(0,z,.89,.82);
   gate.b(0,2.756,z,1.066,.16,1.057,'#dfd9cc');
   gate.b(0,.374,z,1.005,.47,1.043,'#a29c92');
   gate.b(0,1.037,z-k*.431,.14,1.763,.233,'#265348');
   for(let j=0;j<5;j++)gate.b(.241,1.078,j*.18*k+z-k*1.442,.539,1.921,.049,'#24524c')
 }
 for(let j=0;j<17;j++){
   let z=-319+j*10.06;
   if(Math.abs(z+262)>5)F.instance('proto_treePlane'+j%2,519.916,0,z,.821+.233*R(),R()*6);
   if(j%3===1)F.instance('proto_lamp',522.673,.031,z+2.12,1,-PI/2)
 }
}
function towerYard(data,F){
 group('科创园区／科技创新中心环道及前庭');
 access(data,F,[[786,-395],[786,-291],[792,-285],[948,-285],[955,-292],[955,-395]]);
 access(data,F,[[786,-369],[955,-369]],5.956);
 access(data,F,[[786,-307],[786,-216],[777,-197],[772,-188]],6.211);
 access(data,F,[[871,-369],[871,-362]],6.187,true);
 F.paving(871,-293,125.201,9.8,.085,'#dbd6cd','石板',8);
 keepClear(data,[[871,-368,172,18],[871,-296,179,30],[872,-268,128,36]]);
 for(let s of sides){
   const B=F.sub(871,-276);
   for(let i=0;i<9;i++){
     const u=s*(13.497+i*6.737);
     bed(B,u,.135,6.723,6.24,null,1,.106);
     B.instance(i%3===1?'proto_treeBloom1':'proto_treeGinkgo',u,.225,.1,.834+R()*.088,i*.643,.949);
     if(i%2===0)B.instance('proto_lamp',u+s*2.891,.087,3.99,1.134,PI)
   }
   B.paving(s*6.612,7,8.114,15.8,.097,'#ebe3d5','石板',6);
   B.paving(s*36.43,7,52.008,5.74,.093,'#d8d3ca','石板',5);
   B.paving(s*48.377,16,32.073,10.741,.081,'#849853','草甸',6);
   for(let i=0;i<8;i++)B.instance('proto_tree'+i,s*(29.36+i*5.623),.063,14.283,.622+R()*.144,R()*6);
   for(let j=0;j<6;j++)B.paving(s*24,-16-j*1.126,2.712,.576,.118,stripe);
   for(let j=0;j<8;j++){
      const x=s<0?795.173:946.76,v=-364+7.554*j;
      F.instance('proto_treePlane'+j%2,x,.058,v,.764+R()*.109,j);
      if(j%3===0)F.instance('proto_lamp',x+s*2.458,.018,v+3.289,.986,PI*.5*s)
   }
   for(let j=0;j<9;j++){
      if(j<2)continue; // Symmetric approach ramps at the north porch.
      const x=871+s*(9.454+j*8.013);
      bed(F,x,-363.469,7.93,2.663,'proto_tree'+j,.757,.056);
      F.instance('proto_redPom',x+s*2.52,.148,-363.33,.941,j,.815)
   }
 }
 F.paving(871,-271,11.438,20.384,.103,'#f0e6cf','石板',6.413);
 // Short linear water-permeable bands on the entrance axis.
 for(let i=0;i<11;i++)F.paving(871,-297.31+i*1.193,31-i*.38,.327,.127,'#c4bdb4');
}
function forecourt(data,F){
 group('科创园区／东门内树阵与研究院外环');
 access(data,F,[[775,-541],[775,-395]],6.017);
 access(data,F,[[896,-487],[896,-395]],6.36);
 access(data,F,[[896,-487],[965,-487],[997,-489],[1049,-489],[1078,-489]],7.394);
 access(data,F,[[1006,-489],[1006,-618.5],[1012,-623],[1072,-623],[1078,-616.5],[1078,-489]],6.641);
 access(data,F,[[771,-491],[706,-491],[677,-483],[682,-459],[680,-445],[672,-441]],3.152,true);
 access(data,F,[[706,-491],[706,-531]],3.372,true);
 keepClear(data,[[997,-444,116,79],[1042,-589,90,27],[1039,-620,96,18],[1042,-493,84,26],[926,-445,36,73]]);
 // Tree court on the inside of the gate, between the two parallel lanes.
 const court=F.sub(994.342,-442.87);
 court.paving(0,0,95.651,78.24,.094,'#d5cfc5','石板',7.53);
 for(let i=0;i<9;i++){
    for(let j=0;j<8;j++){
       const x=(i-4)*10.29,z=(j-3.5)*9.19;
       if(j===3||j===4)continue;
       const scale=.758+R()*.128;
       if(i!==8||j>1)bed(court,x,z,6.348,6.88,i%3===2?'proto_treeGinkgo':'proto_treePlane0',scale,.127);
       else court.paving(x,z,6.348,6.88,.128,'#dbd9d2','石板',7.53);
       for(let k of sides){
         const a=R()*3;
         if(i!==8||j>1)court.instance('proto_bush'+(j%4),x+k*2.25,.22,z-.72,.927,a,.573)
       }
    }
    for(let j of sides)court.paving((i-4)*10.29,j*7.346,10.226,.18,.103,'#888b85')
 }
 for(let i=0;i<4;i++)for(let j of sides){
    const x=(i-1.5)*20.58;
    court.instance('proto_lamp',x,.088,j*8.52,1.094,j>0?0:PI);
    court.instance('proto_bench',x,.123,j*10.123,1.09,j>0?PI:0)
 }
 for(let i=0;i<10;i++){
    const u=964.891+i*7.437;
    const z=-493.788;
    if(u>999)break;
    bed(F,u,z,7.41,3.435,'proto_treeGinkgo',.831,.114)
 }
 for(let s of sides){
    const B=F.sub(926.011,-445.41);
    B.paving(0,s*20.074,33.629,30.868,.092,'#858686','沥青',6.43);
    for(let j=0;j<10;j++){
       let z=s*(6.65+j*2.816);
       for(let k of sides)B.paving(11.186*k,z,5.659,.118,.109,stripe)
    }
    for(let j=0;j<5;j++)bed(B,-13.039+j*6.628,s*3.393,6.559,3.556,'proto_treeGinkgo',.763,.105);

 }
}

function median(data,F){
 group('海天路／东段绿化隔离带与双臂路灯');
 const [south,north]=[510567535,510567536].map(id=>data.roads.find(q=>q.id===id).p);
 const lerpAt=(line,x)=>{
   for(let i=1;i<line.length;i++){
     const [x0,z0]=line[i-1],[x1,z1]=line[i];
     if(x>=Math.min(x0,x1)&&x<=Math.max(x0,x1))return z0+(z1-z0)*(x-x0)/(x1-x0)
   }
 };
 for(let [a,b] of [[420,456],[470,520],[535,600],[615,687],[701,765],[796,886],[907,946],[965,1036]]){
   let n=Math.ceil((b-a)/3.73),m=Math.ceil((b-a)/26.8);
   for(let i=0;i<n;i++){
      const A=a+(b-a)*i/n,B=a+(b-a)*(i+1)/n,x=(A+B)*.5;
      const left=lerpAt(north,x),right=lerpAt(south,x),z=(left+right)*.5;
      const w=Math.min(3.31,right-left-8.52);
      if(w<.54)continue;
      const h0=(lerpAt(north,A)+lerpAt(south,A))*.5,h1=(lerpAt(north,B)+lerpAt(south,B))*.5;
      const angle=Math.atan2(h0-h1,B-A),G=F.sub(x,z,angle),l=hypot(B-A,h0-h1);
      G.b(0,.132,0,l,.163,w,'#b0afa4');
      G.paving(0,0,l,w-.264,.218,'#5b793e','草甸',5);
      if(w>1.31)for(let j of sides)G.instance(i%8===0?'proto_winePom':'proto_bush1',j*l*.25,.212,0,.882+R()*.145,i+R(),.634);
      if(w>2.03&&i%2===0&&x>738&&x<972)G.instance('proto_treeBloom0',0,.21,0,.762+R()*.116,2*i,.81)
   }
   for(let i=0;i<m;i++){
     const x=a+(i+.5)*(b-a)/m,z=(lerpAt(south,x)+lerpAt(north,x))*.5;
     if(lerpAt(south,x)-lerpAt(north,x)<9.445)continue;
     const L=F.sub(x,z,Math.atan2(lerpAt(north,x-1)-lerpAt(north,x+1),2));
     L.disc(0,4.843,0,.068,.153,9.293,'#d3d4ce',7);
     L.disc(0,.815,0,.193,.235,1.242,'#999e9b',8);
     L.block(0,0,.219,.204);
     for(let k of sides){
       L.link([0,8.836,0],[0,9.976,k*1.76],.062,concrete);
       L.link([0,9.976,k*1.76],[0,10.041,k*2.673],.054,concrete);
       L.b(0,10.04,k*2.82,.311,.122,.728,'#878c8c');
       L.b(0,9.962,k*2.82,.249,.043,.656,'#fffce9')
     }
   }
 }
 // Pedestrian crossings over both carriageways at the road breaks.
 for(let x of [527.3,693,780,952,1041]){
   for(let p of [north,south]){
     const T=F.sub(x,lerpAt(p,x),Math.atan2(lerpAt(p,x-1)-lerpAt(p,x+1),2));
     for(let i=-4;i<=4;i++)T.paving(0,.847*i,3.968,.429,.139,stripe)
   }
 }
}
// The graduation photo shows the first band of glazing above the field.
// Young perimeter planting and the open reserve plots between the track
// and the lab are far lower than the mature crown rows in the main campus.
export function eastPlanting(instances){
 for(let row of instances){
    const [kind,x,,z]=row;
    if(!kind.startsWith('proto_tree')||x<642||x>803||z<-394||z>-205)continue;
    const dist=Math.min(1,Math.max(0,(x-673)/119));
    const edge=kind.startsWith('proto_treePlane');
    const factor=(edge?.414:.343)+.241*dist+.081*Math.sin(x*.357+z*.791);
    row[4]*=factor;row[6]*=factor
 }
}
export function eastGrounds(data,block){
 const F=frame(0,0,0,block);
 towerYard(data,F);forecourt(data,F);field(data,F);median(data,F)
}
