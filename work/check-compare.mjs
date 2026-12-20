// The primary test never leaves the device. Optional opt-in calls to
// the public school images are only made with --online.
import {chromium} from 'playwright-core';
import {writeFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {lenses} from './survey-lens.js';
const remote=process.argv.includes('--online');
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking']});
const result={initialRequests:[],errors:[],points:0,offline:[],online:[]};
const file=process.env.COMPARE||'../outputs/实拍对照.html';
try{
 const p=await browser.newPage({viewport:{width:1440,height:944},offline:true});
 const sel=s=>p.locator(s),click=s=>sel(s).click();
 const requests=[];
 p.on('pageerror',e=>result.errors.push(e.message));
 p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 await p.goto(pathToFileURL(resolve(file)).href);
 await p.waitForFunction(()=>document.getElementById('model').naturalWidth>0);
 await p.screenshot({path:'../outputs/对照页预览.jpg',type:'jpeg',quality:94,fullPage:true});
 result.initialRequests=requests.slice();assert.equal(requests.length,0);
 const pick=k=>click('[data-k="'+k+'"]');
 for(const k of Object.keys(lenses)){
   await pick(k);
   assert.equal(await sel('.navBtn').evaluate(a=>a.search),lenses[k].pose?'?place='+lenses[k].place:'?flight='+lenses[k].i);
   for(const [width,height] of [[320,768],[360,780],[641,850],[768,391],[989,691],[1070,734],[1161,815],[1371,792],[1440,944]]){
     await p.setViewportSize({width,height});
     const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
     assert(overflow<=1,'Horizontal overflow at '+width+': '+overflow);
     const cramped=await p.locator('.tab button').evaluateAll(bs=>bs.filter(b=>b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1).map(b=>b.textContent));
     assert.deepEqual(cramped,[],'Clipped buttons at '+width+' '+cramped.join(' '))
   }
   const buttons=sel('#points button'),n=await buttons.count();
   for(let i=0;i<n;i++){
     await buttons.nth(i).click();
     assert(await sel('#pin').isVisible());
     const r=await sel('#picture').boundingBox(),pin=await sel('#pin').boundingBox();
     assert(pin.x>r.x&&pin.x+pin.width<r.x+r.width&&pin.y>r.y&&pin.y+pin.height<r.y+r.height,k+' '+i);
     const badge=await sel('#pin em').boundingBox();
     assert(badge.x>=r.x&&badge.y>=r.y&&badge.x+badge.width<=r.x+r.width&&badge.y+badge.height<=r.y+r.height,'Tag outside image '+k+' '+i);
     assert.match(await sel('#measure').textContent(),/px/);result.points++
   }
   for(let z of [2,4,1]){
     await click('[data-zoom="'+z+'"]');
     const rect=await sel('#picture').boundingBox(),model=await sel('#model').boundingBox();
     const pin=await sel('#pin').boundingBox();
     assert(Math.abs(model.width/rect.width-z)<.002);
     assert(pin.x+pin.width/2>rect.x&&pin.x+pin.width/2<rect.x+rect.width);
     assert(pin.y+pin.height/2>rect.y&&pin.y+pin.height/2<rect.y+rect.height)
   }
   await click('#reset');assert(!await sel('#pin').isVisible());
   assert(!await sel('#picture.active').count());
   await click('#load');await sel('#hint.error').waitFor({timeout:28000});
   await sel('#local').setInputFiles(resolve('../outputs/几何核对/中轴模型-'+k+'.jpg'));
   await sel('#picture.active').waitFor({timeout:6500});
   const r=await sel('#picture').boundingBox();
   await p.mouse.move(r.x+r.width*.5,r.y+r.height*.5);await p.mouse.down();
   await p.mouse.move(r.x+r.width*.76,r.y+r.height*.5,{steps:6});await p.mouse.up();
   assert(Math.abs(+await sel('#picture').getAttribute('aria-valuenow')-76)<.4);
   await sel('#picture').focus();await p.keyboard.press('Home');
   assert.equal(await sel('#picture').getAttribute('data-show'),'real');
   await click('[data-x="100"]');assert.equal(await sel('#picture').getAttribute('data-show'),'model');
   await click('#load');assert(!await sel('#picture.active').count());
   result.offline.push(k)
 }
 assert.equal(result.points,420);
 if(remote){
   await p.context().setOffline(false);
   for(let k of Object.keys(lenses)){
     await pick(k);
     assert.equal(await sel('.navBtn').evaluate(a=>a.search),lenses[k].pose?'?place='+lenses[k].place:'?flight='+lenses[k].i);
     await click('#load');
     await p.waitForFunction(()=>document.querySelector('#picture.active,#hint.error'),null,{timeout:27000});
     const loaded=!!await sel('#picture.active').count();
     if(loaded){
       await p.waitForFunction(()=>document.getElementById('real').naturalWidth>0);
       const size=await sel('#real').evaluate(el=>[el.naturalWidth,el.naturalHeight]);
       assert.deepEqual(size,lenses[k].original)
     }
     result.online.push({k,loaded,hint:await sel('#hint').textContent()})
   }
 }
 assert.deepEqual(result.errors,[]);
 assert(requests.every(s=>Object.values(lenses).some(l=>s===l.url)));
 console.log(result)
}finally{
 writeFileSync('../outputs/对照页检查.json',JSON.stringify(result,null,2)+'\n');
 await browser.close()
}
