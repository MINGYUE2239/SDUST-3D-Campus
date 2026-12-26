// West side of the student quarter. Reference panoramas 钟楼 and 钟楼地面,
// https://yyl.sdust.edu.cn/ and features 1478502611 / 1330813497 / 1330813498.
import {PI,sin,cos,face,group,texture,box,cyl,poly,line,rect,instantiate} from './mesh.mjs';
import {frame,sides,redBrick,clad,glazing,doors,inscription,marble,keepClear,rectangle} from './site-kit.mjs';
const ivory='#e2e0d6',brick='#943e30',graphite='#313843';
export const clockSite={x:-379.08,z:-589.15,y:26.45,d:2.864,angle:.0114};
function clock(F,block){
 group('太和钟楼／浅色塔身');
 F.block(0,0,5.84,5.8);
 F.b(0,.18,0,6.15,.36,6.15,'#96918a');
 F.b(0,1.284,0,5.85,2.31,5.85,'#beb7a8');
 F.b(0,2.459,0,5.76,.048,5.76,'#5d5953');
 F.b(0,12.87,0,5.48,20.79,5.48,'#d2d3cd');
 F.b(0,25.94,0,5.651,6.092,5.651,ivory);
 for(let x of sides)for(let z of sides){
  F.b(x*1.88,12.71,z*1.88,1.875,20.516,1.875,ivory);
  F.b(x*2.245,26.058,z*2.245,1.381,6.042,1.381,brick);
 }
 for(let k=0;k<4;k++){
   let G=F.sub(0,0,k*PI/2);
   G.g(0,12.681,2.757,1.91,20.44,.057,'#1c293b');
   G.b(0,12.646,2.802,.044,20.31,.052,'#23272e');
   for(let i=1;i<17;i++){
    let y=2.447+i*1.201;
    G.b(0,y,2.804,1.908,.037,.046,'#1c2431');
    G.b(0,y,2.818,5.6,.014,.01,'#807b71');
   }
   for(let k of sides)G.b(2.214*k,12.693,2.814,.015,20.421,.016,'#9b9890');
   // Top-hinged opening lights. Canted exterior panes return alternating sky reflections.
   if(k%2===1)for(let j of [3,6,9,12,15]){
     const a=2.45+j*1.201;
     let q=[[-.885,a-1.12,3.148],[.885,a-1.12,3.148],[.885,a,2.84],[-.885,a,2.84]];
     face(q.map(v=>G.p(...v)),'#27384c');
     for(let i=0;i<4;i++)G.link(q[i],q[(i+1)%4],.033,'#252932',5);
     for(let s of sides)G.link([s*.74,a-.89,2.84],[s*.74,a-.78,3.051],.019,'#bcc2c4',4)
   }
   for(let i=0;i<3;i++)G.b(0,23.197+i*.394,2.846,3.12,.093,.113,brick);
   G.b(0,28.846,2.825,3.24,.269,.242,brick);
   G.b(0,29.12,2.824,1.024,.28,.262,'#ede5d5');
   G.b(0,29.209,2.972,.767,.27,.063,'#696d60');
   G.b(0,29.043,2.971,.9,.078,.15,ivory);
   const y=clockSite.y;
   G.b(0,y,2.822,3.108,3.286,.063,'#f5f3e9');
   for(let i=0;i<12;i++){
    let a=i*PI/6,s=sin(a),c=cos(a);
    const q=(r,w,d)=>G.p(s*r+c*w,y+c*r-s*w,d);
    let p=[q(1.02,-.065,2.905),q(1.02,.065,2.905),q(1.4,.083,2.905),q(1.4,-.083,2.905)];
    face(p,'#181d24');for(let j=0;j<4;j++)face([p[j],p[(j+1)%4],q(j<1?1.02:1.4,j===0||j===1?.075:-.075,2.856)],'#34393c')
   }
   // Each pair is stored in its native world position for GLB, then pivoted at the pin in the web viewer.
   for(let [part,r,width,angle,d] of [['时',.77,.067,-.93,2.935],['分',1.196,.045,.977,2.99]]){
     group('太和钟楼／'+part+'针'+k);
     let s=sin(angle),c=cos(angle),P=(u,v)=>G.p(u*c+v*s,y-u*s+v*c,d);
     face([P(-width,-.21),P(width,-.21),P(width*.77,r*.813),P(0,r),P(-width*.77,r*.813)],'#181d22');
   }
   group('太和钟楼／浅色塔身');
   G.link([0,y,2.89],[0,y,3.071],.103,'#21252a',12);
   G.link([0,y,3.061],[0,y,3.087],.04,'#ddb274',10);
 }
 F.b(0,29.056,0,4.73,.205,4.73,'#695143');
 F.b(0,29.233,0,4.4,.152,4.4,'#766761')
}
function aircon(G,u,v,y){
 G.b(u,y,v,1.114,.694,.42,'#cbc9ba');G.b(u+.385,y,v+.213,.217,.614,.065,'#a5a798');
 G.link([u-.118,y,v+.216],[u-.118,y,v+.239],.269,'#63696a',10);
 for(let j=-2;j<3;j++)G.b(u-.118,y+j*.089,v+.254,.493-.031*j*j,.024,.02,'#b6bbae');
 for(let j of sides)G.b(u+j*.382,y-.381,v,.065,.068,.591,'#666d67')
}
function shopping(data,block){
 const F=frame(-377.49,-616.24,.0114,block),W=49.54,D=20.42;
 group('钟楼广场／购物广场');
 let b=data.buildings.find(q=>q.id===1330813498);b.tags.name='山科大购物广场';b.tags['building:levels']='3';
 // Round the southwest corner and carry the glazing around it in faceted bays.
 const pts=[[W/2,D/2],[W/2,-D/2],[-W/2,-D/2],[-W/2,D/2-8]];
 for(let i=1;i<=8;i++)pts.push([-W/2+8-8*cos(i*PI/16),D/2-8+8*sin(i*PI/16)]);
 const ring=pts.map(t=>F.xz(...t));b.p=ring;
 for(let [u,v,w,d] of [[3.88,0,41.74,D],[-20.49,-3.92,8.26,12.32],[-18.71,4.62,5.57,8.11]])F.block(u,v,w,d);
 poly(ring,13.291,'#c2c1bb',[],'石板',7);
 for(let i=0;i<pts.length;i++){
  const [x,z]=pts[i],[u,v]=pts[(i+1)%pts.length],w=Math.hypot(u-x,v-z),G=F.sub((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
  G.plane(0,6.641,0,w,13.3,redBrick,'#f2e0dc',w/3.8,3.5);
  G.b(0,1.958,.032,w+.016,3.933,.191,'#38505a');
  for(let y of [2.08,6.19,10.59])glazing(G,0,y,.142,w,2.708,Math.max(1,Math.round(w/2.792)),graphite,'天光窗',.085);
  for(let y of [4.37,8.612,13.315])G.b(0,y,.217,w+.07,.163,.663,'#cecabe');
  if(w>10&&w<40)for(let j=-w/2+2.11;j<w/2;j+=5.273){
   G.disc(j,2.14,.561,.22,.252,4.28,ivory,12);
   if(j<11)aircon(G,j,.39,8.16);
  }
 }

 // Open pergola on the roof, with a dark central inset below the beams.
 F.paving(0,0,41.12,17,13.378,'#736f64');
 for(let i=-4;i<=4;i++)for(let s of sides)F.b(i*5,14.596,s*8.72,.337,2.666,.324,ivory);
 for(let j=-4;j<=4;j++)F.b(j*5,15.783,0,.47,.514,17.91,ivory);
 for(let i=-2;i<=2;i++)F.b(0,15.791,i*4.35,40.66,.464,.412,ivory);
 group('钟楼广场／购物广场南廊');
 const G=F.sub(-10,10.59);
 G.paving(6.25,2.87,46.883,9.263,.119,'#d7d6cf','石板',6.75);
 G.paving(6.47,4.16,46.972,4.854,.13,'#c6c3b9','石板',5.233);
 G.b(0,1.952,.181,7.295,3.14,.524,'#252933');
 doors(G,0,.446,4.062,2.777,4,.984,'#4a5157');
 // Bluish green shop name above the entrance, white columns flank the doors.
 for(let j=0;j<6;j++)G.b(0,.193+j*.148,1.987-j*.177,20.418,.159,3.442-.354*j,'#898a88');
 const top=.193+.148*5+.0795;
 const pos=G.xz(0,0);
 data.shopSteps={x:pos[0],z:pos[1],a:F.a,h:top,w:20.418,steps:6,front:3.708,tread:.354};
 for(let k of [-1,1])G.block(k*10.193,1.086,.118,2.367);
 for(let u of [-10.125,-3.838,3.838,11.274,18.79,26.299,33.813]){
   G.b(u,2.147,.598,.466,4.313,.565,ivory);
   G.b(u,.784,.602,.492,1.518,.586,'#aaa391');
   G.block(u,.598,.477,.56)
 }
 G.b(0,3.781,.784,7.642,1.132,.549,'#265b70');
 G.sign('山科大购物广场',0,3.791,1.077,7.289,1.072,'#f3f2ef','#265b70');
 G.b(7.569,2.055,.089,6.603,1.438,.361,'#38435f');
 G.sign('luckin coffee',7.051,2.067,.293,5.345,1.031,'#f6f7f8','#353f59');
 G.sign('瑞幸',10.125,2.342,.294,.887,.514,'#e7e9ee','#353f59');
 G.sign('咖啡',10.125,1.79,.294,.887,.523,'#e7e9ee','#353f59');
 G.b(-3.81,6.197,-.16,20.491,2.643,.16,'#84717b');
 // Curtains and glazing visible in the southwest bay, including the AC units.
 for(let h of [6.21,10.596]){
   for(let i=-5;i<11;i++){
     const u=-.698+2.205*i,w=2.178,shade=h<7?'#977c82':'#867c63';
     const k=(i+5)%7;
     if(i<0||k>=4){
        let H=h<7?2.164:(.382+k*.217);
        G.b(u,h+1.302-H*.5,-.133,w-.047,H,.029,shade);
        for(let j=-3;j<=3;j++)G.b(u+j*.299,h+1.302-H*.5,-.103,.038,H,.03,h<7?'#755e68':'#695849')
     }
     G.b(u-1.093,h,-.089,.054,2.576,.088,'#2a303d');
     G.b(u,h+.549,-.054,w+.077,.045,.082,'#2a303d')
   }
 }
 for(let [u,y] of [[-11.26,8.999],[-2.224,8.978],[-.455,9.046],[.576,9.098],[8.617,9.065],[3.901,4.807],[5.123,4.783],[9.56,4.761],[12.227,4.796],[14.075,4.749],[-4.69,1.456]])aircon(G,u,.255,y);
 for(let u of [-6.144,4.723,13.241])G.b(u,10.765,.102,.061,4.844,.066,'#b59346');
 for(let u of [-3.38,3.38]){
    const P=[[-.35,2.067],[0,2.403],[.35,2.067],[0,1.731]];
    face(P.map(([x,y])=>G.p(x+u,y,.259)),'#a9372a')
 }
 // Northwest C dining room and the shop meet above the service drive.
 group('钟楼广场／架空过街连廊');
 const L=frame(-414.62,-617.32,.019,block),w=26.68,d=11.45;
 // Single band of glazing over an open driveway. The three-storey section
 // continues into a short solid return at the west end.
 L.b(0,10.012,0,w,6.537,d,brick);L.b(0,6.665,0,w+.06,.292,d+.25,ivory);
 L.b(0,13.29,0,w+.06,.25,d+.26,ivory);
 L.paving(0,0,w-.26,d-.256,13.426,'#bfbcb9','石板',5.77);
 for(let j of sides){
  let G=L.sub(0,j*d/2,j===1?0:PI);
  G.plane(0,10.058,.013,w,6.452,redBrick,'#efe4d9',w/4.608,1.48);
  glazing(G,0,10.58,.048,w-.14,2.86,11,'#383b42','天光窗');
  for(let k=-5;k<=5;k++){
    const u=k*(w-.14)/11,drop=k%2?.77:1.578;
    G.b(u,12.014-drop*.5,.096,2.258,drop,.023,k%2?'#aa9973':'#84857f');
    G.b(u,11.125,.132,2.316,.063,.079,'#363941')
  }
  for(let u of [-11.037,-6.179,8.992,11.274])aircon(G,u,.413,8.701);
  for(let y of [6.936,12.027])G.b(0,y,.06,w,.136,.442,'#c7c1b9');
  for(let i of sides){
   G.disc(i*8.18,3.299,-1.23,.446,.461,6.598,ivory,16);G.block(i*8.18,-1.23,.89,.89)
  }
 }
}
export function clockSquare(data,block){
 const {x,z,angle}=clockSite,F=frame(x,z,angle,block);
 keepClear(data,[[-393,-571,104,64],[-439,-557,95,32],[-414,-613,39,31]]);
 shopping(data,block);
 clock(F,block);
 group('钟楼广场／铺地与球形红叶石楠');
 F.paving(-12,11.862,97,67.216,.096,'#d0c9bb','石板',7.2);
 F.paving(-36.55,-14.93,16.47,43.43,.112,'#c2b4a8','石板',6.12);
 F.paving(0,0,15.79,16.47,.135,'#9c9c7b','草甸',5);
 F.paving(0,0,7.71,7.7,.139,'#a59e8f','石板',7);
 for(let j=0;j<3;j++){
   let G=F.sub(0,0,(j-1)*PI/2);
   G.b(0,.267,8,16.31,.328,.21,'#c0bcb1');
   // The three planted strips take up the full width of the crowns.
   // Keep the open side toward the shopping plaza.
   G.block(0,7.441,16.953,2.569);
   for(let i=-4;i<=4;i++)G.instance('proto_redPom',i*1.813,.162,7.441,1+.053*cos(i),.733*i,.921)
 }
 for(let s of sides){
  for(let j=-5;j<=5;j++){const y=2.62*j+1;
   for(let k of [1,2])F.paving(s*(k===1?12.68:24.62),y,5.62,.068,.118,'#d4ac62');
  }
  for(let j of [9.92,21.84])F.paving(j*s,1,.084,26.23,.121,'#c49955');
  if(s>0)for(let i=0;i<8;i++)F.instance('proto_tree'+(1+i%3),s*33.28,.092,12+4.5*i,.832,.44*i,1.33);
 }
 for(let i=0;i<11;i++)F.paving(-12+i*2.529,24.5,.088,5.5,.119,'#d9b565');
 for(let i=0;i<15;i++)F.paving(-35.43,25+i*.689,5.37,.314,.117,'#ecece6');
 data.clock=clockSite;
}
