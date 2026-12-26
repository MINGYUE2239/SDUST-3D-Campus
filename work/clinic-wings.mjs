// Qingdao campus hospital. Public EXTERIORS. School tour 校医院南, plus
// https://houqin.sdust.edu.cn/fwdt/jydy/yyjj.htm for the east approach.
// Both wings use the existing survey footprint. +u on the long face is east.
import {PI,group,face} from './mesh.mjs';
import {sides,marble,redBrick,clad,doors} from './site-kit.mjs';
import {entranceSteps,parapet,bed,shrubs,steel,white} from './streetscape.mjs';
const pale='#eceae4',ash='#b9b5a8',stone='#9b988e',frame='#484d49',green='#748d8d',wood='#70473d';
function brick(A,x,y,v,w,h,d){
 clad(A,x,y,v,w,h,d,redBrick,'#cebbbd',4.41)
}
function windowBay(A,u,y,v,w,h,k=0,post=true){
 const rib='#414948';
 A.g(u,y,v,w,h,.103,['#344144','#445553','#476164','#52666b','#3a4d56'][Math.abs(k)%5]);
 for(const s of sides){
   A.b(u+w*s/2,y,v+.059,.074,h,.121,rib);
   A.b(u,y+h*s/2,v+.056,w+.097,.076,.113,rib)
 }
 if(post)A.b(u+.131*w,y,v+.077,.062,h,.085,rib);
 A.b(u,y+h*.201,v+.077,w,.063,.082,rib);
 A.b(u,y-h*.5-.061,v+.137,w+.291,.085,.269,'#ceccc6');
 if(k%4===3&&post)A.b(u-.181*w,y+.322*h,v+.073,w*.562,h*.197,.022,'#899798')
}
function unit(A,u,y,v){
 A.b(u,y,v,1.037,.604,.468,'#dbdad2');
 A.b(u+.283,y,v+.237,.237,.527,.056,'#adafae');
 A.link([u-.137,y,v+.216],[u-.137,y,v+.27],.216,'#868b86',12);
 for(let j=-2;j<3;j++)A.b(u-.137,y+.073*j,v+.277,.432-j*j*.031,.016,.023,'#aaaba1');
 for(let s of sides)A.b(u+s*.356,y-.322,v,.037,.042,.631,'#7e7e7b');
}
function canopy(A,u,y,z,w,d,n){
 const G=A.sub(u,z);
 G.g(0,y,d*.5,w,.052,d,'#869996');
 G.b(0,y-.061,d-.039,w,.091,.078,'#bdc1b7');
 for(let j=0;j<=n;j++){
    let a=(j/n-.5)*w;
    G.b(a,y-.082,d*.5,.079,.141,d+.14,steel);
    if(j>0&&j<n&&j%2===1){
      G.link([a,y,d-.141],[a,y+1.898,.011],.022,steel,8);
      G.b(a,y+1.898,.047,.112,.114,.148,steel)
    }
 }
}
function stairs(A,data,u,z,w,n){
 const landing=1.187,run=.331,dy=.139;
 const h=entranceSteps(A,u,z+landing,w,n,.102,dy,run);
 A.b(u,h*.5,z+landing*.5,w,h,landing,stone);
 data.platforms.push([...A.xz(u,z+landing*.5),w,landing,h,n*run,A.a,1,.102]);
 return h
}
function returnWing(A,x,h,w,d){
 brick(A,x,h*.5,.5*d,w,h,d);
 A.b(x,h+.055,.5*d,w+.034,.134,d+.055,pale)
}
function south(S,data){
  const A=S.sub(-5.587,-29.28,-PI/2);
  group('校医院／南翼西段立柱');
  // The end stairwell and five narrow brick fins flank the six glazed bays.
  returnWing(A,-27.211,8.74,4.026,1.227);
  windowBay(A,-27.176,4.514,1.308,1.121,5.539,2);
  for(let j=0;j<6;j++){
    const u=-23.476+j*3.02;
    for(let k=0;k<2;k++)windowBay(A,u,2.263+4.15*k,.114,1.852,2.26,j+k);
    if(j<5){
       const m=u+1.51;
       brick(A,m,4.043,.292,.791,8.026,.619);
       A.b(m,8.077,.326,.882,.105,.765,'#d1c9bc')
    }
  }
  group('校医院／南翼五条窗和玻璃雨篷');
  const axis=-3.936;
  brick(A,axis,6.647,.443,8.49,4.502,.918);
  for(let k=-2;k<=2;k++)windowBay(A,axis+k*1.3,6.436,.984,.565,2.325,1,false);
  const landing=stairs(A,data,axis,.248,8.712,4);
  for(let s of sides){
    const u=axis+s*1.809;
    doors(A,u,.195,3.412,3.391,4,landing,frame);
    A.b(axis+s*3.675,2.379,.239,.171,4.031,.511,pale)
  }
  canopy(A,axis,4.231,.412,8.275,1.908,8);
  // East half has a continuous low brick lintel, a colonnade and individual
  // condenser units. A projecting corner entry has nine narrow steel ribs.
  group('校医院／南翼东段和挑梁');
  brick(A,12.459,4.496,.529,24.767,.976,1.113);
  for(let j=0;j<7;j++){
    const u=1.751+3.552*j;
    windowBay(A,u,6.748,.102,1.674,1.951,3+j);
    if(j<6){
      windowBay(A,u,2.598,.114,1.341,2.22,j);
      A.b(u+1.78,2.181,.623,1.076,4.002,.987,pale)
    }
    if([0,1,3,5].includes(j))unit(A,u+1.082,5.402,.49)
  }
  unit(A,1.641,5.396,.512);unit(A,13.075,5.39,.519);
  brick(A,24.977,2.177,1.547,8.477,4.293,3.103);
  A.b(24.938,4.341,1.524,8.575,.128,3.28,pale);
  for(let j=0;j<9;j++){
    const u=20.991+j*.976;
    A.b(u,6.045,2.951,.164,3.43,.172,wood);
    A.b(u,7.768,1.478,.161,.203,3.126,wood)
  }
  const east=23.882;
  const h=stairs(A,data,east,3.136,5.751,5);
  doors(A,east,3.214,4.476,2.858,4,h,frame);
  canopy(A,east,3.744,3.213,4.849,1.704,6);
  for(let q of [-1,1])A.b(east+q*2.473,2.035,3.215,.244,3.648,.395,'#815349');
  // Keep the side walk in front of the dark brick enclosure clear.
  A.block(24.915,1.506,8.525,3.091);
  A.block(-27.211,.611,4.036,1.244);
  for(let j=0;j<5;j++)A.block(-21.966+j*3.02,.379,.811,.775);
  for(let j=0;j<6;j++)A.block(3.531+3.552*j,.621,1.069,.987);
  const C=S.sub(5.594,-29.28,PI/2);
  for(let j=0;j<14;j++)for(let k=0;k<2;k++)windowBay(C,(j-6.5)*4.043,2.561+k*3.79,.041,1.897,2.13,j+k);
  group('校医院／南楼屋面设备');
  for(let v of [-54.19,-41.819,-18.527,-10.221]){
    S.b(.781,9.302,v,.996,1.421,1.049,pale);S.b(.781,10.052,v,1.32,.091,1.324,white)
  }
  for(let v of [-33.693,-14.531]){
    S.b(1.436,9.215,v,3.403,1.234,1.757,'#dde2dd');
    S.b(-.34,9.221,v,.192,1.166,1.53,'#6e7376');
    for(let j=-2;j<=2;j++)S.b(-.445,9.209+j*.205,v,.063,.055,1.51,'#b5b9b8')
  }
  // Centre of each approach, used for actual walk tests.
  data.clinicDoors=[{name:'南翼西段',p:A.xz(axis,1.127),out:A.xz(axis,6.32),y:landing},{name:'南翼东段',p:A.xz(east,4.121),out:A.xz(east,8.104),y:h}];
  return A
}

function louvers(A,u,y,v,w,h){
  A.b(u,y,v,w,h,.461,'#dad9d1');
  for(let j of sides)A.b(u+w*.497*j,y,v+.233,.05,h+.051,.108,'#bdbeba');
  for(let j=0;j<18;j++)A.b(u,y+h*((j+.5)/18-.5),v+.251,w-.07,.043,.163,'#aaaead');
  for(let j of [-1,0,1])A.b(u,y+h*.5*j,v+.251,w,.097,.163,'#f0eee9')
}
function north(N){
  const B=N.sub(-8.476,-29.16,-PI/2);
  group('校医院／北楼南面红框与遮阳百叶');
  // The public panorama distinguishes two western windows, six in the brick
  // frame and eight in the white section. The rear follows the same spacing.
  brick(B,-10.667,8.244,.214,21.957,7.965,.461);
  for(let i=0;i<16;i++){
    const x=(i-7.5)*3.548;
    const v=i>=2&&i<=7?.51:.111;
    for(let l=0;l<3;l++){
      const y=2.544+l*3.727;
      windowBay(B,x,y,l?v:.097,l?1.745:1.327,l?1.829:2.397,i+l,l>0);
      if(l&&i!==7&&i<15)louvers(B,x+1.757,y-.231,v+.203,1.286,3.226)
    }
  }
  const D=N.sub(8.475,-29.16,PI/2);
  for(let i=0;i<14;i++){
    for(let l=0;l<3;l++)windowBay(D,(i-6.5)*4.021,l*3.725+2.463,.09,1.911,2.047,l+i);
    if(i%3===0)brick(D,(i-6.5)*4.021-1.916,6.11,.156,.422,12.094,.34)
  }
  for(let s of sides){
    const E=N.sub(0,s===1?0:-58.372,s===1?0:PI);
    for(let i=-1;i<=1;i++)for(let l=0;l<3;l++){
      windowBay(E,1.409+i*3.576,2.477+l*3.79,.091,1.839,2.051,l+2*i)
    }
  }
  group('校医院／北楼屋面');
  for(let j=0;j<4;j++){
    const u=[-52.57,-24.393,-16.108,-5.028][j],w=[5.961,3.334,3.946,6.351][j];
    N.b(4.769,13.619,u,5.801,2.356,w,pale);parapet(N,4.769,u,5.848,w+.11,14.815,pale,white,.273);
    windowBay(N.sub(4.769,u+w*.5),0,13.823,.167,1.817,.881,0)
  }
  for(let j=-7;j<=7;j++)for(let i of [-1,1]){
    let v=-29.174+3.66*j;
    N.disc(-3.324+i*1.802,12.742,v,.101,.113,.528,'#8d9291',8);
    N.disc(-3.324+i*1.802,13.023,v,.181,.185,.067,'#d0d1ce',8)
  }
}
export function clinicWings(data,F,S,N){
 const A=south(S,data);north(N);
 group('校医院／连廊与庭院');
 // The green covered axis and the white returns are visible over the south wing.
 const G=F.sub(-.112,-20.345);
 G.b(0,2.107,0,30.495,4.164,5.046,pale);
 G.block(0,0,30.342,5.017);
 G.g(0,4.287,0,30.653,.211,5.27,'#79978e');
 for(let k=-13;k<=13;k++)G.b(1.114*k,4.421,0,.053,.062,5.283,'#adc6c1');
 for(let j of sides){
    G.b(0,4.276,2.653*j,30.671,.291,.167,pale);
    const H=G.sub(0,2.544*j,j===1?0:PI);
    for(let i=-6;i<=6;i++)windowBay(H,i*2.22,2.251,.069,1.812,2.614,2)
 }
 // Paved forecourt, planted islands and edge shrubs.
 group('校医院／南楼前庭');
 for(let [x,v,w,d] of [[-21.96,4.214,12.69,6.648],[-11.917,5.056,5.211,4.226],[6.91,5.25,10.282,4.978]]){
    bed(A,x,v,w,d,null,.8,.103);
    for(let j of [-1,0,1]){
      A.instance('proto_tree'+(j===1?2:3),x+j*w*.271,.183,v+j*.643,j?.526:.698,1.36*j,.653)
    }
    shrubs(A,[[x-w*.422,v+d*.369],[x+w*.422,v+d*.369]],.566,'proto_bush2',.18);
    A.block(x,v,w-.283,d-.264)
 }
 for(let j=0;j<7;j++){
    const v=-6.056+1.482*j;
    N.instance('proto_bush1',v, .222,1.104,.602,j*1.57,.498)
 }
 for(let j of sides){
    S.b(4.473,6.623+j*.906,.291,2.119,.071,.084,frame);
    S.b(4.177+j*.637,6.653,.281,.086,3.01,.088,frame)
 }
 const P=S.sub(5.628,-.786,PI/2);
 windowBay(P,0,6.698,.087,1.251,3.021,3);
 S.b(3.63,9.973,-3.681,2.842,1.836,2.663,'#4c575e');
 for(let j of [-1,1])S.b(3.638+j*1.378,9.966,-2.271,.128,1.917,.167,'#353e41')
}
