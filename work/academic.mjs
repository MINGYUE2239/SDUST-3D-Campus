// Geometry read from the university panorama ("S1综合实验室", "测绘学院",
// "J14北"). Reference facade counts are kept local to the visible elevations.
import {PI,sin,cos,group,texture,face,rock,tone,poly} from './mesh.mjs';
import {miningBuilding} from './mining.mjs';
import {westFront} from './geoscience.mjs';
import {sides,frame,seeded,keepClear,marble,redBrick,granite,doors,glazing,clad,rectangle,inscription} from './site-kit.mjs';
import {concrete,white,ash,steel,bed,shrubs,arc,arcSegments,parapet,solid,entranceSteps,zebra} from './streetscape.mjs';
const roofTex='屋面 · 防水层',brick='#904535',ochre='#a05b47',iron='#4f565b',silver='#bbbfbd',pale='#d4d0c8',coffee='#48382c',R=seeded(17638);
export const teachingIds=[510567637,510567638,510567639,510567646,510567648,20146548];
export function vent(F,x,y,z){
 F.b(x,y,z+.242,.994,.627,.451,'#b8b7b1');
 F.plane(x,y,z+.476,.993,.619,'空调 · 风机');
 for(let j of sides)F.b(x+j*.34,y-.347,z+.247,.059,.076,.561,'#626569')
}
export function bar(F,w,d,H,tex=redBrick,tint='#ffffff'){
 F.block(0,-d/2,w,d);
 clad(F,0,H/2,-d/2,w,H,d,tex,tint,3.85);
 F.b(0,.422,-d/2,w+.156,.833,d+.146,'#a0988c');
 parapet(F,0,-d/2,w,d,H,concrete,tex===redBrick?'#914c3b':pale,.674)
}
export function ribbon(F,x,y,z,w,h,n,tex='砖楼窗',col='#d6d9d8',depth=.21){
 F.plane(x,y,z,w,h,tex,'#f4f5f4',n);
 for(let j of sides)F.b(x,y+h/2*j,z+.083,w+.149,.113,depth,col);
 for(let i=0;i<=n;i++)F.b(x-w*.5+i*w/n,y,z+.068,.104,h+.164,depth,col);
}
export function course(F,x,y,z,w,bays,n=5,tex='教学楼 · 陶砖'){
 const H=n*3.917;
 // Each facade atlas comprises 4 window axes and 3 storeys.
 F.plane(x,y+H/2,z,w,H,tex,'#f5f1ed',bays/4,n/3);
 for(let i=0;i<=n;i++)F.b(x,y+i*3.917,z+.095,w,.162,.294,i===n?concrete:'#bead9e');
 for(let i=0;i<=bays;i+=2)F.b(x+w*(i/bays-.5),y+H/2,z+.066,.276,H,.166,brick)
}
export function bayNumber(F,t,u,h,v){
 const w=t.length*.44+.338;
 F.b(u,h,v,w,.89,.091,'#3c5467');
 F.sign(t,u,h,v+.049,w-.128,.851,'#fff')
}
export function portico(F,w=16,y=4.68,d=4.384){
 F.b(0,y,.55*d,w,.095,d,'#92a7a4');
 for(let i=-4;i<=4;i++)F.b(i*w/8,y+.113,.55*d,.078,.161,d+.157,'#c1c7bd');
 for(let i of sides){
   F.b(0,y+.099,(i*.5+.55)*d,w+.18,.124,.104,pale);
   for(let x of [w*.248,w*.498])F.disc(x*i,y*.5,d*.887,.061,.092,y,'#858f8e',9);
 }
}
export function sheetMetal(F,u,y,v,w,d){
 F.b(u,y,v,w,.369,d,'#5b88a8');
 F.paving(u,v,w,d,y+.194,'#abc8df','蓝色压型板',5.36);
 for(let s of sides){
   F.b(u+w*.5*s,y+.124,v,.173,.384,d+.282,'#527b98');F.b(u,y+.071,v+d*.5*s,w+.338,.362,.168,'#7b9eb3')
 }
}
function s1(data,block){
 group('S1综合实验室／弧形窗带与入口');
 const F=frame(406.236,-298.245,.004,block);
 keepClear(data,[[406.3,-294,91.471,63.479],[405.343,-232.864,62.841,101.54],[405.5,-337.319,92.885,62.316]]);
 const plan=data.buildings.find(q=>q.id===510567637);plan.tags.name='S1 综合实验室';plan.tags['building:levels']='5';
 const r=108.11,t=.397,H=20.818,top=16.614;
 // The upper row sits back from the four-storey curved screen.
 const centre=F.sub(0,-10.293);
 bar(centre,90.173,20.45,H);
 const cap=F.sub(0,-10.241);
 ribbon(cap,0,18.832,0,87.611,2.746,24,'天光窗',iron,.106);
 cap.b(0,20.319,.668,81.768,.182,1.461,'#4b7da3');
 for(let k=-8;k<=8;k++)cap.b(k*4.913,19.389,1.104,.093,2.092,.093,'#8f9e9f');
 const curve=arc(0,-r,r,-t,t,28).concat([[42.61,-10.341],[-42.61,-10.341]]);
 solid(F,curve,.048,top,'#d6d5ce',brick,roofTex,12.69);
 for(let i=0;i<7;i++){
   let p=curve[i*4],q=curve[i*4+4];F.block((p[0]+q[0])/2,(p[1]+q[1])*.25-5.577,13.148,10.984+(p[1]+q[1])*.5)
 }
 const glassRows=[2.421,6.222,10.114,14.046];
 const angles=[-t,-.316,-.232,-.148,-.087,.087,.148,.232,.316,t];
 for(let i=1;i<angles.length;i++){
   let r0=angles[i-1],r1=angles[i],count=i===5?6:i===4||i===6?2:3;
   arcSegments(F,0,-r,r+.152,r0,r1,count,(M,w,k)=>{
     clad(M,0,top/2,-.368,w+.159,top,.741,redBrick,'#f7efeb',3.031,false);
     M.b(0,2.053,.058,w+.058,4.067,.134,pale);
     for(let j=0;j<4;j++){
       if(!j&&i===5)continue;
       const y=glassRows[j],h=j===0?2.674:2.062;
       M.plane(0,y,.168,w+.044,h,'砖楼窗',k%3?'#f0f2f6':'#dedde1');
       M.b(0,y+h/2+.058,.134,w+.094,.108,.194,ash);
       M.b(0,y-h/2-.062,.153,w+.094,.122,.244,pale);
       if(j===0)M.b(-w*.483,y,.241,.203,h,.225,concrete)
     }
     if(i!==5&&k%3===1||i===5&&(k===1||k===4)){
       vent(M,-.493,8.128,.111);
       if(i%2===0)vent(M,.755,4.498,.111)
     }
     M.b(0,top-.117,.083,w+.115,.196,.31,concrete);
     M.b(0,top+.279,.105,w+.074,.066,.068,iron)
   })
 }
 for(let a of angles){
   const A=F.sub(sin(a)*r,cos(a)*r-r,a);
   for(let j of sides)A.b(j*.767,8.566,.391,.216,16.606,.398,'#e9e5dc');
   A.b(0,top+.407,.138,.857,.104,.255,concrete)
 }
 F.b(0,2.131,.387,18.583,4.227,.668,concrete);
 doors(F,0,.768,13.62,3.872,10,.523,steel);
 for(let j of sides){
   for(let k of [0,1]){
     let x=j*(7.535+k*2.208);
     F.b(x,3.782,2.93,.521,7.42,.822,white);
     F.b(x,1.386,2.932,.692,2.756,.917,'#9b9e9d');
   }
   F.block(j*8.631,2.721,2.79,2.68);
   F.b(j*8.614,2.517,2.318,2.094,3.859,.34,'#a09e91');
   for(let i=-5;i<=5;i++)F.b(j*8.616,2.841+i*.227,2.527,1.587,.066,.071,concrete);
   F.b(j*9.763,4.742,1.814,.543,5.514,2.859,concrete)
 }
 F.b(0,7.621,2.801,20.088,.615,.908,white);
 F.b(0,6.034,3.391,16.267,.397,1.093,pale);
 F.b(0,6.761,2.201,17.18,.144,3.47,'#9da8a2');
 F.b(0,.272,2.441,18.093,.534,3.93,'#bbb4ac');entranceSteps(F,0,4.446,17.976,3,.114,.141);
 (data.platforms??=[]).push([...F.xz(0,2.441),18.093,3.93,.534,1.163,F.a,1]);
 F.disc(0,18.182,.396,.061,.069,6.844,silver,8);
 group('S1综合实验室／端塔与实验翼');
 for(let j of sides){
   let x=53.088*j,M=F.sub(x,-10.241);
   bar(M,19.336,22.217,H);
   const wing=F.sub(67.661*j,-10.19);bar(wing,10.7,21.917,19.79);
   const high=F.sub(59.56*j,-12.09);bar(high,9.392,8.961,25.637,granite,'#e3beb7');
   for(let k of [0,1,2,3,4])for(let s of sides){
     const v=6.403*j+s*2.033;
     let x=s*2.139-1.32*j;
     M.plane(x,k*3.933+2.489,.07,1.838,2.11,'银边窗');
     M.b(x,k*3.933+1.538,.169,1.886,.514,.289,pale)
   }
   M.g(j*6.473,10.253,.119,1.27,19.881,.26,'#4d5a60');
   M.b(6.418*j,10.337,.304,.148,19.667,.116,white);
   for(let k=0;k<4;k++)wing.plane(3.73*j,2.582+k*4.393,.117,2.252,2.437,'天光窗');
   for(let i=0;i<4;i++)wing.b(3.728*j,1.229+i*4.391,.258,2.394,.212,.59,concrete);
   let E=wing.sub(5.381*j,-10.973,j*PI/2);course(E,0,.069,.064,20.66,5,5);
   let rear=F.sub(j*38.407,-20.57,.372*j);
   bar(rear,15.61,32.445,18.713);
   course(rear.sub(7.843*j,-16.276,j*PI/2),0,.213,.051,31.42,8,4);
   let B=F.sub(j*24.67,-43.815,.291*j);
   bar(B,36.737,16.383,16.545);course(B.sub(0,-16.383,PI),0,.361,.078,35.927,10,4);
   B.b(0,16.737,-8.26,25.703,.317,12.18,'#a4afb0');
   for(let t=-5;t<=5;t++)B.b(t*2.43,16.997,-8.302,.093,.224,12.004,concrete);
   for(let k=0;k<4;k++)bed(F,j*(12.821+k*7.022),3.791-k*.831,5.951,6.274,'proto_tree'+(1+k%4),.854)
 }
 let B=F.sub(0,-48.168);bar(B,18.977,15.953,16.829);
 course(B.sub(0,-15.953,PI),0,.201,.08,18.51,5,4);
 for(let i=0;i<4;i++)B.b(0,17.227+i*.63,-7.344,15.63-i*3.164,.694,8.49-i*1.68,'#b3b8b7');
 F.paving(0,14.548,87.155,39.872,.091,'#dcd7c8','石板',5.187);
 for(let i of sides){
   for(let x of [11.74,29.006])for(let k of [10.427,22.438])bed(F,x*i,k,3.41,4.071,'proto_treePlane'+(x>12?1:0),.878);
   for(let j=0;j<9;j++){
    let x=i*(6.816+j*3.095);
    F.paving(x,27.778,.094,5.517,.109,white);
    F.paving(x,27.778+2.738,3.102,.118,.111,white)
   }
 }
}
function reachStrip(data,F,x,a,b,w){(data.decks??=[]).push([...F.xz(x,a),...F.xz(x,b),.122,.122,w*.5])}
function eastLabs(data,block){
 group('珠山园／J11北翼');
 const F=frame(336.271,-237.805,.024,block);
 const west=data.buildings.find(t=>t.id===510567638);west.tags.name='J11 北翼';west.tags['building:levels']='5';
 const w=66.183;
 bar(F,w,17.703,20.319);
 const A=F.sub(0,-17.71,PI);
 for(let C of [A,F]){
   for(let k=0;k<10;k++){
    const x=(k-4.5)*6.504;
    for(let l=0;l<5;l++){
      let y=2.412+l*3.905;
      ribbon(C,x,y,.031,4.658,2.167,1,'砖楼窗','#b09480',.192);
      C.b(x,y-1.441,.227,5.345,.747,.452,white);
      if(l&&R()>.436)vent(C,x-2.44,y-.271,.174);
    }
    C.b(x+2.875,10.044,.183,.255,19.994,.423,pale)
   }
 }
 const end=F.sub(w*.5,-8.78,PI*.5);
 clad(end,2.164,12.032,1.498,8.877,24.068,2.24,granite,'#dcbcbc');
 end.b(-2.531,11.867,2.266,.393,23.828,.871,white);
 end.b(-6.394,10.19,.115,4.619,20.338,.313,brick);
 bayNumber(end,'J11',-6.68,19.38,.34);
 end.b(1.748,24.143,1.537,10.84,.314,2.487,'#d3c7bf');
 F.b(28.312,21.576,-8.204,5.778,2.713,8.56,'#853c2e');
 F.plane(28.312,21.585,-3.904,4.693,1.713,'天光窗','#fff',2);
 F.b(27.11,23.199,-7.895,8.201,.299,10.163,white);
 doors(F,5.793,.46,5.674,3.141,6,.237);
 F.b(5.72,3.641,1.288,7.843,.25,2.891,pale);
 F.b(12.78,4.692,9.46,5.127,.317,19.197,'#a4bed0');
 for(let i of sides)for(let j=0;j<=4;j++){
   F.b(12.78+i*2.37,2.277,1.688+j*4.235,.192,4.637,.19,white);
   F.block(12.78+i*2.37,1.688+j*4.235,.21,.21)
 }
 // East workshop: high clear-span steel shed, two-storey service bar and a tall
 // white fin. The blue roof and tall band of windows are visible across the pool.
 group('珠山园／东侧蓝顶实验楼');
 const G=frame(474.45,-239.04,.016,block);
 const e=data.buildings.find(t=>t.id===510567639);e.tags.name='珠山园实验楼';e.tags['building:levels']='3';
 bar(G.sub(0,-5.993),56.761,16.567,14.639);
 bar(G.sub(0,0),53.24,6.455,9.4);
 sheetMetal(G,0,14.71,-14.331,56.621,16.465);
 for(let i=0;i<10;i++){
   let x=(i-4.5)*5.324;
   for(let l=0;l<2;l++)G.plane(x,2.722+l*4.446,.035,2.967,2.201,'砖楼窗');
   G.plane(x,11.51,-5.949,2.884,2.451,'砖楼窗');
   if(i%3===1)vent(G,x+1.865,5.972,.057);
 }
 const B=G.sub(0,-22.589,PI);
 for(let k=0;k<12;k++){
   let x=(k-5.5)*4.513;
   B.b(x-2.182,7.539,.197,.497,14.627,.617,brick);
   B.plane(x,10.647,.049,3.628,4.813,'天光窗');
   B.plane(x,4.894,.071,3.577,3.638,'天光窗')
 }
 const W=G.sub(-28.396,-14.21,-PI*.5);
 W.b(4.311,6.061,.673,3.091,12.19,1.332,white);
 glazing(W,-.802,11.46,.081,12.454,2.456,5,steel,'银边窗');
 W.b(6.243,6.417,.398,.743,12.913,.89,white);
 const link=G.sub(-22.384,1.243);
 bar(link,8.346,8.879,9.54);
 doors(link,0,.142,6.892,3.207,6,.184);
 ribbon(link,0,6.511,.026,7.34,3.218,3,'天光窗');
 portico(link,7.286,4.019,2.238);
 link.paving(0,5.425,10.684,11.68,.098,'#dfd8cd','石板',4.751);
 link.line([[-1,10.621],[-12,10.628],[-21,11.634]],3.684,.099,pale,'石板',4.884);
 const D=frame(408.113,-233.19,.284,block);
 group('珠山园／方池和圆形树池');
 for(let s of sides){
   D.line([[s*8.564,-14.324],[s*8.564,14.2]],2.581,.139,concrete,'石板',4);
   reachStrip(data,D,s*8.564,-14.324,14.2,2.518);
   D.line([[s*26.154,-13.118],[s*26.12,12.955]],1.276,.146,concrete);
   D.line([[-26.06,s*13.057],[26.12,s*13.123]],1.283,.146,concrete);
   for(let u of [-.5,.5])for(let z of [-7.121,0,7.185]){
      let x=16.98*s+u*6.286;
      D.disc(x,.376,z,1.693,1.461,.735,ash,20);
      D.disc(x,.763,z,1.759,1.779,.149,white,20);
      D.instance('proto_greenPom',x,.805,z,1.671,R()*6,1.788)
   }
 }
 for(let z of [-8,0,8])for(let x of sides){
   D.disc(x*3.313,.407,z,1.673,1.447,.823,concrete,22);
   D.instance('proto_bush0',x*3.313,.822,z,1.357,R()*5,1.248)
 }
}
function j6(data,block){
 // Looking west. The long axis of the facade is north-south.
 group('J6／地科学院立面与测绘学院楼梯塔');
 const F=frame(-216.694,-158.443,1.5673,block),h=23.828;
 const b=data.buildings.find(t=>t.id===510567646);
 b.tags.name='J6 测绘与空间信息学院 · 地球科学与工程学院';b.tags['building:levels']='6';
 keepClear(data,[[-207.506,-158.638,28.895,88.616],[-257.118,-158.576,89,81.356],[-263.522,-96.353,27,26]]);
 const C=F.sub(0,-3.492);bar(C,58.949,14.352,h);
 for(let j of sides){
  const L=F.sub(19.968*j,-2.021);
  bar(L,15.374,16.22,h+.536);
  for(let k=0;k<4;k++){
   let y=9.882+k*3.871;
   ribbon(L,.156*j,y,.073,7.386,1.897,2,'银边窗',white,.336);
   for(let s of sides)L.b(3.756*s+.156*j,y,.231,.128,2.13,.237,white);
   if(k<3)vent(L,-7.446*j,y-.684,.185)
  }
  L.b(0,3.24,.015,15.553,6.35,.519,'#aba599');
  L.b(0,6.433,.174,15.532,.252,.792,pale);
  for(let i=-1;i<=1;i++)L.plane(i*3.636,3.118,.337,2.587,3.355,'天光窗');
  const T=F.sub(36.889*j,.389);
  bar(T,14.774,18.349,25.43);
  T.b(0,2.729,.212,14.86,5.368,.463,'#b1aea5');
  T.b(0,5.448,.185,14.94,.278,.643,pale);
  for(let k=0;k<6;k++){
     let y=1.948+3.928*k;
     T.b(0,y+1.911,.102,14.826,.102,.169,'#603528');
     T.g(0,y,.213,3.505,3.644,.196,'#303539');
     T.b(0,y-1.586,.333,3.48,.691,1.166,pale);
     T.plane(0,y-1.042,.745,3.38,.413,'阳台 · 护栏');
     T.plane(-5.342*j,y+.152,.11,1.077,1.592,'银边窗')
  }
  inscription(T,j<0?'测绘与空间信息学院':'地球科学与工程学院',-4.507*j,15.162,.247,1.472,12.041,'#281e11',true,'STKaiti');
  const M=F.sub(j*44.497,-51.59,j*PI/2);
  bar(M,68.893,16.266,h);
  course(M,0,.159,.079,67.38,15,6);
  const D=M.sub(0,-16.27,PI);
  // The western end is brick punctuated by free-standing pale fins.
  // The heavy courtyard frame starts further east, behind the museum.
  course(D,11.02*j,.169,.071,45.04,10,6);
  for(let i=0;i<5;i++){
    const x=-(13.793+i*4.421)*j;
    D.b(x-2.083*j,11.724,.218,.412,23.389,.479,white);
    for(let floor=0;floor<6;floor++){
      const y=2.021+3.902*floor;
      ribbon(D,x,y,.132,3.251,1.828,2,'银边窗',concrete,.163);
      if((floor*9+i*7)%5===1)vent(D,x+.96,y-1.329,.088)
    }
  }
  for(let i=-2;i<=6;i++)D.b(i*5.23*j,12.08,.53,.288,24.018,1.06,concrete);
  for(let k=0;k<=6;k++)D.b(11.14*j,k*3.913+.31,.442,44.396,.385,1.21,concrete);
  for(let i=-6;i<=6;i++){
   M.b(i*5.389,h+1.289,-13.317,.246,2.348,.322,pale);
   M.b(i*5.389,h+2.474,-11.683,.246,.227,4.111,pale)
  }
  M.b(0,h+2.514,-9.817,65.878,.241,.292,pale);
  for(let i=0;i<4;i++){
   const x=j*(13.733+i*7.625);
   F.instance('proto_treePlane'+i%2,x,.096,5.008,.921+R()*.184,R()*4);
   if(i%2===0)F.instance('proto_lamp',x,.117,9.67,1.002,R()*4)
  }
 }
 // Behind the central cantilever is a vertical ribbon on both sides.
 glazing(F,0,12.458,-3.369,24.489,21.884,9,silver,'银边窗',.163);
 for(let j=0;j<6;j++)F.b(0,4.268+j*3.831,-3.062,25.721,.438,.412,concrete);
 clad(F,0,15.129,-2.61,20.913,15.077,2.062,redBrick);
 for(let y of [13.528,18.295,22.296])F.b(0,y,-1.553,20.963,.17,.085,'#753d34');
 inscription(F,'地球科学与工程学院',0,16.398,-1.438,15.347,1.61,'#1e150e',false,'STKaiti');
 F.sign('College of Earth Science and Engineering',0,14.939,-1.427,14.68,.763,'#241a11');
 F.b(0,23.904,-4.793,24.84,1.413,.428,white);
 glazing(F,0,5.643,-2.294,21.728,3.743,8,silver,'银边窗');
 doors(F,0,-2.301,18.932,3.351,14,.324);
 portico(F.sub(0,-2.162),21.489,3.806,4.381);
 entranceSteps(F,0,-2.051,19.27,2,.088,.124);
 F.paving(0,6.494,80.814,19.094,.111,'#dfd7ca','石板',5.387);
 for(let t of [-8.83,-5.86,-2.91,0,2.91,5.86,8.83])F.paving(t,8.845,.094,5.783,.12,'#e4bc6e');
 for(let s of sides)bed(F,21.681*s,3.83,21.533,4.494,null);
 westFront(data,F,b,h,bar,course);
}
function j4(data,block){
 group('历山园／S2 蓝顶实验楼');
 // 郭英等，测绘通报 2019(5) 图 4. The second-floor section in that
 // diagram measures 48.22 × (8.10 + 3.00 + 8.10) m. It does not give
 // the span of the west junction with the covered link to J6.
 const whole=frame(-265.809,-74.881,.006,block);
 const span=48.22,depth=8.1+3+8.1,join=5.56,width=span+join;
 const A=whole.sub(-4.962+width*.5,-.961),main=A.sub(join*.5,0);
 const bay=span/10,h=14.327;
 keepClear(data,[[-263.381,-69.689,108.129,45.637],[-274,-95.767,13,41]]);
 A.block(0,0,width,depth);
 clad(A,0,h*.5,0,width,h,depth,redBrick,'#fff',3.41);
 A.b(0,.31,0,width+.133,.618,depth+.158,'#969593');
 A.b(0,4.669,0,width+.34,.224,depth+.39,pale);
 // The blue metal sheets slope outwards from the capped ridge. The
 // narrow patches on the seam are visible above the third storey.
 const eave=14.371,ridge=14.906,half=width/2,side=depth/2;
 for(const s of sides){
   const brim=s*(side+.097),u=half+.06;
   face([A.p(-u,ridge,0),A.p(u,ridge,0),A.p(u,eave,brim),A.p(-u,eave,brim)],s<0?'#c4deed':'#b0c9da','蓝色压型板',
     [[0,0],[10.75,0],[10.75,2.4],[0,2.4]],s>0);
   face([A.p(s*half,h,-side),A.p(s*half,ridge,0),A.p(s*half,h,side)],'#884434',null,null,s<0);
   A.b(0,eave-.026,brim,width+.209,.167,.112,'#6f8da0');
 }
 A.b(0,ridge+.041,0,width+.233,.121,.224,'#6894a9');
 for(const t of [-16.471,-4.326,6.269,16.813])A.b(t,ridge+.107,0,1.279,.114,.704,t<0?'#cfd9dc':'#637887');
 A.b(0,14.729,side-.075,width,.869,.174,'#694235');
 A.b(0,15.204,side-.076,width+.139,.094,.224,'#626361');
 for(let j of sides){
   const C=A.sub(0,j*side,j===1?0:PI);
   C.b(0,2.306,.094,width,4.61,.209,pale);
   // Two lights per bay above a light stone base. Looking at the north
   // elevation from J6, count from the east corner towards the skywalk.
   for(let i=0;i<=10;i++){
     const x=j*(i===10?-half+join/2:half-(i+.5)*bay);
     for(let k=0;k<3;k++){
       if(i===10&&j<0&&k===1)continue;
       const y=[2.562,7.091,11.448][k];
       if(k===0){
         for(const s of sides)ribbon(C,x+s*1.092,y,.257,1.418,2.68,1,'银边窗','#eeeae0',.157)
       }else{
         ribbon(C,x,y,.066,3.686,3.005,2,'天光窗',white,.175);
         C.b(x,y,.197,.23,3.117,.257,white);
         if(k===2&&[0,3,5,7].includes(i)){
           const ac=x-j*2.313;
           vent(C,ac,10.294,.116);
           if(i===0||i===5)vent(C,ac+j*.23,9.488,.119);
           C.b(ac+j*.37,9.837,.177,.058,1.78,.087,pale);
         }
       }
     }
   }
   const B=A.sub(j*half,0,j*PI*.5);
   B.b(0,2.32,.103,depth,4.639,.221,white);
   if(j<0){
     for(let i of sides)ribbon(B,i*4.635,11.515,.284,5.712,2.718,2,'银边窗',white,.227)
   }else{
     // The photographed east gable has a small number panel on the
     // north corner. Its lettering is less legible than its position.
     for(let k=0;k<3;k++)for(let i of sides){
       if(k===0&&i<0)continue;
       let u=i>0?5.413:-2.257,y=2.831+k*4.239,w=i>0?5.045:6.173;
       B.plane(u,y,.277,w,2.608,'天光窗','#f2f4f3',2);
       for(let s of sides){
        B.b(u+s*w/2,y,.31,.153,2.85,.162,white);
        B.b(u,y+s*1.358,.342,w+.153,.106,.195,white)
       }
       B.b(u,y,.342,.315,2.779,.195,white);
       B.b(u,y+.718,.351,w,.071,.092,pale);
     }
     bayNumber(B,'S2',8.213,13.195,.132);
     B.b(-2.767,2.32,.297,8.846,4.454,.197,'#c7c9c4');
     B.b(-2.767,4.644,1.14,9.017,.257,2.317,white);
     for(let t=0;t<21;t++)B.b(-6.992+t*.426,4.811,1.18,.043,.062,1.964,ash);
     B.paving(0,2.298,depth,4.613,.085,'#dbd4c3','人行道 · 透水砖',3.6);
     shrubs(B,[[-9.106,1.136],[9.115,1.136]],.895,'proto_bush2',.152);
   }
 }
 // Aerial view from J14: a low open basin, pale roof strip on the
 // south side, red travelling gantry, raised end section by the skywalk.
 group('历山园／西段露天水池');
 const basin=whole.sub(-24.429,-.23);
 const length=38.894,sill=8.505;
 basin.block(0,0,length,22.108);
 clad(basin,0,4.004,0,length,8.006,22.109,redBrick);
 basin.b(0,.542,0,length+.179,1.089,22.258,concrete);
 for(let k of sides){
    const W=basin.sub(0,k*11.055,k<0?PI:0);
    W.b(0,2.149,.116,length+.034,4.231,.237,pale);
    for(let j=0;j<8;j++){
      W.plane((j-3.5)*4.642,2.579,.255,3.351,2.154,'银边窗','#fff',2);
      if(j%2===0)W.b((j-3.5)*4.642,5.292,.113,.183,5.832,.176,brick)
    }
    W.b(0,8.068,0,length+.119,.165,.513,concrete);
    W.b(0,8.344,0,length+.074,.395,.317,ash);
    W.b(0,sill+.109,0,length+.165,.118,.464,white);
    basin.b(k*19.394,8.269,0,.299,.674,22.324,pale)
 }
 basin.b(0,8.086,5.185,38.622,.139,11.078,concrete);
 basin.paving(0,5.185,38.589,11.047,8.174,'#fff','屋面 · 防水层',6);
 basin.paving(0,-5.417,36.937,9.014,8.066,'#476a61','湖水',14);
 for(let k of sides){
   let v=-5.384+k*4.612;
   basin.b(0,8.142,v,37.591,.455,.331,'#b5a766');
   basin.b(0,8.428,v,38.005,.168,.146,steel);
   for(let i=0;i<32;i++)basin.b(18.269-i*1.18,8.355,v,.14,.117,.417,steel)
 }
 const trolley=basin.sub(-2.933,-5.392);
 for(let k of sides){
   trolley.b(k*.612,8.842,0,.224,.654,10.216,'#b55332');
   for(let j of sides)trolley.b(k*.544,8.655,j*4.649,.757,.268,.712,'#744336');
   for(let j=0;j<10;j++)trolley.b(k*.699,9.452,j*1.098-4.96,.055,.787,.045,'#bd5c3d');
   trolley.b(k*.697,9.854,0,.076,.083,10.236,'#c05534')
 }
 trolley.b(0,9.142,0,1.21,.098,10.105,'#bc8663');
 trolley.b(0,9.504,0,.765,.651,1.274,steel);
 const cap=whole.sub(-5.167,-5.537);
 clad(cap,0,10.837,0,5.114,5.529,10.986,redBrick);
 cap.b(0,13.676,0,5.352,.176,11.265,concrete);
 data.buildings.push({id:'west-outdoor-basin',p:rectangle(basin,0,0,length,22.108),c:basin.xz(0,0),holes:[],tags:{building:'university',name:'西段实验平台'},manual:true,approx:true,source:'survey'});
 for(let i=0;i<9;i++){
   const x=-304.152+i*8.628;
   whole.instance('proto_treePlane'+i%2,x+265.809,.046,18.531,.973+i%2*.131,2*i,1.121);
   if(i===4||i===5)continue;
   whole.instance('proto_treePlane'+i%2,x+265.809,.045,-14.672,.893+i%3*.106,2*i+.581,1.036)
 }
 group('历山园／S2 至 J6 架空连廊');
 const bridge=frame(-267.637,-99.68,0,block);
 bridge.b(0,7.241,0,5.773,4.132,28.924,brick);
 bridge.b(0,9.474,0,6.17,.341,29.247,concrete);
 bridge.paving(0,0,5.382,29.175,9.653,'#858789','屋面 · 防水层',4.909);
 bridge.b(0,5.151,0,6.067,.221,29.022,concrete);
 for(let j of sides){
   const C=bridge.sub(j*2.892,0,j*PI/2);
   glazing(C,j*4.761,7.138,.063,11.253,1.863,6,iron,'砖楼窗');
   for(let k=0;k<3;k++)C.plane(-j*(2.753+k*3.408),7.138,.062,1.754,1.799,'银边窗');
   for(let i of sides){
     C.b(i*10.921,4.565,.161,1.893,9.127,.557,brick);
     C.block(i*10.921,0,1.862,.527)
   }
 }
 miningBuilding(data,block);
 const lab=rectangle(A,0,0,width,depth),studySection=rectangle(main,0,0,span,depth);
 data.buildings.push({id:'west-blue-lab',p:lab,studySection,c:A.xz(0,0),holes:[],tags:{building:'university','building:levels':'3',name:'S2 蓝顶实验楼'},manual:true,approx:true,codeEstimated:true,source:'survey'})
}
function j14(data,block){
 group('J14公共教学楼／东西两翼');
 const E=frame(-268.716,-252.266,.023,block),W=frame(-395.597,-240.276,.0043,block),H=23.71;
 keepClear(data,[[-333.692,-267.012,31.457,99.843],[-271,-285.953,114.426,17.715],[-398.461,-312.462,102.88,10.159],[-332,-224,40,34]]);
 const pair=data.buildings.filter(q=>q.id===20146548);
 for(let b of pair)b.tags['building:levels']='6';
 function faceGrid(F,width,n){
  const sw=4.591,w=(width-sw*2-1.386)/n;
  for(let i=-1;i<=n;i++){
   let ext=i===-1||i===n,u=ext?Math.sign(i)*(width/2-sw*.5-.311):w*(i+.5-n/2),A=F.sub(u,0);
   if(ext){
     A.g(0,11.943,.167,sw-.688,22.508,.198,'#3a4850');
     for(let s=-1;s<=1;s++)A.b(s*1.317,11.967,.428,.075,22.897,.141,white);
     for(let t=0;t<27;t++)A.b(0,.88+t*.852,.409,sw-.812,.103,.267,silver);
     for(let j of sides)A.b(j*(sw-.617)*.5,11.954,.446,.343,23.863,.71,brick);
     continue
   }
   let bay=w*.829;
   for(let k=0;k<6;k++){
     const y=2.256+k*3.89;
     A.plane(0,y,.11,bay-.51,2.264,'砖楼窗','#ffffff',1);
     A.b(0,y+1.118,.311,bay,.117,.509,pale);
     A.b(0,y-1.147,.257,bay,.133,.479,ash);
     for(let j of sides){
       A.b(j*(bay*.5-.932),y,.376,.38,2.591,.532,'#c3a697');
       A.b(j*bay*.5,y,.22,.279,2.348,.441,brick)
     }
     if(i<n-1)A.b(w/2,y+1.928,.112,w-bay+.314,1.238,.374,pale)
   }
   if(i<n-1)A.b(w/2,11.96,.362,.269,23.74,.524,i%2?'#ab826f':'#c7ac97')
  }
 }
 bar(E,101.468,30.481,H);
 faceGrid(E,101.466,10);
 faceGrid(E.sub(0,-30.481,PI),101.466,10);
 for(let s of sides){
  let C=E.sub(50.785*s,-15.198,s*PI/2);
  course(C,0,.226,.05,28.942,7,6);
  doors(C,0,.196,6.096,3.317,6,.314);
  if(s<0)portico(C,8.886,3.763,3.567);
 }
 W.paving(0,-32,92.856,64.563,.091,'#edeae3','石板',6.918);
 const North=W.sub(0,-65.61,PI);
 bar(W,93.785,17.353,H);bar(North,93.789,17.552,H);
 faceGrid(W,93.78,9);faceGrid(North,93.78,9);
 for(let D of [W,North])course(D.sub(0,-17.582,PI),0,.189,.033,68.294,16,6,'庭院窗格');
 for(let s of sides){
    let C=W.sub(46.826*s,-32.839,s*PI/2);
    bar(C,31.28,16.155,H);
    let D=C.sub(0,-16.17,PI);
    course(D,0,.173,.075,30.606,7,6,'庭院窗格');
    for(let j of sides)course(C.sub(j*24.23,.171),0,.118,.18,15.71,4,6);
    if(s>0){
      doors(C,0,.201,9.293,3.771,8,.381);
      glazing(C,0,12.805,.211,8.67,16.49,4,steel,'银边窗');
      portico(C,10.691,4.261,3.611)
    }else course(C,0,.22,.057,30.49,7,6);
    for(let k of sides)for(let t=0;t<4;t++)bed(W,s*(7.25+t*5.424),-32.69+k*8.56,3.23,3.64,'proto_tree2',.718);
    for(let i=0;i<8;i++){
      W.instance('proto_treePlane'+(i%2),s*(4.21+i*5.362),.095,-69.372,.816,R()*5)
    }
 }
 group('J14公共教学楼／高架格栅与校风题字');
 const link=frame(-333.957,-267.75,.005,block),width=30.72,depth=24.65;
 for(let j of sides){
   const t=link.sub(0,j*depth*.5,j>0?0:PI);
   clad(t,0,22.318,0,width,3.716,1.264,redBrick);
   for(let k=-8;k<=8;k++)t.b(k*1.68,22.245,.651,.378,.323,.065,'#512f26');
   t.b(0,24.245,.067,width+.318,.161,1.306,concrete);
   t.b(0,20.46,.03,width+.06,.144,1.402,concrete);
   for(let i=0;i<4;i++){
    t.b(0,21.883,(i+.511)*-3.134,width,.81,.418,'#cfc8bd')
   }
 }
 for(let i=0;i<=7;i++)link.b((i-3.5)*width/7,21.827,0,.527,1.117,depth,white);
 for(let i=-3;i<=3;i++)link.b(i*width/7,21.84,0,.198,.452,depth,pale);
 for(let j of sides){
   const L=E.sub(-46.851,j===1?1.031:-31.81,j===1?0:PI);
   bar(L,6.673,7.985,26.11);
   for(let y of [5.11,20.731,25.803])L.b(0,y,.083,6.762,.134,.229,concrete);
   glazing(L,0,23.001,.161,3.091,3.371,2,white,'暗铜窗',.157);
   glazing(L,0,3.089,.168,3.071,5.782,2,white,'天光窗');
   if(j<0)inscription(L,'团结勤奋求是创新',0,13.449,.152,1.814,14.11,'#21140c',true,'STKaiti');
   else bayNumber(L,'J14',0,18.28,.104);
   for(let i=0;i<=5;i++){
    link.paving(j*7.65,-15.341-i*3.451,5.48,.108,.141,'#f6f1df');
    if(i<5)link.paving(j*10.341,-17.067-i*3.451,.134,3.49,.143,'#f6f1df')
   }
 }
 link.paving(0,0,31.276,94.658,.119,'#e4ded4','石板',5.58);
 // Under the lattice the transverse lane remains free; the northernmost
 // line of parking bays terminates before the crosswalk.
 link.paving(0,-23.884,21.471,23.46,.133,'#727479','沥青',5.1);
 for(let i=0;i<8;i++){
    let x=-258.791+(i-3.5)*10.61;
    E.instance('proto_treePlane'+(i%2),x-E.x,.046,-36.293,1.076,R()*5)
 }
 for(let j of sides)for(let i=0;i<4;i++){
    E.b(j*(10.334+i*7.589),24.119,-11.129,3.409,.71,1.72,'#b2afa5')
 }
}
export function academic(data,block){
 keepClear(data,[[-189,-158,34,28],[-202,2,38,24],[447,-229,42,32]]);
 texture('蓝色压型板',512,512,(g,w,h)=>{
   for(let i=0;i<32;i++){
     const a=g.createLinearGradient(i*16,0,i*16+16,0);
     for(let [t,c] of [[0,'#345574'],[.13,'#4a6c83'],[.18,'#97c2e3'],[.31,'#769fc0'],[.4,'#6891b7'],[.94,'#648fb2'],[1,'#506b8c']])a.addColorStop(t,c);
     g.fillStyle=a;g.fillRect(i*16,0,16,h)
   }
   g.fillStyle='#30435a';g.fillRect(0,0,w,1.47);
   for(let k=0;k<16;k++)g.fillRect(k*32+4,2,2,2)
 });
 s1(data,block);eastLabs(data,block);j6(data,block);j4(data,block);j14(data,block)
}
