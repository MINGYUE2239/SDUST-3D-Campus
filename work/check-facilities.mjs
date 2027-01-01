// Offline acceptance test, using the public guide, keyboard, and touchscreen
// buttons. No camera change or teleport through internal debugging hooks.
import {PerspectiveCamera,Vector3} from 'three';
import {PNG} from 'pngjs';
import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync as write,readFileSync as read,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const mobile=process.argv.includes('--mobile');
const full=process.argv.includes('--full');
const out=process.env.QA_DIR||'.cache/facility-qa';
mkdirSync(out,{recursive:true});
const url=pathToFileURL(resolve(process.env.VIEWER||'../outputs/打开校园漫游.html')).href;
const exe=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(x=>x&&existsSync(x));
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader']});
const report={mobile,errors:[],actions:[],visits:[]};
const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1410,height:862},deviceScaleFactor:1,offline:true,hasTouch:mobile,isMobile:mobile});
page.on('pageerror',e=>report.errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,750))});
page.on('request',q=>{if(/^https?:/.test(q.url()))report.errors.push('Online '+q.url())});
const stats=()=>page.evaluate(()=>{const {position,orientation,hall,facility,quality,frames,trip}=window.campusStats;return {position,orientation,hall,facility,quality,frames,trip}});
const wait=(f,arg,time=22000)=>page.waitForFunction(f,arg,{timeout:time});
const click=selector=>mobile?page.locator(selector).tap({timeout:13000}):page.locator(selector).click({timeout:13000});
const key=k=>page.keyboard.press(k);
const short=mobile?'mobile-':'';
const photo=id=>page.screenshot({path:out+'/'+short+id+'.jpg',quality:94,type:'jpeg',timeout:13000});
const ok=(name,result)=>{assert(result,name);console.log('ok',name);report.actions.push(name)};
async function guide(f){
  if(mobile)await click('#miniWrap');else await key('m');
  await click('[data-floor="'+f+'"]');await click('#hallAmenities');
}
async function at(id){
  const q=plan.amenities.find(v=>v.id===id);
  assert(q,'Missing '+id);
  await guide(q.f);
  await click('[data-amenity="'+id+'"]');
  await wait(q=>{const s=window.campusStats;return s.hall?.f===q.f&&Math.hypot(s.position[0]-q.x,s.position[2]+433-q.z)<.005},q);
  report.visits.push(id)
}
async function sit(id){
  await at(id);
  const before=await stats();
  assert(before.facility.near,'Seat prompt '+id);
  if(mobile)await click('#hallInteract');else await key('r');
  await wait(()=>{const a=window.campusStats.facility;return a.seat&&!a.action});
  const after=await stats();
  ok(id+' 坐下',before.position[1]-after.position[1]>.176&&after.facility.seat===before.facility.near);
  if(!full||['desk-24','crescent','aud-seat','bench-west','pod'].includes(id))await photo('seat-'+id);
  if(id==='desk-24'){
    const cycle=()=>mobile?click('#readingLight'):key('g');
    ok('独立灯默认自动',(await stats()).facility.lamp==='自动');
    const snap=async(label)=>{
      await cycle();await wait(v=>window.campusStats.facility.lamp===v,label);
      await page.waitForTimeout(247);
      const png=await page.screenshot({type:'png',path:out+'/'+short+'light-'+label+'.png'});
      return PNG.sync.read(png)
    };
    const a=await snap('明亮'),b=await snap('柔和'),c=await snap('关闭');
    // Exclude the HUD from a strip of desktop below the screen centre.
    const value=p=>{
      let s=0,j=0;
      for(let y=Math.floor(p.height*(mobile?.702:.706));y<p.height*(mobile?.834:.759);y++)
        for(let x=Math.floor(p.width*(mobile?.331:.271));x<p.width*(mobile?.611:.385);x++){
          const i=(y*p.width+x)*4;
          s+=p.data[i]+p.data[i+1]+p.data[i+2];j+=3
        }
      return +(s/j).toFixed(3)
    };
    report.lampLevels=[a,b,c].map(value);console.log('readingLight',report.lampLevels);
    ok('调灯后桌面随亮度变化',report.lampLevels[0]>report.lampLevels[1]+.08&&report.lampLevels[1]>report.lampLevels[2]+.08);
    await cycle();await wait(()=>window.campusStats.facility.lamp==='自动')
  }else if(id==='crescent'||id==='aud-seat'){
    ok('普通座位不显示阅读灯 '+id,await page.locator('#readingLight').isHidden())
  }
  if(id==='aud-seat'){
    await click('#seatRight');
    await wait(v=>{const a=window.campusStats;return !a.facility.action&&Math.abs(v-a.position[0])>.44},after.position[0]);
    ok('报告厅同排向右换座',(await stats()).position[0]>after.position[0]+.46)
  }
  if(mobile)await click('#hallInteract');else await key('r');
  await wait(()=>{const a=window.campusStats.facility;return !a.seat&&!a.action});
  const end=await stats();
  if(id==='desk-24')ok('离座熄灯',end.facility.lamp===null&&await page.locator('#readingLight').isHidden());
  ok(id+' 原位起身',end.position.every((x,i)=>Math.abs(x-before.position[i])<.003));
}
try{
  await page.goto(url+'?facility=cab-2#profile',{timeout:110000});
  await wait(()=>window.campusStats?.frames>0||!document.getElementById('userError').hidden,null,107000);
  assert(await page.locator('#userError').isHidden(),report.errors.join('\n'));
  await page.waitForTimeout(789);
  await photo('start');
  ok('轿厢入口',!!(await stats()).facility.car);
  async function ride(to){
    const before=await stats();
    if(!mobile&&to===1)await key('1');else await click('[data-ride="'+to+'"]');
    await wait(()=>window.campusStats.facility.open<.003);
    await photo('ride-'+to);
    await wait(n=>{const s=window.campusStats;return s.hall?.f===n&&!s.facility.action},to,54000);
    const end=await stats();
    ok('乘梯到 '+to+'F',end.facility.car===before.facility.car&&Math.abs(end.position[1]-plan.levels[to]-1.77)<.001&&
       Math.hypot(end.position[0]-before.position[0],end.position[2]-before.position[2])<.003)
  }
  await ride(8);
  await photo('eight');
  await click('#cabExit');
  await wait(()=>!window.campusStats.facility.action&&!window.campusStats.facility.car);
  ok('走出轿厢',(await stats()).hall.f===8&&await page.locator('#cabPanel').isHidden());
  await guide(8);await photo('guide');
  await click('[data-amenity="lift-ne-8"]');
  await wait(()=>window.campusStats.position[2]+433> -11.69);
  await page.keyboard.down('w');
  try{await wait(()=>window.campusStats.facility.car==='neL',null,10500)}
  finally{await page.keyboard.up('w')}
  ok('从门厅步行入梯',(await stats()).facility.car==='neL');
  await ride(1);
  await at('wash-sw-4-a');await photo('accessible');
  await at('wash-ne-4-m');await photo('wash');
  for(const id of full?plan.amenities.filter(q=>q.type==='座椅').map(q=>q.id):['desk-24','aud-seat','crescent','bench-west'])await sit(id);
  await at('crescent');
  await key('r');await wait(()=>{const a=window.campusStats.facility;return a.seat&&!a.action});
  await page.keyboard.down('s');await wait(()=>!window.campusStats.facility.seat);
  await page.keyboard.up('s');ok('移动时自动起身',!(await stats()).facility.seat);
  await at('lift-ne-4');
  await guide(4);await click('[data-to-amenity="wash-ne-4-a"]');
  await wait(()=>!!window.campusStats.trip);
  await wait(()=>!window.campusStats.trip,null,88000);
  ok('沿真实通道步行前往无障碍间',(await stats()).hall.room==='无障碍卫生间');
  await at('cab-3');
  if(!mobile){
    // Project the actual sixth-floor key into the visible car and click
    // that 3D button. It must work separately from the HTML controls.
    const q=plan.lifts.find(v=>v.id==='neL'&&v.f===3);
    const stop=plan.amenities.find(v=>v.id==='cab-3');
    const {width,height}=page.viewportSize();
    const camera=new PerspectiveCamera(stop.fov,width/height,.041,9650);
    camera.position.fromArray((await stats()).position);
    camera.rotation.set(stop.pitch,-stop.yaw,0,'YXZ');camera.updateMatrixWorld();
    const target=new Vector3(q.x-.856,plan.levels[3]+.884+.138*3,q.z-433-.517).project(camera);
    assert(Math.abs(target.x)<1&&Math.abs(target.y)<1);
    await page.mouse.click((1+target.x)*width/2,(1-target.y)*height/2);
    await wait(()=>!!window.campusStats.facility.action,null,4200);
    await wait(()=>{const s=window.campusStats;return s.hall.f===6&&!s.facility.action},null,32000);
    ok('点击轿厢实体六楼键',(await stats()).facility.car==='neL')
  }
  await key('f');await wait(()=>!window.campusStats.hall);
  ok('离馆后清除操作面板',await page.locator('#cabPanel').isHidden()&&await page.locator('#seatBar').isHidden());
  assert.deepEqual(report.errors,[])
}catch(e){
  report.failed=e.message;report.state=await stats().catch(()=>null);
  console.error(JSON.stringify([report.failed,report.state,report.errors.slice(0,2)]));
  await photo('failed').catch(()=>{});throw e
}finally{
  write(out+'/'+short+'interactions.json',JSON.stringify(report,null,2));
  await browser.close()
}
