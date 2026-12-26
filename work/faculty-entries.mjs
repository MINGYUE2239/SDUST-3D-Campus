// Faculty portals reconstructed from two different generations of campus photos.
// See the J11 alumni photo (roof and lettering) and student congress (piers).
import {group,texture,face,PI,cos,sin} from './mesh.mjs';
import {sides,marble,clad,inscription,doors} from './site-kit.mjs';
import {entranceSteps,concrete,ash} from './streetscape.mjs';

const metal='#8c908c',steel='#464f53',dark='#242e30',pearl='#e5e3da';
const radius=38.41, front=3.556;
const surface=u=>front+radius-Math.sqrt(radius*radius-u*u);

// Build a thin cylindrical wall with real openings. Local +v faces the
// east walk. The old sign follows the curve instead of hovering over it.
function lintel(F){
  function arc(l,r,n,low,high){
    for(let k=0;k<n;k++){
      const a=l+(r-l)*k/n,b=l+(r-l)*(k+1)/n;
      const v0=surface(a),v1=surface(b),angle=-Math.atan2(v1-v0,b-a);
      const M=F.sub((a+b)/2,(v0+v1)/2,angle),w=Math.hypot(b-a,v1-v0);
      M.b(0,(low+high)/2,-.371,w+.016,high-low,.746,'#d2d2ce');
      if(low<1)M.block(0,-.37,w,.742);
    }
  }
  arc(-6.011,6.011,20,5.134,8.168);
  for(const s of sides){
    for(let [l,r,n,y] of [[6.011,7.108,1,.09],[7.108,9.053,3,4.614],[9.053,10.263,1,.09],
                   [10.263,12.533,3,4.614],[12.533,15.164,3,.09]]){
      if(s<0)arc(-r,-l,n,y,8.168);else arc(l,r,n,y,8.168)
    }
    const u=s*6.559,T=F.sub(u,surface(u),-Math.asin(u/radius));
    T.b(0,2.58,.052,.532,3.103,.068,'#bfbcb0');
    T.plane(0,2.58,.089,.511,3.082,marble,'#f4ebd8',.172,1.103);
    inscription(T,s<0?'电子信息工程学院':'电气与自动化工程学院',0,2.58,.097,.356,2.902,'#242119',true,'STKaiti');
    for(const j of sides)for(const k of sides)T.disc(.202*j,2.58+k*1.469,.103,.02,.02,.033,metal,6);
    T.b(0,5.779,.061,.473,.446,.115,'#c9c9c2');
    T.b(0,5.63,.129,.41,.028,.048,metal);
    T.b(0,4.478,.088,.554,.064,.188,'#aaaba2');
  }
  const labels=[
    ['电气与自动化工程学院',6.414,7.381,1.147],
    ['College of Electrical Engineering and Automation',6.486,6.528,.554]
  ];
  for(const [txt,half,y,h] of labels){
    const name='标识_J11_'+txt;
    texture(name,2048,h>1?204:92,(g,w,d)=>{
      const CN=h>1;
      g.textAlign='center';g.textBaseline='middle';
      g.font=(CN?'169px "STXingkai","STKaiti","KaiTi"':'bold 80px "Times New Roman",serif');
      function line(dx,dy){
        if(CN)[...txt].forEach((s,i)=>g.fillText(s,(i+.5)*w/txt.length+dx,d*.5+dy,w/txt.length));
        else g.fillText(txt,w*.5+dx,d*.5+dy,w-16)
      }
      g.fillStyle='#805632';line(2.7,3.9);
      const hue=g.createLinearGradient(0,0,0,d);
      for(let [v,c] of [[0,'#f1bf65'],[.4,'#fff5cb'],[.6,'#ffdf89'],[1,'#be8443']])hue.addColorStop(v,c);
      g.fillStyle=hue;line(0,0)
    },true);
    const N=48;
    for(let k=0;k<N;k++){
      const a=k/N,b=(k+1)/N,x=half*(2*a-1),X=half*(2*b-1);
      const p=(u,j)=>F.p(u,y+j*h*.5,surface(u)+.055);
      face([p(x,-1),p(X,-1),p(X,1),p(x,1)],'#fff',name,[[a,1],[b,1],[b,0],[a,0]]);
    }
  }
}
function canopy(F){
  // Six bays across, four deep. Standoffs carry green-tinted glazing
  // above the two chords. Each web converges on an inset lower node.
  const top=[-5.647,-3.919,-1.965,0,1.965,3.919,5.647],bottomX=[-4.85,-2.996,-0.989,0.989,2.996,4.85],zs=1.229;
  const T=(i,j)=>[top[i],4.615+j*.018,5.272-j*zs];
  const L=(i,j)=>[bottomX[i],4.066+j*.018,5.272-(j+.5)*zs];
  const strut=(p,q,r=.021)=>F.link(p,q,r,'#9b9b91',7);
  for(let j=0;j<=4;j++)for(let i=0;i<=6;i++){
    const t=T(i,j),[x,y,z]=t;
    F.disc(x,y,z,.065,.063,.094,'#9b978d',9);
    F.disc(x,y+.11,z,.028,.031,.167,metal,7);
    F.disc(x,y+.197,z,.056,.057,.018,steel,9);
    if(i<6)strut(t,T(i+1,j),.029);
    if(j<4)strut(t,T(i,j+1),.025);
    for(let s of sides)if((s>0&&i<6)||(s<0&&i>0)){
      strut([x,y+.049,z],[x+s*.124,y+.191,z],.011);
      F.disc(x+s*.124,y+.213,z,.029,.029,.028,steel,7)
    }
    if(j>=4||i>=6)continue;
    const bottom=L(i,j);
    for(let u of [i,i+1])for(let v of [j,j+1])strut(T(u,v),bottom);
    if(i<5)strut(bottom,L(i+1,j),.029);
    if(j<3)strut(bottom,L(i,j+1),.025);
    F.disc(...bottom,.059,.059,.091,metal,8);
  }
  group('J11／点支玻璃雨篷');
  for(let j=0;j<4;j++)for(let i=0;i<6;i++){
    let corner=(x,z,dx,dz)=>{
      const [u,h,v]=T(x,z);
      return F.p(u+dx,h+.221,v+dz)
    };
    const a=i? .009:-.118,b=i<5?-.009:.118,c=j?-.009:.159,d=j<3?.009:-.098;
    face([corner(i,j,a,c),corner(i+1,j,b,c),corner(i+1,j+1,b,d),corner(i,j+1,a,d)],'#91b8b7')
  }
}
export function electricalEntrance(A,data){
  group('J11／东门弧墙和双语院名');
  lintel(A);
  group('J11／东门三级踏步与立面');
  A.paving(0,11.273,51.751,22.091,.093,'#dedbd7','石板',4.028);
  for(let s of sides){
    A.paving(s*2.21,13.02,.266,15.705,.1,'#a97768','石板',3.374);
    A.paving(s*5.938,13.02,.178,15.705,.101,'#b68577','石板',3.374);
    A.paving(s*5.308,2.263,1.002,3.476,.687,'#4d4b40','草甸',2.16);
    for(let j=0;j<4;j++)A.instance('proto_bamboo',s*5.434,.673,.814+.692*j,.43+j%2*.065,j*2.462,.481+j%2*.061)
  }
  const land=4.139,run=.395,h=.098+3*.178;
  A.b(0,h/2,land*.5,12.06,h,land,concrete);
  A.paving(0,land*.5,12.06,land,h+.002,'#c8c5bf','石板',4.21);
  entranceSteps(A,0,land,11.736,3,.098,.178,run);
  (data.platforms??=[]).push([...A.xz(0,land*.5),12.051,land,h,3*run,A.a,1,.098,'J11',3]);
  for(const s of sides){
    const M=A.sub(s*6.109,0);
    M.b(0,.361,2.185,.332,.724,4.37,ash);
    const point=(u,y,v)=>M.p(u,y,v);
    for(const i of sides)face([point(i*.164,.057,4.365),point(i*.164,.057,5.473),
      point(i*.164,.34,5.473),point(i*.164,.724,4.365)],'#b6b9b8');
    face([point(-.164,.341,5.474),point(.164,.341,5.474),point(.164,.726,4.365),point(-.164,.726,4.365)],pearl);
    M.b(0,.179,5.45,.328,.333,.041,ash);
    M.block(0,4.829,.334,1.39)
  }
  A.b(0,2.498,.112,12.683,4.011,.215,'#d3d4d0');
  for(let s of sides){
    doors(A,4.48*s,.315,2.332,2.812,2,h,steel);
    A.b(3.026*s,2.088,.369,.225,2.895,.184,pearl);
    A.b(3.026*s,2.473,.482,.189,.364,.052,'#375e81');
  }
  doors(A,0,.342,5.697,2.696,6,h,dark);
  A.b(0,3.287,.445,5.71,.532,.126,'#172329');
  A.b(0,3.501,.394,11.91,.069,.236,ash);
  A.b(0,4.292,.163,13.086,1.524,.307,pearl);
  A.b(0,5.367,.086,13.423,.649,.15,concrete);
  A.g(0,11.081,.121,28.918,12.225,.157,'#708697');
  for(let k=-16;k<=16;k++)A.b(k*.887,11.26,.309,.102,12.47,.224,pearl);
  for(let i=0;i<3;i++)for(let d of [0,.821,2.691,3.392]){
    A.b(0,5.324+3.967*i+d,.314,28.926,.094,.198,pearl);
    if(d===2.691)for(let k=-16;k<16;k++){
      if((k*k+3*i+k*19+11)%7>3)A.b((k+.5)*.887,5.324+3.967*i+d+.368,.237,.761,.632,.041,k%2?'#a9aca0':'#684542')
    }
  }
  group('J11／东门钢桁架');
  canopy(A);
  group('J11／东门上部')
}
