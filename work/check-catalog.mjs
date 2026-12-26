// Exercise links in the actual file:// directory that a user will open.
import {chromium} from 'playwright-core';
import {writeFileSync,readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {views} from './airspace.js';
const {places}=JSON.parse(readFileSync('modeldata.json'));
const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(s=>s&&existsSync(s));
const home=pathToFileURL(resolve(process.env.CATALOG||'../outputs/校园图册.html')).href;
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-webgl','--no-first-run','--disable-background-networking']});
const result={widths:[],errors:[],external:[],links:0,opens:[],filters:[]};
try{
 const p=await browser.newPage({viewport:{width:1488,height:977},offline:true}),one=s=>p.locator(s);
 p.on('pageerror',e=>result.errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')result.errors.push(m.text().slice(0,238))});
 p.on('request',r=>{if(/^https?:/.test(r.url()))result.external.push(r.url())});
 await p.goto(home);
 await p.waitForFunction(()=>document.querySelectorAll('.tile').length>1);
 const urls=await p.evaluate(async()=>{
    const tiles=[...document.querySelectorAll('.tile')];
    for(const s of document.images)if(s.src)s.loading='eager';
    await Promise.all([...document.images].filter(im=>im.src).map(im=>im.decode()));
    return tiles.map(a=>[a.querySelector('.image').href,a.querySelector('.name').textContent,a.querySelector('.name').href])
 });
 assert.equal(urls.length,places.length+views.length);
 assert.equal(new Set(urls.map(a=>a[0])).size,urls.length);
 for(let [i,[url,label,other]] of urls.entries()){
   const loc=new URL(url),ground=i<places.length,n=ground?i:i-places.length;
   assert.equal(url,other);assert(existsSync(fileURLToPath(loc)));
   assert.equal(loc.search,(ground?'?place=':'?flight=')+n);
   assert.equal(label,(ground?places:views)[n].name);result.links++
 }
 for(const id of ['#compare','#lowerCompare','#library']){
   const address=await one(id).evaluate(a=>a.href);
   assert(address&&existsSync(fileURLToPath(address)),id+' points to missing file');
 }
 await p.screenshot({path:'../outputs/图册预览.jpg',quality:92,type:'jpeg'});
 for(const [width,height] of [[360,780],[390,844],[810,444],[1152,810],[1488,977]]){
    await p.setViewportSize({width,height});
    await p.waitForTimeout(90);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
      [...document.querySelectorAll('.tile')].every(q=>q.getBoundingClientRect().right<=innerWidth+1)));
    if(width===390)await p.screenshot({path:'../outputs/手机图册.jpg',quality:92,type:'jpeg'});
    await one('.tile button').first().click();
    assert(await one('#details').isVisible());
    assert(await one('#links a').count()>=2);
    assert(await one('#details').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
    await p.keyboard.press('Escape');result.widths.push(width)
 }
 for(const [k,n] of [['J5','J5 逸夫教学楼'],['逸夫讲堂','J5 逸夫教学楼'],['两仪','乾坤两仪'],['S2','S2 蓝顶实验楼'],['Ａ１３','GA13'],['日晷','日晷'],['图书馆','图书信息中心']]){
    await one('#query').fill(k);const list=await one('.tile .name').allTextContents();
    assert(list.includes(n),k+' '+list.join(','));
    result.filters.push({k,matches:list.length})
 }
 await one('#query').fill('unmatched42');assert(await one('#empty').isVisible());await one('#reset').click();
 const nav=one('#bar button');
 await nav.nth(2).click();assert.equal(await one('.tile').count(),views.length);
 await nav.nth(1).click();assert.equal(await one('.tile').count(),places.length);
 await nav.nth(3).click();assert(await one('.tile').count()>=45);
 await nav.first().click();assert.equal(await one('.tile').count(),urls.length);
 if(!process.argv.includes('--links-only')){
   for(const i of [43,95,places.length+22]){
     const [link,name]=urls[i];
     await p.goto(link+'#profile');
     await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,null,{timeout:90000});
     assert(!await one('#userError').isVisible());
     const q=await p.evaluate(()=>window.campusStats);
     assert.equal(await one('#location').textContent(),name);
     assert.equal(i<places.length?q.destination:q.flightIndex,i<places.length?i:i-places.length);
     result.opens.push({name,mode:q.mode,position:q.position})
   }
 }
 assert.deepEqual(result.errors,[]);assert.deepEqual(result.external,[]);
 console.log(JSON.stringify(result))
}finally{
 writeFileSync(process.env.CATALOG_REPORT||'../outputs/图册检查.json',JSON.stringify(result,null,2));await browser.close()
}
