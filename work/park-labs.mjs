// West science park. End elevations follow the two directions of the
// forecourt panoramas. Numbers and wing labels follow the campus route map.
import {PI,group} from './mesh.mjs';
import {sides,clad,redBrick,doors,glazing,rectangle,inscription,footprint} from './site-kit.mjs';
import {white,concrete,entranceSteps,bed,shrubs} from './streetscape.mjs';
import {ribbon,vent} from './academic.mjs';
const seal='#243e61',stone='#e5e1d8',support='#a6a49e',brick='#9d5141',grey='#706b63',dark='#394955';
function core(F,u,z,w,d,H){
 F.block(u,z,w,d);
 clad(F,u,H*.5,z,w,H,d,redBrick);
 F.b(u,.326,z,w+.17,.635,d+.114,'#9d8a81');
 // Black bitumen is visible on both flat roofs of the foreground wings.
 for(let s of sides){
   F.b(u,H+.292,z+(d-.274)*.5*s,w,.584,.274,brick);
   F.b(u+(w-.274)*.5*s,H+.292,z,.274,.584,d,brick);
   F.b(u,H+.568,z+(d-.274)*.5*s,w+.127,.066,.391,concrete);
   F.b(u+(w-.274)*.5*s,H+.568,z,.391,.066,d+.127,concrete)
 }
 F.paving(u,z,w-.496,d-.496,H+.059,'#534e50','屋面 · 防水层',5.62);
 const n=Math.floor(w/9.416);
 for(let i=0;i<n;i++){
   let x=u+w*((i+.517)/n-.5);
   F.disc(x,H+.456,z-1.47,.142,.128,.795,'#828383',8);
   F.disc(x,H+.836,z-1.47,.223,.228,.062,stone,8)
 }
}
function windowBay(F,u,h,v,w=1.39,b=1.946,air=0){
 F.b(u,h,v,w+.172,b+.155,.123,'#70655d');
 F.plane(u,h,v+.067,w,b,'银边窗');
 F.b(u,h-b/2-.041,v+.081,w+.187,.099,.249,support);
 if(air)vent(F,u+(w/2+.56)*air,h-.916,v+.049)
}
function lift(F,n,H,w=2.62,d=2.14){
 F.block(0,d/2,w,d);
 F.b(0,H/2,d/2,w-.156,H,d-.156,'#556067');
 F.g(0,H/2,d/2,w,H,d,'#587584');
 for(let j=0;j<=n;j++){
   let y=.64+(H-1.035)*j/n;
   F.b(0,y,d*.5,w+.116,.184,d+.102,'#a9aeac');
   F.b(0,y+.138,d+.031,w,.042,.073,dark)
 }
 for(let k of sides){
   F.b(k*(w/2-.051),H*.5,d,H*.006,H,.159,'#bfc1bd');
   F.b(k*(w/2-.051),H*.5,.065,.115,H,.154,'#878d8f');
   F.b(k*w/2,H*.5,d*.5,.101,H,.097,'#b2b8b7');
   F.b(k*w*.257,H*.5,d+.025,.062,H,.083,'#6e7884')
 }
 F.b(0,H+.358,d/2,w+.032,.775,d+.058,stone);
 F.b(0,H+.804,d/2,w+.239,.143,d+.232,grey);
 F.b(0,H+.411,d+.043,w*.521,.342,.055,'#878b8c');
 for(let i=0;i<4;i++)F.b(0,H+.301+i*.075,d+.082,w*.544,.03,.063,stone);
}
function entry(F,label,width,H,light,centre){
 const e=F.sub(centre,0);
 // White U-shaped portal, first two storeys glazed. Some blue vertical
 // lettering is legible in silhouette only, so the short name is used.
 const W=width-10.51,top=8.671,bottom=1.141;
 e.b(0,.593,1.044,W+.37,1.097,2.168,concrete);
 entranceSteps(e,0,2.113,W-.282,7,.182,.137,.309);
 for(let k of sides){
    e.b(k*(W/2-.382),top*.5,.907,.792,top,1.884,stone);
    e.b(k*(W/2-.386),.68,1.053,.807,1.352,2.142,support);
    e.b(k*(W/2-.399),.851,3.188,.174,.643,2.359,support);
 }
 const n=W>10.41?8:6;
 e.b(0,top-.566,.944,W,1.156,1.936,stone);
 e.sign(label,0,top-.547,1.922,W*.771,.812,'#364465');
 doors(e,0,.239,W-1.584,3.099,n,bottom,'#b3b9b6');
 glazing(e,0,5.877,.252,W-1.596,3.304,n,'#949997','暗铜窗');
 e.b(0,4.234,.751,W-1.644,.198,1.524,'#687177');
 e.b(0,7.425,.673,W-1.644,.154,1.356,'#828482');
 for(let j=0;j<4;j++)e.b((j-1.5)*W*.199,7.982,1.146,.516,.061,.278,'#ffffde');
 for(let j=0;j<3;j++){
   const y=10.047+j*3.592;
   for(let i=0;i<5;i++)windowBay(e,(i-2)*2.029,y,.101,1.284,1.896,i===2&&j<2?1:0);
 }
 const wing=F.sub(width*.5-3.303,0);
 wing.b(0,H*.5,.282,6.606,H+.842,.593,light);
 for(let r=0;r<5;r++){
   let y=2.638+3.582*r;
   for(let s of sides)windowBay(wing,s*1.493,y,.629,1.383,1.935,r>0&&r<4&&s<0?1:0)
 }
 F.b(-width*.5+2.052,H*.5,.231,4.081,H,.463,light===stone?brick:light);
 inscription(F,label,-width*.5+2.02,H*.555,.485,.912,12.731,seal,true,'Microsoft YaHei');
 F.b(-width*.5+.129,H*.481,.329,.182,H*.941,.211,stone);
}
// The southern bars differ on the street side: the western block has a
// recessed red centre and the eastern one has a long upper white strip.
function longSide(F,width,H,east=false){
 const span=east?width-10.784:width-22.812;
 const n=east?11:8,step=span/n;
 F.b(0,H-1.666,.14,width,4.411,.304,stone);
 F.b(0,H-3.941,.34,width,.218,.734,white);
 F.b(0,2.113,.131,width,4.187,.296,stone);
 for(let j=0;j<n;j++){
   const x=(j-(n-1)*.5)*step;
   ribbon(F,x,H-1.706,.317,step-.506,2.041,3,'暗铜窗',support);
   for(let r=0;r<4;r++){
     const y=2.589+r*3.683;
     if(!east&&r<3)ribbon(F,x,y,.318,step-1.183,2.264,3,'暗铜窗',grey);
     else windowBay(F,x-.242,y,r===0?.308:.091,Math.min(2.36,step*.593),1.915,r&&(j+r)%3===0?1:0)
   }
   if(!east){
      F.b(x-step*.5,7.91,.669,.365,15.706,1.423,stone);
      F.b(x+step*.5,7.91,.669,.358,15.706,1.423,stone)
   }
 }
 for(let i=0;i<4;i++)F.b(0,4.168+i*3.683,.375,span+.38,.209,east?.829:1.269,stone);
 for(let s of sides){
   let w=(width-span)*.5,u=s*(span+w)*.5;
   if(!east||s<0)F.b(u,H*.5,.305,w,H,.651,stone);
   for(let j=0;j<5;j++){
     const y=2.529+j*3.654;
     if(east)windowBay(F,u,y,.679,1.814,1.957,j&&j<4?1:0);
     else for(let t of sides)ribbon(F,u+2.473*t,y,.685,3.328,1.979,2,'银边窗',support)
   }
 }
}
function inner(F,w,H,count,entryCount){
 const span=w/count;
 const doorsAt=Array.from({length:entryCount},(_,i)=>Math.floor((i+.5)*count/entryCount));
 F.b(0,8.633,.157,w-4,13.563,.324,stone);
 F.b(0,1.397,.142,w,2.698,.287,'#aaa69f');
 for(let i=0;i<count;i++){
   let u=(i-(count-1)*.5)*span,stairs=doorsAt.includes(i);
   if(stairs){
     F.b(u,H/2,.233,span-.31,H,.485,brick);
     doors(F,u,.57,Math.min(2.357,span-.491),2.96,2,.43);
     F.b(u,3.63,.846,span-.066,.187,1.679,white);
     entranceSteps(F,u,.509,span-.56,2,.16)
   }
   for(let j=stairs?1:0;j<5;j++){
     let y=2.679+j*3.586;
     windowBay(F,u,y,stairs?.559:.386,Math.min(2.33,span*.644),1.903,!stairs&&j&&i%3===0&&j<4?1:0)
   }
 }
}
function labBuildings(F,data){
 group('科技园／实验研发楼1号');
 // Local dimensions from the west plan, reduced in depth along the
 // inner court after checking the south aerial. Keep clear of the east lane.
 const h=19.79,W=69.266,L=11.47,z=53.161,depth=14.187,D=22.941,x=-49.37;
 const main=F.sub(x-W/2,z),end=F.sub(x,z-D/2,PI/2);
 core(main,0,-depth/2,W,depth,h);core(main,(W-L)/2,-(D+depth)/2,L,D-depth,h);
 const p1=footprint(data,'1号实验研发楼',[[0,0],[-W,0],[-W,-depth],[-L,-depth],[-L,-D],[0,-D]].map(([u,v])=>F.xz(x+u,z+v)),[],5,'park-route+two-elevations');
 p1.tags.height=String(h+.601);
 longSide(main,W,h);
 entry(end,'实验研发楼1号',D,h,stone,-1.251);
 inner(main.sub(-L/2,-depth,PI),W-L,h,16,3);
 inner(main.sub(-W/2,-depth/2,-PI/2),depth,h,4,0);
 inner(main.sub((W-L)/2,-D,PI),L,h,3,0);
 for(let i=0;i<8;i++){
   let a=main.sub((i-3.5)*5.686,-4.55);
   a.b(0,h+.612,0,.336,1.276,6.649,brick);
   a.b(0,h+1.248,0,.413,.095,6.737,white)
 }
 group('科技园／实验研发楼2号');
 const x2=-44.936,v2=4.312,W2=76.163,d2=15.932,D2=24.273,L2=10.416;
 const second=F.sub(x2-(W2+L2)/2,v2-8.341);
 core(second,0,-d2/2,W2-L2,d2,19.18);
 core(F,x2-L2/2,v2-D2/2,L2,D2,19.18);
 footprint(data,'2号实验研发楼',[[0,0],[-L2,0],[-L2,-8.341],[-W2,-8.341],[-W2,-D2],[0,-D2]].map(([u,v])=>F.xz(x2+u,v2+v)),[],5,'park-route+two-elevations');
 inner(second,W2-L2,19.18,19,4);
 inner(second.sub(L2/2,-d2,PI),W2,19.18,21,0);
 inner(second.sub(-(W2-L2)/2,-d2/2,-PI/2),d2,19.18,4,0);
 const end2=F.sub(x2,v2-D2/2,PI/2);
 end2.b(0,8.38,.203,D2-5.03,13.746,.449,stone);
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){
    windowBay(end2,(i-2.5)*3.494,2.383+3.633*j,.48,1.811,1.87,j&&i===4?-1:0)
 }
 const corner=F.sub(x2-L2/2,v2);
 corner.b(0,9.988,.211,L2,19.86,.491,stone);
 for(let i=0;i<5;i++)ribbon(corner,.318,2.486+i*3.626,.511,5.894,1.909,4,'银边窗',support);
 for(let i=0;i<13;i++)corner.b(-L2*.5+.612,.931+i*1.452,.511,.248,.788,.328,brick);
 group('科技园／产业研发楼1号');
 const e=F.sub(76.84,54.711),d=14.253,w=58.171,H=18.873,extra=8.318;
 const item=data.buildings.find(b=>b.id===1483917193);
 item.tags.name='1号产业研发楼';item.tags['building:levels']='5';item.tags.height=String(H+.601);
 core(e,0,-d/2,w,d,H);core(e,-w/2+7.442,-d-extra/2,14.884,extra,H);
 longSide(e,w,H,true);
 entry(e.sub(-w*.5,-(d+extra)*.5,-PI/2),'产业研发楼1号',d+extra,H,'#dcdedb',-1.331);
 inner(e.sub(w/2,-d/2,PI/2),d,H,4,0);
 inner(e.sub(7.442,-d,PI),w-14.884,H,12,0);
 const returnWall=e.sub(-w/2+7.442,-d-extra,PI);
 returnWall.b(-3.717,7.228,.179,7.419,14.449,.401,stone);
 for(let r=0;r<5;r++)for(let i of [-4.74,-1.042,4.905])windowBay(returnWall,i,2.667+r*3.553,.468,1.601,1.95,r&&i>0?-1:0);
 lift(returnWall.sub(1.679,.078),5,H+.312);
 bed(e,-w/2-1.707,-d-extra-.478,3.202,3.222,'proto_treePlane1',.584,.16);
 shrubs(e,[[-w/2-2.753,-d-extra],[-w/2-2.753,-d-extra+3.813]],.678,'proto_bush3',.161);
 for(let i=0;i<13;i++){
    const x=(i-6)*4.416;
    e.paving(x,2.401,4.247,1.551,.235,'#819f64','草甸',3.47);
    if(i%2===0)e.instance('proto_treePlane'+(i%3?0:1),x,.24,2.411,.571,i)
 }
}
// Courtyard-facing wall of the C wing. The red roof letters, vertical blue
// inscription and glazed lift are visible in the university's 2021 article.
export function parkLabs(F,data){
 labBuildings(F,data);
 const U=F.sub(166.77,17.347,-PI/2),W=39.51,D=14.589,H=13.614;
 group('科技园／U创空间与外置电梯');
 const record=data.buildings.find(b=>b.id===1463010687);
 record.tags.name='2号产业研发楼 · U创空间';
 core(U,0,-D/2,W,D,H-.586);
 U.b(0,6.766,.103,W,13.556,.223,stone);
 U.b(0,2.48,.127,W,4.996,.247,'#acadac');
 U.b(0,13.438,.22,W+.082,.234,.417,'#a19e97');
 for(let i of [-16.067,-12.262,6.713,9.118,12.933,16.532]){
   for(let j=0;j<3;j++){
     if(!j&&i>0&&i<12)continue;
     windowBay(U,i,2.473+4.357*j,.366,j?1.886:2.455,2.398)
   }
 }
 const face=U.sub(1.387,.198),left=-8.295;
 face.b(0,7.246,.152,15.976,14.397,.326,stone);
 face.b(-3.872,2.674,.236,8.239,5.369,.472,'#aeacaa');
 face.b(3.857,2.674,.236,7.296,5.369,.472,'#aeacaa');
 for(let j=0;j<=2;j++)face.b(0,5.374+j*4.432,.336,15.928,.024,.027,'#aaa394');
 for(let j of [0,1])for(let i of [3.862,6.406])windowBay(face,i,8.41+j*3.737,.393,1.621,2.33);
 lift(U.sub(left,.219),4,13.242,2.463,1.528);
 U.b(left, .294,1.337,2.559,.558,2.354,concrete);
 entranceSteps(U,left-2.589,.734,2.61,4,.188,.129,.293);
 inscription(face,'省大学生创业孵化示范基地',-4.171,8.248,.523,.981,11.592,'#194d8a',true,'Microsoft YaHei');
 const R='U创空间';
 for(let i=0;i<R.length;i++){
   let u=(i-1.5)*3.258;
   for(let s of sides){
     face.b(u+.504*s,15.195,.144,.076,1.849,.074,dark);
     face.link([u+.504*s,15.82,.118],[u+.504*s,13.13,-1.692],.039,dark,6)
   }
   face.sign(R[i],u,15.566,.212,2.443,2.134,'#c52c3d')
 }
 const P=face.sub(4.428,.507);
 doors(P,0,.101,5.549,4.668,6,.23);
 glazing(P,0,5.28,.194,5.518,.851,5);
 for(let k of sides){
   clad(P,k*3.095,3.066,1.918,.616,6.141,.697,redBrick);
   P.block(k*3.095,1.918,.631,.705)
 }
 P.b(0,6.219,1.126,6.951,1.327,2.741,'#95928d');
 for(let j=0;j<9;j++)P.b(0,5.684+j*.14,2.517,7.046,.086,.089,stone);
 P.b(0,6.926,1.126,7.138,.107,2.839,white);
 for(let i=0;i<=11;i++)P.b(i*.638-3.505,7.534,2.414,.041,1.137,.051,'#9b9a99');
 P.b(0,8.092,2.414,7.134,.044,.057,support);
 // East side facing the road. Lower roof separates the two red wings.
 const back=U.sub(0,-D,PI);
 back.b(0,6.234,.128,W,12.418,.301,stone);
 for(let j=0;j<3;j++)for(let i=-5;i<=5;i++)windowBay(back,3.379*i,2.461+4.088*j,.297,1.853,2.342);
 U.paving(0,7.71,31.633,15.578,.225,'#bfbdb4','石板',4.6);
 for(let j of sides)bed(U,12.144*j,3.884,4.973,2.126,'proto_treePlane0',.64,.253);
}
