import {chromium} from 'playwright-core';
import {existsSync,writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {lakePhotos} from './yan-lens.js';
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(q=>q&&existsSync(q));
const out=resolve('../outputs');
const src=resolve(process.env.LAKE_GUIDE||out+'/砚湖导览.html');
const dir=process.env.YAN_DIR||out+'/lake-aligned';
const load=q=>JSON.parse(readFileSync(q));
const trace=load(dir+'/views.json'),data=load('modeldata.json');
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader']});
const result={errors:[],network:[],widths:[],stops:[],plates:[]};
try{
 const tab=await browser.newPage({viewport:{width:1440,height:900},offline:true,reducedMotion:'reduce'});
 tab.on('console',a=>{if(a.type()==='error')result.errors.push(a.text().slice(0,146))});
 tab.on('pageerror',a=>result.errors.push(String(a)));
 tab.on('request',a=>{if(/^https?:/.test(a.url()))result.network.push(a.url())});
 const url=pathToFileURL(src).href;
 await tab.goto(url);const el=s=>tab.locator(s),click=s=>el(s).click({timeout:5900}),count=s=>el(s).count();
 const eq=async(a,b)=>assert.equal(await count(a),b,a);
 await eq('.stop',12);await eq('.pin',12);await eq('#tabs button',lakePhotos.length);
 const off=async s=>{const u=new URL(await el(s).getAttribute('href'),url);assert.equal(u.protocol,'file:');assert(existsSync(fileURLToPath(u)),u.href);return u.search};
 for(let t of ['步行','航拍','']){
   await click('[data-kind="'+t+'"]');await eq('.stop:visible',t==='步行'?9:t==='航拍'?3:12)
 }
 for(let i=0;i<12;i++){
    await click('[data-n="'+i+'"]');
    await tab.evaluate(()=>document.getElementById('large').decode());
    const s='.stop.selected',id=await el(s).getAttribute('data-id'),name=await el('#name').textContent();
    const target=await off(s+' a');assert.equal(await off('#go'),target);
    const n=+id.slice(1);assert.equal(target,'?'+(id[0]==='F'?'flight':'place')+'='+n);
    assert.equal(name,await el(s+' .title').textContent());
    result.stops.push({id,name,target})
 }
 await click('#next');assert.equal(await el('#name').textContent(),'红亭近景');await click('#prev');
 assert.equal(await el('#name').textContent(),'南岸向北');
 await click('[data-id="P186"] .choose');assert.equal(await off('#go'),'?place=186');
 const W=[1536,1024,960,816,768,610,544,390,360,320];
 for(const w of W){
    const h=w>800?950:844;
    await tab.setViewportSize({width:w,height:h});
    await tab.evaluate(()=>window.scrollTo(0,0));
    const ok=await tab.evaluate(()=>{
       const a=[...document.querySelectorAll('.stop .title, .pin, .stop a, .action, #trip, #tabs button, #map, #name')];
       return a.filter(el=>{const r=el.getBoundingClientRect();return r.left<-.8||r.width<1||r.right>innerWidth+.8||document.documentElement.scrollWidth>innerWidth+1}).map(el=>el.textContent.slice(0,41))
    });assert.deepEqual(ok,[],w+' viewport');
    for(const i of [0,3,4]){
      await click('#tabs [data-i="'+i+'"]');
      const r=await tab.evaluate(async()=>{const p=document.getElementById('plate');await p.decode();const b=p.getBoundingClientRect();return [b.width,b.height,p.naturalWidth,p.naturalHeight,document.documentElement.scrollWidth]});
      assert(Math.abs(r[0]/r[1]-r[2]/r[3])<.004,w+' image ratio');assert(r[4]<=w+1)
    }
    result.widths.push(w);
    if(process.env.YAN_SCREEN&&[1536,768,390,320].includes(w)){
      mkdirSync(process.env.YAN_SCREEN,{recursive:true});
      await tab.screenshot({path:resolve(process.env.YAN_SCREEN,'guide'+w+'.jpg'),type:'jpeg',quality:90,fullPage:true})
    }
 }
 await tab.setViewportSize({width:1366,height:916});
 for(const [i,v] of trace.views.entries()){
    await click('#tabs [data-i="'+i+'"]');assert.equal(await el('#original').getAttribute('href'),lakePhotos[i].image);
    await off('#jump');
    if(!await el('#marks').isVisible())await click('#toggle');
    await eq('#marks g',v.dots.length);
    assert(await el('#marks').isVisible());
    await el('#upload').setInputFiles(resolve(dir,v.file));
    await el('#split').waitFor({state:'visible'});
    await el('#pct').fill('34');assert.equal(await el('#stage').evaluate(el=>el.style.getPropertyValue('--pct')),'34%');
    await click('#clear');assert(!await el('#own').isVisible());
    result.plates.push({file:v.file,marks:v.dots.length});
 }
 await el('#upload').setInputFiles(resolve(dir,trace.views[0].file));
 await tab.waitForFunction(()=>document.getElementById('help').textContent.includes('原图比例'));
 assert(!await el('#own').isVisible());
 const t=await off('#trip');assert.match(t,/^\?walk=\d+$/);
 if(!process.env.GUIDE_ONLY){
    const u=new URL(await el('#trip').getAttribute('href'),url);u.hash='profile';
    await tab.goto(u.href,{timeout:120000});
    await tab.waitForFunction(()=>window.campusStats?.trip==='踏石入红亭'&&window.campusStats?.travel>0,null,{timeout:90000});
    await tab.waitForFunction(()=>!window.campusStats.trip,null,{timeout:144000});
    const p=await tab.evaluate(()=>window.campusStats.position);
    const end=data.places.find(q=>q.name==='红亭内看砚湖');
    assert(Math.hypot(p[0]-end.x,p[2]-end.z)<.1,'Walk did not finish inside');
    result.end=p;
    await tab.keyboard.down('s');await tab.waitForTimeout(180);await tab.keyboard.up('s');
    const m=await tab.evaluate(()=>window.campusStats.position);
    assert(Math.hypot(m[0]-p[0],m[2]-p[2])>.02,'No control after tour');
 }
 assert.deepEqual(result.errors,[]);assert.deepEqual(result.network,[]);
 console.log('Verified',result.widths.length,'widths,',result.plates.length,'views,',result.stops.length,'locations. Tour end',result.end);
}finally{
 await browser.close();
 writeFileSync(resolve(process.env.YAN_REPORT||out+'/砚湖导览检查.json'),JSON.stringify(result,null,2));
}
