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
   for(let b=0;b<29;b++){
     const a=b*2.4+R()*.38,d=(b<6?3:b<13?76:184)+R()*83;
     const x=384+cos(a)*d,y=374+sin(a)*d,midX=375+cos(a+.2)*d*.43,midY=390+sin(a+.2)*d*.51;
     twig(384,435,midX,midY,2+R()*2);
     twig(midX,midY,x,y,1.7);
     for(let j=0;j<5;j++){
       const da=a+(R()-.5)*3.8,d2=18+R()*62,X=x+cos(da)*d2,Y=y+sin(da)*d2;
       twig(x,y,X,Y,1.8);
       tufts.push([X,Y,37+R()*34,(153+R()*90)*(1.14-Y/1850),da]);
     }
   }
   tufts.sort((a,b)=>a[3]-b[3]);
   for(const [x,y,r,L,a] of tufts){
     for(let j=0;j<13;j++){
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
function branch(p,q,r,s,sides=5){
 const [x,y,z]=p,[X,Y,Z]=q,d=Math.atan2(Z-z,X-x),pitch=Math.atan2(Math.hypot(Z-z,X-x),Y-y);
 const axis=a=>[cos(a)*cos(pitch)*cos(d)+sin(a)*sin(d),-cos(a)*sin(pitch),cos(a)*cos(pitch)*sin(d)-sin(a)*cos(d)];
 const off=(p,r,u)=>p.map((v,i)=>v+r*u[i]);
 const col=pick(['#817466','#837664','#796955','#887969']);
 for(let i=0;i<sides;i++){
   const a=axis(turn*i/sides),b=axis(turn*(i+1)/sides);
   face([off(p,r,a),off(p,r,b),off(q,s,b),off(q,s,a)],col,atlas,[[.045,.957],[.12,.957],[.12,.543],[.045,.543]],false,[.71,.71,1.1,1.1]);
   const n=batches.get(batch).n;n.splice(n.length-12,12,...a,...b,...b,...a);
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
 const base=[0,-.05,0],flare=[.02,.35,-.04];
 const stem=[R()*.35-.15,2.22+R()*.41,R()*.35-.15],top=[stem[0]-.19,H-.66,stem[2]+.13];
 branch(base,flare,.348,.231,8);branch(flare,stem,.231,.164,8);branch(stem,top,.167,.052,5);
 for(let j=0;j<7;j++){
   const a=j*2.39996+A+.22*R(),r=(j<=4?.43+R()*.26:.1)*crown;
   const h=H-3.54+j*.5+R()*.74;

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
     const cl=1.47+R()*.73,light=.94+j*.095+R()*.32;
     for(let e=0;e<3;e++){
       const t=(i+g+j+e)%2;
       cluster(X+R()*.44-.22,Y+R()*.61-.29,Z+R()*.44-.22,cl,cl*(.76+R()*.31),t,angle+e*1.13,e===2?1.29:(R()-.5)*1.48,c,light);
     }
     // A few extra sprays break up the regular contour of the larger clusters.
     const a1=angle+R()-.5;
     cluster(X+1.04*cos(a1),Y+.11+R(),Z+1.04*sin(a1),1.08,.92,i%2,a1,1.13,c,light*1.16);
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
 start('proto_treeWillow');
 const fork=[.33,2.71,-.22];
 branch([0,-.14,0],fork,.42,.25,8);
 for(let k=0;k<10;k++){
   const a=k*2.4,r=1.75+R()*2.16,h=7.6-.44*r+R()*.87;
   const P=(r,y,t=a)=>[sin(t)*r,y,cos(t)*r],bend=P(r*.55,h*.79),end=P(r,h);
   branch(fork,bend,.153,.116,6);branch(bend,end,.127,.065,6);
   for(let j=0;j<3;j++){
     const b=a+(j-1)*.46,u=r+.3+R()*.91,y=h+.11-R()*.76;
     const green=pick(['#8eab59','#88a249','#729448','#97ad54']);
     branch(end,P(u,y,b),.058,.024,4);
     cluster(...P(u,y,b),1.59,1.18,j%2,b,.13,green,1.61);
     cluster(...P(u,y,b),1.54,1.21,1,b+1.56,-.47,green,1.46);
     cluster(...P(u,y,b),1.66,1.51,0,b,1.41,green,1.49);
     for(let i=0;i<6;i++){
       const d=b+(i-2.5)*.093,L=1.42+R()*2.99;
       cluster(...P(u+.34+R()*.74,y-L*.47,d),.29+R()*.37,L*.6,2,R()*3.14,.086-R()*.17,green,1.16+R()*.51)
     }
   }
 }
}
