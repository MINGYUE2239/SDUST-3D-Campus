import {pad as padSeat,backPad} from './hall-soft.mjs';
import {seatPoint} from './hall-kit.mjs';
// The foyer uses the cloud-tour view rptSETQTc. Material and sightline
// references for the interior are the university's convocation, choir and
// study-visit photographs. There is no published seat-by-seat survey here.
import {PI,H,sides,room,frame,box,solid,block,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
  cream,milk,black,iron,steel,alum,oak,walnut,onyx,white,metal,wood,tile,vinyl,textile,flat,
  soffit,marble,boards,print,label,lamp,tally} from './hall-kit.mjs';
import {beam,glassWall,pier,ceiling} from './hall-shell.mjs';
import {rounded,shrub,vestibuleDoors} from './hall-furniture.mjs';
import {eastWell,auditorium as T,rowZ,rowBase,edgeAt,crossover} from './hall-section.js';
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
// Dark mullions and tinted paired leaves between the east hall and
// the recessed outer entrance. The central pair can open into the hall.
function glassEntry(x,z,w){
  const t='#232128',hinge=w/6-.011;
  vestibuleDoors(x,z-.073,hinge,2.705);
  for(const s of sides){
    block(x+s*(hinge+.9),z-.073,1.93,.209);
    for(let j=0;j<2;j++){
      const u=x+s*(j+1.5)*w/6;
      for(let k of sides)box(u+k*(w/12-.012),1.376,z-.053,.049,2.748,.093,t,metal);
      quad(u,1.399,z-.007,w/6-.038,2.663,'#514039','茶色玻璃',PI);
      for(let y of [.09,2.697])box(u,y,z-.069,w/6,.097,.084,t,metal);
      const a=x+s*(2*w/6+(j-.5)*.132);
      box(a,1.173,z-.158,.033,.85,.04,t,metal);
      for(const y of [.828,1.516])box(a,y,z-.112,.04,.04,.101,t,metal);
    }
  }
}
// Side entries lead to the two downstage aisles. The auditorium is enclosed
// across both storeys, so walking upstairs never reaches its sloped roof.
function foyer(){
  room(1,'阶梯报告厅门厅');
  frame(64.941,.458,H,()=>{
    const z=3.639;
    for(let k of sides){
      const x=k*3.409;
      const w=5.382,trim='#201e24',cols=k>0?6:4;
      // Six doors on the left. To their right a four-light fixed
      // screen with two rails looks into the warm vestibule.
      if(k>0)glassEntry(x,z,w);
      else{
        block(x,z,w,.218);
        for(let j=0;j<=cols;j++){
          const a=x-w/2+j*w/cols;
          box(a,1.379,z-.049,.074,2.76,.104,trim,metal);
          if(j!==cols)quad(a+w/(2*cols),1.374,z,w/cols-.046,2.71,'#514039','茶色玻璃',PI)
        }
        for(let y of [.075,.895,1.836])box(x,y,z-.058,w,.058,.082,trim,metal);
      }
      // A separate wall behind the glass gives a recessed warm-toned
      // reveal under the clerestory. Leave the outside threshold free.
      const base=k>0?3.113:.044;
      box(x,(9.589+base)/2,z+.411,w,9.589-base,.085,'#50403b',flat);
      if(k<0){
        box(x,.261,z+.227,w,.193,.173,'#713630',wood);
        for(let j=0;j<4;j++)box(x-1.941+j*1.29,1.52,z+.359,.038,3,.029,'#a67a56',metal);
        for(let j=0;j<5;j++)box(x-2.112+j*1.046,2.47,z+.321,.167,.031,.054,'#ffedc7',lamp);
      }
      for(let j=0;j<4;j++){
        const u=x+(j-1.5)*w/4;
        box(u,7.53,z+.171,.046,.034,.34,'#fff4d7',lamp);
        box(u+.35,5.721,z+.188,.038,.042,.37,'#f9ebd5',lamp);
      }
      for(let i=-2;i<=2;i++){
        const u=x+i*w/4;
        box(u,3.389,z-.049,.064,1.391,.124,trim,metal);
        box(u,7.381,z-.049,.082,4.216,.122,trim,metal);
        if(i===2)continue;
        quad(u+w/8,3.372,z,w/4-.056,1.321,'#49322a','茶色玻璃',PI);
        quad(u+w/8,7.39,z,w/4-.056,4.195,'#463532','茶色玻璃',PI);
        box(u+w/8,6.998,z+.561,.087,.044,1.138,'#fff8ee',lamp);
        box(u+w/8,5.897,z+.65,.051,.031,1.219,'#fffaf2',lamp)
      }
      for(let y of [2.757,4.06,5.363,6.523])box(x,y,z-.065,w,.084,.119,trim,metal);
      box(x,4.708,z-.033,w,1.315,.726,cream,marble);
      box(x,4.013,z-.11,w,.119,.581,'#d2bda0',marble);
      if(k>0){
        // Suspend the exit sign from the transom. The outer approach is
        // above the foyer floor until the door threshold.
        for(const s of sides)box(x+s*.188,3.694,z-.127,.011,.581,.013,iron,metal);
        box(x,3.328,z-.149,.499,.163,.043,'#589478');
        label('出口',x,3.329,z-.177,.448,.159,PI,'#568e72',white);
      }
      if(k>0)beam(6.48,z,.458-eastWell.header,z,9.719,cream,.305,marble);
      else beam(-6.11,z,.458-T.entry,z,9.719,cream,.312,marble);
    }
    for(let x of [0,6.643])pier(x,z,9.719,x?1.211:1.506,.911);
    box(.113,9.61,z,13.515,.217,.397,cream,marble);
    for(let k of sides){
      box(k*.177,2.018,z-.479,.239,.118,.037,white);
      box(k*.179,.371,z-.483,.241,.118,.011,'#50ab85',lamp);
    }
    cylinder(-.768,.226,z-.425,.154,.451,black,17);
    cylinder(-.768,.453,z-.425,.16,.033,steel,17,metal);
    block(-.768,z-.425,.351,.328);
    zone('阶梯报告厅门厅',.131,.281,10.297,8.131);mark('报告厅门厅',.149,2.861);
    spot('foyer','阶梯报告厅门厅',-1.712,-2.134,PI,.042,'rptSETQTc',88);
    spot('eaststair','东厅木阶梯',.458-5.47,.648,-.482,.176,'',84)
  });
  frame(T.x,0,0,()=>{
    const front=T.entry;
    // The open leaves face the tall foyer and the west bypass. Their
    // short timber entrance passages meet the original downstage aisles.
    function doorway(x,t,turn){
      frame(x,t,turn,()=>{
        const z=0;
        box(0,6.112,z,2.372,6.88,.381,cream,marble);
        box(0,2.592,z,2.423,.242,.377,dark,wood);
        for(let s of sides){
          const u=s*1.099;
          solid(u,1.298,z,.123,2.599,.369,dark,wood);
          // A pair of open doors, with kickplates and pull handles.
          const v=u-s*.118;
          solid(v,1.218,z+.655,.09,2.426,1.004,'#905328',wood);
          box(v,1.775,z+.643,.109,.704,.28,'#3c2929',metal);
          box(v,.124,z+.643,.11,.152,.951,steel,metal);
          box(v-s*.101,1.201,z+1.035,.035,.471,.041,brass,metal);
        }
        label('报 告 厅',0,2.939,z-.222,1.093,.299,PI,dark,'#fbda9b');
        box(0,2.951,z-.207,1.167,.378,.026,brass,metal);
      })
    }
    doorway(T.east,front,0);
    doorway(-W,T.west,H);
    beam(-W,front,T.east-1.157,front,9.702,cream,.305,marble);
    beam(T.east+1.157,front,W,front,9.702,cream,.304,marble);
    for(const k of sides){
      for(let j of [0,1]){
        box(k*7.545,2.122-j*1.781,front-.181,.36,.137,.052,j?'#56a78f':'#fbfafa',j?lamp:flat)
      }
    }
    block(-1.055,(front+T.front)/2,17.202,T.front-front);
    zone('报告厅东入口',9.128,7.589,8.292,6.965)
  })
}
function stage(){
  const h=T.stage,end=T.stairEnd,start=T.stairStart,d=T.apron-T.front,mid=(T.apron+T.front)*.5;
  box(0,h*.5,mid,2*start,h,d,'#9b4a24',wood);
  plane(0,h+.006,mid,2*start,d,'#db834f',boards);
  // Panelled stage lip with inlaid vents and steps at both ends.
  for(let j=0;j<24;j++){
    const x=(j-11.5)*start/12;
    box(x,h*.5,T.apron-.044,.636,h,.089,j%2?'#a2562d':'#9b4921',wood);
  }
  box(0,h-.024,T.apron+.007,start*2,.043,.026,'#f0b678',metal);
  block(0,T.apron,2*end+.034,.077);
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
    const returnStart=s>0?T.front+1.728:T.front;
    const returnEnd=T.apron-dz-.349;
    solid(s*(start+.799),4.497,(returnStart+returnEnd)*.5,1.598,8.99,returnEnd-returnStart,warm,wood);
    if(s>0)beam(start,T.front,start,returnStart,8.99,warm,.107,wood);
    for(let j=0;j<3;j++)box(s*(start+.746),2.355+j*2.874,T.apron-dz+.007,1.438,2.853,.031,'#996239',wood);
    box(s*(start+.428),3.354,T.apron-dz+.029,.919,1.77,.054,'#8f5833',textile);
    for(let [x,y,z] of [[s*7.105,h+1.284,T.apron-1.577],[s*3.617,h+.166,T.apron-.535]]){
      const main=abs(x)>5;
      const w=main?.513:.681,r=main?2.565:.342,l=main?.633:.466;
      solid(x,y,z,w,r,l,blackout);
      quad(x,y,z+l*.5+.009,w-.035,r-.036,'#2e2b2c',textile);
      quad(x,y-r*.409,z+l*.5+.02,.079,.032,steel,metal)
    }
    for(let i=0;i<2;i++){
      const x=s*(4.263+i*.419);
      pipe([x,8.093,T.apron-1.027],[x,9.761,T.apron-1.027],.018,iron);
    }
  }
  // Main LED wall, full-width valance, dark green legs and side masking.
  box(0,4.319,T.front+.401,12.051,6.377,.368,blackout);
  print('audience',0,4.337,T.front+.595,11.731,6.073,0,white,lamp);
  block(0,T.front+.465,12.228,.391);
  box(0,1.119,T.front+.748,12.221,.243,.443,'#614b49',textile);
  block(0,T.front+.82,12.246,.322);
  box(0,8.965,T.apron-1.497,17.987,2.531,.537,warm,wood);
  box(0,8.721,T.apron-1.215,16.011,.923,.076,blackout);
  label('山 东 科 技 大 学   ·   图 书 信 息 中 心',0,8.708,T.apron-1.162,12.884,.59,0,'#181616','#ed6742');
  box(0,7.573,T.apron-1.699,15.211,.463,.299,'#142822',textile);
  for(let j=-75;j<=75;j++)box(j*.098,7.584,T.apron-1.521,.048,.409,.071,j%2?'#214036':'#123128',textile);
  for(let s of sides)for(let j=0;j<4;j++){
    const x=s*(6.054+.368*j),z=T.front+.739+(d-2.636)*j/3,w=.523;
    block(x,z,w,.951);
    for(let k=0;k<18;k++){
      const p=j===3?'#5f0c21':'#163329',sh=j===3?'#300916':'#101b18';
      const u=x+s*w*((k%9)/8-.5),v=z+Math.floor(k/9)*.475-.259+sin(k*2.847)*.093;
      cylinder(u,4.199+.048*cos(k*2.12),v,.097,6.294,k%3?p:sh,8,textile,.115)
    }
  }
  frame(-5.081,T.apron-2.079,0,()=>{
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
  for(let x of [-3.218,-1.572,0,1.572,3.218])box(x,h+.009,T.apron-2.005,.331,.008,.15,'#62493e',metal);
  for(let j=0;j<2;j++){
    const z=j?T.apron+.015:T.front+1.15;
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
  const felt='#aa1e31';
  for(let k of sides){
    box(k*.232,.063,.056,.054,.116,.261,'#302226',metal);
    box(k*.232,.341,.031,.034,.553,.229,'#c2beba',metal);
    box(k*.232,.303,-.146,.045,.572,.054,'#c9c6c1',metal);
    box(k*.232,.091,.043,.056,.076,.386,alum,metal);
    box(k*.23,.53,.056,.032,.332,.352,felt,textile);
    rounded(k*.229,.66,.013,.049,.044,.422,.022,'#7c3921',wood,2);
  }
  padSeat(0,.411,-.01,.428,.127,.403,'#b61e32',{r:.062,edge:.031,n:2,welt:false,mode:1});
  backPad(0,.395,.191,.457,.612,.113,.083,'#c72539',textile,.029,7);
  backPad(0,.44,.267,.458,.534,.031,.07,'#995839',wood,.03,7);
  for(const s of sides){
    pipe([s*.218,.467,.136],[s*.211,.952,.191],.0031,'#8e1927',textile,5);
    pipe([s*.213,.396,.041],[s*.236,.396,.041],.039,'#747476',metal,9);
    box(s*.233,.062,.193,.039,.019,.046,'#4e5055',metal)
  }
  box(0,.929,.317,.103,.035,.007,'#28242b',metal);
  for(const s of sides)box(s*.009,.929,.321,.007,.017,.002,brass,metal)
}
function auditorium(){
  const floorColor='#e3e5e7';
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
        seatPoint('报告厅座椅',x,z,0,y+1.199);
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
  // Low cheek walls and rails stop short of the clear cross aisle.
  for(let s of sides){
    const rise=rowBase(12),z=crossover+1.262;
    for(let t of sides){
      const x=s*(6.353+t*.637);
      box(x,rise+.491,z,.106,.976,.839,'#c89160',wood);
      box(x,rise+.97,z,.131,.065,.848,'#efc692',wood);
      for(let d of sides)pipe([x,rise+.984,z+d*.349],[x,rise+1.338+d*.074,z+d*.349],.017,steel,metal);
      pipe([x,rise+1.248,z-.413],[x,rise+1.428,z+.428],.043,'#85401f',wood);
      block(x,z,.114,.846)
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
    const lead=T.west+1.171;
    if(s<0){
      beam(u,T.entry,u,T.west-1.171,height,warm,.142,wood);
      beam(u,lead,u,T.back,height,warm,.142,wood)
    }else beam(u,T.entry,u,T.back,height,warm,.142,wood);
    const bay=(T.back-lead)/9;
    for(let j=0;j<10;j++){
      if(!j&&s<0)continue;
      const z=j?lead+(j-.5)*bay:(T.entry+lead)/2;
      const len=j?bay:lead-T.entry;
      box(u-s*.11,5.093,z,.147,10.191,len-.002,j<3?'#af7853':'#cfb493',wood);
      if(j>=3){
        for(let k=0;k<12;k++)box(u-s*.191,1.04+.683*k,z,.019,.674,bay-.028,'#d5b792',textile);
        box(u-s*.232,6.954,z,.087,1.513,bay-.023,'#e4c39d',wood);
        box(u-s*.282,6.118,z,.07,.151,bay-.012,'#b6916b',wood);
        box(u-s*.354,8.817,z,.238,.243,bay+.008,'#aa8b69',wood);
        for(let n=0;n<19;n++)box(u-s*.281,6.315+.067*n,z,.015,.008,bay-.033,'#bda082');
      }
    }
    for(let v of [rowZ(3)+.214,rowZ(9)+.215,rowZ(17)+.151,35.272]){
      box(u-s*.396,4.857,v,.538,9.702,.892,v===rowZ(9)+.215?'#e2ba91':'#ac714c',wood);
      for(let k of sides)box(u-s*.672,5.298,v+k*.426,.024,7.507,.062,'#8e5e3e');
      box(u-s*.386,9.14,v,.725,.194,.961,'#d3ad89',wood);
      box(u-s*.521,9.034,v,.358,.081,.652,'#ffe9ce',lamp)
    }
    const floor=rowBase(11),exit=crossover+.095;
    box(u-s*.229,floor+1.281,exit,.075,2.551,1.962,'#8e7056',wood);
    for(let k of sides){
      box(u-s*.281,floor+1.256,exit+.438*k,.051,2.473,.861,'#d4b58f',wood);
      box(u-s*.316,floor+1.072,exit+.066*k,.041,.281,.035,steel,metal);
    }
    box(u-s*.238,floor+2.751,exit,.084,.191,.582,'#58a081',lamp);
    box(u-s*.234,4.055,rowZ(8),.139,.93,.682,'#854422',wood);
    print('fire-case',u-s*.311,4.055,rowZ(8),.636,.859,-s*H);
    frame(s*(W-1.183),T.start+.186,-s*H+s*.623,()=>{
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
      instance('speaker',u,9.481-i*.279,T.apron+.036+i*.057,0,()=>{
        box(0,0,0,.593,.266,.478,blackout);
        quad(0,0,.241,.582,.239,'#28282a',textile)
      })
    }
  }
  backWall();fanCeiling();timberLip();
}
// Both the plan and the section are curved. Vary the sag of the front
// edge along each bay, with narrow horizontal slots between acoustic sails.
// See the oblique and stage views on the school's 2398 and 2529 pages.
function fanCeiling(){
  const divisions=48,edge=[T.entry,T.apron-.671,T.start+.572,rowZ(5),rowZ(10),rowZ(14),rowZ(18)+.576,T.back+.241];
  const sag=[0,.75,1.532,1.851,1.703,1.493,1.302,0];
  const y0=[10.028,9.726,9.352,9.21,9.228,9.267,9.358];
  const bound=(i,t)=>edge[i]+sag[i]*(1-t*t);
  for(let i=0;i<7;i++){
    // Each stepped joint has a deep reveal and a real return up to the lid.
    const blue=i===4||i===5;
    const gap=blue?1.84:i===1?.761:i===2||i===3?.149:i===6?.172:0;
    const A=(x,u)=>{
      const t=x/W;
      return [x,y0[i]+.289*t*t-.123*sin(u*PI),bound(i,t)+gap+u*(bound(i+1,t)-bound(i,t)-gap)]
    }
    for(let j=0;j<divisions;j++){
      const a=(j*2/divisions-1)*W,b=((j+1)*2/divisions-1)*W;
      for(let k=0;k<5;k++){
        const l=k/5,h=(k+1)/5;
        face([A(a,l),A(b,l),A(b,h),A(a,h)],i===0?'#d9d0c4':'#e7deda',flat);
      }
      if(!i)continue;
      const at=x=>A(x,0);
      const B=(x,k)=>[x,at(x)[1]+k,at(x)[2]];
      const yPrev=x=>y0[i-1]+.289*(x/W)**2;
      const D=(x,k)=>[x,yPrev(x)+k,at(x)[2]-gap];
      face([B(a,0),B(b,0),B(b,.72),B(a,.72)],blue?'#90d4e9':'#ddcec3',blue?lamp:flat);
      face([B(a,.719),B(b,.719),D(b,.72),D(a,.72)],blue?'#badbe7':'#363138',blue?lamp:flat);
      face([D(a,.721),D(b,.721),D(b,0),D(a,0)],blue?'#d0e0e4':'#dccfc1',flat);
      face([B(a,0),B(b,0),B(b,.048),B(a,.048)],'#f1e6db');
      if(blue){
        face([D(a,-.53),D(b,-.53),D(b,.05),D(a,.05)],'#e0d2c8');
        face([D(a,-.53),D(b,-.53),B(b,.053),B(a,.053)],'#c0eafd',lamp);
        const L=(x,d)=>[x,at(x)[1]+.061,at(x)[2]-d];
        face([L(a,0),L(b,0),L(b,.162),L(a,.162)],'#f4e6dc');
        face([L(a,.162),L(b,.162),L(b,.181),L(a,.181)],'#e9fdff',lamp);
      }
    }
    // Keep the beams over the apron free for theatre rigging.
    if(!i)continue;
    const count=i===2||i===1?3:i===4||i===5?1:2;
    for(let r=0;r<count;r++)for(let j=-6;j<=6;j++){
      const u=(r+.5)/count;
      const x=j*(1.70+.043*i+.022*u);
      const [,y,z]=A(x,u);
      const vent=(i===2||i===3)&&r===1&&j%3===0;
      instance(vent?'fanVent':'fanSpot',x,y-.023,z,0,()=>{
        if(!vent){
          cylinder(0,.019,0,.103,.063,'#ccbfb7',12,metal);
          cylinder(0,-.014,0,.072,.017,'#ffffff',12,lamp);
        }else{
          cylinder(0,.021,0,.245,.071,'#504e52',16,metal);
          for(let k=0;k<4;k++)cylinder(0,-.016-k*.013,0,.241-k*.058,.02,k%2?'#8e8786':'#cac3b5',16,metal)
        }
      });
      if(!r&&Math.abs(j)===6){
        box(x,y-.041,z+.791,.625,.061,.416,'#564e4f');
        for(let t=-4;t<=4;t++)box(x+.063*t,y-.078,z+.79,.018,.016,.387,'#b9b1a8')
      }
    }
  }
}
function backWall(){
  const z=T.back-.121,h=rowBase(23);
  beam(-W,T.back,W,T.back,height,'#d4b795',.193,wood);
  box(0,h+1.853,z,3.633,1.469,.173,'#413131',wood);
  for(let j=-2;j<=2;j++)quad(j*.696,h+1.903,z-.093,.641,1.227,'#7e96be',lamp,PI);
  box(0,h+1.195,z-.112,3.689,.073,.221,'#59493d',wood);
  for(let i=-1;i<=1;i++)for(let s of sides){
    const x=s*(5.391+i*1.969),w=i===0?1.558:1.118;
    const Hh=i===0?2.686:2.399;
    box(x,h+Hh*.5,z,w+.143,Hh,.093,'#774c34',wood);
    for(let k of sides){
      box(x+k*w*.247,h+Hh/2,z-.068,w*.484,Hh-.061,.069,'#a3643b',wood);
      box(x+k*.081,h+1.186,z-.134,.029,.269,.05,'#d9bc72',metal);
    }
    if(i===0){
      box(x,h+2.938,z-.057,.577,.189,.057,'#399571',lamp);
      box(x,h+2.939,z-.09,.312,.032,.017,white,lamp)
    }
  }
  for(let s of sides){
    const x=10.983*s;
    box(x,h+2.498,z,1.248,1.791,.112,'#a8abae',metal);
    for(let j=-8;j<9;j++)box(x,h+2.494+.091*j,z-.063,1.106,.049,.04,'#777a84',metal)
  }
}
function timberLip(){
  const z=T.start-.699,w=9.992;
  const p=(j,y,d)=>[j*w*.125,y,z-.016*j*j+d];
  for(let k=-4;k<4;k++){
    for(let d of [-.148,.163])face([p(k,0,d),p(k+1,0,d),p(k+1,1.014,d),p(k,1.014,d)],k%2?'#8b351c':'#983d22',wood);
    face([p(k,1.014,-.148),p(k,1.014,.163),p(k+1,1.014,.163),p(k+1,1.014,-.148)],'#b7693c',wood);
    face([p(k,.921,-.152),p(k+1,.921,-.152),p(k+1,.996,-.152),p(k,.996,-.152)],'#a4532b',wood);
    const [x,,v]=p(k+.5,0,0);
    block(x,v,1.25,.43)
  }
  for(let k=-4;k<4;k++){
    face([p(k,.003,-.204),p(k+1,.003,-.204),p(k+1,.089,-.204),p(k,.089,-.204)],'#c57842',wood);
    if(k%2===0&&k>-4)box(...p(k,.526,-.158),.024,.926,.024,'#763620',wood)
  }
  for(let s of sides)face([p(4*s,0,-.148),p(4*s,1.014,-.148),p(4*s,1.014,.163),p(4*s,0,.163)],'#73351b',wood)
}
export function lectureHall(){
  fittings();foyer();
  room(1,'千人报告厅');
  frame(T.x,0,0,()=>{
    beam(-9.634,T.front,T.stairStart,T.front,height,'#a56746',.193,wood);
    for(let s of sides){
      beam(s*9.634,s>0?T.front+1.673:T.front,s*9.634,T.apron-1.274,8.999,warm,.144,wood);
      box(s*11.594,6.475,T.front,4.014,7.851,.247,warm,wood);
      if(s>0)box(8.566,6.475,T.front,2.118,7.851,.247,warm,wood);
      const zp=T.apron+.237;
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
      beam(s*8.993,T.apron-1.376,s*10.053,T.apron-1.376,height,warm,.183,wood);
      beam(s*9.949,T.apron-1.376,s*9.949,zp,height,warm,.187,wood);
      box(s*8.229,9.572,T.apron-1.908,1.587,1.294,1.157,warm,wood);
      box(s*9.461,6.467,zp-.46,.956,7.768,.193,warm,wood);
      box(s*9.58,9.711,zp-1.027,.571,1.079,1.143,warm,wood);
    }
    stage();auditorium();
    zone('千人报告厅',0,(T.front+T.back)/2,T.w,T.back-T.front);mark('千人报告厅',.296,rowZ(6));
    spot('auditorium','千人报告厅',.012,crossover+.274,0,.021,'',65);
    spot('rostrum','报告厅舞台',-.042,T.front+1.814,PI,-.013,'',67);
    spot('audrear','报告厅后排',5.848,35.728,-.231,-.119,'',44);
  })
}
