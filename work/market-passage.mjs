// Pedestrian underpass. The tiled returns, parallel ceiling reveals and
// red wayfinding stripes are based on the school news photographs.
import {PI,face,texture,group,tone,poly,rect} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {subway as S,stairGrade,stairHoles} from './market-plan.js';
import {glyph,dash,lines,print,fill,disc} from './market-print.mjs';
const R=seeded(7228),cream='#f1dfcc',grout='#97867b',strip='#ad5531',clay='#a75b40',metal='#888783',bead='#c0b7aa',slate='#373c43',light='#fffbee';
const tile='北街 · 陶棕碎拼',wall='北街 · 地道卡扣板',tread='北街 · 灰麻踏面';
function finishes(){
 texture(tile,512,512,(g,w,h)=>{
   fill(g,'#f3dfc5',0,0,w,h);
   for(let i=0;i<53;i++)for(let j=0;j<53;j++){
     const x=i*10+R()*6-6,y=j*10+R()*6-6;
     g.fillStyle=['#804438','#b9754e','#6a493e','#432c25','#cf9468','#fff2dd','#e3af8c'][Math.floor(R()*7)];
     g.beginPath();for(let a=0;a<6;a++){let r=1.65+R()*4.358;g.lineTo(x+Math.sin(a*1.047)*r,y+Math.cos(a*1.047)*r)}
     g.closePath();g.fill()
   }
   for(let i=0;i<2;i++){fill(g,'#75482b58',i*256,0,1.9,h);fill(g,'#6348335c',0,i*256,w,1.9)}
 });
 texture(wall,512,512,(g,w,h)=>{
    fill(g,'#f7f1e9',0,0,w,h);
    for(let j=0;j<16;j++){
      fill(g,'#6753474c',0,j*32,w,1.2);fill(g,'#f7f5f2',0,j*32+1,w,.6)
    }
    for(let i=0;i<2;i++)fill(g,'#77554754',i*256,0,1.32,h)
 });
 texture(tread,512,512,(g,w,h)=>{
   fill(g,'#dbd2c7',0,0,w,h);
   for(let i=0;i<42000;i++)fill(g,i%4?'#4c443525':'#fff9dc99',R()*w,R()*h,R()*2,R()*2);
   for(let i=0;i<4;i++)fill(g,'#6f645ca1',0,i*128,w,1.5);
   for(let i=0;i<2;i++)fill(g,'#6e655b82',i*256,0,1.47,h)
 });
 texture('北街 · 顶灯',16,16,(g)=>fill(g,'#fff4e3',0,0,16,16))
}
function panel(F,l,r,b,c,t,d,v,col,tex,scale=2.4){
 // b,c lower ends and t,d upper ends. World vertical UV for the mosaics.
 const q=[[l,b],[r,c],[r,d],[l,t]];
 face(q.map(([x,y])=>F.p(x,y,v)),col,tex,tex?q.map(([x,y])=>[x/scale,-y/scale]):null,v>0,[.88,.88,1,1])
}
function lining(F,l,r,lowL,lowR,hiL,hiR,v){
 const s=Math.sign(v);
 panel(F,l,r,lowL-.005,lowR-.005,hiL,hiR,v,cream,tile,1.86);
 for(let [delta,height,col] of [[.091,.172,'#613628'],[.48,.24,strip],[2.1,.367,strip]]){
   const x=delta-height/2,y=delta+height/2;
   panel(F,l,r,lowL+x,lowR+x,lowL+y,lowR+y,v-s*.013,col)
 }
 const a=[l,lowL+.916,v-s*.123],b=[r,lowR+.916,v-s*.123];
 F.link(a,b,.036,'#9f9587',10);
 F.link([l,lowL+.94,v-s*.136],[r,lowR+.94,v-s*.136],.011,'#fff5e1',5);
 for(let i=0,n=Math.ceil((r-l)/1.6);i<n;i++){
    const p=(i+.36)/n,x=l+(r-l)*p,y=lowL+(lowR-lowL)*p;
    F.b(x,y+.835,v-s*.068,.046,.117,.113,metal)
 }
}
function lamp(F,l,r,y0,y1,v,w,color,tex=''){
 const z=v-w/2;
 const q=[[l,y0,z],[r,y1,z],[r,y1,z+w],[l,y0,z+w]];
 face(q.map(a=>F.p(...a)),color,tex,tex?q.map(([x,,z])=>[x/3,z/3]):null)
}
function ceiling(F,l,r,y0,y1){
 lamp(F,l,r,y0,y1,0,6.089,'#faf6f0',wall);
 for(let z of [-2.67,-.542,0,.542,2.67]){
   const outer=Math.abs(z)>2,h=outer?.123:.129;
   lamp(F,l,r,y0-.012,y1-.012,z,h,outer?'#b7afa1':'#24211f');
   if(outer)lamp(F,l,r,y0-.023,y1-.023,z,.081,light,'北街 · 顶灯')
 }
 const n=Math.max(1,Math.ceil((r-l)/3.7));
 for(let j=0;j<n;j++){
    let p=(j+.33)/n,q=(j+.67)/n;
    lamp(F,l+(r-l)*p,l+(r-l)*q,y0+(y1-y0)*p-.024,y0+(y1-y0)*q-.024,0,.072,light,'北街 · 顶灯')
 }
}
function guide(F,name,sub){
 print(F,'路引'+name,0,0,0,3.48,.437,strip,(g,w)=>{
   glyph(g,'↘',112,103,154,145);glyph(g,name,.556*w,64,Math.min(.74*w,name.length*125),94);
   glyph(g,sub,.564*w,150,w*.68,51,light,'Arial','normal')
 },162)
}
function exit(F,u,y,v,s){
 const A=F.sub(u,v,s<0?0:PI);
 A.b(0,y,0,.533,.237,.048,slate);
 print(A,'地道出口',0,y,.028,.506,.199,'#137249',lines(['↗  出口',.5,.35,.715,.38],['EXIT',.5,.785,.348,.234]),96)
}
function mural(F,w,y,v,i){
 F.b(0,y,v,w+.087,1.932,.102,'#3c3a3d');
 print(F,'山海屏'+i,0,y,v+.057,w,1.86,i?'#476a86':'#1f5799',(g,W,h)=>{
   const grad=g.createLinearGradient(0,0,0,h);
   grad.addColorStop(0,i?'#4391b6':'#2a72b2');grad.addColorStop(.77,'#d7edfc');grad.addColorStop(1,'#acc5d4');
   fill(g,grad,0,0,W,h);
   for(let j=0;j<5;j++){
     g.fillStyle=['#ffffffa8','#9ac6de','#5ca5ce','#3e88be','#245e95'][j];
     g.beginPath();g.moveTo(0,h);
     for(let x=0;x<=W+4;x+=3)g.lineTo(x,h*(.52+j*.095)+Math.sin(x*.013+j)*23+Math.sin(x*.031+j*.5)*5.5-R()*3);
     g.lineTo(W,h);g.closePath();g.fill()
   }
   for(let j=0;j<9;j++)disc(g,'#ffffffb5',R()*W,h*.7+R()*48,7+R()*24,.67)
 },268)
}
function portal(side,z,block){
 const north=side>0,x=S.x+side*S.arm,L=S.flight,N=L+S.apron,half=S.width/2;
 const F=frame(x,z,north?PI:0,block),D=S.deck,B=S.bottom,cap=D+4.153;
 const roof=u=>u<4.8?cap:u>=N-1.08?B+3.298:cap-(cap-B-3.298)*(u-4.8)/(N-5.88);
 const profile=[0,S.run,S.run+S.landing,2*S.run+S.landing,2*S.run+2*S.landing,L,N];
 for(let a of [-1,1]){
   // Do not block the turn at the bottom. The half-width landing joins
   // the clear width of the long corridor without an intermediate post.
   F.block((N-1.414)*.5,a*3.145,N+1.414,.285);
   for(let j=1;j<profile.length;j++){
     const l=profile[j-1],r=profile[j],low=stairGrade(l),high=stairGrade(r);
     lining(F,l,r,low,high,Math.max(roof(l)+.05,low+3.05),Math.max(roof(r)+.05,high+3.05),a*3)
   }
   lining(F,-1.38,0,D,D,cap,cap,3*a);
   exit(F,5.68,stairGrade(5.68)+.68,2.965*a,a);
   for(let u of [2.4,7.54,11.71]){
      const X=F.sub(u,a*2.96,a<0?0:PI);
      X.b(0,stairGrade(u)+1.59,0,.06,.092,.041,'#5e5750')
   }
 }
 // A terracotta folded canopy with a pale skylight grid. The long tail
 // closes back to the pavement and shields the underground stair head.
 let points=[[-2.24,cap+.47],[1.4,cap+.47],[4.23,cap+.47],[4.86,cap+.413],[5.58,cap+.235],[6.2,cap-.142],[7.1,cap-.991],[9.9,1.245],[10.97,.468],[11.68,D+.027]];
 for(let j=1;j<points.length;j++){
   const [a,b]=points[j-1],[u,y]=points[j];
   const tint=tone(clay,.876+.149*R());
   for(let v of [-3.291,3.291]){
     panel(F,a,u,D-.105,D-.105,b,y,v,tint);
     if(j>1)F.link([a,D,v],[a,b,v],.018,'#79402d',5);
     F.link([a,b,v],[u,y,v],.049,'#ce855b',6)
   }
   const roofFace=(l,r,v,w,offset,c)=>{
     const P=(a1,v1)=>F.p(a+(u-a)*a1,b+(y-b)*a1+offset,v1);
     face([P(l,v+w),P(r,v+w),P(r,v),P(l,v)],c)
   };
   roofFace(0,1,-3.294,6.588,0,tint);
   if(j<5)for(let m=-2;m<=2;m++)for(let i=0;i<2;i++)
     roofFace(i/2+.028,(i+1)/2-.028,m*1.221-.574,1.145,.016,j===4?'#b97a58':'#d89d77');
   F.link([a,b,-3.29],[a,b,3.29],.021,'#87503b',6)
 }
 F.b(-2.186,cap+.153,0,.13,.623,6.58,'#8b4937');
 for(let a of [-1,1]){
   F.b(-1.77,D+2.055,3.12*a,.94,4.21,.36,clay);
   F.b(-1.31,D+2.023,2.946*a,.068,4.046,.072,'#eab582');
   F.b(4.436,D+.018,3.258*a,13.27,.169,.28,'#93715d')
 }
 for(let [a,b] of [[-2.222,4.8],[4.8,N-1.08],[N-1.08,N]])ceiling(F,a,b,roof(a),roof(b));
 // Three 11-riser runs, two level rest platforms and tactile strips.
 const step=S.drop/33;
 for(let j=0;j<3;j++){
    let start=j*(S.run+S.landing);
    for(let k=0;k<11;k++){
     const x0=start+k*.32,y=D-step*(11*j+k+1);
     F.b(x0+.16,y-.091,0,.32,.182,6.009,k%2?'#c3b6a6':'#cabfad');
     F.paving(x0+.16,0,.32,5.996,y+.0016,'#f9f5eb',tread,2.45);
     for(let i=0;i<3;i++)F.b(x0+.265-i*.029,y+.004,0,.011,.006,5.976,grout)
    }
    if(j<2)F.paving(start+S.run+S.landing*.5,0,S.landing,6,D-step*11*(j+1),'#f3e6dc',tread,2.52)
 }
 for(let a of [-.51,S.flight+.43]){
    const y=a<0?D:B;
    F.paving(a,0,.343,5.945,y+.006,'#caaa6d');
    for(let i=-39;i<=39;i++)F.b(a,y+.009,i*.074,.297,.017,.028,'#dbc389')
 }
 // An actual nosing spans the tolerance gap between the terrain cut
 // and the first riser (also avoids cracks on float32 mobile GPUs).
 F.b(-.025,D-.073,0,.083,.146,6.015,'#b2a497');
 F.paving(N-S.apron/2+.006,0,S.apron+.012,6,B,'#eddfcd',tread,2.52);
 const W=F.sub(.373,-2.957);
 const name=north?'山科大北门':'渭河路北侧';
 // The top arrow points down the stair following the brown strip.
 W.b(0,D+2.061,0,3.368,.454,.045,strip);
 const A=frame(...W.xz(0,.033),W.a,block,D+2.06);
 guide(A,name,north?'North Entrance of SDUST':'Weihe Road');
 const End=F.sub(N+6,0,-PI/2);
 End.block(0,-.144,6.49,.294);
 End.plane(0,B+1.68,0,6.041,3.376,tile,cream,3.15,1.8);
 mural(End,4.36,B+1.657,.058,north?0:1);
 F.block(N+3,3.139,6.118,.28);
 lining(F,N,N+6,B,B,B+3.32,B+3.32,3);
 ceiling(F,N,N+6,B+3.3,B+3.3)
}
export function buildSubway(block){
 group('北门小吃街／渭河路过街地道');
 finishes();
 const T=frame(S.x,S.south,PI/2,block),B=S.bottom,L=S.south-S.north;
 T.paving(L/2,0,L+6,6,B,'#ede8e5',tread,2.43);
 ceiling(T,3,L-3,B+3.3,B+3.3);
 for(let s of [-1,1]){
   lining(T,3,L-3,B,B,B+3.333,B+3.333,s*3);
   T.block(L/2,3.136*s,L-6+.1,.274);
   for(let u of [6.3,15.6,24.9,30.1])exit(T,u,B+.629,2.968*s,s);
   for(let [j,u] of [9.8,21.05].entries())mural(T.sub(u,2.91*s,s>0?PI:0),3.671,B+1.545,0,j);
   T.b(L/2,B+.067,2.917*s,L-6,.134,.146,'#73665d');
 }
 for(let u of [5.17,L-5.17]){
    const G=T.sub(u,0,u<10?0:PI);
    G.b(0,B+2.99,0,.18,.466,3.2,slate);
    const H=G.sub(.1,0,PI/2);
    print(H,'导向'+u,0,B+2.99,0,3.105,.391,'#194b50',lines([u<10?'↗  山科大北门':'↗  渭河路北侧',.5,.493,.578,.608]),133)
 }
 for(let [s,z] of [[-1,S.south],[1,S.north]])portal(s,z,block);
}
