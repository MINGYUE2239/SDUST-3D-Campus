// Run against the public file:// entry in a disposable, offline Chromium profile.
// Pass space-separated place indices, or no arguments to sample the entire map.
const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
(async()=>{
 const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&fs.existsSync(f));
 const {places}=JSON.parse(fs.readFileSync('modeldata.json'));
 const ids=process.argv.length>2?process.argv.slice(2).map(Number):places.map((_,i)=>i);
 const width=Number(process.env.SITE_WIDTH)||1440,height=Math.round(width*9/16);
 const out=process.env.SHOT_DIR||'../outputs/sites';
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl']});
 const seen=[],errors=[];
 try{
  const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,offline:true});
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
  await p.goto(pathToFileURL(path.resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href+'#profile');
  await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,undefined,{timeout:80000});
  assert(!await p.locator('#userError').isVisible(),errors.join(' '));
  await p.waitForTimeout(670);
  const key=k=>p.keyboard.press(k);
  if(process.env.SUN){
   await key('t');await p.locator('#clock').fill(process.env.SUN);await key('t');
  }
  for(const id of ids){
   const q=places[id];
   await key('m');
   if(q.type==='楼号')await p.locator('[data-tab=numbers]').click();
   // Reopening the map in the north forecourt selects the street group.
   // Return to all destinations before travelling back to campus.
   else if(q.type!=='小吃街'&&await p.locator('#classes button[aria-pressed=true]').textContent()==='小吃街')await p.locator('#classes button').first().click();
   await p.locator('#places button').nth(id).click({timeout:7000});
   await p.waitForFunction(([x,z])=>{let a=window.campusStats.position;return Math.hypot(x-a[0],z-a[2])<.05},[q.x,q.z],{timeout:7200});
   await key('u');await p.waitForTimeout(387);
   const stats=await p.evaluate(()=>window.campusStats);
   const file=String(id).padStart(2,'0')+'_'+q.name+'.jpg';
   await p.screenshot({path:path.join(out,file),quality:94,type:'jpeg'});
   assert.equal(stats.mode,'walk');assert(stats.position.every(Number.isFinite));
   if(stats.quality>=2&&[4,5,29,30,31,32,86].includes(id))assert.equal(stats.lake,1,'No reflection at '+q.name);
   seen.push({name:q.name,id,file,position:stats.position,lake:stats.lake,panes:stats.reflection});await key('u');
  }
  fs.writeFileSync(path.join(out,'pose-check.json'),JSON.stringify({size:[width,height],seen,errors},null,2));
  assert.deepEqual(errors,[]);console.log('Verified',seen.length,'offline views at',width,height)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
