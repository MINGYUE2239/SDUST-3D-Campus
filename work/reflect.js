import * as T from 'three';
import {U} from './atmosphere.js';
import {inside,segmentDistance2} from './collision.js';
// Cache the actual south forecourt and J1 for the glass. Rays are
// reprojected against an approximate J1 plane 95 m beyond the camera.
export function entranceProbe(scene,renderer,sky,particles){
 const target=new T.WebGLRenderTarget(1024,640,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 // The sky dome radius is 8420 m. Clipping at the campus edge would
 // sample black above J1, exactly where the entrance reflects the sky.
 const cam=new T.PerspectiveCamera(113,1.6,.2,9550);
 cam.position.set(0,9,-393);cam.lookAt(0,9,-290);
 const save=new T.Vector3();
 return function refresh(){
   const on=particles.visible,old=renderer.getRenderTarget(),street=U.streetOn.value,lake=U.lakeOn.value;
   save.copy(sky.position);sky.position.copy(cam.position);
   particles.visible=false;U.mirrorOn.value=0;U.mirrorTex.value=null;
   U.streetOn.value=0;U.lakeOn.value=0;
   try{
     renderer.setRenderTarget(target);renderer.render(scene,cam)
   }finally{
     renderer.setRenderTarget(old);sky.position.copy(save);particles.visible=on;
     U.streetOn.value=street;U.lakeOn.value=lake
   }
   U.mirrorTex.value=target.texture;U.mirrorOn.value=1;

 }
}
export function lampField(data){
 const c=document.createElement('canvas');c.width=2048;c.height=1024;
 const g=c.getContext('2d');g.fillStyle='black';g.fillRect(0,0,2048,1024);g.globalCompositeOperation='lighter';
 function spot(x,z,r,intensity){
    const a=(x+1845)*.665,b=(z+1065)*.665;
    const grad=g.createRadialGradient(a,b,.04,a,b,r);
    grad.addColorStop(0,'rgba(255,255,255,'+intensity+')');
    grad.addColorStop(.49,'rgba(255,255,255,'+intensity*.26+')');
    grad.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=grad;g.fillRect(a-r,b-r,r*2,r*2)
 }
 for(const [name,x,,z] of data.instances)if(name==='proto_lamp')spot(x,z,8.7,.87);
 for(const [x,,z] of data.courtLamps||[])spot(x,z,7.5,1);
 for(let i=-3;i<=3;i++)spot(i*4,-398,6,.74);
 for(let s of [-1,1])for(let k of [-1,1]){
   for(let x of [13.91,15.95,35.195,37.42,39.66,41.89])spot(k*x,s*(5.37+.00201*x*x),4.277,.441);
   for(let x of [19.62,22.93,26.75,30.37])spot(.23+k*x,-895.53+s*5.04,5.24,.634);
 }
 const t=new T.CanvasTexture(c);t.flipY=false;U.pools.value=t;
}
export function fixtureGlows(data,scene){
 const a=[];
 for(const [x,y,z] of data.courtLamps)for(const d of [-.648,.648])a.push(x+d,y-.05,z);
 for(const [n,x,y,z,s,rot,sy] of data.instances){
  if(n==='proto_lamp')a.push(x+.35*s*Math.sin(rot),y+sy*5.79,z+.35*s*Math.cos(rot));
 }
 for(const x of [-10.92,-5.46,0,5.46,10.92])for(const z of [-401.02,-399.16])a.push(x,12.768,z);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));
 const lamp=new T.Points(geo,new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{night:U.night},
   vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   varying float fade;
   uniform float night;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    fade=night*(1.-smoothstep(105.,350.,-v.z));
    v.z+=.14;gl_Position=projectionMatrix*v;
    gl_PointSize=clamp(2520./max(1.,-v.z),8.,124.);
    #include <logdepthbuf_vertex>
   }`,
   fragmentShader:`
   #include <common>
   #include <logdepthbuf_pars_fragment>
   varying float fade;
   void main(){
    #include <logdepthbuf_fragment>
    float r=length(gl_PointCoord-.5);
    float k=.16*exp(-11.*r)+exp(-51.*r);
    gl_FragColor=vec4(1.,.80,.5,k*fade);
    #include <colorspace_fragment>
   }`
 }));
 lamp.renderOrder=1101;
 scene.add(lamp);
}
// Reproject nearby banks into a planar reflection buffer only when moving by
// water. On slower hardware a sky reflection is used without the extra pass.
export function lakeProbe(scene,renderer,sky,particles,camera,data){
 // The navigation index keeps its bounds private. Compute the probe's own
 // envelopes so moving collision data never silently disables reflections.
 const regions=data.waters.map(({id,p,level})=>{
    const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),r=38;
    const l=Math.min(...xs)-r,u=Math.max(...xs)+r,t=Math.min(...zs)-r,b=Math.max(...zs)+r;
    return {id,level,hit:(x,z)=>x>l&&x<u&&z>t&&z<b&&(inside(x,z,p)||p.some((a,i)=>segmentDistance2(x,z,a,p[(i+1)%p.length])<r*r))}
 });
 const target=new T.WebGLRenderTarget(896,512,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const cam=new T.PerspectiveCamera(74,1.75,.16,9350),eye=new T.Vector3(),aim=new T.Vector3();
 const last=new T.Vector3(1e4,0,0),view=new T.Vector3(),oldSky=new T.Vector3();
 let lastFov=0,lastAspect=0,previous=0,previousLight=-1;
 return function update(now,quality,clock){
   const {x,y,z}=camera.position;
   const q=quality>1&&y<54&&regions.find(b=>b.hit(x,z));
   if(!q){U.lakeOn.value=0;return}
   const h=q.level??(q.id===1318447722?12.368:.048);
   camera.getWorldDirection(aim);aim.y=-aim.y;
   const changed=U.lakeOn.value===0||last.distanceToSquared(camera.position)>.337||view.dot(aim)<.993||
      Math.abs(lastFov-camera.fov)>3||Math.abs(lastAspect-camera.aspect)>.021||Math.abs(previousLight-clock)>3;
   if(!changed||U.lakeOn.value&&now-previous<(quality===3?55:122)&&last.distanceToSquared(camera.position)<36)return;
   cam.position.set(x,h*2-y,z);eye.copy(cam.position).add(aim);cam.lookAt(eye);
   cam.aspect=camera.aspect;cam.fov=Math.min(125,camera.fov*1.228+7);
   cam.updateProjectionMatrix();cam.updateMatrixWorld();
   U.lakeVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   last.copy(camera.position);view.copy(aim);lastFov=camera.fov;lastAspect=camera.aspect;previous=now;previousLight=clock;
   oldSky.copy(sky.position);sky.position.copy(cam.position);
   let active=particles.visible,old=renderer.getRenderTarget();
   particles.visible=false;U.lakeOn.value=0;U.lakeTex.value=null;
   U.lakeCut.value=h+.032;U.lakeHeight.value=h;
   try{
     renderer.setRenderTarget(target);renderer.render(scene,cam)
   }finally{
     renderer.setRenderTarget(old);sky.position.copy(oldSky);particles.visible=active;U.lakeCut.value=-1000
   }
   U.lakeTex.value=target.texture;U.lakeOn.value=1;
 }
}

// At street level the strongest glass facade gets a reflected camera. Work
// with actual pane normals and coordinates, not a guessed building envelope.
// Capture only if the view, sun or selected plane has changed appreciably.
export function facadeProbe(scene,renderer,sky,particles,camera,objects){
 const panes=[],eye=new T.Vector3(),look=new T.Vector3(),aim=new T.Vector3();
 const reach=new T.Vector3(),original=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 const pool=new Map(),stride=42,key=(x,z)=>Math.floor(x/stride)*65536+Math.floor(z/stride);
 for(const o of objects){
   if(!o.material.userData.window)continue;
   const {index,attributes:{position,normal}}=o.geometry;
   for(let i=0;i<index.count;i+=3){
     const v=index.getX(i),nx=normal.getX(v),nz=normal.getZ(v);
     if(Math.abs(normal.getY(v))>.014)continue;
     a.fromBufferAttribute(position,v);b.fromBufferAttribute(position,index.getX(i+1));c.fromBufferAttribute(position,index.getX(i+2));
     const area=b.sub(a).cross(c.sub(a)).length()*.5;
     if(area<.841)continue;
     b.fromBufferAttribute(position,index.getX(i+1));c.fromBufferAttribute(position,index.getX(i+2));
     a.add(b).add(c).multiplyScalar(1/3);
     const id=key(a.x,a.z);
     if(!pool.has(id))pool.set(id,[]);
     pool.get(id).push({x:a.x,y:a.y,z:a.z,nx,nz,area,id:panes.length});panes.push(1)
   }
 }
 const target=new T.WebGLRenderTarget(640,384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const cam=new T.PerspectiveCamera(84,1.68,.135,9550),n=new T.Vector3();
 let last=-1,lastPosition=new T.Vector3(1e5,0,0),lastLook=new T.Vector3(),at=-1,lastLight=-1,prevFov=0,prevAspect=0;
 return function street(now,quality,light){
   const p=camera.position;
   if(quality<2||p.y>86){U.streetOn.value=0;return}
   camera.getWorldDirection(look);
   const moved=p.distanceToSquared(lastPosition),turn=look.dot(lastLook);
   if(Math.abs(camera.fov-prevFov)<1.2&&Math.abs(camera.aspect-prevAspect)<.02&&
       ((moved<.206&&turn>.996&&Math.abs(lastLight-light)<3)||(now-at<(quality===3?79:163)&&moved<8&&turn>.932)))return;
   lastPosition.copy(p);lastLook.copy(look);prevFov=camera.fov;prevAspect=camera.aspect;at=now;lastLight=light;
   let best=0,winner=null;
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
     const same=pool.get(key(p.x+i*stride,p.z+j*stride));
     if(!same)continue;
     for(const q of same){
       const dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,depth=dx*look.x+dy*look.y+dz*look.z;
       if(depth<.358||depth>87)continue;
       const ds=dx*dx+dy*dy+dz*dz,l=Math.sqrt(ds),center=depth/l,front=-(dx*q.nx+dz*q.nz)/l;
       if(center<.53||front<.181||front*l<.592)continue;
       const score=(q.id===last?1.144:1)*front*Math.pow(center,7.6)*Math.sqrt(Math.min(q.area,184))/(ds+18);
       if(score>best){best=score;winner=q}
     }
   }
   if(!winner){U.streetOn.value=0;last=-1;return}
   last=winner.id;
   n.set(winner.nx,0,winner.nz).normalize();
   const t=winner.x*n.x+winner.z*n.z,offset=n.dot(p)-t;
   U.streetWall.value.set(n.x,0,n.z,-t);
   eye.copy(p).addScaledVector(n,-2*offset);
   aim.copy(look).reflect(n);reach.copy(eye).add(aim);
   cam.position.copy(eye);cam.lookAt(reach);
   cam.aspect=camera.aspect;cam.fov=Math.min(121,camera.fov*1.174+8);
   cam.updateProjectionMatrix();cam.updateMatrixWorld();
   U.streetVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   original.copy(sky.position);sky.position.copy(cam.position);
   const rain=particles.visible,old=renderer.getRenderTarget(),lake=U.lakeOn.value;
   U.streetClip.value=1;U.streetOn.value=0;U.streetTex.value=null;U.lakeOn.value=0;
   particles.visible=false;
   try{
     renderer.setRenderTarget(target);renderer.render(scene,cam)
   }finally{
     renderer.setRenderTarget(old);sky.position.copy(original);particles.visible=rain;
     U.streetClip.value=0;U.lakeOn.value=lake
   }
   U.streetTex.value=target.texture;U.streetOn.value=1
 }
}
