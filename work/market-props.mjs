import {frame,seeded} from './site-kit.mjs';
import {PI,face,group,tone} from './mesh.mjs';
import {print,fan,menu,lines,skewers,fire,setType} from './market-print.mjs';
const R=seeded(57174);
export const graphite='#27282a',iron='#494c50',tin='#8f9496',alloy='#b4b5b1',steel='#d4d3ca',foam='#ede7d9',scarlet='#bb2323',teal='#18636c',latte='#b09368',amber='#d98b30';
export function cable(F,a,b,sag=.33,r=.012,c=graphite,n=9){
 let old=a;
 for(let i=1;i<=n;i++){
   let t=i/n,p=a.map((x,k)=>x+(b[k]-x)*t-(k===1?4*sag*t*(1-t):0));F.link(old,p,r,c,5);old=p
 }
}
export function ac(F,u,y,v,scale=1,pipe=true){
 const A=F.sub(u,v),s=scale;
 A.b(0,y,.195*s,.9*s,.634*s,.37*s,'#c2beb4');
 print(A,'室外机',0,y,.385*s,s*.886,s*.617,'#e5e4df',fan,221,false);
 A.b(0,y+.317*s,.182*s,.926*s,.032*s,.397*s,'#edece5');
 for(let a of [-1,1]){
   A.b(a*.286*s,y-.359*s,.214*s,.046,.072,.439*s,iron);
   A.b(a*.286*s,y-.426*s,.032,.052,.231,.065,tin);
   if(pipe)A.link([a*.286*s,y-.368*s,.332*s],[a*.286*s,y-.545*s,0],.018,tin,5)
 }
 if(pipe){
   A.link([.435*s,y-.203*s,.12],[.544*s,y-.183*s,.116],.028,grout,5);
   cable(A,[.544*s,y-.183*s,.116],[.64*s,y+.412*s,.022],.088,.022,grout,6)
 }
}
const grout='#e2ded3';
export function easel(F,x,z,h=1.18,theme=0,y=.149,a=.15){
 const T=F.sub(x,z,a),w=h*.486;
 T.block(0,0,w*.9,.423);
 for(let sign of [-1,1]){
   for(let l of [-1,1])T.link([sign*(w*.51),y,.29*l],[sign*(w*.51),y+h+.073,0],.018,graphite,5);
   T.b(0,y+.63*h,.074*sign,w,.85*h,.046,iron);
   const P=T.sub(0,sign*.101,sign<0?PI:0);
   if(theme===1)print(P,'炸串立牌',0,y+.64*h,0,w*.947,h*.782,foam,(g,w,h)=>{
    g.save();g.scale(1,1.5);g.translate(0,31);skewers(g,w,84);g.restore()
   },200,false);
   else if(theme===2)print(P,'火锅立牌',0,y+.64*h,0,w*.943,h*.795,'#371c22',lines(['自助',.5,.162,.702,.13],['小火锅',.5,.385,.864,.143],['20.9',.5,.677,.81,.154,'#f3c36d'],['元 / 位',.5,.86,.68,.065]),201,false);
   else print(P,'街边立牌',0,y+.64*h,0,w*.947,h*.791,'#be2c27',menu,243,false)
 }
 T.b(0,y+h+.066,0,w+.063,.028,.064,iron);
 T.b(0,y+.046,0,w*.953,.074,.352,'#474446')
}
export function shutter(F,u,v,y,w,h){
 F.b(u,y,v,w,h,.056,'#93928e');
 for(let j=0,n=Math.ceil(h/.105);j<n;j++){
   F.b(u,y-h*.5+h*j/n,v+.032,w,.017,.016,'#6f706d')
 }
 F.b(u,y-h/2,v+.062,w,.065,.051,'#c4c3bc')
}
export function lampLine(F,u,y,v,w,d=.062){
 F.b(u,y,v,w+.06,.041,d+.025,tin);
 const a=w*.5,b=d/2;
 face([[-a,-b],[a,-b],[a,b],[-a,b]].map(([x,z])=>F.p(x+u,y-.023,z+v)),'#fff5dd','北街 · 顶灯',[[0,0],[1,0],[1,1],[0,1]]);
 F.plane(u,y-.02,v+b+.014,w,.028,'北街 · 顶灯')
}
const drinks=['#832715','#ecc142','#4a4035','#b84a18','#833828','#e8b452'];
export function bottles(F,u,y,v,n=4,k=1){
 for(let i=0;i<n;i++){
   let x=u+.106*k*(i-(n-1)/2),s=k*(.721+R()*.44),r=.042*k;
   F.disc(x,y+s*.109,v,r,r*.956,.21*s,drinks[i%drinks.length],7);
   F.disc(x,y+s*.109,v,r+.001,r+.001,.08*s,i%2?'#ebd8a2':'#ba2714',7);
   F.disc(x,y+s*.233,v,.018*k,r,.043*s,drinks[i%drinks.length],7);
   F.disc(x,y+s*.265,v,.022*k,.022*k,.032*s,i%3?'#c72915':'#e6a619',7)
 }
}
export function steam(F,u,y,v,n,r=.188,bamboo=false){
 const c=bamboo?'#c98c49':alloy,trim=bamboo?'#996030':iron;
 for(let j=0;j<n;j++){
   let Y=y+(j+.5)*.141;
   F.disc(u,Y,v,r,r*.988,.135,c,14);F.disc(u,Y+.048,v,r+.006,r+.006,.016,bamboo?'#e7ae66':steel,14);
   F.disc(u,Y-.054,v,r+.004,r+.004,.009,trim,14)
 }
 let h=y+n*.141;
 F.disc(u,h+.024,v,bamboo?.84*r:.078,r,.06,c,14);F.b(u,h+.067,v,.071,.048,.033,trim);
 for(let s of [-1,1])F.b(u+r*s,y+.096,v,.071,.028,.082,trim)
}
export function tray(F,u,y,v,w,d,mode=0){
 F.b(u,y+.032,v,w,.065,d,tin);
 F.b(u,y+.069,v,w+.009,.013,d+.009,steel);
 F.b(u,y+.079,v,w-.02,.011,d-.02,['#7f3521','#c38124','#6d4629','#5b6c27'][mode%4]);
 const c=[['#bf401d','#e7a955'],['#d7892a','#f6c44d'],['#a2441e','#69311f'],['#76a33e','#a9b13d']][mode%4];
 for(let i=0;i<6;i++){
   const x=u+w*(i-2.5)*.143,z=v+.018*(R()-.5);
   F.link([x,y+.104,z-d*.34],[x+.025,y+.105,z+d*.343],.014+.013*R(),c[i%2],6);
   if(mode===2||mode===0)F.link([x+.016,y+.105,z+d*.31],[x+.049,y+.12,z+d*.673],.0045,'#ecc382',4)
 }
}
// Smooth tubular wheels and scooter shell. One shared mesh per paint colour.
export function wheel(F,x,y,z,r,fender){
 const point=(a,b,t)=>F.p(x+Math.cos(a)*(r+b),y+Math.sin(a)*(r+b),z+t);
 const ring=[[-.053,-.053],[.012,-.067],[.043,-.04],[.049,.018],[.033,.051],[-.016,.065],[-.053,.041]];
 for(let j=0;j<20;j++){
   const a=j*PI*.1,b=a+PI*.1;
   for(let i=1;i<ring.length;i++)face([point(a,...ring[i-1]),point(b,...ring[i-1]),point(b,...ring[i]),point(a,...ring[i])],i===6||i===1?'#302f2e':'#1a1b1c');
   if(fender&&j>0&&j<10){
    face([point(a,.066,-.079),point(b,.066,-.079),point(b,.066,.079),point(a,.066,.079)],fender)
   }
 }
 F.link([x,y,z-.048],[x,y,z+.048],r-.043,'#66686a',16);
 for(let s of [-1,1]){
   F.link([x,y,z+.037*s],[x,y,z+.074*s],r*.323,alloy,10);
   for(let j=0;j<5;j++){
     const a=j*PI*.4;F.link([x,y,z+.051*s],[x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.68,z+.056*s],.012,tin,5)
   }
 }
}
function mould(F,rows,color){
 let old;
 for(let [x,y,w,h] of rows){
   const q=Array.from({length:12},(_,i)=>F.p(x,y+h*Math.cos(i*PI/6),w*Math.sin(i*PI/6)));
   if(old)for(let i=0;i<12;i++){
     let k=(i+1)%12;face([old[i],q[i],q[k],old[k]],color,null,null,false,[.94,1,.98,.92])
   }
   old=q
 }
}
const scooters=['#e4ded2','#222d39','#43696c','#9e342f','#12ae92','#82b832','#e394a2'];
export function prototypes(){
 let F=frame(0,0);
 for(let [i,c] of scooters.entries()){
   group('proto_streetScooter'+(i>=4?i+1:i));
   for(let s of [-1,1])wheel(F,s*.562,.227,0,.178,c);
   F.b(-.077,.243,0,.933,.116,.364,c);
   F.b(.032,.311,0,.608,.028,.36,graphite);
   mould(F,[[-.833,.57,.062,.038],[-.781,.569,.162,.081],[-.606,.547,.225,.159],[-.211,.486,.195,.161],[-.108,.488,.171,.129],[-.077,.525,.077,.046]],c);
   mould(F,[[-.762,.696,.074,.016],[-.691,.71,.192,.072],[-.368,.681,.219,.074],[-.137,.654,.161,.064],[-.104,.65,.02,.023]],'#2a2423');
   mould(F,[[.234,.737,.092,.052],[.284,.66,.189,.207],[.414,.574,.242,.273],[.532,.588,.224,.185],[.584,.597,.106,.059]],c);
   F.b(-.79,.597,0,.076,.062,.248,'#b41518');F.b(-.818,.475,0,.025,.098,.181,'#3c6f5e');
   F.link([.53,.235,0],[.35,.954,0],.039,iron,8);
   F.link([.38,.951,-.338],[.38,.951,.338],.02,iron,7);
   for(let s of [-1,1]){
     F.link([.38,.951,s*.211],[.38,.955,s*.336],.027,graphite,8);
     F.link([.386,.92,s*.19],[.376,1.148,s*.288],.008,tin,5);
     F.link([.36,1.131,s*.28],[.399,1.143,s*.29],.062,graphite,10);
     F.link([.352,1.13,s*.28],[.359,1.132,s*.281],.052,'#8e9ba6',10);
     F.link([.559,.226,s*.095],[.447,.616,s*.114],.024,tin,6);
     F.link([-.557,.225,s*.095],[-.274,.31,s*.162],.034,iron,6)
   }
   F.link([.343,.878,0],[.483,.869,0],.123,c,14);
   F.link([.479,.868,0],[.504,.866,0],.088,'#eeecd8',14);
   if(i===0||i===2||i>=4){
    F.b(.636,.571,0,.231,.023,.374,iron);
    for(let j=0;j<=4;j++){
      let y=.579+j*.038;
      for(let s of [-1,1]){F.b(.638,y,s*.183,.238,.013,.011,iron);F.b(.638+s*.114,y,0,.012,.012,.378,iron)}
    }
   }else{
    F.b(-.803,.839,0,.316,.258,.416,i===1?'#272627':'#dca02f');
    F.b(-.804,.964,0,.327,.037,.423,graphite);F.b(-.963,.834,0,.012,.035,.351,scarlet)
   }
   F.link([-.12,.236,.12],[-.203,.012,.254],.012,iron,5)
 }
 group('proto_streetTrike');
 const blue='#24759b';
 for(let a of [-1,1])wheel(F,-.635,.261,a*.468,.212,iron);
 wheel(F,.914,.261,0,.212,blue);
 F.b(-.326,.481,0,1.894,.087,1.004,blue);
 for(let s of [-1,1]){
    F.b(-.631,.717,s*.484,1.371,.398,.036,blue);F.b(-.631+s*.681,.717,0,.033,.398,.984,blue);
    for(let j=0;j<6;j++)F.b(-1.26+j*.254,.714,s*.509,.048,.361,.026,'#154e6e');
    F.b(-.627,.932,s*.485,1.379,.039,.044,iron);
    F.b(-1.348,.537,s*.314,.03,.123,.126,scarlet);
    F.link([.927,.25,s*.11],[.758,1.068,s*.104],.036,blue,8)
 }
 F.b(.254,.597,0,.334,.371,.662,blue);F.b(.254,.792,0,.347,.086,.682,graphite);
 F.b(.543,.332,0,.416,.064,.635,iron);
 F.link([.717,1.124,-.392],[.717,1.124,.392],.022,iron,8);
 F.link([.773,1.024,0],[.912,1.046,0],.117,lightstone,12)
}
const lightstone='#e9e1d1';
// The reverse view of the west kerb shows padded wind aprons around
// parked e-bikes. Wrap the fabric around the bars, leaving the headlamp
// and the carrier exposed. Only the bikes along this pavement use them.
export function apron(F,u,v,a,y,scale,variant){
 const A=F.sub(u,v,a);
 const fabric=['#dfd5c2','#8798b0','#e3c6a7','#595965','#b47f76'][variant%5];
 const seam=tone(fabric,.67);
 const scaled=([x,h,z])=>[scale*x,y+scale*h,scale*z];
 const n=16,m=12;
 const pos=(i,j)=>{
    const s=2*i/n-1,t=j/m,b=Math.abs(s);
    const theta=1.991*s,pleat=.017*Math.sin(3.1*PI*s+2*t)+.009*Math.cos(5.4*PI*t+1.32*s);
    const rib=.011*(j%3!==0),r=.173+pleat+rib;
    const x=.321+r*Math.cos(theta)-(.13+.144*b)*t+.039*Math.sin(t*PI);
    const h=.946+.042*b-t*(.565+.15*b)+.013*Math.sin(s*14+t*12);
    const z=(.314+.037*(1-t)+pleat+rib)*Math.sin(theta);
    return scaled([x,h,z])
 };
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const p=pos(i,j),q=pos(i+1,j),r=pos(i+1,j+1),s=pos(i,j+1);
    const quad=[p,q,r,s].map(p=>A.p(...p));
    const trim=j%3===0;
    face(quad,fabric,null,null,false,trim?[.79,.78,1,.99]:[1,.98,.96,.94]);
    face(quad,seam,null,null,true);
    if(!j)A.link(p,q,.008,seam,5);
    if(j===m-1)A.link(r,s,.008,seam,5);
    if(!i)A.link(p,s,.008,seam,5);
    if(i===n-1)A.link(q,r,.008,seam,5);
 }
 for(let s of [-1,1]){
   A.link(scaled([.222,.928,.3*s]),scaled([.422,.967,.304*s]),.081*scale,fabric,9);
   A.link(scaled([.204,.925,.3*s]),scaled([.226,.931,.304*s]),.084*scale,seam,9);
   A.link(scaled([.2,.924,.3*s]),scaled([.205,.925,.3*s]),.065*scale,graphite,9)
 }
}
export function parked(F,u,v,a,i=0,y=.142,s=1){
 const name=i===4?'proto_streetTrike':'proto_streetScooter'+i;
 F.instance(name,u,y,v,s,a);F.block(u,v,(i===4?2.448:1.685)*s,(i===4?1.103:.514)*s,a)
}
export function cart(F,x,z,a,y=.156,mode=0){
 const A=F.sub(x,z,a),w=mode===1?1.767:1.417;
 A.block(0,0,w,.656);
 for(let i of [-1,1])for(let s of [-1,1]){
    const u=i*(w*.5-.117),v=s*.283;
    if(mode<2){
      A.link([u,.105+y,v-.04],[u,.105+y,v+.04],.105,graphite,9);
      A.link([u,.105+y,v-.046],[u,.105+y,v+.046],.044,tin,9)
    }
    A.b(u,y+.456,v,.043,.905,.045,iron)
 }
 if(mode<2)A.b(0,y+.535,0,w,.642,.656,mode?'#655c58':'#cc3621');
 A.b(0,y+.884,0,w+.044,.075,.697,alloy);A.b(0,y+.925,0,w+.069,.026,.712,steel);
 if(!mode){
    for(let s of [-1,1])print(A.sub(0,.334*s,s<0?PI:0),'烤肠摊',0,y+.554,0,w-.073,.539,'#bb211c',fire,177,false);
    tray(A,-.264,y+.94,0,.673,.464,0);bottles(A,.391,y+.94,-.087);
    for(let a of [-1,1])A.b(.598*a,1.24+y,.236,.026,.621,.029,iron);
    A.b(0,y+1.537,.089,w,.043,.508,'#ad2522')
 }else if(mode===1){
    for(let j=-1;j<=1;j++){
     A.b(j*.552,.966+y,0,.528,.089,.627,'#a79466');
     for(let l=-2;l<=2;l++)for(let k=-2;k<=2;k++){
       A.disc(j*.552+l*.093,1.053+y+.067*(1-Math.hypot(l,k)*.29),.11*k,.038,.046,.089,
       tone(['#ca3320','#fa8c1e','#afbc4a'][j+1],.74+R()*.46),7)
     }
    }
 }else{
    for(let s of [-1,1])A.link([-.581,y+.097,s*.29],[.581,y+.817,s*.29],.017,iron,5);
    steam(A,-.444,y+.941,-.033,3,.184);steam(A,.095,y+.941,0,2,.214);bottles(A,.489,y+.94,.109,3);
    if(mode===2){
     A.b(-.663,y+1.567,-.255,.036,3.14,.036,iron);A.b(-.401,2.453+y,-.256,.535,.91,.033,scarlet);
     print(A,'年糕',-.401,y+2.453,-.234,.467,.852,'#efba39',lines(['年',.5,.31,.682,.29,graphite,'STXingkai'],['糕',.5,.711,.682,.301,graphite,'STXingkai']),172,false);
     const flap=A.sub(-.401,-.277,PI);
     print(flap,'年糕',0,y+2.453,0,.467,.852,'#efba39',lines(['年',.5,.31,.682,.29,graphite,'STXingkai'],['糕',.5,.711,.682,.301,graphite,'STXingkai']),172,false);
     for(let j=-2;j<=2;j++)A.b(-.401+j*.095,y+1.939,-.253,.065,.13,.025,scarlet)
    }
 }
}
