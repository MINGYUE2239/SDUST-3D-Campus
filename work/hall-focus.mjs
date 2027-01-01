import {seatPoint} from './hall-kit.mjs';
import {hem as softHem,rim as softRim} from './hall-soft.mjs';
import {atrium,coffer} from './hall-atrium.mjs';
import {northLid,southLid} from './hall-ceilings.mjs';
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label,tally} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall} from './hall-shell.mjs';
import {deskScreen,rounded,shrub,sofa,chair,screen,poster,mapBoard} from './hall-furniture.mjs';
const {sin,cos}=Math;
export function turnstile(){
  const cobalt='#142d87',bright='#203e98',ink='#131828',ice='#86c2ff';
  rounded(0,.031,0,.212,.038,1.507,.05,'#c6cbd4',metal);
  for(let s of sides){
    box(0,.492,s*.572,.066,.885,.118,'#c8cbd6',metal);
    box(0,.478,s*.646,.094,.723,.012,'#6f9fd1',pane);
    quad(0,.431,s*.659,.061,.682,'#6999ff',lamp,s>0?0:PI);
    box(s*.058,.499,.025,.011,.843,1.074,'#75b1ee',pane);
    box(s*.065,.132,.068,.018,.027,.907,'#56aaff',lamp);
    box(s*.061,.735,.057,.015,.019,.958,'#9ebaff',lamp);
    box(s*.094,.917,.054,.014,.021,1.227,ice,lamp);
    // Optical stippling on the clear swing blades.
    for(let j=0;j<4;j++)for(let i=0;i<15;i++){
      let u=s*(.073+j*.032),v=.183+.036*i;
      if((i+j)%3)box(u,v,s*.091,.012,.014,.008,'#8bcdff',lamp)
    }
  }
  rounded(0,.974,0,.198,.132,1.558,.043,bright);
  rounded(0,.988,-.123,.19,1.024,.227,.023,cobalt,metal);
  box(0,.28,-.159,.155,.464,.363,cobalt);
  for(let s of sides)quad(s*.097,.971,-.128,.162,.987,bright,metal,s*H);
  for(let s of sides){
    box(0,.881,s*.72,.165,.134,.126,'#26449d');
    box(0,.868,s*.788,.097,.095,.017,'#173474',metal);
    pipe([0,.868,s*.797],[0,.868,s*.799],.031,'#4bffd3',lamp,11,.002);
    box(0,1.104,s*.51,.046,.162,.047,ink);
    rounded(0,1.234,s*.549,.156,.254,.048,.018,ink,metal);
    print('pad',0,1.231,s*.575,.131,.209,s>0?0:PI,white,lamp);
    box(0,1.362,s*.552,.119,.016,.047,iron,metal);
    box(s*.094,1.314,-.123,.013,.316,.096,'#2c4999');
  }
  box(0,1.522,-.124,.158,.06,.226,bright);
  box(0,1.565,-.124,.067,.037,.126,'#a7b8e4',metal);
  cylinder(0,1.625,-.125,.005,.146,'#aeb4c3',6,metal);
}
// This fin occupies shoulder height. Stow it parallel to the reader
// while crossing. Motion is an interaction aid, not a measured mechanism.
function gateFin(){
  for(const s of sides){
    const front=dz=>[[.007,s*.322,dz],[.021,s*.178,dz],[.277,0,dz],[.459,0,dz]];
    const A=front(-.058),B=front(.058);
    face(A,'#131828');face(B,'#131828');
    for(let i=0;i<4;i++)face([A[i],A[(i+1)%4],B[(i+1)%4],B[i]],'#1c1c22');
  }
}
export function divider(x,w){
  frame(x,0,0,()=>{
    block(0,0,w,.093);
    quad(0,.565,.015,w,1.083,'#cedce8',pane);
    box(0,.89,0,w,.132,.031,'#2b478e');
    for(let side of sides){
      label('山东科技大学图书馆',0,.89,side*.021,Math.min(w-.03,1.183),.113,side<0?PI:0,'#284697','#dae6ff');
      cylinder(.442*w*side,.543,0,.012,1.081,alum,10,metal);
    }
    // The two half-disc glass feet carry the blue privacy band.
    for(let s of sides){
      const x=.337*w*s,r=Math.min(.268,.234*w);
      for(let j=0;j<12;j++){
        const Q=t=>[x+r*Math.cos(t*PI/12),.017+r*Math.sin(t*PI/12),.063];
        face([[x,.016,.063],Q(j),Q(j+1)],'#c6c6c4',metal)
      }
      box(x,.016,0,2.03*r,.029,.151,alum,metal)
    }
  })
}
function gateColumns(s,two,h){
  const x=s*(two?4.39:7.968),z=two?-5.746:-7.203;
  pier(x,z,h,two?.935:1.092,1.13);
  if(two){
    box(x,1.835,z+.614,.595,3.19,.111,'#222733',metal);
    for(let j=0;j<3;j++)print('display',x,.753+j*1.035,z+.675,.551,1.035,0,'#bfe6ff',lamp);
    box(x,3.402,z+.633,.578,.033,.094,'#6c99cc',metal);
    // Return onto the central approach. Leave the screen and stair line open.
    box(s*1.967,3.09,-10.753,4.167,.626,.473,'#ad724b',wood);
    box(s*1.978,2.751,-10.787,4.115,.061,.534,'#806049',wood);
    for(let j=0;j<3;j++)cylinder(s*(.759+j*1.212),2.712,-10.59,.051,.032,'#fffad9',12,lamp);
    // The three glazed recesses belong to the outer vestibule. The
    // blinds of the reading lounge are on the far side of the gates.
    beam(s*8.723,-.14,s*8.723,1.426,h,cream);
    glassWall(s*8.723,.051,s*8.723,-5.124,3.267,4);
  }else{
    // The glazed north wall of 103 is built by the study-room module.
    // There is one continuous transverse lobby between it and the readers.
    box(s*4.935,2.629,z+.429,1.836,.276,.07,white);
    label('图书馆   ↑',s*4.935,2.63,z+.476,1.798,.261,0,'#eae9e2','#284989');
    for(let u of sides)box(s*4.935+u*.717,3.182,z+.432,.011,.846,.012,steel,metal)
  }
}
function gates(f,z){
  const h=clear(f),two=f===2;
  room(f,two?'正门门厅':'北门门厅');
  frame(0,z,two?0:PI,()=>{
    if(two)southLid();else northLid();
    // At the south entrance the plan stands well in front of the
    // readers. The column and plan are separate from the gate line.
    pier(0,two?.711:.089,h,two?1.114:2.098,1.012);
    mapBoard(f,0,two?1.513:.83,0,two);
    if(!two){
      for(let k=0;k<4;k++)box(0,.193+.821*k,.601,2.092,.007,.012,'#b9b09e',marble);
      box(0,.517,.608,.361,.139,.04,'#315852');
      quad(0,.517,.632,.162,.037,'#bcdebc',lamp);
      box(0,h-.021,.176,.157,.039,.183,black,metal)
    }else{
      for(let y=.527;y<4.32;y+=.601)box(0,y,1.219,1.093,.006,.009,'#bdb4a6',marble);
      box(0,3.818,1.248,.079,.082,.072,'#e9e5df');
      for(let s of sides)box(s*.58,2.023,1.185,.032,.382,.067,'#394253',metal);
    }
    for(const s of sides){
      const a=two?1.14:1.373;
      for(let j=0;j<2;j++){
        const base=a+j*3.25;
        box(s*(base+.889),.014,0,2.042,.028,1.602,'#c7cbd1',metal);
        for(let i=0;i<3;i++){
          const x=s*(base+i*.889);
          instance('blueGate',x,.024,0,s>0?PI:0,turnstile);
          instance('swing:-1:0:gate',x,1.346,-.137,s>0?PI:0,gateFin);
          block(x,0,.21,1.59);
          if(i<2){
            box(x+s*.4445,.033,.02,.669,.012,1.525,'#cfd5d6',metal);
            box(x+s*.4445,.042,.598,.337,.007,.026,'#c2ebff',lamp)
          }
        }
      }
      divider(s*(a+2.514),1.262);
      const gap=a-(two?.557:1.049)-.095;
      if(gap>.209)divider(s*(a-.098-gap/2),gap);
      if(two){
        divider(s*(a+6.224),2.152);
        divider(s*8.552,.391);
      }else divider(s*7.374,1.131);
      gateColumns(s,two,h);
      for(let i=0;i<2;i++)shrub(s*(two?7.281+.834*i:12.878+.783*i),-5.114,.918);
    }
    const x=two?-8.232:-14.639;
    for(let i=0;i<(two?5:9);i++){
      instance('locker',x+i*.455,0,-2.936,0,()=>{
        box(0,1.017,0,.454,2.018,.48,'#ced5e0',metal);
        for(let j=0;j<5;j++){
          box(0,.251+.378*j,.244,.434,.359,.044,'#244f96');
          box(.149,.282+.378*j,.279,.039,.097,.03,steel,metal);
          box(-.117,.34+.378*j,.27,.115,.041,.014,'#f1f3f6')
        }
      })
    }
    block(x+(two?.91:1.809),-2.936,two?2.275:4.1,.57);
    zone(two?'二层正门':'北门门厅',0,.03,30.6,13.56);
    mark('门厅',0,-1.741);
    spot(two?'main':'north',two?'正门':'北侧门厅',0,two?3.667:4.356,0,two?-.078:-.067,two?'a34XzIaBC':'UaVfaC3Pl',two?87:90)
  });
}
// Study lounge on the 8F bridge. Modular upholstery follows concentric
// curves. Two separate opaque booths form each edge of the sight line.
function crescent(s){
  const radius=1.455,center=1.587;
  const cuts=[-1.492,-.981,-.491,0,.491,.981,1.492];
  const col='#3e669f',dark='#2e5086';
  for(let j=0;j<cuts.length-1;j++){
    let a=cuts[j]+.0013,b=cuts[j+1]-.0013,m=(a+b)/2;
    const point=(t,r,y)=>{
      // Offset the end cushion, its piping, front feet and obstacles together.
      const factor=j===0?.689+.157*Math.sin(t*PI*.5):j===1?1-.154*Math.pow(1-t,5):1;
      const a0=a+(b-a)*t;
      r*=factor;
      return [s*(center+cos(a0)*(radius-r)),y,sin(a0)*(radius-r)]
    };
    const geometry=(path,c)=>{
      const sections=11;
      const row=t=>path.map(([d,y])=>{
        return point(t,d,y+.006*Math.sin(PI*t))
      });
      let prev=row(0);
      for(let i=1;i<=sections;i++){
        const next=row(i/sections);
        for(let k=0;k<prev.length;k++){
          const v=(k+1)%prev.length;
          face([prev[k],prev[v],next[v],next[k]],c,textile,undefined,undefined,s<0)
        }
        prev=next;
      }
      for(let j of [0,1])face(row(j),c,textile,undefined,undefined,(s<0)!==!!j)
    };
    geometry([[-.016,.136],[.783,.136],[.845,.153],[.861,.192],[.863,.381],[.85,.423],[.824,.446],[.282,.458],[.198,.448],[-.016,.424]],col);
    geometry([[-.004,.146],[.107,.149],[.227,.433],[.206,.774],[.194,.808],[.166,.837],[.136,.852],[.033,.85],[-.004,.831],[-.027,.786],[-.026,.356]],dark);
    for(const [off,high] of [[.846,.415],[.17,.842],[.787,.453]]){
      let start=point(0,off,high);
      for(let i=1;i<=11;i++){
        const end=point(i/11,off,high);
        pipe(start,end,.0032,'#243d6a',textile,5);start=end
      }
    }
    const [px,,pz]=point(.5,.477,0);
    seatPoint('弧形沙发',px,pz,s*(H-m),1.158);
    tally('沙发座位');
    for(let t of [.073,.927])for(let v of [.085,.719]){
      const [x,,z]=point(t,v,.07);
      box(x,.074,z,.069,.145,.063,'#f2f1ef',metal,s*(m+H));
      box(x,.018,z,.074,.026,.071,'#898783',metal,s*m)
    }
    for(let k of [.25,.75]){
      const [x,,z]=point(k,.403,.034);
      block(x,z,(b-a)*1.27,.894,s*(H-a-(b-a)*k));
    }
  }
  tally('弧形沙发',cuts.length-1)
}
function carrel(x,z,a,large){
  frame(x,z,a,()=>{
    const w=large?.777:.915,h=large?1.673:1.744;
    block(0,0,w,1.062);
    instance('reading:pod'+large,0,0,0,0,()=>{
      const screen=(x,z,w,ang)=>{
        frame(x,z,ang,()=>{
          const p=[[-w/2,.052],[w/2,.052]];
          for(let k of [1,-1])for(let j=0;j<=7;j++){
            const t=(k<0?7+j:j)*PI/14;
            p.push([k*(w/2-.158)+.158*Math.cos(t),h-.158+.158*Math.sin(t)])
          }
          const row=s=>p.map(([x,y])=>[x,y,s*.047]);
          const l=row(-1),r=row(1);
          face(l,'#847b73',textile);face(r,'#948b83',textile,undefined,undefined,true);
          for(let i=0;i<l.length;i++){
            const j=(i+1)%l.length;
            face([l[i],r[i],r[j],l[j]],'#a09a90',textile);
            pipe(r[i],r[j],.006,'#b4aea6',textile,5)
          }
          box(0,.049,0,w,.075,.086,'#45403c',metal)
        })
      };
      screen(0,-.459,w,0);
      for(let k of sides)screen(k*(w/2-.046),.078,.998,H);
      box(0,.754,-.055,w-.183,.063,.74,'#dec9ad',wood);
      for(const s of sides)pipe([s*(w/2-.044),.047,.57],[s*(w/2-.044),h-.149,.57],.005,'#6b615c',textile,5);
      box(0,1.265,-.399,w-.245,.034,.048,'#cfcac2',metal);
      plane(0,1.246,-.393,w-.272,.042,'#fffdea',lamp,true);
      for(let k of sides){
        box(k*(w/2-.236),.379,-.062,.037,.699,.485,'#cfc7ba',metal);
        box(k*(w/2-.284),.788,-.286,.084,.014,.069,'#635b56',metal)
      }
    });
    tally('隔音学习座');
    chair(0,.58,0,'#ae635f','sled')
  })
}
function canopy(){
  room(8,'冥想空间与吊顶');coffer();
  // Two small mirrored half-circles, each surrounded by individual acoustic
  // study booths. The central longitudinal path opens to both doorways.
  frame(0,-1.064,PI,()=>{
    for(const s of sides){
      crescent(s);
      for(const a of [-1.326,-.44,.44,1.326]){
        carrel(s*(1.587+2.025*cos(a)),2.025*sin(a),s*(H-a),true)
      }
      cylinder(1.874*s,.235,0,.223,.372,'#4972a4',32,textile);
      cylinder(1.874*s,.433,0,.228,.045,'#5480b5',32,textile);
      cylinder(1.874*s,.044,0,.173,.071,'#565658',20,metal);
      for(const y of [.415,.062])softHem(softRim(1.874*s,y,0,.452,.452,.224,8),.004,'#284574');
      for(const a of sides)for(const b of sides)cylinder(1.874*s+.126*a,.025,.126*b,.025,.05,'#282633',9,metal);
      seatPoint('独立脚凳',1.874*s,0,-s*H,1.145);
      tally('独立脚凳');
      block(1.874*s,0,.431,.431);
      for(const v of [-3.292,-1.658,-.058,1.521,3.127])carrel(s*7.816,v,-s*H,false);
      for(let k of sides)sofa(7.718*s,k*5.807,-s*H,'#3b619b',3);
    }
    mark('冥想空间',0,0);
    spot('quiet','冥想空间',-.175,2.089,-.003,-.002,'ev6ESMkVi',105)
  })
}
export function focalPoints(){
  gates(1,-13.76);gates(2,18.81);atrium();canopy()
}
