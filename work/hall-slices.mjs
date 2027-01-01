// Horizontal cuts through the two exported library meshes. Only the
// project's geometry, walk masks and visitor positions go into the plates.
// The quick viewer stores repeated objects as transforms in the plan.
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {gunzipSync as unzip} from 'node:zlib';
import {createCanvas} from '@napi-rs/canvas';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {detailStops} from './hall-details.js';
const cache=process.env.SLICE_CACHE||'.cache';
const out=process.env.HALL_DIR||'../outputs/hall-walls';
mkdirSync(out,{recursive:true});
const plan=JSON.parse(unzip(read(resolve(cache,'plan.gz'))));
const bin=unzip(read(resolve(cache,'hall.gz'))),end=bin.readUInt32LE(12)+20;
const gl=JSON.parse(bin.toString('utf8',20,end));
function data(i,count){
  const a=gl.accessors[i],v=gl.bufferViews[a.bufferView];
  const Type=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array})[a.componentType];
  assert(Type&&!v.byteStride);
  return new Type(bin.buffer,bin.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0),a.count*count)
}
const solids=[],proto=new Map();
for(const n of gl.nodes){
  if(n.mesh==null)continue;
  const m=gl.meshes[n.mesh],q=m.primitives[0],id=q.attributes.POSITION,b=gl.accessors[id];
  const entry={A:data(id,3),I:data(q.indices,1),lo:b.min[1],hi:b.max[1],glass:/玻璃|百叶/.test(m.name)};
  if(n.extras?.proto)proto.set(n.extras.proto,entry);
  else{assert(!n.translation&&!n.matrix);solids.push(entry)}
}
function slice(f){
  const y=plan.levels[f]+1.57;
  const segments=[[],[]];
  function cut(mesh,x=0,h=0,z=0,s=1,a=0,sy=1){
    const {A,I,lo,hi,glass}=mesh;
    if(h+sy*hi<y||h+sy*lo>y)return;
    const level=(y-h)/sy,co=s*Math.cos(a),si=s*Math.sin(a);
    for(let i=0;i<I.length;i+=3){
      const u=3*I[i],v=3*I[i+1],w=3*I[i+2];
      const low=A[u+1]>level;
      if(low===(A[v+1]>level)&&low===(A[w+1]>level))continue;
      const line=[];
      for(const [j,k] of [[u,v],[v,w],[w,u]]){
        if((A[j+1]>level)===(A[k+1]>level))continue;
        const t=(level-A[j+1])/(A[k+1]-A[j+1]);
        const X=A[j]+(A[k]-A[j])*t,Z=A[j+2]+(A[k+2]-A[j+2])*t;
        line.push(x+co*X+si*Z,z+433+co*Z-si*X)
      }
      if(line.length===4&&Math.hypot(line[2]-line[0],line[3]-line[1])>.007)segments[+glass].push(line)
    }
  }
  for(const mesh of solids)cut(mesh);
  for(const [n,id,x,h,z,s,a,sy] of plan.fittings)if(n===f)cut(proto.get(id),x,h,z,s,a,sy);
  return segments
}

const dark='#183d40',teal='#078d96',rust='#c94d22';
const plates={};
function draw(f,lines,q){
  const whole=!q,upper=f>3;
  const W=whole?(upper?1872:3000):1536,H=whole?(upper?1872:1720):960;
  const scale=whole?(upper?26:19):48;
  const u=q?q.x+4.1*Math.sin(q.yaw):0,v=q?q.z-4.1*Math.cos(q.yaw):(upper?-1.5:0);
  const x=t=>W*.5+(t-u)*scale,z=t=>H*.5+(t-v)*scale;
  const c=createCanvas(W,H),g=c.getContext('2d');
  const rect=([a,b,d,e])=>g.fillRect(x(a),z(b),(d-a)*scale,(e-b)*scale);
  const line=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
  const disk=(a,b,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(a,b,r,0,2*Math.PI);g.fill()};
  g.fillStyle='#e7eeea';g.fillRect(0,0,W,H);
  g.fillStyle='#fefdf9';plan.floors[f].rects.forEach(rect);
  g.fillStyle='#d3dcd8';plan.floors[f].blocks.forEach(rect);
  g.strokeStyle='#748e881e';g.lineWidth=1;
  for(let k=-90;k<91;k+=whole?5:2){
    line(x(k),0,x(k),H);line(0,z(k),W,z(k))
  }
  g.lineCap='round';g.lineJoin='round';
  for(const [j,segments] of lines.entries()){
    g.lineWidth=whole?(j?2.9:1.86):(j?4.6:2.5);g.strokeStyle=j?teal:dark;
    g.beginPath();
    for(const [a,b,c,d] of segments){
      if(Math.max(x(a),x(c))<0||Math.min(x(a),x(c))>W||Math.max(z(b),z(d))<0||Math.min(z(b),z(d))>H)continue;
      g.moveTo(x(a),z(b));g.lineTo(x(c),z(d))
    }
    g.stroke()
  }
  if(q){
    // A short sector marks direction only. It does not simulate visibility.
    const a=x(q.x),b=z(q.z),d=q.yaw-Math.PI/2;
    const gradient=g.createRadialGradient(a,b,7,a,b,186);
    gradient.addColorStop(0,'#e56328a6');gradient.addColorStop(1,'#e5632800');
    g.fillStyle=gradient;g.beginPath();g.moveTo(a,b);g.arc(a,b,186,d-.58,d+.58);g.closePath();g.fill();
    g.save();g.translate(a,b);g.rotate(q.yaw);
    g.fillStyle=rust;g.strokeStyle='white';g.lineWidth=4;
    g.beginPath();g.moveTo(0,-49);g.lineTo(13,-19);g.lineTo(-13,-19);g.closePath();g.fill();g.stroke();g.restore();
    disk(a,b,18,'white');disk(a,b,14,rust);disk(a,b,5,'white');
  }else{
    g.textAlign='center';g.textBaseline='middle';g.font='bold 22px Arial';
    const pins=[];
    plates[f]={width:W,height:H,pins};
    // Displace only the two closely spaced pairs. A fine leader retains
    // the exact station centre even on a small printed floor sheet.
    const offsets={micro:[45,26],share:[-43,-26],r209:[-43,0],r207:[40,-17]};
    for(const [i,p] of detailStops.entries())if(p.f===f){
      const [dx,dz]=offsets[p.id]||[0,0],a=x(p.x)+dx,b=z(p.z)+dz;
      if(dx||dz){
        g.strokeStyle=rust;g.lineWidth=2.65;line(a,b,x(p.x),z(p.z));
        disk(x(p.x),z(p.z),8,'white');disk(x(p.x),z(p.z),6,rust)
      }
      for(const u of pins)assert(Math.hypot(u.x-a,u.z-b)>76,'Adjacent labels '+p.id+' '+u.id);
      pins.push({id:p.id,n:i+1,x:+a.toFixed(2),z:+b.toFixed(2)});
      disk(a,b,25,'white');disk(a,b,21,rust);g.fillStyle='#ffffff';
      g.fillText(('0'+(i+1)).slice(-2),a,b+1)
    }
    g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=dark;
    g.font='bold 34px Arial';g.fillText(f+'F    /    SDUST    LIBRARY',48,62);
    g.font='24px "Microsoft YaHei"';g.fillText('平面剖切   +1.57 m     ·     橙色序号与墙体对照页一致',48,101)
  }
  const dx=whole?10:4,L=scale*dx;
  g.fillStyle='#fffefaef';g.beginPath();g.roundRect(29,H-89,L+167,62,8);g.fill();
  g.lineWidth=3;g.strokeStyle=dark;g.fillStyle=dark;g.textAlign='left';g.textBaseline='middle';
  const y=H-57;
  line(48,y+5,48+L,y+5);
  for(const k of [0,.5,1])line(48+k*L,y+5,48+k*L,y-7);
  g.font='bold 21px Arial';g.fillText(dx+' m',65+L,y+1);g.fillText('N',157+L,y+1);
  line(138+L,y+14,138+L,y-14);line(131+L,y-4,138+L,y-14);line(145+L,y-4,138+L,y-14);
  const name=q?q.id+'.plan.png':f+'F.png';
  write(resolve(out,name),c.toBuffer('image/png'))
}
for(let f=1;f<=8;f++){
  const layers=slice(f);
  draw(f,layers);
  for(const q of detailStops.filter(t=>t.f===f))draw(f,layers,q)
}
write(resolve(out,'floor-index.json'),JSON.stringify(plates,null,2));
console.log('Floor cuts',8,'details',detailStops.length)
