import {landingFor} from './hall-section.js';
import {grade as hill,levelAt} from './terrain.js';
import {inside,createCollision} from './collision.js';
import {airspace,views,overview} from './airspace.js';
import {planner} from './route.js';
import {walkCurve,excursions} from './excursions.js';
import * as T from 'three';
import {contactPass} from './contact.js';
import {buildHallScene} from './hall-render.js';
import {walkHall} from './hall-walk.js';
import {pathfinder} from './hall-path.js';
import {hallInterface} from './hall-ui.js';
let compose;
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {storeWalk} from './market-doors.js';
import {bayWalk} from './market-bays.js';
import {inMarket,upperWalk} from './market-plan.js';
import {drawMap} from './map.js';
import {showEvidence} from './evidence-panel.js';
import {makeGroundShade,finishMaterial} from './render.js';
import {env,U,precipitation,skyDome,setDaylight} from './atmosphere.js';
import {facadeProbe,lakeProbe,entranceProbe,lampField,fixtureGlows} from './reflect.js';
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
const canvas=$('view'),scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.24,9650);
let data,renderer,sky,sun,hemi,fade,tagOn=true,mode='fly',tour=false,selected=-1,t=0,route,routeLength;
const start=views[1];
const p={...start};
let walkFov=67,knownDoors=[],bayViews=[],doorViews=bayViews,activeShop=-1;
let keys=new Set(),stick=[0,0],lift=0,drag=null,touchDist=0,pinch=new Map(),counter=0,modal=null,unmap=null,active=true,need=true;
let lastMap=0,lastInput=0,taglist=[],cacheShadow=[1e4,1e4,0],shadowCasts=true;
const cast=new T.Raycaster(),clock=new T.Clock();
import {hallActions} from './hall-actions.js';
let indoors=null,library,interior,guide,navigatorIn,actions;
const topDeck=(x,z)=>upperWalk(x,z,p.y-jump);
const height=(x,z)=>indoors?indoors.y:levelAt(data,x,z,topDeck(x,z));
function hallCamera(id){
 const anchor=typeof id==='object'?id:library.plan.spots.find(v=>v.id===id);if(!anchor)return false;
 // Use the same visitor and camera position for door animation, mirrors,
 // level visibility and detailed stills. Keep ordinary tour stops intact.
 const q=compareWalls?detailFor(anchor.id)||anchor:anchor;
 const next=library.spotAt(q);if(!next)return false;
 actions.cancel();
 closeSheet();closeSettings();stopTour();clearInput();
 indoors=next;mode='walk';selected=-1;flightIndex=-1;walkFov=q.fov;
 if(matchLibrary)indoorPlate=compareWalls?detailFrame(q.id,library.plan.levels):studyFrame?studyViews[q.id]||null:q.plate?{...q.plate,id:q.id}:null;
 walkingEase=jump=vy=overviewLens=airLens=0;
 Object.assign(p,{x:q.x,y:next.y+1.77,z:q.z-433,yaw:q.yaw,pitch:q.pitch});
 updateUI();lastMap=-1e5;need=true;
 msg('<span>'+q.f+'F</span>'+q.name+'　·　'+(q.note||'WASD 行走　·　M 馆内导览'),3350);return true
}
function indoorTravel(q){
 if(!indoors)return;
 actions.cancel(true);
 closeSheet();closeSettings();stopTour();clearInput();
 if(indoors.ramp&&Math.abs(indoors.y-library.plan.levels[indoors.f])>.09){
   msg('先走到楼梯尽头的平台，再选择步行路线。');return
 }
 const trip=navigatorIn.connect({x:p.x,z:p.z+433,f:indoors.f},q);
 if(!trip){msg('当前位置靠近门槛或障碍物，请移到通道中间再试。');return}
 if(trip.length<.14){hallCamera(q);return}
 route=trip;routeLength=trip.length;
 currentTrip={indoor:true,name:'步行至 '+q.f+'F · '+q.name,target:q,speed:2.87};
 t=0;tour=true;selected=-1;walkFov=72;walkingEase=0;
 updateUI();msg(q.name+'　·　约 '+Math.round(routeLength)+' 米　·　移动即可停止',3400)
}
function guidedStep(dt){
 const target=currentTrip.target,speed=currentTrip.speed*Number($('pace').value);
 let left=routeLength*(1-t);
 const slowed=indoors.ramp?.startsWith('atrium')||indoors.ramp==='west';
 t=Math.min(1,t+dt*speed*(slowed?.72:1)*clamp(Math.sqrt(left/1.9),.237,1)/routeLength);
 const d=t*routeLength,q=route.at(d),look=route.at(d+1.87);
 const old=indoors.f;indoors=q.state;
 p.x=q.x;p.z=q.z-433;p.y=q.y+1.77;
 const aim=atan2(look.x-q.x,q.z-look.z);
 const k=clamp(1-(routeLength-d)/2.25,0,1);
 const yaw=aim+k*atan2(sin(target.yaw-aim),cos(target.yaw-aim));
 const pitch=lerp(atan2(look.y-q.y,1.87)*.6-.052,target.pitch,k);
 p.yaw+=atan2(sin(yaw-p.yaw),cos(yaw-p.yaw))*(1-Math.exp(-dt*5.97));
 p.pitch=lerp(p.pitch,pitch,1-Math.exp(-dt*5.44));
 $('tourProgress').firstChild.style.width=(100*t)+'%';
 if(indoors.f!==old)updateUI();
 if(t>=1){hallCamera(target);msg('已到达 '+target.f+'F · '+target.name+'　·　可继续自由行走')}
}
function hallGuide(){
 if(!indoors){hallCamera('main');return}
 if(modal==='hallModal'){closeSheet();return}
 showSheet('hallModal');guide.show(indoors.f)
}
function drawMini(){
 if(indoors)guide.mini();else drawMap($('mini'),data,p,false)
}
function localStatus(){
 if(indoors&&!tour)$('location').textContent=indoors.f+'F · '+(indoors.ramp?.startsWith('atrium')?'中庭悬梯':library.current(indoors.f,p.x,p.z+433));
}
function tryStep(x,z){
 const next=library.move(indoors,x,z+433);
 if(next===null||next===undefined&&blocked(x,z))return;
 const was=indoors;
 indoors=next||null;
 p.x=x;p.z=z;
 if(!!was!==!!indoors){
   selected=-1;walkFov=indoors?72:67;updateUI();
   msg(indoors?'已入馆　·　M 楼层导览　·　F 航拍':'已回到校园　·　M 校园地图',3200);
 }else if(indoors&&was.f!==indoors.f)updateUI();
}
let blocked,safe,test,flight,journeys,currentTrip,flightIndex=-1,walkingEase=0;
function msg(html,ms=4600){$('tip').innerHTML=html;$('tip').classList.remove('idle');clearTimeout(fade);fade=setTimeout(()=>$('tip').classList.add('idle'),ms)}
function hint(){msg(mode==='fly'?'拖动转向 <span>·</span> WASD 移动 <span>·</span> 滚轮拉近 <span>·</span> Q / E 升降':'WASD 行走 <span>·</span> 拖动转向 <span>·</span> 滚轮看细节 <span>·</span> F 鸟瞰',6000)}
function jumpStore(i,list=doorViews){
 const q=list[i];
 if(!q)return;
 closeSettings();closeSheet();
 teleport(q.x,q.z,q.yaw,q.pitch,q.place);
 doorViews=list;walkFov=q.fov;activeShop=i;
 updateUI();
 const title=list===bayViews?q.section+' 第 '+q.slot+' 格':q.group;
 msg('<span>'+title+'</span>'+q.name+(q.note?.tag&&!q.name.includes(q.note.tag)?' · '+q.note.tag:'')+'　·　H 查看实景依据',2600)
}
function nextStore(dir){
 if(!doorViews.length)return;
 if(activeShop>=0)return jumpStore(dir>0?doorViews[activeShop].next:doorViews[activeShop].prev);
 const distance=q=>hypot(q.x-p.x,q.z-p.z);
 jumpStore(doorViews.reduce((best,q,i)=>distance(q)<distance(doorViews[best])?i:best,0))
}
function storeControls(){
 const near=!tour&&!indoors&&mode==='walk'&&inMarket(p.x,p.z)&&doorViews.length>0;
 if(!near)activeShop=-1;
 if(activeShop<0)doorViews=bayViews;
 $('dock').classList.toggle('market',near);
 $('dock').classList.toggle('atShop',activeShop>=0);
 $('placeLabel').textContent='青岛校区';$('placeLabel').title='';
 if(activeShop>=0){
   const audit=doorViews===bayViews,pose=doorViews[activeShop];
   $('placeLabel').textContent=pose.lens?'K'+String(pose.lens).padStart(3,'0'):'S'+String(pose.id+1).padStart(3,'0');
   $('prevStore').textContent=audit?'‹ 前一格':'‹ 上一家';
   $('prevStore').title=audit?'前一格 · [':'上一家 · [';
   $('nextStore').textContent=audit?'后一格 ›':'下一家 ›';
   $('nextStore').title=audit?'后一格 · ]':'下一家 · ]';
   $('shopCount').textContent=(doorViews[activeShop].rank+1)+' / '+doorViews.length;
   $('location').textContent=pose.name;
   $('placeLabel').title=audit?pose.section+' 第 '+pose.slot+' 格':pose.group;
 }
}
function updateUI(){
 document.body.classList.toggle('inside',!!indoors);
 if(guide)guide.status(indoors);
 $('fly').setAttribute('aria-pressed',mode==='fly');$('walk').setAttribute('aria-pressed',mode==='walk');
 $('lift').classList.toggle('shown',mode==='fly');
 $('location').textContent=tour?currentTrip.name:flightIndex>=0?views[flightIndex].name:mode==='fly'?'自由航拍':data.places[selected]?.name||(selected===501||selected===502?'图书信息中心':'自由漫步');
 localStatus();storeControls();
 for(let b of all('#dock [data-idx]'))b.classList.toggle('selected',selected===+b.dataset.idx);
 $('tour').innerHTML=icon(tour?'pause':'play')+(tour?'停止漫游':indoors?'馆内漫游':'自动漫游');
 $('tour').classList.toggle('active',tour);$('tourPick').hidden=tour;$('pace').hidden=!tour;$('tourProgress').style.display=tour?'block':'none';need=true;
}
function stopTour(){if(tour){tour=false;updateUI()}}
function reset(){closeSettings();landing()}
function teleport(x,z,yaw=0,pitch=.045,id=-1){
 actions?.cancel();activeShop=-1;indoors=null;
 walkFov=67;
 overviewLens=airLens=0;stopTour();flightIndex=-1;jump=vy=walkingEase=0;mode='walk';[p.x,p.z]=safe(x,z);p.y=levelAt(data,p.x,p.z)+1.77;p.yaw=yaw;p.pitch=pitch;selected=id;
 updateUI();lastMap=-1e5;
 if(id>=0)msg('<span>已到达</span>'+data.places[id].name+(data.places[id].estimated?'（估位）':'')+'　·　WASD 行走，滚轮看细节',3500);
 else hint()
}
function go(i){closeSheet();let q=data.places[i];teleport(q.x,q.z,q.yaw,q.pitch,i);walkFov=q.fov??67}
function switchMode(m){
 if(mode===m&&!tour)return;
 if(indoors&&m==='fly'){aerial();return}
 stopTour();
 if(m==='walk'){
   if(flightIndex===0){landing();return}
   if(flightIndex>0){go(views[flightIndex].place);return}
   if(hypot(p.x-start.x,p.z-start.z)<.1&&Math.abs(p.y-start.y)<.1){go(0);return}
   teleport(p.x,p.z,p.yaw,.055);return
 }
 if(Math.abs(p.x)<16&&p.z< -303&&p.z> -402){aerial();return} mode='fly';p.y+=68;p.pitch=-.46;selected=-1;updateUI();hint()
}
function startTrip(trip){
 closeSettings();closeSheet();
 const c=walkCurve(trip.line,data,test,trip.id===0),q=c.pose(0);
 teleport(q.x,q.z,q.yaw,q.pitch);
 currentTrip=trip;route=c;routeLength=c.length;t=0;tour=true;
 updateUI();msg(trip.name+'　·　'+Math.round(routeLength)+' 米　·　移动即可停止',4200)
}
function toggleTour(){
 if(tour){stopTour();msg('已停止漫游，可以自由移动');return}
 if(indoors){
   const id=indoors.f===1?'woodstair':indoors.f===2?(p.z+433>12?'atrium':'vessel'):indoors.f===3?'academy':indoors.f<8?'quiet':'atrium';
   indoorTravel(library.plan.spots.find(q=>q.id===id));return
 }
 const nearby=p.z< -979&&p.x<49?29:p.z< -1031&&p.x<98?27:p.x>160&&p.z< -990?28:p.x>148?(p.z< -962?26:25):p.z< -944?21:p.x< -3||p.x<31&&p.z< -913?24:20;
 startTrip(journeys[inMarket(p.x,p.z)?nearby:0])
}
function runTour(dt){
 if(currentTrip.indoor){guidedStep(dt);return}
 const {speed,id,name}=currentTrip;
 const factor=Number($('pace').value);
 const left=routeLength*(1-t);
 t=Math.min(1,t+dt*speed*factor/routeLength*clamp(Math.sqrt(left/3.8),.17,1));
 const q=route.pose(t*routeLength,clamp(speed*1.9,3,11.5));
 let yaw=q.yaw,pitch=q.pitch;
 // On the northbound side look across to the apartment, then swing
 // toward the noodle shops on the way back. Ease in before the last stop.
 if(id===21||id===22){
   const on=(x,w)=>Math.exp(-Math.pow(x/w,2));
   const west=q.z< -961&&q.z> -994&&q.x<88.5&&q.x>85;
   if(west){
     yaw+=-.54*on(q.z+973.9,4.51)+.27*on(q.z+981,3.11)-.453*on(q.z+989.26,3.608);
     pitch+=.121*on(q.z+977,17.5)
   }
   if(id===21&&q.x>94&&q.z<-972){
      yaw-=.571*on(q.z+980,6.5);pitch+=.151*on(q.z+979,7)
   }
   if(id===22&&q.z< -1020&&q.x>=99){
      yaw-=.87*on(q.x-115,7.2)+1.14*on(q.x-128.2,6.4);pitch+=.089*on(q.x-115,8.6)
   }
   if(id===21&&q.x>99){
      yaw-=.741*on(q.x-107,5.2);pitch+=.169*on(q.x-107,5.7)
   }
 }
 if(id>=23&&id<=29){
   // Slow side glances toward the actual elevations; keep the walking
   // centreline independent from the view direction.
   const gaze=(x,z,w)=>Math.exp(-((q.x-x)**2+(q.z-z)**2)/(w*w));
   if(id===23){
     yaw+=.77*gaze(110,-991,6)+.91*gaze(97.6,-991,4.1)-.78*gaze(110,-1018.9,6.3);
     pitch+=.083*gaze(108,-1018,6)
   }else if(id===24){
     yaw-=1.076*gaze(16.7,-911.05,5.68)+.57*gaze(47,-959.59,8.65);
     yaw+=.544*gaze(29,-943.21,6.52)+.66*gaze(75.654,-959.59,6.82)
   }else if(id===25){
     yaw-=.87*gaze(109.15,-958.7,6.3)+.74*gaze(121,-958.7,6.6)+.988*gaze(151,-958,6.57)+.736*gaze(161.65,-956,4.14);
     pitch+=.168*gaze(113,-958.5,13)+.189*gaze(159,-956,11)
   }else if(id===28){
     for(const x of [222,199,178,137,114]){
        yaw-=.927*gaze(x,-991.2,7.7);pitch+=.117*gaze(x,-991.2,9.1)
     }
   }else if(id===29){
     const on=(z,r)=>Math.exp(-(((q.z-z)/r)**2));
     const t0=clamp((q.z+1048.45)/9.75,0,1);
     const aim=.244+t0*2.773-.955*on(-1033.27,4.373)-.916*on(-1014.47,5.421)-.969*on(-1002.842,5.882);
     yaw+=atan2(sin(aim-yaw),cos(aim-yaw))*.946;
     pitch+=.14*on(-1047,6.1)+.15*on(-1015,5.676)+.12*on(-1003,7)
   }else if(id===27){
     yaw-=.862*gaze(89.751,-1026,5.42)+.795*gaze(91.6,-1065,6.882);
     yaw+=.632*gaze(78.6,-1057.26,4.275);
     pitch+=.164*gaze(78.821,-1056,6.129)+.136*gaze(91.667,-1065,7.82)
   }else{
     yaw-=.74*gaze(108,-991,8.34)+.973*gaze(174.84,-957.47,5.616);
     pitch+=.157*gaze(161.71,-977.45,8.61)+.182*gaze(173,-957.4,8.33)
   }
 }
 if(id===0){
   pitch=.081+.301*Math.pow(clamp((t-.76)/.24,0,1),1.5)+.027*cos(t*PI*5);
   const dest=t<.176?0:t<.421?1:t<.642?92:t<.894?2:3;
   if(dest!==selected){selected=dest;updateUI()}
 }else if(id===4||id===5){
   const k=clamp((t-.92)/.08,0,1);
   pitch=lerp(q.pitch,.31,k);yaw=lerp(q.yaw,1.599,k)
 }else if(currentTrip.target){
   const target=currentTrip.target,k=clamp(1-left/(id===21?9.83:id===22?12.83:id>=24?9.52:6.45),0,1);
   pitch=lerp(pitch,target.pitch,k);
   yaw+=k*atan2(sin(target.yaw-yaw),cos(target.yaw-yaw))
 }
 const dy=yaw-p.yaw;
 p.x=q.x;p.z=q.z;
 p.y=lerp(p.y,q.y,1-Math.exp(-dt*19));
 p.yaw+=atan2(sin(dy),cos(dy))*(1-Math.exp(-dt*4.37));
 p.pitch=lerp(p.pitch,pitch,1-Math.exp(-dt*3.17));
 $('tourProgress').firstChild.style.width=(100*t)+'%';
 if(t>=1){
   p.y=q.y;
   if(currentTrip.target){
     p.yaw=currentTrip.target.yaw;p.pitch=currentTrip.target.pitch;selected=currentTrip.dest;
   }
   stopTour();
   if(Number.isInteger(currentTrip.bay)){jumpStore(currentTrip.bay,bayViews);return}
   msg((id===0?'已到达图书信息中心':name+'　·　已走完')+'　·　可以继续自由行走')
 }
}
function resize(){
 const w=innerWidth,h=innerHeight;camera.aspect=w/h;if(flightIndex===1)overviewPose();camera.updateProjectionMatrix();renderer.setPixelRatio(pixelRatio());renderer.setSize(w,h,false);
 if(modal==='mapModal')redraw();
 if(modal==='hallModal')guide.redraw();
 lastMap=-1e5;need=true
}
let particles, refreshWater, refreshStreet, refreshProbe, probeDirty=true, nextProbe=0, autoTick=0, jump=0,vy=0;
const solar=U.sunDir.value;
import {lenses,fitPlate} from './survey-lens.js';
const track=location.hash==='#profile'?(window.campusStats={frames:0}):null;
const proof=track&&location.search==='?reproject';
// Explicit photo checks only. Normal interactive views retain the walking lens.
import {studyViews} from './hall-study-views.js';
import {detailFor,detailFrame} from './hall-details.js';
import {cameras as lakePoses,lakePhotos} from './yan-lens.js';
const matchYan=track&&new URLSearchParams(location.search).has('yanStudy');
const matchLibrary=track&&new URLSearchParams(location.search).has('libraryPlate');
const studyFrame=matchLibrary&&new URLSearchParams(location.search).has('structure');
const compareWalls=matchLibrary&&new URLSearchParams(location.search).has('walls');
let indoorPlate=null;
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
 refreshWater=lakeProbe(scene,renderer,sky,particles,camera,data);
 refreshProbe=entranceProbe(scene,renderer,sky,particles);
 quality();lighting()
}
function lighting(){
 setDaylight(scene,sun,hemi);
 particles.visible=!indoors&&(env.weather===2||env.weather===4);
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
 // The search and map controls live in bindAtlas().
 document.addEventListener('pointerdown',e=>{if(!settings.contains(e.target)&&!$('light').contains(e.target))closeSettings()});
}
// On portrait screens put the long campus axis along the long screen axis.
// Keep that lens while the user starts moving and gradually narrow on descent.
let overviewLens=0,airLens=0;
function overviewPose(){
 const {v,lens}=overview(data,camera.aspect);
 Object.assign(p,v);overviewLens=lens
}
function viewAt(i){
 actions?.cancel();indoors=null;
 stopTour();closeSheet();closeSettings();mode='fly';flightIndex=i;airLens=views[i].fov??0;
 const {x,y,z,yaw,pitch,name}=views[i];Object.assign(p,{x,y,z,yaw,pitch});
 if(i===1)overviewPose();else overviewLens=0;
 selected=i===0?503:i===1?504:-1;
 updateUI();lastMap=-1e6;msg(name+'　·　WASD 移动，Q / E 升降，F 落地',4000)
}
function aerial(){viewAt(0)}
function balcony(){
 teleport(0,-370,0,.27);walkFov=56;selected=501;updateUI();
 msg('南入口　·　按 W 上台阶，滚轮放大门头',3200);
}
function threshold(){
 teleport(-2.45,-387,.167,.52);walkFov=73;selected=502;updateUI();
 msg('门廊　·　拖动查看材质与门窗',2700);
}
function landing(){
 go(3);p.z=-324;p.pitch=.344;walkFov=58;
 msg('<span>图书信息中心</span>　WASD 移动 · F 航拍 · T 光影',3800);
}
function campus(){viewAt(1)}
function sim(dt,now){
 if(env.run){
   autoTick+=dt;
   if(autoTick>=.158){env.minutes=(env.minutes+autoTick*6)%1440;autoTick=0;lighting()}
 }
 if(particles.visible||((Math.abs(p.x+240)<134&&Math.abs(p.z+708)<99||Math.abs(p.x-548)<138&&Math.abs(p.z+456)<114||Math.abs(p.z+230)<30)&&mode==='walk')){U.uTime.value+=dt;need=true}
 else if(need||tour)U.uTime.value+=dt;
 if(mode==='walk'&&!tour&& (vy||jump)){
    vy-=9.81*dt;jump=Math.max(0,jump+vy*dt);if(jump===0)vy=0;
    p.y=height(p.x,p.z)+1.77+jump;walkingEase=0;need=true
 }else if(mode!=='walk'||tour){vy=jump=0}
 if(!indoors&&probeDirty&&env.quality>0&&now>nextProbe&&Math.abs(p.x)<165&&p.z>-405&&p.z<-222)need=true;
}
const faceHands=[];
function drawScene(now){
 for(const h of faceHands){
   const angle=(h.hour?env.minutes/720:env.minutes/60)*PI*2;
   h.obj.quaternion.setFromAxisAngle(h.axis,h.zero-angle);
 }
 if(track)track.facility=actions.info;
 interior.prepare(indoors,p,env.quality,U.daylight.value,actions.ride,actions.desk,actions.lighting);
 particles.visible=!indoors&&(env.weather===2||env.weather===4);
 if(!indoors||sky.visible)updateShadow();
 if(!indoors&&probeDirty&&env.quality>0&&now>nextProbe&&Math.abs(p.x)<165&&p.z>-405&&p.z<-222){
    refreshProbe();probeDirty=false;nextProbe=now+550;
 }
 if(!indoors)refreshWater(now,env.quality,env.minutes+env.weather*2000+env.season*12000);
 if(!indoors)refreshStreet(now,mode==='walk'?env.quality:0,env.minutes+env.weather*2000+env.season*12000);
 compose(scene,env.quality>=2);
 if(track){track.shop=doorViews[activeShop]?.id??-1;track.bay=doorViews===bayViews?activeShop:-1;track.orientation=[p.yaw,p.pitch];track.hall=indoors?{...indoors,room:library.current(indoors.f,p.x,p.z+433)}:null;track.size=[canvas.width,canvas.height];track.frames++;track.position=[p.x,p.y,p.z];track.mode=mode;track.quality=env.quality;track.time=env.minutes;track.jump=jump;track.lake=U.lakeOn.value;track.reflection=U.streetOn.value;track.clockHands=faceHands.length;track.flightIndex=flightIndex;track.destination=selected;track.trip=tour?currentTrip.name:null;track.travel=t;track.clearance=mode==='fly'?p.y-flight.top(p.x,p.z):null}
}

function updateShadow(){
 let radius=mode==='walk'?105:selected===503?186:p.y<65?215:p.y<205?415:p.y<385?672:p.y<970?1010:1830;
 const fwd=mode==='fly'?Math.min(radius*.75,Math.max(0,(p.y-hill(p.x,p.z))/Math.max(.32,-Math.tan(p.pitch)))):58;
 const x=p.x+sin(p.yaw)*fwd,z=p.z-cos(p.yaw)*fwd;
 const [X,Z,R]=cacheShadow;
 if(hypot(x-X,z-Z)<radius*.26&&R===radius)return;
 const c=sun.shadow.camera;
 const reach=Math.max(930,radius*1.16);c.far=reach*2.15;
 c.left=c.bottom=-radius;c.top=c.right=radius;c.updateProjectionMatrix();
 sun.target.position.set(x,hill(x,z),z);sun.position.copy(sun.target.position).addScaledVector(solar,reach);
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
   if(/^proto_(flower|lily|carpet)/.test(o.userData.proto))k+=o.userData.proto;
   if(/^proto_tree(Bloom|Ginkgo)/.test(o.userData.proto))k+=o.userData.proto.startsWith('proto_treeBloom')?'bloom':'ginkgo';
   if(!mats.has(k)){
     let map=original.map;
     if(map)map.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());
     let mat=finishMaterial(original,map,o);
     mats.set(k,mat)
   }
   o.material=mats.get(k);
   if(o.userData.proto){prototypes.set(o.userData.proto,o);o.removeFromParent();continue}
   const kind=o.userData.kind||'';
   const a=kind.match(/^太和钟楼／([时分])针([0-3])$/);
   if(a&&data.clock){
     const q=data.clock,r=q.angle+Number(a[2])*PI/2,hour=a[1]==='时';
     const pivot=new T.Vector3(q.x,q.y,q.z);
     o.geometry.translate(-pivot.x,-pivot.y,-pivot.z);o.position.copy(pivot);
     faceHands.push({obj:o,axis:new T.Vector3(sin(r),0,cos(r)),zero:hour?-.93:.977,hour});
   }
   o.castShadow=!/^地形|^园林|^道路|^周边/.test(kind);o.receiveShadow=true;
   if(o.userData.tex?.startsWith('标识_')){o.material.emissive.setRGB(.032,.023,.014)}
 }
 scene.add(gltf.scene);
 refreshStreet=facadeProbe(scene,renderer,sky,particles,camera,objs);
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
 [3,'楼前','book',landing],[501,'台阶','square',balcony],[502,'门廊','gate',threshold],
 [503,'航拍','fly',aerial],[504,'全校','campus',campus],[505,'入馆','book',hallGuide]
];
let atlas='places',filter='',mapView={zoom:1},directions=false,planWalk,suppressMapClick=false;
const normalize=s=>s.trim().toLowerCase().replace(/[·\s、号楼\-_]/g,'');
const region={
 '小吃街':'小吃街', '地标':'广场 图书馆 校门', '教学':'教学 科研', '生活':'生活 服务', '园林':'园林 山景 湖畔', '文体':'运动 文体 文化', '道路':'街景'
};
function redraw(){
 if(modal!=='mapModal')return;
 unmap=drawMap($('bigmap'),data,p,true,mapView)
}
function pageText(){
 $('directions').setAttribute('aria-pressed',directions);
 $('directions').hidden=!['places','numbers'].includes(atlas);
 $('atlasGuide').textContent=directions?'点选目的地，沿模型内的道路自动行走。':'点选地点，拖动或缩放地图查看细节。';
 $('disclaimer').textContent=directions?'从当前落地点出发。路线仅适用于三维场景。':({
  places:'点选后直接抵达。按 F 切换航拍。',numbers:'“估位”代表楼号与位置的对应关系有待核实。',flights:'按 F 可落到这个区域的地面视点。',routes:'选择路线即可出发。途中可以调整速度。'
 })[atlas]
}
function matchMarket(term,active){
 const hits=$('marketHits');
 hits.hidden=true;
 if(!active)return 0;
 const code=term.match(/^([sk])0*(\d{1,3})$/);
 const found=all('#marketResults button').filter(b=>{
   const q=bayViews[+b.dataset.bay];
   const keep=code?q.code===code[1].toUpperCase()+code[2].padStart(3,'0'):b.dataset.query.includes(term);
   b.hidden=!keep;
   if(keep)mapView.ids.add(q.place);
   return keep
 });
 if(!found.length)return 0;
 hits.hidden=false;
 $('marketCount').textContent='北门沿街 · '+found.length+' 个位置　按 H 查看依据';
 return found.length
}
function runFilter(){
 const raw=normalize($('search').value),term=raw.replace(/^g([abc]\d+)$/,'$1');
 const nums=atlas==='numbers',first=atlas==='places',walking=first||nums;
 let visible=0;
 mapView.ids=new Set();mapView.path=null;mapView.choice=-1;
 all('#places button').forEach((b,i)=>{
   const place=data.places[i],n=normalize(place.name),s=normalize(place.name+' '+place.type+' '+(place.alias||''));
   const code=n.match(/^g?([abcjs]\d+)/)?.[1];
   let hit=term&&/^[abcjs]\d+$/.test(term)?code===term||new RegExp('^g?'+term+'(?![0-9])').test(normalize(place.alias||'')):s.includes(term);
   const type=nums?place.type==='楼号'||[59,60].includes(i):place.type!=='楼号';
   const category=!filter|| (nums?code?.[0]===filter.toLowerCase():(region[filter]||filter).split(' ').includes(place.type));
   const show=!!(walking&&hit&&(term?!nums||type:type&&category));
   b.hidden=!show;
   if(show){visible++;mapView.ids.add(i)}
 });
 for(const id of ['flights','routes']){
    $(id).hidden=atlas!==id;
    if(atlas===id){
       all('#'+id+' button').forEach((b,i)=>{
         b.hidden=!normalize(b.textContent).includes(term);
         if(!b.hidden){visible++;mapView.ids.add(id==='flights'?views[i].place:journeys[i].dest)}
       })
    }
 }
 visible+=matchMarket(term,first&&!!(term||filter==='小吃街'));
 $('places').hidden=!walking;
 $('noResults').hidden=visible!==0;
 $('indexScroll').scrollTop=0;
 const streetOnly=first&&mapView.ids.size>0&&[...mapView.ids].every(i=>data.places[i].type==='小吃街');
 if(streetOnly&&!mapView.street){
   mapView={...mapView,street:true,autoStreet:true}
 }else if(!streetOnly&&mapView.street)mapView={...mapView,street:false,autoStreet:false,zoom:1,center:null};
 for(const b of all('#classes button'))b.setAttribute('aria-pressed',b.value===filter);
 redraw()
}
function tab(name){
 atlas=name;filter='';$('search').value='';
 if(!['places','numbers'].includes(name))directions=false;
 for(const b of all('[data-tab]'))b.setAttribute('aria-pressed',b.dataset.tab===name);
 $('classes').replaceChildren();
 let names=name==='places'?['',...Object.keys(region)]:name==='numbers'?['','A','B','C']:[];
 $('classes').hidden=!names.length;
 $('search').placeholder=({places:'搜索地点、楼号、店名或编号',numbers:'输入楼号，如 A13、GC12',flights:'搜索航拍地点',routes:'搜索步行路线'})[name];
 for(let s of names){
   const b=document.createElement('button');b.textContent=s?s+(name==='numbers'?' 区':''):'全部';b.value=s;
   b.onclick=()=>{filter=s;$('search').value='';runFilter()};$('classes').append(b)
 }
 pageText();runFilter()
}
function visit(i){
 const q=data.places[i];
 if(atlas==='flights'){
   const id=views[mapView.choice]?.place===i?mapView.choice:views.findIndex((v,k)=>v.place===i&&!$('flights').children[k].hidden);
   if(id>=0){viewAt(id);return}
 }
 if(atlas==='routes'){
   const trip=journeys[mapView.choice]?.dest===i?journeys[mapView.choice]:journeys.find((v,k)=>v.dest===i&&!$('routes').children[k].hidden);
   if(trip){startTrip(trip);return}
 }
 if(directions)navigate(q.x,q.z,i);else go(i)
}
function navigate(x,z,i=-1,bay=undefined){
 const start=safe(p.x,p.z),target=bayViews[bay]||data.places[i];
 if(hypot(x-start[0],z-start[1])<1.82){
    if(bay!==undefined)jumpStore(bay,bayViews);else if(target)go(i);else{closeSheet();teleport(x,z,p.yaw,.045)}
    return
 }
 $('disclaimer').textContent='正在查找可通行的校园道路…';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(modal!=='mapModal'||!directions)return;
   planWalk??=planner(data,test);
   const line=planWalk(start,[x,z]);
   if(!line){$('disclaimer').textContent='此处暂时没有连通的小路。请改选附近路面，或关闭步行后直接抵达。';return}
   startTrip({name:target?.name||'自选地点',line,speed:3.97,dest:i,id:-1,target,bay})
 }))
}
function bindAtlas(){
 for(const b of all('[data-tab]'))b.onclick=()=>tab(b.dataset.tab);
 $('search').oninput=runFilter;
 $('search').onkeydown=e=>{
   if(e.key!=='Enter'||e.isComposing)return;
   const shop=atlas==='places'&&!$('marketHits').hidden&&normalize($('search').value)&&$('marketResults').querySelector('button:not([hidden])');
   (shop||$(atlas==='numbers'?'places':atlas).querySelector('button:not([hidden])'))?.click()
 };
 for(const q of [...bayViews].sort((a,b)=>a.rank-b.rank)){
   const b=document.createElement('button'),s=document.createElement('small');
   b.dataset.bay=q.bay;b.dataset.code=q.code;
   b.dataset.query=normalize([q.code,q.name,q.section,q.note?.sign,q.note?.tag].join(' '));
   b.textContent=q.name;
   s.textContent=q.code+' · '+q.section+(q.note?.tag&&!q.name.includes(q.note.tag)?' · '+q.note.tag:'');
   b.append(s);b.onclick=()=>directions?navigate(q.x,q.z,q.place,q.bay):jumpStore(q.bay,bayViews);
   $('marketResults').append(b)
 }
 $('directions').onclick=()=>{directions=!directions;pageText()};
 for(const [id,items] of [['flights',views],['routes',journeys]])items.forEach((q,i)=>{
   let b=document.createElement('button');b.textContent=q.name;
   if(q.desc){let desc=document.createElement('small');desc.textContent=q.desc;b.append(desc)}
   b.onclick=()=>id==='flights'?viewAt(i):startTrip(q);
   const focus=()=>{
     if(atlas!==id)return;
     mapView.choice=i;mapView.path=q.line;mapView.ids=new Set([q.place??q.dest]);redraw()
   };
   b.onpointerenter=focus;b.onfocus=focus;$(id).append(b)
 });
 const map=$('bigmap');
 function scale(factor,x=0,y=0){
    let z=mapView.zoom,next=clamp(z*factor,1,12);
    if(next===1){mapView.center=null}
    else{
      const d=(1-z/next)/mapView.k;
      mapView.center=[mapView.center[0]+x*d,mapView.center[1]+y*d]
    }
    mapView.zoom=next;redraw()
 }
 $('mapIn').onclick=()=>scale(1.65);
 $('mapOut').onclick=()=>scale(1/1.65);
 $('mapReset').onclick=()=>scale(.01);
 map.addEventListener('wheel',e=>{
   e.preventDefault();const box=map.getBoundingClientRect();
   scale(Math.exp(clamp(-e.deltaY/482,-.49,.49)),e.clientX-box.left-box.width*.5,e.clientY-box.top-box.height*.5)
 },{passive:false});
 let dragging;
 map.onpointerdown=e=>{
    suppressMapClick=false;
    map.setPointerCapture(e.pointerId);
    dragging=[e.clientX,e.clientY,...mapView.center]
 };
 map.onpointermove=e=>{
    if(!dragging||!map.hasPointerCapture(e.pointerId))return;
    const [u,v,x,z]=dragging,a=e.clientX-u,b=e.clientY-v;
    if(hypot(a,b)>4)suppressMapClick=true;
    if(!suppressMapClick||mapView.zoom<=1)return;
    mapView.center=[clamp(x-a/mapView.k,-1910,1300),clamp(z-b/mapView.k,-1170,545)];redraw()
 };
 map.onlostpointercapture=()=>{dragging=null}
}
function setupPlaces(){
 shortcuts.forEach(([i,n,ic,act],idx)=>{
  const b=document.createElement('button');b.innerHTML=icon(ic)+n;b.dataset.idx=i;b.title=n+' · '+(idx+1);b.onclick=()=>{closeSettings();act()};$('dock').append(b)
 });
 data.places.forEach((q,i)=>{
   const b=document.createElement('button');b.textContent=q.name;
   if(q.estimated){let n=document.createElement('em');n.textContent='估位';b.append(n)}
   b.onclick=()=>visit(i);$('places').append(b)
 });
 for(let [id,x,y,z,ic] of [[3,0,70,-433,'book'],[2,-80,24,-298,'campus'],[1,0,14,-103,'square'],[0,0,15,0,'gate'],[4,-241,6,-716,'lake'],[5,556,10,-458,'lake'],[6,259,8,-658,'sport'],[12,-617,8,-409,'sport'],[7,-379,27,-589,'campus'],[8,0,16,-608,'campus'],[18,-140,52,-52,'campus'],[17,-850,12,-180,'pin'],[15,-1534,97,-382,'campus'],[16,871,53,-332,'campus'],[21,1042,64,-546,'campus'],[60,720,42,-579,'home'],[20,1097,11,-447,'gate'],[14,0,9,-902,'gate'],[192,90.02,7.6,-956.1,'pin'],[9,-333,25,-264,'campus'],[33,406,26,-319,'campus'],[24,0,22,-728,'campus'],[57,-955,34,22,'home'],[13,614,9,-256,'sport'],[55,-1715,12,-210,'gate'],[11,508,24,-591,'home'],[10,-448,22,-605,'home']]){
  const el=document.createElement('div');el.className='tag';
  const b=document.createElement('button');b.innerHTML=icon(ic)+data.places[id].name;b.onclick=()=>go(id);
  el.append(b,document.createElement('i'));$('tags').append(el);taglist.push({id,el,pos:new T.Vector3(x,Math.max(hill(x,z)+y,flight.top(x,z)+1.45),z)})
 }
}
const v0=new T.Vector3();
function refreshTags(){
 const occupied=[];let count=0;
 for(let {id,el,pos} of taglist){
  let dist=pos.distanceTo(camera.position),visible=tagOn&&!tour&&(selected!==503||id===3)&&mode==='fly'&&((mode==='fly'&&dist<Math.max(580,p.y*2.65))||(mode==='walk'&&dist<167&&dist>39&&id!==selected));
  if(visible&&p.y<240){
    if(!flight.visible(p,pos))visible=false;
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
 if(id==='mapModal'){mapView={zoom:1};directions=false;tab('places');if(inMarket(p.x,p.z)){filter='小吃街';runFilter()}$('atlas').scrollTop=0}
 if(id==='help')showEvidence(data,p,selected,flightIndex,mode,indoors?.f,library?.plan?.spots,doorViews[activeShop]);
 $(id).querySelector('.close').focus({preventScroll:true});
}
function zoom(d){
 stopTour();if(mode!=='fly'){if(camera.aspect<.85&&selected===3){walkFov=camera.fov;selected=-1;updateUI()}walkFov=clamp(walkFov-d*5,24,indoors?112:81);need=true;return}
 selected=-1;flightIndex=-1;updateUI();const speed=clamp(p.y*.16,4,94)*d;
 flight.move(p,sin(p.yaw)*cos(p.pitch)*speed,sin(p.pitch)*speed,-cos(p.yaw)*cos(p.pitch)*speed);
 need=true
}
function bind(){
 $('openStore').onclick=()=>nextStore(1);
 $('prevStore').onclick=()=>nextStore(-1);
 $('nextStore').onclick=()=>nextStore(1);
 $('leaveStore').onclick=()=>{activeShop=-1;walkFov=67;updateUI();hint()};
 $('home').onclick=reset;$('fly').onclick=()=>switchMode('fly');$('walk').onclick=()=>switchMode('walk');
 $('how').onclick=()=>showSheet('help');$('miniWrap').onclick=()=>indoors?hallGuide():showSheet('mapModal');
 $('tour').onclick=toggleTour;$('tourPick').onclick=()=>{if(indoors){hallGuide();return}showSheet('mapModal');tab('routes')};bindSettings();
 $('toggleTags').onclick=()=>{tagOn=!tagOn;$('toggleTags').classList.toggle('on',tagOn);need=true};
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{msg('可按 F11 切换浏览器全屏')}};
 for(let c of all('.close'))c.onclick=closeSheet;
 for(let el of all('.modal'))el.onclick=e=>{if(e.target===el)closeSheet()};
 $('bigmap').addEventListener('click',e=>{
   if(!unmap||suppressMapClick)return;
   const [x,z]=unmap(e.clientX,e.clientY);
   const i=data.places.findIndex(q=>Math.abs(q.x-x)<.01&&Math.abs(q.z-z)<.01);
   if(i>=0){visit(i);return}
   if(!inside(x,z,data.boundary)){return}
   if(directions){navigate(...safe(x,z));return}
   closeSheet();teleport(x,z,p.yaw,.035)
 });
 window.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.code;
   if(k==='Escape'){if(!modal&&settings.hidden)actions?.key(k);closeSettings();closeSheet();stopTour();document.body.classList.remove('hideHUD');return}
   if(e.target.id==='refPick'&&k!=='KeyH'||e.target.id==='search'||e.target.id==='pace'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(k)||e.target.id==='clock'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(k))return;
   if(!e.repeat&&k==='KeyT'){toggleSettings();return}
   if(modal&&e.target.tagName==='INPUT')return;
   if(!e.repeat&&k==='KeyM'){if(indoors)hallGuide();else showSheet('mapModal');return}
   if(!e.repeat&&k==='KeyE'&&indoors&&!modal){hallGuide();return}
   if(!e.repeat&&k==='KeyH'){showSheet('help');return}
   if(modal)return;
   if(k.startsWith('Arrow')||k==='Home')e.preventDefault();
   if(!e.repeat){
     if(indoors&&!tour&&settings.hidden&&actions.key(k)){e.preventDefault();return}
     if(k==='Space'&&mode==='walk'&&!indoors&&settings.hidden&&e.target.tagName!=='INPUT'&&!tour&&!jump&&!vy){e.preventDefault();vy=4.1}
     if((k==='BracketLeft'||k==='BracketRight')&&mode==='walk'&&!indoors&&!tour&&inMarket(p.x,p.z)){
       nextStore(k==='BracketLeft'?-1:1);return
     }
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
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,tap:pinch.size===1};touchDist=0;
 });
 canvas.addEventListener('pointermove',e=>{
   if(!drag||!pinch.has(e.pointerId))return;
   pinch.set(e.pointerId,[e.clientX,e.clientY]);stopTour();
   if(hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.tap=false;
   if(pinch.size===2){
     const [a,b]=[...pinch.values()],v=hypot(a[0]-b[0],a[1]-b[1]);
     if(touchDist)zoom((v-touchDist)/38);touchDist=v;return
   }
   if(e.pointerId!==drag.id)return;
   const speed=(e.pointerType==='touch'?.0045:.0036)*(mode==='walk'?walkFov/67:1);
   p.yaw+=(e.clientX-drag.x)*speed;p.pitch=clamp(p.pitch-(e.clientY-drag.y)*speed,mode==='fly'?-Math.PI/2:-1.48,1.36);
   drag.x=e.clientX;drag.y=e.clientY;need=true
 });
 function up(e){
   if(indoors&&drag?.tap&&drag.id===e.pointerId&&e.type==='pointerup'&&e.button===0&&pinch.size===1&&
       hypot(e.clientX-drag.startX,e.clientY-drag.startY)<6){
     cast.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
     actions.pointButton(cast.ray)
   }
   pinch.delete(e.pointerId);if(!pinch.size||drag?.id===e.pointerId)drag=null
 }
 for(let k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,up);
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(-clamp(e.deltaY*.009,-1.45,1.45))},{passive:false});
 canvas.addEventListener('dblclick',e=>{
   if(indoors)return;
   cast.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
   const r=cast.ray;if(r.direction.y>=-.015)return;
   let x=p.x,z=p.z;
   const span=Math.min(3960,-p.y/r.direction.y+24);
   for(let u=0;u<=span;u+=Math.max(.35,(p.y+r.direction.y*u)*.021)){
     x=p.x+u*r.direction.x;z=p.z+u*r.direction.z;
     if(p.y+u*r.direction.y<=height(x,z)+.117)break;
   }
   if(inMarket(x,z)||inside(x,z,data.boundary)||Math.abs(x)<50&&z<45&&z>-30)teleport(x,z,p.yaw,.045)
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
 if(actions.locked)return;
 if(actions.seated){
    if(f||r)actions.cancel(true);
    else{
      if(turn||look){p.yaw+=turn*dt*1.65;p.pitch=clamp(p.pitch+look*dt*1.24,-1.48,1.36);need=true}
      return
    }
 }
 if(!f&&!r&&!turn&&!look&&!u){
   if(mode==='walk'&&walkingEase>0&&!jump){
     const ground=height(p.x,p.z)+1.77;
     p.y=lerp(p.y,ground,1-Math.exp(-dt*17));need=true;
     if(Math.abs(ground-p.y)<.002){walkingEase=0;p.y=ground}
   }
   return;
 }
 if(f||r||u)flightIndex=-1;
 if((f||r||u)&&selected>=500){selected=-1;updateUI()}
 need=true;p.yaw+=turn*dt*1.65;p.pitch=clamp(p.pitch+look*dt*1.24,mode==='fly'?-Math.PI/2:-1.48,1.36);
 let speed=mode==='fly'?clamp(p.y*.58+21,25,215)*(shift?2.2:1):indoors?(shift?4.65:2.42):shift?9.8:3.8;
 const step=dt*speed/Math.max(1,hypot(f,r)),dx=(sin(p.yaw)*f+cos(p.yaw)*r)*step,dz=(-cos(p.yaw)*f+sin(p.yaw)*r)*step;
 if(mode==='fly')flight.move(p,dx,u*step*.88,dz);
 else{
   const around=Math.abs(p.x)<85&&Math.abs(p.z+433)<48;
   const count=Math.max(1,Math.ceil(hypot(dx,dz)/(around?.105:.35)));
   for(let i=0;i<count;i++){
     if(around){
       if(dx)tryStep(p.x+dx/count,p.z);
       if(dz)tryStep(p.x,p.z+dz/count)
     }else{
       const X=p.x+dx/count,Z=p.z+dz/count;
       if(!blocked(X,p.z,topDeck(X,p.z)))p.x=X;
       if(!blocked(p.x,Z,topDeck(p.x,Z)))p.z=Z
     }
   }
   if(activeShop>=0&&hypot(doorViews[activeShop].x-p.x,doorViews[activeShop].z-p.z)>3){
     activeShop=-1;updateUI()
   }
   if(!indoors&&$('dock').classList.contains('market')!==inMarket(p.x,p.z))storeControls();
   localStatus();
   if(!jump){p.y=lerp(p.y,height(p.x,p.z)+1.77,1-Math.exp(-dt*18));walkingEase=1}
   if(selected>=500||selected!==-1&&activeShop<0&&hypot(data.places[selected].x-p.x,data.places[selected].z-p.z)>41){selected=-1;updateUI()}
 }
}
// The flight envelope is built from the same rooftop triangles as the GLB.
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.09,clock.getDelta());
 if(!active||modal)return;
 if(tour){runTour(dt);need=true}else{
   advance(dt);
   if(actions.tick(dt)){walkingEase=0;need=true;localStatus()}
 }
 if(need&&indoors&&!tour)actions.nearby();
 sim(dt,now);
 if(!need){if(now-lastMap>110&&lastMap>0&&lastMap<lastInput){drawMini();lastMap=now}return}need=false;lastInput=now;
 if(mode==='fly'){p.x=clamp(p.x,-1810,1190);p.z=clamp(p.z,-1082,370);p.y=Math.max(flight.clearance(p.x,p.z),p.y)}
 camera.fov=mode==='walk'?Math.max(walkFov,selected===3&&camera.aspect<.85&&walkFov>=58?78:0):lerp(Math.max(airLens,camera.aspect<1?67:48),overviewLens||60,clamp((p.y-470)/1030,0,1));camera.near=mode==='fly'?clamp((p.y-hill(p.x,p.z))*.006,.21,3.9):indoors?.041:.12;camera.updateProjectionMatrix();
 // Keep both the reader's display and socket visible on narrower
 // phones. Blend the lens adjustment with the change in seated height.
 if(indoors&&camera.aspect<.75&&actions.deskFraming>0){
   const fit=360/Math.PI*Math.atan(.611/camera.aspect);
   camera.fov=lerp(camera.fov,clamp(walkFov*Math.max(1,fit/78),24,110),actions.deskFraming);
   camera.updateProjectionMatrix()
 }
 // Hold a minimum horizontal angle for close signs in portrait. Apply
 // scroll/pinch zoom relative to the fitted view, never changing position.
 if(activeShop>=0&&camera.aspect<1){
   const door=doorViews[activeShop];
   const halfWidth=door.fit;
   const fit=360/Math.PI*Math.atan(halfWidth/camera.aspect);
   camera.fov=clamp(walkFov*Math.max(1,fit/door.fov),24,107);
   camera.updateProjectionMatrix()
 }
 camera.position.set(p.x,p.y,p.z);camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');
 if(proof){
   const lens=Object.values(lenses).find(q=>q.pose?mode==='walk'&&selected===q.place:q.i===flightIndex);
   if(lens?.pose){
     const v=lens.pose;
     camera.position.set(v.x,v.y,v.z);
     camera.rotation.set(v.pitch,-v.yaw,0,'YXZ')
   }
   if(lens)fitPlate(camera,lens);
   else if(camera.view?.enabled)camera.clearViewOffset()
 }
 if(matchLibrary&&indoorPlate&&indoors){
   const v=indoorPlate;
   camera.position.set(v.x,v.y,v.z);camera.rotation.set(v.pitch,-v.yaw,-(v.roll||0),'YXZ');
   camera.fov=v.fov;camera.updateProjectionMatrix();track.libraryPlate=v.id
 }
 if(matchYan){
   const id=mode==='fly'?'flight='+flightIndex:'place='+selected;
   const i=lakePhotos.findIndex(a=>a.id===id);
   if(i>=0){
     const [,cy,x,y,z,azimuth,pitch,roll,focal]=lakePoses[i];
     camera.position.set(x,y,z);camera.rotation.set(pitch,-azimuth,roll,'YXZ');
     camera.fov=360/Math.PI*Math.atan(cy/focal);
     camera.updateProjectionMatrix();
   }
   track.yanPlate=i
 }
 camera.updateMatrixWorld();sky.position.copy(camera.position);
 if(proof||matchLibrary||matchYan)track.worldToClip=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).toArray();
 // Haze is concentrated near the ground. A uniform full-height layer
 // buried the campus under a white veil even on clear aerial views.
 const high=T.MathUtils.smoothstep(p.y,105,1660);
 scene.fog.density=scene.userData.haze/(1+high*2.314+Math.max(0,p.y-140)*.00052);
 drawScene(now);refreshTags();
 if(now-lastMap>67||!lastMap){drawMini();lastMap=now}
}
async function startScene(){
 const [buffer,raw,hallBuffer,hallPlan]=await Promise.all([inflate(window.__campus),inflate(window.__mapdata),inflate(window.__hall),inflate(window.__hallplan)]);
 window.__campus=null;window.__mapdata=null;window.__hall=null;window.__hallplan=null;
 library=walkHall(JSON.parse(new TextDecoder().decode(hallPlan)));
 navigatorIn=pathfinder(library);
 actions=hallActions({library,p,state:()=>indoors,
   setFloor:next=>{indoors=next;lastMap=-1e5;updateUI()},
   changed:()=>{walkingEase=0;need=true},clearInput});
 if(track)track.rooms=Object.fromEntries(library.plan.spots.map(q=>[q.id,q.f]));
 data=JSON.parse(new TextDecoder().decode(raw));
 ({blocked,safe,test}=createCollision(data));
 knownDoors=storeWalk(data.street);
 doorViews=bayViews=bayWalk(data.street,knownDoors);
 flight=airspace(data);journeys=excursions(data);
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',logarithmicDepthBuffer:true});
 renderer.setPixelRatio(pixelRatio());renderer.setSize(innerWidth,innerHeight,false);
 compose=contactPass(renderer,camera);
 const [,gltf,hall]=await Promise.all([setupSky(),new GLTFLoader().parseAsync(buffer,''),new GLTFLoader().parseAsync(hallBuffer,'')]);
 setupScene(gltf);interior=buildHallScene(scene,renderer,camera,hall,library.plan);


 // Let ANGLE link the materials concurrently before the first orbit or
 // doorway crossing. A small render target selects the same shader variants
 // as the main pass, independent of the user's active quality setting.
 const warm=new T.WebGLRenderTarget(2,2,{colorSpace:T.SRGBColorSpace});
 const prev=renderer.getRenderTarget();
 try{
   renderer.setRenderTarget(warm);
   await renderer.compileAsync(scene,camera)
 }finally{renderer.setRenderTarget(prev);warm.dispose()}
 setupPlaces();bindAtlas();bind();resize();
 guide=hallInterface({library,p,status:()=>indoors,visit:hallCamera,exit:()=>{closeSheet();landing()},map:()=>showSheet('mapModal'),icon,walk:indoorTravel,lift:f=>hallCamera({name:'电梯厅',...landingFor(f)})});
 // Only indices of known walkable viewpoints or registered aerial cameras
 // are accepted. Pasted coordinates cannot bypass the collision model.
 const params=new URLSearchParams(location.search);
 function viewParam(key,size){
    const id=params.get(key);
    return /^(0|[1-9][0-9]{0,3})$/.test(id)&&Number(id)<size?Number(id):-1
 }
 const shopId=viewParam('shop',knownDoors.length),bayId=viewParam('bay',bayViews.length);
 const placeId=viewParam('place',data.places.length),shotId=viewParam('flight',views.length),journeyId=viewParam('walk',journeys.length);
 if(params.get('time')==='evening'){env.minutes=1080;lighting()}
 if(params.get('time')==='night'){env.minutes=1190;lighting()}
 const detail=params.get('detail')==='1'&&detailFor(params.get('room'));
 const facility=library.plan.amenities.find(q=>q.id===params.get('facility'));
 if(facility&&hallCamera(facility)){}
 else if(params.has('room')&&hallCamera(detail||params.get('room'))){}
 else if(shopId>=0)jumpStore(shopId,knownDoors);
 else if(bayId>=0)jumpStore(bayId,bayViews);
 else if(placeId>=0)go(placeId);
 else if(shotId>=0)viewAt(shotId);
 else if(journeyId>=0)startTrip(journeys[journeyId]);
 else if(document.querySelector('meta[name="sdust-start"]')?.content==='street')go(192);
 else landing();
 document.body.dataset.ready='yes';
 frame(performance.now());$('loading').style.opacity=0;$('loading').style.pointerEvents='none';setTimeout(()=>$('loading').hidden=true,600);
}
startScene().catch(e=>{
 console.error(e);$('loading').querySelector('.track').hidden=true;$('loading').querySelector('p').textContent='校园模型暂时无法显示';$('userError').hidden=false;
 $('userError').textContent='请使用新版 Chrome 或 Edge 打开，并确认浏览器已启用硬件加速。\n'+e.message
});
