// Check real triangles, collision volumes and paths separately. A clear
// view through a pane of glass is not a walkable opening.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync as unpack} from 'node:zlib';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {walkHall} from './hall-walk.js';
import {pathfinder} from './hall-path.js';
import {landingFor,sideSill} from './hall-section.js';
import {detailStops} from './hall-details.js';
import {shortWalks,teachingStops} from './hall-crossings.mjs';

const plan=JSON.parse(unpack(read('.cache/plan.gz'))),w=walkHall(plan),nav=pathfinder(w);
const {cast}=geometryIndex(false,unpack(read('.cache/hall.gz')),plan.fittings);
const failures=[],walls=[],views=[],walks=[],landings=[];
const round=x=>+x.toFixed(3);
const pass=(check,message)=>{if(!check)failures.push(message)};
const see=(f,x,z,h,dx,dz,len)=>cast(new Vector3(x,plan.levels[f]+h,z-433),new Vector3(dx,0,dz),len);
function wall(f,name,x,z,dx,dz){
  const id=f+'F '+name;
  const hits=[.48,1.655,2.088].map(h=>see(f,x-dx*.47,z-dz*.47,h,dx,dz,.91));
  const closed=!w.test(f,x,z,plan.levels[f],.11);
  pass(closed,id+' 漫游阻挡缺失');
  for(const [i,r] of hits.entries())pass(r&&r[1]>=.092&&r[1]<.78,id+' 高度 '+i+' 没有对应实面');
  walls.push({id,x,z,closed,hits})
}
for(let f=4;f<=8;f++)for(const s of [-1,1]){
  const side=s>0?'东':'西';
  for(const [name,z,d] of [['北外',-22.34,1],['北内',-13.25,-1],['南内',11.2,1],['南外',20.53,-1]]){
    wall(f,side+name+'端墙',s*29.401,z,0,d)
  }
  wall(f,side+'北玻璃',s*12.549,-13.25,0,-1);
  wall(f,side+'南玻璃',s*12.549,11.2,0,1)
}
for(const q of [
  [1,'接待室 C',42.805,-5.716,0,1],[1,'接待室 B',48.553,-5.716,0,1],
  [1,'接待室 A',55.205,-5.716,0,1],[1,'东阶梯北墙',53.279,3.618,0,-1],
  [1,'东阶梯南墙',45.117,10.945,0,1],[1,'西廊侧墙',-59.601,16.52,1,0],
  [1,'西廊尽端',-55.161,34.278,0,1],[1,'东侧折梯内侧',21.131,.558,0,1],
  [1,'西侧折梯内侧',-21.131,.558,0,1],[2,'展廊中央磨砂玻璃',4.65,-22.438,0,-1],
  [2,'东翼北墙',48.159,-16.647,0,-1],[2,'演播厅外西墙',-45.269,-21.062,-1,0],
  [2,'正门东侧折墙',10.958,15.698,0,-1],[2,'西廊尽端双门搭接',-61.416,33.998,-1,0],
  [2,'西廊尽端双门左扇',-61.416,34.427,-1,0],[2,'西廊尽端双门右扇',-61.416,33.569,-1,0],
  [2,'西廊尽端高窗',-60.083,36.27,0,1],[2,'东侧凹厅北边',35.149,-4.207,-1,0],
  [2,'创客空间隔墙',-54.262,20.188,0,-1],[2,'207 投影幕墙',-54.375,27.086,0,1],
  [2,'207 蓝色屏墙',-58.695,31.416,-1,0],[2,'207 东墙',-50.576,31.516,1,0],
  [3,'西横廊折墙',-31.424,17.365,0,-1],[3,'西天井北墙',-46.57,-16.554,0,-1],
  [3,'艺术大厅西南墙',28.04,9.563,1,0],[3,'艺术大厅回折',33.703,-1.813,1,0]
])wall(...q);
pass(plan.stats['上层侧廊端墙']===40,'上层侧廊端墙应有 40 处');
pass(plan.stats['可进入侧廊前室']===5,'开放前室数量');
pass(plan.stats['报告厅座席']===1000,'报告厅座席数量');
// The destination must be inside the named classroom, even if the
// other side of its wall also has a perfectly valid walking surface.
for(const [id,lo,hi] of [['r209',21.821,30.378],['r210',13.747,21.821]]){
  const q=plan.spots.find(t=>t.id===id);
  pass(q?.f===2&&q.x>-68.541&&q.x< -61.416&&q.z>lo&&q.z<hi,id+' 参观点不在教室内')
}
for(const q of detailStops){
  const stand=w.test(q.f,q.x,q.z),from=nav.connect(landingFor(q.f),q);
  pass(stand&&!stand.ramp&&Math.abs(stand.y-plan.levels[q.f])<.02,q.name+' 机位无平地');
  pass(from,q.name+' 无法从电梯到达');
  pass(!see(q.f,q.x,q.z,1.77,Math.sin(q.yaw),-Math.cos(q.yaw),.32),q.name+' 眼前有遮挡');
  views.push({id:q.id,f:q.f,name:q.name,metres:from?round(from.length):null})
}
for(const [f,name,x,z,u,v,max] of shortWalks){
  const a={x,z,f},b={x:u,z:v,f},path=nav.connect(a,b),back=nav.connect(b,a);
  pass(path&&back&&Math.max(path.length,back.length)<=max,f+'F '+name+' 不连通或绕行');
  walks.push({f,name,metres:path?round(path.length):null,reverse:back?round(back.length):null,max})
}
// The side landings are neither ground-floor walls nor empty space on
// the upper storey. Probe the visitor at each actual intermediate height.
for(const s of [-1,1])for(const [x,z,m] of [[21.16,-3.9,.5],[24.04,-3.9,1],[24.04,-1.105,1.5],[24.04,1.69,2],[20.235,1.69,2.5]]){
  const y=plan.levels[1]+m*(plan.levels[2]-plan.levels[1])/3;
  const foot=w.test(m>1.5?2:1,s*x,z,y);
  const ground=cast(new Vector3(s*x,y+1.77,z-433),new Vector3(0,-1,0),2.01);
  pass(foot?.ramp==='side'+s&&Math.abs(foot.y-y)<.03&&ground&&ground[1]>1.55,'折梯中间休息平台 '+[s*x,z]);
  landings.push({x:s*x,z,y,ground})
}
// A level strip is needed across both lobbies. Outboard of the glass,
// replay the surface at the centre of each of the four vestibule steps.
for(const s of [-1,1]){
  for(const x of [65.884,66.589,67.288,68.147]){
    const footing=w.test(1,s*x,sideSill.z);
    pass(footing&&!footing.ramp&&footing.y===plan.levels[1],'门厅地面不平 '+s*x)
  }
  const {inside,outside,rise,count,z}=sideSill;
  for(let i=0;i<count;i++){
    const x=s*(inside+(i+.5)*(outside-inside)/count);
    const y=plan.levels[1]+rise*(i+1)/count;
    const step=cast(new Vector3(x,y+1,z-433),new Vector3(0,-1,0),1.14);
    pass(step&&Math.abs(step[1]-1)<.017,'门槛踏步表面 '+s+' / '+i)
  }
}
// A vertical section through both gallery lips catches a room ceiling
// closing the court or the top of a wall exposed beyond its return.
const heights=[];
for(const [name,x,z,lo,hi] of [
  ['南天井西段',-59.32,23.7,10.4,10.87],['南天井中段',-53.88,23.98,10.4,10.87],
  ['南天井东段',-46.413,23.98,10.4,10.87],['北天井',-53.105,-9.137,10.4,10.87],
  ['209 门顶',-60.78,23.805,3.48,3.85],['207 门顶',-56.42,26.793,4.1,4.41],
  ['创客空间西端',-57.808,19.174,3.75,4.39]
]){
  const hit=cast(new Vector3(x,plan.levels[2]+2.368,z-433),new Vector3(0,1,0),9.77);
  const y=hit?round(hit[1]+2.368):null;
  heights.push({name,x,z,y,layer:hit?.[0]});pass(y>=lo&&y<=hi,name+' 上方剖面 '+y)
}
for(const p of teachingStops)pass(w.spotAt(p),p.id+' 走廊与座椅冲突');
const summary={teaching:teachingStops.length,heights:heights.length,walls:walls.length,views:views.length,walks:walks.length,landings:landings.length,failures};
write('../outputs/墙体与开口检查.json',JSON.stringify({summary,walls,heights,teachingStops,views,walks,landings},null,2));
console.log(summary);
assert.deepEqual(failures,[]);
