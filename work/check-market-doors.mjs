// Test the customer-facing file offline. These same captures supply the
// thumbnails of the storefront index, including the oblique corner view.
import {chromium} from 'playwright-core';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {storeWalk,previousShops} from './market-doors.js';
import {createCollision} from './collision.js';
const data=JSON.parse(readFileSync('modeldata.json'));
const shops=storeWalk(data.street),{test}=createCollision(data);
assert.equal(shops.length,84);
assert.deepEqual(shops.slice(0,22).map(q=>q.key),previousShops);
const tour=[...shops].sort((a,b)=>a.rank-b.rank);
assert.equal(tour[0].id,0);
for(const [n,q] of tour.entries()){
 assert.equal(q.next,tour[(n+1)%tour.length].id);
 assert.equal(q.prev,tour[(n+tour.length-1)%tour.length].id)
}
assert.equal(new Set(shops.map(q=>q.name)).size,shops.length);
for(const q of shops)assert(!test(q.x,q.z,.09),q.name+' blocked');
const dir='../outputs/street/stores';
mkdirSync(dir,{recursive:true});
const errors=[],network=[],shots=[];
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>p&&existsSync(p));
const browser=await chromium.launch({executablePath,headless:true,args:['--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--enable-webgl']});
try{
 const tab=await browser.newPage({offline:true,viewport:{width:1216,height:684},deviceScaleFactor:1});
 tab.on('pageerror',e=>errors.push(e.message.slice(0,400)));
 tab.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url().slice(0,180))});
 tab.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,480))});
 const url=pathToFileURL(resolve(process.env.VIEWER||'../outputs/北门小吃街漫游.html')).href;
 const key=k=>tab.keyboard.press(k);
 const snap=name=>tab.screenshot({type:'jpeg',quality:93,path:dir+'/'+name+'.jpg',timeout:30000});
 const read=()=>tab.evaluate(()=>window.campusStats);
 async function wait(i){
    await tab.waitForFunction(id=>window.campusStats?.shop===id||!document.getElementById('userError').hidden,i,{timeout:35000});
    assert(await tab.locator('#userError').isHidden(),errors.join('|'));
    await tab.waitForTimeout(330);
    const st=await read(),q=shops[i];
    assert.equal(st.mode,'walk');assert.equal(st.destination,q.place);
    assert.equal(await tab.locator('#location').textContent(),q.name);
    assert.equal(await tab.locator('#placeLabel').textContent(),'S'+String(i+1).padStart(3,'0'));
    assert(Math.hypot(st.position[0]-q.x,st.position[2]-q.z)<.01,q.name);
    assert(Math.hypot(st.orientation[0]-q.yaw,st.orientation[1]-q.pitch)<.001,q.name+' lens');
    return st
 }
 await tab.goto(url+'?shop=0#profile',{timeout:90000});
 await tab.waitForFunction(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,{timeout:95000});
 await tab.waitForTimeout(800);await wait(0);
 await key('t');await tab.locator('[data-control="quality"][data-value="3"]').evaluate(b=>b.click());
 await tab.locator('#clock').fill('555');await key('t');
 await snap('controls');
 await tab.locator('#prevStore').click();await wait(shops[0].prev);
 await tab.locator('#nextStore').click();await wait(0);
 await key('u');
 for(const [rank,q] of tour.entries()){
    const i=q.id;
    if(rank>0)await key('BracketRight');
    const st=await wait(i);assert.equal(st.time,555);
    if([14,15,21,22,25,28,32,34,35,41,45,46,47,48,49,50,51,52,53,54,55,60,63,70,71,72,73,76,80,83].includes(i)){
       await key('u');await key('h');
       await tab.waitForTimeout(125);assert((await tab.locator('#refSeen').textContent()).includes(q.note?.detail||q.name));
       assert((await tab.locator('#refLinks a').count())>0);
       if(i===28)await snap('evidence');
       await key('Escape');await key('u');await tab.waitForTimeout(220)
    }
    await snap(i);shots[i]={name:q.name,rank,place:q.place,position:st.position,view:st.orientation};
 }
 await key('u');await tab.setViewportSize({width:390,height:844});
 await tab.waitForTimeout(420);await snap('phone');
 assert(await tab.locator('#nextStore').isVisible());
 await tab.locator('#nextStore').click();await wait(0);
 await snap('phone0');
 const phoneList=[45,3,8,9,11,12,13,14,16,20,21,22,23,25,26,27,28,31,33,38,40,43,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,63,66,70,71,72,75,76,79,80,82,83];
 for(const q of tour.slice(1)){
    await key('BracketRight');await wait(q.id);
    if(phoneList.includes(q.id))await snap('phone'+q.id)
 }
 await key('BracketLeft');await wait(tour.at(-2).id);
 await tab.locator('#leaveStore').click();assert(await tab.locator('#openStore').isVisible());
 await tab.locator('#openStore').click();
 await tab.waitForFunction(()=>window.campusStats.bay>=0);
 assert.equal(await tab.locator('#nextStore').textContent(),'后一格 ›');
 await key('f');await tab.waitForFunction(()=>window.campusStats.mode==='fly'&&window.campusStats.shop===-1);
 assert(await tab.locator('#nextStore').isHidden());
 assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
 console.log('Storefronts',shots.length,'verified with keyboard and pointer. No web requests.')
}finally{
 writeFileSync('../outputs/店招视角检查.json',JSON.stringify({shots,errors,network},null,2));
 await browser.close()
}
