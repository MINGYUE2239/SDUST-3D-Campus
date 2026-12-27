import {chromium} from 'playwright-core';
import {writeFileSync as write,readFileSync as read,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
const {spots}=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(s=>s&&existsSync(s));
const home=pathToFileURL(resolve(process.env.GALLERY||'../outputs/图书馆导览.html')).href;
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-webgl','--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader']});
const info={sizes:[],counts:[],errors:[],external:[],links:[],previews:[],textures:0};
try{
 const p=await browser.newPage({viewport:{width:1520,height:1040},offline:true}),one=s=>p.locator(s),tap=s=>one(s).click({timeout:5500});
 p.on('pageerror',e=>info.errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')info.errors.push(m.text().slice(0,238))});
 p.on('request',r=>{if(/^https?:/.test(r.url()))info.external.push(r.url())});
 await p.goto(home);
 await p.waitForFunction(()=>document.querySelectorAll('.card').length>1,null,{timeout:6500});
 const urls=await p.evaluate(async()=>{
    const tiles=[...document.querySelectorAll('.card')];
    await Promise.all([...document.images].filter(img=>img.src).map(img=>{img.loading='eager';return img.decode()}));
    return tiles.map(a=>[a.querySelector('a').href,a.querySelector('h3').textContent,a.querySelector('img').naturalWidth])
 });
 assert.equal(urls.length,spots.length);
 for(const [i,q] of spots.entries()){
   const [a,name,w]=urls[i],target=new URL(a);
   assert(existsSync(fileURLToPath(target)));assert.equal(target.searchParams.get('room'),q.id);
   assert.equal(name,q.name);assert(w>=950);info.links.push(q.id);
 }
 const other=await p.evaluate(()=>Array.from(document.querySelectorAll('footer a,header a'),e=>e.href));
 for(const a of other)if(a.startsWith('file:'))assert(existsSync(fileURLToPath(a)),a);
 const snap=name=>p.screenshot({path:'../outputs/'+name+'.jpg',type:'jpeg',quality:94});
 await snap('馆内导览预览');
 for(let j=0;j<6;j++){info.previews.push(await one('#lead').getAttribute('href'));await tap('#next')}
 assert.equal(new Set(info.previews).size,6);
 await tap('#previous');await tap('#next');
 for(let f=1;f<=8;f++){
   await tap('[data-f="'+f+'"]');const items=await one('.card:visible').count();
   assert.equal(items,spots.filter(s=>s.f===f).length);info.counts.push(items);
 }
 info.floorPlans=[];
 for(const width of [1280,934,768,390,320]){
   await p.setViewportSize({width,height:960});
   const samples=await p.evaluate(async()=>{
     const $=id=>document.getElementById(id),seen=new Set();
     $('locator').open=true;
     for(let f=1;f<=8;f++){
       document.querySelector('[data-f="'+f+'"]').click();
       await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
       const pins=[...document.querySelectorAll('[data-pin]')],used=[],area=$('locPlot').getBoundingClientRect();
       if(!area.height||document.documentElement.scrollWidth>innerWidth)throw Error('Floor overflow '+f);
       for(const el of pins){
         const id=el.dataset.pin;el.click();
         const r=el.getBoundingClientRect();
         if(r.left<area.left-.5||r.right>area.right+.5||r.top<area.top-.5||r.bottom>area.bottom+.5)throw Error('Pin outside '+id);
         if(used.some(o=>Math.hypot(r.left-o.left,r.top-o.top)<r.width+1))throw Error('Pin overlap '+id);
         used.push(r);
         const list=document.querySelector('[data-loc="'+id+'"]'),row=document.querySelector('[data-room="'+id+'"] a');
         if(!row||list.getAttribute('aria-pressed')!=='true'||$('locWalk').href!==row.href||$('locImg').src!==row.querySelector('img').src)throw Error('Locator mismatch '+id);
         seen.add(id)
       }
     }
     return seen.size
   });
   assert.equal(samples,spots.length);info.floorPlans.push({width,samples});
   if(width===1280){
     for(let j=1;j<=8;j++){
       await tap('[data-f="'+j+'"]');
       await one('#locImg').evaluate(e=>e.decode());
       await one('#locator').screenshot({path:'../outputs/hall-maps/'+j+'F.png'})
     }
   }
   if(width===1280||width===390){
     await tap('[data-f="2"]');
     await one('#locImg').evaluate(e=>e.decode());
     await one('#locator').screenshot({path:'../outputs/'+(width===1280?'图书馆二层位置图':'手机楼层位置图')+'.png'});
     await tap('[data-loc="share"]');await tap('#locCompare');
     assert.equal(await one('#label').textContent(),'悦享空间');
     await tap('#close');await one('dialog').waitFor({state:'hidden'})
   }
 }
 await tap('[data-f="0"]');
 for(const [term,n] of [['报告厅',4],['闸机',1],['木楼梯',2],['I013',1],['摄影展廊',1],['外文图书',1],['找不到的地方',0]]){
   await one('#term').fill(term);assert.equal(await one('.card:visible').count(),n,term);
   if(term==='木楼梯')assert.deepEqual(await p.locator('.card:visible').evaluateAll(v=>v.map(el=>el.dataset.room).sort()),['eaststair','woodstair']);
   if(term==='I013')assert.equal(await one('.card:visible').getAttribute('data-room'),'atrium')
 }
 await tap('#clear');
 // Exercise the actual embedded images and independent comparison geometry.
 const book=JSON.parse(read('.cache/plates.json'));
 info.plates=await p.evaluate(async()=>{
   const output=[],get=id=>document.getElementById(id);
   for(const card of document.querySelectorAll('.card')){
     card.querySelector('.compare').click();
     const d=get('dialog'),img=get('model');
     await img.decode();
     if(!get('seen').textContent||!get('limits').textContent||!get('refs').children.length)throw Error('Missing evidence '+card.dataset.room);
     if(!get('proof').hidden&&get('plot').hidden){
       const ratio=img.naturalWidth/img.naturalHeight;
       if(Math.abs(ratio-(card.dataset.room==='atrium'?2/3:1.5))>.002)throw Error('Invalid documentary framing');
       get('ordinary').click();await img.decode();
       if(img.naturalWidth/img.naturalHeight!==1.6)throw Error('Alternate lens did not release');
     }else if(!get('proof').hidden){
       get('plot').click();
       const item={id:card.dataset.room,w:img.naturalWidth,h:img.naturalHeight,points:get('marks').children.length,
         held:get('marks').querySelectorAll('[stroke-dasharray]').length};
       if(!get('reverse').hidden){
         get('reverse').click();await img.decode();
         if(img.naturalWidth/img.naturalHeight!==1.5||!get('marks').hasAttribute('hidden'))throw Error(item.id+' reverse framing');
         item.reverse=true;
         get('fitted').click();await img.decode();
         if(img.naturalWidth*3!==img.naturalHeight*4)throw Error(item.id+' return to plate');
       }
       get('ordinary').click();await img.decode();
       if(!get('marks').hasAttribute('hidden')||img.naturalWidth/img.naturalHeight!==1.6)throw Error(item.id+' ordinary framing');
       output.push(item)
     }
     await new Promise(done=>{d.addEventListener('close',done,{once:true});d.close()});
   }
   return output
 });
 assert.equal(info.plates.length,44);
 assert.deepEqual(info.plates.filter(q=>q.reverse).map(q=>q.id).sort(),['service','westgate','woodstair']);
 for(const v of info.plates){
   const marks=book.find(q=>q.id===v.id).marks;
   assert.equal(v.points,marks.length);assert.equal(v.held,marks.filter(a=>a.hold).length);
   assert.equal(v.w*3,v.h*4)
 }
 for(const ww of [1536,962,820,650,520,390,360,320]){
   await p.setViewportSize({width:ww,height:ww<600?844:940});
   await p.evaluate(()=>window.scrollTo(0,0));
   if(ww===390)await snap('手机馆内导览');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),ww+' overflow');
   await tap('[data-room="atrium"] .compare');
   assert.equal(await one('#label').textContent(),'中庭服务台');
   assert(await one('#port').getAttribute('href').then(a=>a.endsWith('?room=atrium')));
   assert(await p.evaluate(()=>{let d=document.querySelector('dialog');return d.scrollWidth<=d.clientWidth+1}),ww+' compare overflow');
   if(ww===1536||ww===390){
     await one('#pick').setInputFiles(resolve((process.env.HALL_DIR||'../outputs/hall-shots')+'/lightwell.jpg'));
     await p.waitForFunction(()=>document.querySelector('#snapshot').classList.contains('ready'),null,{timeout:5500});
     await one('#divider').fill('33');await one('#zoom').fill('131');
     const r=await one('#snapshot').boundingBox();
     await p.mouse.move(r.x+r.width*.4,r.y+r.height*.4);await p.mouse.down();
     await p.mouse.move(r.x+r.width*.48,r.y+r.height*.5,{steps:3});await p.mouse.up();
     assert(await p.evaluate(()=>{const style=document.getElementById('photo').style;return style.transform.includes('scale(1.31)')&&!style.transform.startsWith('translate(0%')}));
     if(ww===1536)await snap('室内比对功能检查');
     await tap('#restore');assert.equal(await one('#zoom').inputValue(),'100');
     await tap('#drop');assert(await one('#mask').isHidden())
   }
   await p.keyboard.press('Escape');await one('dialog').waitFor({state:'hidden'});
   await tap('[data-room="e8"] .compare');
   await tap('#plot');
   assert(await one('#legend').isVisible());
   assert(await p.evaluate(()=>{const d=document.querySelector('dialog'),r=document.querySelector('#snapshot').getBoundingClientRect();return d.scrollWidth<=d.clientWidth+1&&Math.abs(r.width/r.height-4/3)<.012}),ww+' plate overflow');
   if(ww===1536||ww===390)await snap(ww===1536?'馆内取景核对':'手机取景核对');
   await tap('#ordinary');
   assert(await one('#marks').isHidden());
   if(ww===1536||ww===390){
     await one('#pick').setInputFiles(resolve((process.env.PLATE_DIR||'../outputs/hall-aligned')+'/e8.jpg'));
     await p.waitForFunction(()=>document.querySelector('#snapshot').classList.contains('ready'));
     assert(await one('#snapshot').evaluate(el=>el.classList.contains('framed')));
     assert(await one('#marks').isHidden());
     await tap('#drop');assert(await one('#ordinary').isVisible())
   }
   await tap('#close');await one('dialog').waitFor({state:'hidden'});
   info.sizes.push(ww)
 }
 await p.setViewportSize({width:1366,height:770});
 await tap('[data-f="4"]');assert.equal(await one('.card:visible').count(),4);
 await tap('[data-room="academy"] a');
 await p.waitForURL(/room=academy/,{timeout:50000});
 const dest=new URL(p.url());dest.hash='profile';
 await p.goto(dest.href,{timeout:70000});await p.reload({timeout:85000});
 await p.waitForFunction(()=>window.campusStats?.frames>0,null,{timeout:85000});
 const v=await p.evaluate(()=>window.campusStats);
 assert.equal(v.hall.f,4);assert.equal(v.hall.room,'山科书院');
 info.opened=v.hall.room;
 assert.deepEqual(info.errors,[]);assert.deepEqual(info.external,[]);
 console.log('Verified',info.links.length,'links',info.counts,'and responsive layout at',info.sizes,'with actual walk into',info.opened)
}finally{write('../outputs/馆内导览检查.json',JSON.stringify(info,null,2));await browser.close()}
