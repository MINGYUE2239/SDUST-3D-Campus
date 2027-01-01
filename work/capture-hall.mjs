// Export the interactive camera poses via a real WebGL session, offline.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {studyViews} from './hall-study-views.js';
import {detailFor,detailFrame} from './hall-details.js';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&existsSync(f));
const equipment=process.argv.includes('--facilities'),walls=process.argv.includes('--walls'),study=process.argv.includes('--structure')&&!walls,
  plate=process.argv.includes('--plate')&&!study&&!walls;
const out=process.env.HALL_DIR||(equipment?'../outputs/hall-facilities':walls?'../outputs/hall-walls':study?'../outputs/hall-structure':plate?'../outputs/hall-aligned':'../outputs/hall-shots');
const width=+(process.env.HALL_WIDTH||(walls?1536:plate?1440:1920)),height=Math.round(width*(plate?.75:.625));
const plates=plate?JSON.parse(read('.cache/plates.json')):null;
const want=process.argv.slice(2).filter(id=>!id.startsWith('--'));
const entries=equipment?plan.amenities:plan.spots;
const stops=want.length?want.map(id=>entries.find(q=>q.id===id)):entries.filter(q=>walls?detailFor(q.id):study?studyViews[q.id]:!plate||q.plate);
assert(stops.every(Boolean));
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader']});
const errors=[],cameras=[],trace={errors,cameras,width,height};
try{
 const p=await browser.newPage({viewport:{width,height},offline:true,deviceScaleFactor:1});
 const url=pathToFileURL(resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href;
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error'){const error=m.text().slice(0,1700);if(errors.length<2)console.error(error);errors.push(error)}});
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('Unexpected network request '+r.url())});
 const key=k=>p.keyboard.press(k),click=s=>p.locator(s).click({timeout:9000});
 await p.goto(url+(equipment?'?facility=':'?room=')+stops[0].id+(walls?'&libraryPlate=1&walls':study?'&libraryPlate=1&structure':plate?'&libraryPlate=1':'')+'#profile',{timeout:110000});
 await p.waitForFunction(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,{timeout:88000});
 assert(await p.locator('#userError').isHidden(),errors.join('\n'));
 await key('t');await click('[data-control="quality"][data-value="3"]');await key('t');await key('u');
 for(const [i,q] of stops.entries()){
   if(study){
     const {w,h}=studyViews[q.id];
     await p.setViewportSize({width:w,height:h})
   }
   if(i){
     await key('m');
     if(stops[i-1].f!==q.f)await click('[data-floor="'+q.f+'"]');
     if(equipment)await click('#hallAmenities');
     await click('['+(equipment?'data-amenity':'data-stop')+'="'+q.id+'"]')
   }
   await p.waitForFunction(({x,z,f})=>{
     const s=window.campusStats;
     return s.hall?.f===f&&Math.hypot(s.position[0]-x,s.position[2]-z+433)<.009
   },walls?detailFor(q.id):q,{timeout:10500});
   await p.waitForTimeout(i?392:1440);
   const info=await p.evaluate(()=>{const {position,size,hall,quality}=window.campusStats;return {position,size,f:hall.f,quality}});
   assert.equal(info.quality,3);
   if(study||walls){
     assert.equal(await p.evaluate(()=>window.campusStats.libraryPlate),q.id);
     info.pose=walls?detailFrame(q.id,plan.levels):studyViews[q.id];
     if(walls)assert(info.pose&&q.f===info.pose.f,'Invalid detail floor '+q.id)
   }
   if(plate){
     const {matrix,id}=await p.evaluate(()=>({matrix:window.campusStats.worldToClip,id:window.campusStats.libraryPlate}));
     assert.equal(id,q.id,'Wrong plate '+q.name);
     const lens=plates.find(a=>a.id===q.id);
     info.fit=lens.pose;
     info.test=lens.marks.map(({xyz,pixel})=>{
       const mul=i=>xyz.reduce((r,v,k)=>r+matrix[i+4*k]*v,matrix[i+12]);
       const error=Math.hypot(216*(1+mul(0)/mul(3))-pixel[0],162*(1-mul(1)/mul(3))-pixel[1]);
       assert(error<.09,'Camera mismatch at '+q.name+' '+error);
       return +error.toFixed(4)
     });
   }
   assert(await p.locator('#hallModal').isHidden());
   const jpg=await p.screenshot({path:out+'/'+q.id+'.jpg',quality:96,type:'jpeg',timeout:20000});
   assert(!errors.length,errors.slice(0,2).join('\n'));
   assert(jpg.length>14500,'Blank view '+q.name);
   cameras.push({id:q.id,...info});console.log(q.f,q.id,info.size,jpg.length)
 }
 assert.deepEqual(errors,[]);
 if(!want.length)write(out+'/views.json',JSON.stringify(trace,null,2));
}finally{await browser.close()}
