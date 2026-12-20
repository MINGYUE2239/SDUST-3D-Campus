// Open courtyards on the east and west sides of Taishan Square.
// Positions come from the nadir photo and mapped holes. Passage openings
// are estimates from the visible gallery, not surveyed interior plans.
import {PI,texture} from './mesh.mjs';
import {sides,seeded,clad,redBrick,marble} from './site-kit.mjs';
import {white,steel,bed,parapet,concrete} from './streetscape.mjs';
import {course,ribbon,vent} from './academic.mjs';
const R=seeded(273835);
const grey='#b4ada4',sill='#d5cec1',red='#a34c39';
export function forecourt(F,no,w){
  const west=no==='J2',frontage=west?70.031:70.983;
  F.paving(0,12.217,frontage,24.178,.088,'#aba69f','石板',5.091);
  F.paving(0,8.177,14.722,16.234,.095,'#e8e2d5','石板',4.975);
  F.paving(0,3.447,w+1.961,4.092,.089,'#cdcabd','石板',4.96);
  // Perpendicular bays flank the door. The three planted islands start
  // beyond the manoeuvring aisle rather than immediately below the windows.
  for(const s of sides){
    const u=11.778,step=2.644;
    F.paving((u+step*4)*s,3.58,step*8.36,5.829,.093,'#b8b2a8','石板',5.033);
    for(let i=0;i<=8;i++)F.paving((u+i*step)*s,3.719,.093,5.292,.107,'#f0dba0');
    F.paving((u+4*step)*s,1.125,8*step,.104,.107,'#f0dba0');
    for(let k=0;k<8;k++){
      const x=(u+step*(k+.5))*s;
      for(let t of sides){
        F.b(x+.673*t,.172,1.791,.444,.142,.172,'#49484a');
        F.b(x+.673*t,.249,1.785,.204,.025,.149,'#e5b758')
      }
    }
    F.paving(s*15.731,15.144,.088,5.347,.112,'#f3dfaa');
    F.paving(s*18.433,16.379,.109,7.732,.112,'#f3dfaa');
    const A=F.sub(s*.5*(west?51.024:53.416),west?17.239:16.301);
    bed(A,0,0,west?15.689:16.882,west?10.682:9.949,null,1,.106);
    for(let j of sides)A.instance('proto_treePlane'+(j>0?1:0),j*3.936,.199,.189,R()*.262+.87,R()*6.238);
    for(let i=0;i<8;i++)A.instance('proto_greenPom',(i-3.5)*1.874,.193,-3.933,R()*.459+.984,R()*6.217);
    for(let k of sides)A.instance('proto_bush'+(s===1?2:1),k*6.633,.215,-.69,1.982,R()*6.204);
    F.instance('proto_lamp',9.71*s,.042,14.713,.88,1.493*s);
    F.instance('proto_bench',11.571*s,.101,14.863,1,.051)
  }
  const C=F.sub(0,west?19.135:18.482);
  bed(C,0,0,12.324,6.557,null,1,.106);
  for(let i=-3;i<=3;i++)for(let k of sides){
    C.instance('proto_greenPom',i*1.636,.206,k*1.331,R()*.429+1.179,R()*6.189)
  }
  for(let i of [-1,1])C.instance('proto_tree0',3.189*i,.173,.227,.732,R()*5.724);
  C.block(0,0,11.941,6.104);
  for(let n=-6;n<=6;n++){
    if(Math.abs(n)===1)continue;
    const a=n*5.124;
    F.paving(a,8.709,.279,.502,.112,'#797776');
    for(let j=-2;j<=2;j++)F.paving(a,8.709+j*.081,.242,.026,.121,'#3e4646')
  }
}
function chemistryElevation(A,w,bays){
  // Two-light dark windows, protected lower sashes, pale base and white
  // downpipes. Ten-metre wings use the same panel rhythm as the long walls.
  clad(A,0,2.131,.04,w,4.186,.152,marble,'#e1dfdd',3.712);
  for(let i=0;i<bays;i++){
    const u=w*((i+.5)/bays-.5),b=Math.min(2.264,w/bays*.612);
    for(let j=0;j<5;j++){
      const y=2.369+j*3.963;
      A.plane(u,y,.169,b,j?2.124:2.455,'砖楼窗','#dfebf3');
      A.b(u,y-(j?1.082:1.253),.234,b+.146,.088,.281,sill);
      if(!j)A.plane(u,y,.247,b+.024,2.458,'J2 底层保护网','#f7f7f5',b/2.035,1.163);
      if(i%2===0&&j<4&&(j<2||i%3))vent(A,u+w/bays*.437,y-.831,.204)
    }
    if(i===1||i===bays-2){
      const x=u-w/bays*.487;
      A.link([x,.317,.299],[x,20.514,.299],.073,white,8);
      for(let j=0;j<5;j++)A.b(x,1.015+j*3.963,.284,.185,.057,.189,'#858c91')
    }
  }
  for(let j=1;j<=5;j++)A.b(0,j*3.952+.241,.174,w,.143,.186,sill)
}
export function rearGallery(data,F,w,d,bk,H,halls){
  texture('J2 底层保护网',512,512,(g,w,h)=>{
    g.lineWidth=1.755;g.strokeStyle='#716e66';
    for(let i=-14;i<=28;i++){
       const x=w*i/14;
       g.beginPath();g.moveTo(x,0);g.lineTo(x+w,h);
       g.moveTo(x,0);g.lineTo(x-w,h);g.stroke()
    }
  },true);
  const B=F.sub(0,-d,PI),width=5.847,clear=3.521;
  const openings=halls.map(([l,r])=>-(l+r)/2).sort((a,b)=>a-b);
  clad(B,0,(clear+H)*.5,-bk*.5,w,H-clear,bk,redBrick);
  parapet(B,0,-bk*.5,w,bk,H,concrete,'#914c3b',.674);
  let l=-w/2;
  for(const u of [...openings,w/2+width*.5]){
    const L=u-width*.5-l,x=l+L*.5;
    B.block(x,-bk*.5,L,bk);
    clad(B,x,clear*.5,-bk*.5,L,clear,bk,marble,'#e4e4dc');
    const n=Math.max(1,Math.round(L/4.22));
    for(let i=0;i<n;i++){
      let a=x+L*((i+.5)/n-.5);
      B.plane(a,2.183,.024,2.328,2.035,'砖楼窗');
      B.plane(a,2.183,.043,2.333,2.051,'J2 底层保护网','#efedeb',1.171,1.052);
      B.b(a,1.188,.087,2.424,.148,.319,grey)
    }
    l=u+width/2
  }
  course(B,0,clear+.173,.035,w-1.294,19,4);
  for(let u of openings){
    const A=B.sub(u,0);
    A.paving(0,-bk*.5,width+.019,bk+6.711,.102,'#c8c3b9','石板',3.702);
    A.b(0,clear+.124,-bk*.5,width+.097,.241,bk+.223,'#bebaa9');
    for(let i=0;i<3;i++){
      const z=-bk*(i+.5)/3;
      A.b(0,clear-.086,z,width,.192,.289,grey);
      A.b(0,clear-.194,z,1.427,.055,.147,white)
    }
    for(let s of sides){
      A.b(s*(width*.5+.112),1.789,-bk*.5,.369,3.596,bk+.482,sill);
      for(let i=0;i<3;i++)A.b(s*(width*.5-.107),1.707,-bk*(i+.5)/3,.142,3.504,.334,concrete);
      A.b(s*3.11,11.84,.242,.44,16.526,.706,red)
    }
    for(let j=0;j<4;j++)ribbon(A,0,5.867+j*3.971,.257,width,3.007,4,'天光窗',steel);
    (data.testPaths??=[]).push({label:'J2 '+(u<0?'北':'南')+'院西侧架空通道（估位）',path:[A.xz(0,3.631),A.xz(0,-bk-3.967)]})
  }
}
export function courtWall(A,w){chemistryElevation(A,w,Math.round(w/4.241))}
function rearInside(F,w,p){
 const bay=(w-p)*.5;
 for(let k of sides){
   const A=F.sub(k*(w+p)*.25,0);
   A.plane(0,1.97,.031,bay-.121,3.518,'天光窗','#fff',2);
   A.b(0,.549,.072,bay,.966,.193,grey);
   for(let i=0;i<4;i++)A.b((i-1.5)*bay/3,2.013,.11,.085,3.941,.147,steel)
 }
 for(let j=0;j<4;j++){
   const y=5.793+j*3.955;
   ribbon(F,0,y,.056,w-.222,3.035,10,'天光窗','#5c7376');
   F.b(0,y-1.882,.141,w,.762,.248,red);
   F.b(0,y-2.264,.217,w,.159,.394,sill);
   for(let k of sides)F.b(k*p*.5,y,.194,.41,4.029,.438,red)
 }
}
export function j2Square(F,x,y,w,len){
  const A=F.sub(x,y),C=A.sub(0,-2.078);
  A.paving(0,0,w-.076,len-.08,.096,'#359f80','塑胶颗粒',2.696);
  C.paving(0,0,9.127,18.225,.106,'#d34a52','塑胶颗粒',2.696);
  for(let s of sides){
    C.paving(s*4.511,0,.072,18.045,.12,'#efa4a2');
    C.paving(0,s*8.996,9.051,.072,.12,'#edaca4');
    // The school event photographs show square white marks on the
    // red-and-green interlocking floor, not fixed spectator seating.
    for(let i=-5;i<=5;i++)C.paving(i*1.142,s*8.481,.239,.175,.128,'#e6dfde');
    const side=w*.5-1.346;
    for(let i=-2;i<=2;i++)A.instance('proto_bamboo',s*side,.287,i*1.461-10.762,.62,R()*6,.623);
    A.b(s*side,.218,-10.762,1.021,.372,7.198,grey);
    A.paving(s*side,-10.762,.963,7.027,.41,'#685945');
    A.block(s*side,-10.762,1.013,7.114);
    const Q=A.sub(s*(w*.5-.684),0,s<0?PI/2:-PI/2);
    for(let v of [-5.221,1.346,7.384]){
      Q.b(v,1.092,.016,.049,1.968,.058,steel);
      Q.b(v,1.591,.051,1.02,1.21,.137,'#914027');
      Q.b(v,1.573,.128,.961,.935,.026,'#d4ba89');
      for(let j=0;j<4;j++)Q.b(v,1.83-j*.138,.147,.784,.016,.011,'#86765f')
    }
  }
  C.paving(0,0,9.074,.075,.132,'#e9aaa3');
  const P=A.sub(0,len/2,PI);
  chemistryElevation(P,w,Math.round(w/4.281));
  P.b(0,.374,1.681,13.675,.625,2.88,'#b6a69d');
  P.paving(0,1.681,13.699,2.885,.691,'#bfb2a9','樱花红石岛板',4.741);
  for(let j=0;j<=3;j++)P.b(0,.147+j*.156,3.875-j*.221,12.473,.133,.379,'#c7b6a8');
  P.block(0,1.577,13.578,2.973);
  // Ground passage and its four glazed gallery levels.
  rearInside(A.sub(0,-len*.5+.153),w,5.847)
}
export function j3Garden(F,x,y,w,len){
  const A=F.sub(x,y);
  A.paving(0,0,w-.021,len-.023,.091,'#c5aba1','石板',5.231);
  for(let j=-3;j<=3;j++){
    if(Math.abs(j*4.529)<w/2)A.paving(j*4.529,0,.323,len,.099,'#c5c6bd','石板',4.476);
    A.paving(0,j*4.529,w,.325,.102,'#c4c6c1','石板',4.476)
  }
  // One compact planted island in each court in the reference year.
  bed(A,0,1.087,10.461,10.164,null,1,.11);
  A.instance('proto_treePlane0',0,.186,1.087,1.318,R()*6);
  for(let i=0;i<12;i++){
    const a=PI*i/6;
    A.instance('proto_bush'+i%3,3.511*Math.sin(a),.215,1.087+3.564*Math.cos(a),1.823,R()*6)
  }
  for(let s of sides)for(let j of sides){
    A.b(4.123*s,.399,1.087+4.853*j,1.163,.351,.323,concrete);
    A.b(s*4.123,.603,1.087+4.853*j,1.286,.085,.387,'#bfb1a0')
  }
}
