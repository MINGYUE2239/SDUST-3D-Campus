// C2/C4 学子广场. See news.sdust.edu.cn/info/1115/114016.htm
// and /info/1007/113970.htm. The second-storey screen, columns, balcony
// and window counts are read from the two photographs. Sizes are inferred.
// No indoor rooms, event banners or temporary installations.
import {PI,face,group} from './mesh.mjs';
import {sides,clad,redBrick,doors} from './site-kit.mjs';
const sand='#dfd9c8',cap='#ece7dc',frame='#353e45',metal='#7c8587';
function railing(G,x,y,v,w){
 for(let j=-3;j<=3;j++)G.disc(x+j*w/6,y+.508,v,.018,.018,.968,metal,6);
 G.b(x,y+1.003,v,w+.037,.052,.047,metal)
}
function frontage(G,D){
 const aperture=5.629;
 for(const k of sides){
   for(let j=0;j<3;j++){
     const x=(5.132+j*2.976)*k;
     for(let f=0;f<2;f++){
       const y=2.142+3.348*f;
       G.b(x,y,.076,1.569,1.757,.162,cap);
       G.plane(x,y,.161,1.352,1.526,'天光窗',f?'#afb6b8':'#d4d9d5');
       G.b(x,y-.84,.158,1.68,.093,.149,'#cbc7b9');
       if(f)for(let r=-4;r<=4;r++)G.b(x+r*.145,y-.274,.187,.015,1.019,.021,frame)
     }
   }
   const x=k*3.319;
   G.b(x,3.715,.538,1.022,7.396,1.212,sand);
   G.b(x+k*.418,7.312,.75,.231,1.72,.819,sand);
   G.block(x,.538,1.022,1.212);
   G.b(x+k*.413,8.103,.757,.211,1.982,.366,cap);
   G.plane(k*1.691,5.47,.096,1.345,1.577,'天光窗','#b0afb5');
   railing(G,k*2.276,3.775,1.097,1.057);
   // Folded roof slab, underside, edge, and end fascia.
   const A=[0,9.729],B=[4.353*k,8.177];
   const s=(p,dy,v)=>G.p(p[0],p[1]+dy,v);
   for(const [y,z,l,r] of [[0,-2.97,.229,-2.97],[.229,-2.97,.229,1.535],[.229,1.535,0,1.535],[0,1.535,0,-2.97]]){
     face([s(A,y,z),s(B,y,z),s(B,l,r),s(A,l,r)],y&&l?'#a9a399':cap)
   }
   face([s(B,0,-2.97),s(B,.229,-2.97),s(B,.229,1.535),s(B,0,1.535)],cap);
   for(const u of [2.102]){
     const x=k*u;
     G.g(x,1.837,.094,1.381,2.633,.083,'#334850');
     for(let i of [-1,0,1])G.b(x+.68*i,1.831,.162,.062,2.659,.085,frame);
     G.b(x,1.624,.17,1.346,.063,.053,metal)
   }
   // Door leaves stand open on either side of the through passage.
   const H=G.sub(k*1.403,-.521,k*PI/2);
   H.g(0,1.594,0,1.306,2.198,.083,'#395764');
   for(let m of sides){
     H.b(.642*m,1.604,.044,.064,2.236,.101,frame);
     H.b(0,1.596+m*1.08,.04,1.336,.065,.116,frame)
   }
   H.b(0,1.433,.057,1.31,.073,.08,metal);
 }
 G.b(0,3.806,.521,aperture+.081,.336,1.287,sand);
 G.b(0,4.294,1.009,3.491,.926,.296,sand);
 G.b(0,7.118,.561,aperture,.222,1.237,cap);
 for(let i of [-1,0,1])G.b(i*.603,6.076,1.126,i?.119:.188,5.342,.177,cap);
 for(let n=0;n<=7;n++)G.b(0,4.737+n*.534,1.114,1.281,.103,.168,cap);
 G.b(0,3.393,.554,aperture+.061,.299,1.243,frame);
 G.g(0,2.932,.074,aperture,.541,.084,'#4d5b60');
 for(let j=-3;j<=3;j++)G.b(j*.913,2.918,.157,.063,.569,.091,frame);
 G.b(0,2.663,.139,aperture,.065,.122,frame);
 G.b(0,3.62,.417,aperture,.198,.955,sand);
}
// The west face overlooks the blue court. On the other side, in the
// absence of a reverse elevation, only the portal and returns repeat.
export function xuezi(data,F,w,d,q){
 group('学生生活区／学子广场 · 门厅');
 const gap=5.63;
 for(let k of sides){
   const x=(d+gap)*.25*k,t=(d-gap)*.5;
   F.b(0,1.826,x,w,3.654,t,sand);
   F.block(0,x,w,t);
   F.b(0,3.438,x,w+.219,.128,t,cap);
   F.block(0,k*2.074,w,1.374);
 }
 clad(F,0,5.363,0,w,3.669,d,redBrick);
 F.b(0,7.199,0,w+.213,.114,d+.153,cap);
 F.b(0,3.32,0,w,.419,5.642,'#84654b');
 for(let j=-9;j<=9;j++)F.b(0,3.102,.297*j,w,.028,.172,'#baa180');
 frontage(F.sub(-w*.5,0,-PI/2),d);
 frontage(F.sub(w*.5,0,PI/2),d);
 F.b(-3.621,.206,0,18.465,.42,d-.44,'#a5a29a');
 F.paving(-3.621,0,18.46,d-.446,.424,'#d6d1c6','石板',6.737);
 for(let i of [-1,1])F.paving(-3.617,8.163*i,18.469,.265,.43,'#857e74','石板',4.677);
 (data.platforms??=[]).push([...F.xz(-3.621,0),d-.44,18.465,.421,.811,PI/2]);
 for(const [code,dz] of [['GC2',1.216],['GC4',-1.216]]){
   const home=data.buildings.find(b=>b.tags.name===code);
   home.door=[...F.xz(-w*.5-1.212,dz),-PI/2];
   home.doorNote='学子广场共用门厅，楼号归属估位'
 }
 q.tags.height='9.96';q.tags.name='学子广场连廊';q.tags['building:levels']='2';
}
export function xueziPaving(F){
 group('学生生活区／学子广场 · 蓝色地坪');
 F.paving(-4.62,0,68.898,19.125,.137,'#a3a5a6','沥青',4.79);
 F.paving(-4.52,0,68.964,7.268,.157,'#639be3','沥青',5.44);
 for(let k of sides){
   F.paving(-4.52,1.897*k,68.997,.091,.177,'#efece3');
   F.paving(-4.52,3.607*k,68.997,.074,.172,'#d8dbd6');
   F.paving(-8.46,k*7.321,61.262,3.562,.167,'#859654','草甸',4.152);
   F.paving(-7.712,8.873*k,62.826,.177,.176,'#d0cbbd')
 }
}
export function gaThirteen(G,n,h){
 // A red return, two cream reveals, paired pale balcony fronts and
 // black joinery are visible behind the paving in the GA13 photograph.
 group('学生生活区／GA13 门厅');
 G.b(0,1.693,.141,20.796,3.394,.311,'#d7cfbf');
 G.block(0,.141,20.746,.311);
 for(let s of sides){
   const x=s*3.175;
   G.b(x,h/2,.654,1.264,h,1.304,sand);
   G.block(x,.654,1.264,1.304);
   for(let i=0;i<n;i++){
     const y=2.017+i*3.234;
     for(let r of [4.96,8.174]){
       G.b(s*r,y,i?.168:.247,1.914,2.037,.211,cap);
       G.plane(s*r,y,i?.284:.367,1.668,1.776,'天光窗','#b2b7bd');
       if(i===0)for(let bar=-5;bar<=5;bar++)G.b(s*r+bar*.142,y,.403,.023,1.801,.024,'#505653');
       G.b(s*r,y-.97,i?.282:.367,1.984,.1,.185,metal)
     }
     if(i===0)continue;
     G.plane(1.184*s,y,.113,1.88,1.867,'银边窗','#d0cdcc');
     G.b(1.166*s,y-1.393,1.191,1.828,1.167,.229,sand);
     G.b(1.272*s,y-2.068,.62,2.55,.211,1.366,cap);
     G.b(0,y-.469,1.153,.221,3.263,.326,cap);
     for(let j=0;j<4;j++)G.b((2.135+.134*j)*s,y-1.427,1.182,.035,1.143,.044,metal)
   }
 }
 G.b(0,h+.182,.563,7.971,.33,1.957,cap);
 G.b(0,3.168,.866,5.134,.229,1.547,frame);
 doors(G,0,.257,5.019,2.791,6,.254,'#343e3e');
 for(let i=-11;i<=11;i++)G.b(i*.217,3.03,.81,.093,.132,1.299,'#987657');
 G.b(0,.135,1.338,5.091,.269,2.833,metal);
 G.b(0,.182,2.686,5.096,.134,.298,'#aba49a');
 G.paving(0,4.552,12.044,6.967,.169,'#eadfce','石板',6.558);
 for(let x of [-2.796,2.784])G.paving(x,4.564,.222,6.903,.172,'#7a7169','石板',6.562)
}
