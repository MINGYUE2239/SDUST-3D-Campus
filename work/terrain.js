import {marketFloor} from './market-plan.js';
// Common surface evaluator for the GLB, walking controller and regression checks.
// Mapzen's SRTM samples are surface heights. Keep the main courts level. Blend
// graded terraces into the sampled ridge, not into the library, pond or pitch.
import {pavingHeight} from './paving-height.js';
import {b5,inCourt} from './b-dimensions.js';
import {approachLevel} from './library-approach.js';
import {bridgeLevel} from './river.js';
import relief from './geo/relief.json' with {type:'json'};
const {abs,max,min,hypot,floor,sin,cos}=Math;
export const ridge=relief.back;
export function inside(x,z,ring){
 let hit=false;
 for(let j=ring.length-1,i=0;i<ring.length;j=i++){
  const [a,b]=ring[j],[u,v]=ring[i];
  if((b>z)!==(v>z)&&x<(a-u)*(z-v)/(b-v)+u)hit=!hit
 }
 return hit
}
const clamp=(x,l,h)=>max(l,min(h,x)),lerp=(a,b,t)=>a+(b-a)*t;
function S(l,h,x){let a=clamp((x-l)/(h-l),0,1);return a*a*(3-2*a)}
function sample(a,x,z){
 const u=clamp((x-a.x0)/a.step,0,a.w-1.001),v=clamp((z-a.z0)/a.step,0,a.h-1.001);
 const i=floor(u),j=floor(v),A=a.vals[j],B=a.vals[j+1];
 return lerp(lerp(A[i],A[i+1],u-i),lerp(B[i],B[i+1],u-i),v-j)
}
export const summit={x:-849.62,z:-179.79,y:90.16};
// South stair flight and the two lateral stair flights below the flag.
export const flagCourt={half:25.88,south:-186.8,north:-214.75,count:6,run:2.52,rise:.78};
function flagCourtLevel(x,z){
 const c=flagCourt;
 if(z<c.north)return 0;
 return (c.rise+.072+.006)*clamp(1-max(z-c.south,abs(x)-c.half)/c.run,0,1)
}
export function grade(x,z){
 if(x>=-446)return 0;
 const u=-x;
 const t=clamp((u-446)/22,0,1)*4.4+clamp((u-553)/15,0,1)*7.92;
 const d=lerp(clamp((u-498)/17,0,1)*3.26+clamp((u-607)/30,0,1)*9.06,clamp((u-606)/81,0,1)*12.32,S(627,645,-z));
 const e=lerp(t,d,S(523,549,-z));
 // Compact terraces at the edge of the original site, with an approach to the west entrance.
 let g=e+clamp((u-788)/87,0,1)*8.78+clamp((u-947)/145,0,1)*11.8+clamp((u-1159)/102,0,1)*6.821;
 if(z>29&&u>785){
    // The housing bars now have rigid bases with a downhill plinth. Ease
    // the grades along the curving lanes instead of cutting through porches.
    const village=e+27.401*clamp((u-788)/498,0,1);
    g=lerp(g,village,S(29,61,z))
 }
 if(x< -1200||x>=-746||z< -485||z>=78)return g;
 let a=S(746,855,u)*S(1200,1071,u)*S(-482,-343,z)*S(62,-38,z);
 if(!a)return g;
 let height=sample(relief.hill,x,z)-30;
 const r=hypot(x-summit.x,z-summit.z);
 height=lerp(summit.y,height,S(9.7,28,r));
 // Let the exposed crown stay broad enough for the railing and pavilion.
 return lerp(g,max(g,height),r<=10?1:lerp(1,a,S(10,33,r)))
}
export function horizon(x,z){
 const offset=max(-1830-x,x-1220,-1024-z,z-400);
 if(offset<=0)return grade(x,z);
 const distant=sample(ridge,x,z)-30;
 // Keep the mapped north street on its own survey datum. The former
 // -1024 edge bent the B facade and moved the paving away from the walk
 // plane. Fade the regional height field back in beyond the district.
 const precinct=z< -1024?S(-1290,-1174,z)*S(-126,-49,x)*(1-S(195,286,x)):0;
 const blend=S(0,560,offset)*(1-precinct);
 return blend===1?distant:lerp(grade(x,z),distant,blend)
}
// Flat platforms with stair runs; direction is explicitly tagged for side entries.
function platformHeight(data,x,z){
 const m=data.summitDeck;
 if(m&&abs(x-m.x)<10&&abs(z-m.z)<10){
   const dx=x-m.x,dz=z-m.z;
   const u=dx*cos(m.a)-dz*sin(m.a),v=dx*sin(m.a)+dz*cos(m.a);
   if(abs(u)<m.w*.5&&v>m.start-.15&&v<=m.end+1.73)
     return m.base+(m.h-m.base)*clamp((m.end-v)/(m.end-m.start),0,1);
   if(hypot(u,v)<m.r+.06)return m.h
 }
 let y=0;
 for(let [a,b,w,d,h,run,theta=0,side=0,toe=0] of data.platforms||[]){
   if(abs(x-a)>w+d+run||abs(z-b)>d+w+run)continue;
   let dx=x-a,dz=z-b,u=dx*cos(theta)-dz*sin(theta),v=dx*sin(theta)+dz*cos(theta);
   if(abs(u)>w*.5+.03)continue;
   if(side===1&&v<-d*.5||side===-1&&v>d*.5)continue;
   let q=abs(v)-d*.5;
   // A ramp often ends on a paved threshold, not terrain zero. Carry
   // that last few centimetres out onto the flat paving, then ease off.
   const base=toe*(1-S(run,run+.76,q));
   y=max(y,base+(h-base)*clamp(1-q/max(run,.001),0,1))
 }
 return y
}
// Water crossings use the same segment table for deck height and water exemptions.
export function deckSurface(data,x,z,margin=0){
 if(data.crossRiver&&x>-128&&x<203&&z>8&&z<151){
   const h=bridgeLevel(x,z,margin);if(h>=0)return h
 }
 let y=-1,best=Infinity,disc=-1;
 for(const [ax,az,bx,bz,ya,yb,w] of data.decks||[]){
   if(x<min(ax,bx)-w||x>max(ax,bx)+w||z<min(az,bz)-w||z>max(az,bz)+w)continue;
   const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,s=clamp(((x-ax)*dx+(z-az)*dz)/(l||1),0,1);
   const d=(x-ax-s*dx)**2+(z-az-s*dz)**2;
   if(d>(w-margin)**2)continue;
   if(!l)disc=max(disc,ya*S(0,.727,w-Math.sqrt(d)));
   else if(d<best){best=d;y=lerp(ya,yb,s)}
 }
 return max(y,disc)
}
// Grade for a walker's eye. Follow the stair centre line continuously so
// hundreds of individual risers don't turn into vertical camera judder.
export function trailLevel(data,x,z,h){
 const t=data.trail;
 if(!t||x< -1231||x> -855||z< -191||z>57)return h;
 let nearest=2.46,best=h,weight=0,sum=0;
 for(let q of data.roads){
   if(!t.ids.includes(q.id))continue;
   const p=q.p;
   for(let i=1;i<p.length;i++){
     const [u,v]=p[i-1],[a,b]=p[i];
     if(x<min(u,a)-2.46||x>max(u,a)+2.46||z<min(v,b)-2.46||z>max(v,b)+2.46)continue;
     const dx=a-u,dz=b-v,f=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);
     const X=u+dx*f,Z=v+dz*f;
     const r=hypot(x-X,z-Z);
     if(r>=2.46)continue;
     nearest=min(nearest,r);
     // The two legs of a switchback have different crossfalls. Blend
     // their projections near the bisector instead of jumping between them.
     const w=(1-r/2.46)**2/(.151+r*r);
     sum+=w*(grade(X,Z)+t.offset);weight+=w
   }
 }
 if(weight>0)best=lerp(sum/weight,h,S(1.055,2.46,nearest));
 for(let [u,v,h] of t.stops){
   let r=hypot(u-x,v-z);
   if(r<3.684)best=lerp(h,best,S(2.389,3.684,r))
 }
 return best
}
export function levelAt(data,x,z,above=false){
 if(data.street&&z<-902&&x>24.95&&x<148){
    const h=marketFloor(x,z,above);if(h!==undefined)return h
 }
 // A 40 cm paving raster cannot resolve the 32 cm stepping stones.
 // Keep their own top level over the short joints, then ease into the
 // abutment at either end. Water exclusion stays in the collision map.
 if(data.yan?.trace&&x< -190&&x> -200&&z< -723&&z> -730){
   const C=data.yan.trace;
   for(let j=1;j<C.length;j++){
     const [a,b]=C[j-1],[u,v]=C[j],dx=u-a,dz=v-b,k=dx*dx+dz*dz;
     const t=((x-a)*dx+(z-b)*dz)/k;
     if(t<-.017||t>1.017||abs((x-a)*dz-(z-b)*dx)>.708*Math.sqrt(k))continue;
     return data.yan.stoneTop??.024
   }
 }
 const shop=data.shopSteps;
 if(shop&&abs(x-shop.x)<11&&abs(z-shop.z)<5){
   const ex=x-shop.x,ez=z-shop.z,c=cos(shop.a),s=sin(shop.a);
   const u=ex*c-ez*s,v=ex*s+ez*c;
   if(abs(u)<shop.w/2&&v>=0&&v<shop.front+.048){
      return .116+(shop.h-.116)*clamp((shop.front-v)/(shop.steps*shop.tread),0,1)
   }
 }
 const cafe=data.scholar;
 if(cafe&&x< -426.8&&x> -475&&z>-586&&z< -549){
   const u=x-cafe.x,v=z-cafe.z,d=hypot(u,v)-cafe.r;
   const theta=(Math.atan2(u,v)-cafe.heading)*180/Math.PI;
   for(let q of cafe.portals)if(abs(theta-q.a)<q.span&&d<=q.d+.028){
     return grade(x,z)+cafe.ground+(cafe.plinth-cafe.ground)*clamp((q.d-d)/(cafe.steps*cafe.tread),0,1)
   }
 }
 const deck=data.highStand;
 if(deck&&abs(z-deck.center[1])<=deck.end+.049){
    const u=abs(z-deck.center[1]),v=x-deck.center[0];
    if(v>=deck.back-.067&&v<=deck.front+.04){
       const t=u<=deck.half?1:clamp((deck.front-v)/deck.run,0,1);
       return grade(x,z)+deck.base+(deck.top-deck.base)*t
    }
 }
 if(data.b5Court&&abs(x-b5.x)<27&&abs(z-b5.z)<19){
   const [a,b]=inCourt(x,z),v=abs(b),u=abs(a);
   if(u<b5.courtWidth/2&&v<b5.courtDepth/2){
     const d=b5.courtWidth/2-u;
     const depth=v>2.31?1:clamp((d-clamp(d-11*.334,0,1.52))/(22*.334),0,1);
     return b5.patio-depth*b5.drop
   }
   if(u<=(b5.w-2*b5.t)/2&&v<=(b5.d-2*b5.t)/2)return b5.patio
 }
 if(x>464&&x<554&&z< -544&&z> -599){
   const d=hypot(x-509,z+585),w=abs(x-509);
   const pad=.17*S(44.79,44.26,w)*S(-544.562,-545.172,z)*S(-598.799,-598.243,z);
   return pad+.491*clamp((30.246-d)/1.04,0,1)*clamp((13.856-w)/1.143,0,1)*clamp((z+562)/1.413,0,1)
 }
 for(const [l,r,back,front,h,run,n=1,landing=0] of data.stairs){
  if(x>l&&x<r&&z>=back&&z<=front)return max(pavingHeight(data,x,z),approachLevel(front-z,run,h,n,landing));
 }
 if(abs(x)<14.3&&z<-473&&z>-476) return clamp((z+476)*1.08/2.7,0,1.08);
 if(abs(x)>70&&abs(x)<77.56&&abs(z+433)<9.4) return clamp((77.56-abs(x))*.486,0,1.26);
 let trail=data.flagCourt&&abs(x)<28.5&&z< -184&&z>=-214.75?flagCourtLevel(x,z):0;
 if(data.memorialGarden&&x>-322&&x<-286&&z>-440&&z<-407&&inside(x,z,data.memorialGarden.edge))trail=.115;
 for(const [a,b,r,t,h] of data.terraces||[])trail=max(trail,h*clamp((t-hypot(x-a,z-b))/(t-r),0,1));
 if(!data.trail&&x< -840&&x>-1075&&z>-190&&z< -21)for(let q of data.roads){
   if(q.id<1464155379||q.id>1464155381)continue;
   for(let i=1;i<q.p.length;i++){
     let [a,b]=q.p[i-1],[u,v]=q.p[i],dx=u-a,dz=v-b;
     let s=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1);
     trail=max(trail,.249*S(1.62,.94,hypot(x-a-dx*s,z-b-dz*s)))
   }
 }
 return trailLevel(data,x,z,grade(x,z)+max(trail,platformHeight(data,x,z),deckSurface(data,x,z),pavingHeight(data,x,z)))
}
