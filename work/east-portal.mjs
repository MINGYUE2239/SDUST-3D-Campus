// SDUST eastern gateway. Published plan https://jijian.sdust.edu.cn/info/1168/2005.htm
// The three dimensions of the plaque, total frontage and pinnacle are survey anchors.
// The inner lane axes are fitted to the two east entrances in geo/campus.json.
import {PI,cos,sin,group,face,circle,poly,line} from './mesh.mjs';
import {frame,sides,clad,granite,sand,inscription,doors,footprint,rectangle,keepClear} from './site-kit.mjs';
export const eastGate={x:1096.9,z:-447.8,a:PI*.5+.033,width:77,height:9.9,stone:[17,2.2,1.1],bays:10};
const pale='#e2d2ba',pink='#c5a493',lineColor='#92725f',chrome='#9b9e9b';
function star(F,u,y,v,r){
 const p=Array.from({length:10},(_,i)=>{const t=i*PI/5,R=i%2?r*.445:r;return [u+sin(t)*R,y+cos(t)*R]});
 for(let j=0;j<p.length;j++){
  const A=p[j],B=p[(j+1)%10],point=(q,d)=>F.p(...q,v+d);
  for(let s of sides)face([F.p(u,y,v+s*.49),point(A,s*.22),point(B,s*.22)],j%2?'#d8b993':'#ecce9f',null,null,s===1);
  face([point(A,-.22),point(B,-.22),point(B,.22),point(A,.22)],'#b99876')
 }
}
function crown(F,u,v){
 for(let i=0;i<4;i++){
  const G=F.sub(u,v,i*PI/2);
  for(let j=0;j<14;j++){
   const pt=(index,r,d)=>G.p(r*cos(PI*index/14),9.01+r*sin(PI*index/14),d);
   const depth=k=>.867*Math.abs(cos(k*PI/14));
   face([pt(j,.865,depth(j)),pt(j+1,.865,depth(j+1)),pt(j+1,.865,.92),pt(j,.865,.92)],'#d8bd97');
   face([pt(j,.885,.93),pt(j+1,.885,.93),pt(j+1,.75,.93),pt(j,.75,.93)],pale);
   face([pt(j,.75,.93),pt(j+1,.75,.93),pt(j+1,.75,.83),pt(j,.75,.83)],'#a48063');
   face([G.p(0,9.004,.828),pt(j,.76,.828),pt(j+1,.76,.828)],'#805e4e');
  }
 }
}
function pilaster(F,u,v,outer){
 F.block(u,v,3.45,3.32);
 clad(F,u,.68,v,3.55,1.12,3.54,sand);
 for(const h of [.41,.49,.57,1.08])F.b(u,h,v,3.59,.034,3.59,lineColor);
 clad(F,u,4.75,v,2.98,7.04,2.96,granite);
 for(let j=0;j<4;j++){
  const G=F.sub(u,v,j*PI*.5);
  G.b(0,2.17,1.491,1.92,1.91,.15,pale);
  for(let y of [1.89,2.61,2.87,3.03])G.b(0,y,1.597,1.75,.064,.125,y>2.7?pale:lineColor);
  for(let k of [-1,0,1])G.b(.56*k,5.36,1.505,.023,4.43,.064,'#916959');
  G.b(0,7.71,1.592,1.87,.25,.31,'#b18c79');
  for(let k of sides){
   G.b(1.273*k,4.47,1.449,.776,6.58,.34,pink);
   G.b(1.273*k,7.99,1.445,.702,.5,.303,pink);
   G.b(.94*k,4.18,1.66,.086,5.9,.096,'#e0c0a1')
  }
  for(let k=1;k<=6;k++)G.b(0,1.24+k*.89,1.625,3.19,.015,.017,lineColor);
 }
 F.b(u,8.34,v,2.89,.27,2.88,'#cba78a');F.b(u,8.641,v,2.52,.51,2.53,pale);F.b(u,8.949,v,2.69,.112,2.69,pale);
 if(outer){star(F,u,9.236,v,.664);star(F.sub(u,v,PI/2),0,9.236,0,.664)}
 else crown(F,u,v)
}
function lodge(F,k){
 const x=28.75*k,delta=8.05,depth=8.46;
 for(const i of sides)for(const j of sides)pilaster(F,x+i*delta,j*2.56,k===i);
 clad(F,x,4.499,0,13.44,1.082,depth,granite);
 F.b(x,5.09,0,13.79,.167,depth+.24,pale);
 F.b(x,5.94,0,13.41,1.77,depth-.51,'#423d39');
 clad(F,x,7.314,0,13.42,1.255,depth,sand);
 F.b(x,7.95,0,13.43,.13,depth+.07,'#bca78b');
 F.b(x,8.015,0,13.38,.112,depth-.14,pale);
 for(const s of sides){
   const G=F.sub(x,depth*s/2,s>0?0:PI);
   const dx=12.81/eastGate.bays;
   for(let i=0;i<eastGate.bays;i++){
    const u=(i-4.5)*dx;
    G.plane(u,5.99,-.126,dx-.358,1.51,'暗铜窗');
    G.b(u,6.298,-.074,dx-.381,.064,.062,'#393532');
    if(i<9)clad(G,u+dx/2,5.997,-.115,.383,1.727,.526,sand,'#fff',3,false)
   }
   const D=F.sub(x+delta*s,0,s*PI/2);
   D.b(0,6.15,0,2.88,3.486,5.04,'#d4b6a2');
   D.plane(0,6.02,2.56,2.67,1.44,'暗铜窗','#ffffff',1.5);
   D.b(0,5.17,2.572,2.81,.24,.17,pale);
   D.b(0,7.32,2.56,2.77,.92,.12,pale);
 }
 // The base on the outer end is occupied. The passage at the inner end is walkable.
 const u=x+k*3.24;
 F.block(u,0,6.64,7.84);clad(F,u,2.031,0,6.64,3.962,7.78,sand);
 for(const t of sides){
   let G=F.sub(u,t*3.92,t===1?0:PI);
   for(const i of [0,1]){
    let q=(2.12-i*1.29)*k*t;
    G.b(q,2.14,.011,.95,2.772,.1,lineColor);
    G.plane(q,2.14,.075,.814,2.606,'暗铜窗');
    G.b(q,.731,.12,1.08,.14,.31,pale);
   }
   let dx=-k*t*1.395;
   doors(G,dx,.02,2.28,3.138,2,.387,'#595348');
   for(let i=0;i<2;i++)G.b(dx,.194+i*.111,.46-i*.249,2.577,.14,.81-i*.4,'#d9cbb4');
   for(let i of sides){
     let c=3.31*i;
     G.b(c,2,.02,1.365,3.92,.64,pink);
     G.b(c,.577,.078,1.536,.85,.676,pale);
     G.b(c,1.08,.063,1.427,.18,.692,pale);
   }
 }
 F.paving(x,0,21,11.6,.167,'#dec6b1','石板',7);
 for(let j of [0,1,2,3,4])F.b(x-3.66*k,3.832,-3.2+1.6*j,.541,.074,.414,'#fff4d0');
 for(let i=0;i<3;i++){
   const u=x-(2+1.3*i)*k;
   F.b(u,.684,0,.197,1.113,1.03,chrome);F.b(u,1.306,0,.228,.134,1.06,'#414845');
   for(let d of [-1,1])F.b(u,.5,d*.445,.201,.748,.036,'#6b706e');
 }
}
export function eastPortal(data,block){
 const {x,z,a}=eastGate,F=frame(x,z,a,block);
 keepClear(data,[[1084,z,83,87]]);
 group('东大门／金麻石前庭');
 F.paving(0,6.62,81,54.62,.131,'#f6efe3','石板',14);
 // Gate apron, kerblines and two carriageways outside the portal.
 const street=frame(1139.961,-447.114,PI*.5+.00665,block);
 street.paving(0,0,151.6,32.9,.046,'#bdb9ad','人行道 · 透水砖',4.09);
 street.paving(0,0,146.6,4.502,.102,'#85877f','道路 · 侧石',2.9);
 for(let s of sides){
   street.paving(0,s*7.916,139.604,10.79,.107,'#666766','沥青',5.46);
   for(let i of sides){
     street.paving(0,s*7.916+i*4.98,139.412,.132,.118,'#e5e1d9');
     for(let j=-8;j<=8;j++)street.paving(j*7.946,s*7.916+i*1.787,3.958,.143,.121,'#eeeade');
     street.paving(0,s*7.916-i*5.143,139.57,.119,.114,'#e3bf76')
   }
   street.paving(0,s*.181,145.221,.183,.128,'#d7ae5b');
 }
 F.paving(0,-32,94,28.8,.115,'#deddd6','石板',12);
 for(let k of sides){
   F.paving(k*14.5,0,8.12,56,.15,'#969793','沥青',8);
   for(let s of sides)F.paving(k*14.5+s*3.71,0,.111,41,.155,'#eae3c9');
   for(let s of sides)F.paving(k*14.5+.145*s,7.1,.109,53,.162,'#e7c269');
   F.paving(14.5*k,27,8,14,.154,'#737977','沥青',6);
   group('东大门／'+(k===1?'北':'南')+'门厅');lodge(F,k);
   footprint(data,'东大门'+(k===1?'北':'南')+'侧门厅',rectangle(F,k*28.75,0,19.5,8.46),[],2);
   const G=F.sub(k*18.35,-.3);
   G.b(0,.176,0,2.318,.181,3.064,'#383735');G.block(0,0,1.75,2.46);
   for(let j=-5;j<=5;j++)G.b(j*.199,.17,1.538,.096,.145,.027,'#dbab48',-.17);
   G.b(0,.66,0,1.73,1.14,2.49,chrome);
   G.g(0,1.778,0,1.67,1.264,2.46,'#455656');G.block(0,0,1.73,2.49);
   G.b(0,2.515,0,1.89,.32,2.59,chrome);
   for(let i of sides)for(let j of sides)G.b(i*.822,1.743,j*1.22,.081,1.355,.095,'#6e6e68');
   G.b(-k*.98,.558,.82,.238,.874,.252,'#d8d3c8');
   for(let j=0;j<5;j++)G.b(-k*.98,1.2+.61*j,.82,.089,.61,.095,j%2?'#b84332':'#f0e6db');
 }
 group('东大门／整石与环形铺装');
 const [w,h,d]=eastGate.stone;
 F.b(0,.193,1,17.62,.127,1.95,'#98908b');
 F.b(0,.257+h/2,1,w,h,d,'#b3877c');F.block(0,1,17.54,1.86);
 inscription(F,'山东科技大学',0,1.36,1.568,12.69,1.91,'#a12319');
 F.b(0,.244,-3.94,17.45,.21,7.22,'#c4b9ac');F.b(0,.335,-3.94,17.06,.07,6.78,'#577648');
 for(let i=0;i<17;i++)for(let j=0;j<6;j++)F.instance('proto_bush'+(i+j)%4,i-8,.28,-1.3-j*1.03,.675,i*1.1,.48);
 const O=F.xz(0,14.4);
 poly(circle(...O,10.38,84),.144,'#f0e6d2',[],'石板',9);
 for(let r of [9.95,10.32])line(circle(...O,r,84).concat([[O[0]+r,O[1]]]),.093,.152,'#a39485');
 for(let i=0;i<36;i++){let q=i*PI/18;F.paving(10.135*sin(q),14.4+10.135*cos(q),.049,.28,.156,'#a49083',undefined,6,q)}
 for(const k of sides)for(let i=0;i<5;i++)F.instance('proto_lamp',k*36.6,.032,-15-i*20,.99,PI*k/2)
}
