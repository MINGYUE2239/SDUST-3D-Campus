// Public exteriors only. The two photos linked in SURVEY.md distinguish the
// shorter southern clinic wing from the east-facing entrance and taller rear.
import {clinicWings} from './clinic-wings.mjs';
import {xueyuanPortal,xueyuanWing} from './xueyuan-portal.mjs';
import {PI,sin,cos,group,face,texture} from './mesh.mjs';
import {frame,sides,keepClear,seeded,clad,marble,redBrick,sand,doors,glazing,inscription} from './site-kit.mjs';
import {arc,arcSegments,solid,parapet,bed,entranceSteps,shrubs,concrete,white,ash,steel,zebra} from './streetscape.mjs';
const pale='#e9e5df',base='#b4a69b',metal='#5d5b5a',brick='#984734',R=seeded(88663);
export function hospital(data,block){
 group('校医院／东门与分诊楼');
 const F=frame(-493.87,-443.498,1.5924,block);
 keepClear(data,[[-515.12,-446.513,103,100],[-456,-448,46,59]]);
 const clinic=data.buildings.find(b=>b.id===1331400238);
 clinic.tags.name='校医院';clinic.tags['building:levels']='3';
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
 for(let j=0;j<2;j++){
    F.b(-.631+j*1.051,1.616,.427,.927,.817,.027,'#25778e');
    F.b(-.631+j*1.051,1.155,.432,.927,.048,.021,'#7298a6')
 }
 for(let i=0;i<9;i++)F.b(-6.921+i*.511,1.225,.342,.031,.857,.045,'#9b9891');
 F.b(-4.874,1.663,.342,4.318,.041,.053,'#a8a59e');
 F.b(0,.369,1.238,14.328,.738,2.473,concrete);
 entranceSteps(F,0,2.475,14.26,5,.104,.127,.36);
 (data.platforms??=[]).push([...F.xz(0,1.2375),14.32,2.475,.74,1.8,F.a,1,.104]);
 for(let s of sides){
    const A=F.sub(10.83*s,-4.21);
    body(A,7.394,7.31,s<0?8.74:5.26);
    for(let i=0;i<4;i++)for(let j=0;j<(s<0?2:1);j++)A.g((i-1.5)*1.046,2.81+j*3.884,.099,.573,2.683,.142,'#34434a');
    // Paired ramps and handrails either side of the broad central stair.
    let x=s*8.46;
    (data.decks??=[]).push([...F.xz(x,-2.886),...F.xz(x,3.701),.74,.105,1.013]);
    data.platforms.push([...F.xz(x,-3.416),1.947,1.219,.715,.06,F.a,1]);
    F.block(x-.976,.387,.083,6.63);
    F.block(x+.976,.387,.083,6.63);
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
 body(S,11.147,58.62,8.56);body(N,16.929,58.364,12.415);
 clinicWings(data,F,S,N);
 for(let l=0;l<2;l++){
  S.plane(4.204,2.85+l*3.951,.122,2.391,3.088,'银边窗');
  S.plane(-3.781,2.85+l*3.951,.122,1.782,2.061,'天光窗')
 }
 S.b(0,4.261,.159,11.239,.171,.337,pale);
 for(let i of [0,1])inscription(S,['专业专注','用心服务'][i],.249,6.82-i*.955,.147,3.749,.824,'#b79448');
 // Courtyard road is inside the loop of the existing OSM north-south road.
 group('校医院／院外通道与花园');
 // West of x=-553 the terrain climbs abruptly to the high sports field.
 // Keep all four corners on the clinic terrace so that its two long
 // triangles cannot cover the south stairs, ramps or courtyard road.
 F.paving(0,-16.68,84,82.36,.081,'#f1ebe2','石板',7);
 let ring=[[-29.965,21.12],[-33.08,19.683],[-35.431,16.72],[-35.43,-52.35],[-33.3,-55.38],[-29.74,-55.82],[34.71,-55.82],[38.682,-52.37],[38.682,21.512]];
 F.line(ring,5.29,.098,'#676a6a','沥青',5);
 F.line([[-34,12.81],[38.19,12.81]],6.195,.101,'#656969','沥青',5);
 F.line([[-34,-22.095],[-55.494,-22.095]],6.21,.102,'#656969','沥青',5);
 for(let i of sides){
   F.line([[-34.1,12.81+2.726*i],[38.276,12.81+2.726*i]],.104,.111,'#eee9de');
   F.line([[-35.435+i*2.321,-51.89],[-35.435+i*2.321,10.16]],.104,.114,'#eee9de');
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
 for(let q of [-42.896,-31.72]){
   bed(F,0,q,25.65,10.034,'proto_tree4',.957);
   for(let i of sides)F.instance('proto_tree'+(i+5),9.723*i,.18,q,.734);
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
   xueyuanWing(C,j);
   group('学苑餐厅／侧门与后勤');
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
 xueyuanPortal(F,data);
}
