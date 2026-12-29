import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {existsSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const dir='../outputs/',base=dir+'street-tests/补录';
const report={steps:[],frames:[],errors:[],network:[]},file=process.env.DETAIL||dir+'北门实景补录.html';
const config=JSON.parse(readFileSync(dir+'北门实景补录.json','utf8')),url=pathToFileURL(resolve(file)).href;
mkdirSync(base,{recursive:true});
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--disable-background-networking','--no-first-run','--enable-webgl','--enable-unsafe-swiftshader']});
try{
 const p=await browser.newPage({offline:true,viewport:{width:1536,height:940},deviceScaleFactor:1});
 p.on('request',q=>{if(/^https?:/.test(q.url()))report.network.push(q.url().slice(0,142))});
 p.on('console',q=>{if(q.type()==='error'){report.errors.push(q.text().slice(0,500));console.log('Console',report.errors.at(-1))}});
 p.on('pageerror',q=>{report.errors.push(q.message.slice(0,390));console.log('Browser',report.errors.at(-1))});
 const stats=()=>p.evaluate(()=>({...window.studyStats}));
 const state=async o=>await p.waitForFunction(obj=>window.studyStats&&Object.entries(obj).every(([k,v])=>window.studyStats[k]===v),o,{timeout:7500});
 const snap=async (id,part='#view')=>{
    const loc=part?p.locator(part):p;
    await p.waitForTimeout(119);
    await loc.screenshot({path:base+'/'+id+'.jpg',type:'jpeg',quality:93,...(part?{}:{fullPage:true})})
 };
 await p.goto(url);await state({ready:true});assert.equal(await p.locator('#switch button').count(),config.stages.length);
 for(let i=0;i<config.stages.length;i++){
    await p.locator('#switch button').nth(i).click();await state({index:i,frame:0});
    const current=config.stages[i];
    assert.equal(await p.locator('#name').textContent(),current.title);
    assert.equal(await p.locator('#links a').count(),current.ref.length);
    assert.equal(await p.locator('#shots button').count(),4);
    if(!i)await snap('桌面',null);
    for(let j=0;j<4;j++){
      await p.locator('#shots button').nth(j).click();await state({index:i,frame:j});
      const a=await stats();assert(a.active>=4&&a.free);
      report.frames.push([i,j,a.x,a.y,a.z,a.free]);await snap('R'+(4*i+j+1));
    }
    await p.locator('#shots button').first().click();await state({frame:0});
    const q=await stats();await p.locator('#light').click();await state({night:!q.night});await snap('T'+i);
    await p.locator('#walk').click();await state({walk:true});
    const a=await stats();
    await p.keyboard.down('w');await p.waitForTimeout(577);await p.keyboard.up('w');await p.waitForTimeout(77);
    const b=await stats();
    report.steps.push([a.x,a.z,b.x,b.z,b.free]);
    assert(b.walk&&b.free&&Math.hypot(a.x-b.x,a.z-b.z)>.12,'Not moving at '+i);
    await p.keyboard.press('r');await state({walk:false});
    console.log('Study',i,current.title,(await stats()).active,'meshes')
 }
 for(let width of [320,390,720,1040,1240,1700]){
   await p.setViewportSize({width,height:887});await p.waitForTimeout(108);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+'px overflow');
   if(width===390){
      for(let i=0;i<config.stages.length;i++){
        await p.locator('#switch button').nth(i).click();await state({index:i,frame:0});
        await snap('M'+i,null)
      }
      await p.locator('#walk').click();await state({walk:true});await snap('手机步行',null);
      let pos=(await stats()).z;
      const k=await p.locator('[data-v="w"]').boundingBox();await p.mouse.move(k.x+11,k.y+13);await p.mouse.down();
      await p.waitForTimeout(371);await p.mouse.up();assert((await stats()).z<pos-.084);
   }
 }
 await p.goto(url+'?view=2');await state({ready:true,index:1});
 await p.goto(url+'?view=4&lite=1');await state({ready:true,index:3,ao:false});assert.equal(await p.locator('#status').textContent(),'已定位 · S006');
 assert.equal(report.network.length+report.errors.length,0);
 console.log('Independent views',report.frames.length,report.frames.filter(q=>!q.at(-1)),report.steps.length);
}finally{await browser.close();writeFileSync(base+'/检查.json',JSON.stringify(report,null,2)+'\n')}
