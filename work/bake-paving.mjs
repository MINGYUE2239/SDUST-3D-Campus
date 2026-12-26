// Rasterise only broad, low, horizontal faces from the final draped geometry.
// Keep the structural model intact. Markings never form extra stair treads.
import {unit,width,tileId} from './paving-height.js';
import {grade} from './terrain.js';
const {abs,min,max,round,ceil,floor}=Math;
const X0=-1828,X1=1218,Z0=-1022,Z1=398;
const west=ceil(X0/unit),east=floor(X1/unit),north=ceil(Z0/unit),south=floor(Z1/unit);
export function bakePaving(batches){
 const tiles=new Map();let hits=0,faces=0;
 for(const {name,p,idx} of batches){
   if(/^(proto_|周边／|地形／|山径／|山海花园／|图书馆室内／|园林／(?:绿地|水系))/.test(name))continue;
   // A road stripe may sit a few cm above highly transversely graded
   // asphalt to prevent z fighting. Walking follows the road under it.
   if(name==='道路／车道边缘和中心标线')continue;
   const local=new Float32Array(p.length/3);
   for(let n=0;n<p.length;n+=3){
     const x=p[n],y=p[n+1],z=p[n+2];
     local[n/3]=y-grade(x,z)
   }
   for(let j=0;j<idx.length;j+=3){
     const a=idx[j],b=idx[j+1],c=idx[j+2],ya=local[a],yb=local[b],yc=local[c];
     if(ya<.014||ya>.286||abs(yb-ya)>.046||abs(yc-ya)>.046)continue;
     const ax=p[a*3],az=p[a*3+2],bx=p[b*3],bz=p[b*3+2],cx=p[c*3],cz=p[c*3+2];
     const dx=bx-ax,dz=bz-az,ex=cx-ax,ez=cz-az,det=dx*ez-dz*ex;
     if(abs(det)<.154)continue;
     const l=max(west,ceil(min(ax,bx,cx)/unit)),r=min(east,floor(max(ax,bx,cx)/unit));
     const bot=max(north,ceil(min(az,bz,cz)/unit)),hi=min(south,floor(max(az,bz,cz)/unit));
     if(r<l||hi<bot)continue;
     const y=p[a*3+1],dy=p[b*3+1]-y,other=p[c*3+1]-y;
     faces++;
     for(let v=bot;v<=hi;v++){
       const z=v*unit,vz=z-az,tz=floor(v/width);
       for(let u=l;u<=r;u++){
         const x=u*unit,ux=x-ax,wb=(ux*ez-vz*ex)/det,wc=(vz*dx-ux*dz)/det;
         if(wb<-.00001||wc<-.00001||wb+wc>1.00001)continue;
         const rel=y+wb*dy+wc*other-grade(x,z);
         if(rel<.007)continue;
         // At a convex bend the draped road triangle spans the grade
         // break. A high residual is still paving, never a hole. Limit
         // that interpolation error without dropping a sample.
         const tx=floor(u/width),key=tileId(tx,tz);
         let vals=tiles.get(key);if(!vals){vals=new Uint8Array(width*width);tiles.set(key,vals)}
         const pos=(v-tz*width)*width+u-tx*width;
         vals[pos]=max(vals[pos],round(min(rel,.375)/.0015));hits++
       }
     }
   }
 }
 const map={};
 for(const [key,vals] of tiles){
   const out=[];
   for(let u=0;u<vals.length;){
     const start=u,h=vals[u++];
     while(vals[u]===h&&u-start<255)u++;
     out.push(u-start,h)
   }
   map[key]=Buffer.from(out).toString('base64')
 }
 console.log('Walking surfaces',{tiles:tiles.size,faces,hits});
 return map
}
