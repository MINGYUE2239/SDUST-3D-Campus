// Grounds-level planting acceptance. Check the real collision outlines and
// the full projection of overhead links, not just their columns. Roof gardens,
// shrubs and plants placed on masonry have independent base heights.
import {inside,segmentDistance2} from './collision.js';
const {abs,min,max,sin,cos,floor}=Math;
export function plantConflicts(data){
 const grid=new Map(),key=(x,z)=>x+8192*z;
 function zone(ring,pad,why,holes=[],soil=null){
   const X=ring.map(([x])=>x),Z=ring.map(([,z])=>z);
   const l=min(...X)-pad,r=max(...X)+pad,b=min(...Z)-pad,t=max(...Z)+pad;
   const obj={ring,pad,why,holes,l,r,b,t,soil};
   for(let i=floor(l/16);i<=floor(r/16);i++)for(let j=floor(b/16);j<=floor(t/16);j++){
     const k=key(i,j);
     if(!grid.has(k))grid.set(k,[]);
     grid.get(k).push(obj)
   }
 }
 for(const q of data.blocks)zone(q.p,.3,'wall',q.holes,q.soil);
 for(const q of data.buildings){
   if(q.passage)zone(q.p,1.85,'gallery');
   if(!q.door)continue;
   const [x,z,angle]=q.door;
   zone([[x,z],[x+sin(angle)*11.92,z+cos(angle)*11.92]],1.41,'door')
 }
 const conflicts=[];
 for(const [idx,[kind,x,y,z]] of data.instances.entries()){
   if(!kind.startsWith('proto_tree')||x<-1800||x>1175||z<-975||z>310)continue;
   const near=grid.get(key(floor(x/16),floor(z/16)));
   if(!near)continue;
   for(const o of near){
     if(x<o.l||z<o.b||x>o.r||z>o.t||o.holes.some(h=>inside(x,z,h)))continue;
     const {ring,pad,why,soil}=o;
     // An intentional planting on a raised bed occupies the bed itself.
     // It still has to pass all nearby building and entrance checks.
     if(soil!==null&&abs(y-soil)<.022&&inside(x,z,ring))continue;
     if((ring.length>2&&inside(x,z,ring))||ring.some((a,i)=>segmentDistance2(x,z,a,ring[(i+1)%ring.length])<pad*pad)){
       conflicts.push({idx,kind,x,z,why});break;
     }
   }
 }
 return conflicts
}
export function clearPlanting(data){
 const conflicts=plantConflicts(data);
 for(const {idx} of conflicts.reverse())data.instances.splice(idx,1);
 console.log('Excluded conflicting tree candidates',conflicts.length);
}
