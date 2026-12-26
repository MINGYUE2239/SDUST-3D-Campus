// Capture the lens-matched views from the actual offline viewer. Only
// model images are saved. Reference pictures are never embedded in the build.
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
import {Matrix4,Vector3} from 'three';
import assert from 'node:assert/strict';
import {cameras,lakePhotos} from './yan-lens.js';
const input=JSON.parse(readFileSync('../outputs/砚湖核查.json'));
const root=process.env.YAN_DIR||'../outputs/lake-aligned';
mkdirSync(root,{recursive:true});
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>p&&existsSync(p));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--enable-webgl']});
const trace=[],errors=[];
try {
 const tab=await browser.newPage({offline:true,viewport:{width:1024,height:682},deviceScaleFactor:1});
 const key=k=>tab.keyboard.press(k),click=s=>tab.locator(s).click({timeout:14000});
 tab.on('pageerror',e=>errors.push(e.message));
 tab.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,488))});
 tab.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('external '+r.url())});
 const url=pathToFileURL(resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href;
 await tab.goto(url+'?yanStudy&flight=44#profile',{timeout:97000});
 await tab.waitForFunction(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,{timeout:81000});
 assert(await tab.locator('#userError').isHidden(),errors.join(' '));
 for(let [i,q] of lakePhotos.entries()){
   if(process.argv.length>2&&!process.argv.slice(2).includes(q.file))continue;
   const [cx,cy]=cameras[i],width=2*cx,height=2*cy;
   await tab.setViewportSize({width,height});
   await key('t');await click('[data-control="quality"][data-value="3"]');
   await click('[data-control="season"][data-value="'+q.season+'"]');
   await click('[data-control="weather"][data-value="'+(q.weather||0)+'"]');
   await tab.locator('#clock').fill(String(q.minutes));await key('t');
   if(i){
     await key('m');
     const [type,no]=q.id.split('='),sel=type+'s';
     await click('[data-tab="'+sel+'"]');
     await tab.locator('#'+sel+' button').nth(+no).click({timeout:13200});
   }
   await tab.waitForFunction(i=>window.campusStats?.yanPlate===i,i,{timeout:22000});
   await key('u');await tab.waitForTimeout(1200);
   const stats=await tab.evaluate(()=>window.campusStats);
   const m=new Matrix4().fromArray(stats.worldToClip);
   const selected=i===4?input.winter:i===3?input.approach:input.photo.map(o=>({p:o.p,name:o.name,...o.views[i]}));
   selected.push(...input.other.filter(o=>o.i===i));
   const dots=selected.map(({name,p,fit,source,error})=>{
     const v=new Vector3(...p).applyMatrix4(m);
     const d=+Math.hypot(cx*(1+v.x)-fit[0],cy*(1-v.y)-fit[1]).toFixed(4);
     assert(d<.094,q.title+' '+name+' 相机投影偏差 '+d);
     return {name,source,fit,error,camera:d};
   });
   const file=q.file+'.jpg';
   const jpg=await tab.screenshot({path:root+'/'+file,quality:98,type:'jpeg',timeout:22000});
   const max=Math.max(...dots.map(v=>v.camera));
   console.log(file,[width,height],stats.size,jpg.length,max);
   assert.equal(stats.quality,3);assert.equal(stats.time,q.minutes);
   assert(jpg.length>16384);assert.deepEqual(errors,[]);
   trace.push({...q,width,height,render:stats.size,pose:cameras[i],dots,file});
   await key('u')
 }
 if(trace.length===lakePhotos.length)writeFileSync(root+'/views.json',JSON.stringify({errors,views:trace},null,2)+'\n');
}finally{await browser.close()}
