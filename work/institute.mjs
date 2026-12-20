// South facade registered to the inauguration photograph. The official height
// applies to the north tower. Two photo angles constrain the south cornice.
import {PI,cos,sin,group,texture,face,batches} from './mesh.mjs';
import {frame,sides,sand,redBrick,glazing,inscription,footprint,keepClear,seeded} from './site-kit.mjs';
const S=30.962,base=15.84,brick=18.60,back=52;
const metal='#333a3d',bronze='#544640',stone='#eedbb9',al='#bcc4c5',black='#25282b',slab='#9f5140';
function lighting(F,u,v){
 const G=F.sub(u,v);
 G.disc(0,7.713,0,.088,.169,15.352,'#c1c8c8',12);
 G.disc(0,.552,0,.196,.239,.958,al,12);
 for(let i=0;i<6;i++){
   const t=i*PI/3,x=2.03*sin(t),z=2.03*cos(t),A=G.sub(x,z,t);
   G.link([0,15.35,0],[x,17.13,z],.044,al);
   for(const k of sides)A.link([0,16.52,-.74],[k*.23,17.27,.631],.033,'#d5dcdf');
   A.b(0,17.211,.124,.401,.083,1.153,'#6c787f');
   A.b(0,17.167,.116,.346,.027,1.031,'#fff0cb');
 }
 for(let h of [15.23,15.72,16.18])G.disc(0,h,0,.391,.386,.051,al);
}
function windowSkin(){
 const rn=seeded(10523);
 for(let i=0;i<5;i++)texture('研究院玻璃'+i,384,256,(g,w,h)=>{
   const fill=(x,y,d,e,c)=>{g.fillStyle=c;g.fillRect(x,y,d,e)};
   fill(0,0,w,h,'#252729');
   const n=i===4?2:3;
   for(let j=0;j<n;j++){
     let x=4+j*(w-4)/n,d=(w-4)/n-4;
     const gradient=g.createLinearGradient(0,0,24,h);
     const sky=['#9eadb8','#b6c8d1','#a3becb','#8ea8b6','#a7c4cf'];
     for(const [y,c] of [[0,'#4c6575'],[.16,sky[i]],[.42,'#849bab'],[.81,'#6c8493'],[1,'#485664']])gradient.addColorStop(y,c);
     fill(x,4,d,247,gradient);
     if(i===1&&j===1||i===2&&j===0||i===3&&j===2){
       let t=i===3?142:237;
       fill(x,60,d,t-60,'#b7c7ceab');
       for(let y=61;y<t;y+=4)fill(x,y,d,1,'#e6efef40');
       fill(x,t,d,2,'#41525b')
     }
     if(rn()>.54)fill(x,4,d,247,'#1e272e31');
     fill(x,54,d,5,metal);fill(x,5,2,244,'#c6e1f278');
     fill(x,4,d,9,'#28202355');fill(x,58,d,2,'#d9e3ef75');
     fill(x,248,d,2,'#afb6b5')
   }
   if(i===4){fill(0,185,w,4,metal);fill(0,186,w,1,'#ced7dbc2')}
 });
}
// Window reveals and inset glazing with lower projecting sills.
function pane(F,u,y,v,w,h,style=0){
 F.b(u,y,v+.019,w,h,.067,'#393337');
 F.plane(u,y,v+.058,w-.091,h-.094,'研究院玻璃'+style);
 F.b(u,y-h*.5,v+.048,w+.084,.07,.144,'#80766e')
}
function entrance(G,data){
 group('研究院／南门厅、雨篷和金字牌匾');
 G.b(0,7.294,.18,19.55,13.947,.102,metal);
 for(const j of sides){
   const x=4.92*j;
   // Twelve panes in each of the two bays. Clear upper transom, doors below.
   for(const [y,h] of [[2.464,4.112],[7.51,4.29],[11.983,4.204]]){
     G.g(x,y,.276,8.941,h,.078,'#465865');
     for(let i=-6;i<=6;i++)G.b(x+i*.745,y,.344,.051,h,.116,black);
     for(let k of [-.5,-.21,.32,.5])G.b(x,y+k*h,.342,8.997,.057,.111,metal)
   }
   for(let i of [-4,-2,0,2,4])for(let k of sides){
     const u=x+.745*i+k*.115;
     G.link([u,1.133,.493],[u,2.019,.493],.017,al);
     for(let y of [1.196,1.961])G.link([u,y,.364],[u,y,.493],.013,al)
   }
   G.b(j*9.538,7.27,.36,.228,13.832,.235,metal);
 }
 G.b(0,7.292,.345,.891,13.879,.211,black);
 G.b(0,4.963,.332,19.153,.795,.27,'#433e3b');
 for(let u=-9;u<=9;u+=1.5)G.b(u,4.965,.475,.019,.724,.032,'#312c29');
 G.b(0,9.964,1.935,23.35,.552,3.472,metal);
 for(let j=-4;j<=4;j++){
   G.b(j*2.391,9.516,1.942,.188,.384,3.279,'#484c4b');
   G.b(j*2.391,9.353,1.968,.329,.075,3.317,'#373e41')
 }
 G.b(0,10.254,1.811,23.443,.073,3.642,'#a1a29c');
 G.b(0,11.164,3.458,21.06,1.672,.426,'#6a3029');
 for(let y of [10.379,11.949])G.b(0,y,3.687,21.092,.074,.065,'#461d1b');
 inscription(G,'青岛智能无人系统创新研究院',0,11.202,3.709,18.1,1.331,'#ffdb8b',false,'STKaiti');
 G.b(0,.244,1.989,21.038,.329,3.643,'#a4a094');
 G.paving(0,2,21.08,3.6,.410,'#e6e3dc','石板',5.18);
 for(let i=0;i<3;i++)G.b(0,.139+i*.09,4.595-i*.335,18.071,.172,.387,'#c7c5be');
 (data.platforms??=[]).push([origin[0],origin[1]+2*k,21.08*k,3.59*k,.41*k,1.47*k]);
 for(let j of sides){
   // Flanking ramps, thin steel balustrades.
   let x=j*9.807;
   for(let i=0;i<14;i++)G.b(x,.256-i*.009,3.82+i*.256,1.471,.271-i*.018,.298,'#bcb9b1');
   for(let k of sides){
     const u=x+k*.723;
     for(let i=0;i<=4;i++){
       let v=3.559+i*.933;
       G.link([u,.393-i*.064,v],[u,1.314-i*.067,v],.032,al)
     }
     for(let r=0;r<4;r++)G.link([u,1.314-r*.208,3.559],[u,1.046-r*.208,7.291],r?.017:.038,al)
   }
 }
 // The as-built east side of the podium has glazing and one roller shutter.
 glazing(G,14.119,2.864,.264,6.554,5.101,3,metal,'研究院玻璃4',.093);
 G.b(21.197,2.857,.221,6.322,5.281,.174,'#463f3e');
 for(let j=0;j<36;j++)G.b(21.197,.351+j*.142,.347,6.143,.128,.127,j%2?'#a3adb1':'#9ca7ae');
 for(let k of sides)G.b(21.197+k*3.131,2.854,.316,.086,5.218,.215,al)
}
function ribbon(G,w,runs){
 // Ribbon windows set below the brickwork, with metal spigots on a glazed rail.
 G.b(0,(base+brick)/2,-.173,w,brick-base,.362,'#504945');
 for(let [u,len,n] of runs)glazing(G,u,17.21,.039,len,2.702,n,metal,'研究院玻璃0',.057);
 const cnt=Math.ceil(w/1.49);
 G.g(0,16.489,.476,w-.23,1.232,.041,'#799094');
 for(let i=0;i<=cnt;i++)G.b((i/cnt-.5)*(w-.21),16.469,.489,.031,1.278,.05,al);
 G.b(0,17.114,.479,w,.041,.061,al);
 G.b(0,15.837,.213,w+.609,.055,.58,'#e7d5be');
}
function southFace(G,rn){
 group('研究院／南立面十列窗及悬挑');
 // The perforated podium, measured on the entrance photograph.
 G.plane(0,base/2,.151,S*2,base,sand,'#fffbf5',12.4,3.18);
 for(let r=0;r<3;r++)for(let j of sides){
   if(r===0&&j>0)continue;
   for(let i=0;i<6;i++)pane(G,j*(11.35+i*2.429),[2.932,7.968,12.786][r],.155,1.596,r?2.915:4.38,4);
 }
 const runs=[];
 for(let j of sides)for(let [u,l,c] of [[5.016,8.883,4],[15.01,8.916,4],[23.479,6.118,3]])runs.push([j*u,l,c]);
 ribbon(G,S*2,runs);
 G.plane(0,39.105,.009,S*2,41.01,redBrick,'#f0dfe3',17.13,11.33);
 G.b(8.27,35.53,.021,45.117,23.621,.055,bronze);
 for(let i=0;i<8;i++)for(let j=0;j<10;j++){
   let x=(j-4.5)*5.063,y=22.09+i*4.704;
   let d= j>1&&i>0&&i<6?.058:.016;
   G.b(x,y-.31,d+.011,3.79,3.45,.032,d>.02?'#514540':'#874338');
   pane(G,x,y,d+.023,3.668,2.666,Math.floor(rn()*4))
 }
}
function fins(G){
 // The six sun-breakers wrap the east corner. They rise between the
 // two eastern banks of windows, as seen in the north-east photograph.
 for(let i=0;i<6;i++){
   let y=24.79+i*4.59;
   G.b(8.245,y-.58,1.103,44.89,1.16,2.248,stone);
   G.b(8.245,y-1.437,1.099,44.888,.554,2.239,'#814337');
   G.b(8.245,y-1.158,2.243,44.977,.118,.077,'#624036');
   G.b(8.245,y+.017,1.126,44.977,.048,2.318,'#bbaea3');
   for(let j=1;j<10;j++)G.b(-14.2+j*4.489,y-.58,2.234,.016,1.159,.022,'#ac9d8f');
   const E=G.sub(S,0,PI/2);
   let p=[[-2.227,y],[8.711,y],[16.87,y+2.458],[51.565,y+2.458]];
   for(let k=1;k<p.length;k++){
     const [u,Y]=p[k-1],[U,y2]=p[k];
     for(let [level,h,col] of [[0,1.16,stone],[1.16,.554,'#814337']]){
       const a=Y-level,b=y2-level,l=-.296,r=2.212;
       const A=E.p(u,a,l),B=E.p(U,b,l),C=E.p(U,b,r),D=E.p(u,a,r);
       const a1=E.p(u,a-h,l),b1=E.p(U,b-h,l),c=E.p(U,b-h,r),d=E.p(u,a-h,r);
       face([d,c,C,D],col);face([A,D,C,B],col);face([a1,b1,c,d],level?'#624337':stone);
       if(k===1)face([a1,d,D,A],col);
       if(k===3)face([c,b1,B,C],col);
     }
   }
 }
}
function sideWall(F,k,rn){
 const G=F.sub(k*S,0,k*PI/2);
 G.plane(0,base*.5,.014,52,base,sand,'#fffbf5',10.644,3.195);
 G.plane(0,39.1,.015,52,41,redBrick,'#f0dfe3',14.38,11.32);
 const runs=[];
 for(let [x,w,n] of [[-16.89,8.93,4],[-6.616,9.899,4],[4.289,9.414,4],[14.601,9.8,4]])runs.push([k*x,w,n]);
 ribbon(G,52,runs);
 const bays=[-20.363,-18.05,-15.74,-13.427,-10.191,-7.863,-5.568,-3.238,.788,3.227,5.649,11.46,13.872,16.312,18.732];
 for(let x of bays)for(let r=0;r<3;r++)pane(G,x*k,[2.932,7.968,12.786][r],.021,1.585,r?2.882:4.285,4);
 for(let r=0;r<8;r++){
   const Y=22.09+4.704*r;
   for(let j=0;j<11;j++){
     const x=-19.78+j*3.83+(j>5?1.91:0);
     pane(G,x*k,Y,.032,2.936,2.653,Math.floor(rn()*4))
   }
 }
}
function roof(F,w,d,h,n){
 F.paving(0,0,w-.241,d-.253,h-.789,'#c3bfba','石板',8);
 for(const s of sides){
   F.b(0,h-.436,s*(d/2-.117),w,.872,.234,'#904e42');
   F.b(s*(w/2-.116),h-.433,0,.232,.866,d-.446,'#934b37');
 }
 for(let i=0;i<n;i++){
   const x=(i-(n-1)*.5)*3.64;
   F.b(x,h-.506,-2.579,2.832,.644,2.342,'#b2b6b6');
   for(const s of sides){
     F.disc(x+s*.663,h-.099,-2.579,.561,.55,.184,'#61717a',14);
     for(let j=-1;j<=1;j++)F.b(x+s*.663+j*.24,h+.009,-2.58,.048,.036,1.014,al)
   }
 }
}
// A second ground view across the athletics field resolves the short
// west elevation and the glazed return behind it. In the original
// completion photo these overlap completely.
function westReturn(F,rn){
 group('研究院／西端竖窗及内院');
 const E=F.sub(-S,-southDepth/2,-PI/2);
 E.plane(0,base/2,.021,southDepth,base,sand,'#faf5ef',4,3);
 E.plane(0,39.1,.026,southDepth,41,redBrick,'#f7ebe7',5,11);
 for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)pane(E,i*2.982,[2.932,7.968,12.786][j],.031,1.713,j?2.8:4.36,4);
 ribbon(E,southDepth,[[-.874,15.833,7]]);
 for(let j=0;j<8;j++){
   const y=22.09+j*4.704;
   E.b(-1.029,y,.041,5.956,3.781,.144,'#493f39');
   pane(E,-1.029,y,.181,5.631,3.023,j===7?3:1);
   if(j!==7){
     E.b(-1.029,y-1.741,.411,6.126,.962,.879,stone);
     E.b(-1.029,y-1.201,.457,6.168,.124,.954,al)
   }
 }
 const C=F.sub(-S,-southDepth,PI);
 const gap=2*S-spine;
 C.plane(-gap/2,29.407,.016,gap,58.812,redBrick,'#f0dbd5',9,15);
 for(let j=0;j<12;j++){
   let y=j<3?[2.934,7.968,12.786][j]:17.382+(j-3)*4.704;
   for(let i=0;i<7;i++)pane(C,-gap*(i+.5)/7,y,.064,3.839,j===0?3.83:2.692,Math.floor(rn()*4))
 }
 const rib=F.sub(S-spine,-(southDepth+back)/2,-PI/2);
 for(let j=0;j<12;j++){
   let y=j<3?[2.934,7.968,12.786][j]:17.382+(j-3)*4.704;
   rib.plane(0,y,.052,back-southDepth-.233,j===0?3.944:2.73,'研究院玻璃0','#c3d5da',7);
   rib.b(0,y-1.427,.115,back-southDepth,.128,.292,stone)
 }
 for(let j=-3;j<=3;j++)rib.b(j*4.039,29.444,.238,.256,58.616,.363,post)
}
// The dark return faces into the court. The narrow end has punched window
// groups and the northern elevation has a light grey vertical bay nearest
// the corner, visible from the road in the newspaper photograph.
function northTower(A,H){
 group('研究院／北楼玻璃窗墙与百叶');
 const W=2*S+2.05,D=northDepth,T=A.sub(-1.025,-back-D*.5);
 T.b(0,(H-.861)*.5,0,W,H-.861,D,'#914a39');
 roof(T,W,D,H,9);
 const west=T.sub(-W/2,0,-PI/2),north=T.sub(0,-D/2,PI),court=T.sub(0,D/2);
 west.plane(0,H*.5,.022,D,H,redBrick,'#f6e9e5',6,17);
 north.plane(0,H*.5,.021,W,H,redBrick,'#efdadb',16,17);
 const cap=A.sub(S,-back-D*.5,PI/2);
 cap.plane(0,H*.5,.022,D,H,redBrick,'#dac2bd',6,17);
 const cw=W-spine;
 const B=court.sub(-spine/2,.036);
 const mat='#435564',stile='#56636c';
 B.g(0,(H-1.369)*.5,.027,cw,H-1.369,.128,mat);
 for(let j=0;j<14;j++){
   const base=j*4.721,mid=base+2.271;
   const m=mid+(j===13?.148:0);
   west.b(-.207,mid,.104,10.794,3.022,.12,'#4d4343');
   west.plane(-.207,m,.185,10.369,2.762,'研究院玻璃1','#bbbfbe',2);
   west.b(-.207,mid-1.429,.248,10.941,.349,.522,'#a75747');
   B.plane(0,mid,.154,cw-.21,4.597,'研究院玻璃0','#adc3cd',6);
   B.b(0,base+.123,.293,cw,.288,.232,stile);
   cap.plane(0,m,.107,D-1.748,2.96,'研究院玻璃1','#d7e5ee',4);
   north.plane(-W/2+4.98,mid,.095,8.481,4.291,'研究院玻璃4','#cbd3d5',3);
   for(let k=0;k<9;k++)pane(north,-W/2+12.71+k*5.813,mid,.036,3.694,2.827,j%4);
 }
 for(let j=0;j<=18;j++){
   let x=(j/18-.5)*cw;
   B.b(x,(H-1.553)*.5,.212,.132,H-1.553,.247,stile)
 }
 B.b(0,H-.589,.183,cw,1.178,.412,slab);
 for(let s of sides)B.b((cw/2-.412)*s,H/2,.297,.864,H,.447,slab);
 for(let r=0;r<3;r++){
    let x=-W/2+1.971+r*3.251;
    north.b(x,32,.36,.274,64,.54,slab)
 }
 // Small roof enclosures, not additional occupied storeys.
 T.b(-16.88,H+.761,2.694,11.815,1.98,6.573,slab);
 T.b(-16.88,H+1.765,2.694,12.193,.129,6.875,'#b97059');
 T.b(-24.7,H+.431,-7.34,3.116,1.493,1.587,greyVent)
}
const post='#c4c7c5',greyVent='#868c8d';
const k=.87,origin=[1038.68,-553.52],northDepth=21.2,southDepth=21.451,spine=21.442;
export function robotics(data,block,h){
 // Use a single local scale for the entire registered entrance and all
 // its control points. Do not distort a facade to obtain a better fit.
 const [cx,cz]=origin,R=seeded(1170343),G=frame(0,0),A=frame(cx,cz,0,block);
 const corner=(u,v)=>A.xz(k*u,k*v);
 const n=back+northDepth,W=S*2;
 const plan=[[-S,0],[S,0],[S,-n],[-S-2.05,-n],[-S-2.05,-back],[S-spine,-back],[S-spine,-southDepth],[-S,-southDepth]];
 const building=footprint(data,'青岛智能无人系统创新研究院',plan.map(([u,v])=>corner(u,v)),[],14,'south-photo+field-photo+plan');
 Object.assign(building.tags,{height:String(h),'name:zh':'青岛智能无人系统创新研究院'});
 building.registration={front:origin,k,frontHeight:+(59.6*k).toFixed(3),length:+(W*k).toFixed(3),width:+(n*k).toFixed(3),court:'west'};
 keepClear(data,[[1039,-574,88.691,98],[1039,-518,48,71]]);
 windowSkin();
 group('研究院／南门外场地');
 A.paving(0,-29,72.635,78.428,.103,'#d8d3c8','石板',6.213);
 A.paving(0,10.88,63.869,24.353,.119,'#dbd4c7','石板',5.541);
 A.paving(0,32.92,20.781,56.43,.124,'#f2ede2','石板',4.929);
 A.paving(0,27.45,73.25,6.687,.129,'#737879','沥青',6.457);
 A.paving(0,27.45,13.738,6.723,.138,'#d9d3c6','石板',4.338);
 A.paving(0,50.162,68.343,20.351,.104,'#dad7cf','石板',4.393);
 for(let s of sides){
   A.paving(s*18.536,7.414,14.381,9.71,.147,'#73824e','草甸',4.544);
   for(let j=0;j<7;j++){
     A.instance('proto_bush'+j%4,s*(11.788+2.091*j),.155,4.793+R(),1.121+R()*.28,j,1.052+R()*.257);
     A.instance('proto_bush'+j%4,s*(11.788+2.091*j),.153,10.887,1.127+R()*.354,j,.417)
   }
   lighting(A,s*22.975*k,9.94*k);
   for(let i=0;i<3;i++)A.instance('proto_treePlane0',s*(26.741+i*1.937),.123,3.697+R(),.498,i,.619);
   for(let j=0;j<5;j++){
     let u=s*(14.3+j*3.841);
     A.paving(u,42.725,3.369,5.147,.132,'#758a58','草甸',4);
     if(j%2===0)A.instance('proto_treeGinkgo',u,.146,42.711,.687,j)
   }
 }
 group('研究院／西庭通道');
 const p=[A.xz(-32.68,-30.924),A.xz(-1.14,-30.924),A.xz(6.224,-30.924)];
 data.walks.push({kind:'研究院西庭',p,w:3.51,estimated:true});
 A.paving(-12.817,-30.924,39.475,3.457,.141,'#cbbfaf','石板',5.691);
 for(let v of [-24.791,-37.313]){
   A.paving(-8.177,v,27.589,6.025,.131,'#70854a','草甸',5.323);
   for(let i=0;i<4;i++){
     A.instance('proto_bush'+i,-17.639+i*6.102,.149,v,1.385,R()*6,.883);
     A.instance('proto_treeBloom1',-15.723+i*6.194,.147,v,.651+R()*.115,R()*6)
   }
 }
 // The ground model and the facades are generated together. Only the
 // latter use aligned local coordinates in the registration frame.
 group('研究院／庭院与北翼');
 const local=new Set(batches.keys()),south=59.6;
 for(const [x,z,w,d,roofH] of [[0,-southDepth/2,W,southDepth,south],[S-spine/2,-(southDepth+back)/2,spine,back-southDepth,south]]){
    A.block(x*k,z*k,w*k,d*k);
    G.b(x,base/2,z,w,base,d,'#d8c6aa');
    G.b(x,(base+brick)/2,z,w,brick-base,d,bronze);
    G.b(x,(south-.894+brick)/2,z,w,south-.894-brick,d,'#9e4e3e');
    roof(G.sub(x,z),w,d,roofH,x?3:4)
 }
 A.block(-1.025*k,(-back-northDepth/2)*k,(W+2.05)*k,northDepth*k);
 sideWall(G.sub(0,-26),1,R);
 westReturn(G,R);
 northTower(G,h/k);
 southFace(G,R);
 fins(G);
 entrance(G,data);
 for(const [key,b] of batches){
   if(local.has(key))continue;
   if(!b.name.startsWith('研究院／'))throw Error('Unexpected batch in institute: '+b.name);
   for(let j=0;j<b.p.length;j+=3){
     b.p[j]=cx+k*b.p[j];b.p[j+1]*=k;b.p[j+2]=cz+k*b.p[j+2]
   }
 }
}
