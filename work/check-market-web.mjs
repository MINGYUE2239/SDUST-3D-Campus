// Offline walk-through against the real web UI. Images are scene renders.
import {chromium} from 'playwright-core';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const {places,street:{subway}}=JSON.parse(readFileSync('modeldata.json','utf8'));
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl']});
const out='../outputs/street-tests',file=process.env.VIEWER||'../outputs/北门小吃街漫游.html';
mkdirSync(out,{recursive:true});
let errors=[],requests=[],tours=[];
try{
 const p=await browser.newPage({offline:true,viewport:{width:1280,height:760},deviceScaleFactor:1});
 p.on('pageerror',e=>errors.push(e.message.slice(0,500)));
 p.on('request',r=>{if(/^https?:/i.test(r.url()))requests.push(r.url().slice(0,97))});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,330))});
 const key=k=>p.keyboard.press(k),snap=async name=>{await p.screenshot({type:'jpeg',quality:93,path:out+'/'+name+'.jpg'})};
 const stats=()=>p.evaluate(()=>window.campusStats);
 await p.goto(pathToFileURL(resolve(file)).href+'#profile',{timeout:120000});
 await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,null,{timeout:90000});
 assert(await p.locator('#userError').isHidden(),errors.join('|'));
 await p.waitForTimeout(856);
 assert.equal((await stats()).destination,192);
 await snap('街口');
 console.log('Opened the stand-alone street',await p.title(),(await stats()).position);
 await key('m');await p.waitForTimeout(415);await snap('地图');
 const count=await p.locator('#places button:visible').count();
 assert.equal(count,places.filter(p=>p.type==='小吃街').length);
 assert.equal(await p.locator('#marketResults button:visible').count(),174);
 for(const [term,cam] of [['K8','K008'],['长生美食城','S044'],['K073','K073'],['蜀南人家','S064'],['S072','S072'],['恰好食光','S073'],['S084','S084']]){
    await p.locator('#search').fill(term);
    await p.waitForFunction(id=>[...document.querySelectorAll('#marketResults button:not([hidden])')].some(b=>b.dataset.code===id),cam);
    await p.locator('#search').press('Enter');
    await p.waitForFunction(id=>document.getElementById('placeLabel').textContent===id,cam);
    await p.waitForFunction(()=>window.campusStats.bay>=0);
    await key('h');await p.waitForTimeout(174);
    assert((await p.locator('#refSeen').textContent()).includes(cam));
    if(cam==='K073')await snap('查看未辨认处');
    await key('Escape');await key('m')
 }
 await p.locator('#search').fill('待核');
 await p.waitForTimeout(195);await snap('待核搜索');
 assert.equal(await p.locator('#marketResults button:visible').count(),22);
 await key('Escape');await key('h');await p.waitForTimeout(300);
 if(await p.locator('#help').isVisible()){await snap('来源');await key('Escape')}
 for(let [id,goal] of [[20,192],[21,197],[22,205],[23,211],[24,206],[25,221],[26,224],[27,226],[28,210],[29,239]]){
    await p.locator('#tourPick').click();await p.locator('#routes button').nth(id).click();
    await p.locator('#pace').selectOption('4');
    await p.waitForFunction(()=>window.campusStats.trip!==null);
    const a=await stats(),obs=[],start=Date.now();let k=0,marks=id===20?[.05,.279,.435,.566,.75,.875,.94]:id===21?[.096,.164,.224,.386,.531,.662,.733,.824,.916]:[.185,.38,.608,.815,.945];
    while(Date.now()-start<180000){
       let q=await stats();assert.equal(q.mode,'walk');assert(q.position.every(Number.isFinite));
       obs.push({t:q.travel,p:q.position,f:q.frames});
       if(!q.trip)break;
       if(q.travel>=marks[k])await snap('路线'+id+'_'+(++k));
       await p.waitForTimeout(87)
    }
    const q=await stats(),[x,y,z]=q.position;
    assert.equal(q.trip,null);assert.equal(q.destination,goal);
    assert(Math.hypot(places[goal].x-x,places[goal].z-z)<.021);
    const low=Math.min(...obs.map(a=>a.p[1])),high=Math.max(...obs.map(a=>a.p[1]));
    if(id===20)assert(Math.abs(low-(subway.bottom+1.77))<.075&&high>1.875);
    if(id>=24)assert(low>1.72&&high<2.32, 'Unexpected change of level in '+id);
    const record={id,name:a.trip,destination:goal,low,high,frames:q.frames-a.frames,samples:obs.length};
    tours.push(record);console.log('Finished',record)
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
}finally{
 writeFileSync('../outputs/小吃街网页实走.json',JSON.stringify({tours,errors,requests},null,2));
 await browser.close()
}
