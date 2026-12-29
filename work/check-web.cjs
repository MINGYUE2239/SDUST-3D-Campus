const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
(async()=>{
 const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&fs.existsSync(f));
 if(!exe)throw Error('CHROME must point to a Chromium browser');
 const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl']});
 const result={samples:[],shots:[],checks:[]},errors=[];
 try{
 const p=await browser.newPage({viewport:{width:1920,height:1200},deviceScaleFactor:1,offline:true});
 p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(m.type(),m.text().slice(0,600));if(m.type()==='error')errors.push(m.text())});
 p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
 const url=pathToFileURL(path.resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href;
 const start=Date.now();
 await p.goto(url+'#profile');
 await p.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,undefined,{timeout:75000});
 assert(!await p.locator('#userError').isVisible());
 result.firstRenderMs=Date.now()-start;
 result.renderer=await p.evaluate(()=>{const g=document.querySelector('#view').getContext('webgl2');return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)});
 const delay=t=>p.waitForTimeout(t),key=k=>p.keyboard.press(k),stats=()=>p.evaluate(()=>window.campusStats);
 const choose=async(c,v)=>{if(await p.locator('#weatherPanel').isHidden())await key('t');await p.locator('[data-control="'+c+'"][data-value="'+v+'"]').click();await key('t');await delay(260)};
 const check=(ok,msg)=>{assert(ok,msg);result.checks.push(msg);console.log('OK '+msg)};
 async function snap(name,hide=true){
   if(hide)await key('u');
   await delay(580);
   await p.screenshot({path:'../outputs/'+name+'.jpg',type:'jpeg',quality:96});
   if(hide)await key('u');
   result.shots.push(name)
 }
 async function measure(keyframe,caption){
  await key(keyframe);await delay(900);
  await p.keyboard.down('w');
  const m=await p.evaluate(async()=>{
   const stats=window.campusStats;
   const now=()=>performance.now();
   const wait=()=>new Promise(requestAnimationFrame);
   const start=now(),count=stats.frames,from=stats.position;
   while(now()-start<3000)await wait();
   const elapsed=now()-start,frames=stats.frames-count;
   return {size:stats.size,quality:stats.quality,mode:stats.mode,from,to:stats.position,elapsed,frames,avg:Math.round(frames*10000/elapsed)/10}
  });
  await p.keyboard.up('w');
  check(m.to[2]!==m.from[2]&&m.frames>0,caption);
  result.samples.push(m);console.log(m)
 }
 await delay(950);
 check((await stats()).mode==='walk','楼前默认步行');
 await snap('01_图书信息中心');
 await key('3');await snap('02_入口细节');
 await key('4');await snap('03_建筑航拍');
 await key('1');await choose('minutes',1230);await snap('04_夜景');
 await choose('minutes',720);await choose('weather',2);await delay(300);check(!await p.locator('#weatherPanel').isVisible(),'雨天切换');
 await choose('season',3);await choose('weather',4);await snap('05_雪景');
 await choose('weather',3);await choose('weather',1);await choose('season',1);await choose('season',2);await choose('weather',0);
 await key('4');await p.click('#light');await p.locator('#clock').fill('963');await key('t');
 await snap('06_秋日航拍');
 await key('1');await key('t');await p.locator('#resetEnv').click();await delay(620);
 await snap('07_漫游界面',false);
 await p.click('#cycle');const time=(await stats()).time;await delay(930);check((await stats()).time>time,'自动昼夜');
 await p.click('#resetEnv');await key('t');
 await key('2');await delay(250);await p.keyboard.down('Shift');await p.keyboard.down('w');
 await p.waitForFunction(()=>window.campusStats.position[2]<-396.49,null,{timeout:15000});
 await p.keyboard.up('w');await p.keyboard.up('Shift');await delay(250);
 const coordinates=(await stats()).position;result.door=coordinates;
 check(Math.abs(coordinates[1]-7.77)<.12&&coordinates[2]<-396.4&&coordinates[2]>-399.84&&!(await stats()).hall,'登上 6 米平台并停在门外');
 await key('Space');await delay(260);check((await stats()).jump>0,'跳跃');await delay(1000);check((await stats()).jump===0,'落地');
 await p.keyboard.down('w');
 await p.waitForFunction(()=>window.campusStats.hall?.f===2&&window.campusStats.position[2]<-402,null,{timeout:18000});
 await p.keyboard.up('w');await delay(250);
 const entry=await stats();result.entry=entry.position;
 check(entry.hall?.f===2&&Math.abs(entry.position[1]-7.77)<.05,'从南台阶步行穿过二层正门');
 await key('f');await delay(260);check((await stats()).mode==='fly','F 航拍');await key('f');await delay(280);check((await stats()).mode==='walk','F 回到步行');
 await key('m');
 for(const [term,list] of [
   ['J4',['J4 教学楼','J4 门廊','J4 南侧前庭']],
   ['电气与自动化',['J11 教学楼','J11 东门雨篷']],
   ['图书馆',['图书信息中心','图书馆南门廊','图书馆东翼','图书馆北门','J1 北面连廊','地道图书馆灯箱估位']]
 ]){
   await p.locator('#search').fill(term);
   assert.deepEqual(await p.locator('#places button:visible').allTextContents(),list);
   check(true,'地图搜索 · '+term+' · '+list.length+' 个视点')
 }
 await key('Enter');await p.waitForFunction(()=>window.campusStats.position[2]===-330);
 check((await stats()).position[2]===-330,'地图回到图书馆');
 await key('5');await p.waitForFunction(()=>window.campusStats.flightIndex===1);check((await stats()).flightIndex===1,'全校总览');
 await p.click('#tour');await delay(1080);const t=(await stats()).position[2];await p.click('#tour');check(t<52&&t>5,'自动漫游起步和暂停');
 await key('Home');await delay(500);
 for(const q of [0,3,1,2]){await choose('quality',q);check((await stats()).quality===q,'画质 '+q)}
 await measure('1','楼前步行测帧');await measure('4','图书馆航拍测帧');
 await p.setViewportSize({width:390,height:844});await key('1');await delay(480);
 check(await p.evaluate(()=>Array.from(document.querySelectorAll('#dock button,.tools button')).every(el=>el.getBoundingClientRect().right<=innerWidth+1)),'手机宽度控件布局');
 check(!errors.length,'无浏览器脚本或着色器报错');
 fs.writeFileSync('../outputs/浏览器检查.json',JSON.stringify(result,null,2));
 console.log(result.renderer,result.firstRenderMs);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
