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
import {registeredViews} from './hall-register.mjs';
import {observations,entryFor} from './hall-records.mjs';
export function libraryAudit(dir){
  const p=JSON.parse(gunzipSync(read('.cache/plan.gz')));
  const cams=JSON.parse(read('../outputs/视角.json')).filter(v=>v.room);
  assert.equal(cams.length,p.spots.length);assert.equal(Object.keys(observations).length,cams.length);
  const ids=new Set(p.spots.filter(q=>q.ref).map(q=>q.ref));
  assert.equal(ids.size,44);assert.equal(p.spots.length,63);
  const rows=[['相机','楼层','场景','漫游键','建模依据','云浏览场景标识','模型楼面 Y (m)','模型机位 X (m)','模型机位 Y (m)','模型机位 Z (m)','主要对照项','待实测或简化部分','来源','补充来源','补充来源 2','补充来源 3','补充视角所依的云浏览场景']];
  const docs=['# 图书馆逐区实景核对','','[图书馆导览](docs/library.html)可以同时查看各角度的模型图、照片来源和推估项。选择“比对”查看匹配的透视机位，点击“进入漫游”实地查看模型。校方照片只链接原站。','',
    '在[美丽科大云浏览]('+tour+')的场景列表中展开图书馆室内，按楼层找相应空间。44 个场景各有一张按参考图拟合的模型图。另有 '+(p.spots.length-ids.size)+' 个补充观察位置，其中二层 6 处综合室内全景和活动图。报告厅和中庭主要参照校方照片。表中只有直接对应全景的机位标出场景编号。测量的是模型投影与图上标记的位置差，照片无法证明隐蔽部分和实际尺寸。',''];
  let floor=0;
  for(const q of p.spots){
    const c=cams.find(c=>c.room===q.id);
    assert(c&&c.floor===q.f&&c.reference===q.ref,q.id);
    assert(Math.abs(q.x-c.position[0])<.02&&Math.abs(q.z-433-c.position[2])<.02,q.id);
    const info=entryFor(q,p.spots),src=info.refs.map(v=>v[1]),num=c.name.split(' ')[0];
    assert(src.length>=1&&src.length<=4,q.id);
    rows.push([num,q.f,q.name,q.id,info.instruction,q.ref||'',p.levels[q.f],...c.position.map(x=>x.toFixed(3)),info.seen,info.limits,...Array.from({length:4},(_,i)=>src[i]||''),info.parent]);
    if(floor!==q.f){
      floor=q.f;
      docs.push('## '+floor+' 层','','机位与区域 | 照片核对内容 | 推估或简化 | 查阅来源','--- | --- | --- | ---');
    }
    const link='docs/index.html?room='+encodeURIComponent(q.id);
    docs.push('['+num+' '+q.name+']('+link+')'+(q.ref?' · '+q.ref:' · 补充')+' | '+info.seen+' | '+info.limits+' | '+info.refs.map(([name,url])=>'['+name+']('+url+')').join(' · ')+(info.parent?'（入口 '+info.parent+'）':''));
    if(p.spots[p.spots.indexOf(q)+1]?.f!==floor)docs.push('');
  }
  write('../LIBRARY-FIELD.md',docs.join('\n').trimEnd()+'\n');
  const escape=v=>'"'+String(v).replaceAll('"','""')+'"';
  write(dir+'馆内核对.csv','\ufeff'+rows.map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n');
  const anchors=registeredViews(p);
  const positions=[['楼层','区域','漫游键','对应云浏览','模型 X','模型 Z','云浏览取景换算 X','云浏览取景换算 Z','平面位置差 (m)','观察方向差 (度)','局部调整或不比较原因']];
  for(const q of anchors)positions.push([q.f,q.name,q.id,q.ref,q.x,q.z,q.sx,q.sz,q.delta??'',q.yaw??'',q.note]);
  write(dir+'馆内取景位置.csv','\ufeff'+positions.map(row=>row.map(escape).join(',')).join('\r\n')+'\r\n');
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
    '在[美丽科大云浏览]('+tour+')里选择“场景 → 图书馆室内”，再按楼层找同名空间。模型中有 '+ids.size+' 个对应视角。二层中庭另设 3 个取景点，参照[基建处实景]('+structures+')与[学校报道]('+study+')。一层千人报告厅另设 3 个取景点，参照[舞台]('+auditorium[0]+')、[侧面]('+auditorium[1]+')和[后排]('+auditorium[2]+')。另设二层 203、204、206、207、209、210 六间活动空间的内部观察机位。东厅木阶梯、三层展廊、8 号研讨室、新书区室内和八层南区也有补充取景。共 '+(p.spots.length-ids.size)+' 个补充视角，单独统计。','',
    '楼层间距依照[项目文件第 7 页]('+spec+')。按校园模型统一基准，一至八层的楼面 Y 依次为 '+p.levels.slice(1,9).join('、')+' 米。台阶和舞台的相机高度会随地面变化。九至十三层只建中庭可见部分，地下层不开放。','',
    '在[图书馆导览](docs/library.html)选择“比对 → 显示核对点”。以 432 × 324 为基准，手工标出 '+meta.all.n+' 个窗角、门套、柱脚、桌沿等位置。用 '+meta.fit.n+' 个点估计透视机位，另 '+meta.extra.n+' 个点未用于拟合。全部标记的中位偏差为 '+meta.all.median+' 像素，后者为 '+meta.extra.median+' 像素，最大偏差为 '+meta.all.max+' 像素。所有点都来自建模参考图，不能当作独立测量。','',
    '“馆内取景位置.csv”记录原有建筑坐标与云浏览机位的平面对照。逐层以中庭中心线和北侧电梯厅等处配准。二层西侧 4 处的入口图与落点不同，按门号和相邻关系布置，表中不计算这几处位置差。机位来自建模参考，不能用来评估实地尺寸精度。','',
    '“馆内照片投影.csv”逐行列出参考图坐标、模型点及投影位置，“馆内取景核对.json”按场景记录相机和偏差。图像的原点在左上角。照片取景是推算值，人物漫游的视线高度另设为 1.77 米。','',
    '本地“几何核对/馆内核对.csv”给出全部 '+p.spots.length+' 个机位、云浏览场景标识、模型坐标和每个房间的核对项。X 向东、Y 向上、Z 向南，以米计。机位是建模后的观察位置，不能当作实拍相机坐标。家具与展陈没有逐件实测。详见[逐区实景核对](LIBRARY-FIELD.md)和[楼层与资料说明](LIBRARY.md)。',''
  ];
}
