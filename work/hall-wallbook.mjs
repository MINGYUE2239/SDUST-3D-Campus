// Build a self-contained comparison from two sets of our own renders.
// No source panorama, tour scripts or map images are distributed.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {detailStops} from './hall-details.js';
const before=process.env.BEFORE_DIR,after=process.env.HALL_DIR||'../outputs/hall-walls';
assert(before&&resolve(before)!==resolve(after),'Set BEFORE_DIR to the previous model captured with --walls');
const get=dir=>{
  const trace=JSON.parse(read(resolve(dir,'views.json')));
  assert.deepEqual(trace.errors,[]);
  const list=new Map(trace.cameras.map(q=>[q.id,q]));
  assert.equal(list.size,detailStops.length);
  return list
};
const A=get(before),B=get(after);
const notes={
  eaststair:'看接待室与木阶梯的交界。步行梯和坐阶分开，石墙沿梯段升至挑空顶下，横梁与灯带顺着开间布置。',
  foyer:'补齐入口侧墙、上部深色窗带和候场区边界，保留门厅通往北侧走廊的开口。',
  bookhouse:'沿走廊看接待室 C、B、A 的连续墙面与门套。接待室内部缺少资料，门保持关闭。',
  allnight:'把一号报告厅与东侧大厅分开，门洞向外退让。这里与千人报告厅是两个不同空间。',
  westgate:'西厅木阶梯旁留出通往南回廊的入口。原来站在这里要绕行一大圈才能走到墙后。',
  north:'折梯内侧恢复可走的凹位。沿斜向梯板补齐侧面，低净高的踏步下面仍然封闭。',
  service:'蓝色墙裙在北侧过道处断开。服务台前方可以绕到走廊，柜台内部仍封闭。',
  woodstair:'走廊两侧补上连续回墙和内凹门套，墙上的展框移到相邻门扇之间。',
  main:'顺着门厅东侧展廊观察折墙、门洞和木格栅顶。东侧比西侧多一处退让。',
  books:'中庭和书屋以带卷帘的玻璃分隔。镜头能看见室内，步行从开口进入。',
  lightwell:'东廊侧面改成三面围合的凹厅。面向走廊的中央开口与两边的短墙一起收住转角。',
  window:'展厅中间保留磨砂玻璃。两侧改成可走的展廊，展框与座椅靠后墙放置。',
  studio:'从演播厅侧面望向走廊尽头。北端改为狭长的通道，补上高窗、侧门和两侧墙面。',
  micro:'209、210 旁原先只剩一道夹缝。沿墙能走到浅色双门和深框高窗前，教室进深已适配原有裙房。',
  r209:'站在西南尽端廊回看双门。浅色双扇和木色单扇之间有窄墙，端部为带横梃的深框高窗。',
  brain:'从 206 门前回看南天井。隔墙旁保留横向通道，两层之间的木饰面收在顶窗下方。开口下沿按教室边界推估。',
  share:'创客空间隔墙落在两根柱子之间，白色竖格栅收住墙端。隔墙前留出座椅与电脑桌，沿两端均可通往候座区。',
  r207:'207 的两扇门分列投影幕两边。蓝色屏墙和红色展板面对面，长桌朝向投影幕，靠窗侧留出横向过道。',
  archive:'从档案馆门厅看南天井。上层玻璃栏杆沿原边界布置。下方收边为适配裙房的推估，顶部增加木饰侧壁和分格顶窗。',
  r206:'西侧的墙端沿楼梯间折回。柱旁留出纵向连廊，走到尽头可向教室区转弯。',
  westread:'沿天井北边看西借阅区。补齐对面转角的实体墙、木门与回廊上方的灯带。',
  art:'沿艺术大厅外侧看折回的短墙。新墙在展廊前收口，保留通往展区的入口。',
  new:'两段短墙在横廊处错开，往西可以直接进入借阅区，不必从南面绕行。',
  room302:'新书区东侧补齐墙端和转角。墙面沿东翼边界回折，侧门保留在连廊内侧。',
  discuss:'沿研讨室门前望向东端，玻璃墙和另一侧的实体墙在木门前收口。',
  n4:'正对西北前室。侧墙开口内有一段短通道，尽头能看到电梯门，侧面仍有关闭的门扇。',
  s5:'东南侧廊进入电梯前室，门内两侧墙面有进深。五层的开口分布与四层不同。',
  n6:'玻璃隔断沿电梯厅外缘布置，在借阅区入口柱旁转折，阅览桌与隔断之间留出过道。',
  s6:'南侧走廊补上两端短墙、门框和吊顶。对侧服务空间缺少开放记录，保留封闭状态。',
  n7:'东北侧廊的墙面分段按这一层的分区调整，靠近大堂的转角与灯带连续。',
  n8:'西北侧廊补齐面向中庭的端墙与侧门。各处门扇样式借用相邻区可见细节，仍待实测。'
};
const data=[];
for(const q of detailStops){
  const a=A.get(q.id),b=B.get(q.id);
  assert(a&&b&&notes[q.id],q.id);
  assert.deepEqual(a.pose,b.pose,'Mismatched poses '+q.id);
  for(const shot of [a,b]){
    const v=shot.pose;
    assert.equal(v.id,q.id);assert.equal(v.f,q.f);assert.equal(shot.quality,3);
    assert(Math.hypot(v.x-q.x,v.z-q.z+433,v.yaw-q.yaw,v.pitch-q.pitch,v.fov-q.fov)<.0001);
    assert(Math.hypot(...shot.position.map((t,k)=>t-[v.x,v.y,v.z][k]))<.003,'Visitor position '+q.id)
  }
  const [old,now]=[before,after].map(d=>read(resolve(d,q.id+'.jpg')));
  const l=await loadImage(old),r=await loadImage(now);
  assert(l.width===r.width&&l.height===r.height&&r.width>=1280&&l.width*5===l.height*8);
  const thumb=createCanvas(172,108);
  thumb.getContext('2d').drawImage(r,0,0,172,108);
  const url=b=>'data:image/jpeg;base64,'+b.toString('base64');
  const pair=[before,after].map(d=>read(resolve(d,q.id+'.plan.png')));
  const map=pair.map(b=>{
    assert(b.readUInt32BE(16)===1536&&b.readUInt32BE(20)===960,'Section dimensions '+q.id);
    return 'data:image/png;base64,'+b.toString('base64')
  });
  data.push({id:q.id,name:q.name,f:q.f,note:notes[q.id],old:url(old),now:url(now),map,small:url(thumb.toBuffer('image/jpeg',84))})
}
const plates=JSON.parse(read(resolve(after,'floor-index.json')));
assert.deepEqual(plates,JSON.parse(read(resolve(before,'floor-index.json'))));
const ids=new Set();
for(const [f,q] of Object.entries(plates)){
  for(const p of q.pins){
    assert(Number(f)===data[p.n-1].f&&data[p.n-1].id===p.id&&!ids.has(p.id),'Invalid floor key '+p.id);
    ids.add(p.id);
  }
  q.src=[before,after].map(dir=>{
    const png=read(resolve(dir,f+'F.png'));
    assert(png.readUInt32BE(16)===q.width&&png.readUInt32BE(20)===q.height);
    return 'data:image/png;base64,'+png.toString('base64')
  })
}
assert.equal(ids.size,data.length);
const html=read('hall-wallbook.html','utf8').replace('__PLANS__',()=>JSON.stringify(plates)).replace('__VIEWS__',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
write('../outputs/图书馆墙体对照.html',html);
console.log('Paired views',data.length,'MiB',(Buffer.byteLength(html)/1048576).toFixed(2))
