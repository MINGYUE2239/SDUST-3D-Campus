// Conservative top projection after final placement, in the model's metre frame.
// Triangle/box intersection keeps courtyards and oblique roof edges open.
// A sign, parapet or rooftop service box is included even on a narrow edge.
import {batches} from './mesh.mjs';
import {grade} from './terrain.js';
const {floor,min,max,ceil,abs}=Math;
const cell=1.5,x0=-1824,z0=-1008,w=2018,h=932;
export function roofs(){
 const y=new Uint16Array(w*h);
 for(const b of batches.values()){
    if(/^(地形／|proto_|园林／绿地|周边／地面)/.test(b.name))continue;
    const {p,idx}=b;
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
      const top=max(p[a+1],p[b+1],p[c+1]);
      if(top<2.08)continue;
      const x=(p[a]-x0)/cell,z=(p[a+2]-z0)/cell,u=(p[b]-x0)/cell,v=(p[b+2]-z0)/cell,r=(p[c]-x0)/cell,t=(p[c+2]-z0)/cell;
      const l=max(0,floor(min(x,u,r))),m=min(w-1,floor(max(x,u,r))),j=max(0,floor(min(z,v,t))),k=min(h-1,floor(max(z,v,t)));
      if(l>m||j>k)continue;
      if(top<heightAt(l,j)+1.53 && top<heightAt(m,k)+1.53)continue;
      const val=ceil(4*top);
      // Orient all edge functions inwards. One half-cell of support on
      // each side is equivalent to testing projection of a cell rectangle.
      const ux=u-x,vz=v-z,ru=r-u,tv=t-v,xr=x-r,zt=z-t;
      const s=ux*(t-z)-vz*(r-x)<0?-1:1;
      const e=.50001*(abs(ux)+abs(vz)),f=.50001*(abs(ru)+abs(tv)),g=.50001*(abs(xr)+abs(zt));
      for(let Z=j;Z<=k;Z++)for(let X=l;X<=m;X++){
         const q=Z*w+X;
         if(y[q]>=val)continue;
         if(s*(ux*(Z+.5-z)-vz*(X+.5-x))<-e||s*(ru*(Z+.5-v)-tv*(X+.5-u))<-f||s*(xr*(Z+.5-t)-zt*(X+.5-r))<-g)continue;
         y[q]=val
      }
    }
 }
 function heightAt(i,j){return i>919?0:grade(x0+(i+.5)*cell,z0+(j+.5)*cell)}
 const spans=[];
 for(let i=0;i<y.length;){
   if(!y[i]){i++;continue}
   const j=i++;
   while(i<y.length&&y[i]===y[j])i++;
   spans.push(j,i-j,y[j])
 }
 return {cell,w,h,x0,z0,spans}
}
