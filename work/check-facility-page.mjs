import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const source=resolve(process.env.GUIDE||'../outputs/图书馆设施导览.html');
const root=pathToFileURL(source);
const out=process.env.QA_DIR||'.cache/facility-qa';
mkdirSync(out,{recursive:true});
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(x=>x&&existsSync(x));
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader']});
const errors=[],passes=[];
try{
 for(const [width,height] of [[1480,1030],[390,844],[320,701],[806,922]]){
  const touch=width<650;
  console.log("testing",width);
  const page=await browser.newPage({viewport:{width,height},offline:true,deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,460))});
  page.on('request',e=>{if(/^https?:/.test(e.url()))errors.push(e.url())});
  const click=s=>touch?page.locator(s).tap({timeout:6000}):page.locator(s).click({timeout:6000});
  const check=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Page overflow at '+width);
  const snap=n=>page.screenshot({path:out+'/gallery-'+width+n+'.jpg',quality:95,type:'jpeg'});
  await page.goto(root.href,{timeout:25000});
  await page.evaluate(()=>Promise.all(Array.from(document.images).filter(el=>el.src).slice(0,9).map(e=>{e.loading='eager';return e.decode()})));
  await check();await snap('');
  for(let i=0;i<6;i++){
    await click('#forward');await check();
    const selected=new URL(await page.getAttribute('#go','href'),root).searchParams.get('facility');
    assert(plan.amenities.find(q=>q.id===selected));
  }
  await click('#big');await click('#right');
  assert.equal(await page.getAttribute('#visit','href'),'打开校园漫游.html?facility=cab-6');
  await snap('-cab');
  await click('#close');
  await click('[data-type="全部"]');
  const ids=await page.evaluate(()=>[...document.querySelectorAll('article a')].map(a=>new URL(a.href).searchParams.get('facility')));
  assert.deepEqual(ids,plan.amenities.map(q=>q.id));
  if(width===1480)assert(await page.evaluate(async()=>{for(const e of document.querySelectorAll('article img')){e.loading='eager';await e.decode();if(e.naturalWidth<640)return false}return true}));
  for(const t of ['座椅','卫生间','设备','电梯']){
   await click('[data-n="0"]');await click('[data-type="'+t+'"]');await check();
   assert.equal(await page.locator('article').count(),plan.amenities.filter(q=>q.type===t).length)
  }
  await click('[data-type="卫生间"]');await click('[data-n="4"]');await check();await snap('-4F');
  const q=plan.amenities.find(q=>q.id==='wash-sw-4-a');
  await click('article:has(a[href$="'+q.id+'"]) button');
  await snap('-wash');
  assert.equal(await page.getAttribute('#visit','href'),'打开校园漫游.html?facility='+q.id);
  if(!process.argv.includes('--brief')&&(width===1480||width===390)){
    await click('#visit');
    // A normal share URL has no #profile and must work without telemetry.
    await page.waitForURL(u=>u.searchParams.get('facility')===q.id,{timeout:50000});
    await page.waitForFunction(()=>document.getElementById('location')?.textContent.includes('无障碍卫生间'),null,{timeout:88000});
    assert.equal(await page.locator('#location').textContent(),'4F · 无障碍卫生间');
    assert(await page.locator('#userError').isHidden());
    await page.waitForTimeout(422);
    await snap('-roam')
  }
  await page.close();passes.push(width);
  console.log('guide',width,ids.length,'passes')
 }
 assert.deepEqual(errors,[]);
}finally{
  write(out+'/guide-check.json',JSON.stringify({passes,errors},null,2));
  await browser.close()
}
