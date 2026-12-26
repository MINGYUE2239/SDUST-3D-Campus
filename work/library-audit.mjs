// Offline field index. Only scene identifiers and measurements in model space
// belong in the handoff. Source panoramas and news images stay on their sites.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {strict as assert} from 'node:assert';
const tour='https://yyl.sdust.edu.cn/';
const study='https://www.sdust.edu.cn/info/1415/24659.htm';
const structures='https://jijian.sdust.edu.cn/info/1151/2529.htm';
const spec='https://www.governbond.org.cn/uploadFiles/37/attachFiles/202503/46bc9354-2985-4aab-816f-ddde340eb178.pdf#page=7';
const auditorium=['https://gc.sdust.edu.cn/info/1053/3824.htm','https://news.sdust.edu.cn/info/1122/81804.htm','https://jijian.sdust.edu.cn/info/1151/2236.htm'];
// The descriptions are for comparison, not a survey of the university.
const records=[
  ['north westgate','玻璃出入口、柱面和门厅陈设','廊宽、开门净宽、与相邻房间的连接'],
  ['allnight bookhouse','学习桌、书架、隔挡和窗边座席','外墙内边线、桌距、进深及总座位'],
  ['foyer','厅门、门楣、墙面和候场走廊','厅门到座席的距离、标高衔接'],
  ['auditorium rostrum audrear','舞台、红色座椅、侧屏和台阶式排布','24 排及排距、横通道、台口宽度、舞台高度和边梯位置'],
  ['service','面向公共走廊的门厅外观','仅表现外厅，封闭房间内部未建'],
  ['woodstair','木质阶梯、扶手、座垫与空间开口','阶梯宽度、级高及侧边过渡'],
  ['main','主入口玻璃、门框和进馆方向','门洞间距、内外地面接缝和机位'],
  ['atrium lightwell stairs','环形服务台、回廊、玻璃栏板、悬梯及天窗','中庭净跨、栏板分格、悬梯角度、上部可见轮廓'],
  ['brain share','讨论桌椅、软座和隔墙开口','房间开间、隔墙和陈设方位'],
  ['micro studio','课堂与演播空间、桌椅、屏幕和背景','隔墙、设备外形和位置'],
  ['books cinema','书屋隔断、座椅、视听设备与地面材质','通道、可用座位数、家具间隔'],
  ['window','展示带、屏幕和展框组合','展示图案重绘，间距和长度推估'],
  ['archive','档案馆入口与公共门厅','门厅纵深，未复原库房'],
  ['new westread','书架、导引和窗侧座位','书架列数、桌椅位置和通道宽度'],
  ['discuss relax','研讨桌、玻璃隔断、休闲家具','隔断宽度、落位及地面分区'],
  ['art red vessel','展墙、展台、灯带与欹器轮廓','展陈文字及图案简化，比例与位置推估'],
  ['academy paint','木作格栅、展示壁龛、长桌和坐具','展品与字画简化，开间及木作间距推估'],
  ['n4 s4 n5 s5 n6 s6 n7 s7 n8','分区入口、导引柱、顶面及书架方向','重复书架组、窗格、桌椅行列和过道宽度'],
  ['e5 e6 e7 e8 w5 w6 w7 w8','侧向借阅区的灯具、书架和阅览席','桌椅与窗边距离、柜体间距及书架总量'],
  ['quiet','安静休息区、木饰面、灯光及座位','房间边界、软装和光照'],
  ['news','报刊陈列与阅览家具','展示内容简化，陈列架、阅览桌数量和间距推估']
];
export function libraryAudit(dir){
  const p=JSON.parse(gunzipSync(read('.cache/plan.gz')));
  const cams=JSON.parse(read('../outputs/视角.json')).filter(v=>v.room);
  const groups=new Map();
  for(const [ids,seen,guess] of records)for(const key of ids.split(' ')){
    assert(!groups.has(key),key);groups.set(key,[seen,guess])
  }
  assert.equal(cams.length,p.spots.length);assert.equal(groups.size,cams.length);
  const ids=new Set(p.spots.filter(q=>q.ref).map(q=>q.ref));
  assert.equal(ids.size,44);assert.equal(p.spots.length,50);
  const rows=[['相机','楼层','场景','漫游键','建模依据','云浏览场景标识','模型楼面 Y (m)','模型机位 X (m)','模型机位 Y (m)','模型机位 Z (m)','主要对照项','待实测或简化部分','来源','补充来源','补充来源 2']];
  for(const q of p.spots){
    const c=cams.find(c=>c.room===q.id);
    assert(c&&c.floor===q.f&&c.reference===q.ref,q.id);
    assert(Math.abs(q.x-c.position[0])<.02&&Math.abs(q.z-433-c.position[2])<.02,q.id);
    const cloud=!!q.ref,src=cloud?[tour,study]:q.f===1?auditorium:[structures,study];
    rows.push([c.name.split(' ')[0],q.f,q.name,q.id,cloud?'云浏览 > 场景 > 图书馆室内 > '+q.f+' 层 > '+q.name:q.f===1?'校方报告厅照片':'基建处与校方中庭照片',q.ref,p.levels[q.f],...c.position.map(x=>x.toFixed(3)),...groups.get(q.id),src[0],src[1],src[2]||''])
  }
  const escape=v=>'"'+String(v).replaceAll('"','""')+'"';
  write(dir+'馆内核对.csv','\ufeff'+rows.map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n');
  const lenses=JSON.parse(read('.cache/plates.json'));
  assert.equal(lenses.length,ids.size);
  const measure=list=>{
    const v=list.map(p=>p.after).sort((a,b)=>a-b),n=v.length;
    if(n===0)return {n};
    return {n,median:+((v[(n-1)>>1]+v[n>>1])/2).toFixed(2),p90:v[Math.ceil(n*.9)-1],max:v.at(-1)}
  };
  function report(list){
    return {all:measure(list),fit:measure(list.filter(v=>!v.hold)),extra:measure(list.filter(v=>v.hold))}
  }
  const table=[['场景标识','漫游键','楼层','场景','对照要素','点序','取点类型','模型 X (m)','模型 Y (m)','模型 Z (m)','照片横 (px)','照片纵 (px)','投影横 (px)','投影纵 (px)','距离 (px)','画幅宽 (px)','画幅高 (px)','来源']];
  const meta={
    description:'人工选取可见轮廓、构件与家具。fit 点用于校正透视相机，extra 点未参与相机拟合。几何与取景均参考同一批照片，不能独立验证尺寸。左上角为原点，向右、向下为正。三维坐标按漫游模型的米制坐标，视场角为纵向角度，yaw、pitch 为弧度。',
    grid:[432,324],...report(lenses.flatMap(l=>l.marks)),views:[]
  };
  for(const a of lenses){
    const q=p.spots.find(s=>s.id===a.id);
    assert(q?.ref);assert.deepEqual(q.plate,a.pose);
    meta.views.push({id:q.id,cloud:q.ref,level:q.f,room:q.name,features:a.title,camera:a.pose,...report(a.marks)});
    for(const [j,m] of a.marks.entries()){
      assert(Math.abs(Math.hypot(m.photo[0]-m.pixel[0],m.photo[1]-m.pixel[1])-m.after)<.018,'check '+q.id);
      table.push([q.ref,q.id,q.f,q.name,a.title,j+1,m.hold?'未参与取景拟合':'取景拟合',...m.xyz,...m.photo,...m.pixel,m.after,...meta.grid,tour])
    }
  }
  write(dir+'馆内照片投影.csv','\ufeff'+table.map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n');
  write(dir+'馆内取景核对.json',JSON.stringify(meta,null,2)+'\n');
  return [
    '## 图书馆室内','',
    '在[美丽科大云浏览]('+tour+')里选择“场景 → 图书馆室内”，再按楼层找同名空间。模型中有 '+ids.size+' 个对应视角。二层中庭另设 3 个取景点，参照[基建处实景]('+structures+')与[学校报道]('+study+')。一层千人报告厅另设 3 个取景点，参照[舞台]('+auditorium[0]+')、[侧面]('+auditorium[1]+')和[后排]('+auditorium[2]+')。这 6 个补充机位不计入全景点位。','',
    '楼层间距依照[项目文件第 7 页]('+spec+')。按校园模型统一基准，一至八层的楼面 Y 依次为 '+p.levels.slice(1,9).join('、')+' 米。台阶和舞台的相机高度会随地面变化。九至十三层只建中庭可见部分，地下层不开放。','',
    '在[图书馆导览](https://mingyue2239.github.io/SDUST-3D-Campus/library.html)选择“比对 → 显示核对点”。以 432 × 324 为基准，手工标出 '+meta.all.n+' 个窗角、门套、柱脚、桌沿等位置。用 '+meta.fit.n+' 个点估计透视机位，另 '+meta.extra.n+' 个点未用于拟合。全部标记的中位偏差为 '+meta.all.median+' 像素，后者为 '+meta.extra.median+' 像素，最大偏差为 '+meta.all.max+' 像素。所有点都来自建模参考图，不能当作独立测量。','',
    '“馆内照片投影.csv”逐行列出参考图坐标、模型点及投影位置，“馆内取景核对.json”按场景记录相机和偏差。图像的原点在左上角。照片取景是推算值，人物漫游的视线高度另设为 1.77 米。','',
    '本地“几何核对/馆内核对.csv”给出全部 '+p.spots.length+' 个机位、云浏览场景标识、模型坐标和每个房间的核对项。X 向东、Y 向上、Z 向南，以米计。机位是建模后的观察位置，不能当作实拍相机坐标。家具与展陈没有逐件实测。详见[楼层与资料说明](LIBRARY.md)。',''
  ];
}
