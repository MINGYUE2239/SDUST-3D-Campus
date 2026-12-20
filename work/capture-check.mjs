// Dedicated off-axis captures from the same offline WebGL renderer.
// Cross-check the camera with Three.js against the independent pinhole
// calculation on the GLB. Keep all reference pictures outside our repo.
import {chromium} from 'playwright-core';
import {readFileSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {lenses} from './survey-lens.js';
import assert from 'node:assert/strict';
const folder='../outputs/几何核对/';
mkdirSync(folder,{recursive:true});
const rows=readFileSync(folder+'中轴照片投影.csv','utf8').trim().split(/\r?\n/).slice(1).map(t=>t.split(','));
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl']});
const errors=[],report=[];
try{
 const p=await browser.newPage({viewport:{width:1536,height:963},deviceScaleFactor:1,offline:true});
 const key=v=>p.keyboard.press(v),tap=q=>p.locator(q).click();
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,385))});
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 await p.goto(pathToFileURL(resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href+'?reproject#profile');
 await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,null,{timeout:85000});
 assert(!await p.locator('#userError').isVisible(),errors.join(' '));
 await p.waitForTimeout(900);
 for(const [k,lens] of Object.entries(lenses)){
   const {w,h,i}=lens,ratio=k==='A'?5/3:'DJR'.includes(k)?3:2;
   await p.setViewportSize({width:Math.round(w*ratio),height:Math.round(h*ratio)});
   await key('t');await tap('[data-control=quality][data-value="3"]');
   await tap('[data-control=season][data-value="'+('BJOP'.includes(k)?2:k==='G'?1:0)+'"]');
   await p.locator('#clock').fill(k==='A'?'659':k==='G'?'890':k==='J'?'573':k==='M'?'532':k==='R'?'997':'769');
   await key('t');await key('m');
   if(lens.pose){
     await tap('[data-tab=places]');
     await p.locator('#places button').nth(lens.place).click();
     await p.waitForFunction(id=>window.campusStats.destination===id,lens.place,{timeout:16000})
   }else{
     await tap('[data-tab=flights]');
     await p.locator('#flights button').nth(i).click();
     await p.waitForFunction(i=>window.campusStats.flightIndex===i,i,{timeout:16000});
   }
   await key('u');await p.waitForTimeout(990);
   const stats=await p.evaluate(()=>window.campusStats);
   const matrix=new Matrix4().fromArray(stats.worldToClip);
   const test=rows.filter(r=>r[0]===k).map(([key,id,x,y,z,refU,refV,mu,mv])=>{
     const point=new Vector3(+x,+y,+z).applyMatrix4(matrix);
     const u=(1+point.x)*w/2,v=(1-point.y)*h/2;
     return {id,X:+x,Y:+y,Z:+z,ref:[+refU,+refV],model:[+mu,+mv],cameraCheck:+Math.hypot(u-mu,v-mv).toFixed(4)}
   });
   assert(test.length>0,'No control points for '+k);
   const max=Math.max(...test.map(t=>t.cameraCheck));
   assert(max<.09,'Camera differs from exported calibration by '+max+' pixels');
   const name='中轴模型-'+k+'.jpg';
   await p.screenshot({path:folder+name,quality:98,type:'jpeg'});
   await key('u');console.log(name,p.viewportSize(),max);
   report.push({key:k,name,width:w,height:h,viewport:p.viewportSize(),render:stats.size,url:lens.url,original:lens.original,offset:lens.offset,minutes:stats.time,points:test});
 }
 assert.deepEqual(errors,[]);
 writeFileSync(folder+'中轴渲染核对.json',JSON.stringify(report,null,2)+'\n');
}finally{await browser.close()}
