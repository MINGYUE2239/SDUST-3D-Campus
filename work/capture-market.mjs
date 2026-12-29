import {chromium} from 'playwright-core';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const d=JSON.parse(readFileSync('modeldata.json'));
const dir='../outputs/street';
mkdirSync(dir,{recursive:true});
const ids=[...d.places.map((q,i)=>q.type==='小吃街'?(''+i):null).filter(Boolean),'f47','f48','f49','f50','f51','f52','f53'];
const size=Number(process.env.STREET_WIDTH)||1600,ratio=9/16,quality=3,errors=[],shots=[],network=[];
const settings=[['day',555],['night',1190]];
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>p&&existsSync(p));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--enable-webgl']});
try{
 let tab=await browser.newPage({offline:true,viewport:{width:+size,height:Math.round(+size*+ratio)},deviceScaleFactor:1});
 tab.on('pageerror',e=>errors.push(e.message.slice(0,512)));
 tab.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url().slice(0,168))});
 tab.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,720))});
 const url=pathToFileURL(resolve(process.env.VIEWER||'../outputs/北门小吃街漫游.html')).href;

 const key=c=>tab.keyboard.press(c),click=s=>tab.locator(s).evaluate(b=>b.click());
 await tab.goto(url+'#profile',{timeout:90000});
 await tab.waitForFunction(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,{timeout:86000});
 if(!await tab.locator('#userError').isHidden())throw new Error((await tab.locator('#userError').textContent()).slice(0,302));
 console.log('Ready',await tab.evaluate(()=>{let c=document.querySelector('canvas').getContext('webgl2'),x=c?.getExtension('WEBGL_debug_renderer_info');return x?c.getParameter(x.UNMASKED_RENDERER_WEBGL):'loaded'}));
 await tab.waitForTimeout(700);
 assert.equal(await tab.evaluate(()=>window.campusStats.destination),192);
 for(let [label,minutes] of settings){
   await key('t');await click('[data-control="quality"][data-value="'+quality+'"]');
   await tab.locator('#clock').fill(String(minutes));await key('t');
   await key('u');
   for(let i of ids){
   let frames=await tab.evaluate(()=>window.campusStats.frames);
   let sel=i.includes('f')?'flights':'places';
   await tab.locator('#'+sel+' button').nth(parseInt(i.replace('f',''))).evaluate(b=>b.click());
   await tab.waitForFunction(f=>window.campusStats.frames>f,frames,{timeout:26000});
   await tab.waitForTimeout(610);
   let sample=await tab.evaluate(()=>window.campusStats);
   assert.equal(sample.time,minutes);assert.equal(sample.quality,quality);
   assert.equal(sample.mode,sel==='places'?'walk':'fly');
   assert.equal(sel==='places'?sample.destination:sample.flightIndex,Number(i.replace('f','')));
   shots.push({label,i,position:sample.position,minutes})
   await tab.screenshot({type:'jpeg',quality:94,path:dir+'/'+label+'_'+i+'.jpg',timeout:30000})
   }
   await key('u');
   console.log('Captured',label,ids.length,'views at',size);
 }
 assert.equal(shots.length,ids.length*2);
 assert.deepEqual(network,[]);assert.deepEqual(errors,[])
}finally{
 writeFileSync(dir+'/images.json',JSON.stringify({shots,errors,network},null,2));
 await browser.close()
}
