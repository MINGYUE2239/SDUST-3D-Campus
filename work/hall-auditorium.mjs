// The foyer uses the cloud-tour view rptSETQTc. Material and sightline
// references for the interior are the university's convocation, choir and
// study-visit photographs. There is no published seat-by-seat survey here.
import {PI,H,sides,room,frame,box,solid,block,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
  cream,milk,black,iron,steel,alum,oak,walnut,onyx,white,metal,wood,tile,vinyl,textile,flat,
  soffit,marble,boards,print,label,lamp,tally} from './hall-kit.mjs';
import {beam,glassWall,pier,ceiling} from './hall-shell.mjs';
import {rounded,shrub} from './hall-furniture.mjs';
import {auditorium as T,rowZ,rowBase,edgeAt,crossover} from './hall-section.js';
import {art} from './hall-prints.mjs';
const W=T.w*.5,warm='#ad7146',dark='#74351f',blackout='#201e22',brass='#c69b67',height=10.239;
const {sin,cos,abs}=Math;
function fittings(){
  // Only a neutral library title appears on the screen, with no event
  // represented as an actual screening or as a live function.
  art('audience',938,508,(g,w,h)=>{
    const q=g.createLinearGradient(0,h*.5,w*.88,h);q.addColorStop(0,'#8b0922');q.addColorStop(.54,'#bd1f33');q.addColorStop(1,'#a60f23');
    g.fillStyle=q;g.fillRect(0,0,w,h);
    for(let j=0;j<53;j++){
      g.beginPath();g.moveTo(0,378+j*1.98);g.bezierCurveTo(269,538+j*1.97,654,238+j*4.48,940,389+j*1.73);
      g.lineWidth=3;g.strokeStyle=j%17?'#fac1842b':'#ffe5a793';g.stroke();
    }
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff2db';
    g.font='bold 87px "STXingkai",KaiTi,"Microsoft YaHei"';g.fillText('山东科技大学',469,183);
    g.font='bold 18px Arial';g.fillText('SHANDONG  UNIVERSITY  OF  SCIENCE  AND  TECHNOLOGY',469,251);
    g.font='31px "Microsoft YaHei"';g.fillText('图  书  信  息  中  心',469,322);
  });
}
// Side entries lead to the two downstage aisles. The auditorium is enclosed
// across both storeys, so walking upstairs never reaches its sloped roof.
function foyer(){
  room(1,'阶梯报告厅门厅');
  frame(T.x,0,0,()=>{
    const z=3.639;
    for(let k of sides){
      const x=k*3.409;
      glassWall(x-2.686,z,x+2.686,z,9.446,4);
      for(let i=-2;i<=2;i++){
        const u=x+i*1.343;
        box(u,4.77,z-.067,.08,9.404,.087,'#211b22',metal);
        for(let y of [1.01,2.592,6.034])box(u+.163,y,z-.141,.016,.552,.019,'#c1a469',metal)
      }
      for(let y of [2.757,3.442,6.352])box(x,y,z-.075,5.397,.071,.121,'#2c2420',metal);
      for(let s of sides)box(x+2.631*s,1.701,z-.117,.116,3.434,.167,'#251b1c',metal);
      box(x,3.362,z,5.424,.764,.641,cream,marble);
      for(const y of [2.968,4.084,5.237,7.639])box(x,y,z,5.377,.107,.154,onyx,metal);
      if(k>0)for(let i=-2;i<=2;i++)for(let s of sides)box(x+.978*i+s*.073,1.127,z-.105,.034,.689,.066,black,metal);
      else for(let i=-1;i<=1;i++)box(x+i*1.5,1.461,z-.064,.067,2.895,.081,onyx,metal);
      box(x,4.651,z,5.424,1.416,.726,cream,marble);
      beam(k*6.48,z,k*10.64,z,9.521,cream,.305,marble);
      beam(k*12.982,z,k*W,z,9.521,cream,.304,marble);
      box(k*11.823,6.112,z,2.372,6.88,.381,cream,marble);
      box(k*11.823,2.592,z,2.423,.242,.377,dark,wood);
      for(let s of sides){
        const u=k*11.811+s*1.099;
        solid(u,1.298,z,.123,2.599,.369,dark,wood);
        // A pair of open doors, with kickplates and pull handles.
        const v=u-s*.118;
        solid(v,1.218,z+.655,.09,2.426,1.004,'#905328',wood);
        box(v,1.775,z+.643,.109,.704,.28,'#3c2929',metal);
        box(v,.124,z+.643,.11,.152,.951,steel,metal);
        box(v-s*.101,1.201,z+1.035,.035,.471,.041,brass,metal);
      }
      label('报 告 厅',k*11.821,2.939,z-.222,1.093,.299,PI,dark,'#fbda9b');
      box(k*11.814,2.951,z-.207,1.167,.378,.026,brass,metal);
      shrub(k*9.253,2.936,.976);
      box(k*4.05,1.467,4.943,7.701,2.861,.159,'#553526',wood);
      box(k*4.05,5.145,4.993,7.701,4.338,.134,'#715443');
      for(let i=0;i<3;i++)box(k*4.051,.634+i*.745,4.823,3.05,.089,.111,'#855637',wood);
    }
    for(let x of [-6.643,0,6.643])pier(x,z,9.679,x?1.211:1.506,.911);
    for(let k of sides){
      box(k*.177,2.018,z-.479,.239,.118,.037,white);
      box(k*.179,.371,z-.483,.241,.118,.011,'#50ab85',lamp)
    }
    cylinder(-.768,.226,z-.425,.154,.451,black,17);
    cylinder(-.768,.453,z-.425,.16,.033,steel,17,metal);
    block(-.768,z-.425,.351,.328);
    // Stairs visible through the dark glass on the foyer side.
    for(let i=0;i<16;i++){
      const y=(i+1)*.169;
      box(-6.082+i*.282,y*.5,4.469,.284,y,.812,'#9c623e',wood);
      box(-6.082+i*.282,y,4.465,.289,.017,.813,'#c69965',wood)
    }
    block(0,4.48,20.562,1.421);
    zone('阶梯报告厅门厅',0,1.499,27.621,6.167);mark('报告厅门厅',.149,2.861);
    spot('foyer','阶梯报告厅门厅',-2.016,-2.983,PI,.068,'rptSETQTc',72)
  })
}
function stage(){
  const h=T.stage,end=T.stairEnd,start=T.stairStart,d=T.apron-T.front,mid=(T.apron+T.front)*.5;
  box(0,h*.5,mid,2*start,h,d,'#9b4a24',wood);
  plane(0,h+.006,mid,2*start,d,'#c67f42',boards);
  // Panelled stage lip with inlaid vents and steps at both ends.
  for(let j=0;j<24;j++){
    const x=(j-11.5)*start/12;
    box(x,h*.5,T.apron-.044,.636,h,.089,j%2?'#a2562d':'#9b4921',wood);
  }
  box(0,h-.024,T.apron+.007,start*2,.043,.026,'#f0b678',metal);
  block(0,T.apron,2*start+.159,.064);
  for(let i=-2;i<=2;i++){
    const x=i*3.042;
    box(x,.526,T.apron+.011,.647,.463,.05,'#8c502c',wood);
    for(let j=0;j<11;j++)box(x,.35+.036*j,T.apron+.05,.623,.012,.018,'#583827',metal)
  }
  for(let s of sides){
    const dz=T.stepDepth;
    for(let j=0;j<6;j++){
      const y=h*(j+1)/6,p=(end-start)/6,x=s*(end-(j+.5)*p);
      box(x,y*.5,T.apron-dz*.5,p+.001,y,dz,'#96532e',wood);
      box(x,y,T.apron-dz*.5,p+.008,.029,dz+.021,'#d49661',wood);
    }
    solid(s*(start+.762),4.499,T.apron-dz-.176,1.521,8.99,.352,warm,wood);
    solid(s*(start+.799),4.497,(T.front+T.apron-dz-.349)*.5,1.598,8.99,d-dz-.349,warm,wood);
    for(let j=0;j<3;j++)box(s*(start+.746),2.355+j*2.874,T.apron-dz+.007,1.438,2.853,.031,'#996239',wood);
    box(s*(start+.428),3.354,T.apron-dz+.029,.919,1.77,.054,'#8f5833',textile);
    for(let [x,y,z] of [[s*7.105,h+1.284,10.073],[s*3.617,h+.166,11.115]]){
      const main=abs(x)>5;
      const w=main?.513:.681,r=main?2.565:.342,l=main?.633:.466;
      solid(x,y,z,w,r,l,blackout);
      quad(x,y,z+l*.5+.009,w-.035,r-.036,'#2e2b2c',textile);
      quad(x,y-r*.409,z+l*.5+.02,.079,.032,steel,metal)
    }
    for(let i=0;i<2;i++){
      const x=s*(4.263+i*.419);
      pipe([x,8.093,10.623],[x,9.761,10.623],.018,iron);
    }
  }
  // Main LED wall, full-width valance, dark green legs and side masking.
  box(0,4.319,5.763,12.051,6.377,.368,blackout);
  print('audience',0,4.337,5.957,11.731,6.073,0,white,lamp);
  block(0,5.827,12.228,.391);
  box(0,1.119,6.11,12.221,.243,.443,'#614b49',textile);
  block(0,6.182,12.246,.322);
  box(0,8.965,10.153,17.987,2.531,.537,warm,wood);
  box(0,8.721,10.435,16.011,.923,.076,blackout);
  label('山 东 科 技 大 学   ·   图 书 信 息 中 心',0,8.708,10.488,12.884,.59,0,'#181616','#ed6742');
  box(0,7.573,9.951,15.211,.463,.299,'#142822',textile);
  for(let j=-75;j<=75;j++)box(j*.098,7.584,10.129,.048,.409,.071,j%2?'#214036':'#123128',textile);
  for(let s of sides)for(let j=0;j<4;j++){
    const x=s*(6.054+.368*j),z=6.851+.871*j,w=.523;
    block(x,z,w,1.169);
    for(let k=0;k<18;k++){
      const p=j===3?'#5f0c21':'#163329',sh=j===3?'#300916':'#101b18';
      const u=x+s*w*((k%9)/8-.5),v=z+Math.floor(k/9)*.475-.259+sin(k*2.847)*.093;
      cylinder(u,4.199+.048*cos(k*2.12),v,.097,6.294,k%3?p:sh,8,textile,.115)
    }
  }
  frame(-5.081,9.571,0,()=>{
    rounded(0,h+.046,0,.696,.09,.493,.056,steel,metal);
    block(0,0,.728,.519);
    box(0,h+.557,0,.423,1.005,.313,dark,wood);
    box(0,h+.561,.159,.212,.934,.026,'#be794a',wood);
    for(let s of sides)box(s*.158,h+.552,.173,.017,.889,.019,brass,metal);
    box(0,h+1.078,0,.796,.106,.476,'#9b4524',wood);
    pipe([-.22,h+1.134,.127],[-.221,h+1.371,.083],.009,black);
    pipe([-.221,h+1.371,.083],[-.062,h+1.431,.008],.009,black);
    pipe([-.105,h+1.417,.022],[-.034,h+1.442,-.002],.022,blackout)
  });
  for(let x of [-3.218,-1.572,0,1.572,3.218])box(x,h+.009,9.645,.331,.008,.15,'#62493e',metal);
  for(let j=0;j<2;j++){
    const z=7.273+j*4.392;
    pipe([-7.992,7.18+j*2.319,z],[7.992,7.18+j*2.319,z],.047,black);
    for(let i=-6;i<=6;i++){
      const x=i*1.127,y=7.164+j*2.319;
      instance('beamLamp'+(i%3?0:1),x,y,z,0,()=>{
        box(0,-.137,0,.181,.273,.114,black,metal);
        pipe([0,-.176,-.09],[0,-.443,.134],.136,'#191819',metal,12,.156);
        pipe([0,-.444,.135],[0,-.455,.143],.105,i%3?black:'#ffecd5',lamp,10)
      })
    }
  }
}
function chair(){
  const felt='#a42328';
  for(let k of sides){
    box(k*.232,.063,.056,.054,.116,.261,'#302226',metal);
    box(k*.232,.341,.031,.034,.553,.229,'#563332',wood);
    box(k*.23,.53,.056,.032,.332,.352,felt,textile);
    rounded(k*.229,.66,.013,.049,.044,.422,.022,'#7c3921',wood,2);
  }
  rounded(0,.419,.003,.433,.143,.393,.061,'#ad2935',textile,2);
  rounded(0,.701,.204,.472,.605,.114,.049,'#b5323a',textile,3);
  rounded(0,.698,.264,.462,.537,.036,.014,'#824426',wood,2);
  box(0,.937,.285,.091,.028,.009,'#252525',metal);
  box(0,.938,.293,.046,.008,.002,brass,metal)
}
function auditorium(){
  const floorColor='#d1c3ad';
  for(let j=0;j<T.rows;j++){
    const z=rowZ(j),low=edgeAt(j),high=edgeAt(j+1),y=rowBase(j);
    // Shared stair edges and top elevation, including both banks of
    // seats flanking the central cross aisle.
    box(0,y*.5,(low+high)*.5,2*W,.018+y,high-low+.001,floorColor,vinyl);
    box(0,y-.021,low,2*W,.034,.062,'#c59a60',metal);
    for(let [a,n] of [[-9.603,10],[0,22],[9.603,10]]){
      const cut=!a&&j>=T.rows-2;
      for(let i=0;i<n;i++){
        if(cut&&i>=9&&i<13)continue;
        const x=a+(i+.5-n*.5)*T.seat;
        instance('seatHall',x,y+.009,z,0,chair);
        tally('报告厅座席')
      }
      if(cut){
        for(let k of sides)block(k*3.374,z,9*T.seat,.623)
      }else block(a,z,n*T.seat,.621)
    }
    for(let s of sides)for(let x of [6.353,12.813]){
      const u=s*x;
      box(u,y+.013,low+.048,1.008,.011,.022,'#9f7954');
      box(u-.361,y-.057,low-.021,.089,.026,.011,'#ffcf82',lamp)
    }
  }
  // The back row includes a small control desk. Its shape is an estimate.
  solid(0,rowBase(23)+.343,rowZ(22)+.312,1.961,.969,.937,'#875332',wood);
  box(0,rowBase(23)+.837,rowZ(22)+.312,2.023,.064,.991,'#6e4c34',wood);
  for(let k of sides){
    const u=.444*k;
    box(u,rowBase(23)+1.017,rowZ(22)+.12,.061,.379,.043,iron,metal);
    box(u,rowBase(23)+1.238,rowZ(22)+.087,.684,.432,.051,black);
    print('monitor',u,rowBase(23)+1.238,rowZ(22)+.118,.634,.391,0,white,lamp)
  }
  // Dark lower wall and the vertical acoustic panels on either side.
  for(let s of sides){
    const u=s*W;
    beam(u,T.front,u,T.back,height,warm,.142,wood);
    for(let j=0;j<9;j++){
      const z=7.61+j*3.291;
      box(u-s*.111,5.087,z,.157,10.19,3.282,j%2?'#aa6c3f':'#a9693e',wood);
      if(j>1)box(u-s*.207,3.901,z,.031,4.113,2.469,'#8a502d',textile);
      for(let y of [1.958,4.413,6.87,9.08])box(u-s*.204,y,z,.031,.013,3.279,'#714027')
    }
    frame(s*(W-1.183),14.25,-s*H+s*.623,()=>{
      box(0,5.932,0,3.702,2.12,.183,blackout);
      print('audience',0,5.932,.099,3.552,1.981,0,white,lamp);
      for(let j of [-1,1])pipe([0,5.935,-.109],[j*.52,5.935,-1.928],.03,blackout);
    });
    // Two short aisle-end rails; leave the transverse passage unobstructed.
    for(let d of [-1,1]){
      const x=s*11.595+d*.356,y=rowBase(11);
      pipe([x,y+.084,crossover-.832],[x,y+.915,crossover-.832],.027,brass)
    }
    pipe([s*11.595-.371,rowBase(11)+.92,crossover-.832],[s*11.595+.371,rowBase(11)+.92,crossover-.832],.036,dark,wood);
    for(let i=0;i<6;i++){
      const u=8.593*s;
      instance('speaker',u,9.481-i*.279,11.686+i*.057,0,()=>{
        box(0,0,0,.593,.266,.478,blackout);
        quad(0,0,.241,.582,.239,'#28282a',textile)
      })
    }
  }
  beam(-W,T.back,W,T.back,height,'#9e633e',.193,wood);
  box(0,6.013,T.back-.167,9.982,1.439,.182,dark,wood);
  for(let j=-3;j<=3;j++)quad(j*1.349,6.036,T.back-.277,1.292,1.193,'#292937',flat,PI);
  // Suspended acoustic ceiling over the horizontal seat banks.
  for(let i=0;i<5;i++){
    const z=8.459+i*6.18,y=height+.021+.061*i;
    box(0,y,z,2*W+.062,.17,6.18,'#f3ebe0',soffit);
    box(0,y-.108,z-3.057,2*W,.078,.086,'#bdad90',metal);
    for(let j=-6;j<=6;j++){
      const x=j*1.941;
      for(let s of sides){
        cylinder(x,y-.11,z+1.559*s,.121,.094,steel,16,metal);
        cylinder(x,y-.162,z+1.559*s,.086,.021,'#fff0d6',14,lamp)
      }
    }
  }
}
export function lectureHall(){
  fittings();foyer();
  room(1,'千人报告厅');
  frame(T.x,0,0,()=>{
    beam(-9.634,T.front,9.634,T.front,height,'#a56746',.193,wood);
    for(let s of sides){
      beam(s*9.634,T.front,s*9.634,10.376,8.999,warm,.144,wood);
      box(s*11.594,6.475,T.front,4.014,7.851,.247,warm,wood);
      const zp=11.887;
      const u=11.675,b=.887,edge=9.917;
      // Recessed side entrances with wall returns and a lintel. The first
      // riser sits forward of these doors rather than on their swing.
      beam(s*edge,zp,s*(u-b),zp,height,warm,.227,wood);
      beam(s*(u+b),zp,s*W,zp,height,warm,.226,wood);
      box(s*u,(height+2.394)/2,zp,2*b,height-2.394,.274,warm,wood);
      box(s*u,2.378,zp,2*b+.129,.142,.312,dark,wood);
      for(let k of sides){
        const X=s*(u+k*b);
        solid(X,1.177,zp,.098,2.351,.309,dark,wood);
        const a=X-s*k*.086;
        solid(a,1.153,zp-.558,.08,2.285,.845,'#95532e',wood);
        box(a,1.672,zp-.613,.097,.579,.246,'#403231',metal);
        pipe([a+.074,.862,zp-.87],[a+.074,1.211,zp-.87],.016,brass)
      }
      box(s*u,2.683,zp+.164,.442,.174,.047,'#709d79',lamp);
      box(s*u,2.687,zp+.193,.241,.042,.007,'#deeadb',lamp);
      // Close the stage return without obstructing the landing at each step.
      beam(s*8.993,10.274,s*10.053,10.274,height,warm,.183,wood);
      box(s*8.229,9.572,9.742,1.587,1.294,1.157,warm,wood);
      box(s*9.461,6.467,zp-.46,.956,7.768,.193,warm,wood);
      box(s*9.58,9.711,zp-1.027,.571,1.079,1.143,warm,wood);
    }
    stage();auditorium();
    zone('千人报告厅',0,20.798,T.w,30.944);mark('千人报告厅',.296,19.561);
    spot('auditorium','千人报告厅',.012,crossover+.274,0,.021,'',65);
    spot('rostrum','报告厅舞台',-.042,9.217,PI,.084,'',67);
    spot('audrear','报告厅后排',5.848,35.728,-.231,-.119,'',44);
  })
}
