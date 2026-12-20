import {cos,sin,box,cyl,face,rect,group,rod,sign,hypot} from './mesh.mjs';
import {buildLibrary} from './library.js';
import {buildGateAndJ1} from './gate.mjs';
import {arrival,apron} from './library-approach.js';
import {glass as libraryGlass,instantiate} from './mesh.mjs';
export const blocks=[],stairs=[];
export function block(x,z,w,d,a=0){
 const c=cos(a),s=sin(a);
 const part={p:[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c]),holes:[]};
 blocks.push(part);return part;
}
export function wall(a,b,y,h,tex,floors,W=3.9){
  const [x,z]=a,[X,Z]=b,w=hypot(x-X,z-Z);if(w<.08)return;
  const u=Math.max(1,Math.round(w/W));
  face([[x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z]],'#ffffff',tex,[[0,floors],[u,floors],[u,0],[0,0]],false,[.72,.72,1,1]);
}
export function landmarks(){
  group('图书信息中心／主楼与裙楼');
  buildLibrary({
    shrub:(n,x,y,z,w,angle,h)=>instantiate('proto_bush'+n,x,y,z-433,w,angle,h),
    equipment:on=>group('图书信息中心／'+(on?'屋面设备与侧翼采光罩':'主楼与裙楼')),
    surface:(p,c)=>face(p.map(([x,y,z])=>[x,y,z-433]),c),
    glass:(x,y,z,...p)=>libraryGlass(x,y,z-433,...p),
    rod:(a,b,...p)=>rod([a[0],a[1],a[2]-433],[b[0],b[1],b[2]-433],...p),
    box:(x,y,z,...p)=>box(x,y,z-433,...p),
    cyl:(x,y,z,...p)=>cyl(x,y,z-433,...p),
    sign:(text,x,y,z,...p)=>sign(text,x,y,z-433,...p)
  });
  block(0,-436.75,82,72.5);
  for(const s of [-1,1]){
    block(s*55.55,-433,29.10,77);
    block(s*72.55,-408.91,4.9,28.82);
    block(s*72.55,-460.08,4.9,22.84);
    block(s*72.51,-448.036,5.42,1.32);
    block(s*73.076,-445.36,4.41,5.94);
    block(s*73.076,-422.994,4.41,1.29);
    block(s*70.786,-433,1.615,13.475)
  }
  const {floor,start,half,flights,landing,beds}=arrival;
  for(const s of [-1,1]){
    block(s*14.76,-399.8,4.48,5.4);
    block(s*22.245,-398.526,17.275,6.944);
    block(s*32.42,-398.86,3.37,6.86);
    block(s*36.332,-399.638,4.65,5.834);
    block(s*39.86,-397.789,2.59,6.776);
    block(s*(half-.068),(apron+start)/2-433,.084,apron-start);
    for(const [lo,hi,end] of beds)block(s*(half+end)*.5,(lo+hi)*.5-433,end-half,hi-lo);
  }
  stairs.push([-half,half,-402,apron-433,floor,apron-start,flights,landing]);
  group('图书信息中心／前庭');
  rect(0,-431,189,145,.033,'#efeee6','石板',14);
  for(const s of [-1,1]){
    rect(s*50,-486,75,11,.076,'#8caf5f','草甸',12);
  }
  buildGateAndJ1(block);
}
