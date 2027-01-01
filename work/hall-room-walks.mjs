import {cabinPoint,slideOffset} from './hall-actions.js';
import {landingFor} from './hall-section.js';
import {detailStops} from './hall-details.js';
import {shortWalks,teachingStops} from './hall-crossings.mjs';
// Optical walkthroughs from each lift landing. A route in a navigation
// grid is necessary but insufficient: run shoulder and head probes against
// the actual WebGL triangles with the same hinge motion as in the viewer.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync as unpack} from 'node:zlib';
import {Vector3} from 'three';
import {walkHall} from './hall-walk.js';
import {seminarOpening} from './hall-podium.mjs';
import {suites} from './hall-media.mjs';
import {westService} from './hall-section.js';
import {pathfinder} from './hall-path.js';
import {geometryIndex} from './optical.mjs';
import {leafAngle} from './hall-hinges.js';
const plan=JSON.parse(unpack(read('.cache/plan.gz'))),walker=walkHall(plan),nav=pathfinder(walker);
const {cast,objects}=geometryIndex(false,unpack(read('.cache/hall.gz')),plan.fittings);
const bins=new Map(),moving=[],sliding=[];
const cell=x=>Math.floor(x/3),hash=(ix,iy,iz)=>ix*65536+iy*256+iz;
for(const p of objects){
  const name=p.proto&&plan.components[p.proto][1];
  if(name?.startsWith('slide:')){
    const m=p.mat.elements,[,type,sign]=name.split(':');
    sliding.push({type,dir:+sign,p,dx:m[0],dz:m[2],x:m[12],y:m[13],z:m[14]});continue
  }
  if(name?.startsWith('swing:')){
    const m=p.mat.elements;
    moving.push({name,p,a:Math.atan2(m[8],m[10]),x:m[12],y:m[13],z:m[14]});
    continue
  }
  const {min:l,max:r}=p.box;
  for(let i=cell(l.x-.601);i<=cell(r.x+.601);i++)
    for(let j=cell(l.y-2.471);j<=cell(r.y+.598);j++)
      for(let k=cell(l.z-.601);k<=cell(r.z+.601);k++){
        const key=hash(i,j,k);
        if(!bins.has(key))bins.set(key,[]);
        bins.get(key).push(p)
      }
}
assert(moving.length>=6,'Expected moveable timber doors');
const requested=new Set(process.argv.slice(2));
const errors={},trips=[],hinges=new Set(),down=new Vector3(0,-1,0),up=new Vector3(0,1,0);
let rays=0,bodyPoints=0,metres=0;
const v=(p,h=0)=>new Vector3(p.x,p.y+h,p.z-433);
const short=p=>p.toArray().map(x=>+x.toFixed(3));
function probe(p,d,r,o){rays++;return cast(p,d,r,o,true)}
function check(from,to,limit=Infinity){
  const name=from.id+' → '+to.id;
  const route=nav.connect(from,to);
  assert(route,name);
  assert(route.length<=limit,`${name} unexpectedly needs ${route.length.toFixed(2)} m, limit ${limit} m`);
  if(['木阶梯旁门 → 西廊北口','西廊北口 → 木阶梯旁门'].includes(name))assert(route.length<5.5,'Unexpected detour '+name);
  const {points,length}=route;metres+=length;
  let n=0,failed=0;
  function defect(type,at,hit){
    failed++;
    const key=name+' '+type+' · '+(hit?.[0]||'无支撑');
    const item=errors[key]??={n:0};
    if(item.n++===0)item.first=[short(at),hit]
  }
  for(let j=1;j<points.length;j++){
    const start=v(points[j-1]),end=v(points[j]);
    const dir=end.clone().sub(start),len=dir.length();if(len<1e-6)continue;
    dir.normalize();
    const perpendicular=new Vector3(dir.z,0,-dir.x).normalize();
    const near=(bins.get(hash(cell(start.x),cell(start.y),cell(start.z)))||[]).filter(o=>{
      const b=o.box;
      return start.x>=b.min.x-.42&&start.x<=b.max.x+.42&&start.z>=b.min.z-.42&&start.z<=b.max.z+.42&&start.y<=b.max.y+.34&&start.y>=b.min.y-2.22
    });
    for(const {p,x,y,z,dx,dz,type,dir} of sliding){
      const u=start.x-x,v=start.z-z;
      if(Math.abs(u)>1.96||Math.abs(v)>1.96||Math.abs(start.y-y)>.5)continue;
      const shift=slideOffset(type,dir,u*dx+v*dz,-u*dz+v*dx,true);
      p.mat.setPosition(x+dx*shift,y,z+dz*shift);
      p.box.copy(p.model.geometry.boundingBox).applyMatrix4(p.mat);near.push(p)
    }
    {
      for(const {name,p,a,x,y,z} of moving){
        if(Math.abs(y-start.y)>2.28)continue;
        if(Math.abs(start.x-x)>3.92||Math.abs(start.z-z)>3.92)continue;
        const t=leafAngle(name,x,z,a,start.x,start.z);
        if(Math.abs(t-a)>1.56)hinges.add(x+','+z);
        p.mat.makeRotationY(t).setPosition(x,y,z);
        p.box.copy(p.model.geometry.boundingBox).applyMatrix4(p.mat);near.push(p)
      }
    }
    for(let k of [-.168,0,.168]){
      const side=start.clone().addScaledVector(perpendicular,k);
      n++;bodyPoints++;
      const eye=side.clone().addScaledVector(up,1.77);
      const ground=probe(eye,down,2.041,near);
      if(!ground||ground[1]<1.574||ground[1]>1.996)defect('足下',eye,ground);
      const above=probe(eye,up,.24,near);
      if(above)defect('上方',eye,above);
      for(const h of [.398,1.032,1.746]){
        const p=side.clone().addScaledVector(up,h).addScaledVector(dir,-.078);
        const hit=probe(p,dir,len+.08,near);
        if(hit)defect('穿越',p,hit)
      }
    }
  }
  trips.push([name,+length.toFixed(3),n,failed])
}
const find=id=>plan.spots.find(q=>q.id===id);
for(const q of plan.spots){
  if(requested.size&&!requested.has(q.id))continue;
  const lift={id:'lift'+q.f,...landingFor(q.f)};
  check(lift,q);check(q,lift)
}
const pairs=[['n8','news'],['quiet','n8'],['w8','e8'],['academy','paint'],['n4','s4'],['studio','r203'],['studio','cinema'],['cinema','r204'],['brain','r206'],['brain','r207'],['share','r209'],['share','micro'],['micro','r210'],
 ['westgate','service'],['woodstair','service'],['westgate','woodstair'],['woodstair','allnight'],['eaststair','foyer'],['eaststair','auditorium'],['north','allnight'],['bookhouse','allnight'],
 ['room302','new'],['photo3','red'],['art','artreturn'],['artreturn','photo3'],['westread','westshow'],['westshow','vessel'],['quiet','foreign']];
for(const [i,j] of pairs)if(!requested.size||requested.has(i)||requested.has(j)){check(find(i),find(j));check(find(j),find(i))}
// Check the additional 204 leaf and each seminar-room leaf separately.
const enter=(id,f,x,z,depth=1.3)=>{
  if(requested.size&&!requested.has(id))return;
  const a={id:id+' 门外',f,x,z:z+Math.sign(depth)*1.585},b={id:id+' 门内',f,x,z:z-depth};
  check(a,b);check(b,a)
};
if(!requested.size||requested.has('204副门')){
  const [x,z]=suites.cinema;
  const a={id:'204副门 门外',x:x-1.453,z:z-6.595,f:2},b={...a,id:'204副门 门内',x:x+1.005};
  check(a,b);check(b,a)
}
if(!requested.size||requested.has('service')||requested.has('westgate')){
  const a={id:'西门外',x:-71.148,z:-2.956,f:1};
  const b={id:'服务台',x:westService.door-.666,z:westService.z-3.579,f:1};
  const c={id:'外厅等候椅',x:westService.door+4.624,z:westService.wall-1.465,f:1};
  for(const [u,v] of [[a,find('woodstair')],[a,b],[b,c],[c,find('service')]]){
    check(u,v);check(v,u)
  }
}
if(!requested.size||requested.has('foyer')||requested.has('eaststair')){
  const door={id:'东门玻璃门外',x:70.918,z:-2.956,f:1};
  for(const room of ['foyer','eaststair','auditorium']){
    check(door,find(room));check(find(room),door)
  }
}
for(let j=1;j<=14;j++)enter('研讨室'+j,3,...seminarOpening(j),1.262);
// Centre-line visits to the turns seen in the ground-floor walkthrough.
if(!requested.size||requested.has('corridor')){
  const pt=(id,x,z)=>({id,x,z,f:1});
  for(const pts of [
    [find('woodstair'),pt('木阶梯旁门',-61.253,9.07),pt('西廊北口',-60.962,13.09),pt('木阶梯南侧',-60.72,25.315),pt('西南折角',-60.83,33.05),pt('南廊中段',-51.79,33.12),pt('西侧回廊转角',-42.277,29.863),pt('西连廊南口',-37.88,22.297),pt('一层西支廊',-27.433,19.137),find('allnight')],
    [find('foyer'),pt('接待室走廊',55.342,-8.529),pt('东北走廊转角',43.923,-31.97),pt('接待室门前',37.991,-8.632),pt('一号报告厅门外',28.27,12.828),pt('一号报告厅内',29.653,25.941),pt('东侧大厅',21.062,6.45),find('allnight')],
    [find('north'),pt('西北支廊',-27.542,-20.738),pt('西北过道',-48.681,-20.794)]]){
    for(let i=1;i<pts.length;i++){check(pts[i-1],pts[i]);check(pts[i],pts[i-1])}
  }
}
// Walk both ways through the new openings. Check access from an
// established anchor to each comparison view using the rendered scene.
if(!requested.size||requested.has('walls')){
  for(const [f,name,x,z,u,v,limit] of shortWalks){
    const a={id:f+'F '+name+' A',f,x,z},b={id:f+'F '+name+' B',f,x:u,z:v};
    check(a,b,limit);check(b,a,limit)
  }
  for(const q of detailStops){
    const a=find(q.id),b={...q,id:q.f+'F '+q.name+' 观察点'};
    check(a,b);check(b,a)
  }
}
if(!requested.size||requested.has('teaching')){
  const start={id:'206 门前过厅',f:2,x:-45.027,z:23.748};
  for(const pt of teachingStops){check(start,pt);check(pt,start)}
}
if(!requested.size||requested.has('facilities')){
  for(const q of plan.amenities){
    const start={id:'电梯厅'+q.f,...landingFor(q.f)};
    check(start,q);check(q,start)
  }
  for(const [i,q] of plan.cubicles.entries()){
    const id=q.f+'F 单间'+(i+1);
    const bay=plan.washrooms.find(a=>{
      if(a.f!==q.f||a.a!==q.a)return false;
      const x=(q.x-a.x)*Math.cos(a.a)-(q.z-a.z)*Math.sin(a.a);
      return x>0&&x<a.w
    });
    const front=plan.amenities.find(v=>v.id===bay?.id);assert(front,id);
    const rear={...cabinPoint(q,0,-.329),id:id+' 隔断内'};
    check(front,rear,8);check(rear,front,8)
  }
  for(const q of plan.lifts){
    const id=q.f+'F '+q.id;
    const front={...cabinPoint(q,0,1.107),id:id+' 门外'},rear={...cabinPoint(q,0,-1.78),id:id+' 轿厢'};
    check(front,rear,3.2);check(rear,front,3.2)
  }
}
const result={count:trips.length,metres:+metres.toFixed(2),bodyPoints,rays,hinges:hinges.size,issues:Object.keys(errors).length};
console.log(result);
for(const [id,item] of Object.entries(errors).slice(0,16))console.log(id,item.n,JSON.stringify(item.first));
write(requested.size?'.cache/partial-trips.json':'../outputs/逐区实走检查.json',JSON.stringify({...result,trips,errors},null,2));
assert.equal(result.issues,0);
