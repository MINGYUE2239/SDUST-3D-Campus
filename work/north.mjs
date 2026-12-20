// North entrance, north-south pedestrian sequence and the Student Activity Center.
// Survey references: yyl.sdust.edu.cn (北门、尤洛卡、大学生活动中心、繁星广场),
// waiyu.sdust.edu.cn/info/1038/10274.htm (southern elevation).
import {PI,sin,cos,hypot,group,face,texture,instantiate,rock} from './mesh.mjs';
import {seeded,frame,sides,keepClear,footprint,rectangle,granite,sand,marble,redBrick,clad,glazing,doors,inscription} from './site-kit.mjs';
import {arc,arcSegments,solid,parapet,canopy,bed,entranceSteps,plaqueRock,shrubs,white,concrete,ash,steel,zebra} from './streetscape.mjs';
const R=seeded(1250192),brick='#944632',dark='#28373d',pink='#c3a197';
export const northIds=[988812958,1005578993,1005578994,1005578995,1005578998,1005578991,1005578992];
export function northCampus(data,block){
 portal(data,block);
 uroica(data,block);
 residences(data,block);
 clubhouse(data,block)
}
function portal(data,block){
 group('北门／渭河路入口');
 const A=frame(.23,-895.53,PI,block);
 keepClear(data,[[.3,-899,78,60],[.3,-864,66,32]]);
 A.paving(-8.8,35.26,18.53,14.8,.098,'#606267','沥青',6);
 A.paving(0,3.2,75,40,.079,'#d5cdc0','石板',6);
 A.paving(0,.2,15.5,32,.103,'#fdfaf5','广场拼花',9);
 A.paving(0,26.38,215,15.36,.095,'#606267','沥青',6);
 for(let s of sides){
  const F=A.sub(s*25.4,0);
  A.paving(12*s,.1,7.63,34,.104,'#56595d','沥青',6);
  for(let i of sides)A.paving(12*s+3.44*i,.1,.133,34,.113,'#f7f4dd');
  A.paving(s*63,26.34,90,.134,.104,'#f3b445');A.paving(s*63,26.65,90,.134,.104,'#f3b445');
  zebra(A,12*s,14.43,8,3.56,.124);zebra(A,34*s,25.8,6,11.7,.117);
  A.paving(12*s,11.85,7.38,.36,.117,white);
  for(let i=-6;i<=6;i++)A.b(s*12+i*.57,.135,-3.31,.55,.087,.34,i%2?'#2b2e2d':'#daa83d');
  const turn=-s;
  F.block(-.85*turn,0,12.64,6.96);
  F.block(6.19*turn,0,4.61,5.16);
  footprint(data,'北门门卫室',rectangle(F,.44*turn,0,15.08,6.76));
  clad(F,-1.01*turn,2.024,0,12.84,3.99,6.69,granite,'#f1eee8');
  clad(F,6.57*turn,1.813,0,3.56,3.52,5.23,granite);
  for(const j of sides){
   const M=F.sub(0,j*3.36,j>0?0:PI),q=turn*j;
   M.b(-q*1.16,1.97,.092,10.16,2.28,.24,'#b29283');
   M.b(-q*1.16,1.98,.247,9.74,1.97,.18,'#dec7b6');
   // Stepped cut-stone panel visible under the north gate eaves.
   const C=M.sub(-q*1.16,.353);
   C.b(0,1.98,.011,9.21,1.765,.063,'#a98c78');
   for(let [i,u] of [[0,0],[1,-.17],[2,.576],[3,-.623]]){
     let half=4.541-.836*i,cx=q*u,dy=.864-.165*i;
     for(let s of sides){
       C.b(cx,1.98+s*dy,.076+.065*i,2*half,.121,.162,white);
       C.b(cx+s*(half-.061),1.98,.076+.065*i,.122,dy*1.98,.157,'#ebded2')
     }
   }
   C.b(0,1.981,.375,1.881,.422,.21,concrete);
   M.b(-q,3.64,.291,12.82,.064,.393,'#fbf1d8');
   for(let h of [-4.267,0,4.267]){
      M.b(h-q, .148,1.981,.391,.154,.316,steel);
      M.b(h-q, .23,1.947,.324,.026,.217,'#ffeed2');
   }
   for(let i=-3;i<=3;i++){
    let x=i*1.26-q*1.16;
    M.b(x,1.99,.342,.027,1.93,.031,'#b79d8c');
    M.b(x,3.313,.171,.014,.294,.048,'#926e59')
   }
   M.b(-q,3.73,.136,13.02,.181,.58,'#ecd6c3');
   M.b(-q,.31,.11,12.96,.421,.36,'#8d7368');
   glazing(M,6.72*q,2.05,-.696,2.49,1.64,2,dark,'天光窗',.075)
  }
  const side=F.sub(8.39*turn,0,turn*PI/2);
  glazing(side,-1.12,2.053,.04,2.48,1.652,2,dark,'天光窗',.12);
  doors(side,1.39,.073,1.63,2.7,2);
  for(const [u,y,w,d] of [[-1.04*turn,4.1,13.84,7.71],[6.71*turn,3.69,4.13,6.03]]){
    F.b(u,y-.16,0,w,.18,d,'#dcc6b0');F.b(u,y,0,w-.42,.183,d-.38,'#373836');F.b(u,y+.133,0,w-.26,.082,d-.06,'#73615c');
    parapet(F,u,0,w-.84,d-.83,y+.19,'#716461','#544b47',.175)
  }
  for(let i=0;i<9;i++){
    let m=A.sub(s*(34.7+i*3.83),-.48);
    m.b(0,.36,0,3.93,.65,.46,pink);m.b(-s*1.9,1.31,0,.53,2.51,.57,pink);
    m.b(-s*1.9,2.62,0,.68,.151,.68,'#d6c3ad');
    for(let k of [-.57,.57])m.b(0,1.476+k,0,3.85,.069,.122,steel);
    for(let k=-7;k<=7;k++)m.b(k*.218,1.49,0,.033,1.653,.059,steel)
  }
  A.block(50*s,-.48,34.39,.48);
  for(let i=0;i<4;i++)A.instance('proto_treePlane'+i%2,s*(37+7.75*i),0,-3.9,.89,R()*3);
  for(let i=0;i<6;i++){
    let k=s*(8.14+i*1.487);
    A.disc(k,.493,-11.93,.106,.124,.913,steel,8);
    A.disc(k,.795,-11.93,.116,.116,.089,'#e0b150',8)
  }
 }
 const I=A.sub(0,-9.74);
 bed(I,0,0,14.57,7.36,null,1,.109);
 I.block(0,0,14.36,7.16);
 for(let s of sides){
  shrubs(I,[[-6.8,3.24*s],[6.8,3.24*s]],.772);
  for(let i=-1;i<=1;i++)I.instance(i?'proto_greenPom':'proto_redPom',s*6.22,.17,i*2.13,.773)
 }
 clad(I,0,.923,.9,10.95,1.632,.87,granite,'#f0e4de');
 inscription(I,'山东科技大学',0,.94,1.36,9.51,1.126,'#aa3027');
 for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)I.instance('proto_winePom',i*1.934,.128,-2.51+j*1.02,.84,R()*3,.69);
}
function uroica(data,block){
 group('尤洛卡广场／十字步道与四分绿地');
 const F=frame(0,-840.5,0,block);
 keepClear(data,[[0,-841,72,67],[0,-785,73,75]]);
 F.paving(0,0,73.8,58,.096,'#eee9e2','广场拼花',9.6);
 F.paving(0,52,55,59,.093,'#fdfbf6','广场拼花',9.6);
 for(let r of [4.8,6.1,21.1,25.35,28.8])F.line(arc(0,0,r,0,2*PI,92),r<9?.156:.38,.114,r<9?'#ac7e74':'#938779');
 F.poly(arc(0,0,5.99,0,2*PI,51),.108,'#e3d8cb','石板',5.1);
 for(let k=0;k<4;k++){
  const C=F.sub(0,0,PI/2*k);
  let p=arc(0,0,20.64,.247,PI/2-.247,16).concat([[8.81,5.045],[6.39,6.35],[5.047,8.79]]);
  solid(C,p,.103,.261,'#748e49','#b1afa2','草甸',4.6);
  let ring=arc(0,0,19.86,.304,PI/2-.304,17).concat([[9.02,5.91],[6.96,6.97],[5.91,9],[5.93,18.91]]);
  shrubs(C,ring,.89,'proto_bush2',.242,.827);
  for(let i of [.472,1.07])C.instance('proto_redPom',sin(i)*16,.25,cos(i)*16,1.493,R()*3,1.55);
  for(let r of [12,15,18])C.instance('proto_greenPom',sin(.756)*r,.247,cos(.756)*r,.887,R()*6,.769);
  for(let i=0;i<6;i++){
   let a=.15+i*.254;
   C.disc(sin(a)*24.88,.379,cos(a)*24.88,.244,.33,.571,concrete,12);
   C.disc(sin(a)*24.88,.694,cos(a)*24.88,.211,.244,.088,'#e9e7df',12)
  }
  C.instance('proto_lamp',16.54,.11,14.58,.94);
  C.instance('proto_bench',18.66,.115,11.665,1,PI+.974)
 }
 plaqueRock(F,-11.05,-14.55,'尤洛卡广场',3.55,2.015,1.414,'#837e73','#b83319',2.576,.25);
 for(const j of sides){
   for(let i=0;i<9;i++){
     let z=29.45+i*5.999;
     bed(F,j*6.463,z,4.56,5.26,'proto_treePlane'+(i%2),.915+R()*.189);
     if(i%2===0)F.instance('proto_bench',3.69*j,.096,z,1,-j*PI/2);
     if(i%3===1)F.instance('proto_lamp',9.37*j,.093,z,.998,j*PI/2)
   }
   for(let i=0;i<12;i++){
    let z=-20+i*8.455;
    bed(F,j*(i<6?32.49:24.5),z,3.4,5.2,'proto_tree'+(i%2?3:1),.94+R()*.188);
   }
   F.line([[j*10.38,27],[j*10.38,81]],.28,.108,ash);
   F.line([[j*15.83,27],[j*15.83,81]],.206,.108,'#b99182');
 }
}
function residences(data,block){
 // A18–21: two residential bars separated by a top-lit circulation spine.
 for(let [no,x,z,w,d] of [[18,-60.46,-769.73,35.73,36.08],[19,59.49,-772.61,36.71,39.98],[20,-60.16,-814.18,36.38,36.81],[21,57.92,-815.46,36.18,33.815]]){
   group('学生生活区／GA'+no+'号楼');
   const F=frame(x,z,.005,block),s=x>0?-1:1,h=19.74,t=(d-9.18)*.5;
   const b=data.buildings.find(o=>o.tags.name==='GA'+no);
   Object.assign(b,{p:rectangle(F,0,0,w,d),c:[x,z]});b.tags['building:levels']='6';
   F.block(0,0,w,d);
   for(let j of sides){
    const C=F.sub(0,j*(d-t)*.5,j===1?0:PI);
    clad(C,0,h*.5,0,w,h,t,redBrick,'#f6efec');
    parapet(C,0,0,w,t,h);
    const M=C.sub(0,t*.5);
    M.plane(0,h/2,.027,w-.64,h-.04,j===1?'公寓 · 阳台门窗':'教学楼 · 陶砖','#ffffff',10/4,6/3);
    for(let l=0;l<=6;l++){
      let y=l*3.25+.17;
      M.b(0,y,.541,w+.097,l?.226:.345,1.23,white);
      if(l<6)M.plane(0,y+.709,1.11,w-.226,1.111,'阳台 · 护栏','#ffffff',5);
    }
    for(let i=0;i<=10;i++)M.b((w-.33)*(i/10-.5),9.96,.857,.343,19.88,.673,i===0||i===10?brick:concrete);
    for(let side of sides){
     const E=C.sub(side*w*.5,0,side*PI/2);
     E.plane(0,h*.5,.025,t*.67,h-.1,'公寓 · 侧墙','#ffffff',2/4,6/3);
     E.b(0,.36,.07,t,.667,.18,'#ada9a3');
     for(let i of sides)E.b(i*(t-.5)*.5,9.92,.164,.471,19.93,.377,white)
    }
   }
   const C=F.sub(s*(w/2-1.227),0,s*PI/2);
   b.door=[...F.xz(s*(w/2+.2),0),C.a];
   const len=Math.abs(C.x)-13.26;
   C.paving(0,(len+.17)/2,3.67,len-.17,.146,'#efeadc','人行道 · 透水砖',4);
   C.paving(0,2.867,8.115,5.37,.155,'#efeae3','石板',5);
   (data.walks??=[]).push({p:[C.xz(0,2.181),C.xz(0,len)],w:3.67,kind:'A 区门前支路'});
   clad(F,0,9.785,0,w-2.49,19.57,9.22,marble);
   for(let i=0;i<=5;i++){
     let y=i*3.25;
     if(i)glazing(C,0,y+1.68,.049,8.56,2.725,4,dark,'天光窗',.09);
     C.b(0,y+.235,.173,9.22,.36,.542,white)
   }
   doors(C,0,.127,5.64,2.74,6,.295);
   C.b(0,3.371,1.595,8.526,.32,3.51,white);
   C.b(0,4.075,1.461,3.11,1.067,.22,'#315557');
   C.sign('GA'+no,0,4.08,1.585,2.879,1.002,'#fffdec');
   entranceSteps(C,0,.28,7.145,2);
   for(let i of sides)C.b(4.383*i,10.08,.235,.369,19.91,.564,white);
   canopy(F,0,0,9.65,w+.26,.62,h,PI/2,1.622,7);
   for(let i of sides)clad(F,-w/4,h+1.092,(d*.5-3.92)*i,5.41,2.18,4.88,redBrick);
 }
 for(let [name,x,z,w,d,n] of [['综合商场',-60.41,-856.63,32.83,29.25,3],['后勤管理处',61.47,-856.25,24.12,30.68,3]]){
   group('北门／'+name);
   const F=frame(x,z,.013,block),h=4.05*n;
   F.block(0,0,w,d);clad(F,0,h/2,0,w,h,d,redBrick);parapet(F,0,0,w,d,h);
   for(let s of sides){
     for(let C of [F.sub(0,d/2*s,s>0?0:PI),F.sub(w/2*s,0,s*PI/2)]){
       const W=Math.abs(sin(C.a))>.5?d:w;
       for(let i=0;i<n;i++){
        glazing(C,0,2.115+4.025*i,.07,W-2.65,2.46,Math.round((W-2.65)/3.52),'#787673','砖楼窗',.095);
        C.b(0,3.65+4.025*i,.226,W,.196,.553,concrete)
       }
       for(let j of sides)C.b(j*(W/2-1.19),h/2,.46,.68,h+.21,.98,white)
     }
   }
   let C=F.sub(0,d*.5);
   doors(C,0,.346,6.349,3.125,6);
   C.b(0,3.73,1.52,9.91,.31,3.01,concrete);
   C.b(0,4.223,2.969,9.84,.72,.217,'#314953');
   C.sign(name,0,4.241,3.096,6.52,.716,'#f2ebd7')
 }
}
function clubhouse(data,block){
 const H=frame(-.62,-702.51,0,block);
 keepClear(data,[[0,-687,101,82],[0,-745,90,47]]);
 group('大学生活动中心／繁星广场与南立面');
 H.paving(0,18.716,79,43.36,.101,'#f9f1eb','石板',6);
 for(let i=-4;i<=4;i++)H.paving(7.21*i,18.64,.207,43.15,.112,'#b78572');
 for(let i=0;i<6;i++)H.paving(0,7.203*i+1.89,78.98,.185,.115,'#c3967d');
 H.paving(0,-9.31,101,28,.081,'#dbcabb','石板',7.9);
 const h=13.29;
 clad(H,0,h/2,-10,17.82,h,19.89,redBrick);
 H.block(0,-10,17.82,19.89);
 parapet(H,0,-10,17.82,19.89,h,'#b1a69e','#954b36',.526);
 for(let i of [-5.44,-1.047,1.047,5.44]){
  for(let j of [0,1,2]){
    let y=2.45+j*4;
    H.plane(i,y,.018,1.67,2.24,'天光窗');
    H.b(i,y-1.151,.074,1.816,.083,.225,concrete)
  }
 }
 for(let s of sides){
   clad(H,8.058*s,4.84,.52,.84,9.65,1.24,redBrick);
   H.b(9.23*s,7.06,-.84,1.67,14.12,2.58,brick)
 }
 clad(H,0,9.471,.624,16.56,1.664,1.29,redBrick);
 H.b(0,9.543,1.37,10.878,1.348,.254,'#44423e');H.b(0,9.546,1.508,10.71,1.216,.064,'#292828');
 H.b(0,.479,5.315,23.41,.864,9.531,'#aa9a89');
 H.paving(0,5.317,23.43,9.52,.928,'#f2e7de','石板',5.5);
 entranceSteps(H,0,10.08,14.84,6,.117,.135,.396);
 (data.platforms??=[]).push([-.62,-697.193,23.43,9.52,.928,2.412]);
 const outline=[];
 for(let s of sides){
   const A=H.sub(9.4*s,-.52,.285*s),W=34.08,d=14.47,u=W*.5*s;
   clad(A,u,h*.5,-d*.5,W,h,d,redBrick,'#fbf4e9',3.8);
   parapet(A,u,-d*.5,W,d,h,concrete,'#944632');
   A.block(u,-d*.5,W,d);
   outline.push(A.xz(W*s,0),A.xz(W*s,-d));
   for(let i=0;i<3;i++){
     let x=s*(i*11.11+5.748),C=A.sub(x,0);
     C.b(0,13.791,.785,10.51,.459,2.59,white);
     C.b(s*4.943,9.537,.689,.444,9.321,2.62,white);
     C.b(-s*4.943,9.584,.711,.436,9.369,2.87,white);
     C.b(0,9.584,.946,10.086,.441,1.961,brick);
     glazing(C,0,11.48,.069,9.31,2.48,4,'#55585b','天光窗',.115);
     C.disc(0,11.575,1.622,.077,.081,3.94,'#dcdbd8',9);
     // Projecting tripartite brick bays with a continuous white frame below.
     C.b(0,4.735,.358,9.614,8.66,.728,'#944332');
     C.plane(0,4.637,.748,9.613,8.486,redBrick,'#fff',2.489,2.18);
     for(let k=0;k<8;k++){
       let xx=(k-3.5)*1.151;
       C.plane(xx,6.932,.769,.996,2.778,'银边窗');
       if(i||k>5)C.plane(xx,2.171,.77,.983,2.762,'银边窗')
     }
     for(let k=-4;k<=4;k++)C.b(k*1.151,4.475,1.011,.157,8.221,.583,white);
     for(let j of [3.635,5.474,8.386])C.b(0,j,1.01,9.346,.155,.64,white);
     if(!i){
       C.b(0,2.127,1.336,9.178,3.885,.325,brick);
       doors(C,0,1.539,7.23,3.307,6,.358);
       C.b(0,3.991,2.343,10.382,.286,2.295,white);
       entranceSteps(C,0,1.699,8.04,2)
     }
     const D=A.sub(x,-d,PI);
     for(let l=0;l<3;l++)glazing(D,0,l*4.25+2.36,.047,8.8,2.43,4,steel,'砖楼窗',.081)
   }
   const E=A.sub(s*W,-d*.5,s*PI/2);
   for(let l=0;l<3;l++)for(let j of sides)E.plane(j*3.67,2.43+l*4.21,.046,3.62,2.56,'天光窗');
   for(let i=0;i<2;i++){
     let x=i?32.87:22.62;
     bed(H,s*x,32.461,8.95,8.59,'proto_treePlane'+i,1.087);
     shrubs(H,[[s*(x-4.4),28.67],[s*(x+4.4),28.67]],.842);
     H.instance('proto_bench',s*x,.112,27.672,1,PI);
     bed(H,s*42.55,6+i*13,6.783,10.68,'proto_tree'+(i+3),1.152);
   }
   for(let i=0;i<5;i++){
    bed(H,46.04*s,-15+i*12.516,3.176,3.17,'proto_treePlane'+(i%2),.965);
    if(i%2)H.instance('proto_lamp',44.57*s,.095,-12+i*12.516,1.02);
   }
 }
 const hall=frame(0,-742.844,0,block),r=17.38,stations=56;
 group('大学生活动中心／北侧圆形礼堂');
 hall.paving(0,0,69,42,.082,'#ebdfce','石板',8);
 hall.disc(0,6.255,0,r,r,12.51,'#9c5340',stations);
 hall.disc(0,.53,0,r+.27,r+.27,.886,ash,stations);
 for(const y of [4.22,8.992,12.45])hall.disc(0,y,0,r+.22,r+.22,.32,concrete,stations);
 arcSegments(hall,0,0,r+.024,0,Math.PI*2,stations,(C,w,i)=>{
  for(let j=0;j<3;j++)C.plane(0,2.37+j*4.02,.018,w+.03,3.845,redBrick,'#f7eee7',.539,1);
  if(i%7<5)C.plane(0,10.445,.067,w*.756,1.473,'天光窗');
  if(i%7===5)C.b(0,6.322,.154,.43,12.34,.42,'#b8715b');
  if(i%7===0){
    doors(C,0,.111,w*.939,2.836,2,.229);
    C.b(0,3.383,.895,w*1.6,.184,1.88,concrete)
  }
 });
 for(let i=0;i<stations;i++){
  let a=i*2*PI/stations,b=(i+1)*2*PI/stations;
  const P=(t,s,y)=>hall.p(s*sin(t),y,s*cos(t));
  const rings=[[r+.64,12.666],[16.4,13.013],[12.216,13.505],[6.01,14.038],[1.62,14.237]];
  for(let j=1;j<rings.length;j++){
    let m=rings[j-1],n=rings[j];
    face([P(a,...m),P(b,...m),P(b,...n),P(a,...n)],i%2?'#81afbf':'#81b6c8');
    hall.link([sin(a)*m[0],m[1]+.042,cos(a)*m[0]],[sin(a)*n[0],n[1]+.042,cos(a)*n[0]],i%4===0?.101:.052,i%4===0?'#d7e1df':'#4e8298',4)
  }
 }
 hall.disc(0,14.407,0,1.566,1.681,.496,'#dde2df',28);
 for(let i=0;i<8;i++){
  const a=i*PI*.25;
  hall.disc(10.374*sin(a),13.921,10.374*cos(a),.521,.512,.915,'#6c858a',8);
  hall.disc(10.374*sin(a),14.416,10.374*cos(a),.46,.725,.231,white,8);
 }
 for(let s of sides){
  // An elevated link and its actual supports leave the passage at ground level open.
  const V=frame(22.019*s,-733.742,-.831*s,block);
  for(let k of [4.313,8.612])V.b(0,k,0,22.05,.42,5.016,white);
  for(let j of sides){
    V.b(0,5.032,2.368*j,21.74,1.121,.213,concrete);
    V.plane(0,6.919,2.437*j,21.721,2.691,'银边窗','#fff',9);
    for(let i=-2;i<=2;i++){
      V.b(i*4.61,4.341,j*2.381,.386,8.653,.416,white);
      V.block(i*4.61,j*2.381,.37,.39);
    }
  }
 }
 const old=data.buildings.find(o=>o.id===988812958);
 const a=arc(0,-742.844,r,PI/2,PI*1.5,24);
 old.p=[H.xz(0,0),H.xz(9.46,0),outline[2],outline[3],[14,-729.87],[17.38,-742.844],...a.slice(1),[-14,-729.87],outline[1],outline[0],H.xz(-9.46,0)];old.c=[-.4,-727.5];
 old.tags['name:zh']='大学生活动中心';old.tags['building:levels']='3';
 // Collision follows the cylindrical hall and the two wings, not the large map polygon.
 for(let i=0;i<6;i++)hall.block(0,0,r*1.98,r*.532,i*PI/6)
}
