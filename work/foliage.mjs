import {texture,face,group,PI,cos,sin,tone,batches} from './mesh.mjs';
// A private stream keeps the tree geometry independent of the campus layout.
let seed=1475051;
const R=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const pick=a=>a[Math.floor(R()*a.length)],turn=2*PI;
const atlas='树叶与树皮',W=2048;

// The first two quadrants are diffuse deciduous foliage masks. The lower
// left is a hanging spray and a separate bark strip. The lower right is
// an oriented conifer bough, from the base (bottom) toward the sunlit tip.
function atlasPaint(g){
 function tile(i){
   g.save();g.translate(i%2*1024,(i>>1)*1024);g.scale(4/3,4/3);
   g.translate(51,51);g.scale(666/768,666/768);
   g.beginPath();g.rect(5,5,758,758);g.clip();
 }
 function twig(x,y,u,v,w,col='#857867'){
   g.lineCap='round';g.strokeStyle=col;g.lineWidth=w;
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
 }
 function leaf(x,y,a,r,t,L){
   const dx=r*cos(a),dy=r*sin(a),w=t*(.77+.45*R());
   const green=Math.min(255,L),red=green*(.91+R()*.14),blue=green*(.75+R()*.24);
   g.fillStyle='rgb('+Math.floor(red)+','+Math.floor(green)+','+Math.floor(blue)+')';
   g.beginPath();g.moveTo(x-dx,y-dy);
   g.quadraticCurveTo(x-dx*.18-dy*w,y-dy*.18+dx*w,x+dx,y+dy);
   g.quadraticCurveTo(x-dx*.08+dy*w*.72,y-dy*.08-dx*w*.72,x-dx,y-dy);
   g.fill()
 }
 for(let t=0;t<2;t++){
   tile(t);
   const tufts=[];
   for(let b=0;b<(t?22:28);b++){
     const a=b*2.4+R()*.38,d=(b<5?3:b<11?75:170)+R()*(t?112:103);
     const x=384+cos(a)*d,y=374+sin(a)*d,midX=375+cos(a+.2)*d*.43,midY=390+sin(a+.2)*d*.51;
     twig(384,435,midX,midY,2+R()*2);
     twig(midX,midY,x,y,1.7);
     for(let j=0;j<5;j++){
       const da=a+(R()-.5)*3.8,d2=18+R()*62,X=x+cos(da)*d2,Y=y+sin(da)*d2;
       twig(x,y,X,Y,1.8);
       tufts.push([X,Y,(t?29:35)+R()*(t?30:37),(139+R()*104)*(1.18-Y/1520),da]);
     }
   }
   tufts.sort((a,b)=>a[3]-b[3]);
   for(const [x,y,r,L,a] of tufts){
     for(let j=0;j<(t?10:13);j++){
       const da=a+(R()-.5)*6.2,dx=cos(da),dy=sin(da),len=(.26+.73*R())*r;
       twig(x,y,x+len*dx,y+len*dy,1.7);
       for(let k=0;k<10;k++){
         const f=(k+R())*.1,h=len*f,s=da+(k%2?1:-1)*(.39+R()*1.01),w=4.6+R()*(t?9:7);
         leaf(x+dx*h+cos(s)*w*.61,y+dy*h+sin(s)*w*.62,s,w,t?.82:.64,L*(.69+R()*.37+.11*f));
       }
     }
   }
   g.restore();
 }
 tile(2);
 // Long thin willow blades attached to draping branchlets.
 for(let i=0;i<13;i++){
   let x=284+R()*262,y=14;const l=22+Math.floor(25*R()),vx=R()*9-4.5;
   for(let j=0;j<l;j++){
     const u=x+sin(.28*j+i)*4+vx,v=y+15.5;
     twig(x,y,u,v,4-j*.072);
     for(let k=0;k<4;k++){
       let a=PI*.5+(k%2?1:-1)*(.48+R()*.85);
       leaf(x+cos(a)*29,y+sin(a)*17,a,22+R()*30,.31,135+R()*113);
     }
     x=u;y=v;
   }
 }
 g.fillStyle='#dbd3c7';g.fillRect(0,0,166,768);
 for(let k=0;k<1240;k++){
   const x=R()*169,y=R()*803-110,len=6+R()**3*172;
   twig(x,y,x+R()*8-4,y+len,R()**2*6+.6,pick(['#493d324b','#48393073','#fff8e654','#6252456b']));
 }
 g.restore();
 tile(3);
 function frond(x,y,u,v,k,L){
   const a=Math.atan2(v-y,u-x),len=Math.hypot(u-x,v-y);
   twig(x,y,u,v,4.3*k,'#938864');
   for(let j=0;j<39;j++){
     const f=(j+R())/39,b=a+(j%2?1:-1)*(.51+R()*.93),r=k*(5+R()*8)*(1-.45*f);
     leaf(x+cos(a)*len*f+cos(b)*r*.79,y+sin(a)*len*f+sin(b)*r*.79,b,r,.29+R()*.09,L*(.68+R()*.33+.15*f));
   }
 }
 const main=f=>[388+26*sin(7*f),714-609*f];
 for(let n=0;n<37;n++){
   const f=n/37,[x,y]=main(f),[X,Y]=main(f+1/37);
   twig(x,y,X,Y,15-12*f);
 }
 for(let n=0;n<31;n++){
   const f=(n+.2*R())/31,[x,y]=main(f),s=n%2?1:-1;
   const dx=s*(.56+.44*R())*(326-281*f**1.8),dy=-(41+99*R())*(1-.48*f);
   const L=145+R()*76+f*31;
   twig(x,y,x+dx,y+dy,6.1-4*f);
   for(let j=0;j<17;j++){
     const v=(j+R())/17,u=x+v*dx,w=y+v*dy;
     const a=Math.atan2(dy,dx)+(j%2?1:-1)*(.22+R()*1.26);
     const len=(29+R()*65)*(1-.46*v);
     frond(u,w,u+cos(a)*len,w+sin(a)*len,1.27-.58*f,L*(.7+.37*v));
   }
   frond(x+dx,y+dy,x+dx+s*48*(1-f),y+dy-31,1.1,L*1.12);
 }
 g.restore();
}

// Smooth the bark normals around each trunk. The atlas and material stay
// shared with the leaves so the whole prototype draws in a single call.
let batch;
function start(name){group(name);batch=name+'|'+atlas}
function branch(p,q,r,s,sides=5,override){
 const [x,y,z]=p,[X,Y,Z]=q,d=Math.atan2(Z-z,X-x),pitch=Math.atan2(Math.hypot(Z-z,X-x),Y-y);
 const axis=a=>[cos(a)*cos(pitch)*cos(d)+sin(a)*sin(d),-cos(a)*sin(pitch),cos(a)*cos(pitch)*sin(d)-sin(a)*cos(d)];
 const off=(p,r,u)=>p.map((v,i)=>v+r*u[i]);
 const col=override||pick(['#817466','#837664','#796955','#887969']);
 for(let i=0;i<sides;i++){
   const a=axis(turn*i/sides+d),b=axis(turn*(i+1)/sides+d);
   face([off(p,r,a),off(p,r,b),off(q,s,b),off(q,s,a)],col,atlas,[[.045,.957],[.12,.957],[.12,.543],[.045,.543]],false,[.71,.71,1.1,1.1]);
   const n=batches.get(batch).n;n.splice(n.length-12,12,...a,...b,...b,...a);
 }
}

// Short curved root flares help join the whitewash to the soil. These
// remain inside the original planting pit and don't narrow the path.
function roots(r,c){
 for(let i=0;i<5;i++){
   const a=turn*i/5+.423*R(),X=cos(a),Z=sin(a),l=r*(1.71+R()*.96);
   branch([1.006*r*X,.28+R()*.155,1.006*r*Z],[X*l,-.077,Z*l],.347*r,.021,4,c);
 }
}
function card(P,t,c,light,shade){
 const col=t%2*.5,row=(t>>1)*.5;
 const U=(i,j)=>[col+(t===2?.138:.018)+(t===2?.344:.464)*i,row+.018+.464*j];
 face([P(-1,0),P(1,0),P(1,1),P(-1,1)],tone(c,light),atlas,[U(0,1),U(1,1),U(1,0),U(0,0)],false,shade)
}
function cluster(x,y,z,r,h,t,a,lean,c,light=1){
 const u=r*cos(a),v=r*sin(a),k=h*sin(lean),j=h*cos(lean),l=k*sin(a),m=-k*cos(a);
 const curl=t===2?.025:.138;
 card((s,p)=>[x+s*u+l*(2*p-1)-p*s*curl*j*sin(a),y+(2*p-1)*j+p*s*curl*k,z+s*v+m*(2*p-1)+p*s*curl*j*cos(a)],t,c,light,[.63,.75,1.34,1.39]);
}

// Each cedar bough is oriented along the radial growth axis. The bank
// varies from twig to twig, with an irregular downhill pitch and a mix
// of lighter, exposed needles and dense, shaded inner foliage.
function cedar(i,c){
 const H=[9.2,10.3,8.7][i-9],span=[2.7,2.32,3.08][i-9],turn0=R()*turn;
 const base=[0,-.08,0],bend=[.07,H*.36,-.06],head=[-.09,H-.22,.10];
 branch(base,[0,.35,0],.31,.194,9);branch([0,.35,0],bend,.194,.134,8);branch(bend,head,.134,.022,6);
 for(let j=0;j<11;j++){
   const n=j===10?6:7;
   for(let k=0;k<n;k++){
     const a=k*turn/n+turn0+j*2.4+R()*.46,u=cos(a),v=sin(a);
     const f=(j+R()*.81)/11,r=span*(1-f**1.18)*(.69+R()*.42)+.31;
     const y=1.83+f*(H-1.68),x=.07-.16*f,z=-.06+.16*f;
     const h=r*(-.33+f*.69+R()*.23),bank=(R()-.5)*1.45,w=r*(.39+R()*.15);
     const P=(side,t)=>[x+t*u*r+v*w*side*cos(bank),y+h*t+side*w*(sin(bank)+.32*t),z+t*v*r-u*w*side*cos(bank)];
     const L=(1.57+.63*f)*(.83+R()*.59);
     card(P,3,c,L,[.5,.54,1.47,1.56]);
     if(k%3!==0 || j>6) {
       const B=bank+(R()>.5?1:-1)*1.36;
       card((s,t)=>[x+t*u*r+v*w*s*cos(B),y+h*t+.28*t+s*w*(.83*sin(B)-.32*t),z+t*v*r-u*w*s*cos(B)],3,c,L*.97,[.54,.57,1.36,1.63]);
     }
     if(j<3&&k%2===0)branch([x,y,z],P(0,.68),.045,.011,3);
   }
 }
 for(let j=0;j<3;j++)cluster(-.07,H-.21,.08,.43,.79,3,j*1.1,.22,c,2.05);
}

function broadleaf(i,c){
 const A=R()*turn,H=[7.7,9.35,8.58,9.86,7.8,8.4,8.9,9.4,7.63][i];
 const crown=[3.31,3.57,3.86,3.39,3.31,3.43,3.23,3.26,3.29][i];
 const base=[0,-.12,0],flare=[.02,.39,-.04];
 const stem=[R()*.35-.15,2.22+R()*.41,R()*.35-.15],top=[stem[0]-.19,H-.66,stem[2]+.13];
 branch(base,flare,.327,.196,9);branch(flare,stem,.201,.144,9);branch(stem,top,.147,.052,5);
 roots(.207,'#6b6050');
 for(let j=0;j<7;j++){
   const a=j*2.39996+A+.56*R(),r=(j<=4?.38+R()*.47:.22*R())*crown;
   const h=H-3.39+j*.526+R()*.98;

   const tip=[cos(a)*r,h,sin(a)*r];
   const q=j*.061;
   const start=stem.map((s,i)=>s+(top[i]-s)*q);
   const rise=h-start[1];
   const fork=[start[0]*.48+cos(a-.07)*r*.51,start[1]+rise*(.49+R()*.11),start[2]*.48+sin(a-.07)*r*.51];
   const knee=[start[0]*.78+cos(a+.07)*r*.21,start[1]+rise*(.19+R()*.1),start[2]*.78+sin(a+.07)*r*.21];
   branch(start,knee,.118-.005*j,.093-.004*j,j<3?4:3);
   branch(knee,fork,.098-.003*j,.073,4);if(j<5)branch(fork,tip,.081,.027,3);
   for(let g=0;g<2;g++){
     const angle=a+g*2.28-.8,X=tip[0]+cos(angle)*1.06,Z=tip[2]+sin(angle)*1.06,Y=h+(R()-.22)*1.32;
     if(j<4||g===0)branch(fork,[X,Y,Z],.056,.012,3);
     const cl=1.28+R()*.88,light=.823+j*.122+R()*.331;
     for(let e=0;e<3;e++){
       const t=(i+g+j+e)%2;
       cluster(X+R()*.44-.22,Y+R()*.61-.29,Z+R()*.44-.22,cl,cl*(.76+R()*.31),t,angle+e*1.13,e===2?1.29:(R()-.5)*1.48,c,light);
     }
     // A few extra sprays break up the regular contour of the larger clusters.
     const a1=angle+R()-.5;
     const Q=[X+1.319*cos(a1),Y+.345+(R()-.5)*.94,Z+1.319*sin(a1)];
     if(j<5)branch([X,Y,Z],Q,.034,.007,3,'#685544');
     cluster(...Q,.747+R()*.382,.762+R()*.442,1,a1+1.36,-.425,c,light*1.35);
     cluster(X+1.04*cos(a1),Y+.11+R(),Z+1.04*sin(a1),1.08,.92,i%2,a1,1.13,c,light*1.16);
   }
 }
}

// Low-cost broadleaf crowns for the mountain woods and city background.
// They share the same leaf atlas and season shader as the close-up trees.
export function canopy(){
 seed=581399;
 for(let i=0;i<4;i++){
   start('proto_treeWood'+i);
   const c=['#638343','#6b8145','#4b723f','#5d804c'][i],h=6.2+i*.58;
   branch([0,-.42,0],[.05,h*.69,-.07],.211,.084,5,'#514d3c');
   for(let j=0;j<6;j++){
     const a=j*2.4+R()*.43,x=cos(a)*(j<4?1.54:.62),z=sin(a)*(j<4?1.54:.62),y=h-1.74+.619*j;
     if(j<4)branch([0,2+j*.58,0],[x,y,z],.111,.05,3);
     for(let k=0;k<3;k++)cluster(x,y,z,2.638+R()*.41,2.481+R()*.342,(j+i+k)%2,a+1.24*k,k===2?1.24:(k-.5)*.91,c,.75+j*.106)
   }
 }
}

// Dense, low and spreading branches on the spring-flowering trees.
// The canopies use their own WebGL seasonal colour without changing the bark.
function bloom(i){
 start('proto_treeBloom'+i);
 const base=[.09,1.52,.14],C=[['#df8f9f','#ffc4d4','#d3708b','#ffcfda'],['#fff1e2','#ffe6e0','#ffcdc4','#f7f2e8'],['#d69c29','#ffc834','#fee27c','#e9ba47']][i];
 branch([0,-.06,0],[.12,.35,.025],.244,.162,7,'#594d41');
 branch([.12,.35,.025],base,.175,.128,7,'#76624f');
 for(let j=0;j<9;j++){
   let a=j*2.4+R()*.48,l=2.184+R()*.74-.25*j,h=3.248+.295*j+R()*.48;
   let knee=[cos(a+.23)*l*.61,1.72+j*.14,sin(a+.23)*l*.61];
   let top=[cos(a)*l,h,sin(a)*l];
   branch(base,knee,.103,.084,5,'#685148');
   branch(knee,top,.081,.046,4,'#685148');
   for(let v of [-1,1]){
     let t=a+v*(.69+.534*R()),X=top[0]+cos(t)*.916,Y=h+R()*.63,Z=top[2]+sin(t)*.916;
     branch([.38*knee[0]+.62*top[0],h*.80,.38*knee[2]+.62*top[2]],[X,Y,Z],.048,.016,4,'#614b43');
     for(let k=0;k<3;k++){
       let w=1.333+.548*R();
       cluster(X,Y,Z,w,w*.813,k%2,t+k*1.05,k===2?1.293:R()*.678-.235,pick(C),.98+R()*.352);
     }
     cluster(X+.39*cos(t),Y+.463,Z+.61*sin(t),.826,.709,1,t+1.58,.026+R()*.81,pick(C),1.41)
   }
 }
}
function ginkgo(){
 start('proto_treeGinkgo');
 const trunk=[.04,1.23,.055],H=10.23;
 branch([0,-.076,0],trunk,.267,.178,10,'#f6efd9');
 roots(.18,'#beb09c');
 branch(trunk,[.102,H,-.112],.181,.036,10,'#857462');
 for(let j=0;j<19;j++){
   const angle=2.4*j+R()*.25,d=2.39+R()*.791-j*.127,y=4.4+j*.314+R()*.16;
   let u=cos(angle)*d,v=sin(angle)*d;
   branch([.08,y-2.005,-.06],[u*.69,y-1.04,v*.69],.076,.045,4);
   branch([u*.69,y-1.04,v*.69],[u,y,v],.051,.019,4);
   for(let k=0;k<4;k++){
     cluster(u*(k===3?.28:1),k===3?y-1.12:y,v*(k===3?.28:1),1.235+R()*.444-j*.024,1.471+R()*.417-.028*j,k%2,angle+k*1.26,k===2?1.135:.08+R()*.72,pick(['#8ba541','#99a849','#94ac51']),1.041+.035*j);
   }
   for(const sign of [-1,1]){
     const p=angle+sign*.987,X=u+.919*cos(p),Z=v+.919*sin(p),Y=y+R()*.881-.261;
     branch([u*.792,y-.675,v*.792],[X,Y,Z],.032,.009,3,'#736247');
     cluster(X,Y,Z,.79,.825,1,p+1.42,.541,'#a8b850',1.135+.03*j);
   }
 }
}
export function forests(){
 seed=1475051;
 texture(atlas,W,W,atlasPaint,true);
 const greens=['#809649','#76964a','#63883f','#8b9e48','#64924c','#759347','#9ea957','#558247','#839c4f','#567d46','#476d42','#416e48'];
 for(let i=0;i<12;i++){
   start('proto_tree'+i);
   if(i>=9)cedar(i,greens[i]);else broadleaf(i,greens[i]);
 }
 for(let i=0;i<4;i++){
   start('proto_bush'+i);
   const c=['#578242','#62883e','#78964b','#8a9f46'][i];
   for(let j=0;j<7;j++){
     const a=turn*j/7;
     cluster(.55*sin(a),.67,.55*cos(a),1,.86,i%2,-a,.24+R()*.43,c,1.34)
   }
   cluster(0,.88,0,1.28,1.21,i%2,0,1.55,c,1.65);
   cluster(0,.94,0,1.18,1.12,i%2,1.75,1.46,c,1.72)
 }
 // Photinia balls, clipped hedges, painted plane trees and rows of columnar poplars.
 for(const [name,c] of [['redPom','#a24b34'],['greenPom','#6f8b35'],['winePom','#883c36'],['carpet','#ed4835'],['roseGem','#c73269']]){
   start('proto_'+name);
   for(let layer=0;layer<2;layer++)for(let i=0;i<9;i++){
     const a=i*2.399+layer*.5,r=.619-layer*.22;
     cluster(r*cos(a),.67+layer*.48,r*sin(a),.88,.79,i%2,a,.13+.32*R(),c,1+layer*.63);
   }
   for(let i=0;i<3;i++)cluster(0,1.26,0,1.25,1.11,i%2,i*1.08,1.34,c,1.54)
 }
 start('proto_treePoplar');
 const ankle=[.013,.394,-.039],white=[.04,1.199,-.028],waist=[-.032,3.841,.064],bend=[.107,7.582,.118],tip=[.061,13.297,-.192];
 branch([0,-.136,0],ankle,.305,.197,11,'#dbd6c7');
 branch(ankle,white,.2,.177,11,'#fffcec');
 branch(white,waist,.179,.158,11,'#8a816f');
 branch(waist,bend,.159,.105,9,'#7e755d');
 branch(bend,tip,.11,.023,7,'#75624d');
 roots(.187,'#ada899');
 for(let j=0;j<22;j++){
   const t=j*2.4+R()*.17,l=1.341*(1-.038*j)*(.76+R()*.53),y=4.44+j*.419;
   const x=cos(t)*l,z=sin(t)*l,c=pick(['#779343','#66863e','#85984e','#789245']);
   const joint=[x*.72,y-1.305,z*.721];
   branch([.037,y-2.228,.018],joint,.083-j*.0023,.057-j*.0018,5);
   branch(joint,[x,y,z],.057-j*.0018,.017,4);
   for(let a=0;a<3;a++){
      const s=t+a*1.319,d=.29+R()*.339;
      const Q=[x+cos(s)*d,y-.48+R()*.948,z+sin(s)*d];
      if(a<2&&j<18)branch(joint,Q,.036,.007,3,'#716448');
      cluster(...Q,1.186+R()*.523-j*.031,1.698+R()*.516-j*.028,a%2,a*1.046+t,.17+R()*.462,c,1.092+.032*j);
   }
   if(j<15){
     const a=t-.57,q=[x+.806*cos(a),y-.63+R()*.741,z+.806*sin(a)];
     branch(joint,q,.034,.008,3);
     cluster(...q,.743,.983,1,a+1.388,-.5+R()*.44,c,1.57);
   }
 }
 for(let k=0;k<2;k++)pollard(k);
 for(let i=0;i<3;i++)bloom(i);
 ginkgo();willow()
}

// The avenue trees are pollarded. The framework forks at uneven heights,
// with short knuckles at old cuts and smaller shoots reaching toward the light.
// Positions remain unchanged as the two forms are turned in each planting pit.
function pollard(k){
 start('proto_treePlane'+k);
 const pale='#f2efdb',mottle=k?'#a6a083':'#b3ad95';
 const foot=[.042,.388,.017],white=[.025,1.261,.029];
 const mid=k?[.16,2.139,-.094]:[-.063,1.94,.106];
 const fork=k?[.229,3.014,-.075]:[-.148,2.734,.091];
 const bend=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
 const reach=(p,len,rise,t)=>bend(p,len*cos(t),rise,len*sin(t));
 const joint=(p,r,col)=>{
    const lo=bend(p,0,-r*.97,0),hi=bend(p,0,r*.94,0);
    branch(lo,p,r*.613,r,6,col);branch(p,hi,r,r*.532,6,col)
 };
 branch([0,-.138,0],foot,.421,.307,11,'#ddd8ca');
 roots(.325,'#b1a893');
 branch(foot,white,.311,.282,11,pale);
 branch(white,mid,.285,.263,11,mottle);
 branch(mid,fork,.266,.273,10,mottle);
 joint(fork,.296,mottle);
 const green=k?['#799543','#779e49','#84a455']:['#648344','#829353','#758d41'];
 const arms=k?[[.37,2.325,1.268],[2.64,1.59,2.389],[4.096,1.16,3.316],[5.479,1.895,2.176]]:[[.06,1.752,2.308],[2.248,2.062,1.747],[4.04,1.576,2.626],[5.411,.735,3.905]];
 let m=0;
 for(let j=0;j<4;j++){
   const [a,r,h]=arms[j],start=j===0?bend(fork,0,-.24,0):fork;
   const lower=reach(start,.335*r,.42*h,a-.248+R()*.67);
   const elbow=reach(lower,.377*r,.351*h,a+.254-R()*.472);
   const wrist=reach(start,r,h,a-.135+R()*.27);
   branch(start,lower,.198-.009*j,.155,7,mottle);
   branch(lower,elbow,.162,.144,6,'#aaa18f');
   branch(elbow,wrist,.147,.105,6,mottle);
   joint(wrist,.137,'#988b73');
   const shoots=j===3?4:6;
   for(let i=0;i<shoots;i++,m++){
     const parent=i===0?lower:i<=2?elbow:wrist;
     const t=a+[-1.36,1.271,-.511,.41,-.943,1.595][i]+R()*.46;
     const l=1.25+R()*1.373,y=1.475+R()*1.85+(j===3?.726:0);
     const knuckle=reach(parent,l*.546,y*(.363+R()*.27),t-.253);
     const tip=reach(parent,l,y,t);
     const side=reach(knuckle,.639+R()*.673,.631+R()*.791,t+1.413);
     branch(parent,knuckle,.086,.061,5,'#998d79');
     branch(knuckle,tip,.063,.019,4,'#867863');
     branch(knuckle,side,.048,.013,4,'#76664e');
     const c=green[(i+j)%3];
     for(let n=0;n<4;n++){
       const q=n===2?side:n===3?reach(knuckle,.48,.333,t):tip;
       const w=(n===2?1.37:1.928)+.451*R();
       cluster(...q,w,1.098+R()*.959,n%2,t+n*1.327,n===3?1.223:(R()-.5)*.974,c,1.193+.127*j+R()*.241)
     }
     if(m%3===1){
       const d=reach(tip,.56,.264,t+.883);
       branch(tip,d,.02,.005,3,'#78694e');
       cluster(...d,.968,.772,1,t-.356,-.386,c,1.64)
     }
   }
 }
}
function willow(){
 start('proto_treeWillow');
 const wood='#665741';
 const a=[.013,.326,-.006],b=[.132,1.176,-.045],c=[.096,1.921,-.161],fork=[.286,2.773,-.151];
 branch([0,-.127,0],a,.388,.257,10,'#cbc6ac');
 branch(a,b,.263,.246,10,'#faf6e8');
 branch(b,c,.25,.238,10,wood);branch(c,fork,.239,.207,9,wood);
 roots(.269,'#aa9d82');
 for(let k=0;k<9;k++){
   const angle=k*2.4+R()*.53,r=1.317+R()*2.589,h=8.384-.66*r+R()*.878;
   const P=(r,y,t=angle)=>[sin(t)*r,y,cos(t)*r],end=P(r,h);
   const knee=P(.39*r,3.315+R()*.809,angle+.183),bend=P(r*.802,h*.843,angle-.116);
   const root=k%3?fork:c;
   branch(root,knee,.158,.114,6,wood);
   branch(knee,bend,.118,.089,5,wood);branch(bend,end,.087,.05,5);
   for(let j=0;j<3;j++){
     const b=angle+(j-1)*.48,u=r+.184+R()*1.197,y=h+.246-R()*.773;
     const green=pick(['#89a04a','#79973f','#7b9940','#92a852']);
     const peak=P((r+u)*.5,y+.355,(angle+b)/2);
     branch(j===2?bend:end,peak,.056,.041,4);
     branch(peak,P(u,y,b),.042,.019,4);
     cluster(...P(u,y,b),1.53,1.309,j%2,b,.177,green,1.573);
     cluster(...P(u,y,b),1.54,1.091,1,b+1.56,-.398,green,1.481);
     cluster(...P(u,y,b),1.66,1.31,0,b,1.37,green,1.459);
     for(let i=0;i<7;i++){
       const t=b+(i-3)*.093,L=Math.min(1.24+R()*3.851,y-1.64);
       const w=.244+R()*.417;
       const turn=i%2?1.171:.064,d=.23+R()*.921;
       const Q=P(u+d,y-.673,t);
       if(i%3===1)branch(P(u,y,b),Q,.025,.009,3,'#706137');
       cluster(...P(u+d+.197,y-L*.44,t),w,L*.588,2,t+turn,.128-R()*.312,green,1.18+R()*.452);
       if(i%3===0)cluster(...Q,.749,1.158,2,t+1.333,-.445,green,1.426)
     }
   }
 }
}
