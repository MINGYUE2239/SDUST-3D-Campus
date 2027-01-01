// Check what the eye, shoulders and feet will encounter in the actual export.
// A passing navigation graph alone would miss old opaque entrance meshes.
import assert from 'node:assert/strict';
import {Vector3,Quaternion} from 'three';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {geometryIndex} from './optical.mjs';
import {leafAngle} from './hall-hinges.js';
import {hallDoors,walkHall} from './hall-walk.js';
import {createCollision} from './collision.js';
import {grade,levelAt} from './terrain.js';
import {b5,inCourt} from './b-dimensions.js';
import {auditorium as T,rowZ,auditoriumFloor,crossover} from './hall-section.js';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz'))),walker=walkHall(plan);
const data=JSON.parse(read('modeldata.json')),{blocked}=createCollision(data);
const {cast,objects}=geometryIndex();
const candidates=objects.filter(q=>q.box.min.x<=86&&q.box.max.x>=-86&&q.box.min.z<=-389&&q.box.max.z>=-485);
const poses=JSON.parse(read('../outputs/视角.json')).filter(q=>q.kind==='馆内');
const down=new Vector3(0,-1,0),up=new Vector3(0,1,0);
const errors=[],doors=[],cameras=[];
let samples=0,rays=0;
function probe(p,v,l,parts){rays++;return cast(p,v,l,parts||candidates)}
for(const q of poses){
  const p=new Vector3(...q.position);
  const near=candidates.filter(t=>t.box.distanceToPoint(p)<4);
  const aim=new Vector3(0,0,-1).applyQuaternion(new Quaternion(...q.rotation));
  const floor=probe(p,down,2.05,near);
  const facing=probe(p,aim,3,near);
  if(!floor||Math.abs(floor[1]-1.77)>.095)errors.push([q.room,'floor',floor]);
  if(facing&&facing[1]<.46)errors.push([q.room,'view',facing]);
  cameras.push({id:q.room,floor,facing})
}
for(const d of hallDoors){
  const limit=d.f===2?10.28:9.5;
  const pos=(t,s)=>[d.x+t*d.dx-s*d.dz,d.z+t*d.dz+s*d.dx];
  let jump=0,obstacles=new Set(),near=candidates.filter(t=>t.box.distanceToPoint(new Vector3(d.x,plan.levels[d.f]+.68,d.z-433))<limit+3);
  for(let s of [0,.31,-.31]){
    const n=Math.ceil((limit+1.07)/.078);
   // Test entrance leaves at their live browser angle. The exported
   // model stores closed doors, including the pair in the east hall.
   const moving=[];
   for(const obj of near){
     const id=plan.components[obj.model.name]?.[1];
     if(!id?.startsWith('swing:'))continue;
     const m=obj.mat.elements;
     moving.push({obj,id,angle:Math.atan2(m[8],m[10]),x:m[12],y:m[13],z:m[14],home:obj.mat.clone()})
   }
    let state,last;
    for(let i=0;i<=n*2;i++){
      const [x,z]=pos(1.07-Math.min(i,2*n-i)/n*(limit+1.07),s);
      state=walker.move(state,x,z);samples++;
      if(state===null||state===undefined&&blocked(x,z-433)){
        errors.push([d.x,d.name,'blocked',x,z,s]);break
      }
      let y=state?.y??levelAt(data,x,z-433);
      if(last){
        jump=Math.max(jump,Math.abs(y-last.y));
        const ray=new Vector3(x-last.x,y-last.y,z-last.z),len=ray.length();
        ray.normalize();
        for(const part of moving){
         const {obj,id,angle,x:u,y:v,z:w}=part;
         const turn=leafAngle(id,u,w,angle,last.x,last.z-433);
         obj.mat.makeRotationY(turn).setPosition(u,v,w);
         obj.box.copy(obj.model.geometry.boundingBox).applyMatrix4(obj.mat)
       }
       if(i<=n)for(const height of [.39,1.17,1.79]){
          const hit=probe(new Vector3(last.x,last.y+height,last.z-433).addScaledVector(ray,-.18),ray,len+.18,near);
          if(hit)obstacles.add(hit[0])
        }
      }
      last={x,y,z};
      if(i===n&&state?.f!==d.f)errors.push([d.x,d.name,'outside']);
      if(i===n*2&&state)errors.push([d.x,d.name,'inside']);
    }
   for(const {obj,home} of moving){
     obj.mat.copy(home);
     obj.box.copy(obj.model.geometry.boundingBox).applyMatrix4(home)
   }
  }
  if(jump>.205||obstacles.size)errors.push([d.name,d.x,'passage',jump,Array.from(obstacles)]);
  doors.push({name:d.name,x:d.x,z:d.z,jump,obstacles:Array.from(obstacles)})
}
const zenith=probe(new Vector3(0,7.77,-433),up,50);
// The centre lamp extends 1.824 + .098 / 2 m below the 8F slab.
if(!zenith||!zenith[0].includes('冥想空间')||Math.abs(zenith[1]-(plan.levels[8]-1.873-7.77))>.012)errors.push(['atrium',zenith]);
// The open court must contain lowered paving, not a second copy of the
// terrain over the entrance. Probe clear points between the planting beds.
const court=[],theatre=[];
for(const point of [[0,0],[4.19,-.145],[-5.06,.346],[8.06,0],[-8.12,.28]]){
  const [x,z]=point,origin=new Vector3(b5.x+x,1.97,b5.z+z);
  const ground=probe(origin,down,7,objects);
  if(!ground||!ground[0].includes('B5')||Math.abs(1.97-ground[1]-b5.patio+b5.drop)>.035)errors.push(['court',x,z,ground]);
  court.push({x,z,ground});
}
// Stair midpoints are a half riser below the continuous navigation surface.
for(const direction of [-1,1]){
  for(let j=0;j<22;j++){
    const u=direction*(b5.courtWidth/2-(j+.5)*.334-(j<11?0:1.52));
    const x=b5.x+u*Math.cos(b5.a),z=b5.z-u*Math.sin(b5.a);
    const y=levelAt(data,x,z),ground=probe(new Vector3(x,y+1.77,z),down,2.421,objects);
    const actual=ground&&y+1.77-ground[1];
    if(!ground||Math.abs(actual-(b5.patio-b5.drop*(j+1)/22))>.009||Math.abs(actual-y)>.097)errors.push(['stair',direction,j,actual,y]);
    if(blocked(x,z))errors.push(['stair-blocked',direction,j]);
    court.push({x,z,ground,stair:direction,step:j+1})
  }
}
// The pitch-side flights meet the raised deck behind the handrails.
const terrace=[],D=data.highStand;
for(const k of [-1,1]){
  for(let j=0;j<D.steps+2;j++){
    const x=D.center[0]+D.front-(Math.min(D.steps,j)+.5)*D.run/D.steps,
          z=D.center[1]-(j>D.steps?0:k*(D.half+D.end)/2);
    const y=levelAt(data,x,z),ground=probe(new Vector3(x,y+1.77,z),down,2.421,objects);
    const actual=ground&&y+1.77-ground[1];
    const expect=grade(x,z)+D.base+(D.top-D.base)*Math.min(1,(j+1)/D.steps);
    if(!ground||!ground[0].includes("西看台")||Math.abs(actual-expect)>.031||Math.abs(actual-y)>.103||blocked(x,z))errors.push(['field stair',k,j,actual,y,ground]);
    terrace.push({x,z,ground,stair:k,step:j+1})
  }
}
// Compare the physical faces met by a plumb ray with both the intended
// stone tread elevation and the smoothed height under a visitor's feet.
const shops=[];
function inspectEntry(key,x,z,h){
  const y=levelAt(data,x,z),ground=probe(new Vector3(x,y+1.77,z),down,2.22,objects);
  const actual=ground&&y+1.77-ground[1],expected=grade(x,z)+h;
  if(!ground||Math.abs(actual-expected)>.016||Math.abs(y-actual)>.1||blocked(x,z))errors.push(['entry',key,expected,y,ground]);
  shops.push({key,x,z,y,expected,ground})
}
const S=data.scholar;
for(const q of S.portals)for(const k of [-1,1])for(let j=0;j<S.steps;j++){
  const a=S.heading+(q.a+4.8*k)*Math.PI/180,d=S.r+q.d-(j+.5)*S.tread;
  inspectEntry(['学者餐厅',q.a,k,j+1],S.x+d*Math.sin(a),S.z+d*Math.cos(a),S.ground+(j+1)*(S.plinth-S.ground)/S.steps);
}
const Q=data.shopSteps;
for(let j=0;j<Q.steps;j++){
  const d=Q.front-(j+.5)*Q.tread;
  inspectEntry(['购物广场',j+1],Q.x+d*Math.sin(Q.a),Q.z+d*Math.cos(Q.a),Q.h-(Q.steps-1-j)*.148);
}
for(const q of data.clinicDoors)inspectEntry(['校医院',q.name],...q.p,q.y);
for(const [x,z,w,d,h,run,a,side,toe,building,steps] of data.platforms){
  if(!toe)continue;
  const ref=building||(h===.587?'学苑餐厅':h===.928?'繁星广场':'校医院');
  const n=steps||(h===.587?(w<2?9:3):Math.round((h-toe)/(h===.74?.127:h===.928?.135:.139)));
  for(let j=0;j<n;j++){
    const t=(j+.5)/n,v=.5*d+t*run;
    const test=h===.587?(w<2?h-(h-toe)*t:h-(j+1)*.1185):h-(h-toe)*j/n;
    inspectEntry([ref,w,j+1],x+v*Math.sin(a),z+v*Math.cos(a),test)
  }
}
for(const [x,z,u,v,h,g,r] of data.decks){
  if(!(x>-499&&x<-496&&Math.abs(z+443)<11&&r===1.013)) continue;
  for(let j=1;j<=9;j++)inspectEntry(['校医院坡道',z,j],x+(u-x)*j/10,z+(v-z)*j/10,h+(g-h)*j/10)
}
const plants=data.instances.filter(([name,x,y,z])=>{
  const [u,v]=inCourt(x,z);
  return name.startsWith('proto_tree')&&Math.abs(u)<23&&Math.abs(v)<9;
});
for(const [key,y] of [['lower',b5.patio-b5.drop+.612],['upper',b5.patio+.105]]){
  if(plants.filter(t=>Math.abs(t[2]-y)<.019).length!==6)errors.push(['planting',key,plants.length])
}
// Test every row from four aisles plus the stage, checking for old slabs or
// a platform with a different pitch than the walker's height model.
const places=[[T.x,T.apron-2.032],[T.x,crossover+.283],[T.x-3.189,T.apron-2.361]];
for(let j=0;j<T.rows;j++)for(let u of [-12.87,-6.364,6.364,12.87])places.push([T.x+u,rowZ(j)]);
for(let [x,z] of places){
  const y=plan.levels[1]+auditoriumFloor(x,z),p=new Vector3(x,y+1.77,z-433);
  const ground=probe(p,down,2.44),top=probe(p,up,19.);
  if(!ground||Math.abs(ground[1]-1.77)>.058||!top||top[1]<.83)errors.push(['auditorium',x,z,ground,top]);
  theatre.push({x,z,ground,top})
}
const result={doors,cameras,samples,rays,zenith,errors,court,plants,theatre,terrace,shops};
write('../outputs/馆内几何检查.json',JSON.stringify(result,null,2));
console.log({views:cameras.length,doors:doors.length,samples,rays,zenith,errors});
assert.equal(poses.length,plan.spots.length);assert.equal(errors.length,0);
