// Public exteriors only. The two photos linked in SURVEY.md distinguish the
// shorter southern clinic wing from the east-facing entrance and taller rear.
import {PI,sin,cos,group,face,texture} from './mesh.mjs';
import {frame,sides,keepClear,seeded,clad,marble,redBrick,sand,doors,glazing,inscription} from './site-kit.mjs';
import {arc,arcSegments,solid,parapet,bed,entranceSteps,shrubs,concrete,white,ash,steel,zebra} from './streetscape.mjs';
const pale='#e9e5df',base='#b4a69b',metal='#5d5b5a',brick='#984734',R=seeded(88663);
export function hospital(data,block){
 group('校医院／东门与分诊楼');
 const F=frame(-493.87,-443.498,1.5924,block);
 keepClear(data,[[-515.12,-446.513,103,100],[-456,-448,46,59]]);
 const clinic=data.buildings.find(b=>b.id===1331400238);
 clinic.tags.name='校医院';clinic.tags['building:levels']='4';
 const body=(C,w,d,h)=>{
    C.block(0,-d*.5,w,d);
    clad(C,0,h*.5,-d*.5,w,h,d,marble,'#fffcfa',4.12);
    C.b(0,.81,-d*.5,w+.152,1.59,d+.133,base);
    parapet(C,0,-d*.5,w,d,h,pale,pale,.42);
 };
 body(F,14.272,18.3,9.77);
 F.b(0,5.045,.207,14.11,.245,.648,pale);
 F.b(0,4.846,.768,14.188,.117,1.92,'#92a09e');
 for(let i=-5;i<=5;i++)F.b(1.35*i,4.799,.983,.075,.11,2.051,'#e2e3df');
 F.g(0,7.014,.069,12.91,3.676,.149,'#425569');
 for(let k=0;k<14;k++){
   let x=(k-6.5)*.907;
   F.g(x,7.54,.178,.621,1.94,.091,'#343f48');
   if(k<13)F.b(x+.4535,7.103,.228,.278,3.949,.45,pale);
   F.b(x,7.322,.232,.689,.091,.124,metal)
 }
 for(let j of sides)F.b(6.499*j,7.051,.188,.211,3.929,.367,pale);
 F.g(-4.778,2.783,.13,4.51,4.017,.135,'#486067');
 for(let i=-2;i<=2;i++)F.b(-4.778+i*1.105,2.794,.233,.067,4.019,.076,metal);
 F.b(-4.767,3.401,.236,4.537,.082,.134,metal);
 doors(F,-.22,.196,4.27,3.984,4,.746,metal);
 F.b(-.174,4.568,.334,4.352,.42,.163,'#28343e');
 F.b(0,.369,1.238,14.328,.738,2.473,concrete);
 entranceSteps(F,0,2.475,14.26,5,.104,.127,.36);
 (data.platforms??=[]).push([-492.62,-443.526,14.32,2.475,.74,1.811,F.a,1]);
 for(let s of sides){
    const A=F.sub(10.83*s,-4.21);
    body(A,7.394,7.31,s<0?8.74:5.26);
    for(let i=0;i<4;i++)for(let j=0;j<(s<0?2:1);j++)A.g((i-1.5)*1.046,2.81+j*3.884,.099,.573,2.683,.142,'#34434a');
    // Paired ramps and handrails either side of the broad central stair.
    let x=s*8.46;
    const v=(u,z)=>F.p(x+u,.74-.097*(z+2.87),z);
    face([v(-1.014,3.7),v(1.014,3.7),v(1.014,-2.87),v(-1.014,-2.87)],concrete);
    F.b(x,.361,-3.416,2.14,.717,1.274,ash);
    for(let j of sides){
      let t=x+j*.981;
      for(let i=0;i<6;i++)F.b(t,1.172-.128*i,-2.87+i*1.314,.046,.896,.046,steel);
      for(let y of [.89,.615,.131])F.link([t,y+.74,-2.87],[t,y+.105,3.7],.032,steel,6)
    }
 }
 // Roof sign: the cross inside a rounded diamond and three characters on standoffs.
 texture('标识_校医院徽记',256,256,(g,w,h)=>{
    g.translate(128,128);g.rotate(PI/4);g.strokeStyle='#bc2035';g.lineWidth=24;
    g.beginPath();g.roundRect(-72,-72,144,144,24);g.stroke();g.rotate(-PI/4);
    g.fillStyle='#bc2035';g.fillRect(-14,-61,28,122);g.fillRect(-61,-14,122,28);
 },true);
 F.plane(-4.136,11.227,-.31,1.743,1.743,'标识_校医院徽记');
 for(let i=0;i<3;i++)inscription(F,'校医院'[i],-1.33+i*2.731,11.144,-.296,1.81,1.674,'#b21f2b',false,'STKaiti');
 for(let i=-1;i<=2;i++)for(let s of sides)F.b(-1.33+i*2.731+s*.444,10.498,-.45,.039,1.718,.041,steel);
 group('校医院／南翼和北楼');
 const S=F.sub(-20.821,7.04),N=F.sub(23.471,5.032);
 body(S,11.147,58.62,8.56);body(N,16.929,58.364,15.893);
 // The window around the corner returns to the south. Fourteen bays along the long side.
 for(let j of sides){
  let A=S.sub(5.587*j,-29.28,PI*.5*j);
  for(let i=0;i<14;i++){
   let x=(i-6.5)*4.022;
   for(let l=0;l<2;l++)A.plane(x,2.661+l*3.824,.047,2.118,2.085,'天光窗');
  }
  A.b(0,4.385,.125,58.65,.245,.324,white);
  if(j<0){
    for(let i of sides)A.b(-7.88+3.42*i,2.463,1.003,.51,4.77,2.13,pale);
    doors(A,-7.88,.089,6.453,3.572,6,.491);
    A.b(-7.88,4.356,1.513,8.168,.374,3.608,pale);
    entranceSteps(A,-7.88,.29,6.847,3);
    for(let k=0;k<4;k++)A.b(-22.853+k*.868,8.935,1.103,.336,.241,3.718,steel)
  }
  let B=N.sub(j*8.472,-29.1,j*PI*.5);
  for(let i=0;i<14;i++){
    let x=(i-6.5)*4.036;
    if(i%2===0)clad(B,x-1.85,8.228,.184,.671,15.832,.52,redBrick);
    for(let l=0;l<4;l++){
      B.plane(x,2.728+l*3.797,.035,2.341,2.156,'天光窗');
      if(j<0&&i<5&&l<3){
        B.b(x-.985,2.786+l*3.798,.393,.886,2.758,.736,pale);
        for(let t=-5;t<=5;t++)B.b(x-.986,2.786+l*3.798+t*.233,.79,.044,.099,'#b5b8b7')
      }
    }
  }
  let E=N.sub(0,j===1?0:-58.372,j===1?0:PI);
  for(let i=-1;i<=1;i++)for(let l=0;l<4;l++)E.plane(i*3.59+1,2.666+l*3.804,.121,2.091,2.029,'天光窗');
  for(let i of sides)clad(E,i*7.927,8.125,.267,.82,16.19,.75,redBrick)
 }
 for(let l=0;l<2;l++){
  S.plane(4.204,2.85+l*3.951,.122,2.391,3.088,'银边窗');
  S.plane(-3.781,2.85+l*3.951,.122,1.782,2.061,'天光窗')
 }
 S.b(0,4.261,.159,11.239,.171,.337,pale);
 for(let i of [0,1])inscription(S,['专业专注','用心服务'][i],.249,6.82-i*.955,.147,3.749,.824,'#b79448');
 // Courtyard road is inside the loop of the existing OSM north-south road.
 group('校医院／院外通道与花园');
 F.paving(0,-19,84,87,.081,'#f1ebe2','石板',7);
 let ring=[[-29.965,21.12],[-33.08,19.683],[-35.431,16.72],[-35.43,-55.38],[-33.3,-59.417],[-29.74,-60.267],[34.71,-60.267],[38.682,-56.184],[38.682,21.512]];
 F.line(ring,6.72,.098,'#676a6a','沥青',5);
 F.line([[-34,12.81],[38.19,12.81]],6.195,.101,'#656969','沥青',5);
 F.line([[-34,-22.095],[-55.494,-22.095]],6.21,.102,'#656969','沥青',5);
 for(let i of sides){
   F.line([[-34.1,12.81+2.726*i],[38.276,12.81+2.726*i]],.104,.111,'#eee9de');
   F.line([[-35.435+i*2.98,-55.37],[-35.435+i*2.98,10.16]],.104,.114,'#eee9de');
   zebra(F,12.46*i,12.88,4.17,5.67,.119);
   bed(F,i*20.86,8.83,11.38,1.861,null);
   shrubs(F,[[i*15.95,8.83],[i*25.44,8.83]],.659,'proto_bush1',.159);
   for(let k=0;k<4;k++){
    bed(F,i*(13.61+6.039*k),28.95,5.35,5.43,'proto_treePlane'+(k%2),.89);
    if(k%2===0)F.instance('proto_lamp',i*(11+6.039*k),.095,26.23,.88);
   }
   for(let k=0;k<5;k++)F.b(i*(6+k*2.246),.398,17.721,1.823,.596,.65,'#945743');
   for(let k=0;k<15;k++)F.instance('proto_winePom',i*(5.52+k*.766),.693,17.721,.441,R()*3,.356)
 }
 for(let i=0;i<10;i++){
   if(i===5)continue;
   bed(F,-40.12,-55.95+i*6.917,1.95,5.71,'proto_treePlane'+i%2,.937)
 }
 for(let k of [-1,1]){
   bed(F,0,-26.07-k*11.891,25.65,14.685,'proto_tree4',.957);
   for(let i of sides)F.instance('proto_tree'+(i+5),9.723*i,.18,-26.07-k*11.891,.734);
 }
}

// 学苑餐厅: the white portal frames a recessed glazed entry. The roof crown
// above the portal is not represented as an extra dining floor.
export function xueyuan(data,block){
 group('学苑餐厅／红砖餐厅与前廊');
 const F=frame(-.35,-570,.002,block),h=10.41;
 keepClear(data,[[0,-595,103.5,101],[0,-545,44,16]]);
 const canteen=data.buildings.find(b=>b.id===1005578990);
 canteen.tags['building:levels']='2';
 F.paving(0,-30.1,101.02,86.9,.08,'#e8e1d4','石板',7);
 F.paving(0,13.005,16.878,23.98,.098,'#e4baaf','广场拼花',5.6);
 F.paving(0,7.165,75.68,10.515,.082,'#e6cab6','石板',8.5);
 const volume=(A,w,d)=>{
   clad(A,0,h/2,-d*.5,w,h,d,redBrick,'#ffefe8',3.9);
   A.block(0,-d*.5,w,d);
   parapet(A,0,-d*.5,w,d,h,pale,'#dedbd4');
   A.b(0,.478,-d*.5,w+.098,.896,d+.118,base)
 };
 const main=F.sub(0,-11.234);
 volume(main,82.68,53.612);
 const back=main.sub(0,-53.612,PI);
 for(let j of sides){
   const C=F.sub(25.099*j,-5.931,.132*j);
   volume(C,31.45,10.73);
   for(let i=-3;i<=3;i++)for(let k=0;k<2;k++){
    const x=i*4.264+.231*j,y=k*4.808+2.788;
    C.plane(x,y,.055,2.92,2.465,'天光窗');
    C.b(x,y-1.31,.119,3.114,.145,.31,pale);
    C.b(x,y+1.31,.138,3.227,.128,.39,brick)
   }
   C.b(0,10.38,.294,31.903,.272,.792,pale);
   for(let i=-3;i<=3;i++)C.b(i*4.264,10.856,.213,3.343,.378,.547,'#894332');
   for(let i=-2;i<=2;i++){
     let u=(i*5.88+23.31)*j;
     F.instance('proto_treePlane'+(i%2===0?1:0),u,.101,3.134+1.29*R(),.89+R()*.187,R()*4);
     F.instance('proto_tree'+(i%2?1:3),u,.111,9.193,.98+R()*.225,R()*5);
   }
   const M=main.sub(41.34*j,-26.795,j*PI*.5);
   for(let i=0;i<=11;i++){
     let x=(i-5.5)*4.242;
     for(let k=0;k<2;k++){
      M.plane(x,2.803+k*4.763,.035,2.291,2.687,'砖楼窗');
      M.b(x,1.409+k*4.763,.136,2.502,.131,.397,pale);
     }
     if(i%4===0)M.b(x-1.891,5.403,.164,.397,10.423,.573,white);
   }
   M.b(0,10.274,.161,53.59,.419,.781,pale);
   for(let s of sides){
    let x=s*14.914;
    doors(M,x,.173,5.635,3.365,6,.241);
    M.b(x,3.719,1.193,6.47,.257,2.683,pale);
    for(let i of sides)M.b(x+i*2.917,1.798,2.069,.25,3.444,.254,pale)
   }
   for(let i=0;i<8;i++)for(let l=0;l<2;l++){
    const x=(7.211+i*4.249)*j;
    back.plane(x,2.806+4.7*l,.038,2.31,2.115,'天光窗');
    if(!l&&i%3===0)back.b(x,.522,.081,2.27,.772,.21,base);
   }
   for(let i=0;i<3;i++){
     const x=j*(22.067+i*6.86),z=-49.91;
     F.b(x,h+.928,z,4.43,1.811,3.184,'#99a6a6');
     for(let s of sides){
       F.plane(x+s*1.021,h+.861,z+1.626,1.99,1.34,'空调 · 风机');
       F.disc(x+s*1.119,h+1.948,z,.746,.785,.367,'#778787',16)
     }
     F.b(x,h+.527,z+8.884,1.532,1.026,14.931,'#afb7b6');
     for(let t=0;t<=4;t++)F.b(x,h+.545,z+2.712+t*3.181,1.599,1.093,.107,'#687577')
   }
   clad(F,11.995*j,h+1.604,-38.393,5.59,3.21,21.461,redBrick);
   F.b(11.995*j,h+3.239,-38.393,5.879,.24,21.768,'#d3d0c4');
 }
 for(let i=-4;i<=4;i++){
   let x=i*8.729;
   back.b(x,10.407,.4,.565,1.09,.844,pale)
 }
 for(let i=0;i<18;i++)back.plane((i-8.5)*4.47,10.733,.694,2.772,.702,'天光窗');
 doors(back,0,.184,8.274,3.411,8,.375);
 back.b(0,3.888,1.437,11.463,.251,3.834,white);
 group('学苑餐厅／门楣和弧形格栅');
 clad(F,0,6.154,-8.457,20.32,12.3,8.88,redBrick);
 F.block(0,-8.457,20.32,8.88);
 doors(F,0,-3.858,9.15,3.66,8,.363,'#6d7172');
 glazing(F,0,6.38,-3.861,9.15,3.21,5,'#444747','暗铜窗');
 F.b(0,4.47,-2.59,9.694,.871,3.237,'#e3e2dc');
 F.b(0,4.123,-.74,7.46,.156,3.088,'#85a4ab');
 for(let i=-3;i<=3;i++)F.b(i*1.166,4.197,-.833,.083,.155,3.59,pale);
 F.b(0,.19,-1.7,9.65,.391,4.482,ash);
 entranceSteps(F,0,.545,9.811,2,.101,.145);
 for(let j of sides){
   clad(F,7.883*j,6.601,-3.193,6.494,13.201,6.792,redBrick,'#f8ece6');
   F.block(7.883*j,-3.193,6.49,6.79);
   F.b(5.587*j,4.476,-1.258,1.765,8.879,3.075,brick);
   F.b(6.936*j,5.197,.517,1.826,10.352,.857,white);
   F.b(9.982*j,6.452,.353,.236,12.841,.66,white);
   for(let t=0;t<8;t++)F.b(8.365*j,1.087+t*1.387,.623,.969,.117,1.055,'#c8cac5');
   bed(F,j*12.036,6.761,6.993,13.831,null);
   shrubs(F,[[j*8.996,1.091],[j*8.996,13.112],[j*14.968,13.112]],.824,'proto_bush2',.139);
   for(let k=0;k<=1;k++)F.instance('proto_greenPom',10.447*j,.161,2.55+k*6.521,1.462,R()*6,1.713);
   F.instance('proto_treePlane0',8.121*j,.113,11.365,1.104,R()*4);
   F.instance('proto_treePlane1',12.03*j,.097,20.121,.784,R()*5);
   F.instance('proto_bench',7.893*j,.12,4.396,.965,-j*PI*.5)
 }
 F.b(0,9.342,.365,15.711,1.914,1.209,white);
 for(let i=0;i<4;i++)inscription(F,'学苑餐厅'[i],(i-1.5)*2.754,9.396,1.002,1.33,1.3,'#aa7c37',false,'STKaiti');
 // Over the sign the top row is open to the sky.
 arcSegments(F,0,-15.63,17.136,-.609,.609,16,(M,w,k)=>{
   for(let [y,d,t] of [[10.479,.481,.225],[10.74,.614,.137],[13.616,.95,.285]])M.b(0,y,0,w+.088,t,d,pale);
   if(k%2===0)M.b(-w*.492,12.193,-.214,.168,2.784,.214,pale);
   M.b(0,10.574,-1.37,.134,.198,4.628,white);
   M.b(0,13.607,-1.991,.121,.193,4.993,pale);
   M.b(0,11.57,-.233,w+.06,.145,.207,concrete)
 });
}
