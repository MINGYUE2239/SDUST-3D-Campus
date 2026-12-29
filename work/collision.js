import {marketLimit,subway as S,boreUnder} from './market-plan.js';
// A single collision implementation for the viewer, route planner and tests.
// Coordinates are in metres. Index at build/startup, not per animation frame.
import {deckSurface,inside} from './terrain.js';
export {inside};
const {floor,min,max,abs}=Math,cell=12;
const key=(u,v)=>u*32768+v;
export function segmentDistance2(x,z,[a,b],[c,d]){
 const u=c-a,v=d-b,dx=x-a,dz=z-b,t=max(0,min(1,(dx*u+dz*v)/(u*u+v*v||1)));
 return (dx-u*t)**2+(dz-v*t)**2
}
export function createCollision(data){
 const table=new Map();
 function put(p,pad,type,item){
   const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]);
   const a=min(...xs)-pad,b=max(...xs)+pad,c=min(...zs)-pad,d=max(...zs)+pad;
   const entry={type,item,a,b,c,d};
   for(let i=floor(a/cell);i<=floor(b/cell);i++)for(let j=floor(c/cell);j<=floor(d/cell);j++){
     let k=key(i,j);
     if(!table.has(k))table.set(k,[]);
     table.get(k).push(entry)
   }
 }
 for(let b of data.blocks)put(b.p,1.12,'wall',b);
 for(let [n,x,,z,k] of data.instances){
   if(n.startsWith('proto_tree'))put([[x,z]],1.41,'tree',[x,z,.24*k+.28]);
   if(n==='proto_lamp')put([[x,z]],1.18,'lamp',[x,z,.335]);
 }
 for(let b of data.waters)put(b.p,.62,'pond',b);
 for(let b of data.waterways)for(let i=1;i<b.p.length;i++){
    const w=b.tags.waterway==='canal'?3.9:2.8;
    put([b.p[i-1],b.p[i]],w+.64,'stream',[b.p[i-1],b.p[i],w])
 }
 for(let q of [...data.roads,...(data.walks||[]),...(data.pathLinks||[])]){
   const name=q.tags?.name||'',type=q.tags?.highway;
   const w=q.w||(type==='secondary'?10.5:['path','footway','cycleway'].includes(type)?3.1:type==='pedestrian'?5.7:/海天|致远|Haitian|Zhiyuan/.test(name)?8.2:6.2);
   const r=w*.5+(q.w||type==='pedestrian'||type==='footway'?0:1.193);
   for(let i=1;i<q.p.length;i++)put([q.p[i-1],q.p[i]],r,'crossing',[q.p[i-1],q.p[i],r])
 }
 const none=[];
 function test(x,z,pad=0,above=false){
   // At street level protect the slopes behind the portals. The open
   // stair entrances use the common continuous walking height profile.
   if(above&&data.street&&Math.abs(x-S.x)<6.472){
     if(z>S.south-3.8&&z<S.south+3.8&&x<S.x-4.066||
        z<S.north+3.8&&z>S.north-3.8&&x>S.x+4.066)return 'canopy';
   }
   if(x<-1800||x>1175||z<-975&&!(data.street&&marketLimit(x,z))||z>310)return 'limit';
   if(abs(x)>15.27&&abs(x)<33.01&&z<-395&&z>-401)return 'library';
   let wet=0,bridge=false;
   const below=!above&&data.street&&boreUnder(x,z);
   const entries=table.get(key(floor(x/cell),floor(z/cell)))||none;
   for(let {type,item,a,b,c,d} of entries){
     if(x<a||x>b||z<c||z>d)continue;
     if(type==='tree'||type==='lamp'){
       if(below)continue;
       if((item[0]-x)**2+(item[1]-z)**2<(item[2]+pad)**2)return type;
     }else if(type==='wall'){
       if(above&&item.level==='below'||below&&item.soil!==undefined)continue;
       const p=item.p;
       if(inside(x,z,p)&&!(item.holes||none).some(h=>inside(x,z,h)))return 'building';
       // Compact furniture has an explicit body radius. Keep the
       // larger clearance at walls and along all untagged roadways.
       const r=(item.personRadius??.46)+pad;
       for(let j=p.length-1,i=0;i<p.length;j=i++)if(segmentDistance2(x,z,p[j],p[i])<r*r)return 'wall';
     }else if(type==='crossing'){
       if(segmentDistance2(x,z,item[0],item[1])<(item[2]-pad)**2)bridge=true;
     }else if(type==='stream'){
       if(segmentDistance2(x,z,item[0],item[1])<(item[2]+pad)**2)wet=max(wet,1);
     }else if(inside(x,z,item.p)&&!(item.holes||none).some(h=>inside(x,z,h)))wet=2;
   }
   if(wet){
     // Only modelled decks and road bridges can carry pedestrians.
     if(deckSurface(data,x,z,.16+pad)>=0)return '';
     if(wet===2||!bridge)return wet===2?'water':'channel';
   }
   return ''
 }
 function blocked(x,z,above=false){return !!test(x,z,0,above)}
 function safe(x,z){
  x=max(-1780,min(1160,x));z=max(data.street&&marketLimit(x,z)?(x>35&&x<98?-1077.7:-1035):-962,min(300,z));
  if(!blocked(x,z))return [x,z];
  for(let r=.7;r<160;r+=1.05){
    const n=min(132,16+floor(r*1.58));
    for(let i=0;i<n;i++){
      const a=2*Math.PI*i/n,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;
      if(!test(X,Z,.204))return [X,Z]
    }
  }
  return [0,33]
 }
 return {test,blocked,safe}
}
