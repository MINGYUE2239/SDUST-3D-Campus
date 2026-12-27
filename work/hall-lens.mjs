// Perspective registration of a second camera for the comparison plate.
// The ordinary person's 1.77 m eye and walkable navigation remain independent.
// Source positions in hall-landmarks are manually read at 432 x 324. The
// numerical fit uses the original 4:3 image frame without warping the mesh.
import {workbook} from './hall-landmarks.mjs';
import {walkHall} from './hall-walk.js';
import assert from 'node:assert/strict';
const {abs,sin,cos,tan,sqrt,PI,hypot}=Math;
const rad=PI/180;
const quant=(v,d=6)=>+v.toFixed(d);
const reproject=([x,y,z,a,b,v],[X,Y,Z])=>{
  const u=X-x,h=Y-y,w=z-Z,dep=u*sin(a)+w*cos(a),L=dep*cos(b)+h*sin(b);
  if(L<.06)return [1e4,1e4];
  const f=162/tan(v*.5)/L;
  return [216+f*(u*cos(a)-w*sin(a)),162-f*(h*cos(b)-dep*sin(b))]
};
const cost=e=>e.reduce((t,r)=>t+r*r,0);
function solve(columns,residual,lambda){
  const dot=(a,b)=>a.reduce((r,v,k)=>r+v*b[k],0);
  const rows=columns.map((c,i)=>[...columns.map((d,j)=>dot(c,d)*(i===j?1+lambda:1)),-dot(c,residual)]);
  for(let j=0;j<rows.length;j++){
    const row=rows[j],pivot=row[j];
    for(let k=j;k<row.length;k++)row[k]/=pivot;
    for(const other of rows)if(other!==row){
      const scale=other[j];for(let k=j;k<row.length;k++)other[k]-=scale*row[k]
    }
  }
  return rows.map(r=>r.at(-1))
}
function fit(start,points,allowed,field){
  // With a single front wall, focal length and range are underdetermined.
  // Constrain changes to a small neighbourhood, with a soft human eye height.
  const sigma=[.69,.24,1.13,.17,.119,.172],prior=start.slice();prior[1]=1.482;
  if(field){
    // The tour uses short, wide lenses. An ordinary walking FOV makes
    // column and shelf depth solutions drift back into the gallery rail.
    prior[5]=field*rad;prior[1]=1.32;
  }
  const penalty=v=>abs(v)<=15?v:Math.sign(v)*sqrt(30*abs(v)-225);
  function error(p){
    const e=p.map((v,j)=>5.6*(v-prior[j])/sigma[j]);
    for(const [xyz,uv,hold] of points)if(!hold){
      const [x,y]=reproject(p,xyz);e.push(penalty(x-uv[0]),penalty(y-uv[1]))
    }
    return e
  }
  let p=prior.slice(),e=error(p),mu=.01;
  for(let j=0;j<60;j++){
    const columns=p.map((_,k)=>{
      const probe=p.slice();probe[k]+=.000001;
      return error(probe).map((v,i)=>(v-e[i])*1e6)
    });
    const step=solve(columns,e,mu),next=step.map((d,i)=>p[i]+d);
    next[1]=Math.max(1.155,Math.min(1.862,next[1]));
    next[5]=Math.max(48*rad,Math.min((field?125:99)*rad,next[5]));
    const r=error(next);
    if(cost(r)+1e-7<cost(e)&&allowed(next)){
      p=next;e=r;mu=Math.max(1e-5,mu*.4);
      if(Math.max(...step.map(abs))<.000001)break
    }else if((mu*=5)>1e7)break
  }
  return p
}
export function matchCameras(plan){
  const walker=walkHall(plan),book=workbook();
  const fitted=[];
  for(const q of plan.spots){
    if(!book[q.id])continue;
    const {title,data}=book[q.id];
    const [ox,oz,turn]=q.placeFrame;
    const world=([x,y,z])=>[ox+x*cos(turn)+z*sin(turn),y+plan.levels[q.f],oz-x*sin(turn)+z*cos(turn)];
    const points=data.map(([xyz,uv,hold])=>[world(xyz),uv,hold]);
    assert(points.length>=4&&q.ref,q.id);
    assert(points.every(([xyz,uv])=>xyz.length===3&&uv.length===2&&[...uv,...xyz].every(Number.isFinite)),q.id);
    const start=[q.x,1.77,q.z,q.yaw,q.pitch,q.fov*rad];
    function valid(p){
      if(hypot(p[0]-q.x,p[2]-q.z)>2.67||abs(p[3]-q.yaw)>.458||abs(p[4])>.42)return false;
      for(let i=1;i<=7;i++){
        const x=q.x+(p[0]-q.x)*i/7,z=q.z+(p[2]-q.z)*i/7;
        const s=walker.spotAt({x,z,f:q.f});
        if(!s||s.ramp||abs(s.y-plan.levels[q.f])>.046)return false
      }
      return true
    }
    const local=points.map(([[x,y,z],uv,h])=>[[x,y-plan.levels[q.f],z],uv,h]);
    const p=fit(start,local,valid,q.id==='w8'?95.5:q.id==='e8'?88.7:q.f>=4?104.82:({westgate:108,main:104.82,north:104.82,bookhouse:110,allnight:99,brain:106,micro:113,share:112,studio:111,cinema:111,books:116,window:111,foyer:109,woodstair:96})[q.id]||0);
    const out=([x,y,z,yaw,pitch,v])=>({x:quant(x),y:quant(y+plan.levels[q.f]),z:quant(z-433),yaw:quant(yaw),pitch:quant(pitch),fov:quant(v/rad)});
    assert(valid(p),q.id+' fitted camera not on floor');
    const marks=local.map(([a,b,hold],i)=>{
      const u=reproject(p,a),pre=reproject(start,a);
      const dev=([x,y])=>quant(hypot(x-b[0],y-b[1]),2);
      return {xyz:points[i][0].map((x,k)=>quant(k===2?x-433:x,4)),photo:b,pixel:u.map(x=>quant(x,2)),before:dev(pre),after:dev(u),hold:!!hold}
    });
    fitted.push({id:q.id,f:q.f,name:q.name,title,pose:out(p),marks});
    q.plate=out(p)
  }
  assert.equal(fitted.length,Object.keys(book).length);
  return fitted
}
