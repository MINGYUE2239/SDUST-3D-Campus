// Use the full customer file offline. All 150 stops, including both
// duplicate faces, must resolve to the same pose as the GLB and the CSV.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {chromium} from 'playwright-core';
import {Euler,Quaternion} from 'three';
import {bayWalk} from './market-bays.js';
import {storeWalk} from './market-doors.js';
import {createCollision} from './collision.js';
import {levelAt} from './terrain.js';
const base='../outputs/',folder=base+'street/bays/';
const read=name=>JSON.parse(readFileSync(base+name+'.json'));
const data=JSON.parse(readFileSync('modeldata.json'));
const slots=read('北门小吃街门面核对表'),cameras=read('北门小吃街视角');
const {test,safe}=createCollision(data);
const list=bayWalk(data.street,storeWalk(data.street)),loop=[...list].sort((a,b)=>a.rank-b.rank);
assert.equal(list.length,150);assert.equal(list.filter(q=>q.lens).length,90);
assert.equal(cameras.length,193);
for(const [rank,p] of loop.entries()){
 const i=p.bay,u=slots[i],camera=cameras.find(q=>q.bay===i);
 assert(camera?.name.startsWith(u.cam+' · '));
 assert.equal(u.row,p.section);assert.equal(u.slot,p.slot);
 assert.equal(u.bayRank,rank+1);assert.equal(u.bay,p.bay);
 assert.equal(p.prev,loop.at(rank-1).bay);assert.equal(p.next,loop[(rank+1)%loop.length].bay);
 assert.equal(p.id,u.id);assert.equal(p.lens?'?bay='+i:'?shop='+p.id,u.href);
 assert(!test(p.x,p.z,p.lens ? .15 : .09),u.cam);
 assert.deepEqual(safe(p.x,p.z),[p.x,p.z]);
 assert.deepEqual(camera.position,[p.x,levelAt(data,p.x,p.z)+1.77,p.z]);
 const orientation=new Quaternion().setFromEuler(new Euler(p.pitch,-p.yaw,0,'YXZ'));
 assert.deepEqual(camera.rotation,orientation.toArray());
 assert(Math.abs(camera.perspective.yfov-p.fov*Math.PI/180)<1e-6);
}
mkdirSync(folder,{recursive:true});
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--enable-webgl']});
const errors=[],network=[],shots=[],checked=[],phone=[];
try{
 const tab=await browser.newPage({offline:true,viewport:{width:1216,height:684},deviceScaleFactor:1});
 tab.on('pageerror',e=>errors.push(e.message.slice(0,165)));
 tab.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url().slice(0,140))});
 tab.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,216))});
 const url=pathToFileURL(resolve(process.env.VIEWER||base+'北门小吃街漫游.html')).href;
 const key=k=>tab.keyboard.press(k),get=id=>tab.locator('#'+id);
 const snap=id=>tab.screenshot({type:'jpeg',quality:91,path:folder+id+'.jpg'});
 const wait=async(q,delay=122)=>{
   await tab.waitForFunction(i=>window.campusStats?.bay===i||!document.getElementById('userError').hidden,q.bay,{timeout:36000});
   assert(await get('userError').isHidden(),errors.join('|'));
   await tab.waitForTimeout(delay);
   const v=await tab.evaluate(()=>window.campusStats);
   assert.equal(v.time,555);assert.equal(v.mode,'walk');assert.equal(v.shop,q.id??-1);
   assert.equal(v.destination,q.place,q.name);
   assert.equal(await get('location').textContent(),q.name);
   assert.equal(await get('placeLabel').textContent(),slots[q.bay].cam);
   assert.equal(await get('shopCount').textContent(),q.rank+1+' / 150');
   assert(Math.hypot(v.position[0]-q.x,v.position[2]-q.z)<.001,q.name+' drift');
   assert(Math.hypot(v.orientation[0]-q.yaw,v.orientation[1]-q.pitch)<.001,q.name+' yaw');
   return v
 };
 const first=loop.find(q=>q.lens);
 await tab.goto(url+'?bay='+first.bay+'#profile',{timeout:90000});
 await tab.waitForFunction(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,{timeout:99000});
 assert(await get('userError').isHidden(),errors.join('|'));
 await tab.waitForTimeout(754);await key('t');
 await tab.locator('[data-control="quality"][data-value="3"]').evaluate(b=>b.click());
 await get('clock').fill('555');await key('t');await wait(first,510);
 await snap('interface');
 await get('prevStore').click();await wait(list[first.prev]);
 await get('nextStore').click();await wait(first);
 await key('u');
 for(let k=0;k<loop.length;k++){
   const q=loop[(first.rank+k)%loop.length],entry=slots[q.bay];
   if(k)await key('BracketRight');
   const v=await wait(q,q.lens?231:85);
   checked.push(q.bay);
   if(q.lens){
     const cam=entry.cam;
     await snap(cam);
     shots.push({cam,bay:q.bay,row:q.section,slot:q.slot,position:v.position,view:v.orientation});
     if([1,4,5,16,24,38,43,47,49,73,84,90].includes(q.lens)){
       await key('u');await key('h');
       assert((await get('refSeen').textContent()).includes(entry.detail));
       assert.equal(await tab.locator('#refLinks a').first().getAttribute('href'),entry.refs[0][1]);
       if(q.lens===84)await snap('evidence');
       await key('Escape');await key('u');await tab.waitForTimeout(131)
     }
   }
   if((k+1)%25===0)console.log('Bay',k+1,entry.cam,q.section,shots.length);
 }
 await key('BracketRight');await wait(first);await key('u');
 assert.equal(new Set(checked).size,150);
 assert.equal(new Set(shots.map(a=>a.cam)).size,90);
 await tab.setViewportSize({width:360,height:780});
 await tab.waitForTimeout(420);
 assert(await get('nextStore').isVisible());
 await snap('mobile');
 await get('nextStore').click();await wait(list[first.next]);phone.push(first.next);
 await get('leaveStore').click();assert(await get('openStore').isVisible());
 assert.equal(await get('placeLabel').textContent(),'青岛校区');
 await get('openStore').click();await tab.waitForFunction(()=>window.campusStats?.bay===-1&&window.campusStats.shop>=0);
 assert.equal(await get('nextStore').textContent(),'下一家 ›');
 await key('f');await tab.waitForFunction(()=>window.campusStats.mode==='fly'&&window.campusStats.shop===-1);
 assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
 console.log('All 150 bay stops passed. 90 additional angle captures. No network or page errors.')
}finally{
 writeFileSync(base+'逐格视角检查.json',JSON.stringify({checked,shots,errors,network,phone},null,2));
 await browser.close()
}
