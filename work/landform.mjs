import {stairHoles} from './market-plan.js';
import polygonClipping from 'polygon-clipping';
import earcut from 'earcut';
import {b5,excavation} from './b-dimensions.js';
import {grade,horizon} from './terrain.js';
import {group,face,batches,instances,tone,hypot,sin,cos} from './mesh.mjs';
// Coordinates at which a terrace changes grade are explicit vertices. Uniform
// intervals elsewhere are wasteful and risk clipping a path at a crest.
const axis=(a,b,step)=>Array.from({length:Math.round((b-a)/step)+1},(_,i)=>a+(b-a)*i/Math.round((b-a)/step));
const ordered=(a)=>[...new Set(a)].sort((a,b)=>a-b);
export function buildTerrain(areaTexture,lake){
 group('地形／西区与笔架山');
 const xs=ordered([-1830,-1580,-1298,-1286,-1261,-1229,-1217,-1210,-1159,-1148,-1092,-1090,-1079,-1021,-1010,-953,-947,-940,-878,-875,-864,-802,-788,...axis(-1200,-748,3.25),-746,-687,-679,-637,-615,-607,-606,-584,-568,-553,-515,-498,-483,-468,-446,-435,1220]);
 const zs=ordered([-1024,-721,-645,-637,-627,-620,-606,-592,-576,-553,...axis(-553,-523,3),-495,-482,...axis(-482,78,3.23),96,127,360,400]);
 // Cut only the flat triangles below the court. Preserve the original terrain
 // outside them and its UV registration with the surrounding orthophoto.
 const well=excavation();
 const cuts=[{p:well,x:b5.x,z:b5.z,w:20,d:11},...stairHoles];
 if(lake)cuts.push({p:lake,x:-276,z:-737,w:89,d:90});
 function clipCourt(tri){
   if(tri.some(p=>Math.abs(p[1]+.029)>.0001))return [tri];
   const holes=cuts.filter(({x,z,w,d})=>![-1,1].some(s=>tri.every(p=>s*(p[0]-x)>w)||tri.every(p=>s*(p[2]-z)>d)));
   if(!holes.length)return [tri];
   const shapes=polygonClipping.difference([tri.map(([x,,z])=>[x,z])],...holes.map(v=>[v.p]));
   const result=[];
   for(let q of shapes){
     const rings=q.map(v=>v.slice(0,-1)),vertices=rings.flat();
     let n=0;const holes=rings.map(r=>(n+=r.length)).slice(0,-1);
     const idx=earcut(vertices.flat(),holes);
     for(let i=0;i<idx.length;i+=3){
       const [a,b,c]=idx.slice(i,i+3).map(k=>vertices[k]);
       const ccw=(b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]);
       result.push((ccw?[a,c,b]:[a,b,c]).map(([x,z])=>[x,-.029,z]))
     }
   }
   return result
 }
 function patch(X,Z,height,material){
  let row;
  for(let z of Z){
   let items=X.map(x=>[x,height(x,z),z]);
   if(row)for(let i=1;i<X.length;i++){
    let a=row[i-1],b=items[i-1],c=items[i],d=row[i];
    for(let pts of [[a,b,c],[c,d,a]]){
     const [col,tex,sc=1]=material(pts);
     for(const piece of clipCourt(pts)){
       if(tex===areaTexture.name){face(piece,col,tex,piece.map(([x,y,z])=>areaTexture.uv(x,z)));continue}
       if(col)face(piece,col,tex,tex?piece.map(([x,y,z])=>[x/sc,(z+y*.29)/sc]):undefined);
     }
    }
   }
   row=items
  }
 }
 // Adjacent strips have exactly the same height on a shared border. The mesh
 // gets coarser twice as it goes into the distance. There is no lower plane
 // piercing the foot of the western ridge or covering below-datum valleys.
 const aerial=['#ffffff',areaTexture.name];
 const interior=new WeakMap();
 const onSite=pt=>{
    if(!interior.has(pt))interior.set(pt,areaTexture.onSite(pt[0],pt[2]));
    return interior.get(pt)
 };
 const material=([a,b,c])=>{
   const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3,y=a[1];
   if(x<-745&&x>-1205&&z>-486&&z<84&&y>19){
     let h=1+.049*cos(x*.142+z*.034)+.059*sin(z*.153-x*.072);
     let steep=Math.max(Math.abs(a[1]-b[1]),Math.abs(b[1]-c[1]),Math.abs(a[1]-c[1]))>3.45;
     return [tone(steep?'#756e51':y>72?'#7a875b':'#697e4d',h),'草甸',7.7]
   }
   if(onSite(a)&&onSite(b)&&onSite(c))return ['#899e69','草甸',12.8];
   if(x>-2680&&x<2020&&z>-2100&&z<1420)return aerial;
   const col=y<0?'#657c68':y<48?'#788563':y<120?'#627957':y<305?'#4c674d':'#485c54';
   const variation=.953+.062*sin(x*.006+z*.0034)+.049*cos(z*.019-x*.016);
   return [tone(col,variation),'草甸',144]
 };
 const H=(x,z)=>horizon(x,z)-.029;
 patch(xs,zs,H,material);
 group('地形／青岛西海岸远山');
 const west=ordered([...axis(-7040,-2680,64),...axis(-2680,-1830,38)]);
 const east=ordered([...axis(1220,2020,38),...axis(2020,6960,64)]);
 const north=ordered([...axis(-6560,-2100,55),...axis(-2100,-1024,39)]);
 const south=ordered([...axis(400,1420,39),...axis(1420,6560,64)]);
 const flatZ=axis(-1024,400,51);
 patch(west,flatZ,H,material);patch(east,flatZ,H,material);
 // Retain all breakpoints in the edge terraces, even on the sparse grid.
 const edge=ordered([...west,...axis(-1830,-1261,46),-1286,-1261,-1159,-1092,-947,-875,-788,-687,-637,-606,-568,-553,-515,-498,-468,-446,...axis(-435,1220,52),...east]);
 patch(edge,north,H,material);
 patch(edge,south,H,material)
}
// All vertical offsets are applied once after model assembly. Linked trees and
// street furnishings share the correction; local prototype vertices never do.
export function drape(){
 for(const b of batches.values()){
   if(b.name.startsWith('山径／')||b.name.startsWith('周边／')||b.name.startsWith('地形／')||b.name.startsWith('山海花园／')||b.name.startsWith('proto_')||b.name==='园林／绿地')continue;
  const {p,n,idx}=b;
  for(let j=0;j<p.length;j+=3){
    if(p[j]<-446||p[j]>1220||p[j+2]<-1024||p[j+2]>400)p[j+1]+=horizon(p[j],p[j+2]);
  }
  if(!/道路|园林／水系|登山/.test(b.name))continue;
  for(let j=0;j<idx.length;j+=3){
    const a=idx[j]*3,d=idx[j+1]*3,e=idx[j+2]*3;
    if(Math.min(p[a],p[d],p[e])>-445||Math.abs(n[a+1])<.32)continue;
    const u=p[d]-p[a],v=p[d+1]-p[a+1],w=p[d+2]-p[a+2],U=p[e]-p[a],V=p[e+1]-p[a+1],W=p[e+2]-p[a+2];
    const x=v*W-w*V,y=w*U-u*W,z=u*V-v*U,s=hypot(x,y,z);
    if(s>.000001)for(let i of [a,d,e]){n[i]=x/s;n[i+1]=y/s;n[i+2]=z/s}
  }
 }
 for(let row of instances)row[2]+=horizon(row[1],row[3])
}
