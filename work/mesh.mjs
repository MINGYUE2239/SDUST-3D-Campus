import {createCanvas} from '@napi-rs/canvas';
import earcut from 'earcut';
import * as T from 'three';
export const cos=Math.cos,sin=Math.sin,PI=Math.PI, hypot=Math.hypot;
let seed=4442041;
export function startSequence(value){seed=value>>>0}
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
export const choose=a=>a[Math.floor(rand()*a.length)];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const bytes=new Map(), batches=new Map(), prototypes=new Map(), instances=[];
let batch='校园', current, colors=new Map();
export function group(name){batch=name;}
// Smooth a cast or carved surface, keeping the edges of the base, plaques
// and books sharp. Vertices are separate for face colors and UVs. Accumulate
// from a snapshot so the result does not depend on traversal order.
export function finishCasting(name=batch){
 const b=batches.get(name+'|');
 if(!b)return;
 const {p,n}=b,original=n.slice(),shared=new Map();
 for(let i=0;i<p.length;i+=3){
   const k=Math.round(p[i]*1e5)+','+Math.round(p[i+1]*1e5)+','+Math.round(p[i+2]*1e5);
   if(!shared.has(k))shared.set(k,[]);
   shared.get(k).push(i)
 }
 for(const v of shared.values())if(v.length>1)for(const i of v){
   const nx=original[i],ny=original[i+1],nz=original[i+2];
   let x=.31*nx,y=.31*ny,z=.31*nz;
   for(const j of v){
     const a=original[j],b=original[j+1],c=original[j+2];
     if(a*nx+b*ny+c*nz<.349)continue;
     x+=a;y+=b;z+=c
   }
   const s=hypot(x,y,z);
   if(s>1e-7){n[i]=x/s;n[i+1]=y/s;n[i+2]=z/s}
 }
}
export function glass(x,y,z,w,h,d,c,ang=0){
 const saved=batch;
 batch=saved+'／镀膜玻璃';
 box(x,y,z,w,h,d,c,ang);
 batch=saved;
}
export function texture(name,w,h,fn,mask=false){
  const c=createCanvas(w,h),g=c.getContext('2d'); fn(g,w,h);
  bytes.set(name,{data:c.toBuffer('image/png'),mask});return name;
}
function rgb(c){
  if(Array.isArray(c))return c;
  if(!colors.has(c)){const a=new T.Color(c);colors.set(c,[a.r,a.g,a.b].map(x=>Math.round(x*255)))}
  return colors.get(c);
}
export function tone(c,k){return rgb(c).map(x=>Math.min(255,Math.round(x*k)))}
function get(tex){
  const key=batch+'|'+(tex||'');
  if(current?.key!==key){
    if(!batches.has(key))batches.set(key,{key,name:batch,tex,p:[],n:[],c:[],uv:[],idx:[]});
    current=batches.get(key)
  }return current
}
const v1=new T.Vector3(),v2=new T.Vector3();
export function face(pts,color,tex,uv,flip=false,shades){
  const b=get(tex),o=b.p.length/3,[a,d,e]=pts;
  v1.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]);v2.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]);
  v1.cross(v2).normalize();if(flip)v1.negate();
  const col=rgb(color);
  for(let i=0;i<pts.length;i++){
    b.p.push(...pts[i]);b.n.push(v1.x,v1.y,v1.z);b.c.push(...(shades?tone(col,shades[i]):col),255);
    if(tex)b.uv.push(...uv[i]);
  }
  for(let i=2;i<pts.length;i++) flip?b.idx.push(o,o+i,o+i-1):b.idx.push(o,o+i-1,o+i)
}
export function box(x,y,z,w,h,d,c,ang=0){
  if(!(w>0&&h>0&&d>0))return;
  const co=cos(ang),si=sin(ang),a=co*w/2,b=si*w/2,k=si*d/2,l=co*d/2,Y=y-h/2,H=y+h/2;
  const p=[[x-a+k,Y,z+b+l],[x+a+k,Y,z-b+l],[x+a-k,Y,z-b-l],[x-a-k,Y,z+b-l]];
  const q=p.map(([x,y,z])=>[x,H,z]);
  for(let i=0;i<4;i++){let j=(i+1)%4;face([p[i],p[j],q[j],q[i]],c)}
  face(q,c);face(p,c,null,null,true);
}
export function cyl(x,y,z,r1,r2,h,c,n=12){
  let p=[],q=[];
  for(let i=0;i<n;i++){
    const a=i*2*PI/n,dx=sin(a),dz=cos(a);
    p.push([x+dx*r2,y-h/2,z+dz*r2]);q.push([x+dx*r1,y+h/2,z+dz*r1]);
  }
  for(let i=0;i<n;i++){let j=(i+1)%n;face(r1?[p[i],p[j],q[j],q[i]]:[p[i],p[j],q[i]],c)}
  if(r1)face(q,c);if(r2)face(p,c,null,null,true)
}
export function rod(a,b,r,color,n=6,rt=r){
  const u=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
  let v=new T.Vector3(0,1,0);if(Math.abs(v.dot(u))>.95)v.set(1,0,0);
  const l=v.cross(u).normalize(),k=u.clone().cross(l),p=[],q=[];
  for(let i=0;i<n;i++){let t=i*PI*2/n,d=l.clone().multiplyScalar(cos(t)).addScaledVector(k,sin(t)).toArray();
    p.push(a.map((x,j)=>x+d[j]*r));q.push(b.map((x,j)=>x+d[j]*rt))}
  for(let i=0;i<n;i++){let j=(i+1)%n;face([p[i],p[j],q[j],q[i]],color)}
}
const stoneTile='天然岩石 · 片麻状纹理';
// Periodic mineral grains and intersecting veins. The same UV coordinates
// go to glTF, Blender and WebGL so rocks don't turn into flat coloured solids.
export function mineral(){
  let seed=84167;
  const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const field=Float32Array.from({length:65536},()=>rng()-.5);
  function noise(x,y,n){
    x*=n;y*=n;
    let i=Math.floor(x),j=Math.floor(y),m=n-1; x-=i;y-=j;
    x*=x*(3-2*x);y*=y*(3-2*y);
    let u=i&m,v=(i+1)&m,a=(j&m)*256,b=((j+1)&m)*256;
    return (field[a+u]*(1-x)+field[a+v]*x)*(1-y)+(field[b+u]*(1-x)+field[b+v]*x)*y
  }
  texture(stoneTile,768,768,(g,w,h)=>{
    let a=g.createImageData(w,h),d=a.data;
    const N=(u,v)=>noise(u,v,4)+.578*noise(u,v,8)+.341*noise(u,v,16)+.193*noise(u,v,32)+.119*noise(u,v,64)+.0625*noise(u,v,128)+.044*noise(u,v,256);
    for(let i=0;i<w;i++)for(let j=0;j<h;j++){
      const u=i/w,v=j/h,off=(j*w+i)*4;
      let warp=N(u,v),fract=N(u+warp*.1+1.074,v-u+warp*.038);
      let streak=N(u*3+v+warp*.165,v+warp*.03);
      let light=Math.abs(fract+streak*.223),ridge=Math.abs(streak+.09);
      let dust=rng(),mottle=noise(u,v,128)*38+noise(u,v,256)*34;
      let c=201+31*warp+31*fract+37*streak+mottle+(dust-.44)*21+
        (light<.041?28:light<.085?12:0)-(ridge<.032?51:ridge<.063?23:0);
      if(dust>.965)c-=51;if(dust<.036)c+=47;
      d[off]=c+streak*8;d[off+1]=c+3;d[off+2]=c+2-warp*13;d[off+3]=255;
    }
    g.putImageData(a,0,0)
  })
}
export function stoneFacet(p,c,shades,scale=2.384,flip=false){
  let [a,b,f]=p;
  v1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);v2.set(f[0]-a[0],f[1]-a[1],f[2]-a[2]);
  v1.cross(v2);
  const x=Math.abs(v1.x),y=Math.abs(v1.y),z=Math.abs(v1.z);
  const uvs=p.map(([x0,y0,z0])=>{
    let u=y>x&&y>z?x0:x>z?z0:x0,v=y>x&&y>z?z0:-y0;
    return [(u-.063*v)/scale,(v+u*.26)/scale]
  });
  face(p,tone(c,1.303),stoneTile,uvs,flip,shades)
}
export function rock(x,y,z,rx,ry,rz,c,irreg=.08,detail=0){
  const natural=irreg>.22&&rx>.241;
  const g=(natural&&rx>1.6)||detail===2?ico2:detail?ico1:ico,vs=new Map();
  let sd=Math.abs(Math.round(x*1251+y*772+z*3877))|1;
  const crag=()=>((sd=Math.imul(sd,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<g.length;i+=3){
    const p=g.slice(i,i+3).map(v=>{
      const key=v.join();if(!vs.has(key)){const s=1+((natural?crag():rand())-.5)*irreg;vs.set(key,[x+v[0]*rx*s,y+v[1]*ry*s,z+v[2]*rz*s])}
      return vs.get(key)});
    if(natural)stoneFacet(p,tone(c,.936+crag()*.127),p.map(v=>.79+.36*(v[1]-y)/ry));
    else face(p,tone(c,.91+rand()*.16),null,null,false,p.map(v=>.87+.23*(v[1]-y)/ry));
  }
}
// Polished stone has continuous normals, unlike the hand-split rocks.
export function stoneGlobe(x,y,z,r,col,tex){
  const g=new T.SphereGeometry(r,56,32),b=get(tex),o=b.p.length/3;
  const {position:p,normal:n,uv}=g.attributes;
  for(let i=0;i<p.count;i++){
    b.p.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);
    b.n.push(n.getX(i),n.getY(i),n.getZ(i));
    b.c.push(...tone(col,.826+.174*n.getY(i)),255);
    if(tex)b.uv.push(uv.getX(i),1-uv.getY(i))
  }
  for(const index of g.index.array)b.idx.push(o+index);
  g.dispose()
}
function icoPoints(k){let a=new T.IcosahedronGeometry(1,k).attributes.position.array,p=[];for(let i=0;i<a.length;i+=3)p.push([a[i],a[i+1],a[i+2]]);return p}
const ico=icoPoints(0),ico1=icoPoints(1),ico2=icoPoints(3);
export function poly(p,y,c,holes=[],tex,scale=6){
  if(p.length<3)return;
  const vertices=p.concat(...holes),indices=[],vs=vertices.flat();
  let length=p.length;for(let h of holes){indices.push(length);length+=h.length}
  const ids=earcut(vs,indices);
  for(let i=0;i<ids.length;i+=3){
    const ps=[vertices[ids[i]],vertices[ids[i+1]],vertices[ids[i+2]]].map(([x,z])=>[x,typeof y==='function'?y(x,z):y,z]);
    face(ps,c,tex,tex?ps.map(([x,y,z])=>[x/scale,z/scale]):null,true)
  }
}
export function rect(x,z,w,d,y,c,tex,scale=6,ang=0){
  const a=cos(ang),b=sin(ang);
  let p=[[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([i,j])=>[x+i*a+j*b,y,z-i*b+j*a]);
  face(p,c,tex,tex?p.map(([x,y,z])=>[x/scale,z/scale]):null);
}
export function line(points,width,y,c,tex,scale=5){
  const p=points.filter((a,i)=>!i||hypot(a[0]-points[i-1][0],a[1]-points[i-1][1])>.005);
  if(p.length<2)return;
  let left,right;
  for(let i=0;i<p.length;i++){
    const [x,z]=p[i],pre=p[Math.max(0,i-1)],nxt=p[Math.min(p.length-1,i+1)];
    let a=Math.atan2(z-pre[1],x-pre[0]),b=Math.atan2(nxt[1]-z,nxt[0]-x);
    if(i==0)a=b;if(i==p.length-1)b=a;
    const mid=a+Math.atan2(sin(b-a),cos(b-a))*.5;
    const r=width*.5/Math.max(.45,cos(mid-a)),dx=-sin(mid)*r,dz=cos(mid)*r;
    const at=(x,z)=>[x,typeof y==='function'?y(x,z):y,z],l=at(x+dx,z+dz),rr=at(x-dx,z-dz);
    if(i){let vs=[left,l,rr,right];face(vs,c,tex,tex?vs.map(([x,y,z])=>[x/scale,z/scale]):null)}
    left=l;right=rr;
  }
}
export function circle(x,z,r,n=32){return Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])}
export function sign(text,x,y,z,w,h,c,bg='transparent',a=0){
  let name='标识_'+text+'_'+bg+'_'+c;
  if(!bytes.has(name))texture(name,Math.min(2048,Math.max(128,Math.round(160*w/h))),160,(g,W,H)=>{
    if(bg&&bg!=='transparent'){g.fillStyle=bg;g.fillRect(0,0,W,H)}
    g.textAlign='center';g.textBaseline='middle';
    const callig=text.includes('山 东')||text.includes('山东科技大学')||text.replace(/\s/g,'')==='图书馆'||/^[学者海餐厅]$/.test(text);
    g.font='bold '+(callig?135:108)+'px "'+(callig?'STKaiti':'Microsoft YaHei')+'"';
    if(callig){g.shadowColor='#402923';g.shadowBlur=3;g.shadowOffsetY=4;g.shadowOffsetX=3}
    g.fillStyle=c;g.fillText(text,W/2,H/2,W*.965);
  },true);
  let u=w*.5*cos(a),v=-w*.5*sin(a);
  face([[x-u,y-h/2,z-v],[x+u,y-h/2,z+v],[x+u,y+h/2,z+v],[x-u,y+h/2,z-v]],'#ffffff',name,[[0,1],[1,1],[1,0],[0,0]]);
}
export function inside(x,z,p){
  let b=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [a,l]=p[j],[c,d]=p[i];if((l>z)!=(d>z)&&x<(c-a)*(z-l)/(d-l)+a)b=!b;
  }return b
}
export function dist(x,z,a,b){
  const u=b[0]-a[0],v=b[1]-a[1],q=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1),0,1);
  return hypot(x-a[0]-u*q,z-a[1]-v*q)
}
export function instantiate(proto,x,y,z,s=1,a=0,sy=s){
  instances.push([proto,+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),+s.toFixed(3),+a.toFixed(3),+sy.toFixed(3)])
}
