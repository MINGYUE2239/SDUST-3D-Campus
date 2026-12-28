import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const guide=pathToFileURL(resolve(process.env.GUIDE||'../outputs/小吃街导览.html')).href;
const out='../outputs/street-tests';
mkdirSync(out,{recursive:true});
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const b=await chromium.launch({executablePath:exe,headless:true,args:['--disable-background-networking','--no-first-run','--enable-webgl']});
const report={views:[],walks:[],shops:[],layouts:[],errors:[],network:[]};
try{
 const p=await b.newPage({offline:true,viewport:{width:1440,height:969},deviceScaleFactor:1});
 const one=s=>p.locator(s),shot=async name=>p.screenshot({type:'jpeg',quality:93,path:out+'/'+name+'.jpg',fullPage:true});
 p.on('pageerror',e=>report.errors.push(e.message.slice(0,512)));
 p.on('console',e=>{if(e.type()==='error')report.errors.push(e.text().slice(0,512))});
 p.on('request',r=>{if(/^https?:/i.test(r.url()))report.network.push(r.url().slice(0,191))});
 await p.goto(guide);
 await p.waitForFunction(()=>document.getElementById('sun').naturalWidth>0,null,{timeout:5000});
 await shot('导览');
 const rect=await one('#hero').boundingBox();
 await p.mouse.move(rect.x+rect.width*.62,rect.y+rect.height*.5);
 await p.mouse.down();await p.mouse.move(rect.x+rect.width*.285,rect.y+rect.height*.5,{steps:10});await p.mouse.up();
 assert(Math.abs(+(await one('#drag').inputValue())-28)<2);
 const urls=new Set(),n=await one('#list button').count();
 assert.equal(n,19);
 for(let i=0;i<n;i++){
   await one('#list button').nth(i).click();
   const name=await one('#title').innerText();
   assert((await one('#observed').innerText()).length>11);
   assert((await one('#refs a').count())>=2);
   for(let x of [100,0]){
     await one('[data-x="'+x+'"]').click();
     await p.evaluate(async()=>Promise.all(['sun','dark'].map(id=>document.getElementById(id).decode())));
     const u=new URL(await one('#start').evaluate(n=>n.href));
     assert(existsSync(new URL(u.origin==='null'?u.href:guide)));assert.equal(u.searchParams.get('time'),x?null:'night');
     urls.add(u.href)
   }
   report.views.push(name)
 }
 assert.equal(urls.size,38);
 await one('[data-x="62"]').click();
 for(let button of await one('#paths a').all()){
    report.walks.push(await button.getAttribute('href'))
 }
 assert.deepEqual(report.walks.map(s=>s.split('?')[1]),['walk=20','walk=21','walk=22']);
 await one('button[data-tab="plan"]').click();for(let i=0;i<16;i++){
    await one('#minimap [data-n="'+i+'"]').click({timeout:2500});
    assert.equal(await one('#title').innerText(),report.views[i])
 }
 await one('#minimap [data-n="2"]').click();
 assert.equal(await one('#title').innerText(),report.views[2]);
 await p.evaluate(()=>scrollTo(0,0));await shot('导览方位');
 await one('#next').click();assert.equal(await one('#title').innerText(),report.views[3]);await one('#previous').click();
 await one('button[data-tab="shops"]').click();
 const shops=one('#shops a');
 assert.equal(await shops.count(),22);
 await p.evaluate(async()=>Promise.all([...document.querySelectorAll('#shops img')].map(img=>img.decode())));
 for(const x of [0,100,62]){
   await one('[data-x="'+x+'"]').click();
   for(let i=0;i<22;i++){
     const u=new URL(await shops.nth(i).evaluate(a=>a.href));
     assert(existsSync(u));assert.equal(u.searchParams.get('shop'),String(i));
     assert.equal(u.searchParams.get('time'),x?null:'night');
     if(x===62)report.shops.push(await shops.nth(i).textContent())
   }
 }
 assert.equal(new Set(report.shops).size,22);
 await p.evaluate(()=>scrollTo(0,0));await shot('导览店招');
 for(let w of [320,360,390,430,768,959,960,1024,1190,1280,1536,1880]){
   await p.setViewportSize({width:w,height:w<600?844:885});
   for(let tab of ['list','plan','shops']){
     await one('button[data-tab="'+tab+'"]').click();
     await p.evaluate(()=>scrollTo(0,0));
     const layout=await p.evaluate(t=>{
       const dims=['main','.stage','#hero','#start',t==='list'?'#list':t==='plan'?'#minimap':'#shops','#notes'].map(sel=>{
          const obj=document.querySelector(sel),rect=obj.getBoundingClientRect();
          return rect.width>80&&rect.height>20&&rect.left>=0&&rect.right<=innerWidth+1
       });
       return document.documentElement.scrollWidth<=innerWidth&&dims.every(Boolean)
     },tab);
     report.layouts.push([w,tab,layout]);
     if(w===390)await shot('导览手机'+tab);
     assert(layout,[w,tab].join('/'))
   }
 }
 if(!process.env.FAST){
   await p.setViewportSize({width:390,height:844});
   await one('button[data-tab="list"]').click();await one('#list button').filter({hasText:'正新鸡排'}).click();
   await one('[data-x="0"]').click();
   await one('#start').evaluate(a=>a.hash='profile');
   await one('#start').click({timeout:95000});
   console.log('Followed night link',p.url().split('/').at(-1).slice(-56));
   await p.waitForFunction(()=>window.campusStats?.frames>0||document.querySelector('#userError')?.hidden===false,null,{timeout:95000});
   if(!await one('#userError').isHidden())throw Error((await one('#userError').textContent()).slice(0,220));
   console.log('Started the mobile sized walk');
   const q=await p.evaluate(()=>window.campusStats);
   assert.equal(q.destination,197);assert.equal(q.time,1190);
   await p.waitForTimeout(750);await shot('手机夜景');
   await one('#miniWrap').click({timeout:6000});await p.waitForTimeout(370);await shot('手机街区地图');
   let count=await one('#places button:visible').count();assert.equal(count,16);
   await one('#search').fill('品奈');assert.equal(await one('#places button:visible').count(),1);
   await one('#places button:visible').click();
   await p.waitForFunction(()=>window.campusStats.destination===204);
   await p.waitForTimeout(371);await shot('手机查找');
   report.testOpened=[197,204];
   await p.goto(guide);await one('button[data-tab="shops"]').click();
   await one('[data-x="0"]').click();
   const link=one('#shops a').filter({hasText:'品奈眼镜'});
   await link.evaluate(a=>a.hash='profile');await link.click({timeout:95000});
   await p.waitForFunction(()=>window.campusStats?.shop===12,null,{timeout:95000});
   assert.equal(await one('#location').textContent(),'品奈眼镜');
   assert.equal(await p.evaluate(()=>window.campusStats.time),1190);
   await p.waitForTimeout(710);await shot('手机店招');
   report.shopOpened=12;
 }
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.network,[]);
 console.log('Walks',report.walks.length,'links',urls.size,'store links',report.shops.length,'layouts',report.layouts.length)
}finally{
 writeFileSync('../outputs/小吃街导览检查.json',JSON.stringify(report,null,2));
 await b.close()
}
