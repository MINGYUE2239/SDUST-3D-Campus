// Mountain-side housing district. Records use [east, south, frontage,
// rotation, depth] in campus coordinates. The arrays describe observed groups,
// not cadastral lot numbers. All residential elevations remain estimates.
import plots from './geo/residences.json' with {type:'json'};
import {grade} from './terrain.js';
import {group,PI,sin,cos,face,texture,hypot,tone,line,inside,dist} from './mesh.mjs';
import {frame,sides,clad,footprint,redBrick,seeded,rectangle,doors} from './site-kit.mjs';
import {white,concrete,steel,parapet,bed,shrubs} from './streetscape.mjs';
const roof='山海花园 · 陶瓦',tile='#bb6145',gran='#ac9984',R=seeded(77209);
const side='#d5d0c1',balcony='#b8c6c4',brown='#795243';
export const westernFlats=id=>id>=1483917194&&id<=1483917202;
function materials(){
 texture(roof,512,512,(g,w,h)=>{
   let dx=w/18,dy=h/16;
   for(let j=0;j<16;j++)for(let i=0;i<18;i++){
     let x=i*dx,y=j*dy;
     const grad=g.createLinearGradient(x,y,x+dx,y);
     for(let [p,c] of [[0,'#693428'],[.12,'#99432c'],[.38,'#bf6043'],[.69,'#d37b58'],[.8,'#c16845'],[1,'#874331']])grad.addColorStop(p,c);
     g.fillStyle=grad;g.fillRect(x,y,dx+1,dy+1);
     g.fillStyle=R()<.45?'#5b221533':'#ffc29117';g.fillRect(x,y,dx,dy);
     g.fillStyle='#5c2e20a6';g.fillRect(x,y,dx+.66,2.27);
     g.fillStyle='#ffc29d69';g.fillRect(x,y+dy-1.061,dx,.91)
   }
 });
 for(let [name,wall,pier] of [['山海 · 米墙','#e3ddce','#c9bfad'],['山海 · 暖灰','#d6d3c6','#aba995'],['山海 · 红褐','#87544e','#75463e'],['山海 · 白墙','#eeebe2','#cbcac5']]){
  texture(name,768,512,(g,w,h)=>{
    const box=(x,y,b,r,c)=>{g.fillStyle=c;g.fillRect(x,y,b,r)};
    box(0,0,w,h,wall);
    let dx=w/4,dy=h/3;
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
       const x=i*dx,y=j*dy,u=x+37,v=y+29;
       box(x,y,5,dy,pier);box(x,y,dx,1,'#22171037');
       box(u-2,v-2,123,113,'#fff7e993');box(u,v,119,105,'#505257');
       for(let p=0;p<3;p++){
         let a=u+3.5+p*38,grad=g.createLinearGradient(a,v,a+4,v+102);
         for(let [h,c] of [[0,'#23282b'],[.29,'#6a808c'],[.73,'#53616a'],[1,'#322e2a']])grad.addColorStop(h,c);
         box(a,v+3.5,35,97,grad);
         if(R()<.29)box(a,v+3.5,35,97,'#efe1cc54');
         if(R()<.09)box(a,v+2,35,68,'#22262579');
         box(a,v+24,35,3.5,'#353b3d')
       }
       box(u-2,v+103,124,4,'#d8d2c8');box(u-2,v+107,124,2,'#4a352c91');
       if(R()<.34){
         box(x+7,v+83,38,28,'#938b7b');box(x+7,v+83,38,23,'#e9e7dc');
         g.beginPath();g.arc(x+28,v+94.5,9,0,PI*2);g.fillStyle='#77766f';g.fill();
         for(let j=-3;j<=3;j++)box(x+16,v+94+j*2.66,22,1.17,'#dddbd6')
       }
    }
  })
 }
}
function hip(F,w,d,y,rise,tint){
 let x=w*.5+.646,z=d*.5+.768,k=Math.max(.41,x-z*.83),L=hypot(z,rise);
 let g=(a,b,c)=>F.p(a,b,c),A=g(-x,y,z),B=g(x,y,z),C=g(x,y,-z),D=g(-x,y,-z),E=g(-k,y+rise,0),G=g(k,y+rise,0);
 const mat=(points,uv)=>face(points,tint,roof,uv.map(([x,z])=>[x/3.179,z/4.68]));
 let uv=[[-x,L],[x,L],[k,0],[-k,0]];
 mat([A,B,G,E],uv);mat([C,D,E,G],uv);
 for(let set of [[B,C,G],[D,A,E]])mat(set,[[-z,L],[z,L],[0,0]]);
 F.b(0,y-.123,0,x*2,.223,z*2,brown);
 F.b(0,y+rise+.071,0,2*k+.095,.151,.242,tile);
 for(let i of sides){
   F.b(0,y-.161,i*z,w+1.43,.146,.133,'#e5e1d1');
   for(let j of sides)F.link([i*x,y+.038,j*z],[i*k,y+rise+.091,0],.091,tile,5);
 }
}
function entrance(F,u,base,datum,depth,wide=false){
 const w=wide?5.38:3.392,B=F.sub(u,0);
 let floor=grade(...B.xz(0,.45)),z2=1.227;
 // Derive the number of steps from the ground under this particular doorway.
 let steps=Math.max(1,Math.round((base+datum-floor-.088)/.167));
 steps=Math.min(steps,14);
 let end=grade(...B.xz(0,z2+.27*steps))-datum+.086;
 let dy=Math.max(0,(base-end)/steps);
 B.b(0,base-depth/2,.612,w,depth,1.247,gran);
 B.b(0,base+1.391,.151,w-.586,2.798,.296,'#625c56');
 B.plane(0,base+1.393,.309,w-.899,2.459,'银边窗','#b2b4af',wide?2:1);
 B.b(0,base+2.987,.839,w+.495,.211,1.774,white);
 for(let k of sides){
    B.b(k*(w-.314)/2,base+1.458,.504,.308,2.946,1.013,side);
    B.b(k*.118,base+1.192,.391,.045,.519,.048,steel);
    B.b(k*(w-.493)/2,base-.426,.859,.168,.939,1.283,concrete)
 }
 for(let j=0;j<steps;j++){
   let h=base-j*dy;
   B.b(0,h-.36,z2+.274*(j+.5),w,.72,.282,concrete)
 }
 if(steps>5)for(let k of sides){
   for(let n of [0,.5,1])B.disc(k*(w/2-.128),base+.396-dy*n*steps,z2+n*steps*.274,.039,.04,.861,steel,6);
   B.link([k*(w/2-.128),base+.821,z2],[k*(w/2-.128),end+.821,z2+steps*.274],.047,steel)
 }
}
function flat(F,w,d,H,n,datum,foundation,z,phase){
 const apartment=z==='E',older=z==='D',base=H-n*3.068;
 const backColor=apartment||older?'山海 · 红褐':phase%2?'山海 · 米墙':'山海 · 暖灰';
 const top=apartment||older?1:0;
 const main=apartment?'#835046':older?'#994c3e':'#e2ded1',trim=apartment?'#b4a99b':'#e9e4d9';
 const units=Math.max(1,Math.round(w/(apartment?15.96:22.14))),width=w/units;
 const bays=Math.max(6,Math.round(w/3.671)),T=top*3.068;
 F.b(0,(H-foundation)/2,0,w,H+foundation,d,main);
 F.b(0,(base-foundation)/2,0,w+.163,base+foundation,d+.161,apartment?'#7d5243':'#a39484');
 F.b(0,base-.046,0,w+.285,.192,d+.319,concrete);
 if(apartment){
   F.b(0,base+6.022,0,w+.462,.192,d+.388,'#f0e2ce');
   F.b(0,base+5.83,0,w+.364,.176,d+.264,'#5f473e');
   F.b(0,H-3.141,0,w+.456,.163,d+.424,'#ded7ca')
 }
 for(let k of sides){
   const B=F.sub(0,d*k*.5,k<0?PI:0),G=F.sub(w*k*.5,0,PI*k/2);
   for(let [A,L,b] of [[B,w,bays],[G,d,apartment?3:2]]){
     let border=A===G?d*.209:.382;
     A.plane(0,(base+H-T)/2,.036,L-2*border,H-base-T,backColor,'#fff',b/4,(n-top)/3);
     if(top>0){
       A.b(0,H-T*.5,.063,L,T,.142,trim);
       A.plane(0,H-T*.5,.148,L-2*border,T,'山海 · 白墙','#fff',b/4,top/3)
     }
   }
   G.b(0,base+1.42,.128,d*.805,1.023,.213,gran);
   for(let j=-2;j<=2;j++)G.b(j*1.62,base+1.562,.259,1.235,.383,.058,steel);
   for(let i=0;i<units;i++){
    let u=(i-(units-1)/2)*width,core=apartment?2.619:3.415;
    if(k===-1){
      B.b(u,H*.5,.239,core,H,.395,apartment?brown:side);
      B.plane(u,H*.5+1.343,.468,core-.688,H-3.156,'银边窗','#d6d2ce',1,n-1);
      if(apartment)B.b(u,H+1.681,-1.555,core+1.84,3.731,5.879,trim);
      entrance(B,u,base,datum,foundation+base,apartment);
    }else{
      for(let j of sides){
       const p=u+j*width*.249,w0=width*(apartment?.26:.232),v=apartment?.932:1.113;
       B.b(p,(H+base)/2,v/2,w0,H-base,v,apartment?'#734938':'#c5c6b7');
       if(!apartment)B.plane(p,(H+base)/2,v+.02,w0-.17,H-base,'银边窗',phase%2?'#d0d5d3':'#bdc6cc',2,n);
       for(let f=0;f<=n;f++){
         const y=base+3.068*f;
         if(apartment&&f<n){
           B.b(p,y+2.45,v+.048,w0-.188,.098,.189,'#e7ded0');
           B.b(p,y+1.46,v+.062,.064,1.884,.074,'#454749');
           B.plane(p,y+1.54,v+.027,w0-.334,1.946,'银边窗','#e1e2db',1);
           B.b(p,y+.527,v+.134,w0-.188,.157,.328,'#d4d5ce');
           B.b(p,y+1.009,v+.219,w0-.304,.055,.051,'#b6b9b2');
           for(let edge of [-1,0,1])B.b(p+edge*(w0-.385)*.5,y+.769,v+.221,.037,.461,.039,'#827c72')
         }else B.b(p,y+.165,v+.06,w0+.095,f===n?.245:.32,.21,trim)
       }
       if(!apartment)hip(B.sub(p,.082),w0,.689,H+.227,1.193,'#efdbcb')
      }
      B.b(u,H/2,.199,.312,H,.398,trim);
    }
    if(apartment){
       for(let j of sides){
         B.b(u+j*width*.412,(H-T)*.5,.326,.566,H-T,.618,'#895b49');
         B.b(u+j*width*.412,H-T/2,.369,.579,T,.677,'#e2ddd2');
         const vent=u+j*width*.439;
         B.b(vent,(H-T)*.5,.326,.584,H-T,.669,'#866d5e');
         for(let y=base;y<H-T-.25;y+=3.068)B.plane(vent,y+1.46,.683,.564,1.963,'暗铜窗')
       }
    }
   }
 }
 if(apartment){
   parapet(F,0,0,w,d,H,white,side,1.176);
   for(let j of sides)F.b(0,H+.671,d*.5*j,w+.283,.123,.384,white);
   for(let i=0;i<units;i++)F.b((i-(units-1)/2)*width,H+.551,1.448,3.554,1.136,2.241,'#a7aaa4')
 }else{
   hip(F,w,d,H+.44,older?2.041:3.102,phase%2?'#ffe8da':'#efdbd0');
   for(let j=0;j<units*2;j++){
    const x=(j-(units*2-1)/2)*width/2+.311;
    F.b(x,H+2.506,-2.755,1.266,2.622,1.291,'#b9ac94');
    F.b(x,H+3.847,-2.755,1.439,.127,1.438,concrete);
    F.b(x,H+3.966,-2.755,.994,.188,.983,steel)
   }
 }
}
// Four smaller roofs are separated from the long residential bars in the
// 2020 masterplan. They count towards the gross envelope only. Their specific
// uses are unconfirmed, so do not invent residential entrances or block IDs.
function lowAnnex(data,block,[x,z,w,a,d]){
 const p=rectangle(frame(x,z,a),0,0,w,d);
 const datum=Math.max(...p.map(q=>grade(...q)));
 const F=frame(x,z,a,block,datum),H=4.359;
 group('山海花园／人才公寓区低层附房');
 const b=footprint(data,'人才公寓区附房',p,[],1,'masterplan+roof-estimate');
 b.zone='E';b.tags.building='yes';b.tags.height='4.81';b.role='annex';
 F.block(0,0,w,d);
 F.b(0,.124,0,w+.21,1.92,d+.197,'#958577');
 clad(F,0,H/2,0,w,H,d,redBrick,'#ebdfda');
 parapet(F,0,0,w,d,H,'#e0ddd6','#9c7061',.413);
 for(let k of sides){
   const G=F.sub(0,k*d*.5,k<0?PI:0),m=w>14?3:2;
   for(let t of sides)for(let j=0;j<m;j++){
      let x=t*(1.517+(w*.5-1.512)*(j+.5)/m);
      G.plane(x,2.26,.042,1.422,1.772,'银边窗');
      G.b(x,1.36,.104,1.589,.11,.229,white)
   }
   if(k>0){
     doors(G,0,.19,2.379,2.854,2,.137);
     G.b(0,3.219,.774,3.719,.162,1.696,side);
     G.b(0,-.231,.72,3.698,.855,1.592,gran)
   }else G.g(0,2.3,.095,1.88,1.25,.16,'#4b5460')
 }
}
// The first row and the garden are registered to the engineering plan.
 // Later rows follow the masterplan, 2025 report appendix 2(a) and roof data.
 // Counts below are an envelope estimate, not the numbering of residential units.
const estimatedFloors=[14,14,14,11,11,11,13,11,11,11,10,11,11,10];
function unit(data,block,z,i,plot,courts,existing){
 let [x,v,w,ang,d]=plot;
 // The second of the two tightly spaced bars opens towards the southern lane.
 if(z==='B'&&i===8)ang+=PI;
 const n=z==='E'?estimatedFloors[i]:z==='D'?6:w>=35?5:4;
 const outline=rectangle(frame(x,v,ang),0,0,w,d);
 const heights=outline.map(p=>grade(...p)),datum=Math.max(...heights)-.136;
 const base=z==='E'?.794:z==='D'?.963:1.247,H=base+n*3.068;
 const F=frame(x,v,ang,block,datum),foundation=Math.max(.949,datum-Math.min(...heights)+.48);
 const label=z==='D'?'西片住宅':z+'区'+(z==='E'?'人才公寓':'住宅');
 group('山海花园／'+label);
 const b=existing||footprint(data,z==='D'?'山海花园西片住宅':'山海花园'+z+'区',outline,[],n,'adjusted-plan');
 if(!existing)b.tags.building='residential';
 b.zone=z;b.tags.height=String(+(H+(z==='E'?3.6:3.558)).toFixed(2));
 F.block(0,0,w,d+.431);
 flat(F,w,d,H,n,datum,foundation,z,i);
 courts.push({A:frame(x,v,ang,block).sub(0,-d*.5,PI),count:Math.max(1,Math.round(w/(z==='E'?15.96:22.14))),w,d,zone:z});
}
export function housing(data,block){
 materials();
 const courts=[];
 for(const p of plots.O)lowAnnex(data,block,p);
 for(let [zone,list] of Object.entries(plots))if(zone!=='O')list.forEach((plot,i)=>unit(data,block,zone,i,plot,courts));
 for(let b of data.buildings.filter(b=>westernFlats(b.id))){
   let [p,r,,s]=b.p,length=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
   unit(data,block,'D',b.id%4,[...b.c,length(p,r),-Math.atan2(r[1]-p[1],r[0]-p[0]),length(p,s)],courts,b)
 }
 access(data,courts);
 // The paired pictures both show a clear planted buffer separating the
 // west science park from the apartments. Tall poplars flank the cross street.
 group('道路／科技园南侧绿带');
 const F=frame(-1525.173,-201.52,.0466);
 for(let s of sides){
   for(let j=0;j<3;j++){
     for(let i=0;i<22;i++){
       const x=s*(11.857+i*7.718+j*1.038),z=-8.473+8.361*j;
       const height=.855+.182*R();
       F.instance('proto_tree'+(j>0?'Plane'+(i%2):4),x,.105,z,height,R()*5,height+.386)
     }
   }
 }
}

// Interior walks are an approximation between the recorded street network
// and the model's doorways. No plot identifiers or resident data are used.
function access(data,courts){
 const outlines=data.buildings.filter(q=>q.zone).map(q=>q.p);
 const streets=[],paths=data.walks??=[];
 function register(p){
   for(let i=1;i<p.length;i++){
     const [x,z]=p[i-1],[u,v]=p[i],l=(u-x)**2+(v-z)**2;
     if(l>.01)streets.push({x,z,dx:u-x,dz:v-z,l})
   }
 }
 function path(p,w=2.189,lane=false){
   const y=lane?.136:.104,pp=[p[0]];
   for(let i=1;i<p.length;i++){
     let [a,b]=p[i-1],[x,z]=p[i],L=hypot(x-a,z-b);
     if(L<.04)continue;
     const n=Math.ceil(L/(x>-1290?2.33:52));
     for(let k=1;k<=n;k++)pp.push([a+(x-a)*k/n,b+(z-b)*k/n])
   }
   if(pp.length<2)return;
   paths.push({p,w,kind:lane?'lane':'path',approx:true});
   line(pp,w+.346,y-.014,'#bdb7aa');
   line(pp,w,y,lane?'#84898a':'#fff9ef',lane?'沥青':'人行道 · 透水砖',lane?4.6:3.85);
   if(lane)register(p)
 }
 function clear(A,B,margin){
   const [x,z]=A,[u,v]=B;
   if(hypot(x-u,z-v)<.05)return true;
   const minX=Math.min(x,u)-margin,maxX=Math.max(x,u)+margin,minZ=Math.min(z,v)-margin,maxZ=Math.max(z,v)+margin;
   for(const p of outlines){
    if(p.every(q=>q[0]<minX)||p.every(q=>q[0]>maxX)||p.every(q=>q[1]<minZ)||p.every(q=>q[1]>maxZ))continue;
    const n=Math.ceil(hypot(x-u,z-v)/1.61);
    for(let k=0;k<=n;k++){
      const X=x+(u-x)*k/n,Z=z+(v-z)*k/n;
      if(inside(X,Z,p)||p.some((q,i)=>dist(X,Z,q,p[(i+1)%p.length])<margin))return false
    }
   }
   return true
 }
 function join(sample,w){
   let choices=[];
   for(let a of sample){
     for(const s of streets){
       let [x,z]=a,dx=x-s.x,dz=z-s.z;
       let t=Math.max(0,Math.min(1,(dx*s.dx+dz*s.dz)/s.l));
       let l=hypot(dx-t*s.dx,dz-t*s.dz);
       if(l<92)choices.push([l,a,[s.x+t*s.dx,s.z+t*s.dz]])
     }
   }
   for(const [l,a,b] of choices.sort((a,b)=>a[0]-b[0])){
    if(l<1.2)return true;
    if(!clear(a,b,w*.5+.24))continue;
    path([a,b],w);register([a,b]);return true
   }
   return false
 }
 group('道路／山海花园入户路与组团绿地');
 for(const q of data.roads)if(q.c[0]<-425&&q.c[1]>-268&&q.tags.highway==='service')register(q.p);
 // E neighbourhood. The handover image shows an asphalt driveway with a
 // light edge and low plants. Run east-west along the gaps between rows.
 for(let p of [
    [[-1524.05,-188.21],[-1330.58,-195.87]],
    [[-1522.31,-149.6],[-1396.69,-154.37],[-1323.17,-157.63]],
    [[-1520.9,-101.65],[-1433.87,-105.04],[-1420,-87.03],[-1320.23,-90.87]],
    [[-1518.14,-64.63],[-1435.67,-67.97],[-1422.86,-74.23],[-1380,-75.89],[-1377.9,-28.13],[-1310.37,-30.83]],
    [[-1515.979,-19.44],[-1429.22,-23.55],[-1384.27,-25.443]],
    [[-1498.77,-149.97],[-1496.23,-78.79],[-1491.25,-4.1]],
    [[-1434.46,-151.73],[-1432.21,-105.24],[-1429.22,-23.55]],
    [[-1317.63,-92.61],[-1255.34,-92.25],[-1246.95,-48.53],[-1243.66,5.71]],
    [[-1312.63,-51.28],[-1246.95,-48.53]],
    [[-1309.11,3.47],[-1243.66,5.71]]
 ])path(p,4.743,true);
 // Concentric garden at the break in the second row on the 2019 west plan.
 const F=frame(-1400.85,-131.973,.04);
 let oval=[];
 for(let i=0;i<=32;i++)oval.push(F.xz(14.767*cos(i*PI/16),12.921*sin(i*PI/16)));
 path(oval,2.37);register(oval);
 for(let k of sides){
   path([F.xz(0,k<0?-21.976:15.284),F.xz(0,12.78*k)],3.389);
   F.instance('proto_bench',k*10.54,.17,.791,1,-k*PI/2);
   F.paving(k*10.846,.791,5.649,4.76,.125,'#efe9da','石板',6);
   F.instance('proto_treeBloom0',7.698*k,.048,3.53,.919,k*1.26);
   F.instance('proto_tree4',8.246*k,.023,-6.061,.873,k*1.197);
 }
 for(let j of sides)path([F.xz(j*14.58,0),F.xz(j*32.96,0)],2.727);
 let missing=[];
 for(const {A,w,count,zone} of courts){
   const span=w/count,offset=w/2-span*.5;
   let walk=zone==='E'?7.304:zone==='D'?4.344:6.287;
   // Shorten the landing if an opposing annex leaves a narrow passage.
   while(walk>3.66&&!clear(A.xz(-offset-1.618,walk+.22),A.xz(offset+1.618,walk+.22),2.06))walk-=.46;
   const W=zone==='E'?3.485:2.345;
   const steps=[];
   for(let j=0;j<count;j++){
     const u=(j-(count-1)*.5)*span;
     path([A.xz(u,.853),A.xz(u,walk+.812)],W);
     steps.push(A.xz(u,walk))
   }
   let t=offset+Math.min(4.137,span*.28);
   let access=[A.xz(-t,walk),A.xz(t,walk)];
   if(!clear(...access,1.25))access=[A.xz(-offset,walk),A.xz(offset,walk)];
   path(access,2.45);
   let sample=[...access,...steps];
   if(!join(sample,2.53))missing.push(sample);
   else register(access);
 }
 for(let p of missing)if(!join(p,1.673))throw Error('No residential access at '+p[0]);
 // Place small shrubs against walls after routing, away from paths and landings.
 const safe=(x,z)=>!paths.some(q=>q.p.some((p,i)=>i&&dist(x,z,q.p[i-1],p)<q.w*.5+.545))&&!streets.some(s=>dist(x,z,[s.x,s.z],[s.x+s.dx,s.z+s.dz])<3.77);
 for(const {A,w,count,zone,d} of courts){
   for(let i=0;i<count;i++){
     let u=(i-(count-1)/2)*w/count;
     for(let k of sides){
       let shift=k*Math.min(4.38,w/count*.371);
       for(let j=-1;j<=1;j++){
         let X=u+shift+j*1.063,V=j*.153+2.46;
         if(safe(...A.xz(X,V)))A.instance('proto_bush'+((i+2)%4),X,.036,V,.684,i+j*2.492,.579)
       }
       let Z=-d-3.687,X=u+shift;
       if(!safe(...A.xz(X,Z)))continue;
       for(let j=-1;j<=1;j++)A.instance(j===1?'proto_redPom':'proto_bush3',X+1.011*j,.039,Z,.754,i+j*1.831,.679);
       if(R()<.59)A.instance('proto_tree'+(k===1?'Bloom1':4),X,.008,Z,.721,i*1.371,.835)
     }
   }
 }
}
