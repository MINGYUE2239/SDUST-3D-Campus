// Local, fully offline regression. Exercises UI paths rather than injecting poses.
const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
(async()=>{
 const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>f&&fs.existsSync(f));
 if(!exe)throw Error('CHROME must point to a Chromium browser');
 const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader']});
 const report={floors:[],trips:[],fps:[],errors:[],pass:[]};
 try{
 const page=await browser.newPage({viewport:{width:1360,height:806},deviceScaleFactor:1,offline:true});
 const stats=()=>page.evaluate(()=>window.campusStats),key=v=>page.keyboard.press(v),click=s=>page.locator(s).click({timeout:8500});
 const delay=t=>page.waitForTimeout(t);
 const check=(s,a)=>{assert(a,s);report.pass.push(s);console.log('OK',s)};
 page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,500))});
 page.on('pageerror',e=>report.errors.push(e.message));
 const url=pathToFileURL(path.resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href;
 const first=Date.now();
 await page.goto(url+'?room=main#profile',{timeout:90000});
 await page.waitForFunction(()=>window.campusStats?.frames>0||!document.querySelector('#userError').hidden,null,{timeout:60000});
 report.loadMs=Date.now()-first;
 const initial=await stats();
 check('二层正门可从离线链接进入',initial?.hall?.f===2&&initial.hall.room==='正门');
 check('馆内材质编译通过',report.errors.length===0);
 const renderer=await page.evaluate(()=>{const g=document.querySelector('#view').getContext('webgl2');return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)});
 report.gpu=renderer;
 async function enter(n,id,walk=false){
   await key('m');await click('[data-floor="'+n+'"]');
   await click(walk?'[data-to="'+id+'"]':'[data-stop="'+id+'"]');
   // A short 4× trip can end before a fixed post-click delay. Observe
   // the running trip on a frame, before continuing to the arrival test.
   if(walk)return page.waitForFunction(()=>!!window.campusStats.trip,null,{timeout:7000});
   await delay(199)
 }
 async function travel(n,id){
   const running=await enter(n,id,true);
   check('能发起步行 '+id,await running.jsonValue());
   await page.locator('#pace').selectOption('4');
   await page.waitForFunction(()=>window.campusStats.trip===null,null,{timeout:120000});
   const end=await stats();
   report.trips.push({id,n,room:end.hall?.room,position:end.position});
   check('跨层步行到达 '+id,end.hall?.f===n&&end.mode==='walk');
   await page.locator('#view').focus()
 }
 async function benchmark(q){
   await key('t');await click('[data-control="quality"][data-value="'+q+'"]');await key('t');
   await page.locator('#view').focus();await delay(450);
   const a=await stats(),t=Date.now();
   await page.keyboard.down('ArrowRight');await delay(1450);await page.keyboard.up('ArrowRight');
   const dt=Date.now()-t,b=await stats(),fps=Math.round((b.frames-a.frames)*10000/dt)/10;
   report.fps.push({q,fps,room:b.hall?.room,size:b.size,elapsed:dt});
   console.log('FPS',b.hall?.room,q,fps)
 }
 await key('h');await delay(180);
 check('H 键展示当前楼层的实景来源',await page.locator('#refPick').inputValue()==='-2'&&await page.locator('#refSeen').textContent().then(s=>s.includes('二层'))&&await page.locator('#refLinks [href="https://yyl.sdust.edu.cn/"]').count()===1);
 await key('h');await page.locator('#view').focus();
 await page.keyboard.down('s');
 await page.waitForFunction(()=>!window.campusStats.hall,null,{timeout:22000});
 await page.keyboard.up('s');
 check('从二层走过门槛回到室外',(await stats()).position[2]>-399.86);
 await page.keyboard.down('w');
 await page.waitForFunction(()=>window.campusStats.hall?.f===2,null,{timeout:13000});
 await page.keyboard.up('w');check('从外部连续步行入馆',(await stats()).position[1]>7.48);
 await key('m');await click('[data-floor="1"]');await click('#toLift');await delay(340);
 check('一层电梯厅',(await stats()).hall?.f===1);
 for(const [floor,id,label] of [[2,'lightwell','回廊与采光顶'],[1,'eaststair','东厅木阶梯'],[1,'foyer','阶梯报告厅门厅']]){
   await enter(floor,id);
   check('相邻机位单独标注 '+id,(await stats()).hall?.room===label&&(await page.locator('#location').textContent()).includes(label));
 }
 await travel(1,'auditorium');await travel(1,'audrear');
 const {auditorium,rowBase}=await import('./hall-section.js');
 // The rear aisle is level with row 24. Verify the eye height and the
 // climb from the seating camera, rather than a previous layout's lower bound.
 const rear=await stats(),rearY=.6+1.77+rowBase(auditorium.rows-1);
 check('报告厅坐席坡度',rear.hall.room==='报告厅后排'&&Math.abs(rear.position[1]-rearY)<.03&&
   rear.position[1]>report.trips.at(-2).position[1]+1.5);
 await travel(1,'rostrum');
 check('舞台侧面阶梯',Math.abs((await stats()).position[1]-3.362)<.17);
 await enter(1,'woodstair');
 await travel(2,'atrium');
 await travel(3,'vessel');
 await enter(3,'discuss');await travel(3,'room8');
 await key('h');await delay(197);
 check('来源随研讨室切换',(await page.locator('#refSeen').textContent()).includes('8 号研讨室')&&(await page.locator('#refGap').textContent()).includes('研讨学习空间'));
 await key('h');await page.locator('#view').focus();
 await enter(3,'photo3');await travel(3,'artreturn');
 await enter(3,'new');await travel(3,'room302');
 await enter(3,'vessel');
 await travel(8,'quiet');
 await enter(5,'e5');for(const q of [0,2])await benchmark(q);
 await enter(2,'atrium');for(const q of [0,2])await benchmark(q);
 for(let j=1;j<=8;j++){
   const entries=Object.entries(initial.rooms).filter(([id,f])=>f===j);
   const [id]=entries[0];await enter(j,id);
   const s=await stats();report.floors.push({j,count:entries.length,room:s.hall?.room});
   check('楼层 '+j,s.hall?.f===j)
 }
 await key('f');await delay(420);check('从室内切回航拍',(await stats()).mode==='fly'&&!(await stats()).hall);
 await key('6');await delay(389);check('数字键 6 入馆',(await stats()).hall?.f===2);
 await page.setViewportSize({width:393,height:852});await delay(300);
 await click('#miniWrap');await click('[data-floor="8"]');await click('[data-stop="quiet"]');await delay(740);
 check('竖屏导览',(await stats()).hall?.room==='冥想空间');
 await key('m');await click('#leaveHall');await delay(480);
 check('竖屏出馆',!(await stats()).hall);
 check('没有脚本或 WebGL 错误',!report.errors.length);
 }finally{
  console.log('REPORT',JSON.stringify(report).slice(0,1500));
  fs.writeFileSync('../outputs/馆内实测.json',JSON.stringify(report,null,2));
  await browser.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1});
