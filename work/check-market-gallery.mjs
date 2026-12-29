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
 assert.equal(n,55);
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
 assert.equal(urls.size,110);
 await one('[data-x="62"]').click();
 for(let button of await one('#paths a').all()){
    report.walks.push(await button.getAttribute('href'))
 }
 assert.deepEqual(report.walks.map(s=>s.split('?')[1]),['walk=20','walk=21','walk=22','walk=23','walk=24','walk=25','walk=26','walk=27','walk=28','walk=29']);
 await one('button[data-tab="plan"]').click();
 const pins=await one('#minimap .marker').evaluateAll(nodes=>nodes.map(n=>{const c=n.querySelector("circle");return [+c.getAttribute("cx"),+c.getAttribute("cy"),+c.getAttribute("r")]}));
 assert.equal(pins.length,48);
 for(let i=0;i<pins.length;i++)for(let j=0;j<i;j++){
    const [x,y,r]=pins[i],[u,v,s]=pins[j];
    assert(Math.hypot(x-u,y-v)>=r+s,'Touch targets overlap at '+i+' / '+j);
 }
 for(let i=0;i<48;i++){
    await one('#minimap [data-n="'+i+'"]').click({timeout:2500});
    assert.equal(await one('#title').innerText(),report.views[i])
 }
 await one('#expand').click();assert(await one('#large').isVisible());
 await one('#minimap [data-n="2"]').click();assert.equal(await one('#pinName').innerText(),report.views[2]);
 await one('#closePlan').click();await one('#plan #minimap').waitFor({state:'visible'});
 assert.equal(await one('#fitBody tr').count(),34);
 assert.equal(await one('#details').getAttribute('href'),'北门实景补录.html');
 assert(existsSync(new URL('北门实景补录.html',guide)),'Missing linked study viewer');
 await one('#minimap [data-n="2"]').click();
 assert.equal(await one('#title').innerText(),report.views[2]);
 await p.evaluate(()=>scrollTo(0,0));await shot('导览方位');
 await one('#next').click();assert.equal(await one('#title').innerText(),report.views[3]);await one('#previous').click();
 await one('button[data-tab="shops"]').click();
 const shops=one('#shops a');
 assert.equal(await shops.count(),174);
 // Scroll the actual thumbnail rail. Offscreen lazy images never begin
 // decoding until their rows approach the scrollport.
 const thumbnails=await p.evaluate(async()=>{
   const images=[...document.querySelectorAll('#shops img')];
   for(let i=0;i<images.length;i+=6){
     const batch=images.slice(i,i+6);
     batch.at(-1).scrollIntoView({block:'center',behavior:'instant'});
     await Promise.race([Promise.all(batch.map(img=>img.decode())),new Promise((_,fail)=>setTimeout(()=>fail(Error('Image near '+i+' did not decode')),8000))]);
   }
   document.getElementById('shops').scrollTop=0;
   return images.filter(img=>img.naturalWidth>0).length
 });
 assert.equal(thumbnails,174);
 console.log('Verified offline thumbnails',thumbnails);
 for(const x of [0,100,62]){
   await one('[data-x="'+x+'"]').click();
   for(let i=0;i<174;i++){
     const u=new URL(await shops.nth(i).evaluate(a=>a.href));
     assert(existsSync(u));const loc=await shops.nth(i).getAttribute('data-link');assert.equal(u.search.slice(1).split('&')[0],loc);
     assert.equal(u.searchParams.get('time'),x?null:'night');
     if(x===62)report.shops.push(await shops.nth(i).textContent())
   }
 }
 assert.equal(new Set(report.shops).size,174);
 const perm=await shops.evaluateAll(as=>as.filter(a=>!a.dataset.id.startsWith('K')).map(a=>Number(a.dataset.id)).sort((a,b)=>a-b));
 assert.deepEqual(perm,Array.from({length:84},(_,k)=>k));
 await one('#shopFind').fill('品奈');
 assert.equal(await one('#shops a:visible').count(),1);
 assert.equal(await one('#shops a:visible').getAttribute('data-id'),'12');
 await one('#shopFind').fill('八号楼西墙');
 assert.equal(await one('#shops a:visible').count(),8);
 await one('#shopFind').fill('无此记录');
 assert(await one('#emptyShop').isVisible());
 await one('#shopFind').fill('');
 assert.equal(await one('#shops a:visible').count(),174);
 assert.equal(await one('#whichRow option').count(),31);
 await one('#whichShop').selectOption('5');
 assert(await one('#workroom').isVisible());
 assert.equal(await one('#workroom').getAttribute('href'),'北门实景补录.html?view=4');
 await one('#whichShop').selectOption('28');
 assert(await one('#workroom').isHidden());
 for(const x of [0,100,62]){
    await one('[data-x="'+x+'"]').click();
    const link=new URL(await one('#thisDoor').evaluate(a=>a.href));
    assert.equal(link.searchParams.get('time'),x?null:'night');
    assert.equal(link.searchParams.get('shop'),'28');
 }
 await one('#rightUnit').click();assert.equal(await one('#whichShop').inputValue(),'29');
 await one('#strip button').nth(4).click();assert.equal(await one('#whichShop').inputValue(),'K084');
 await one('#leftUnit').click();assert.equal(await one('#whichShop').inputValue(),'31');
 await one('#whichShop').selectOption('28');
 const units=await p.evaluate(async()=>{
   const out=[];
   for(let k=0;k<174;k++){
     const val=id=>document.getElementById(id);
     const u=new URL(val('thisDoor').href),im=val('referenceRender');
     await im.decode();
     const audit=new URL(val('thisRow').href);
     out.push({pos:val('sceneCap').textContent,id:val('whichShop').value,target:u.search.slice(1),
       bay:audit.searchParams.get('bay'),width:im.naturalWidth,lens:val('camCap').textContent.split(' · ')[0],
       anchor:val('checkName').textContent,links:[...val('refForShop').children].map(a=>a.href),
       count:val('strip').querySelectorAll('.active').length});
     val('rightUnit').click()
   }
   return out
 });
 assert.equal(new Set(units.map(a=>a.pos)).size,174);
 assert.equal(units.filter(a=>!a.id.startsWith('K')).length,84);
 assert.equal(await one('#whichShop').inputValue(),'28');
 for(const u of units){
    assert(u.count===1&&u.links.length&&u.links.every(l=>l.startsWith('https://')),u.pos);
    assert.equal(u.target,!u.id.startsWith('K')?'shop='+u.id:'bay='+u.bay);
    assert(u.lens.startsWith(!u.id.startsWith('K')?'S':'K'),u.pos);
    assert(u.width>=830,u.pos)
 }
 report.slots=units.length;
 assert.equal(new Set(units.map(u=>u.bay)).size,174);
 assert.equal(new Set(units.map(u=>u.lens)).size,174);
 for(let [tag,n]of [['招牌可辨',48],['只见外形',6],['局部可辨',8],['校正空间',4],['待核',22],['全部',88]]){
    const filter=one('#recheckTypes button[data-tag="'+tag+'"]');
    await filter.click();assert.equal(await one('#traceGrid button').count(),n);
    const trace=await one('#traceGrid button').first().getAttribute('data-cam');
    await one('#traceGrid button').first().click();
    assert.equal(await one('#whichShop').inputValue(),trace);
    assert.equal(await one('#traceGrid button[aria-pressed=true]').count(),1);
    if(tag!=='全部')assert.equal(await one('#tag').innerText(),tag);
    assert.equal(await one('#traceGrid img').count(),n);
    await one('#traceGrid img').evaluateAll(imgs=>Promise.all(imgs.map(im=>im.decode())));
    assert(await one('#traceStep').isVisible());
    await one('#prevTrace').click();
    assert.equal(await one('#whichShop').inputValue(),await one('#traceGrid button').last().getAttribute('data-cam'));
    await one('#nextTrace').click();
    assert.equal(await one('#whichShop').inputValue(),trace);
    await one('#backTrace').click();
    assert.equal(await p.evaluate(()=>document.activeElement.dataset.cam),trace);
    if(tag==='全部'){
      await one('#miniMode').click();assert(await one('#traceGrid button img').first().isHidden());
      await one('#miniMode').click();assert(await one('#traceGrid button img').first().isVisible());
      await one('#recheck').screenshot({path:out+'/原88处图卡.jpg',type:'jpeg',quality:95})
    }
 }
 await one('#recheckTypes button[data-tag="全部"]').click();
 await one('#pending summary').click();
 assert.equal(await one('#gapRows button').count(),15);
 await one('#pending').screenshot({path:out+'/待核清单.jpg',type:'jpeg',quality:94});
 await one('#gapRows button').first().click();
 assert(await one('#thisRow').isHidden());
 assert.equal(await one('#whichRow').inputValue(),'横街公寓侧');
 await one('#referenceRender').evaluate(img=>img.decode());
 await one('#review').screenshot({path:out+'/待核点.jpg',type:'jpeg',quality:93});
 const audit=await p.evaluate(()=>{
   const el=id=>document.getElementById(id);
   const results=[];
   for(let i=0;i<37;i++){
     results.push([el('tag').textContent,el('thisDoor').search]);
     el('nextGap').click()
   }
   return results
 });
 assert.equal(new Set(audit.map(v=>v[1])).size,36);
 assert(audit.every(([tag,search])=>['待核','只见外形','局部可辨'].includes(tag)&&/^\?bay=\d+$/.test(search)));
 assert.deepEqual(audit[0],audit.at(-1));
 report.missing=audit.length-1;
 await one('#whichShop').selectOption('28');
 await one('#referenceRender').evaluate(img=>img.decode());
 await one('#review').screenshot({path:out+'/逐店核对.jpg',type:'jpeg',quality:93});
 await one('[data-m="wide"]').click();
 assert.equal(await one('#unitMap [role="button"]').count(),174);
 await one('#unitMap').evaluate(s=>s.scrollIntoView({block:'center'}));
 const hit=await p.evaluate(()=>{
   const cells=[...document.querySelectorAll('#unitMap g[role=button]')];
   return cells.filter(g=>{
      const {x,y,width,height}=g.querySelector('polygon').getBoundingClientRect();
      const chosen=document.elementFromPoint(x+width*.5,y+height*.5);
      return !chosen||chosen.closest('g')!==g;
   }).map(o=>o.getAttribute('aria-label'))
 });
 assert.deepEqual(hit,[]);
 await one('#review').screenshot({path:out+'/全街位置.jpg',type:'jpeg',quality:95});
 await one('#unitMap g[aria-label*="孔酥生"]').click();
 assert.equal(await one('#whichShop').inputValue(),'22');
 await one('[data-m="near"]').click();
 await one('#review').screenshot({path:out+'/相邻门面.jpg',type:'jpeg',quality:95});
 await one('#unitMap g[aria-label*="TATA"]').click();
 assert.equal(await one('#whichShop').inputValue(),'23');
 await one('#strip button').nth(2).click();
 assert.equal(await one('#whichShop').inputValue(),'K009');
 await one('#unitMap g[aria-label*="蜜雪冰城"]').press('Enter');
 assert.equal(await one('#whichShop').inputValue(),'9');
 assert.equal(await one('#unitMap [aria-pressed=true]').count(),1);
 await one('#whichShop').selectOption('28');
 await one('[data-m="photo"]').click();
 report.interactiveMap=174;
 await p.evaluate(()=>scrollTo(0,0));await shot('导览店招');
 for(let w of [320,360,390,430,768,959,960,1024,1190,1280,1536,1880]){
   await p.setViewportSize({width:w,height:w<600?844:885});
   for(let tab of ['list','plan','shops']){
     await one('button[data-tab="'+tab+'"]').click();
     await p.evaluate(()=>scrollTo(0,0));
     const layout=await p.evaluate(t=>{
       const dims=['main','.stage','#hero','#start','#review','#referenceRender','#strip','#checkName',t==='list'?'#list':t==='plan'?'#minimap':'#shops','#notes'].map(sel=>{
          const obj=document.querySelector(sel),rect=obj.getBoundingClientRect();
          return rect.width>80&&rect.height>20&&rect.left>=0&&rect.right<=innerWidth+1
       });
       return document.documentElement.scrollWidth<=innerWidth&&dims.every(Boolean)
     },tab);
     report.layouts.push([w,tab,layout]);
     if(w===390)await shot('导览手机'+tab);
     if(tab==='shops'){
       await one('[data-m="near"]').click();
       assert(await one('#unitMap').isVisible());
       assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
       if(w===390)await one('#review').screenshot({path:out+'/手机相邻.jpg',type:'jpeg',quality:93});
       await one('[data-m="photo"]').click();
       await one('#pending summary').click();
       assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
       if(w===390)await one('#pending').screenshot({path:out+'/手机待核.jpg',type:'jpeg',quality:93});
       await one('#pending summary').click()
     }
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
   let count=await one('#places button:visible').count();assert.equal(count,48);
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
   await p.goto(guide+'?bay=74#review');
   assert.equal(await one('#checkName').textContent(),'双面空铺侧面');
   await one('[data-x="0"]').click();
   await one('#thisDoor').evaluate(a=>a.hash='profile');
   await one('#thisDoor').click({timeout:93000});
   await p.waitForFunction(()=>window.campusStats?.bay===74,null,{timeout:95000});
   assert.equal(await one('#location').textContent(),'双面空铺侧面');
   assert.equal(await p.evaluate(()=>window.campusStats.time),1190);
   await one('#nextStore').click();
   await p.waitForFunction(()=>window.campusStats?.bay===75);
   assert.equal(await one('#location').textContent(),'美甲（残字）');
   report.bayOpened=[74,75];
 }
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.network,[]);
 console.log('Walks',report.walks.length,'links',urls.size,'store links',report.shops.length,'layouts',report.layouts.length)
}finally{
 writeFileSync('../outputs/小吃街导览检查.json',JSON.stringify(report,null,2));
 await b.close()
}
