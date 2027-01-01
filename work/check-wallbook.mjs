import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {existsSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {detailStops} from './hall-details.js';

const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>p&&existsSync(p));
const base=process.env.BOOK_DIR||'../outputs';
const uri=pathToFileURL(resolve(base,process.argv.includes('--pages')?'library-walls.html':'图书馆墙体对照.html')).href;
const levels=JSON.parse(gunzipSync(readFileSync('.cache/plan.gz'))).levels;
const records={views:[],layouts:[],errors:[]};
const browser=await chromium.launch({headless:true,executablePath:exe,args:['--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--enable-webgl']});
try{
 const context=await browser.newContext({offline:true,locale:'zh-CN',viewport:{width:1440,height:900}});
 context.on('request',r=>{if(/^https?:/.test(r.url()))records.errors.push('HTTP '+r.url())});
 context.on('page',p=>p.on('pageerror',e=>records.errors.push(e.message)));
 const p=await context.newPage();
 await p.goto(uri,{timeout:60000,waitUntil:'load'});
 const check=async q=>{
   await p.waitForFunction(q=>document.querySelector('#name').innerText===q.name&&
       ['#before','#after'].every(k=>{const o=document.querySelector(k);return o.complete&&o.naturalWidth>=1280}),q);
   const target=new URL(await p.locator('#roam').getAttribute('href'),uri);
   assert.equal(target.searchParams.get('room'),q.id);
   assert.equal(target.searchParams.get('detail'),'1');
   assert.equal(await p.locator('.entry[aria-current=true]').getAttribute('data-room'),q.id);
   assert.equal(await p.locator('#level').textContent(),q.f+'F');
 };
 assert.equal(await p.locator('.entry').count(),detailStops.length);
 for(const q of detailStops){
   await p.locator('[data-room="'+q.id+'"]').click();
   await check(q);
   await p.locator('#plane').click();
   await p.waitForFunction(()=>['#before','#after'].every(s=>{
     const o=document.querySelector(s);return (o.src.startsWith('data:image/png;')||o.src.includes('.png?v='))&&o.complete&&o.naturalWidth===1536
   }));
   assert(await p.locator('#legend').isVisible());
   await p.locator('#plane').click();await check(q);
   records.views.push(q.id)
 }
 await p.locator('#next').click();await check(detailStops[0]);
 const slide=p.locator('#slide');
 await slide.focus();await p.keyboard.press('End');assert.equal(await slide.inputValue(),'100');
 await p.locator('[data-pos="0"]').click();assert.equal(await slide.inputValue(),'0');
 await p.locator('[data-pos="48"]').click();assert.equal(await slide.inputValue(),'48');
 const r=await slide.boundingBox();
 await p.mouse.move(r.x+r.width*.48,r.y+r.height*.5);await p.mouse.down();
 await p.mouse.move(r.x+r.width*.76,r.y+r.height*.5,{steps:12});await p.mouse.up();
 assert(Math.abs(Number(await slide.inputValue())-76)<2);
 await p.locator('[data-pos="48"]').click();
 await p.locator('#zoom').click();assert(!await p.locator('aside').isVisible());
 await p.keyboard.press('Escape');assert(await p.locator('aside').isVisible());
 await p.locator('#zoom').blur();
 await p.locator('#atlasOpen').click();assert(await p.locator('#atlas').isVisible());
 records.maps=[];
 for(let f=1;f<=8;f++){
   await p.locator('#pickFloor').selectOption(String(f));
   const pins=detailStops.filter(q=>q.f===f);
   assert.deepEqual(await p.locator('#deck button').evaluateAll(items=>items.map(b=>b.dataset.pin)),pins.map(q=>q.id));
   for(const id of ['oldPlan','newPlan']){
     await p.locator('#'+id).click();
     const img=await p.locator('#fullPlan').evaluate(async o=>{await o.decode();return o.naturalWidth});
     assert.equal(img,f>3?1872:3000)
   }
   records.maps.push([f,pins.length]);
 }
 await p.locator('#pickFloor').selectOption('2');
 await p.locator('#mapChoice').selectOption('r207');
 await p.locator('#deck [data-pin=r207]').click({timeout:3400});await check(detailStops.find(q=>q.id==='r207'));
 assert(!await p.locator('#atlas').isVisible());
 for(const width of [1440,820,390,350,320]){
   await p.setViewportSize({width,height:width>1000?900:820});await p.locator('#atlasOpen').click();
   await p.locator('#fullPlan').evaluate(o=>o.decode());
   const test=await p.locator('#atlas').evaluate(d=>{
     const b=d.getBoundingClientRect();
     return [...d.querySelectorAll('.atlasBar>*')].filter(t=>getComputedStyle(t).display!=='none').every(t=>{
       const r=t.getBoundingClientRect();return r.left>=b.left-1&&r.right<=b.right+1
     })
   });
   assert(test,'Map controls clipped at '+width);
   await p.locator('#pickFloor').blur();
   if([1440,390].includes(width))await p.screenshot({path:'../outputs/楼层总图-'+width+'.jpg',quality:93});
   await p.locator('#scaleUp').click();await p.locator('#scaleUp').click();
   assert(await p.locator('#pan').evaluate(d=>d.scrollWidth>d.clientWidth));
   await p.locator('#mapChoice').selectOption('micro');
   const hit=await p.locator('#deck [data-pin=micro]').evaluate(b=>{
     const {x,y,width,height}=b.getBoundingClientRect();return document.elementFromPoint(x+width/2,y+height/2)===b
   });
   assert(hit,'Pin hidden on zoom '+width);
   await p.locator('#zoomMap').click();await p.keyboard.press('Escape');assert(!await p.locator('#atlas').isVisible())
 }
 await p.setViewportSize({width:1440,height:900});
 await p.locator('#atlasOpen').click();await p.locator('#pickFloor').selectOption('1');await p.locator('#jump').click();
 await check(detailStops[0]);
 await p.locator('#atlasOpen').blur();
 for(const width of [1440,1280,1024,820,390,350]){
   const height=width===1280?720:width===1024?768:width<500?840:900;
   await p.setViewportSize({width,height});
   await p.waitForTimeout(96);
   const house=await p.evaluate(()=>{
     const box=s=>document.querySelector(s).getBoundingClientRect();
     return {width:innerWidth,content:document.body.scrollWidth,h:Math.round(box('.sheet').height),top:box('.sheet').top,
       foot:box('#note').bottom,display:box('#roam').right,clash:Math.max(box('.seg').right,box('#plane').right)>box('#roam').left}
   });
   assert(house.h>150&&house.content<=width+1&&house.display<=width+1&&!house.clash&&house.foot<height+15,JSON.stringify(house));
   records.layouts.push(house);
   if(width===1440||width===390)await p.screenshot({path:'../outputs/对照页-'+width+'.jpg',quality:91})
 }
 await p.setViewportSize({width:390,height:840});
 await p.locator('#plane').click();await p.screenshot({path:'../outputs/平面切换-390.jpg',quality:90});await p.locator('#plane').click();
 await p.locator('#filter').selectOption('6');
 assert.equal(await p.locator('.entry').count(),detailStops.filter(q=>q.f===6).length);
 await p.locator('[data-room="n6"]').click();
 await check(detailStops.find(q=>q.id==='n6'));
 await p.setViewportSize({width:1320,height:826});
 await p.goto(uri+'#micro');await p.reload();const v=detailStops.find(q=>q.id==='micro');await check(v);
 if(!process.argv.includes('--layout')){
   const [other]=await Promise.all([context.waitForEvent('page'),p.locator('#roam').click()]);
   await other.waitForFunction(()=>window.campusStats?.frames>0||document.body.dataset.ready==='yes'||(document.getElementById('userError')&&!document.getElementById('userError').hidden),null,{timeout:105000});
   assert(await other.locator('#userError').isHidden());
   await other.waitForTimeout(500);
   assert.equal(new URL(other.url()).searchParams.get('room'),v.id);
   // The ordinary walk link has no profiling fragment. Reloading with
   // the local development flag makes the visitor pose observable.
   await other.goto(other.url()+'#profile');await other.reload({timeout:108000});
   // The viewer renders on demand. A stationary camera can remain
   // on its first frame indefinitely, until the first movement.
   await other.waitForFunction(()=>window.campusStats?.frames>0,null,{timeout:70000});
   const q=await other.evaluate(()=>{const {hall,position}=window.campusStats;return {f:hall.f,position}});
   assert.equal(q.f,v.f);
   assert(Math.hypot(q.position[0]-v.x,q.position[1]-levels[v.f]-1.77,q.position[2]-v.z+433)<.008);
   records.walk=q;
   await other.keyboard.down('w');
   await other.waitForFunction(([x,,z])=>{
     const t=window.campusStats.position;
     return Math.hypot(x-t[0],z-t[2])>.09
   },q.position,{timeout:18000});
   await other.keyboard.up('w');
   const t=await other.evaluate(()=>window.campusStats.position);
   assert(Math.hypot(q.position[0]-t[0],q.position[2]-t[2])>.09,'Walk controls not responding')
 }
 assert.deepEqual(records.errors,[]);
 console.log('Wall book',records.views.length,records.layouts.map(q=>q.width),records.walk||'layout')
}finally{
 writeFileSync('../outputs/对照页检查.json',JSON.stringify(records,null,2));
 await browser.close()
}
