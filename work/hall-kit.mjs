// Library construction kit. Building coordinates are metric. Positive x is east,
// positive z south; a room's y values start at its finished floor. Geometry,
// stair surfaces, walking obstacles and the plan are authored together.
import * as M from './mesh.mjs';
import {art,finishArt,artUV} from './hall-prints.mjs';
export const levels=[0,.6,6,12,17,22,27,32,37,42,47,52,57,61.2,65.4];
import {atriumX as X,atriumN as N,atriumS as S} from './hall-section.js';
export {X,N,S};
export const PI=Math.PI,H=PI/2,sides=[-1,1];
export const cream='#e6dfd1',milk='#f2f0ea',stone='#ded6c8',grey='#989ca0',black='#262a2e',
  iron='#576169',steel='#a8b2b8',alum='#ccd1d2',oak='#c58c5b',ash='#dfbd94',walnut='#753e28',
  blue='#173f90',red='#be3439',onyx='#34343b',glass='#9cc6cd',white='#ffffff',mint='#559d96';
export const pane='清玻璃',lamp='照明',metal='拉丝钢',wood='木皮',tile='抛光砖',vinyl='地胶',textile='织物',flat='内装',windowMat='窗景',soffit='吊顶',marble='米黄石材',book='书脊',panel='导视',boards='木地板';
export const round=n=>Math.round(n*1000)/1000;
const sc=n=>Math.round(n*1e6)/1e6;
export const plan={levels,floors:[null],ramps:[],spots:[],stats:{},fittings:[],
  lifts:[],washrooms:[],seats:[],amenities:[],mirrors:[],cubicles:[]};
for(let i=1;i<=8;i++)plan.floors.push({rects:[],blocks:[],marks:[],zones:[]});
export function tally(key,n=1){plan.stats[key]=(plan.stats[key]||0)+n}
let floorID=0,yp=0,layer='初始',proto=null,turn=0,ox=0,oz=0,co=1,si=0,oy=0;
let serials=new Map(),matNames=new Map();
const prefix='图书馆室内／';
export function room(n,title){
  floorID=n;yp=levels[n];layer=title;oy=yp;
}
export function frame(x,z,a,callback,y=0){
  const old=[turn,ox,oz,co,si,oy];
  [ox,oz]=loc(x,z);turn+=a;co=Math.cos(turn);si=Math.sin(turn);oy+=y;
  callback();[turn,ox,oz,co,si,oy]=old;
}
export const loc=(x,z)=>[ox+co*x+si*z,oz-si*x+co*z];
const vert=([x,y,z])=>[ox+co*x+si*z,oy+y,oz-si*x+co*z-(proto?0:433)];
function batch(mat,tex){
  const m=mat||flat;
  if(!proto)M.group(prefix+String(floorID).padStart(2,'0')+'／'+layer+'／'+m);
  else{
    const key=m+(tex?'_'+tex:'');
    if(!proto.parts.has(key)){
      const id='proto_lib'+proto.id+'_'+proto.parts.size;
      proto.parts.set(key,id);
      matNames.set(id,[m,proto.name])
    }
    M.group(proto.parts.get(key));
  }
}
export function box(x,y,z,w,h,d,c,mat=flat,a=0){
  if(w<=0||d<=0||h<=0)return;
  const p=vert([x,y,z]);batch(mat);M.box(...p,w,h,d,c,a+turn);
}
export function cylinder(x,y,z,r,h,c,n=16,mat=flat,bottom=r){
  const p=vert([x,y,z]);batch(mat);M.cyl(...p,r,bottom,h,c,n)
}
export function pipe(a,b,r,c,mat=metal,n=7,rt=r){
  batch(mat);M.rod(vert(a),vert(b),r,c,n,rt)
}
export function face(pts,c,mat=flat,tex,uv,flip=false,shades){
  batch(mat,tex);M.face(pts.map(vert),c,tex,uv,flip,shades);
}
// Vertical front faces point to +z. Rotating by PI/2 faces east.
export function quad(x,y,z,w,h,c,mat=flat,a=0,tex,uv,shades){
  let u=Math.cos(a)*w/2,v=-Math.sin(a)*w/2,l=y-h/2,t=y+h/2;
  face([[x-u,l,z-v],[x+u,l,z+v],[x+u,t,z+v],[x-u,t,z-v]],c,mat,tex,uv,false,shades)
}
export function plane(x,y,z,w,d,c,mat=flat,down=false,tex,size=1,a=0,shade){
  const A=w/2,B=d/2,u=Math.cos(a),v=Math.sin(a);
  const pts=[[-A,B],[A,B],[A,-B],[-A,-B]].map(([i,j])=>[x+u*i+v*j,y,z-v*i+u*j]);
  const uv=tex?[[0,d/size],[w/size,d/size],[w/size,0],[0,0]]:undefined;
  face(pts,c,mat,tex,uv,down,shade)
}
export function print(id,x,y,z,w,h,a=0,c=white,mat=panel){
  const {tex,uv}=artUV(id);
  quad(x,y,z,w,h,c,mat,a,tex,uv)
}
export function label(text,x,y,z,w,h,a=0,background='#17417d',fg=white){
  const id='label'+text+'|'+background+'|'+fg;
  art(id,Math.min(660,Math.max(140,Math.round(75*w/h))),78,(g,W,H)=>{
    g.fillStyle=background;g.fillRect(0,0,W,H);
    g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.min(52,Math.floor(W*.91/Math.max(1,text.replace(/[\x00-\x7f]{2}/g,'x').length)))+'px "Microsoft YaHei",sans-serif';
    g.fillText(text,W/2,H*.5,W*.95)
  });
  print(id,x,y,z,w,h,a)
}
export function instance(name,x,y,z,a,build,s=1,sy=s){
  if(proto)throw Error('Cannot nest '+name+' inside '+proto.name);
  if(!serials.has(name)){
    proto={name,id:serials.size,parts:new Map()};
    serials.set(name,proto);
    const keep=[turn,ox,oz,co,si,oy];turn=ox=oz=si=oy=0;co=1;
    build();
    if(/^(seat|sofa|sanitary|lift:car|utility|soft:|reading:pod)/.test(name)){
      for(const id of proto.parts.values())M.finishCasting(id)
    }
    [turn,ox,oz,co,si,oy]=keep;proto=null;
  }
  const point=vert([x,y,z]).map(round);
  for(const id of serials.get(name).parts.values()){
    const t=[id,...point,s,sc(a+turn),sy];
    M.instances.push(t);plan.fittings.push([floorID,...t])
  }
}
// Records use local library coordinates, facing the same way as a visitor.
// A seat is independent from the collision rectangle of its table or row.
export function seatPoint(title,x,z,a=0,eye=1.185,desk=null){
  if(proto)throw Error('Record the seat at the placed instance');
  const row=[floorID,...loc(x,z).map(round),sc(-turn-a),round(oy-yp+eye),title];
  if(desk){row.push(desk);tally('独立阅读灯')}
  plan.seats.push(row)
}
export function facility(id,name,x,z,yaw=0,pitch=-.09,fov=75,type='设施',note=''){
  if(proto||plan.amenities.some(q=>q.id===id)||!id)throw Error('Facility '+id);
  const [u,v]=loc(x,z);
  plan.amenities.push({id,name,f:floorID,x:round(u),z:round(v),yaw:sc(yaw-turn),pitch,fov,type,note})
}
export function placement(x,z,a=0){
  const [u,v]=loc(x,z);
  return {f:floorID,x:round(u),z:round(v),a:sc(turn+a)}
}
const rec=(x,z,w,d,a=0)=>{
  const [u,v]=loc(x,z),r=turn+a,c=Math.abs(Math.cos(r)),s=Math.abs(Math.sin(r)),dx=(w*c+d*s)/2,dz=(w*s+d*c)/2;
  return [u-dx,v-dz,u+dx,v+dz].map(round)
};
export function block(x,z,w,d,a=0){
  if(floorID>8)return;
  if(proto)throw Error('Put obstacles next to placements, not in prototype');
  plan.floors[floorID].blocks.push(rec(x,z,w,d,a))
}
export function solid(x,y,z,w,h,d,c,mat=flat){
  box(x,y,z,w,h,d,c,mat);block(x,z,w,d)
}
export function area(x,z,w,d){if(floorID<=8)plan.floors[floorID].rects.push(rec(x,z,w,d))}
export function mark(title,x,z,type='room'){
  if(floorID<=8)plan.floors[floorID].marks.push([title,...loc(x,z).map(round),type])
}
export function zone(title,x,z,w,d){
  if(floorID<=8)plan.floors[floorID].zones.push([title,...rec(x,z,w,d)])
}
export function spot(id,name,x,z,yaw=0,pitch=0,ref='',fov=70){
  if(plan.spots.some(q=>q.id===id))throw Error('Duplicate room '+id);
  const [u,v]=loc(x,z);
  plan.spots.push({id,name,f:floorID,x:round(u),z:round(v),yaw:sc(yaw-turn),pitch,ref,fov,placeFrame:[round(ox),round(oz),turn]})
}
export function ramp(id,a,b,width,from,to,height0,height1){
  // Shared rectangles in either x or z. Record signed heights at the two ends.
  const [x,z]=loc(...a),[u,v]=loc(...b),h=oy;
  plan.ramps.push({id,a:[x,z,h+height0].map(round),b:[u,v,h+height1].map(round),w:width,from,to})
}
export function finishHall(){
  finishArt(plan);plan.components=Object.fromEntries(matNames);
  return plan
}
