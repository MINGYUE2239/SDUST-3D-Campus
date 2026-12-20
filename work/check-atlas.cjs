// This test uses the same buttons as the offline walk, never an internal
// camera override. Use ATLAS_WIDTH for a larger capture of the same views.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright-core');
(async()=>{
 const executablePath=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&fs.existsSync(f));
 const width=Number(process.env.ATLAS_WIDTH)||1544,out=process.env.ATLAS_PATH||'../outputs/atlas';
 const browser=await chromium.launch({executablePath,args:['--no-first-run','--disable-background-networking','--enable-webgl'],headless:true});
 fs.mkdirSync(out,{recursive:true});
 const report={width,shots:[],trips:[],errors:[],network:[]};
 try{
  const p=await browser.newPage({viewport:{width,height:Math.round(width*9/16)},offline:true,deviceScaleFactor:1});
  p.on('pageerror',e=>report.errors.push(String(e)));
  p.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,672))});
  p.on('request',r=>{if(/^https?:/.test(r.url()))report.network.push(r.url())});
  const label=s=>p.locator(s),tap=s=>label(s).click(),key=k=>p.keyboard.press(k),sleep=n=>p.waitForTimeout(n),state=()=>p.evaluate(()=>window.campusStats);
  const wait=(fn,arg)=>p.waitForFunction(fn,arg,{timeout:25000});
  const tab=name=>tap('[data-tab='+name+']');
  const shot=async(name,hide=false)=>{
    if(hide)await key('u');
    await sleep(516);
    await p.screenshot({path:path.join(out,name+'.jpg'),quality:96,type:'jpeg'});
    if(hide)await key('u');report.shots.push(name);
  };
  await p.goto(pathToFileURL(path.resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href+'#profile');
  await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,undefined,{timeout:85000});
  assert(!await label('#userError').isVisible(),report.errors.join(' '));
  await sleep(750);
  if(process.env.SUN){
    await key('t');await label('#clock').fill(process.env.SUN);await key('t');
  }
  await key('h');
  assert.equal(await label('#refPick').inputValue(),'3');
  assert.match(await label('#refSeen').textContent(),/70 米/);
  const places=await label('#refPick option').count();
  const failures=await label('#refPick').evaluate(pick=>{
     const issues=[];
     for(let i=0;i<pick.options.length;i++){
       pick.selectedIndex=i;pick.dispatchEvent(new Event('change',{bubbles:true}));
       const links=[...document.querySelectorAll('#refLinks a')];
       if(document.querySelector('#refSeen').textContent.length<13||
          document.querySelector('#refGap').textContent.length<8||
          links.length<2||links.some(a=>a.protocol!=='https:'))issues.push(pick.value)
     }
     return issues
  });
  assert.deepEqual(failures,[]);
  await label('#refPick').selectOption('2');await shot('实景核对');await key('Escape');
  report.placeNotes=places-1;
  await key('m');await shot('地图');
  await tap('#mapIn');await tap('#mapIn');await shot('放大地图');await tap('#mapReset');
  await tab('numbers');await label('#search').fill('A13');
  assert.deepEqual(await label('#places button:visible').allTextContents(),['GA13']);
  await key('Enter');await wait(()=>window.campusStats.destination>=80);await shot('GA13',true);
  await key('m');await tab('flights');
  const flights=await label('#flights button').allTextContents();
  for(let [i,name] of flights.entries()){
    if(i){await key('m');await tab('flights')}
    await label('#flights button').nth(i).click();
    await wait(i=>window.campusStats.flightIndex===i,i);
    const a=await state();
    assert(a.clearance>=2.65&&a.mode==='fly'&&a.position.every(Number.isFinite));
    await shot('F'+String(i).padStart(2,'0')+'_'+name,true);
    if(i===1)await shot('总览界面');
    console.log('aerial',i,name);
  }
  await key('f');await wait(()=>window.campusStats.mode==='walk');
  await key('Home');await wait(()=>window.campusStats.position[2]===-324);
  await key('m');await tap('#directions');await label('#search').fill('风雨操场');await key('Enter');
  await wait(()=>window.campusStats.trip==='风雨操场'&&window.campusStats.travel>0);
  await key('Escape');
  await tap('#tourPick');const n=await label('#routes button').count();
  assert(n>=17);
  for(let i=0;i<n;i++){
    if(i)await tap('#tourPick');
    const b=label('#routes button').nth(i);await b.click();
    await wait(()=>window.campusStats.trip&&window.campusStats.travel>0);
    const q=await state();
    assert(q.mode==='walk'&&q.position.every(Number.isFinite));
    report.trips.push(q.trip);await key('Escape');await wait(()=>!window.campusStats.trip);
  }
  await p.setViewportSize({width:390,height:844});await key('Home');await sleep(340);await shot('手机漫游');
  await tap('#miniWrap');await tab('numbers');await shot('手机地图');
  for(let w of [360,768,1250]){
    await p.setViewportSize(w<600?{width:w,height:780}:{width:w,height:w<820?375:812});
    await sleep(240);
    assert(await p.evaluate(()=>['atlas','bigmap','indexScroll','search'].every(k=>{
      const rect=document.getElementById(k).getBoundingClientRect();
      return rect.left>=-1&&rect.right<=innerWidth+1&&rect.top>=-1&&rect.bottom<=innerHeight+1&&rect.height>16
    })),w+' atlas geometry')
  }
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.network,[]);
  console.log('Verified '+report.trips.length+' routes, '+flights.length+' aerial views and offline maps')
 }finally{fs.writeFileSync(path.join(out,'checks.json'),JSON.stringify(report,null,2));await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
