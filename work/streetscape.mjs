// Repeatable details based on the Qingdao campus photo survey. The local frame
// keeps paving, facades and collision geometry in the same coordinate system.
import {sin,cos,PI,face,hypot,tone,box,group,texture,rock,stoneFacet} from './mesh.mjs';
import {seeded,sides,inscription,frame} from './site-kit.mjs';
const R=seeded(10049);
export const concrete='#d8d4c9',white='#eeeae0',ash='#8f8a81',steel='#535a5d';
export function arc(x,z,r,t0,t1,n=28){
 return Array.from({length:n+1},(_,i)=>{let a=t0+(t1-t0)*i/n;return [x+r*sin(a),z+r*cos(a)]})
}
export function arcSegments(F,x,z,r,t0,t1,n,fn){
 const step=(t1-t0)/n,l=2*r*sin(step/2),R=r*cos(step/2);
 for(let i=0;i<n;i++){let a=t0+(i+.5)*step;fn(F.sub(x+sin(a)*R,z+cos(a)*R,a),l,i,a)}
}
export function solid(F,pts,y0,y1,c,side=c,tex,scale){
 F.poly(pts,y1,c,tex,scale);
 pts.forEach(([x,z],i)=>{
  let [u,v]=pts[(i+1)%pts.length];
  if(hypot(x-u,z-v)>.001)face([F.p(x,y0,z),F.p(u,y0,v),F.p(u,y1,v),F.p(x,y1,z)],side,null,null,false,[.68,.68,1,1])
 })
}
export function plaqueRock(F,x,z,text,w=3.8,h=2.15,d=1.54,color='#99948b',paint='#b83521',a=0,y=0){
 const A=F.sub(x,z,a),outline=[[-.51,.11],[-.412,.63],[-.24,.85],[-.13,.98],[.15,1.014],[.327,.92],[.485,.62],[.512,.281],[.4,0],[-.38,0]];
 const contours=[[1,0],[.824,.46],[.76,-.43]].map(([k,b])=>outline.map(([u,v],i)=>A.p(w*k*u,y+h*(.43+(v-.43)*k),d*(b+(R()-.5)*.073))));
 const [mid,front,back]=contours;
 for(let side of [front,back]){
   let tip=A.p(0,y+.45*h,d*(side===front?.506:-.49));
   for(let i=0;i<mid.length;i++){
     let j=(i+1)%mid.length;
     stoneFacet([mid[i],mid[j],side[j],side[i]],tone(color,.83+R()*.21),[.74,.89,1,.96],2.3,side===back);
     stoneFacet([side[i],side[j],tip],tone(color,.94+R()*.105),[.95,.94,1],2.3,side===front);
   }
 }
 A.block(0,0,w*.91,d*.83);
 inscription(A,text,0,y+.467*h,d*.511,w*.716,Math.min(h*.41,w*.87/text.length),paint);
 for(let i=0;i<9;i++){
  let u=(R()-.5)*w*.9;
  rock(...A.p(u,y+.104,d*.38+R()*.23),.18+R()*.26,.14+R()*.15,.234,tone(color,.84),.48)
 }
}
// Facets on the inner face of a circular wall use a small overlap at the joints.
export function parapet(F,x,z,w,d,y,cap=concrete,body='#a7a399',h=.68){
 F.paving(x,z,w,d,y+.026,'#ecebe5','屋面 · 防水层',12);
 for(let s of sides){
  F.b(x,y+h*.5,z+s*(d-.22)*.5,w,h,.22,body);
  F.b(x+s*(w-.22)*.5,y+h*.5,z,.22,h,d,body);
  F.b(x,y+h,z+s*(d-.22)*.5,w+.08,.084,.32,cap);
  F.b(x+s*(w-.22)*.5,y+h,z,.32,.084,d+.095,cap)
 }
}
export function entranceSteps(F,x,z,w,n=4,y=.075,rise=.135,run=.339){
 for(let i=0;i<n;i++){
  let h=y+(n-i)*rise;
  F.b(x,h*.5,z+(i+.5)*run,w+i*.163,h,run+.008,concrete);
  F.paving(x,z+(i+.88)*run,w-.062,.05,h+.004,ash);
 }
 return y+rise*n
}
export function shrubs(F,p,scale=.72,n='proto_bush2',y=.024,step=scale*1.15){
 for(let i=1;i<p.length;i++){
  const [a,b]=p[i-1],[u,v]=p[i],l=hypot(u-a,v-b),count=Math.max(1,Math.ceil(l/step));
  for(let j=0;j<count;j++){
    const f=(j+.5)/count;F.instance(n,a+f*(u-a),y,b+f*(v-b),scale*(.91+.149*R()),R()*2*PI)
  }
 }
}
export function bed(F,x,z,w,d,tree='proto_treePlane0',scale=1,y=.096){
 F.b(x,y+.048,z,w,.103,d,'#c6c3b4');
 F.paving(x,z,w-.325,d-.318,y+.101,'#748951','草甸',3.6);
 if(tree)F.instance(tree,x,y+.102,z,scale,R()*6.28);
}
export function canopy(F,u,v,width,depth,height,base,yaw=0,profile=1.2,columns=5){
 const A=F.sub(u,v,yaw);
 for(let s of sides){
  for(let i=0;i<columns;i++)A.b(width*s/2,base+height/2,(i/(columns-1)-.5)*depth,.188,height,.188,white);
  A.b(width*s/2,base+height,0,.21,.19,depth+.51,white)
 }
 let prev;
 for(let j=0;j<=16;j++){
  let r=j/8-1,x=r*width*.5,h=base+height+(1-r*r)*profile;
  if(prev){
   const [a,b]=prev;
   const pos=(x,h,t)=>A.p(x,h,(depth*.5+.24)*t);
   face([pos(a,b,1),pos(x,h,1),pos(x,h,-1),pos(a,b,-1)],j%2?'#bcced5':'#becbd0');
   for(let t of sides)A.link([a,b,t*(depth*.5+.26)],[x,h,t*(depth*.5+.26)],.128,white)
  }
  if(j%2===0)A.b(x,h+.041,0,.071,.081,depth+.53,white);
  prev=[x,h]
 }
}
export function zebra(F,x,z,length,depth,y=.105){
 let n=Math.round(length/.92);
 for(let i=0;i<n;i++)F.paving(x+(i-(n-1)/2)*.92,z,.476,depth,y,'#edeadf')
}
