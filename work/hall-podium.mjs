import {lowerPassages} from './hall-passages.mjs';
import {vessel,artRoom,lectureWall,archiveDoor,seminarLeaf} from './hall-cultural.mjs';
import {westWell as well,westService,eastWell} from './hall-section.js';
import {mediaRooms} from './hall-media.mjs';
import {panelPhoto} from './hall-exhibits.mjs';
import {groundReading} from './hall-study.mjs';
import {ripple,linear,pin} from './hall-ceilings.mjs';
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall,ceiling,westLids} from './hall-shell.mjs';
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
function lowerCentre(){
  const h=clear(1);
  room(1,'一层公共区');
  // The long transverse hall ends at the two stair courts. Scanned private
  // or unobserved rooms are represented only by their public-facing walls.
  for(const s of sides){
    beam(s*25.666,-13.158,s*25.666,-22.593,h);
    for(const x of [17.971,25.354])pier(s*x,-5.507,h,.929);
    solid(s*21.523,h/2,7.221,8.027,h,8.32,'#e8e4da');
    box(s*21.523,.061,7.221,8.062,.122,8.355,grey,metal);
    beam(s*17.461,-5.712,s*17.461,2.723,h);
    for(let j=0;j<2;j++)beam(s*17.455,2.738+j*10.137,s*25.571,2.738+j*10.137,h);
    beam(s*25.571,-5.65,s*25.571,2.748,h);
    for(let k=0;k<4;k++)box(s*25.455,1.982,3.323+k*2.482,.05,1.012,1.612,cream,wood);
    const x=s*30.817;
    for(const z of [-24.34,4.963,15.781])pier(x,z,h,.931);

  }
  // Long walls preserve the two clear corridors around the ground-floor
  // volumes. The unphotographed south central volume is not a reading room.
  solid(0,h/2,15.908,34.769,h,26.265,'#ede9e1');
  box(0,.058,2.744,34.764,.116,.058,grey,metal);
  solid(0,h/2,23.758,51.527,h,10.741,'#e3dfd9');
  for(const k of sides){
    for(const x of [31.174])sofa(k*x,-12.35,0,'#587486',3);
    for(let i=0;i<2;i++)shrub(k*(26.205+1.061*i),-10.803,1.047)
  }
  lowerPassages(doorway);
  frame(westService.x,westService.z,0,serviceLobby);
  westLobby();
  frame(0,well.center,0,()=>{
    spot('woodstair','西厅木阶梯',-64.975,-.449,H+.002,-.016,'Iv8Csa7ho',91);
  });
  // After turning out of the passage right of the steps, a continuous
  // aisle passes the south face of the stair to the central hall.
  ceiling(-68.94,well.south,-41,36.78,h,'square',3.43);
  ceiling(well.start,westService.wall,-41,well.north,h,'square',3.134);
  // West return into the central lobby, south of the timber stair.
  beam(-64.17,well.south,-64.17,31.12,h);
  beam(-64.17,31.12,-42.9,31.12,h);
  solid(-51.66,h/2,19.608,17.442,h,16.995,'#eae9e5');
  for(let j=0;j<4;j++)doorway(-60.496,14.922+j*4.073,-H,h,'',1.31,true);
  for(const x of [-46.5,-51.15,-55.8])doorway(x,28.196,0,h,'',1.404,true);
  for(let j=0;j<3;j++)doorway(-42.778,14.844+4.118*j,H,h,'',1.475,true);
  ceiling(-69,-36.78,-41,westService.wall,h,'square',3.03);
}
export function levelOne(){
  groundReading();lectureHall();lowerCentre()
}

function secondShowcase(){
  const h=clear(2);
  room(2,'山科之窗');
  ripple(2.622,-25.211,3.583,19.196,9.808);
  for(let x=-9.52;x<10.2;x+=2.42)linear(x,-23.571,3.536,1.064,.136,H);
  zone('山科之窗',0,-24.012,28.987,15.221);
  // The far edge and the skirting of this 5 + 4 array are both visible.
  // The monitor contents are local campus views, not copied event photos.
  beam(-6.847,-30.211,12.231,-30.211,h,'#f4f2ee');
  print('school-band',2.696,1.434,-30.113,18.569,2.729);
  box(2.692,3.808,-30.006,19.001,.562,.531,milk);
  box(2.692,3.512,-30.066,18.993,.047,.159,'#ffe1ac',lamp);
  box(2.692,3.477,-30.077,18.993,.023,.047,'#fff0be',lamp);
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
  box(2.692,.053,-30.099,18.988,.091,.092,'#c7bca8',marble);
  mark('山科之窗',.82,-27.36);
  for(const s of sides){
    for(let j=0;j<3;j++){
      box(2.692+s*(8.475+j*.247),1.74,-29.986,.121,3.48,.315,'#d9c3a2',marble);
      box(2.692+s*(8.583+j*.247),1.74,-29.983,.063,3.477,.299,'#fff1c5',lamp)
    }
  }
  spot('window','山科之窗',.195,-26.49,-.101,.026,'isIzArVCx',91);
}
function northGallery(){
  // The exhibit and the illuminated atrium panels are opposite sides of
  // one wall. The window bank on the far side has a frosted lower band.
  frame(4.255,-44.815,PI,secondShowcase);
  room(2,'二层北廊');
  const h=clear(2),z=-22.438;
  glassWall(-7.695,z,7.695,z,3.087,11);
  for(const s of sides){
    quad(0,1.182,z+s*.022,15.349,2.24,'#bac5c6',flat,s===1?0:PI);
    box(0,1.14,z+s*.052,15.323,.067,.042,'#a89372',wood);
    pier(s*7.984,z,h,.905,1.065);
    shrub(s*7.133,z+.497,1.093);
    shrub(s*8.589,-15.327,1.241);
    beam(s*8.283,z,s*16.519,z,h,milk);
    for(let i=0;i<6;i++){
      const x=s*(8.988+1.273*i);
      box(x,1.717,z+.128,1.238,2.593,.101,'#f5f3ec',marble);
      panelPhoto(x,1.749,z+.21,.961,1.426,'album'+(i+(s>0?4:0)),0,true);
      box(x,2.967,z+.168,1.205,.034,.133,'#fff5ce',lamp)
    }
    // Keep the narrower aisles to the side of the lift bank passable.
    for(let i=0;i<4;i++)sofa(s*(10.586+i*1.3),-23.233,PI,['#718792','#587892','#bc8863','#738779'][i],1);
    for(const j of [0,1]){
      pier(s*(17.077+j*8.004),-5.612,h,.961);
      pier(s*(17.077+j*8.004),3.323,h,.961)
    }
    for(const x of [26.095,34.321])pier(s*x,-13.822,h,.891);
    mapBoard(2,s*26.095,-13.309);
  }
  beam(-7.712,z,7.712,z,h-3.061,milk,.161,flat,3.061);
  beam(-7.719,z,-7.719,-32.335,h);
  beam(7.719,z,7.719,-32.335,h);
  for(let i=0;i<3;i++)sofa(-14.629+i*2.523,-31.763,0,'#6c7e89');
}
function entranceGlass(){
  room(2,'正门风除室');
  const h=clear(2),z=24.877,w=1.124;
  for(const x of [-5.84,0,5.84]){
    for(const s of sides){
      // Paired glass leaves open towards the lobby. Only the return of the
      // dark frame projects into the passage.
      const u=x+s*w;
      glassWall(u,z,u,z-1.067,2.817,1);
      box(u+s*.076,1.176,z-.904,.039,.549,.042,'#55504c',metal);
      box(u,1.435,z-.032,.069,2.869,.103,iron,metal);
      box(u,1.408,z-.919,.041,1.056,.039,iron,metal)
    }
    box(x,2.84,z,2*w,.085,.092,iron,metal);
    quad(x,3.222,z,2*w,.694,'#c8d3db',pane)
  }
  for(const [a,b] of [[-8.435,-6.964],[-4.716,-1.124],[1.124,4.716],[6.964,8.435]])glassWall(a,z,b,z,3.573);
  beam(-8.435,z,8.435,z,h-3.571,cream,.123,flat,3.571);
  for(const s of sides){
    glassWall(s*8.435,z,s*8.435,29.457,3.573,4);
    beam(s*8.435,z,s*8.435,29.457,h-3.571,cream,.123,flat,3.571);
    for(let j=0;j<2;j++)linear(s*(3.718+j*3.84),22.634,4.224,1.551,.107,H)
  }
}
function westLanding(){
  room(2,'西厅与候座区');
  const h=clear(2);
  // Two ranks of chairs line the inner gallery. Leave the through route
  // opposite the steps free and keep the blue backs below the open gallery.
  for(let i=0;i<4;i++){
    sofa(-31.693,-10.965+2.669*i,H,['#546477','#385980','#944e63','#786378'][i],3);
    sofa(-46.421-2.519*i,12.398,0,'#455a78',3)
  }
  for(let i=0;i<3;i++)sofa(-60.946-i*2.529,.985,PI,'#405779',3);
  for(let x of [-65.211,-58.822,-50.32,-42.018]){
    // The western pier at this line belongs to the wall between
    // 209 and 210. Duplicating it here covers the exhibit frames.
    for(let z of [-13.938,19.965])if(x> -58||z<0)pier(x,z,h,.926)
  }
  // Return behind the pair of media rooms. The mural faces the landing.
  beam(-34.149,-21.684,-34.149,-4.841,h);
  for(let j=0;j<4;j++)panelPhoto(-34.032,1.633,-11.63+j*1.65,1.124,.853,'campus'+(j+1),H);
  beam(-68.585,-21.745,-42.292,-21.745,h);
  beam(-42.293,-21.745,-42.293,-29.585,h);
  for(let i=0;i<4;i++)doorway(-45.969-i*5.916,-21.622,0,h,'',1.454,true);
  for(let i=0;i<3;i++)panelPhoto(-54.646-1.723*i,1.64,-21.597,1.274,.948,'campus'+(i+3));
  // The gallery to the east ends at an opaque wall and the lecture hall.
  beam(28.318,-5.943,35.156,-5.943,h);beam(28.318,3.863,35.156,3.863,h);
  for(const x of [28.318,35.156])beam(x,-5.943,x,3.863,h);
  for(let j=0;j<3;j++)panelPhoto(28.214,1.759,-3.599+j*2.656,1.468,.982,'album'+j,-H);
  beam(41.104,-13.118,68.84,-13.118,h);
  for(let i=0;i<4;i++)doorway(45.952+5.99*i,-12.987,0,h,'',1.462,true);
  for(let j=0;j<2;j++)sofa(38.231,4.643+j*2.829,-H,'#53748b');
  for(let i=0;i<3;i++)sofa(-46.217-i*2.519,-1.809,0,'#425a84');
  for(let x of [-50.216,-53.16,-56.132])shrub(x,-20.891);
  shrub(-31.846,.124);shrub(-31.947,-12.705);
  beam(-40.866,-2.21,-34.127,-2.21,h,cream);
  for(let i=0;i<4;i++)panelPhoto(-39.826+1.45*i,1.684,-2.091,1.061,.864,'campus'+(i+3));
}
export function levelTwo(){
  const h=clear(2);
  room(2,'二层公共区');
  westLids();
  ceiling(41,-36.78,68.94,eastWell.north,h,'white',3.143);
  mediaRooms();
  westLanding();northGallery();entranceGlass()
}

function gallery(){
  const h=clear(3);room(3,'艺术大厅');
  frame(43.825,-1.371,-H,()=>{
    artRoom();
    zone('艺术大厅',-4.328,-2.712,16.22,23.16);mark('艺术大厅',-.015,1.468);
    spot('art','艺术大厅',.457,.803,0,-.043,'NQXL1gUdF',94);
    spot('artreturn','艺术大厅回廊',-9.391,-10.899,PI+.068,-.075,'',81)
  });
  beam(58.154,-13.902,58.154,3.474,h,'#e8e5de');
  beam(34.965,2.486,34.965,22.851,h);
  beam(34.969,-13.819,34.969,-20.205,h);
  beam(34.971,-20.205,42.93,-20.205,h);
  beam(35.026,2.396,35.026,-5.781,h,'#d53247');
  for(let j=0;j<3;j++)panelPhoto(35.162,1.894,.917-2.52*j,1.644,1.226,'smallArt'+j,H);
  ceiling(34.969,-13.745,41.022,-5.888,3.289,'louvers',1.947,true);
  room(3,'红色文化讲习');
  const c='#c8293e';
  // Two doors joined by red open bookcases, looking into the lecture
  // room from the north aisle of the exhibition. Each has its own lintel.
  const front=-13.833;
  beam(41.396,front,45.625,front,h,c);
  beam(47.839,front,53.469,front,h,c);
  beam(55.735,front,68.812,front,h,c);
  for(let x of [46.742,54.607]){
    for(let s of sides){
      const k=x+s*2.516;
      stack(k,front+.417,3,0,s<0?1:2,'red');
      box(k,3.21,front+.394,2.816,.341,.702,c);
      box(x+s*1.167,1.67,front+.286,.142,3.34,.804,c);
      block(x+s*1.167,front+.286,.142,.804)
    }
    box(x,3.04,front+.176,2.348,.952,.991,c);
    label('红色文化讲习所',x,2.866,front+.683,1.843,.221,0,c,'#ffdc98');
    box(x,2.558,front+.239,2.26,.019,.736,'#ffe6c6',lamp)
  }
  for(let x of [42.752,50.642])pier(x,front+.578,h,.914,1.131);
  beam(58.161,2.489,68.7,2.489,h);
  frame(55.876,-26.577,0,()=>{
    lectureWall();
    solid(-10.312,.558,-6.61,1.143,1.116,.736,'#813d2c',wood);
    box(-10.312,1.118,-6.61,1.297,.068,.81,'#633224',wood);
    for(let k=0;k<10;k++)box(-10.776+k*.104,.583,-6.225,.031,.961,.052,'#904d36',wood);
    beam(-12.876,-7.689,12.696,-7.689,h,'#ae242b',.249);
    beam(-12.867,12.745,-12.867,-7.689,h,'#b82a37',.29);
    box(-12.519,1.789,6.477,.443,3.578,.731,'#c32636');
    box(-12.624,.419,-.363,.247,.803,12.954,'#f0ece2');
    box(-12.633,1.756,8.843,.212,3.472,3.503,'#52443c');
    for(let j=0;j<36;j++)box(-12.508,1.768,7.15+j*.097,.081,3.454,.041,'#93826d',wood);
    for(let i=-20;i<=20;i++)box(i*.611,h-.087,2.51,.016,.021,20.239,'#a9a49e',metal);
    for(let i=-12;i<=20;i++)box(0,h-.087,i*.611,24.471,.017,.016,'#9d9994',metal);
    for(let i=0;i<10;i++)for(let t=0;t<6;t++){
      const u=-11.008+i*2.421,v=-6.221+t*3.285;
      plane(u,h-.139,v,.291,1.202,'#fffef9',lamp,true);
      if(i%3===0&&t%2===0)box(u+.731,h-.114,v,.248,.021,1.037,'#333538',metal)
    }
    beam(12.434,-7.689,12.434,12.739,h,'#b82a37');
    for(let j=0;j<5;j++)poster(12.312,1.617,-5.461+j*3.79,1.911,1.25,'poster'+j,-H);
    zone('红色文化讲习',0,2.486,25.256,20.392);mark('红色文化讲习',0,0);
    spot('red','红色文化讲习',-9.928,10.818,.093,-.052,'OiRWNA0IH',81)
  })
}
// Seven adjacent pairs. Signs 1/2, 3/4, 7/8, 9/10, 11 and 13/14 are
// readable on the corridor traverse. Pitch is fitted to the retained tower.
export const seminarZ=-26.452;
// The central pair have broad panes. The last room at each end is also
// wider than the standard modules. Keep the corridor centre and endpoints
// fixed as the bay widths change. The door axis is shared with routing.
const wideBay=5.443,endBay=4.882,standardBay=(30.555-wideBay-endBay)/5;
function seminarBay(no){
  const east=no>=8,i=east?no-8:7-no;
  const w=i===0?wideBay:i===6?endBay:standardBay;
  const x=(east?1:-1)*((i===0?0:wideBay+(i-1)*standardBay)+w/2);
  return {w,x,s:no%2?1:-1}
}
export function seminarOpening(no){
  const {w,x,s}=seminarBay(no);
  return [x+s*(w/2-.716),seminarZ]
}
function doorwayEnd(s){
  // Light timber double leaves at the two blind ends of the seminar hall.
  frame(s*30.543,-24.377,-s*H,()=>{
    box(0,1.179,.096,1.862,2.374,.071,'#76523f',wood);
    for(const k of sides){
      box(.436*k,1.154,.145,.859,2.276,.049,'#c99b6e',wood);
      for(const y of [.987,1.247])box(k*.101,y,.188,.025,.028,.072,'#564c45',metal);
      box(.101*k,1.116,.223,.021,.271,.023,'#615751',metal)
    }
    box(0,2.486,.113,.514,.166,.058,'#286750',metal);
    quad(0,2.487,.146,.394,.071,'#cedbcf',lamp)
  })
}
function discussion(){
  const h=clear(3),d=5.775,b='#493f43',z=seminarZ;
  room(3,'研讨学习空间');
  for(let no=1;no<=14;no++){
    const name='研讨室 '+no,{w,x,s}=seminarBay(no),r=w/2;
    frame(x,z,0,()=>{
      const at=(r-.716)*s,hinge=s*(r-.112),jamb=s*(r-1.318);
      // Fixed clear pane, frosted pivot door, pull, black access reader.
      const L=s<0?jamb+.049:-r+.045,R=s<0?r-.045:jamb-.049;
      block((L+R)/2,0,R-L,.099);
      quad((L+R)/2,1.52,0,R-L,2.968,'#c5d4df',pane);
      for(const u of [L+(R-L)/3,L+2*(R-L)/3])box(u,1.506,.02,.009,2.921,.009,'#b5c4c6',metal);
      for(const u of [hinge,jamb,-s*(r-.034)]){
        box(u,1.508,.029,.091,3.016,.096,b,metal);
        block(u,0,.089,.114);
        box(u-.03,1.505,.081,.014,3.011,.015,'#97898c',metal)
      }
      box(at,2.491,0,1.203,.083,.105,b,metal);
      quad(at,2.745,0,1.124,.42,'#9bb0b9',pane);
      instance('swing:'+s+':.554:seminar',hinge-.043*s,.027,.015,0,()=>{
        frame(0,0,s>0?PI:0,seminarLeaf)
      });
      block(hinge,-.542,.126,1.094);
      box(0,3.018,.011,w,.115,.145,b,metal);
      box(0,3.278,-.013,w,.495,.223,'#ddd8d3');
      box(0,3.334,.107,w,.199,.077,'#4e4343',metal);
      label(name,at,3.334,.153,1.036,.181,0,b,'#fffaf4');
      for(let a of sides)box(0,3.335+a*.111,.135,w,.016,.062,'#bcb1aa',metal);
      const loc=jamb-.088*s;
      box(loc,1.544,.114,.149,.312,.106,'#252930',metal);
      quad(loc,1.572,.174,.117,.099,'#45505a',metal);
      const patch=jamb-.647*s;
      label('Seminar',patch-.089,1.769,.094,.454,.096,0,'#adc3ca','#397d75');
      label('Room',patch-.066,1.656,.094,.387,.096,0,'#adbfc6','#b77441');
      label(String(no),patch+.276,1.77,.099,no>=10?.322:.201,.323,0,'#a5bdc9','#197aa5');
      beam(r,0,r,-d,h);
      if(no===1)beam(-r,-d,-r,0,h);
      beam(-r,-d,r,-d,h,'#e6e5df');
      box(0,1.892,-d+.111,3.221,2.085,.096,'#687884',metal);
      for(let i=-1;i<=1;i++)quad(i*1.038,1.894,-d+.163,1.017,2.019,'#45505e');
      box(0,2.776,-d+.173,.416,.154,.046,'#66af8d',lamp);
      const accent=no%2?'#cf9784':'#7099a6';
      box(-s*(r-.111),1.982,-d/2,.038,1.919,d-.391,accent);
      for(let i=1;i<6;i++)box(-s*(r-.137),1.982,-d*i/6,.015,1.919,.006,'#b5bfc3');
      box(s*(r-.132),1.784,-2.914,.102,1.124,1.926,black,metal);
      print('projector',s*(r-.19),1.785,-2.914,1.873,1.066,-s*H,'#a7b0b3');
      plane(0,.019,-d*.5,w-.123,d-.125,'#c7c6c4',vinyl);
      // Inside the suite the timber corridor switches to a panel ceiling.
      box(0,3.37,-d*.5,w,.152,d,'#eeede7',soffit);
      for(let t of sides){
        box((r-.307)*t,3.221,-d*.5,.473,.249,d,'#e6e5e3');
        box((r-.533)*t,3.14,-d*.5,.071,.067,d-.134,'#fff4db',lamp);
        for(let p=0;p<3;p++)plane(t*.802,3.251,-1.079-p*1.736,.131,1.107,'#fdfcf9',lamp,true)
      }
      // Small tables are perpendicular to the wall display. In 8 the
      // near row is seen end-on from the central corridor.
      const wide=no===8||no===14||no===1;
      if(wide){
        table(.093,-3.091,0,'studyPlain',3);
        for(let k of sides)chair(1.554*k,-3.133,k*H,'#d8dad9','sled')
      }else table(-s*.13,-3.305,H,'studyPlain',3);
      mark(name,at,-.817);zone(name,0,-d/2,w,d);
      if(no===8){
        spot('discuss','研讨学习空间',2.715-x,2.031,.011,-.026,'LJ057RbxK',94);
        spot('room8','8 号研讨室',-r+.837,-.832,.584,-.115,'',83)
      }
    })
  }
  for(let s of sides){
    beam(s*30.543,z,s*30.543,-22.23,h);
    doorwayEnd(s);
    for(let i=0;i<3;i++)panelPhoto(s*(17.721+i*2.991),1.695,-22.442,1.363,.861,'campus'+i,PI);
    if(s>0)pier(0,-22.424,h,.862,.938);
    for(let j=0;j<2;j++)cylinder(s*(7.454+j*.235),.317,-22.916,.087,.603,'#b93534',12,metal);
    if(s<0)standing(3,'研讨学习空间','3F',-25.973,-22.852,PI)
  }
  // The blue queue dividers run perpendicular to the row of fourteen doors.
  frame(-4.637,-73.755,H,leisure);
  room(3,'研讨学习空间');
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    if(i===0&&j===0)continue;
    table(-6.63-i*2.585,-15.119-j*2.621,0,'meet',2)
  }
  beam(-16.442,-22.409,-16.442,-13.466,h,milk);
  for(let i=0;i<4;i++)panelPhoto(-16.337,1.703,-14.625-2.029*i,.932,1.265,'album'+i,H);
  for(let j=0;j<4;j++)shrub(-15.68,-14.552-2.105*j,.773);
  solid(0,.422,-18.147,2.617,.843,1.359,'#dac5aa',wood);
  box(0,.869,-18.147,2.776,.076,1.483,'#b4916c',wood);
  screen(0,1.219,-18.199,.573,PI,'infoPage');
  chair(.131,-19.262,PI,'#424243','sled');
  box(.025,2.335,-21.912,1.354,.781,.139,'#3c4349',metal);
  screen(.025,2.335,-21.819,1.317,0,'infoPage');
  for(let j=-21;j<=21;j++)box(j*.232,3.355,-20.18,.049,.127,12.469,'#9d7150',wood);
  // The same timber grid continues across the blue dividers. The
  // square luminaires fall on the study side, not over the glass rooms.
  box(6.491,3.449,-19.384,3.059,.063,9.88,'#2b2828');
  for(let j=22;j<=34;j++)box(j*.232,3.355,-19.384,.049,.127,9.878,'#916449',wood);
  for(const x of [4.31,6.381])for(let j=0;j<4;++j){
    const z=-23.018+2.391*j;
    box(x,3.244,z,.632,.068,.632,'#8d837b',metal);
    plane(x,3.207,z,.593,.591,'#fff9ed',lamp,true)
  }
  box(0,3.449,-20.18,9.933,.063,12.489,'#282626');
  for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)linear(3.213*i,-24.808+j*3.072,3.265,1.507,.145)
}
function archiveGallery(){
  const h=clear(3);
  frame(-48.6,24.494,-H,()=>{
    room(3,'档案馆门厅');
    frame(0,20.02,PI,()=>{
      for(let s of sides)beam(s*.858,0,s*7.918,0,h);
      archiveDoor();
    });
    mark('档案馆',0,19.508);
    for(let s of sides){
      beam(s*7.903,20.02,s*7.903,20.247,h);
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
    block(0,20.151,15.829,.264);
    zone('档案馆门厅',0,17.11,15.839,5.664);
    spot('archive','档案馆门厅',-.354,17.014,PI,-.061,'IdVoDcLRg',71);
  })
}
function reading302(){
  room(3,'302 新书借阅区');
  const h=clear(3),z=11.405;
  // The book spines face the atrium. Inside the same opening the maple
  // bays are almost empty, including the tall end shelving.
  for(let s of sides){
    const x=s*12.823;
    stack(s*15.118,z,2,0,s+1,'high','vacantR');
    for(let v of sides){
      box(x+1.093*v,1.599,z,.039,3.177,.681,'#d7b28e',wood);
      box(x+1.093*v,1.581,z+.397,.057,3.162,.163,'#d4ae87',wood)
    }
    box(x,2.777,z,2.35,.833,.612,'#cea27a',wood);
    box(x,2.368,z+.033,2.248,.024,.211,'#ffefcc',lamp);
    beam(16.376*s,z,16.376*s,20.45,h,milk);
    frame(s*16.012,17.851,H,()=>stack(0,0,5,0,s+1,'high','vacantBoth'));
    for(let i=0;i<2;i++)panelPhoto(s*16.224,1.692,12.379+1.824*i,1.283,.823,'campus'+(i+1),-s*H);
    for(let i=0;i<3;i++)chair(s*15.734,12.058+i*.816,s*H,'#dddcd7','wood');
    // Short return shelves and the low, partly stocked display along the
    // inside of the entrance wall leave the first cross-aisle unobstructed.
    stack(s*8.463,12.63,3,0,s+1,'periodical');
    for(let i=0;i<5;i++)table(s*(1.299+2.197*i),17.847,H,'study',4);

    for(let x of [4.756,11.088])pier(s*x,11.879,h,.467,.538)
  }
  stack(0,z,25,0,1,'high','vacantR');
  box(0,3.337,z,32.809,.294,.617,'#dcd5c7');
  // Back glazing with a shallow sill, an oak-baffle ceiling and paired rows
  // of luminous desk bridges, as seen from the two aisles in the tour.
  glassWall(-16.37,20.45,16.37,20.45,3.277,22);
  box(0,.513,20.362,32.743,1.015,.136,'#ebe4d7',marble);
  box(0,1.024,20.347,32.747,.045,.189,'#e3dfd5',marble);
  box(0,2.971,20.425,32.75,1.104,.188,'#e9e6e2');
  for(let i=-6;i<=6;i++)box(i*2.516,1.72,20.542,2.492,1.479,.048,'#52616a','百叶');
  box(0,3.421,15.922,32.721,.149,8.778,'#2b2924');
  for(let j=-65;j<=65;j++)box(j*.248,3.244,15.91,.055,.18,8.786,'#b57f58',wood);
  for(let j=-5;j<=5;j++)for(let v of [13.14,15.86,18.43])linear(j*2.763,v,3.135,1.361,.103);
  zone('302 新书借阅区',0,15.889,32.723,9.056);mark('新书借阅',0,14.025);
  spot('new','新书借阅区',-12.817,9.967,PI,-.031,'KMhaTBVCD',84);
  spot('room302','302 室内',-12.813,15.222,H+.164,-.089,'',81)
}
// The 3F upper galleries carry temporary exhibitions. Positions and heights
// follow the interior tour. The small objects and photographs are original
// stand-ins, kept separate from the library architecture.
function displayPlinth(x,z,a,k){
  frame(x,z,a,()=>{
    const w=k===0?1.595:1.414,d=.705;
    solid(0,.392,0,w,.742,d,'#f7f7f4',flat);
    box(0,.043,0,w-.079,.08,d-.079,'#c6c3c0',metal);
    box(0,.776,0,w+.035,.039,d+.031,'#f4f3ef');
    if(k===0){
      for(let i=-2;i<=2;i++){
        const xx=.269*i,t=.102+.071*(2-Math.abs(i));
        box(xx,.798+t/2,0,.215,t,.337,'#d0b186',wood);
        box(xx,.811+t,0,.237,.019,.363,'#846043',wood);
        for(let p of sides)for(let v of sides)box(xx+.058*p,.819+t/2,.175*v,.051,t*.457,.013,'#7c8996',metal)
      }
    }else{
      for(let i=-1;i<=1;i++){
        const m=.413*i,c=['#78aaae','#ba7656','#97b565'][i+1];
        cylinder(m,.851,0,.112,.121,c,14,flat,.065);
        cylinder(m,.973,0,.041,.123,c,14,flat,.112);
        cylinder(m,1.048,0,.064,.051,c,14,flat,.041);
        if(k===2)for(let j=0;j<6;j++){
          const u=j*PI/3;
          pipe([m,1.036,0],[m+.155*sin(u),1.411+.144*sin(3.5*u),.155*cos(u)],.014,'#486947');
          cylinder(m+.155*sin(u),1.404+.144*sin(3.5*u),.155*cos(u),.062,.071,j%2?'#f1b862':'#e1918a',8)
        }
      }
    }
    box(.483,.802,.297,.202,.011,.083,white)
  })
}
function exhibitionGallery(){
  room(3,'摄影展廊');
  const h=clear(3);
  // Double rows underneath timber baffles in the short alcove immediately
  // before the red bookcases. A small bronze on a white base marks the axis.
  frame(38.112,-13.815,0,()=>{
    beam(3.284,0,3.284,-6.384,h,milk);
    for(let s of sides)for(let j=0;j<7;j++)for(let i=0;i<2;i++){
      const x=s>0?3.137:-3.016;
      panelPhoto(x,1.333+i*.789,-.501-j*.901,.798,.568,'campus'+((i*7+j+(s<0?2:0))%16),-s*H)
    }
    for(let i=0;i<2;i++)for(let j=-2;j<=2;j++)panelPhoto(j*1.142,1.31+i*.829,-6.229,1.032,.673,'campus'+(j+2+i*5));
    ceiling(-3.064,-6.363,3.213,-.116,3.295,'louvers',1.679,true);
    solid(0,.454,-3.425,.537,.901,.537,milk);
    cylinder(0,.922,-3.425,.218,.051,'#394c45',16,metal);
    // Abstract cast sculpture; a temporary display, not a portrait.
    for(let j=0;j<11;j++)box(.043*sin(j*.552),.984+j*.063,-3.425,.171+.086*sin(j*.364),.065,.193,'#37584e',metal,j*.137);
    mark('摄影展廊',.031,-2.38);
    zone('摄影展廊',0,-3.115,6.362,6.408);
    spot('photo3','摄影展廊',-.03,.627,0,-.077,'',88)
  });
  room(3,'三层展陈回廊');
  for(let s of sides){
    for(let j=0;j<5;j++){
      const z=-8.247+j*3.358;
      displayPlinth(18.617*s,z,H,j%3);
      displayPlinth(24.239*s,z,H,(j+2)%3);
      if(j%2===1)displayPlinth(28.492*s,z+.523,H,j%3)
    }
    for(let k of sides){
      const z=k<0?-12.057:9.182;
      for(const a of [18.531,21.399])pipe([s*a,2.617,z],[s*a,h-.013,z],.007,alum);
      box(s*19.966,2.618,z,3.154,.336,.088,white);
      label(k<0?'↑  研讨学习空间     ↓  新书借阅区':'←  新书借阅区     阅读空间  →',s*19.967,2.618,z-k*.051,3.081,.289,k<0?0:PI,'#f3f6f6','#1e4482');
    }
  }
  for(let x of [-29.25,-25.214,-21.876])displayPlinth(x,-10.106,0,0);
  for(let j=0;j<3;j++){
    const z=-8.723+3.265*j;
    box(-28.433,1.134,z,.426,2.27,1.211,milk);
    block(-28.433,z,.431,1.226);
    panelPhoto(-28.149,1.327,z,1.066,1.36,'album'+(j+1),H)
  }
  for(let z of [-7.223,5.094]){
    box(29.575,1.688,z,.153,3.377,5.795,'#f2efec');
    block(29.575,z,.154,5.805);
    for(let i=-1;i<=1;i++)panelPhoto(29.436,1.633,z+1.851*i,1.268,.916,'campus'+(i+6),-H)
  }
  spot('westshow','西侧展陈回廊',-21.255,-7.479,PI-.031,-.093,'',81)
}
function westernReading(){
  const h=clear(3);
  room(3,'西借阅区');
  // Three courts interrupt this wing. Two bands of study lamps on the
  // rail side face the aisle ends of paired open stacks.
  frame(-51.663,-33.85,H,()=>{
    for(let j=0;j<7;j++){
      const z=5.452-j*2.513;
      stack(-30.28,z-(j===0?.427:0),3,0,11-j);
      table(-34.918,z-1.544,0,'study',4)
    }
    spot('westread','西借阅区',-32.485,6.73,-.025,-.067,'0xI75EKbG',83);
  });
  for(let i=0;i<8;i++){
    const x=-46.425-i*2.312;
    table(x,13.424,H,'study',4);
    stack(x,18.565,3,H,i)
  }
  for(let i=0;i<7;i++){
    const x=-46.998-i*2.487;
    table(x,30.573,H,'study',4);
    stack(x,34.586,3,H,i+1)
  }
  for(let z of [-9.868,15.289])for(let x of [-39.597,-42.383])table(x,z,H,'study',4);
  for(let x of [-42.306,-53.804,-60.964]){
    for(let z of [2.771,11.584])if(x> -45)pierEnd(x,z);else pier(x,z,h,.729,.743);
  }
  function pierEnd(x,z){pier(x,z,h,.733,.724);mapBoard(3,x,z+(z>8?.41:-.41),z>8?0:PI)}
  // The square luminaires remain parallel to the long reading aisles.
  for(let z of [-1.217,15.747,32.145]){
    box(-53.942,3.411,z,20.776,.056,8.201,'#e6e2df',soffit);
    for(let i=0;i<34;i++)box(-64.128+i*.617,3.377,z,.008,.011,8.2,'#a7a39c',metal);
    for(let i=0;i<14;i++)box(-53.94,3.377,z-3.99+i*.613,20.776,.011,.009,'#aba7a4',metal);
    for(let i=0;i<8;i++)for(let k of [-1,0,1]){
      const x=-45.104-i*2.487;
      box(x,3.358,z+k*2.453,.642,.044,.641,'#b6b4ae',metal);
      plane(x,3.334,z+k*2.453,.594,.596,white,lamp,true)
    }
  }
  for(const z of [-13.888,-5.21,11.744,19.912,28.421])for(const x of [-64.379,-45.027])pier(x,z,h,.737,.775);
  beam(-68.69,-13.928,-41.185,-13.928,h);
  for(let x of [-64.1,-57.39,-50.68])doorway(x,-13.809,0,h,'',1.452,true);
  exhibitionGallery();
  room(3,'西借阅区');
  mark('西借阅区',-51.064,-1.394);zone('西借阅区',-50.217,-1.206,28.582,8.375);
}
function levelThreeMain(){
  const h=clear(3);
  room(3,'三层借阅区');
  for(let s of sides){
    ceiling(s>0?20.25:-31.04,N,s>0?31.04:-20.25,S,h,'slats',3.13);
    beam(s*25.721,11.244,s*25.721,20.528,h);
  }
  ceiling(41,-36.78,68.94,eastWell.north,h,'square',3.13);
  ceiling(41,eastWell.south,68.94,36.78,h,'white',3.199);
  archiveGallery();reading302();westernReading()
}
export function levelThree(){levelThreeMain();discussion();gallery();vessel()}
