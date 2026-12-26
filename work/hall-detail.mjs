// Entrance details based on the school tour stills. This file models
// furniture and public facades, not any restricted service room layout.
import {westLid} from './hall-ceilings.mjs';
import {gatePier,halfFoot,serviceFoyer} from './hall-west.mjs';
import {PI,H,sides,room,frame,box,solid,block,plane,face,quad,pipe,cylinder,instance,mark,zone,spot,
  cream,milk,grey,black,iron,steel,alum,blue,glass,white,red,pane,lamp,metal,wood,vinyl,flat,soffit,marble,print,label} from './hall-kit.mjs';
import {clear,beam,pier,glassWall} from './hall-shell.mjs';
import {shrub,chair,poster,screen,table} from './hall-furniture.mjs';
import {turnstile} from './hall-focus.mjs';
function machines(x,z,wide){
  const w=wide?1.525:.896,d=wide?1.236:1.01;
  frame(x,z-(d-(wide?.913:.776))*.5,0,()=>{
    // Service side is offset from the darker equipment bay.
    solid(0,.962,0,w,1.886,d,wide?'#939195':'#e2e1df',metal);
    const g=d/2;
    for(let s of sides)for(let t of sides)cylinder(s*(w*.5-.081),.034,t*(d/2-.061),.036,.064,'#20202a',8,metal);
    box(0,.085,g,w,.089,.031,'#27252a',metal);
    if(!wide){
      box(.066,.985,g+.003,.49,1.838,.057,'#151621',metal);
      box(.073,.283,g+.057,.475,.204,.063,'#373232');
      for(let i=0;i<10;i++)box(-.104+i*.04,.25,g+.099,.011,.055,.009,steel,metal);
      for(let s of sides){
        const a=s>0?.379:-.308;
        box(a,.974,g+.068,s>0?.117:.274,1.859,.138,'#e6e6e3');
        box(a,.568,g+.142,s>0?.109:.263,.013,.013,alum,metal)
      }
      label('自助服务',-.306,1.572,g+.143,.236,.115,0,'#f4f4ee','#244884');
      for(let j=0;j<6;j++)label('山东科技大学'[j],-.33,1.398-.115*j,g+.145,.088,.114,0,'#f1f0ea','#315a92');
      box(.056,1.456,g+.042,.224,.261,.027,'#363842',metal);
      print('pad',.056,1.462,g+.059,.178,.194,0,'#c3d8f3',lamp);
      for(let j=0;j<4;j++)box(.383,1.348-.176*j,g+.147,.083,.078,.014,j%2?'#304778':'#4a5576');
      for(let j=0;j<3;j++)box(.063,.811-.054*j,g+.043,.287-.027*j,.01,.012,white);
      box(.077,.363,g+.109,.45,.042,.186,iron,metal)
    }else{
      box(.375,.983,g+.041,.762,1.865,.091,'#101525',metal);
      box(-.34,.949,g+.046,.817,1.833,.081,'#5d6062',metal);
      box(-.371,1.385,g+.092,.581,.82,.058,'#232227',metal);
      print('display',-.367,1.207,g+.124,.444,.363,0,'#dce9ff',lamp);
      box(-.366,1.624,g+.125,.444,.317,.017,'#b2b9c9',lamp);
      for(let j=0;j<4;j++)for(let i=0;i<2;i++)box(-.524+j*.104,1.569+i*.142,g+.137,.084,.116,.009,i%2?'#e5e4dc':'#cbc9c2');
      box(-.358,.902,g+.111,.702,.079,.273,'#76757b',metal);
      for(let j=0;j<2;j++){
        box(-.357,.397+.294*j,g+.087,.527,.137,.026,'#343336');
        for(let i=0;i<6;i++)box(-.359,.335+.294*j+.018*i,g+.106,.496,.008,.015,'#525056')
      }
      for(let i=0;i<3;i++)box(.369,.299+.343*i,g+.089,.71,.079,.037,'#a9acab',metal);
      box(.33,1.464,g+.092,.428,.684,.064,'#232033');
      print('pad',.345,1.435,g+.133,.184,.249,0,white,lamp);
      pipe([.626,.799,g+.189],[.626,1.255,g+.189],.019,steel,metal,9);
      for(let y of [.799,1.255])pipe([.626,y,g+.077],[.626,y,g+.189],.019,steel,metal,9);
      for(let j=0;j<10;j++)box(-.779,.321+.026*j,-.231,.014,.014,.498,'#686768');
      box(-.776,.921,0,.016,.008,d,'#625d61');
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
 beam(4.65,Z,15.604,Z,h,'#f2f1f4',.154);
 box(9.355,.487,Z+.096,9.405,.793,.064,'#21479d');
 box(9.358,.084,Z+.113,9.413,.114,.081,'#343b4b',metal);
 for(let i=0;i<13;i++)box(4.77+i*.763,.498,Z+.131,.011,.776,.012,'#294388');
 glassWall(4.919,-9.957,4.919,-1.171,2.986,7);
 beam(4.919,-9.968,4.919,-1.17,h-2.977,milk,.155,flat,2.977);
 quad(4.87,1.439,-5.574,8.82,2.829,'#544649','茶色玻璃',H);
 box(4.927,2.512,-5.562,.123,.083,8.753,'#545157',metal);
 for(let i=0;i<7;i++){
   let z=-9.337+i*1.282;
   box(4.965,1.177,z,.022,.098,1.272,'#354e9c');
   label('山东科技大学',4.981,1.186,z,.391,.074,H,'#344790',white)
 }
 for(let z of [-7.572,-7.338])pipe([5.041,.769,z],[5.041,1.639,z],.023,steel,metal,9);
 box(5.807,1.235,-9.795,1.149,2.386,.217,'#c8b9a5',wood);
 box(5.827,1.222,-9.643,1.003,2.284,.085,'#e1cfb4',wood);
 box(6.131,1.148,-9.559,.154,.032,.059,'#7f7769',metal);
 for(let [j,txt] of ['便民','高效','规范','廉洁'].entries()){
   label(txt,8.082+j*.685,2.014,-9.89,.562,.303,0,'#f2f1f4','#252483');
 }
 box(9.124,1.771,-9.899,2.91,.029,.038,'#2b3886');
 box(11.775,1.724,-9.821,1.429,.745,.14,'#26252a');
 box(11.775,1.724,-9.738,1.375,.693,.028,'#17171f');
 box(13.533,1.523,-9.736,.532,.477,.341,'#772026');
 print('fire-case',13.533,1.527,-9.556,.453,.426);
 machines(8.542,-8.763,false);machines(10.493,-8.461,true);
 shrub(7.363,-9.418,.709);
 box(5.564,2.041,-9.592,.191,.117,.052,'#2b4491');
 box(5.807,2.206,-9.582,.009,1.997,.012,'#94795b');
 box(6.774,1.147,-9.85,.097,.093,.112,red);
 for(let j of [-1,1])box(5.807+.231*j,2.337,-9.569,.326,.038,.056,steel,metal);
 for(let u of [6.919,7.142]){
   cylinder(u,.291,-9.361,.079,.538,'#b9352f',13,metal);
   cylinder(u,.603,-9.361,.026,.079,steel,9,metal);
   box(u,.648,-9.362,.131,.025,.043,black)
 }
 box(9.753,3.315,-5.566,9.833,.364,8.767,'#efebe7',soffit);
 box(9.366,3.1,-9.57,9.011,.145,.73,'#efebe7');
 box(5.149,3.091,-5.31,.462,.156,8.189,'#ebebe5');
 for(let i=0;i<8;i++)cylinder(5.129,3,-9.067+i,.052,.03,'#fffefe',12,lamp);
 for(let i=0;i<3;i++){
   for(let z of [-5.366,-8.36])plane(6.89+i*2.811,3.103,z,.331,1.007,'#fffdf7',lamp,true);
   diffuser(7.553+i*2.821,-7.541,3.103)
 }
 for(let i=0;i<11;i++)cylinder(5.381+i*.864,3.017,-9.375,.046,.033,'#fffef4',12,lamp);
 serviceFoyer();
 spot('service','视频监控中心外厅',8.265,-2.236,-.062,-.036,'eldjLRj3n',77);
 zone('综合警务服务大厅',11.94,-2.943,14.69,14.071);mark('自助服务',9.08,-9.15)
}

export function westLobby(){
 room(1,'西侧门厅');
 westLid();
 const h=clear(1);
 // Three visible reader bodies, with the west approach centred on
 // the north of two lanes. Keep both lanes clear through the vestibule.
 for(const z of [-3.635,-2.277,-1.214]){
   instance('blueGate',-64.553,.012,z,z<-3?H:-H,turnstile);
   block(-64.553,z,1.589,.219)
 }
 glassWall(-66.339,-7.751,-66.339,-4.922,3.146,3);
 glassWall(-66.339,-.995,-66.339,.633,3.146,2);
 for(const z of [-7.728,-6.851,-5.918,-4.915,-3.782,-2.188,-.988,-.147,.611])
   box(-66.318,3.418,z,.091,.634,.044,'#28313b',metal);
 box(-66.318,3.692,-3.542,.169,.126,8.402,black,metal);
 quad(-66.362,3.412,-3.538,8.393,.556,'#49454a','茶色玻璃',H);
 // Return walls form a light-coloured vestibule on either side of the blue lane.
 gatePier();
 beam(-66.379,.706,-64.342,.706,h,cream,.134,marble);
 // A second set of glazed sidelights behind the readers, free in the centre.
 for(const k of sides){
    const z=-2.956+1.376*k;
    quad(-68.429,1.727,z,1.092,2.943,'#65707a','茶色玻璃',H);
    block(-68.429,z,.143,1.092);
    for(let j of sides)box(-68.406,1.747,z+j*.537,.085,3.036,.059,'#252631',metal);
    box(-68.336,1.229,z-k*.452,.046,.754,.041,alum,metal);
    for(let y of [.245,3.209])box(-68.399,y,z,.092,.081,1.072,iron,metal);
    box(-68.363,1.114,z,.058,.078,1.094,'#435888')
 }
 box(-68.38,3.238,-2.956,.087,.092,3.81,'#2d3438',metal);
 quad(-68.403,3.401,-2.956,3.785,.321,'#3b4558','茶色玻璃',H);
 box(-66.343,3.106,-2.956,.105,.122,4.168,black,metal);
 quad(-66.342,3.43,-2.956,4.21,.547,'#303438',pane,H);
 // Sliding leaves are parked against the sidelights. Two full-width
 // translucent quads used to cut across both the ramp and the view.
 for(let [z0,z1] of [[-4.922,-4.096],[-1.194,-.995]]){
   const mid=(z0+z1)/2,w=z1-z0;
   for(let k=0;k<2;k++)quad(-66.432-.029*k,1.542,mid,w,3.061,'#343441',pane,H);
   const u=z0< -3?z1:z0;
   box(-66.348,1.559,u,.095,3.121,.072,'#252530',metal);
   box(-66.266,1.195,u,.068,.681,.034,'#33353a',metal);
   block(-66.36,mid,.247,w);
 }
 for(let s of sides){
   const u=-2.956+1.926*s;
   box(-66.326,1.618,u,.107,3.208,.114,'#262f38',metal);
   box(-66.225,1.819,u-.177*s,.067,2.224,.086,iron,metal);
   box(-66.291,3.348,u-.981*s,.089,.582,.064,black,metal)
 }
 // The middle of the door and readers stays open over the full ramp.
 for(let z of [-5.716,-.458]){
   const w=z< -3?3.945:1.312,n=z< -3?4:1;
   for(let i=0;i<n;i++){
     const u=z+w*((i+.5)/n-.5),b=w/n-.032;
     box(-64.56,.823,u,.036,.125,b,'#315392');
     label('山东科技大学',-64.536,.823,u,.492,.084,H,'#315392','#f7f4ef');
     quad(-64.553,.453,u,b,.573,'#b6d4de',pane,H);
     for(let t of sides)cylinder(-64.553,.481,u+t*(.5*b-.014),.009,.882,iron,8,metal);
     halfFoot(-64.553,u,H,.741);
   }
   block(-64.553,z,.094,w-.012)
 }
 box(-67.665,3.584,-3.563,2.618,.167,8.461,'#edebe4',soffit);
 for(let z of [-4.112,-1.71])plane(-67.606,3.487,z,2.391,.106,'#fffef5',lamp,true);
 diffuser(-67.284,-2.671,3.483,H);
 box(-66.277,2.886,-2.956,.056,.183,.537,'#25795b');
 quad(-66.236,2.885,-2.956,.317,.079,'#d9eeda',lamp,H);
 zone('西侧门厅',-62.88,-3.565,12.048,8.469);
 spot('westgate','西侧门厅',-58.212,-3.167,-H-.047,-.057,'VIy2bD1xr',85)
}

function foldingTable(w){
 box(0,.761,0,w,.047,.518,'#c4ab87',wood);
 box(0,.719,0,w-.062,.051,.419,'#242226',metal);
 box(0,.672,.159,w-.231,.037,.023,'#3d4042',metal);
 for(let s of sides){
    const x=s*(w*.5-.114);
    pipe([x,.067,.013],[x,.694,-.15],.028,'#29272a',metal,8);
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
 plane(cx,.014,20.308,27.38,25.615,'#c4c1bb',vinyl);
 const w=1.643;
 // Each clear screen stands on a shallow, semicircular steel foot. The
 // circular edge and the separate blue band leave a view of the chairs.
 const center=-54.691,front=11.61;
 for(let i=-2;i<=2;i++){
    const x=center+1.334*i;
    instance('screen:rest',x,0,front,PI,()=>{
      for(let s of sides){
        const foot=j=>[.429*Math.cos(PI*j/20),.041+.334*Math.sin(PI*j/20),s*.129];
        const b=[0,.04,s*.129];
        for(let j=0;j<20;j++){
          const p=foot(j),q=foot(j+1);
          face([b,p,q],'#e3e3e1',metal);
          if(s>0)face([p,q,[q[0],q[1],-.129],[p[0],p[1],-.129]],'#cbd2d6',metal);
        }
        box(.601*s,.574,0,.012,1.067,.024,'#859ba9',metal);
        for(let y of [.129,.234,1.012])pipe([s*.355,y,.13],[s*.355,y,.145],.012,'#767d8c',metal,8);
      }
      box(0,.029,0,.871,.035,.363,'#ced6db',metal);
      quad(0,.579,0,1.193,1.05,'#8ba2af',pane);
      box(0,1.1,0,1.215,.012,.02,'#929fb2',metal);
      box(0,.969,0,1.203,.157,.026,'#284b97');
      label('山 东 科 技 大 学 图 书 馆',0,.969,.018,.69,.077,0,'#284b97','#f4f7f9');
    });
 }
 block(center,front,6.557,.379);
 // End return at right angles to the row.
 frame(center+3.345,12.196,H,()=>{
   quad(0,.563,0,1.216,1.068,'#afc3cf',pane);
   box(0,.97,0,1.212,.15,.027,'#2e4a8e');
   for(let s of sides)box(s*.605,.561,0,.025,1.102,.023,'#8298a6',metal);
   block(0,0,1.25,.066)
 });
 for(let j=0;j<5;j++)for(let i=-2;i<=2;i++){
    if(i===2&&j===4)continue;
    const x=cx+1.784*i,z=13.287+j*1.942;
    instance('foldDesk',x,0,z,PI,()=>foldingTable(w));
    block(x,z+.271,1.657,1.186);
    for(let k of sides)chair(x+k*(.392+.016*((j+3*i+5)%3)),z+.547+.035*k,.048*k,'#3c3838','seminar',false)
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
     glassWall(cx+s*9.534,z-3.39,cx+s*9.534,z+2.158,3.15,4);
     if(k===1){
       const u=cx+s*9.534;
       box(u,3.019,z-.419,.132,.147,5.34,'#493e41',metal);
       for(let q of [-1.94,-.6]){
         box(u,1.501,z+q,.119,3.003,.142,'#403d44',metal);
         box(u-.047*s,2.468,z+q+.64,.145,.084,1.283,'#403d44',metal)
       }
       quad(u-.061*s,1.246,z-1.267,1.234,2.411,'#becbc5','磨砂隔板',-s*H);
       for(let q of [-.821,-1.697]){
         const kx=u-.183*s;
         pipe([kx,.804,z+q],[kx,1.571,z+q],.023,'#201d21',metal);
         for(let y of [.861,1.514])pipe([kx,y,z+q],[u,y,z+q],.022,'#231c19',metal)
       }
       if(s>0){
         label('Room',u-.105,1.647,z-3.146,.423,.111,-H,'#a3b8c5','#b47955');
         label('9',u-.111,1.754,z-2.778,.236,.367,-H,'#a5bdc9','#197aa5');
       }
     }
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
 for(let x of [cx+6.921,cx-6.928]){
   box(x,3.333,9.479,1.632,.052,4.003,'#eae6e2',soffit);
   for(let i=-6;i<=6;i++)box(x+.058*i,3.301,9.668,.032,.012,1.047,'#8c8b86',metal)
 }
 for(let s of sides)pipe([cx+2.098+s*.162,3.219,11.752],[cx+2.098+s*.162,3.526,11.752],.006,alum,metal,6);
 box(cx+2.098,3.137,11.752,.481,.182,.061,'#488d5d');
 label('安全出口 →',cx+2.098,3.133,11.719,.426,.141,PI,'#4f9666','#effbe7');
 zone('休闲阅读空间',cx,20.24,27.474,25.93);mark('休闲阅读',cx+4.807,18.811);
 spot('relax','休闲阅读空间',-53.82,7.315,PI-.051,-.054,'onhfZvDog',77)
}
