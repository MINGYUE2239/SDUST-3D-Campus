// Entrance details based on the school tour stills. This file models
// furniture and public facades, not any restricted service room layout.
import {PI,H,sides,room,frame,box,solid,block,plane,quad,pipe,cylinder,instance,mark,zone,spot,
  cream,milk,grey,black,iron,steel,alum,blue,glass,white,pane,lamp,metal,wood,vinyl,flat,soffit,marble,print,label} from './hall-kit.mjs';
import {clear,beam,pier,glassWall} from './hall-shell.mjs';
import {shrub,chair,poster,screen,table} from './hall-furniture.mjs';
import {turnstile} from './hall-focus.mjs';
function drinks(x,z,wide){
 const w=wide?1.525:.896,d=wide?.913:.776;
 frame(x,z,0,()=>{
   solid(0,.964,0,w,1.896,d,wide?'#787879':'#eeeee8',metal);
   const g=d/2;
   box(0,.083,0,w+.02,.118,d+.02,'#454548',metal);
   box(0,1.407,g+.016,w-.07,.898,.033,'#1a1c27',metal);
   box(-w*.151,.584,g+.022,w*.534,.607,.048,'#313238');
   box(-w*.151,.805,g+.066,w*.532,.043,.139,alum,metal);
   box(-w*.151,.317,g+.081,w*.532,.075,.176,'#212128',metal);
   for(let i=0;i<9;i++)box(-w*.381+i*w*.055,.373,g+.081,.015,.018,.163,'#787982',metal);
   if(wide){
     print('display',-.305,1.434,g+.038,.584,.753,0,white,lamp);
     for(let i=-1;i<=1;i++){
       pipe([.22+i*.142,1.077,g+.009],[.22+i*.142,1.077,g+.135],.052,steel,metal,10);
       box(.22+i*.142,.98,g+.081,.034,.168,.029,steel,metal)
     }
     box(.362,.842,g+.078,.462,.057,.195,'#414252',metal);
     for(let i=0;i<10;i++)box(.408,.292+.032*i,g+.016,.443,.012,.043,'#4d4d4d',metal)
   }else{
     box(0,1.373,g+.066,.445,1.106,.104,'#363840',metal);
     quad(0,1.522,g+.133,.358,.331,'#b9cdda',lamp);
     for(let i=-1;i<=1;i++)quad(i*.122,1.222,g+.137,.037,.037,white,lamp);
     for(let c of [-1,1])pipe([.086*c,.834,g+.132],[.086*c,.776,g+.132],.019,steel,metal,10)
   }
 })
}
function diffuser(x,z,h,turn=0){
 frame(x,z,turn,()=>{
   box(0,h,0,.472,.031,1.17,'#c4c2b7',metal);
   plane(0,h-.017,0,.42,1.102,'#444348',flat,true);
   for(let j=0;j<21;j++)box(0,h-.036,-.518+j*.052,.41,.021,.016,iron,metal);
   for(let j=-2;j<=2;j++)box(.074*j,h-.044,0,.013,.013,1.071,'#525456',metal)
 })
}
export function serviceLobby(){
 const h=clear(1);
 room(1,'自助服务区');
 const Z=-9.995;
 beam(4.65,Z,14.084,Z,h,milk,.154);
 box(9.355,.487,Z+.096,9.405,.793,.064,'#21479d');
 box(9.358,.084,Z+.113,9.413,.114,.081,'#343b4b',metal);
 for(let i=0;i<13;i++)box(4.77+i*.763,.498,Z+.131,.011,.776,.012,'#294388');
 glassWall(4.919,-9.957,4.919,-4.859,2.986,4);
 beam(4.919,-9.968,4.919,-4.86,h-2.977,milk,.155,flat,2.977);
 for(let i=0;i<4;i++){
   let z=-9.337+i*1.282;
   box(4.965,1.177,z,.022,.098,1.272,'#354e9c');
   quad(4.981,1.188,z,.241,.033,white,flat,H)
 }
 for(let z of [-7.572,-7.338])pipe([5.041,.769,z],[5.041,1.639,z],.023,steel,metal,9);
 box(5.807,1.235,-9.795,1.149,2.386,.217,'#c8b9a5',wood);
 box(5.827,1.222,-9.643,1.003,2.284,.085,'#e1cfb4',wood);
 box(6.131,1.148,-9.559,.154,.032,.059,'#7f7769',metal);
 label('自  助  服  务',9.583,2.342,-9.842,3.901,.318,0,'#f2f0ea','#294685');
 screen(11.79,1.646,-9.741,1.275,0,'monitor');
 drinks(8.542,-8.763,false);drinks(10.493,-8.461,true);
 shrub(7.363,-9.418,.792);
 for(let u of [6.919,7.142]){
   cylinder(u,.291,-9.361,.079,.538,'#b9352f',13,metal);
   cylinder(u,.603,-9.361,.026,.079,steel,9,metal);
   box(u,.648,-9.362,.131,.025,.043,black)
 }
 box(9.317,3.185,-7.148,9.004,.141,5.278,'#eeeee8',soffit);
 for(let i=0;i<3;i++){
   for(let z of [-5.366,-8.36])plane(6.89+i*2.811,3.103,z,.331,1.007,'#fffdf7',lamp,true);
   diffuser(7.553+i*2.821,-7.541,3.103)
 }
 for(let i=0;i<10;i++)cylinder(5.381+i*.864,3.083,-9.375,.054,.047,'#fffef4',12,lamp);
 spot('service','视频监控中心外厅',8.626,-3.383,.029,-.07,'eldjLRj3n',71);
 zone('自助服务区',8.878,-7.03,8.21,5.79);mark('自助服务',9.08,-9.15)
}

function pierAtWestGate(){
  solid(-64.632,1.86,.982,1.196,3.722,1.004,'#ebe1d0',marble);
  box(-64.005,1.287,.944,.029,.744,.513,'#bb885e');
  print('fire-case',-63.983,1.287,.944,.501,.714,H);
  label('西  门',-63.984,2.126,.943,.784,.276,H,'#fafaf6','#213778');
  for(let i=0;i<2;i++){
    cylinder(-63.782,.322,.801+.246*i,.085,.588,'#bd3029',10,metal);
    box(-63.794,.65,.801+.246*i,.042,.067,.114,black)
  }
  beam(-66.348,.703,-66.348,7.736,clear(1),cream,.179,marble);
  for(let z of [3.387,6.419]){
    const c=z<4?'#8b4c26':'#ceb184';
    box(-66.151,1.137,z,.198,2.274,1.702,c,wood);
    for(let sign of [-1,1]){
      box(-66.018,1.11,z+sign*.39,.075,2.157,.754,c,wood);
      pipe([-65.949,.944,z+sign*.089],[-65.949,1.196,z+sign*.089],.018,alum,metal)
    }
    block(-66.145,z,.438,1.714)
  }
}
export function westLobby(){
 room(1,'西侧门厅');
 const h=clear(1);
 for(const z of [-3.793,-2.119]){
   instance('blueGate',-64.923,0,z,-H,turnstile);
   block(-64.923,z,1.589,.303)
 }
 glassWall(-66.339,-6.336,-66.339,-4.922,3.146,2);
 beam(-66.339,-6.336,-66.339,-4.922,h-3.146,milk,.121,flat,3.146);
 glassWall(-66.339,-.995,-66.339,.633,3.146,2);
 beam(-66.339,-.995,-66.339,.633,h-3.146,milk,.121,flat,3.146);
 // Return walls form a light-coloured vestibule on either side of the blue lane.
 beam(-68.542,-6.413,-59.121,-6.413,h,milk,.143);
 beam(-66.379,.706,-64.342,.706,h,cream,.134,marble);
 pierAtWestGate();
 for(let s of [-1,1]){
    let z=-2.956+s*2.838;
    box(-64.938,.807,z,.045,.116,.657,'#294592');
    label('山 东 科 技 大 学',-64.903,.805,z,.613,.082,H,'#315392','#f6f6ee')
 }
 box(-66.343,3.106,-2.956,.105,.122,4.168,black,metal);
 quad(-66.342,3.43,-2.956,4.21,.547,glass,pane,H);
 for(let s of sides){
   const u=-2.956+1.926*s;
   box(-66.326,1.618,u,.107,3.208,.114,'#262f38',metal);
   box(-66.225,1.819,u-.177*s,.067,2.224,.086,iron,metal);
   box(-66.291,3.348,u-.981*s,.089,.582,.064,black,metal)
 }
 // The middle of the door and readers stays open over the full ramp.
 for(let z of [-5.113,-.807]){
   const w=z< -3?2.304:2.186;
   box(-64.925,.823,z,.044,.125,w,'#315392');
   quad(-64.901,.453,z,w-.018,.573,'#b6d4de',pane,H);
   for(let t of sides){
     cylinder(-64.924,.481,z+t*(.5*w-.058),.012,.882,iron,8,metal);
     cylinder(-64.924,.028,z+t*(.5*w-.058),.154,.041,'#bebcb6',16,metal)
   }
   block(-64.928,z,.069,w-.083)
 }
 box(-66.697,3.196,-3.176,5.625,.174,6.498,'#edebe4',soffit);
 for(let z of [-4.112,-1.71])plane(-66.547,3.097,z,4.519,.109,'#fffef5',lamp,true);
 diffuser(-65.32,-2.671,3.087,H);
 box(-66.277,2.886,-2.956,.056,.183,.537,'#25795b');
 quad(-66.236,2.885,-2.956,.317,.079,'#d9eeda',lamp,H);
 zone('西侧门厅',-64.509,-1.22,8.184,8.983);
 spot('westgate','西侧门厅',-58.162,-2.793,-H-.055,-.005,'VIy2bD1xr',79)
}

function foldingTable(w){
 box(0,.761,0,w,.047,.518,'#c4ab87',wood);
 box(0,.719,0,w-.062,.051,.419,'#3b4041',metal);
 box(0,.557,.159,w-.231,.239,.022,'#52575b',metal);
 for(let s of sides){
    const x=s*(w*.5-.114);
    pipe([x,.067,.013],[x,.694,-.15],.032,'#494947',metal,8);
    box(x,.074,0,.059,.053,.482,black,metal);
    for(let v of [-.19,.19])pipe([x-.019,.039,v],[x+.019,.039,v],.036,'#373736',metal,10)
 }
}

export function leisure(){
 const h=clear(3),cx=-54.82;
 room(3,'休闲阅读空间');
 glassWall(-63.93,7.473,-57.086,7.473,h);
 glassWall(-52.118,7.473,-45.643,7.473,h);
 // The lines of dark wheeled tables and the freestanding blue divider
 // are in the foreground of the 3F reference onhfZvDog.
 plane(cx,.014,21.604,27.38,28.19,'#c4c1bb',vinyl);
 const w=1.643;
 for(let i=-2;i<=2;i++){
    const x=cx+1.608*i;
    box(x,.027,12.665,.86,.028,.36,'#acb1b5',metal);
    for(let s of sides)pipe([x+s*.305,.038,12.665],[x+s*.165,.649,12.665],.018,'#aeb2b1',metal,7);
    quad(x,.418,12.665,1.474,.639,'#bdd1e2',pane,PI);
    box(x,.721,12.665,1.517,.123,.028,'#284b97');
    label('山东科技大学图书馆',x,.721,12.642,.699,.092,PI,'#284b97','#f4f7f9');
 }
 block(cx,12.665,7.958,.379);
 for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){
    if(i===2&&j===4)continue;
    const x=cx+1.784*i,z=13.664+j*1.885;
    instance('foldDesk',x,0,z,PI,()=>foldingTable(w));
    block(x,z+.271,1.657,1.186);
    for(let k of sides)chair(x+k*.413,z+.537,0,'#7a7c75','sled',false)
 }
 // A clear lane on each side connects the public entrance to the rear.
 for(let s of sides){
   const x=cx+s*6.724;
   // One bay turns around the column on the left. The open aisle
   // continues between this pier and the glass rooms.
   const px=s===1?cx+3.847:cx-5.622,pz=s===1?21.613:18.017;
   pier(px,pz,h,1.365,1.566);pier(x,24.495,h,1.35,1.426);
   box(px,1.638,pz-.804,.181,.182,.041,'#9a1c18');
   box(px,1.481,pz-.805,.163,.122,.036,alum);
   for(let k=0;k<3;k++){
     const z=12.614+k*6.782;
     glassWall(cx+s*9.534,z-3.03,cx+s*9.534,z+2.158,3.15,4);
     for(let i=0;i<4;i++){
       quad(cx+s*9.478,1.271,z-2.388+i*1.296,.665,.154,'#829baf',pane,-s*H)
     }
   }
   for(let j=0;j<5;j++)table(cx+s*11.393,11.821+4.316*j,H,'study',2);
   for(let i=0;i<3;i++)table(cx+s*(2.143+3.863*i),30.085,0,'study',3);
 }
 beam(cx-7.352,26.259,cx+7.352,26.259,h,'#eeeae1');
 label('休 闲 阅 读 空 间',cx,2.793,26.125,3.279,.325,PI,'#ece9e3','#324c77');
 for(let i=-2;i<=2;i++)poster(cx+i*1.847,1.679,26.092,.887,1.198,'poster'+(i+2),PI);
 box(cx+2.098,3.381,11.752,.04,.298,.027,steel);
 box(cx+2.098,3.137,11.752,.482,.177,.067,'#549b61');
 quad(cx+2.098,3.133,11.7,.326,.052,'#fffdea',lamp,PI);
 zone('休闲阅读空间',cx,21.573,27.474,28.628);mark('休闲阅读',cx+4.807,18.811);
 spot('relax','休闲阅读空间',-53.82,7.315,PI-.051,-.054,'onhfZvDog',77)
}
