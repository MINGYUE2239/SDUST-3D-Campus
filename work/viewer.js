import * as T from 'three';
import {contactPass} from './contact.js';
let compose;
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drawMap} from './map.js';
import {makeGroundShade,finishMaterial} from './render.js';
import {env,U,precipitation,skyDome,setDaylight} from './atmosphere.js';
import {entranceProbe,lampField,fixtureGlows} from './reflect.js';
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const PI=Math.PI,{sin,cos,hypot,atan2}=Math,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const icons={
 fly:'M2 10 22 3l-7 19-4-9-9-3ZM11 13 22 3',walk:'M13 7 9 12l-2 5-4 4M12 9l-1 6 5 2 1 5M11 8l-5 1-2 4M13 8l3 4 4 1M15 4a1.7 1.7 0 1 0 0 .1',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 home:'M3 10 12 3l9 7v10H14v-6h-4v6H3Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.2',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',close:'M6 6l12 12M18 6 6 18',play:'M6 4v16l13-8Z',pause:'M8 5v14m8-14v14',up:'m5 15 7-7 7 7',down:'m5 9 7 7 7-7',
 gate:'M2 20h20M4 20V7h16v13m-12 0v-9h8v9M2 7h20M6 4h12',square:'m2 9 10-5 10 5-10 5ZM2 13l10 5 10-5M2 17l10 5 10-5',book:'M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14',lake:'M2 11q2-3 5 0t5 0 5 0 5 0M2 16q2-3 5 0t5 0 5 0 5 0M2 21q2-3 5 0t5 0 5 0 5 0M6 6a6 6 0 0 1 12 0',
 sport:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3v18M6 5q7 7 0 14M18 5q-7 7 0 14',campus:'M2 9 12 3l10 6M3 10h18M5 10v9m5-9v9m4-9v9m5-9v9M2 21h20'
};
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[n]+'" '+(n==='play'?'fill="currentColor"':'')+'/></svg>';
for(const el of all('[data-ico]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.ico));
const canvas=$('view'),scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.24,4900);
let data,renderer,sky,sun,hemi,fade,tagOn=true,mode='fly',tour=false,selected=-1,t=0,route,routeLength;
const start={x:110,z:16,y:115,yaw:-.317,pitch:-.319};
const p={...start};
let walkFov=67;
let keys=new Set(),stick=[0,0],lift=0,drag=null,touchDist=0,pinch=new Map(),counter=0,modal=null,unmap=null,active=true,need=true;
let lastMap=0,lastInput=0,taglist=[],cacheShadow=[1e4,1e4,0],shadowCasts=true;
const cast=new T.Raycaster(),clock=new T.Clock();
const minDist=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],m=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1),0,1);return hypot(x-a[0]-m*u,z-a[1]-m*v)};
const inside=(x,z,r)=>{let f=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[j],[u,v]=r[i];if(b>z!==v>z&&x<(u-a)*(z-b)/(v-b)+a)f=!f}return f};
const hill=(x,z)=>{const u=(x+925)/210,v=(z+194)/234,s=Math.max(0,1-u*u-v*v);return s*s*(82+6*cos(x*.042)*sin(z*.03)+7*sin(x*.028+z*.019))};
function height(x,z){
  for(const [l,r,back,front,h,run] of data.stairs){
    if(x>l&&x<r&&z>=back&&z<=front)return h*Math.min(1,(front-z)/run);
  }
  // Use ramps on the three secondary entrances in addition to the front flight.
  if(Math.abs(x)<14.3&&z<-473&&z>-476) return clamp((z+476)*1.08/2.7,0,1.08);
  if(Math.abs(x)>75&&Math.abs(x)<77.56&&Math.abs(z+433)<9.4) return clamp((77.56-Math.abs(x))*.486,0,1.26);
  return hill(x,z)
}
const trunkMap=new Map();
function trunkKey(x,z){return Math.floor(x/9)*8192+Math.floor(z/9)}
function blocked(x,z){
  const k=trunkKey(x,z);for(let b of trunkMap.get(k)||[]){if((b[1]-x)**2+(b[3]-z)**2<(.28+b[4]*.24)**2)return true}
  if(Math.abs(x)>15.27&&Math.abs(x)<33.01&&z<-395&&z>-401)return true;
  if(x<-1800||x>1175||z<-975||z>310)return true;
  for(let b of data.blocks){
    if(x<b.l||x>b.r||z<b.t||z>b.b)continue;
    if(inside(x,z,b.p)&&!b.holes.some(h=>inside(x,z,h)))return true;
    if(b.p.some((a,i)=>minDist(x,z,a,b.p[(i+1)%b.p.length])<.46))return true;
  }
  for(let b of data.waters){
    if(x<b.l||x>b.r||z<b.t||z>b.b)continue;
    if(b.id===1465498701&&Math.abs(x)<6.15)continue;
    if(inside(x,z,b.p)&&!b.holes.some(h=>inside(x,z,h)))return true;
  }
  return false;
}
function safe(x,z){
 x=clamp(x,-1780,1160);z=clamp(z,-962,300);
 if(!blocked(x,z))return [x,z];
 for(let r=1;r<160;r+=1.65)for(let i=0;i<32;i++){const a=PI*i/16,X=x+sin(a)*r,Z=z+cos(a)*r;if(!blocked(X,Z))return [X,Z]}
 return [0,33];
}
function msg(html,ms=4600){$('tip').innerHTML=html;$('tip').classList.remove('idle');clearTimeout(fade);fade=setTimeout(()=>$('tip').classList.add('idle'),ms)}
function hint(){msg(mode==='fly'?'拖动转向 <span>·</span> WASD 移动 <span>·</span> 滚轮拉近 <span>·</span> Q / E 升降':'WASD 行走 <span>·</span> 拖动转向 <span>·</span> 滚轮看细节 <span>·</span> F 鸟瞰',6000)}
function updateUI(){
 $('fly').setAttribute('aria-pressed',mode==='fly');$('walk').setAttribute('aria-pressed',mode==='walk');
 $('lift').classList.toggle('shown',mode==='fly');
 for(let b of all('#dock button'))b.classList.toggle('selected',selected===+b.dataset.idx);
 $('tour').innerHTML=icon(tour?'pause':'play')+(tour?'停止漫游':'自动漫游');
 $('tour').classList.toggle('active',tour);$('tourProgress').style.display=tour?'block':'none';need=true;
}
function stopTour(){if(tour){tour=false;updateUI()}}
function reset(){closeSettings();landing()}
function teleport(x,z,yaw=0,pitch=.045,id=-1){
 walkFov=67;
 stopTour();jump=vy=0;mode='walk';[p.x,p.z]=safe(x,z);p.y=height(p.x,p.z)+1.77;p.yaw=yaw;p.pitch=pitch;selected=id;
 updateUI();lastMap=-1e5;
 if(id>=0)msg('<span>已到达</span>'+data.places[id].name+'　·　WASD 行走，滚轮看细节',3500);
 else hint()
}
function go(i){closeSheet();let q=data.places[i];teleport(q.x,q.z,q.yaw,q.pitch,i)}
function switchMode(m){
 if(mode===m&&!tour)return;
 stopTour();
 if(m==='walk'){
   if(selected===103){landing();return}
   if(hypot(p.x-start.x,p.z-start.z)<.1&&Math.abs(p.y-start.y)<.1){go(0);return}
   teleport(p.x,p.z,p.yaw,.055);return
 }
 if(Math.abs(p.x)<16&&p.z< -303&&p.z> -402){aerial();return} mode='fly';p.y+=68;p.pitch=-.46;selected=-1;updateUI();hint()
}
function toggleTour(){
 if(tour){stopTour();msg('已停止漫游，可以自由移动');return}
 go(0);tour=true;t=0;updateUI();msg('南大门　→　泰山广场　→　J1　→　图书信息中心',5000)
}
function runTour(dt){
 t=Math.min(1,t+dt*10.6/routeLength);
 let q=route.getPointAt(t),look=route.getPointAt(Math.min(1,t+.041));
 p.x=q.x;p.z=q.z;p.y=height(p.x,p.z)+1.79;
 const yaw=t>.979?0:atan2(look.x-q.x,q.z-look.z),dy=yaw-p.yaw;
 p.yaw+=atan2(sin(dy),cos(dy))*Math.min(1,dt*2.9);
 p.pitch=.095+.3*Math.pow(clamp((t-.76)/.24,0,1),1.5)+.03*cos(t*PI*5);
 $('tourProgress').firstChild.style.width=(100*t)+'%';
 let dest=t<.22?0:t<.62?1:t<.87?2:3;
 if(dest!==selected){selected=dest;updateUI()}
 if(t>=1){stopTour();msg('已到达图书信息中心　·　你可以继续自由行走')}
}
function resize(){
 const w=innerWidth,h=innerHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(pixelRatio());renderer.setSize(w,h,false);
 if(modal==='mapModal')unmap=drawMap($('bigmap'),data,p,true);
 lastMap=-1e5;need=true
}
let particles, refreshProbe, probeDirty=true, nextProbe=0, autoTick=0, jump=0,vy=0;
const solar=U.sunDir.value;
const track=location.hash==='#profile'?(window.campusStats={frames:0}):null;
const settings=$('weatherPanel');
const timeString=()=>[Math.floor(env.minutes/60),Math.floor(env.minutes)%60].map(v=>String(v).padStart(2,'0')).join(':');
function pixelRatio(){
 return Math.min([1,1,1.5,2][env.quality],devicePixelRatio*(env.quality===0?.86:env.quality===3?1.32:1),Math.sqrt([1.07,2.31,3.1,5.32][env.quality]*1e6/(innerWidth*innerHeight)))
}
function quality(){
 renderer.setPixelRatio(pixelRatio());
 const dim=Math.min(renderer.capabilities.maxTextureSize,[1024,2048,4096,4096][env.quality]);
 if(dim!==sun.shadow.mapSize.x){
   sun.shadow.mapSize.set(dim,dim);
   if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 }
 if(env.quality===0)U.mirrorOn.value=0;
 cacheShadow=[9000,9000,0];need=true;probeDirty=true;
}
async function setupSky(){
 sky=await skyDome(scene);
 hemi=new T.HemisphereLight();scene.add(hemi);
 sun=new T.DirectionalLight();sun.castShadow=true;
 sun.shadow.normalBias=.046;sun.shadow.bias=-.000081;
 sun.shadow.camera.near=20;sun.shadow.camera.far=1920;scene.add(sun,sun.target);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 particles=precipitation(scene);
 refreshProbe=entranceProbe(scene,renderer,sky,particles);
 quality();lighting()
}
function lighting(){
 setDaylight(scene,sun,hemi);
 particles.visible=env.weather===2||env.weather===4;
 const time=timeString();
 $('light').innerHTML=icon(U.night.value>.4?'moon':'sun')+'<span>'+time+'</span>';
 $('timeRead').textContent=time;$('clock').value=Math.trunc(env.minutes);
 $('cycle').setAttribute('aria-pressed',env.run);
 $('cycle').textContent=env.run?'暂停时间':'自动昼夜';
 for(const b of all('[data-control]'))b.setAttribute('aria-pressed',env[b.dataset.control]===Number(b.dataset.value));
 cacheShadow=[9000,9000,0];need=true;probeDirty=true;
}
function closeSettings(){settings.hidden=true;$('light').setAttribute('aria-expanded','false')}
function toggleSettings(){
 if(!settings.hidden){closeSettings();canvas.focus({preventScroll:true});return}
 document.body.classList.remove('hideHUD');
 if(modal)closeSheet();
 settings.hidden=false;$('light').setAttribute('aria-expanded','true');
}
function bindSettings(){
 $('light').onclick=toggleSettings;$('done').onclick=closeSettings;
 $('cycle').onclick=()=>{env.run=!env.run;lighting()};
 $('clock').oninput=e=>{env.run=false;env.minutes=+e.target.value;lighting()};
 for(const el of all('[data-control]'))el.onclick=()=>{
   const key=el.dataset.control;
   env[key]=Number(el.dataset.value);
   if(key==='minutes')env.run=false;
   if(key==='quality')quality();
   lighting()
 };
 $('resetEnv').onclick=()=>{Object.assign(env,{season:0,weather:0,minutes:555,run:false});lighting()};
 $('search').oninput=e=>{
   const term=e.target.value.trim().toLowerCase();
   let found=0;
   all('#places button').forEach((b,i)=>{
    b.hidden=!(data.places[i].name+data.places[i].type+(i===3?'图书馆图书信息中心':'')).toLowerCase().includes(term);
    if(!b.hidden)found++
   });
   $('noResults').hidden=found!==0
 };
 $('search').onkeydown=e=>{if(e.key==='Enter')$('places').querySelector('button:not([hidden])')?.click()};
 document.addEventListener('pointerdown',e=>{if(!settings.contains(e.target)&&!$('light').contains(e.target))closeSettings()});
}
function aerial(){
 stopTour();mode='fly';selected=103;
 Object.assign(p,{x:102,z:-268,y:70,yaw:-.557,pitch:-.223});
 updateUI();lastMap=-1e6;hint();
}
function balcony(){
 teleport(0,-370,0,.27);walkFov=56;selected=101;updateUI();
 msg('南入口　·　按 W 上台阶，滚轮放大门头',3200);
}
function threshold(){
 teleport(-2.45,-387,.167,.52);walkFov=73;selected=102;updateUI();
 msg('门廊　·　拖动查看材质与门窗',2700);
}
function landing(){
 go(3);p.z=-324;p.pitch=.344;walkFov=58;
 msg('<span>图书信息中心</span>　WASD 移动 · F 航拍 · T 光影',3800);
}
function campus(){
 stopTour();mode='fly';selected=104;
 Object.assign(p,{x:110,z:16,y:115,yaw:-.317,pitch:-.319});updateUI();hint()
}
function sim(dt,now){
 if(env.run){
   autoTick+=dt;
   if(autoTick>=.158){env.minutes=(env.minutes+autoTick*6)%1440;autoTick=0;lighting()}
 }
 if(particles.visible||((Math.abs(p.x+240)<134&&Math.abs(p.z+708)<99||Math.abs(p.x-548)<138&&Math.abs(p.z+456)<114||Math.abs(p.z+230)<30)&&mode==='walk')){U.uTime.value+=dt;need=true}
 else if(need||tour)U.uTime.value+=dt;
 if(mode==='walk'&&!tour&& (vy||jump)){
    vy-=9.81*dt;jump=Math.max(0,jump+vy*dt);if(jump===0)vy=0;
    p.y=height(p.x,p.z)+1.77+jump;need=true
 }else if(mode!=='walk'||tour){vy=jump=0}
 if(probeDirty&&env.quality>0&&now>nextProbe&&Math.abs(p.x)<165&&p.z>-405&&p.z<-222)need=true;
}
function drawScene(now){
 updateShadow();
 if(probeDirty&&env.quality>0&&now>nextProbe&&Math.abs(p.x)<165&&p.z>-405&&p.z<-222){
    refreshProbe();probeDirty=false;nextProbe=now+550;
 }
 compose(scene,env.quality>=2);
 if(track){track.size=[canvas.width,canvas.height];track.frames++;track.position=[p.x,p.y,p.z];track.mode=mode;track.quality=env.quality;track.time=env.minutes;track.jump=jump}
}

function updateShadow(){
 let radius=mode==='walk'?105:selected===103?186:p.y<65?215:p.y<205?415:p.y<385?672:1010;
 const fwd=mode==='fly'?Math.min(radius*.75,Math.max(0,p.y/Math.max(.32,-Math.tan(p.pitch)))):58;
 const x=p.x+sin(p.yaw)*fwd,z=p.z-cos(p.yaw)*fwd;
 const [X,Z,R]=cacheShadow;
 if(hypot(x-X,z-Z)<radius*.26&&R===radius)return;
 const c=sun.shadow.camera;
 c.left=c.bottom=-radius;c.top=c.right=radius;c.updateProjectionMatrix();
 sun.target.position.set(x,0,z);sun.position.copy(sun.target.position).addScaledVector(solar,930);
 cacheShadow=[x,z,radius];renderer.shadowMap.needsUpdate=true
}
async function inflate(base){
 const str=atob(base),bytes=new Uint8Array(str.length);
 for(let i=0;i<str.length;i++)bytes[i]=str.charCodeAt(i);
 const s=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return await new Response(s).arrayBuffer()
}
function setupScene(gltf){
 makeGroundShade(data);lampField(data);fixtureGlows(data,scene);let prototypes=new Map(),mats=new Map(),objs=[];
 gltf.scene.traverse(o=>{if(o.isMesh)objs.push(o)});
 for(let o of objs){
   let original=o.material,k=original.uuid;
   if(!mats.has(k)){
     let map=original.map;
     if(map)map.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());
     let mat=finishMaterial(original,map,o);
     mats.set(k,mat)
   }
   o.material=mats.get(k);
   if(o.userData.proto){prototypes.set(o.userData.proto,o);o.removeFromParent();continue}
   const kind=o.userData.kind||'';
   o.castShadow=!/^地形|^园林|^道路|^周边/.test(kind);o.receiveShadow=true;
   if(o.userData.tex?.startsWith('标识_')){o.material.emissive.setRGB(.032,.023,.014)}
 }
 scene.add(gltf.scene);
 let by=new Map(),m=new T.Object3D();
 for(let r of data.instances){
   let g=r[0]+'_'+Math.floor(r[1]/415)+'_'+Math.floor(r[3]/385);
   if(!by.has(g))by.set(g,[]);by.get(g).push(r)
 }
 for(let rows of by.values()){
   let src=prototypes.get(rows[0][0]),imesh=new T.InstancedMesh(src.geometry,src.material,rows.length);
   rows.forEach(([,x,y,z,s,a,sy],i)=>{m.position.set(x,y,z);m.rotation.y=a;m.scale.set(s,sy,s);m.updateMatrix();imesh.setMatrixAt(i,m.matrix)});
   imesh.castShadow=true;imesh.receiveShadow=true;imesh.computeBoundingSphere();scene.add(imesh);
 }
}


const shortcuts=[
 [3,'楼前','book',landing],[101,'台阶','square',balcony],[102,'门廊','gate',threshold],
 [103,'航拍','fly',aerial],[104,'全校','campus',campus]
];
function setupPlaces(){
 shortcuts.forEach(([i,n,ic,act],idx)=>{
  const b=document.createElement('button');b.innerHTML=icon(ic)+n;b.dataset.idx=i;b.title=n+' · '+(idx+1);b.onclick=()=>{closeSettings();act()};$('dock').append(b)
 });
 data.places.forEach((q,i)=>{
   const b=document.createElement('button');b.textContent=q.name;b.onclick=()=>go(i);$('places').append(b)
 });
 for(let [id,x,y,z,ic] of [[3,0,70,-433,'book'],[2,-80,24,-298,'campus'],[1,0,14,-103,'square'],[0,0,15,0,'gate'],[4,-241,6,-716,'lake'],[5,556,10,-458,'lake'],[6,259,8,-658,'sport'],[12,-617,8,-409,'sport'],[7,-379,27,-589,'campus'],[8,0,16,-608,'campus'],[18,-140,52,-52,'campus']]){
  const el=document.createElement('div');el.className='tag';
  const b=document.createElement('button');b.innerHTML=icon(ic)+data.places[id].name;b.onclick=()=>go(id);
  el.append(b,document.createElement('i'));$('tags').append(el);taglist.push({id,el,pos:new T.Vector3(x,y,z)})
 }
}
const v0=new T.Vector3(),libraryBox=new T.Box3(new T.Vector3(-33,0,-468),new T.Vector3(33,70,-400));
function refreshTags(){
 const occupied=[];let count=0;
 for(let {id,el,pos} of taglist){
  let dist=pos.distanceTo(camera.position),visible=tagOn&&!tour&&(selected!==103||id===3)&&mode==='fly'&&((mode==='fly'&&dist<Math.max(580,p.y*2.65))||(mode==='walk'&&dist<167&&dist>39&&id!==selected));
  if(visible&&id!==3&&p.y<125){
    const d=pos.clone().sub(camera.position),hit=cast.ray.set(camera.position,d.clone().normalize()).intersectBox(libraryBox,v0);if(hit&&hit.distanceTo(camera.position)<d.length()-1)visible=false;
  }
  if(visible){
    v0.copy(pos).project(camera);const x=(v0.x*.5+.5)*innerWidth,y=(.5-v0.y*.5)*innerHeight;
    visible=v0.z<1&&v0.z>0&&x>72&&x<innerWidth-72&&y>146&&y<innerHeight-99&&!(x<245&&y>innerHeight-240)&&!(innerWidth<850&&x<163&&y<220);
    if(visible&&!occupied.some(([X,Y])=>Math.abs(x-X)<148&&Math.abs(y-Y)<69)&&count<(innerWidth<700?2:4)){
      el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';occupied.push([x,y]);count++;
    }else visible=false
  }el.hidden=!visible
 }
}
function clearInput(){keys.clear();drag=null;pinch.clear();lift=0;stick=[0,0];$('stick').firstChild.style.transform='none'}
function closeSheet(){
 if(modal){$(modal).hidden=true;modal=null;need=true;canvas.focus({preventScroll:true});clearInput()}
}
function showSheet(id){
 closeSettings();if(modal===id){closeSheet();return}
 closeSheet();modal=id;clearInput();$(id).hidden=false;
 if(id==='mapModal'){$('search').value='';$('search').oninput({target:$('search')});unmap=drawMap($('bigmap'),data,p,true)}
 $(id).querySelector('.close').focus({preventScroll:true});
}
function zoom(d){
 stopTour();if(mode!=='fly'){if(camera.aspect<.85&&selected===3){walkFov=camera.fov;selected=-1;updateUI()}walkFov=clamp(walkFov-d*5,24,81);need=true;return}
 selected=-1;updateUI();const speed=clamp(p.y*.16,4,94)*d;
 p.x+=sin(p.yaw)*cos(p.pitch)*speed;p.z-=cos(p.yaw)*cos(p.pitch)*speed;
 p.y=clamp(p.y+sin(p.pitch)*speed,4,980);need=true
}
function bind(){
 $('home').onclick=reset;$('fly').onclick=()=>switchMode('fly');$('walk').onclick=()=>switchMode('walk');
 $('how').onclick=()=>showSheet('help');$('miniWrap').onclick=()=>showSheet('mapModal');
 $('tour').onclick=toggleTour;bindSettings();
 $('toggleTags').onclick=()=>{tagOn=!tagOn;$('toggleTags').classList.toggle('on',tagOn);need=true};
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{msg('可按 F11 切换浏览器全屏')}};
 for(let c of all('.close'))c.onclick=closeSheet;
 for(let el of all('.modal'))el.onclick=e=>{if(e.target===el)closeSheet()};
 $('bigmap').addEventListener('click',e=>{
   if(!unmap)return;
   const [x,z]=unmap(e.clientX,e.clientY);
   const i=data.places.findIndex(q=>Math.abs(q.x-x)<.01&&Math.abs(q.z-z)<.01);
   if(i>=0){go(i);return}
   if(!inside(x,z,data.boundary)){return}
   closeSheet();teleport(x,z,p.yaw,.035)
 });
 window.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.code;
   if(k==='Escape'){closeSettings();closeSheet();stopTour();document.body.classList.remove('hideHUD');return}
   if(e.target.id==='search'||e.target.id==='clock'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(k))return;
   if(!e.repeat&&k==='KeyT'){toggleSettings();return}
   if(modal&&e.target.tagName==='INPUT')return;
   if(!e.repeat&&k==='KeyM'){showSheet('mapModal');return}
   if(!e.repeat&&k==='KeyH'){showSheet('help');return}
   if(modal)return;
   if(k.startsWith('Arrow')||k==='Home')e.preventDefault();
   if(!e.repeat){
     if(k==='Space'&&mode==='walk'&&settings.hidden&&e.target.tagName!=='INPUT'&&!tour&&!jump&&!vy){e.preventDefault();vy=4.1}
     if(k==='KeyF')switchMode(mode==='fly'?'walk':'fly');
     if(k==='KeyL')$('toggleTags').click();
     if(k==='KeyU'){closeSettings();document.body.classList.toggle('hideHUD');lastMap=-1e6;need=true}
     if(k==='Home')reset();
     if(k.startsWith('Digit')&&shortcuts[+k.slice(-1)-1])shortcuts[+k.slice(-1)-1][3]();
   }
   if(/^(Key[WASDQE]|Arrow)/.test(k))stopTour();
   keys.add(k)
 });
 window.addEventListener('keyup',e=>keys.delete(e.code));
 window.addEventListener('blur',clearInput);
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{active=!document.hidden;clock.getDelta();need=true});
 canvas.addEventListener('pointerdown',e=>{
   if(e.button!==0&&e.button!==2)return;
   canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});pinch.set(e.pointerId,[e.clientX,e.clientY]);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};touchDist=0;
 });
 canvas.addEventListener('pointermove',e=>{
   if(!drag||!pinch.has(e.pointerId))return;
   pinch.set(e.pointerId,[e.clientX,e.clientY]);stopTour();
   if(pinch.size===2){
     const [a,b]=[...pinch.values()],v=hypot(a[0]-b[0],a[1]-b[1]);
     if(touchDist)zoom((v-touchDist)/38);touchDist=v;return
   }
   if(e.pointerId!==drag.id)return;
   const speed=(e.pointerType==='touch'?.0045:.0036)*(mode==='walk'?walkFov/67:1);
   p.yaw+=(e.clientX-drag.x)*speed;p.pitch=clamp(p.pitch-(e.clientY-drag.y)*speed,-1.48,1.36);
   drag.x=e.clientX;drag.y=e.clientY;need=true
 });
 function up(e){pinch.delete(e.pointerId);if(!pinch.size||drag?.id===e.pointerId)drag=null}
 for(let k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,up);
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(-clamp(e.deltaY*.009,-1.45,1.45))},{passive:false});
 canvas.addEventListener('dblclick',e=>{
   cast.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
   const r=cast.ray;if(r.direction.y>=-.015)return;
   let t=-p.y/r.direction.y,x=p.x+t*r.direction.x,z=p.z+t*r.direction.z;
   if(inside(x,z,data.boundary)||Math.abs(x)<50&&z<45&&z>-30)teleport(x,z,p.yaw,.045)
 });
 const joy=$('stick');
 function jmove(e){const b=joy.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,m=Math.max(34,hypot(x,y));stick=[x/m,-y/m];joy.firstChild.style.transform='translate('+stick[0]*30+'px,'+(-stick[1]*30)+'px)'}
 joy.onpointerdown=e=>{stopTour();joy.setPointerCapture(e.pointerId);jmove(e)};
 joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))jmove(e)};
 joy.onlostpointercapture=()=>{stick=[0,0];joy.firstChild.style.transform='none'};
 all('#lift button').forEach((b,i)=>{b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);lift=i?-1:1};b.onlostpointercapture=()=>lift=0});
}
function advance(dt){
 const key=k=>Number(keys.has(k)),shift=keys.has('ShiftLeft')||keys.has('ShiftRight');
 let f=key('KeyW')-key('KeyS')+stick[1],r=key('KeyD')-key('KeyA')+stick[0],turn=key('ArrowRight')-key('ArrowLeft'),look=key('ArrowUp')-key('ArrowDown'),u=key('KeyE')-key('KeyQ')+lift;
 if(!f&&!r&&!turn&&!look&&!u)return;
 if((f||r||u)&&selected>=100){selected=-1;updateUI()}
 need=true;p.yaw+=turn*dt*1.65;p.pitch=clamp(p.pitch+look*dt*1.24,-1.48,1.36);
 let speed=mode==='fly'?clamp(p.y*.58+21,25,215)*(shift?2.2:1):shift?9.8:3.8;
 const step=dt*speed/Math.max(1,hypot(f,r)),dx=(sin(p.yaw)*f+cos(p.yaw)*r)*step,dz=(-cos(p.yaw)*f+sin(p.yaw)*r)*step;
 if(mode==='fly'){p.x+=dx;p.z+=dz;p.y=clamp(p.y+u*step*.88,4,980)}
 else{
   const count=Math.max(1,Math.ceil(hypot(dx,dz)/.35));
   for(let i=0;i<count;i++){
     if(!blocked(p.x+dx/count,p.z))p.x+=dx/count;
     if(!blocked(p.x,p.z+dz/count))p.z+=dz/count;
   }
   p.y=height(p.x,p.z)+1.77;
   if(selected>=100||selected!==-1&&hypot(data.places[selected].x-p.x,data.places[selected].z-p.z)>41){selected=-1;updateUI()}
 }
}
function flyFloor(x,z){
 const ax=Math.abs(x),az=Math.abs(z+433);
 if(ax<35.5&&az<38)return 73.4;
 if(ax<78&&az<41)return 21.7;
 return hill(x,z)+3.7;
}
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.09,clock.getDelta());
 if(!active||modal)return;
 if(tour){runTour(dt);need=true}else advance(dt);
 sim(dt,now);
 if(!need){if(now-lastMap>110&&lastMap>0&&lastMap<lastInput){drawMap($('mini'),data,p,false);lastMap=now}return}need=false;lastInput=now;
 if(mode==='fly'){p.x=clamp(p.x,-1810,1190);p.z=clamp(p.z,-995,370);p.y=Math.max(flyFloor(p.x,p.z),p.y)}
 camera.fov=mode==='walk'?Math.max(walkFov,selected===3&&camera.aspect<.85&&walkFov>=58?78:0):innerWidth/innerHeight<1?67:48;camera.near=mode==='fly'?Math.max(.3,p.y*.012):.12;camera.updateProjectionMatrix();
 camera.position.set(p.x,p.y,p.z);camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');camera.updateMatrixWorld();sky.position.copy(camera.position);
 drawScene(now);refreshTags();
 if(now-lastMap>67||!lastMap){drawMap($('mini'),data,p,false);lastMap=now}
}
async function startScene(){
 const [buffer,raw]=await Promise.all([inflate(window.__campus),inflate(window.__mapdata)]);window.__campus=null;window.__mapdata=null;
 data=JSON.parse(new TextDecoder().decode(raw));
 for(const row of data.instances){if(!row[0].startsWith('proto_tree'))continue;const k=trunkKey(row[1],row[3]);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const m=k+i*8192+j;if(!trunkMap.has(m))trunkMap.set(m,[]);trunkMap.get(m).push(row)}}
 for(let b of [...data.blocks,...data.waters]){
   const x=b.p.map(q=>q[0]),z=b.p.map(q=>q[1]);b.l=Math.min(...x)-1;b.r=Math.max(...x)+1;b.t=Math.min(...z)-1;b.b=Math.max(...z)+1
 }
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',logarithmicDepthBuffer:true});
 renderer.setPixelRatio(pixelRatio());renderer.setSize(innerWidth,innerHeight,false);
 compose=contactPass(renderer,camera);
 const [,gltf]=await Promise.all([setupSky(),new GLTFLoader().parseAsync(buffer,'')]);setupScene(gltf);
 route=new T.CatmullRomCurve3(data.route.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
 routeLength=route.getLength();
 setupPlaces();bind();resize();landing();
 document.body.dataset.ready='yes';
 frame(performance.now());$('loading').style.opacity=0;$('loading').style.pointerEvents='none';setTimeout(()=>$('loading').hidden=true,600);
}
startScene().catch(e=>{
 console.error(e);$('loading').querySelector('.track').hidden=true;$('loading').querySelector('p').textContent='校园模型暂时无法显示';$('userError').hidden=false;
 $('userError').textContent='请使用新版 Chrome 或 Edge 打开，并确认浏览器已启用硬件加速。\n'+e.message
});
