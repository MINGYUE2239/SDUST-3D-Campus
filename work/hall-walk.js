// Pure, shared walk controller. The campus navigation graph keeps its old
// outdoor footprint; a pedestrian may enter a different layer only at a door.
// Input coordinates here are library-local, in metres.
import {auditoriumFloor,westWell,eastWell,stairX,span,sideSill} from './hall-section.js';
const {min,max,abs,floor,hypot}=Math;
const inRect=(x,z,a,r=0)=>x>=a[0]-r&&x<=a[2]+r&&z>=a[1]-r&&z<=a[3]+r;
export const hallDoors=[
  ...[-5.84,0,5.84].map(x=>({f:2,x,z:33.16,dx:0,dz:1,r:.96,name:'正门'})),
  {f:1,x:0,z:-40.78,dx:0,dz:-1,r:1.55,name:'北门'},
  ...[-1,1].map(s=>({f:1,x:72.64*s,z:-2.956,dx:s,dz:0,r:1.53,name:s<0?'西门':'东门'}))
];
export function walkHall(plan){
  const levels=plan.levels,F=plan.floors;
  // Horizontal bins also keep dense book stacks cheap on portable devices.
  const bucket=(x,z)=>floor((x+80)/4)*128+floor((z+48)/4);
  const bins=F.map(f=>{
    if(!f)return null;
    const items=[];
    for(const q of f.blocks){
      for(let i=floor((q[0]+79.3)/4);i<=floor((q[2]+80.7)/4);i++)
      for(let j=floor((q[1]+47.3)/4);j<=floor((q[3]+48.7)/4);j++){
        (items[i*128+j]??=[]).push(q)
      }
    }
    return items
  });
  const ramps=plan.ramps.map(r=>{
    const [x,z,y]=r.a,[u,v,h]=r.b,len=hypot(u-x,v-z);
    return {...r,x,z,y,h,len,dx:(u-x)/len,dz:(v-z)/len,r:r.w/2}
  });
  const byFloor=F.map((_,i)=>ramps.filter(r=>r.from===i||r.to===i));
  const footprint=(f,x,z)=>{for(const b of F[f].rects)if(inRect(x,z,b))return true;return false};
  function elevation(f,x,z){
    if(f===1){
      if(abs(x)<2&&z< -34.39)return min(1.08,1.08+(z+40.16)*.396);
      if(abs(x)>=sideSill.outside)return levels[1]+sideSill.rise;
      if(abs(x)>sideSill.inside&&abs(z-sideSill.z)<sideSill.width/2)
        return levels[1]+sideSill.rise*(abs(x)-sideSill.inside)/(sideSill.outside-sideSill.inside);
      if(x>41&&z>eastWell.south)return levels[1]+auditoriumFloor(x,z)
    }
    return levels[f]
  }
  function single(f,x,z,y,tag=null){
    let best=null,d=.29;
    for(const r of byFloor[f]){
      if(tag&&tag!==r.id)continue;
      const vx=x-r.x,vz=z-r.z,l=r.dx*vx+r.dz*vz;
      if(l<-.00001||l>r.len+.00001||abs(vx*r.dz-vz*r.dx)>r.r+.00001)continue;
      const h=r.y+(r.h-r.y)*l/r.len,dd=abs(h-y);
      if(dd<d){
        best={y:h,ramp:r.id,f:abs(h-levels[r.to])<abs(h-levels[r.from])?r.to:r.from};
        d=dd;
      }
    }
    return best
  }
  function onDeck(f,x,z,y){
    if(!footprint(f,x,z)||abs(elevation(f,x,z)-y)>.285)return false;
    // Projecting onto the first-floor slab must not create a side entrance
    // halfway up a step or across a handrail.
    return !(f===1&&((x>westWell.start&&x<westWell.end&&abs(z-westWell.center)<4)||(x>eastWell.end&&x<eastWell.start&&abs(z-eastWell.center)<eastWell.half)))
  }
  function test(f,x,z,y=levels[f],radius=.235,tag=null){
    if(!F[f])return null;
    // Two adjacent runs share exactly one level platform inside the
    // atrium. Release the flight id on the flat, in either direction.
    const shared=f>=4&&f<=7&&Math.abs(y-levels[f])<.001&&Math.abs(x-stairX)<span*.5+.24;
    const hit=single(f,x,z,y,shared?null:tag);
    const r=hit||{f,y:elevation(f,x,z),ramp:null};
    if(!hit&&!onDeck(f,x,z,y))return null;
    if(!hit||hit.ramp==='north'||hit.ramp.endsWith('Door')||hit.ramp==='east'){
      const list=bins[f][bucket(x,z)];
      if(list)for(const b of list)if(inRect(x,z,b,radius))return null
    }
    if(radius)for(let i=0;i<4;i++){
      const a=x+(i===0?radius:i===1?-radius:0),b=z+(i===2?radius:i===3?-radius:0);
      if(onDeck(r.f,a,b,r.y)||single(r.f,a,b,r.y,shared?null:r.ramp))continue;
      return null;
    }
    return r
  }
  function gate(x,z,f,out){
    for(const d of hallDoors){
      if(f&&d.f!==f)continue;
      const t=(x-d.x)*d.dx+(z-d.z)*d.dz,dist=abs((x-d.x)*d.dz-(z-d.z)*d.dx);
      if(dist>d.r)continue;
      if(out?t>0&&t<=.39:t<=0&&t>-.88)return d;
    }
  }
  function move(state,x,z,radius=.235){
    if(!state){
      const d=gate(x,z,0,false);
      return d?test(d.f,x,z,elevation(d.f,x,z),radius):undefined;
    }
    const d=gate(x,z,state.f,true);if(d)return undefined;
    return test(state.f,x,z,state.y,radius,state.ramp)
  }
  function spotAt(q){
    return test(q.f,q.x,q.z,elevation(q.f,q.x,q.z))
  }
  // Give enclosed facilities and the meditation island their own
  // location labels, even where the older gallery envelope overlaps.
  const focusAreas=F.map(q=>q?.zones.filter(([name])=>/^(冥想空间|无障碍卫生间|[男女]卫生间|[东西][南北]电梯)$/.test(name)));
  const nearby=(plan.amenities||[]).filter(q=>/^(wc-|lift-|bench-west|waiting)/.test(q.id));
  function current(f,x,z){
    for(const [name,l,n,r,s] of focusAreas[f]||[])
      if(x>=l&&x<=r&&z>=n&&z<=s)return name;
    // The east stair and foyer, and two atrium viewpoints, share a landing.
    // Pick the closest stop inside the label radius regardless of list order.
    let near,limit=1.349**2;
    for(const q of plan.spots){
      if(q.f!==f)continue;
      const d=(q.x-x)**2+(q.z-z)**2;
      if(d<limit){near=q;limit=d}
    }
    if(near)return near.name;
    for(const q of nearby){
      if(q.f!==f)continue;
      const bay=q.id==='bench-west'||q.id==='waiting';
      if((q.x-x)**2+(q.z-z)**2<(bay?1.78:1.07)**2)
        return bay?q.name.split(' · ')[0]+'候座区':q.name
    }
    const zones=F[f].zones;
    for(let i=zones.length-1;i>=0;i--){
      const [name,l,n,r,s]=zones[i];if(x>=l&&x<=r&&z>=n&&z<=s)return name
    }
    return '图书馆'
  }
  return {plan,ramps,test,move,spotAt,elevation,current}
}
