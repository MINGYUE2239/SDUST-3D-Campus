// Self-contained viewer for the four independent studies. Floor coordinates
// belong to a study; switching studies resets the camera and collision bounds.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

// Preserve the colours and letter edges of the observed signs. Only add
// grain to the procedural non-emissive solids (walls, floors and fittings).
function surface(m){
 if(m.transparent||m.name==='灯带'||m.name.startsWith('标识_'))return;
 m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 surfaceP;\n'+s.vertexShader.replace('#include <project_vertex>',
     '#include <project_vertex>\nsurfaceP=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader=`
     varying vec3 surfaceP;
     float grit(vec3 p){
        p=fract(p*.11369);
        p+=dot(p,p.yzx+19.71);
        return fract((p.x+p.z)*p.y);
     }
     float plaster(vec3 p){
        vec3 f=fract(p);f*=f*(3.-2.*f);
        vec3 i=floor(p);
        return mix(
          mix(mix(grit(i),grit(i+vec3(1,0,0)),f.x),mix(grit(i+vec3(0,1,0)),grit(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(grit(i+vec3(0,0,1)),grit(i+vec3(1,0,1)),f.x),mix(grit(i+vec3(0,1,1)),grit(i+vec3(1,1,1)),f.x),f.y),f.z);
     }
    `+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float varP=.916+.089*plaster(surfaceP*3.2)+.097*plaster(surfaceP*99.);
     float kick=1.-.18*exp(-abs(surfaceP.y-.02)*10.);
     diffuseColor.rgb*=varP*kick;`);
 };
}
class EdgeShade extends GTAOPass{
 render(...args){
    const hide=[];
    this.scene.traverseVisible(o=>{if(o.isMesh&&o.material.transparent)hide.push(o)});
    for(const o of hide)o.visible=false;
    try{super.render(...args)}finally{for(const o of hide)o.visible=true}
 }
}
const el=id=>document.getElementById(id);
const {stages}=JSON.parse(el('config').textContent);
const view=el('view'),box=el('viewport'),wait=el('wait'),keys=new Set();
const press=(b,value)=>b.setAttribute('aria-pressed',String(value));
const labels=['美食城入口','厨四哥','小宋烧烤','正新鸡排'];
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function makeButton(id,label,fn){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;el(id).append(b);return b
}
function setText(id,value){el(id).textContent=value}
async function start(){
 const render=new T.WebGLRenderer({canvas:view,antialias:true,powerPreference:'high-performance'});
 const cam=new T.PerspectiveCamera(56,1,.018,31),scene=new T.Scene(),orbit=new OrbitControls(cam,view);
 render.outputColorSpace=T.SRGBColorSpace;render.toneMapping=T.NeutralToneMapping;render.shadowMap.enabled=true;
 render.shadowMap.type=T.PCFSoftShadowMap;
 render.setPixelRatio(Math.min(2,devicePixelRatio||1));
 render.shadowMap.autoUpdate=false;
 // The direct renderer remains available on low-memory and non-float devices.
 let post=null;
 const gl=render.getContext(),wantAO=render.extensions.has('EXT_color_buffer_float')&&
    !(navigator.deviceMemory&&navigator.deviceMemory<4)&&!location.search.includes('lite=1');
 if(wantAO){
    const msaa=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);
    const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:msaa?.includes(4)?4:0});
    post=new EffectComposer(render,target);
    const ao=new EdgeShade(scene,cam,1,1,null,
       {radius:.625,thickness:.35,scale:1.53,distanceExponent:1.49,samples:16},
       {radius:5,rings:2,samples:12});
    ao.blendIntensity=.972;
    post.addPass(new RenderPass(scene,cam));
    post.addPass(ao);post.addPass(new OutputPass());
 }
 orbit.enablePan=false;orbit.enableDamping=false;orbit.minDistance=.619;orbit.maxDistance=16;
 orbit.minPolarAngle=.354;orbit.maxPolarAngle=Math.PI-.426;
 const pm=new T.PMREMGenerator(render),room=new RoomEnvironment();
 scene.environment=pm.fromScene(room,.042).texture;room.dispose();pm.dispose();
 const hemi=new T.HemisphereLight(0xfff8ef,0xccbfa7,1.31),sun=new T.DirectionalLight(0xffe8c5,2.19),sky=new T.Color();
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{top:12,bottom:-12,left:-12,right:12,near:.41,far:51});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00023;sun.shadow.normalBias=.013;
 scene.background=sky;
 const field=new T.Group(),lamp=[];
 for(let j=0;j<9;j++){const lamp1=new T.PointLight(0xfff2bb,0,5,2);field.add(lamp1);lamp.push(lamp1)}
 scene.add(hemi,sun,sun.target,field);
 const blob=atob(el('data').textContent.trim()),binary=new Uint8Array(blob.length);
 for(let i=0;i<blob.length;i++)binary[i]=blob.charCodeAt(i);el('data').remove();
 const asset=await new GLTFLoader().parseAsync(binary.buffer,'');
 const meshes=[],emit=new Map();
 asset.scene.traverse(o=>{
    if(!o.isMesh)return;
    meshes.push(o);
    const m=o.material;surface(m);
    o.castShadow=!m.transparent;o.receiveShadow=!m.transparent;
    if(m.name.startsWith('标识_')||m.name==='灯带')emit.set(m,m.emissive.clone());
    if(m.map)m.map.anisotropy=Math.min(8,render.capabilities.getMaxAnisotropy());
    if(m.name==='接地阴影'){o.renderOrder=1;m.depthWrite=false}
    if(m.name==='门窗玻璃'){o.renderOrder=2;m.depthWrite=false}
 });
 scene.add(asset.scene);
 let index=0,frame=0,item=stages[0],night=true,walk=false,yaw=0,pitch=0,dirty=true,track=null,tick=0;
 const eye=new T.Vector3(),dest=new T.Vector3(),dir=new T.Vector3();
 const stats={ready:false,fc:0};window.studyStats=stats;
 function redraw(){dirty=true}
 orbit.addEventListener('change',redraw);
 function resize(){
   const w=box.clientWidth,h=box.clientHeight;
   if(w<1||h<1)return;
   cam.aspect=w/h;
   render.setSize(w,h,false);
   if(post){
     const d=Math.min(render.getPixelRatio(),Math.sqrt(2030000/(w*h)));
     if(post.getPixelRatio?.()!==d)post.setPixelRatio(d);
     post.setSize(w,h)
   }
   fov();redraw()
 }
 function fov(){
   const v=item.shots[frame].lens;
   cam.fov=walk?68:Math.min(93,2*Math.atan(Math.tan(v*Math.PI/360)*Math.max(1,1.478/cam.aspect))*180/Math.PI);
   cam.updateProjectionMatrix()
 }
 function lighting(){
   const cafe=item.interior;
   hemi.color.set(night?0xaecaf9:0xfff5ed);hemi.groundColor.set(night?0x888391:0xddd4c6);
   hemi.intensity=night?.342:cafe?.65:1.356;
   sun.color.set(night?0xd8e4ff:0xffe8cd);
   sun.intensity=night?.345:cafe?.196:1.897;
   sun.target.position.set(0,2.76,1);
   sun.position.set(night?-6.28:6.58,14.353,12.314);
   sky.set(night?0x101729:0xb5cbe2);
   scene.environmentIntensity=night?.251:cafe?.421:.463;
   render.toneMappingExposure=night?1.32:cafe?.998:1.024;
   let lights=item.lights;
   for(let [i,p]of lamp.entries()){
      if(!lights[i]){p.intensity=0;continue}
      const [x,y,z,c,power,d]=lights[i];
      p.position.set(x,y,z);p.color.set(c);p.distance=d;p.intensity=power*(cafe?1.08:night?1.44:.467)
   }
   for(const [m,c] of emit)m.emissive.copy(c).multiplyScalar(m.name==='灯带'?1.22:night?1.65:cafe?.89:.349);
   setText('light',night?'切换日景':'切换夜景');press(el('light'),night);
   render.shadowMap.needsUpdate=true;redraw()
 }
 function walkState(next){
   walk=next;track=null;keys.clear();
   orbit.enabled=!walk;
   el('keys').hidden=!walk;press(el('walk'),walk);
   setText('walk',walk?'旋转':'步行');
   setText('help',walk?'拖动转头，用方向键或 WASD 行走。按 R 复位。':'拖动旋转，滚轮或双指缩放。按 WASD 可步行。');
   fov();redraw()
 }
 function shift(k){
   frame=k;const t=item.shots[k];walkState(false);
   eye.fromArray(t.from);dest.fromArray(t.at);
   cam.position.copy(eye);orbit.target.copy(dest);cam.lookAt(dest);
   const a=Math.atan2(cam.position.x-dest.x,cam.position.z-dest.z);
   orbit.minAzimuthAngle=a-1.169;orbit.maxAzimuthAngle=a+1.169;
   orbit.maxDistance=item.interior?8.872:14.8;
   orbit.update();
   for(const [i,b]of [...el('shots').children].entries())press(b,i===frame);
   redraw()
 }
 function change(i){
    index=i;item=stages[i];night=!!item.night;
    for(const o of meshes)o.visible=o.userData.study===index;
    asset.scene.position.x=-item.x;
    for(const [k,b] of [...el('switch').children].entries())press(b,k===index);
    setText('status',item.shop!=null?'已定位 · S'+String(1+item.shop).padStart(3,'0'):'位置待核');
    setText('name',item.title);setText('kind',item.tag);setText('series',String(i+1).padStart(2,'0'));
    setText('date',item.date);setText('observed',item.seen);setText('gap',item.gap);
    el('links').replaceChildren();
    for(let [name,href] of item.ref){
       const link=document.createElement('a');link.textContent=name;link.href=href;link.target='_blank';link.rel='noopener noreferrer';el('links').append(link)
    }
    el('shots').replaceChildren();item.shots.forEach((t,j)=>makeButton('shots',t.tag,()=>shift(j)));
    shift(0);lighting()
 }
 function free(x,z){
   const [l,r,b,t]=item.area;
   if(x<l||x>r||z<b||z>t)return false;
   return item.blocks.every(([X,Z,w,d,c,s])=>Math.abs((x-X)*c-(z-Z)*s)>w+.166||Math.abs((x-X)*s+(z-Z)*c)>d+.166)
 }
 function look(){
    cam.rotation.order='YXZ';cam.rotation.set(pitch,-yaw,0,'YXZ');redraw()
 }
 function onFoot(){
   if(walk)return;
   cam.getWorldDirection(dir);
   yaw=Math.atan2(dir.x,-dir.z);pitch=clamp(Math.asin(dir.y),-.981,1.146);
   if(!free(cam.position.x,cam.position.z))cam.position.copy(eye);
   cam.position.y=1.624;
   walkState(true);look()
 }
 function toggle(){
    if(!walk){onFoot();return}
    walkState(false);
    cam.getWorldDirection(dir);orbit.target.copy(cam.position).addScaledVector(dir,2.41);
    orbit.minAzimuthAngle=-Infinity;orbit.maxAzimuthAngle=Infinity;orbit.update();redraw()
 }
 el('walk').onclick=toggle;
 el('light').onclick=()=>{night=!night;lighting()};
 el('reset').onclick=()=>shift(frame);
 labels.forEach((l,i)=>makeButton('switch',l,()=>change(i)));
 view.addEventListener('pointerdown',e=>{
   if(!walk)return;
   view.setPointerCapture(e.pointerId);track=[e.pointerId,e.clientX,e.clientY]
 });
 view.addEventListener('pointermove',e=>{
   if(!track||!walk||track[0]!==e.pointerId)return;
   yaw+=(e.clientX-track[1])*.0053;pitch=clamp(pitch-(e.clientY-track[2])*.0053,-1.417,1.419);
   track=[e.pointerId,e.clientX,e.clientY];look()
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(event,()=>{track=null});
 const code=k=>({arrowup:'w',arrowleft:'a',arrowright:'d',arrowdown:'s'}[k.toLowerCase()]||k.toLowerCase());
 addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const k=code(e.key);
    if(['a','d','s','w'].includes(k)){e.preventDefault();onFoot();keys.add(k)}
    if(k==='r')shift(frame);if(k==='t'&&!e.repeat)el('light').click();
    if(['1','2','3','4'].includes(k)&&!e.repeat)change(Number(k)-1)
 });
 addEventListener('keyup',e=>keys.delete(code(e.key)));
 addEventListener('blur',()=>keys.clear());
 for(const b of el('keys').children){
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.v)};
   b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>keys.delete(b.dataset.v);
 }
 const query=new URLSearchParams(location.search),id=Number(query.get('view')||1)-1;
 change(Number.isInteger(id)&&id>=0&&id<stages.length?id:0);
 resize();new ResizeObserver(resize).observe(box);
 function loop(now){
   let dt=Math.min(.045,(now-tick)/1000);tick=now;
   if(walk&&keys.size){
      const a=+keys.has('w')-keys.has('s'),b=+keys.has('d')-keys.has('a'),k=dt*2.304/Math.max(1,Math.hypot(a,b));
      const p=cam.position,x=p.x+k*(a*Math.sin(yaw)+b*Math.cos(yaw)),z=p.z+k*(b*Math.sin(yaw)-a*Math.cos(yaw));
      if(free(x,p.z))p.x=x;if(free(p.x,z))p.z=z;
      redraw()
   }
   if(dirty){
      cam.position.y=clamp(cam.position.y,.308,item.interior?4.187:11);
      if(item.shop===5){
        cam.position.x=clamp(cam.position.x,-.633,.629);
        cam.position.z=clamp(cam.position.z,-6.256,-.697);
        cam.position.y=clamp(cam.position.y,1.121,1.927);
      }
      if(!walk)cam.lookAt(orbit.target);
      if(post)post.render();else render.render(scene,cam);
      dirty=false;wait.hidden=true;stats.ao=!!post;
      Object.assign(stats,{index,frame,night,walk,x:cam.position.x,y:cam.position.y,z:cam.position.z,
        ready:true,active:meshes.filter(x=>x.visible).length,fc:stats.fc+1,free:free(cam.position.x,cam.position.z)})
   }
   requestAnimationFrame(loop)
 }
 requestAnimationFrame(loop)
}
start().catch(e=>{console.error(e);wait.hidden=false;wait.textContent='未能显示模型，请使用启用硬件加速的最新版浏览器。'})
