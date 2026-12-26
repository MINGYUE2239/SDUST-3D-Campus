import {vessel,artRoom,lectureWall,archiveDoor,seminarLeaf} from './hall-cultural.mjs';
import {westWell as well,westService} from './hall-section.js';
import {mediaRooms} from './hall-media.mjs';
import {galleryArt,panelPhoto} from './hall-exhibits.mjs';
import {studyWindow,studyRoof,studyLounge} from './hall-study.mjs';
import {ripple,linear,pin} from './hall-ceilings.mjs';
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall,ceiling} from './hall-shell.mjs';
import {stack,standing,deskScreen,rounded,shrub,sofa,chair,screen,poster,mapBoard,table} from './hall-furniture.mjs';
import {westLobby,serviceLobby,leisure} from './hall-detail.mjs';
import {trolley} from './hall-reading.mjs';
import {lectureHall} from './hall-auditorium.mjs';
const {sin,cos}=Math;
function doorway(x,z,a,h,title,w=1.658,closed=false,glass=false){
  frame(x,z,a,()=>{
    const c=glass?'#465156':'#9f6336',mat=glass?metal:wood;
    box(0,(h+2.676)*.5,0,w+.265,h-2.676,.184,milk);
    box(0,2.564,0,w+.296,.283,.323,c,mat);
    box(0,.016,0,w+.158,.036,.472,'#595456',marble);
    for(const s of sides){
      const u=s*(w/2+.057);
      solid(u,1.215,0,.126,2.43,.328,c,mat);
      if(closed){
        box(s*(w*.25+.004),1.205,0,w*.5-.014,2.41,.104,c,mat);
        box(s*.093,1.058,.096,.032,.369,.042,'#cfb77f',metal);
        box(s*.245,1.665,.053,.197,.727,.025,'#252b34',metal);
        quad(s*.245,1.663,.071,.162,.694,'#56747c',pane)
      }
    }
    if(closed)block(0,0,w,.134);
    if(title){
      label(title,-w/2-.526,1.765,.113,.64,.242,0,'#f6f6f5','#1e408a');
      box(-w/2-.526,1.773,.092,.697,.292,.04,blue)
    }
    cylinder(0,2.419,.081,.072,.027,'#fff6dc',10,lamp);
  })
}
function zoneFront(name,x,z,angle,w,h,{closed=false,glass=false,opening=1.655,slide=false}={}){
  frame(x,z,angle,()=>{
    for(let s of sides){
      const a=opening/2+.119;
      if(glass)glassWall(a*s,0,w/2*s,0,h,0,slide);
      else beam(a*s,0,w/2*s,0,h,milk)
    }
    doorway(0,0,0,h,name,opening,closed,glass);
    if(!closed)plane(0,.051,0,opening-.05,.021,'#aaa290',metal);
    mark(name,0,-2.437)
  })
}
function carpet(x,z,w,d){
  plane(x,.011,z,w,d,'#cbc9c4',vinyl)
}
function studyWing(s,night){
  const f=1,h=clear(1),x=night?-47.015:s*54.947,z=-20.39;
  room(f,night?'24小时自习室':'24小时书屋');
  frame(x,z,0,()=>{
    studyRoof(night);
    plane(0,.012,night?-2.06:-1.193,night?11.731:27.576,night?28.233:30.119,'#b6b5b4',vinyl);
    const name=night?'24小时自习室':'24小时书屋';
    zoneFront(name,0,night?12.231:13.947,0,night?11.832:27.842,h,{glass:true,opening:2.484});
    zone(name,0,night?-2.03:-1.022,night?11.855:27.721,night?28.31:29.9);
    for(let k of sides){
      if(k*s>0||night)continue;
      beam(k*13.918,-8.877,k*13.918,night?12.231:13.873,h);
    }
    if(night){
      // The observed row of carrels fits between the writing wall and glass.
      for(let X of [-1.972,1.972])
        for(let j=0;j<7;j++)table(X,10.117-3.533*j,0,'study');
      beam(-4.191,-12.211,-4.191,12.173,h,'#dad6d3',.138);
      for(let j=0;j<108;j++)box(-4.112,1.788,12.043-.224*j,.011,3.536,.008,'#c9c4bf');
      studyWindow();
      beam(-5.938,-16.153,-5.938,12.27,h,'#e2d8cb',.143,wood);
      beam(5.89,-9.126,5.89,12.23,h);
      beam(-5.867,-12.211,-4.191,-12.211,h);
      print('study-wall',-4.096,2.307,2.105,16.687,1.814,H);
      for(let [u,v,j] of [[1.063,10.454,4],[1.119,10.201,2],[1.431,10.358,1]]){
        for(let k=0;k<j;k++){
          let a=.137*sin(k*9+j),y=.765+.028*k;
          box(u,y+.014,v,.191,.026,.235,'#ebe8d8',flat,a);
          box(u,y+.027,v,.198,.005,.24,['#82a3d4','#b3c3cc','#967b5e','#84b7ca'][k],flat,a);
          box(u,y+.031,v,.156,.002,.102,'#e0dfcc',flat,a)
        }
      }
      spot('allnight',name,.043,11.925,0,-.072,'CsANlF81A',72);
    }else studyLounge(name,h)
  })
}
function lowerCentre(){
  const h=clear(1);
  room(1,'一层公共区');
  for(let k of sides){
    for(let x of [7.994,15.781,24.164,32.04])for(let z of [-16.106,-7.43,7.68,16.718,25.268]){
      if(z>23||z===-16.106||z===16.718||z===-7.43&&(x>18||x===7.994&&k===1))continue;
      pier(k*x,z,h,.889)
    }
    // Opaque service enclosures; no layouts or systems behind closed doors.
    for(const z of [15.963,-15.36]){
      const x=k*28.27,w=z>0?18.8:19.96;
      const Z=z>0?7.087:10.294;
      solid(x,h/2,z,w,h,Z*2,'#eae5db');
      box(x,.065,z,w+.04,.13,Z*2+.041,grey,metal);
      const side=z>0?PI:0;
      for(const u of [-4.32,4.32])doorway(x+u,z>0?z-Z-.127:z+Z+.127,side,h,'',1.49,true);
    }
    for(let z of [-12.483,13.479])for(let x of [5.55,12.296])sofa(x*k,z,z<0?0:PI,'#548092',3);
    for(let i=k===1?1:0;i<3;i++)sofa(k*11.509,(i-1)*3.823,-k*H,'#607477');
    for(let z of k===1?[9.721]:[-9.912,9.721])shrub(k*12.8,z,1.307)
  }
  for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)table(i*4.145,18.914+4.23*j,0,'study');
  beam(-17.905,16.818,-3.379,16.818,h);beam(3.379,16.818,17.905,16.818,h);
  glassWall(-8.601,-4.583,-8.601,5.295,h,7,true);
  for(const k of sides)for(let i=k===1?2:0;i<4;i++)sofa(k*4.873,-4.109+i*2.811,k*H,'#7d9994',3);
  frame(westService.x,westService.z,0,serviceLobby);
  westLobby();
  frame(0,well.center,0,()=>{
    spot('woodstair','西厅木阶梯',-63.861,-.366,H+.002,-.016,'Iv8Csa7ho',91);
  });
  // After turning out of the passage right of the steps, a continuous
  // aisle passes the south face of the stair to the central hall.
  ceiling(-68.94,well.south,-41,36.78,h,'square',3.43);
  ceiling(well.start,westService.wall,-41,well.north,h,'square',3.134);
  for(let k=0;k<6;k++){
    for(let i=0;i<2;i++)stack(-66.67+1.916*k,18.07+i*8.621,7,H,i+k);
    if(k<5)for(let i=0;i<4;i++)table(-54.685+3.655*i,15.836+4.397*k,0,'study')
  }
  zoneFront('自习区',-54.948,13.437,PI,27.86,h,{glass:true,opening:2.411});
  carpet(-54.96,24.85,27.632,22.575)
}
export function levelOne(){
  studyWing(-1,true);studyWing(1,false);lectureHall();lowerCentre()
}

function secondShowcase(){
  const h=clear(2);
  room(2,'山科之窗');
  ripple(0,-25.211,3.583,21.354,9.808);
  for(let x=-9.52;x<10.2;x+=2.42)linear(x,-23.571,3.536,1.064,.136,H);
  zone('山科之窗',0,-24.012,28.987,15.221);
  // The far edge and the skirting of this 5 + 4 array are both visible.
  // The monitor contents are local campus views, not copied event photos.
  beam(-10.423,-30.211,10.423,-30.211,h,'#f4f2ee');
  print('school-band',.06,1.434,-30.113,16.521,2.729);
  box(0,3.808,-30.006,20.761,.562,.531,milk);
  box(0,3.512,-30.066,20.513,.047,.159,'#ffe1ac',lamp);
  box(0,3.477,-30.077,20.513,.023,.047,'#fff0be',lamp);
  const a=[[-1.78,2.665],[-.395,2.477],[1.084,2.602],[2.532,2.487],[3.884,2.663],
    [-1.184,1.386],[.444,1.464],[1.779,1.462],[3.346,1.384]];
  for(let [i,[x,y]] of a.entries()){
    const big=[2,5,8].includes(i);
    panelPhoto(x,y,-30.005,big?1.221:.96,big?.734:.591,'campus'+[0,1,2,4,3,6,5,7,8][i])
  }
  screen(-3.938,2.08,-30.041,1.825,0,'projector');
  for(let [x,y,w] of [[.51,3.382,.11],[1.051,3.231,.18],[1.399,3.392,.065],[1.756,3.246,.055],[2.194,3.427,.068],[3.254,3.38,.101],[3.492,3.071,.122],[3.841,3.291,.201],[4.726,3.091,.093],[4.808,2.65,.106]]){
    quad(x,y,-30.094,w,w,x%1>.45?'#7694c7':'#b3c9df')
  }
  box(0,.46,-30.092,5.365,.206,.08,'#a1b3cc');
  label('SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',0,.49,-30.034,5.281,.216,0,'#a2b7d6','#f1ece7');
  box(0,.243,-30.074,.359,.139,.079,'#57896c',metal);
  label('↤  出口  ↦',0,.243,-30.029,.338,.125,0,'#438752','#efffe8');
  box(0,.053,-30.099,20.772,.091,.092,'#c7bca8',marble);
  mark('山科之窗',.82,-27.36);
  for(let s of sides){
    sofa(s*6.716,-22.286,PI,'#4b727b');shrub(s*8.631,-22.329);
    pier(s*11.914,-23.03,h);
    mapBoard(2,s*11.914,-22.402)
  }
  for(let j=-2;j<=2;j++)panelPhoto(j*2.954,1.849,-14.709,1.374,.931,'campus'+(j+12),PI);
  spot('window','山科之窗',.195,-25.686,-.021,.028,'isIzArVCx',76);
}
export function levelTwo(){
  const f=2,h=clear(f);
  room(f,'二层公共区');
  for(let s of sides){
    ceiling(s>0?41:-68.94,-36.78,s>0?68.94:-41,s>0?-4:well.north,h,'white',3.143);
    // Keep upper study lights out of the double-height theatre.
    if(s<0)ceiling(-68.94,well.south,-41,36.78,h,'white',3.143);
    else ceiling(41,4,68.94,5.29,h,'white',3.143);
    for(let i=0;i<3;i++)pier(s*(25.789+i*8.322),-13.84,h);
    for(let i of sides)for(let t=0;t<3;t++)if(!(s>0&&i>0&&t>0))sofa(s*34.291,i*(2.888+t*3.587),-s*H,'#6b777a',3);
    mapBoard(2,s*34.111,-13.208);
    for(let j=0;j<3;j++){
      for(let i=0;i<3;i++){
        stack(s*(19.177+j*6.397),-20.139-i*4.011,5,0,i+j);
      }
    }
    for(let j=0;j<4;j++)for(let i=0;i<2;i++)table(s*(36.689+i*3.696),-14.319-j*4.201,0,'study');
    for(let j=0;j<6;j++)for(let i=0;i<2;i++)stack(s*(48.571+j*3.142),-29.728+i*6.139,5,H,i+j);
    for(let j=0;j<5;j++)table(s*(48.72+j*4.286),-34.356,0,'study')
  }
  galleryArt();mediaRooms();
  room(2,'二层连廊');
  for(let i=0;i<5;i++)table(-64+i*4.474,33.345,0,'study');
  for(let j=0;j<5;j++)table(-43.08,11.46+j*3.534,0,'study');
  for(let j=0;j<5;j++)for(let i=0;i<4;i++)if(i>=2||j<4)table(-36.98+i*4.787,8.708+j*4.311,0,'study');
  for(let j=0;j<2;j++)sofa(39.182,5.973+j*3.321,-H,'#67928f');
  for(let i=-2;i<=2;i++)sofa(-29.414,i*3.101,H,'#657772');
  for(let i=0;i<3;i++)for(let k of sides)table(k*26.191,-5.621+i*4.681,0,'meet');
  secondShowcase()
}

function gallery(){
  const h=clear(3);room(3,'艺术大厅');
  frame(54.527,-17.084,0,()=>{
    artRoom();
    zone('艺术大厅',0,-.126,8.91,26.771);mark('艺术大厅',0,1.468);
    spot('art','艺术大厅',.013,5.013,0,-.043,'NQXL1gUdF',76);
    for(let k of sides)for(let i=0;i<6;i++){
      table(k>0?9.433:-8.965,9.617-i*4.526,0,'study');
      if(i%2)poster(k*4.676,1.783,9.591-i*4.526,1.555,.992,'poster'+i,k*H)
    }
  });
  room(3,'红色文化讲习');
  zoneFront('红色文化讲习',54.858,7.141,PI,27.668,h,{opening:3.378});
  frame(54.901,21.754,PI,()=>{
    lectureWall();
    solid(-10.312,.558,-6.861,1.143,1.116,.736,'#813d2c',wood);
    box(-10.312,1.118,-6.861,1.297,.068,.81,'#633224',wood);
    for(let k=0;k<10;k++)box(-10.776+k*.104,.583,-6.478,.031,.961,.052,'#904d36',wood);
    beam(-12.176,-13.578,12.176,-13.578,h,'#ae242b',.249);
    for(let i=0;i<8;i++)if(i!==3&&i!==4)poster((i-3.5)*2.917,1.789,14.469,1.364,1.066,'poster'+i%6,PI);
    beam(-12.867,10.919,-12.867,-13.802,h,'#b82a37',.29);
    box(-12.519,1.789,6.477,.443,3.578,.731,'#c32636');
    box(-12.624,.419,-.363,.247,.803,12.954,'#f0ece2');
    box(-12.633,1.774,8.843,.212,3.472,3.503,'#52443c');
    for(let j=0;j<36;j++)box(-12.508,1.768,7.15+j*.097,.081,3.454,.041,'#93826d',wood);
    for(let i=-20;i<=20;i++)box(i*.611,h-.087,-.27,.016,.021,26.677,'#a9a49e',metal);
    for(let i=-21;i<=21;i++)box(0,h-.087,i*.611,24.471,.017,.016,'#9d9994',metal);
    for(let i=0;i<10;i++)for(let t=0;t<8;t++){
      const u=-11.008+i*2.421,v=-11.707+t*3.285;
      plane(u,h-.139,v,.291,1.202,'#fffef9',lamp,true);
      if(i%3===0&&t%2===0)box(u+.731,h-.114,v,.248,.021,1.037,'#333538',metal)
    }
    for(let j=0;j<6;j++)poster(13.619,1.617,-9.741+j*3.79,1.911,1.25,'poster'+j,-H);
    zone('红色文化讲习',0,0,27.792,29.633);mark('红色文化讲习',0,0);
    spot('red','红色文化讲习',-9.928,10.818,.093,-.052,'OiRWNA0IH',81)
  })
}
function discussion(){
  const h=clear(3);
  room(3,'研讨学习空间');
  for(let j=0;j<4;j++){
    const name='研讨间 '+(8-j);
    const x=-44.961-j*6.532;
    frame(x,-13.511,0,()=>{
      // Three butt-jointed panes, a pivot leaf and a wide horizontal
      // name strip. The cyan panel and frosted glass sit behind the front.
      const bronze='#473f45',hh=3.018;
      glassWall(-3.261,0,-2.405,0,hh,1);
      glassWall(-1.12,0,3.261,0,hh,1);
      box(-1.771,2.491,0,1.356,.087,.105,bronze,metal);
      quad(-1.761,2.745,0,1.224,.419,'#9bb0b9',pane);
      for(const u of [-2.411,-1.132,3.244]){
        box(u,1.508,.029,.146,3.016,.096,bronze,metal);
        box(u-.051,1.505,.081,.015,3.011,.015,'#97898c',metal)
      }
      for(const u of [.322,1.777])box(u,1.506,.018,.009,2.921,.009,'#b5c4c6',metal);
      box(.007,hh-.018,.011,6.522,.115,.145,bronze,metal);
      box(0,3.278,-.014,6.532,.495,.223,'#d9d5ce');
      box(0,3.334,.107,6.532,.199,.077,'#4e4343',metal);
      label('研讨室 '+(8-j),-2.168,3.334,.153,1.066,.181,0,'#473f45','#fffaf4');
      for(let v of [-1,1])box(0,3.335+v*.111,.135,6.528,.016,.062,'#bcb1aa',metal);
      // A baffle ceiling on the corridor side, and square light panels inside.
      box(0,3.455,1.233,6.522,.062,2.334,'#282526');
      for(let t=-13;t<=13;t++)box(t*.242,3.401,1.239,.043,.091,2.374,'#9c7151',wood);
      for(let t of sides)plane(t*1.743,3.334,1.226,.092,1.522,'#fff9eb',lamp,true);
      for(let t=0;t<3;t++)for(let v of sides)plane(v*1.333,3.436,-1.364-t*2.607,.167,1.232,'#ffffff',lamp,true);
      box(3.142,1.982,-4.181,.031,1.919,8.094,'#7099a6');
      for(let u=0;u<8;u++)box(3.123,1.982,-.586-u*1.012,.012,1.919,.006,'#91b6bc');
      box(0,1.956,-8.203,4.041,2.212,.096,'#687884',metal);
      for(let i=-2;i<=2;i++)quad(i*.797,1.956,-8.145,.773,2.147,'#485461',flat);
      box(-2.783,1.34,-.06,.73,2.521,.015,'#bac7c8');
      // The large number on the glass is visible independently of the fascia.
      label('Seminar',-.509,1.769,.094,.462,.096,0,'#adc3ca','#397d75');
      label('Room',-.477,1.656,.094,.372,.096,0,'#adbfc6','#c08a5f');
      if(!j){
        for(const [y,r] of [[1.831,.068],[1.671,.082]])for(let i=0;i<20;i++){
          const p=t=>[-.157+r*Math.cos(t*PI/10),y+r*Math.sin(t*PI/10),.099];
          pipe(p(i),p(i+1),.029,'#2496c9',flat,5)
        }
      }else label(String(8-j),-.141,1.767,.099,.232,.328,0,'#aac4ce','#138eb5');
      instance('swing:-1:.554:seminar',-2.322,.027,.015,0,seminarLeaf);
      block(-2.372,-.542,.126,1.094);
      mark(name,-1.739,-.65);
      beam(3.261,0,3.261,-8.328,h);
      beam(-3.26,-8.328,3.26,-8.328,h,'#d2e5eb');
      // Two tables aligned across the room as seen through the front.
      for(let z of [-3.453,-4.771]){
        solid(0,.747,z,3.058,.039,1.275,'#d8bc99',wood);
        for(let s of sides)for(let k of sides)box(s*1.438,.364,z+k*.541,.051,.732,.047,alum,metal);
        if(z===-3.453)for(let j=-1;j<=1;j++)for(let t of sides)chair(j*.883,-4.125+t*1.627,t===1?0:PI,'#d9dcda','sled');
        for(let t of sides)chair(t*1.834,z,t*H,'#dae1db','sled')
      }
      if(j===3)beam(-3.26,-8.328,-3.26,0,h);
      box(-3.09,1.778,-2.431,.131,1.141,2.047,black,metal);
      print('projector',-3.014,1.774,-2.431,1.949,1.036,H,'#929497');
      box(0,2.758,-8.136,.427,.15,.041,'#66af8d',lamp);
      for(let t of sides){
        box(2.633*t,3.346,-4.212,.852,.331,8.335,'#e5e4df');
        box(2.28*t,3.208,-4.212,.107,.086,8.21,'#fff2c8',lamp)
      }
      box(-1.003,1.492,.12,.162,.307,.114,'#272d31',metal);
      quad(-1.003,1.544,.181,.118,.099,'#3f5158',metal);
      // Centre the seminar table under the lights, clear of the hinged door.
      if(j===0){
        spot('discuss','研讨学习空间',.885,3.94,.011,-.026,'LJ057RbxK',69);
        mark('研讨学习',0,-.59)
      }
    })
  }
  // Clear return glazing continues beyond the first room.
  glassWall(-41.699,-13.511,-38.573,-13.511,3.038,1);
  beam(-41.699,-13.511,-38.573,-13.511,h-3.038,milk,.124,flat,3.038);
  box(-40.113,3.328,-13.406,3.161,.198,.08,'#4e4343',metal);
  zone('研讨学习空间',-54.836,-17.219,27.537,9.855);
  beam(-67.83,-13.5,-67.83,-21.837,h);
  for(let j=0;j<4;j++)for(let i=0;i<6;i++)table(-65.476+4.449*i,-24.224-j*3.408,0,'study');
  frame(0,3.304,0,leisure)
}
function levelThreeMain(){
  const h=clear(3);
  room(3,'三层借阅区');
  for(let s of sides){
    ceiling(s>0?20.25:-31.04,N,s>0?31.04:-20.25,S,h,'slats',3.13);
    ceiling(s>0?41:-68.94,-36.78,s>0?68.94:-41,s>0?-4:well.north,h,'square',3.132);
    if(s>0)ceiling(41,4,68.94,36.78,h,'white',3.199);
    else{
       ceiling(-68.94,well.south,-41,16.65,h,'louvers',2.61,true);
       ceiling(-68.94,16.65,-41,36.78,h,'square',2.907)
    }
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)if(i||j===2)stack(s*(8.942+i*4.856),-21.922-3.441*j,4,0,i+j);
    for(let j=0;j<5;j++)table(s*35.278,-24.573+j*4.596,0,'study');
    for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(j||i<2)table(s*(11.384+i*3.762),11.766+j*3.894,0,'study');
  }
  room(3,'档案馆门厅');
  frame(0,20.02,PI,()=>{
    for(let s of sides)beam(s*.858,0,s*7.918,0,h);
    archiveDoor();
  });
  mark('档案馆',0,19.508);
  for(let s of sides){
    beam(s*7.903,20.02,s*7.903,29.379,h);
    for(let j=0;j<2;j++){
      const x=s*(2.632+j*2.295);
      box(x,2.626,19.911,1.836,.778,.129,iron,metal);
      for(let k of sides){
        box(x+k*.443,2.627,19.828,.823,.648,.053,'#363e4a',metal);
        box(x+k*.443,2.627,19.791,.716,.557,.031,'#3e4857',pane);
        box(x+k*.409,2.732,19.761,.31,.034,.009,'#b9c5c5',metal,-.037);
        for(let t of sides)box(x+.445*k,2.626+.321*t,19.792,.811,.025,.07,'#161822',metal)
      }
    }
  }
  block(0,24.71,15.829,9.354);
  zone('档案馆门厅',0,17.11,15.839,5.664);
  spot('archive','档案馆门厅',-.354,15.803,PI,-.061,'IdVoDcLRg',71);
  room(3,'新书借阅区');
  for(let x of [21.819,28.629])stack(x,12.492,5,0,x>25?1:0,'high');
  for(let s of sides){
    const x=25.224+1.093*s;
    box(x,1.599,12.522,.039,3.177,.681,'#d7b28e',wood);
    box(x,1.581,12.919,.057,3.162,.163,'#d4ae87',wood);
    stack(25.213+s*4.37,20.681,5,H,s+2,'high');
    stack(25.213+s*4.37,25.563,5,H,s+1,'high');
    for(let j=0;j<3;j++)table(25.218+2.573*s,16.963+j*3.964,0,'study',2);
  }
  table(25.213,20.5,0,'study',2);
  box(25.236,3.421,17.841,9.723,.149,9.747,'#2b2924');
  for(let j=-19;j<=19;j++)box(25.23+j*.245,3.214,17.841,.066,.191,9.747,'#b98055',wood);
  for(let j=0;j<4;j++)for(let s of sides)linear(25.221+s*2.137,14.473+j*2.146,3.098,1.017,.18);
  for(let z of [25.51,28.121]){
    box(25.219,3.079,z,8.157,.319,.746,'#eee7df');
    box(25.219,2.891,z,7.821,.042,.051,'#ffebc4',lamp)
  }
  box(25.208,2.777,12.491,2.35,.833,.612,'#cea27a',wood);
  zone('新书借阅区',25.267,19.767,10.772,19.531);mark('新书借阅',25.411,16.126);
  box(25.214,3.337,12.489,11.613,.294,.617,'#dcd5c7');
  box(25.209,2.368,12.528,2.248,.024,.211,'#ffefcc',lamp);
  box(25.222,1.446,28.873,4.625,2.561,.146,'#d9cfbd',wood);
  panelPhoto(25.225,1.712,28.711,3.617,1.761,'campus9',PI);
  spot('new','新书借阅区',25.208,7.821,PI,-.031,'KMhaTBVCD',73);
  room(3,'西借阅区');
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)stack(-22.167-i*3.978,12.636+j*4.355,3,0,i+j);
  for(let i=0;i<2;i++)for(let j=0;j<4;j++)stack(-22.811-i*3.692,-8.166+j*3.97,3,0,i+j);
  for(let z of [-10.422,-6.49,-2.53,1.127])table(-34.758,z,0,'study');
  // The 3F aisle follows the atrium rail. A side-on row of open stacks
  // starts at each end of the cross aisle, with the maple cap toward it.
  for(let z of [5.452,.435,-3.271,-6.843,-10.496])stack(z>4?-30.708:-30.645,z,2,0,Math.round(11-z));
  for(let i=0;i<17;i++)box(-40.422+i*.605,3.378,-3.109,.003,.011,15.381,'#a7a39c',metal);
  for(let i=0;i<26;i++)box(-35.673,3.378,-10.659+i*.607,9.635,.011,.003,'#aba7a4',metal);
  // Western rail, white return and square light panels along the aisle.
  box(-36.551,3.411,-3.113,14.241,.056,15.393,'#e6e2df',soffit);
  for(let j=0;j<6;j++){
    const z=3.684-j*2.484;
    for(let x of [-40.361,-36.265,-33.617,-30.921]){
      box(x,3.362,z,.637,.044,.641,'#b6b4ae',metal);
      plane(x,3.337,z,.594,.596,white,lamp,true)
    }
    if(j%2===0)box(-32.397,3.359,z,.476,.081,.513,'#888784',metal)
  }
  for(let j=0;j<5;j++)table(j?-34.931:-34.291,j?4.768+j*3.742:3.908,0,'study');
  for(let j=0;j<5;j++)table(34.94,4.768+j*3.742,0,'study');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)table(25.176+j*3.526,-8.604+i*4.183,0,'study');
  mark('西借阅区',-32.613,.56);zone('西借阅区',-29.113,2.128,17.704,20.632);
  spot('westread','西借阅区',-32.485,6.73,-.025,-.067,'0xI75EKbG',65);
}
export function levelThree(){levelThreeMain();discussion();gallery();vessel()}
