// J4, west of the administration building. Local +z is south. Retain
// the setback in the mapped east wing and use the visible white spine,
// stairs and low north lab on the university's surveying-college panorama.
// The 2021 college photo constrains the inside of the EXTERIOR porch only.
import {group,PI,texture} from './mesh.mjs';
import {sides,frame,clad,redBrick,marble,glazing,keepClear,seeded} from './site-kit.mjs';
import {parapet,concrete,ash,white,steel,shrubs} from './streetscape.mjs';
const brick='#924939',al='#c2c6be',shadow='#363639',cream='#ded9ca',zinc='#7c8182';
const R=seeded(48383);
const level=[2.68,6.812,10.782,14.701],eave=16.661;
const led='J4 · 像素点阵',plaque='J4 · 金属铭牌';
function finishes(){
  // Shadow lines only. The crest, small characters on the plates, timestamp
  // and transient scrolling event message cannot stand in for current copy.
  texture(plaque,512,288,(g,w,h)=>{
    const v=g.createLinearGradient(35,0,403,h);
    v.addColorStop(0,'#c6c6b8');v.addColorStop(.4,'#f2efdc');v.addColorStop(.73,'#c1bdaf');v.addColorStop(1,'#e6decd');
    g.fillStyle=v;g.fillRect(0,0,w,h);
    g.strokeStyle='#445962';g.lineWidth=5;
    g.beginPath();g.arc(78,104,33,0,Math.PI*2);g.stroke();
    g.lineWidth=1.4;g.beginPath();g.arc(78,104,26,0,Math.PI*2);g.stroke();
    g.fillStyle='#48494a';
    for(let [x,y,l] of [[139,74,315],[139,106,251],[62,173,392],[98,197,325]]){
      for(let k=0;k<l;k+=7)if(R()>.09)g.fillRect(x+k,y,2+R()*3,y<130?12+R()*7:5+R()*4)
    }
    for(let i of sides)for(let j of sides){
      g.beginPath();g.arc(w/2+i*240,h/2+j*126,4,0,Math.PI*2);g.fill()
    }
  });
  texture(led,1856,168,(g,w,h)=>{
    g.fillStyle='#161519';g.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=6)for(let y=0;y<h;y+=6){
      g.fillStyle=R()>.35?'#552426':'#442020';g.fillRect(x,y,4.2,4.2)
    }
  });
}
function air(F,u,y,z=.051){
  F.b(u,y,z+.243,.914,.599,.464,'#bcbab1');
  F.plane(u,y,z+.488,.909,.589,'空调 · 风机');
  for(const k of sides)F.b(u+.338*k,y-.345,z+.281,.051,.08,.517,steel)
}
function light(F,u,y,v,w=1.824,h=1.787,lightFrame=false){
  F.plane(u,y,v,w,h,'银边窗','#eee9dd');
  for(const s of sides){
    F.b(u+s*w/2,y,v+.033,.059,h+.08,.146,lightFrame?white:shadow);
    F.b(u,y+s*h*.5,v+.038,w+.065,.062,.174,lightFrame?white:steel)
  }
  F.b(u,y-h*.5-.074,v+.107,w+.212,.084,.287,lightFrame?white:ash)
}
function paired(F,centres,first=0,count=4,vents=true){
  for(const [i,x] of centres.entries())for(let k=first;k<count;k++){
    for(const s of sides){
      light(F,x+s*1.46,level[k],.037,1.878,k>0?1.782:2.108);
      if(k&&vents&&((i+2*k)*(s+3)+i)%5<2)air(F,x+s*1.739,level[k]-1.296)
    }
  }
}
function porch(P,data){
  group('J4／南侧门廊和石阶');
  // Two returns, off-centre doorway, exposed ceiling beams. The side
  // opening continues past the right pier in the source photograph.
  const left=-3.305,right=3.265,h=4.701;
  clad(P,.912,2.414,-3.679,9.662,4.828,1.068,redBrick,'#f5ede5',3.117);
  P.b(left-.222,h/2,-1.565,.444,h,3.13,cream);
  P.b(right+.319,h/2,-.287,.638,h,.574,cream);
  P.b(1.049,h+.141,-1.561,9.807,.282,3.122,cream);
  P.b(-.049,4.489,-1.565,.282,.43,3.13,cream);
  P.b(3.492,4.549,-1.565,.292,.31,3.13,cream);
  P.block(left-.222,-1.565,.446,3.125);
  P.block(right+.319,-.288,.64,.579);
  P.block(.91,-3.46,9.94,1.018);
  const base=.072,n=5,rise=.147,run=.339,h0=base+n*rise,lip=-.099,top=lip-n*run;
  for(let j=0;j<n;j++){
    const y=base+(j+1)*rise,v=lip-run*j;
    P.b(-.02,y/2,v-run*.5,6.478,y,run,ash);
    P.paving(-.02,v-run*.5,6.486,run,y+.002,'#d4cec4','花岗岩铺面',2.106);
    P.b(-.02,y-.026,v+.01,6.489,.052,.024,'#afaa9f');
  }
  P.b(.64,h0*.5,(top-3.14)/2,7.896,h0,3.14+top,concrete);
  P.b(4.194,h0*.5,-1.407,1.823,h0,.788,ash);
  P.paving(.64,(top-3.14)/2,7.896,3.14+top,h0+.002,'#d9cfc2','花岗岩铺面',2.11);
  (data.platforms??=[]).push([...P.xz(-.02,(top-3.145)/2),6.495,3.145+top,h0,n*run,P.a,1]);
  data.platforms.push([...P.xz(4.182,-2.054),1.815,2.148,h0,.01,P.a,1]);
  P.block(3.211,-1.405,.113,.785);
  for(const s of sides){
    P.b(-.02+s*3.272,.401,-.847,.054,.802,1.39,'#ada69a');
  }
  group('J4／门框、电子屏与铭牌');
  P.g(0,2.192,-3.063,2.612,2.745,.099,'#344749');
  for(const s of sides){
    P.b(s*1.302,2.19,-3.061,.082,2.76,.142,'#93887b');
    P.b(s*.915,1.934,-2.974,.065,2.2,.085,'#988e80');
    P.b(s*.066,1.93,-2.956,.057,2.222,.075,'#736a5c');
    P.b(s*.14,1.845,-2.822,.031,1.05,.05,'#c2af88');
    for(let j of sides)P.b(s*.14,1.845+j*.473,-2.913,.035,.044,.169,'#c2af88')
  }
  P.b(0,2.997,-3.061,2.686,.11,.142,'#9e9785');
  P.b(0,.881,-3.067,2.684,.115,.116,steel);
  P.b(.153,3.8195,-3.035,6.266,.581,.236,'#242022');
  P.plane(.153,3.8195,-2.911,6.172,.51,led);
  for(const [a,b] of [[-2.87,-1.56],[1.52,2.84],[3.006,4.23],[4.445,5.682]]){
    const x=(a+b)/2;
    P.b(x,2.99,-3.111,b-a,.726,.064,'#bdbaa9');
    P.plane(x,2.99,-3.074,b-a,.726,plaque);
    if(a>4.4){P.b(x,3.817,-3.111,b-a,.641,.064,'#cbc6b2');P.plane(x,3.817,-3.074,b-a,.641,plaque)}
  }
  const west=P.sub(left,-1.603,PI/2);
  for(let i=-1;i<=1;i++)for(let k=0;k<3;k++){
    if(i<0&&k===2)continue;
    let x=i*.843,y=2.226+.641*k;
    west.b(x,y,.036,.791,.58,.063,'#afae9f');
    west.plane(x,y,.072,.788,.574,plaque)
  }
  west.b(-1.345,3.704,.182,.08,.078,.344,shadow);
  west.b(-1.381,3.704,.338,.235,.144,.117,shadow);
  west.b(-1.381,3.704,.409,.198,.108,.035,'#ece5cc');
}
export function miningBuilding(data,block){
  const F=frame(-266.943,11.682,.024,block);
  const b=data.buildings.find(q=>q.id===510567648);
  b.tags.name='J4';b.tags['building:levels']='4';
  const plan=[[-49.61,-46.42],[-49.61,0],[-46.783,0],[-46.783,15.873],[-33.591,15.873],[-33.591,0],[11.083,0],[11.083,-11.938],[50.676,-11.938],[50.676,-32.164],[-5.5,-32.164],[-5.5,-46.42]];
  b.p=plan.map(([u,v])=>F.xz(u,v));b.c=F.xz(-9.11,-21.41);
  b.source='J4 · university panoramas, archived plan and OSM outline';
  keepClear(data,[[-267.5,16.44,21.184,43.941],[-244.721,-13.523,62.933,29.053],[-308.329,11.571,22.811,45.097]]);
  finishes();
  // The 2016 plan, the 2020 plan and independent roof extraction all
  // show a short projection on the southwest, missing from the OSM trace.
  function bay(l,r,back,front,H=eave,base=.02,surface=redBrick){
    const x=(l+r)/2,z=(back+front)/2,w=r-l,d=front-back;
    clad(F,x,(base+H)*.5,z,w,H-base,d,surface,'#fff',3.951);
    if(base<1){
      F.block(x,z,w,d);
      F.b(x,.39,z,w+.08,.756,d+.087,'#9b978d');
    }
    if(H>=8.7)parapet(F,x,z,w,d,H,concrete,surface===redBrick?brick:cream,.52);
  }
  group('J4／东翼红砖墙、白色脊墙与玻璃楼梯间');
  bay(-5.5,46.691,-32.164,-11.938);
  bay(46.691,50.676,-30.992,-13.403,16.318,.016,marble);
  // Thin, higher wall running along the roof is clearly visible from J6.
  F.b(22.261,18.384,-21.66,56.563,3.407,3.077,'#dad8ce');
  F.b(22.261,20.128,-21.66,56.712,.131,3.222,white);
  for(let k=0;k<12;k++){
    F.b(-4.98+k*4.583,20.231,-21.66,1.044,.116,2.261,'#b5b6b1')
  }
  const E=F.sub(50.676,-22.198,PI*.5);
  for(let s of sides){
    let T=E.sub(s*4.834,0);
    for(let k=0;k<4;k++){
      let y=level[k]-.432;
      glazing(T,0,y,.089,6.841,3.274,3,steel,'银边窗',.128);
      T.b(0,y+1.795,.165,7.005,.432,.346,white);
      T.b(0,y-1.735,.178,7.018,.349,.342,white)
    }
    let B=F.sub(48.71,s>0?-30.992:-13.403,s>0?PI:0);
    glazing(B,0,8.681,.052,3.742,13.945,2,steel,'银边窗');
    for(let k=0;k<4;k++)B.b(0,4.514+3.937*k,.16,3.854,.204,.32,al)
  }
  E.b(0,10.083,.099,2.673,19.992,.316,'#dbdcd4');
  E.b(0,9.329,.342,2.076,15.409,.224,'#698599');
  E.g(0,9.329,.482,2.074,15.413,.111,'#456575');
  for(let i=0;i<8;i++)E.b(0,1.952+i*1.971,.586,2.108,.078,.133,al);
  E.b(0,17.984,.338,2.436,2.217,.398,white);
  E.b(0,15.913,.666,1.219,.762,.058,'#375572');E.sign('J4',0,15.913,.709,1.01,.703,white);
  for(let j of sides){
    const M=F.sub(0,j<0?-32.164:-11.938,j<0?PI:0);
    // Eight separate upper openings followed by a white inset bay.
    const offset=j<0?-1:1;
    paired(M,[43.22,36.3,29.38,22.46].map(x=>x*offset));
    for(const x of [32.817,15.812]){
      M.b(x*offset,8.488,.229,.234,16.951,.48,'#b7b3ad');
      M.b(x*offset,8.471,.513,.093,16.861,.094,steel)
    }
    const T=M.sub(15.124*offset,.056);
    T.b(0,10.439,.136,7.942,12.769,.278,white);
    for(let k=0;k<4;k++){
      glazing(T,0,level[k],.33,7.714,1.949,4,al,'暗铜窗',.117);
      if(k>0)air(T,1.362,level[k]-1.416,.328)
    }
    if(j<0)paired(M,[-7.447,-.825])
  }
  group('J4／北侧低跨与西翼');
  bay(-49.61,-32.902,-46.42,-.021,17.487);
  bay(-32.902,-5.5,-46.42,-32.164,8.86);
  bay(-32.902,-5.5,-32.164,-11.938,18.514);
  bay(-46.783,-33.591,-.069,15.873,13.091);
  const N=F.sub(0,-46.42,PI);
  paired(N,[45.367,37.675]);
  for(let i=0;i<5;i++)for(let k=0;k<2;k++)light(N,8.197+i*5.371,level[k],.069,3.61,2.464,true);
  const high=F.sub(0,-32.164,PI);
  paired(high,[9.021,15.729,22.44,29.118],2);
  const west=F.sub(-49.61,0,-PI/2);
  paired(west,[-42.56,-35.116,-27.659,-20.206,-12.752,-5.297]);
  const ret=F.sub(-32.902,-39.311,PI*.5);
  for(let k=2;k<4;k++)for(let j=0;j<3;j++)light(ret,j*4.421-4.421,level[k],.043,1.439,1.747);
  let W=F.sub(-40.187,15.873);
  paired(W,[-3.132,3.132],0,3,false);
  for(let s of sides)paired(W.sub(6.596*s,-7.796,s*PI*.5),[-3.745,3.745],0,3,false);
  for(let k=0;k<4;k++){
    let M=F.sub(11.083,-6.135,PI/2);
    light(M,-2.143,level[k],.061);light(M,2.149,level[k],.061)
  }
  group('J4／前楼与南侧入口上方');
  bay(-32.902,11.083,-11.938,-4.205);
  bay(-32.902,-4.193,-4.204,0);
  bay(5.191,11.083,-4.204,0);
  bay(-4.193,5.191,-4.204,0,eave,4.702);
  F.b(-3.999,2.369,-2.102,.514,4.723,4.206,brick);F.block(-3.999,-2.102,.511,4.201);
  F.b(4.829,2.345,-1.521,.754,4.69,3.016,cream);F.block(4.829,-1.521,.754,3.016);
  F.b(4.182,2.346,-.419,.579,4.692,.791,cream);F.block(4.182,-.419,.579,.791);
  paired(F,[-29.191,-22.126,-15.074,-8.01,7.957]);
  F.b(.04,10.719,.179,8.783,12.032,.363,cream);
  for(let k=1;k<4;k++){
    glazing(F,0,level[k],.39,7.963,2.794,4,al,'银边窗');
    F.b(0,level[k]-1.479,.556,8.224,.133,.377,'#c3c5bc')
  }
  porch(F,data);
  group('J4／石板前庭和树池');
  F.paving(0,6.829,22.517,13.704,.091,'#ebdcd0','石板',4.047);
  F.paving(.513,17.815,7.831,13.867,.094,'#dfd5c6','人行道 · 透水砖',3.603);
  F.line([[.352,23.78],[-.184,28.56]],7.628,.089,concrete,'人行道 · 透水砖',3.617);
  F.line([[-32.617,2.427],[-9.183,2.427]],3.671,.084,concrete,'石板',3.938);
  F.line([[7.811,2.427],[56.66,2.427],[69.81,2.427]],3.664,.086,concrete,'石板',3.886);
  for(let s of sides){
    F.paving(s*3.71,5.979,.542,11.872,.104,'#ae8c79','花岗岩铺面',3.56);
    shrubs(F,[[s*5.287,20.552],[s*5.287,13.899],[s*12.006,13.899]],.963,'proto_bush0',.117);
    for(let k=0;k<3;k++)F.instance('proto_treePlane'+k%2,s*(7.951+k*5.282),.07,17.423+(k%2)*3.033,1.011,R()*6);
    F.instance('proto_lamp',s*6.462,.098,13.501,1,.148)
  }
}
