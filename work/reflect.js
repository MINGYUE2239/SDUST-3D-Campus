import * as T from 'three';
import {U} from './atmosphere.js';
// Cache the actual south forecourt and J1 for the glass. Rays are
// reprojected against an approximate J1 plane 95 m beyond the camera.
export function entranceProbe(scene,renderer,sky,particles){
 const target=new T.WebGLRenderTarget(1024,640,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const cam=new T.PerspectiveCamera(113,1.6,.2,4800);
 cam.position.set(0,9,-393);cam.lookAt(0,9,-290);
 const save=new T.Vector3();
 return function refresh(){
   const on=particles.visible;
   save.copy(sky.position);sky.position.copy(cam.position);
   particles.visible=false;U.mirrorOn.value=0;U.mirrorTex.value=null;
   renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null);
   U.mirrorTex.value=target.texture;U.mirrorOn.value=1;
   sky.position.copy(save);particles.visible=on;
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
