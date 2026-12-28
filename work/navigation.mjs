// The walkability raster contains preferences, not absolute locations or
// survey data. All chosen trajectories are rechecked at sub-metre intervals.
import {createCollision,inside,segmentDistance2} from './collision.js';
import {grade} from './terrain.js';
const {min,max,ceil,floor,abs}=Math;
export function bakeWalks(d){
 const step=1.6,x0=-1792,z0=-1056,w=1852,h=851;
 const grid=new Uint8Array(w*h).fill(41),{test}=createCollision(d);
 const xy=i=>x0+i*step,zz=i=>z0+i*step;
 function raster(a,b,c,e,cost,where){
    const l=max(0,ceil((a-x0)/step)),r=min(w-1,floor((c-x0)/step));
    const u=max(0,ceil((b-z0)/step)),v=min(h-1,floor((e-z0)/step));
    for(let j=u;j<=v;j++)for(let i=l;i<=r;i++){
       const k=j*w+i;
       if(grid[k]>cost&&where(xy(i),zz(j)))grid[k]=cost
    }
 }
 function stroke(p,r,cost){
    for(let i=1;i<p.length;i++){
      const a=p[i-1],b=p[i];
      raster(min(a[0],b[0])-r,min(a[1],b[1])-r,max(a[0],b[0])+r,max(a[1],b[1])+r,cost,(x,z)=>segmentDistance2(x,z,a,b)<=r*r)
    }
 }
 for(const q of d.plazas){
   const X=q.p.map(p=>p[0]),Z=q.p.map(p=>p[1]);
   raster(min(...X),min(...Z),max(...X),max(...Z),14,(x,z)=>inside(x,z,q.p))
 }
 for(const q of [...d.roads,...d.walks,...d.pathLinks]){
   if(q.id===1457983417)continue;
   const small=q.w||/path|footway|pedestrian|steps/.test(q.tags?.highway);
   const r=small?max((q.w||3.1)*.5,1.64):4.231;
   stroke(q.p,r+.712,small?15:13);stroke(q.p,r*.53,small?10:12)
 }
 for(const [x,z,a,b,,,r] of d.decks)stroke([[x,z],[a,b]],max(r,1.741),11);
 for(const q of d.testPaths)stroke(q.path,1.534,10);
 stroke(d.route,3.17,10);
 for(const p of [ [[-86,-544],[-86,-848]],[[86,-541],[86,-850]],[[328,-560],[330,-878]],[[-510,-531],[-494,-868]],[[-516,-543],[-519,-842]],[[0,53],[0,-64]],[[0,-353],[0,-391]] ])stroke(p,2.966,14);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=xy(i),z=zz(j),k=j*w+i;
   if(test(x,z,.056)){grid[k]=0;continue}
   if(grid[k]>30&&!inside(x,z,d.boundary))grid[k]=84;
   if(x< -744&&x> -1211&&z> -486&&z<80&&grid[k]>29)grid[k]=min(250,grid[k]+41+Math.floor(23*abs(grade(x-.7,z)-grade(x+.7,z))+23*abs(grade(x,z-.7)-grade(x,z+.7))))
 }
 // In particular, the handrails are thinner than a cell. Sample every
 // undirected edge once so A* doesn't keep trying the next fence panel.
 const walls=new Uint8Array(w*h);
 const edges=[[1,0,0,1],[0,1,2,3],[1,1,4,7],[-1,1,5,6]];
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const k=j*w+i;
   if(!grid[k])continue;
   const a=xy(i),b=zz(j);
   for(const [u,v,dir,rev] of edges){
     const r=k+u+v*w;
     if(!grid[r])continue;
     if(test(a+step*u/3,b+step*v/3,.069)||test(a+step*u*2/3,b+step*v*2/3,.069)){
       walls[k]|=1<<dir;walls[r]|=1<<rev;
     }
   }
 }
 return {x0,z0,w,h,step,encoded:Buffer.from(grid).toString('base64'),edges:Buffer.from(walls).toString('base64')}
}
