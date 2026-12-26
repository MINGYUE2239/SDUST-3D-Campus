// Generate the public field notes and a sortable local handoff from the
// exact same place indices and evidence used by the offline viewer.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {general,observations,evidence} from './evidence.js';
import {views} from './airspace.js';
import {libraryAudit} from './library-audit.mjs';
const read=f=>JSON.parse(readFileSync(f,'utf8'));
const root='../outputs/几何核对/',d=read('modeldata.json'),s=read(root+'核对统计.json'),a=read(root+'中轴相机.json');
const place=d.places,ids=new Set(observations.flatMap(o=>o.ids));
const stalls=place.filter(q=>q.type==='楼号'),approx=stalls.filter(q=>q.estimated);
const aliases=stalls.filter(q=>!q.estimated).map(q=>q.name);
assert.equal(ids.size+stalls.length,place.length);
assert.equal(s.records,d.buildings.length);
const all=new Set(),refs=o=>o.refs.map(([text,url])=>'['+text+']('+url+')').join(' · ');
const rows=[['机位序号','名称','类型','楼号待核实','机位 X (m)','机位 Z (m)','现场资料支持的部分','估计与限制','检索别名','参考链接']];
for(let [id,q] of place.entries()){
 const o=evidence(q,id);
 assert.notEqual(o,general,q.name);
 assert(o.seen&&o.inferred&&o.refs.length>=2,q.name);
 assert(q.type==='楼号'||ids.has(id));
 for(const [text,url] of o.refs){
   assert(text&&new URL(url).protocol==='https:',text);
   all.add(url)
 }
 rows.push([id,q.name,q.type,q.estimated?'估位':'',q.x,q.z,o.seen,o.inferred,q.alias,o.refs.map(([text,url])=>text+' '+url).join(' | ')])
}
const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
writeFileSync(root+'漫游点实景依据.csv','\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
const pixels=readFileSync(root+'中轴照片投影.csv','utf8').trim().split(/\r?\n/).slice(1).map(r=>r.split(','));
assert.equal(pixels.length,a.features);
const residuals=pick=>pixels.filter(pick).map(x=>Number(x.at(-1))).sort((a,b)=>a-b);
const n=residuals(x=>x[0]==='A'||x[0]==='B'),cTest=residuals(x=>x[0]==='C'),west=residuals(x=>x[0]==='D');
assert(n.length===20&&cTest.length===10&&west.length===12);
const cMedian=(cTest[4]+cTest[5])/2;
function groundStats(key){
 const values=residuals(x=>x[0]===key);
 const mid=(values[Math.floor(values.length/2)]+values[Math.floor((values.length-1)/2)])/2;
 return values.length+' 个点的像面差值中位数为 '+mid.toFixed(2)+' 像素，最大 '+values.at(-1).toFixed(2)+' 像素。'
}
const median=n.length%2?n[(n.length-1)/2]:(n[n.length/2-1]+n[n.length/2])/2;
const list=['# 青岛校区校园与图书馆核对记录','',
  '从网页按 H 可以查看当前地点依据，也可以选择其他地点。以下按建筑或相邻景观归组，共有 '+place.length+' 个步行视角和 '+views.length+' 个航拍视角。表内去重后有 '+all.size+' 个资料链接，一部分为同一来源的不同页面。外部网站可能更新、下线或要求登录。','',
  ...libraryAudit(root),
  '## 比例和误差','',
  '以米为建模单位。优先使用校方公开的设计尺度，在校园总图和地图轮廓上定位。实拍用于识别立面、材料、楼号和邻接关系。设计、在建、建成照片可能来自不同年份。有些立面只能从斜向航拍观察。','',
  '- **平面轮廓**　'+s.note+s.rule+' 本版有 '+s.records+' 条校内模型登记轮廓，含连廊、分翼和附楼。对照 '+s.referenceRoofs+' 条 [CMAB 轮廓](https://doi.org/10.6084/m9.figshare.27992417)，其中 '+s.paired+' 对通过筛选，'+s.unpaired+' 条模型轮廓未配对。通过筛选的形心间距中位数为 '+s.medianCentroidGap+' 米，90 分位数为 '+s.p90CentroidGap+' 米，交并比中位数为 '+s.medianIoU+'。连体屋面、分翼、较新建筑与自动识别遗漏尤其容易造成偏差。没有自动平移楼体。',
  '- **照片投影**　J1 门洞净宽约 '+a.portal+' 米，双塔正面中心距约 '+a.towerSpacing+' 米。按两幅中轴照片调节相机位置、方向和焦距，取 GLB 上的塔楼、过梁、门楼、图书馆特征以及龙柱底座记录，重新投到缩放后的照片坐标。前两幅共 '+n.length+' 个手动选点，像面差值中位数 '+median.toFixed(2)+' 像素，最大 '+n.at(-1).toFixed(2)+' 像素。',
  '- **第三机位**　取校方新闻网的另一张正中视角，按门楼和图书馆定位。单独检查 J1 双塔上沿、门洞过梁以及六根龙柱的顶部。对应 '+cTest.length+' 个点的偏差中位数为 '+cMedian.toFixed(2)+' 像素，最大 '+cTest.at(-1).toFixed(2)+' 像素。',
  '- **西区科技园**　沿用 692 × 390 的建成航拍，核对工程实训中心的两级顶冠、玻璃幕墙、裙房，以及综合服务楼的檐口与入口。'+west.length+' 个点的像面差值中位数为 '+((west[5]+west[6])/2).toFixed(2)+' 像素，最大 '+west.at(-1).toFixed(2)+' 像素。',
  '- **适用范围**　'+a.message,
  '- **研究院南面**　参照校方 1024 × 768 的落成照片定位女儿墙、裙房、挑檐、雨篷与牌匾。'+groundStats('E'),
  '- **学术交流中心宾馆**　对照 1024 × 768 的正面照片，检查两道红砖墙、四处窗台、门楣与玻璃雨篷。'+groundStats('F'),
  '- **科技创新中心西翼与研究院**　对照校方 1263 × 625 毕业典礼现场，核对运动场东侧的裙楼、红色格栅、塔楼侧面与研究院南北楼的五处檐角。'+groundStats('G'),
  '- **科创园西看台**　对照 1024 × 384 学院运动会照片，从足球场向西核对挑檐、主席台墙顶、两扇门与两扇窄窗。'+groundStats('H'),
  '- **泰山广场旗台**　对照升旗活动上方视角，核对两块宣传屏、J1 的塔楼石材、两颗石球和北岸灯柱。'+groundStats('I'),
  '- **J1 西翼**　对照 2015 年青岛新闻网秋景中楼梯间山墙、檐线、中央塔楼与西桥。旧照中尚无图书信息中心，模型保留现有建筑。'+groundStats('J'),
  '- **J1 北立面**　[2026 年迎新现场](https://huagong.sdust.edu.cn/info/1037/6840.htm)可见北连廊连续玻璃和东塔竖窗。[材料学院活动照](https://news.sdust.edu.cn/info/1166/84495.htm)另见西侧楼号、东侧屋顶设备。'+groundStats('T')+' 照片中有帐篷，只采用上部的建筑。两侧花园和浅色长棚位置由后勤航拍推算。',
  '- **J1 南立面**　[化工学院校友合影](https://huagong.sdust.edu.cn/info/1066/6641.htm)可辨南面两排各七个开间。'+groundStats('U')+' 以此检查前后塔楼分段、立面腰线、蓝色玻璃及连廊。过梁位置综合中轴航拍和合影两种角度估计。',
  '- **J1 窗列**　两翼按五层主体与靠近双塔的局部六层制作。自下而上各层窗列计数为 '+a.wingBaysByFloor.join('、')+'。这里记录的是模型内分组，实拍遮挡的背立面和个别封窗需补拍。',
  '- **名人园**　以[校方云游览](https://yyl.sdust.edu.cn/)“人文景观”中的名人园俯瞰与地面全景核对三条园路、弧廊、拼石铺地与[十尊铜像](https://www.sdust.edu.cn/info/1038/23802.htm)。按三处路口估计比例、朝向和位置，斜石牌与像座留出脚部间隙。姿态按可见剪影概括，人物身份与未能辨认的碑文未作推断。',
  '- **图书馆东翼**　对照基建处建成照，检查主楼与东裙房檐线、红色大窗、竖片和不对称格栅。'+groundStats('K')+' 原照顶部在两条横向亮度剖面上均可区分 61 道窄亮带。已核对 GLB 东侧 '+a.libraryFins.total+' 道遮阳片，其中 '+a.libraryFins.full+' 道落在两旁。',
  '- **图书馆南门廊**　对照青岛科技大学来访照片中的外门楣、两进门框、玻璃和显示屏。'+groundStats('L')+' 合影遮挡的台阶不纳入本次计算。',
  '- **J11 东门**　根据校友工作处 1280 × 853 正面照片复核弧墙与六跨点支式玻璃雨篷。取导出模型上排七个、下排六个钢架节点的圆环中心和六处门楣转折。'+groundStats('M')+' 两侧竖牌采用较新的学生代表大会照片。',
  '- **J4 门廊**　对照安全学院 1088 × 690 的 J4 楼前合影，核对左墙、顶梁、门框、电子屏、铭牌和两级踏步。'+groundStats('N')+' 只用于检查局部形状。楼层和入口在整栋楼上的位置仍是推估。',
  '- **泰山广场俯拍**　以[后勤管理处航拍秋景](https://houqin.sdust.edu.cn/info/1097/2450.htm)的竖直视角定位圆花坛、六尊龙柱、J2 和 J3 檐角、院内地面、旗台、墨水河两岸与 J1。'+groundStats('O')+' J1 屋顶格架及两处塔顶落差按第二张斜视航拍复核。老照片右侧尚未建成图书馆。',
  '- **风雨操场俯拍**　对照[后勤管理处山科金秋](https://houqin.sdust.edu.cn/info/1097/2445.htm)，比较足球场四角、跑道切点与弯顶、看台前后沿、七片篮球场及十片排球场的中心。'+groundStats('P')+' 画面右侧是北边，排球场由西到东分为四、二、四三组。',
  '- **图书馆南立面航拍**　依据[校方迎新实景](https://www.sdust.edu.cn/info/1034/26449.htm)判断两侧各 13 片竖向遮阳板、台阶旁阶梯状花池、铺装条带和树池。'+groundStats('Q')+' [建设项目第 7 页](https://www.governbond.org.cn/uploadFiles/37/attachFiles/202503/46bc9354-2985-4aab-816f-ddde340eb178.pdf#page=7)给出的设计层高为首层 5.4 米、二层 6 米、三至十一层 5 米、最上两层 4.2 米，室内外高差 0.6 米。模型按二层南入口推定标高，不以设计值替代竣工测量。',
  '- **J3 西门**　以[外国语学院双选会](https://waiyu.sdust.edu.cn/info/1038/10324.htm)门厅正照为准，另查[学院合影](https://waiyu.sdust.edu.cn/info/1042/10349.htm)上方的白钢梁。'+groundStats('S')+' 雨篷深度、侧窗宽度与玻璃厚度为估计。模型展示关门时的状态。',
  '- **图书馆南广场正视**　[姜旭拍摄的正面照](https://www.sdust.edu.cn/info/1415/24659.htm)可见底层玻璃、凹入的红色翼墙和台阶。'+groundStats('R')+' 广角照片宽度仅 689 像素。踏步数、树位、格栅进深、分缝和花池尺度按照片推测。',
  '- **读书少女**　结合[校报的方位说明](https://news.sdust.edu.cn/info/1009/5045.htm)与校方实景中的楼角、双排步道、垂柳和坐凳，将石像定位到 J2 东北侧花园，未用文字推断碑文。',
  '- **核对方式**　打开“实拍对照.html”可放大查看，按需从来源网站加载原图。按 M 可在漫游地图选择 '+Object.values(a.cameras).filter(c=>!c.pose).length+' 个航拍机位或 '+Object.values(a.cameras).filter(c=>c.pose).length+' 个地面机位。漫游默认视场更宽，地面站位靠近同一取景点。校准计算另用各自的主点、焦距和横滚角，参数写入“中轴相机.json”。',
  ...Object.entries(a.cameras).map(([k,c])=>'  - [照片 '+k+' · '+c.name+']('+c.url+')　'+c.description),
  '- **缺少的实测资料**　全校统一坐标和高程控制点、分栋竣工总图、立面尺寸及朝向明确的门牌近照。可使用这些资料复核窗格、楼层、场地净宽、台阶与坡度。当前仅用于室外可视化。','',
  '## 建筑、道路与景观','',general.seen+' '+general.inferred+' '+refs(general),'',
  '| 地点 | 可核对的特征 | 仍需确认 | 资料 |','|---|---|---|---|'];
for(const o of [...observations].sort((a,b)=>a.ids[0]-b.ids[0])){
 const label=o.ids.map(id=>place[id].name+(place[id].estimated?'（估位）':'')).join('、');
 list.push('| '+label+' | '+o.seen+' | '+o.inferred+' | '+refs(o)+' |')
}
list.push('','## 学生公寓楼号','',
 '地图另列 '+stalls.length+' 个公寓门前视角。楼号索引、社区实拍和公开地图支持的信息不同，无法据此确认每扇门的位置。B1 和 B5 在生活类中单独列出。','',
 '- 标注估位的 '+approx.length+' 处为 '+approx.map(q=>q.name).join('、')+'。其中 GC2 与 GC4、GC12 与 GC14 两组公寓之间的广场有校方实拍，具体门牌位置仍需现场核实。',
 '- 其余索引为 '+aliases.join('、')+'。楼号沿用公开地图，入口朝向、开间、空调机位、背立面和局部阳台仍有推估。',
 '- [2023 年学生手绘的校园示意](https://oshwhub.com/kontornl/idc-sdustqd-map-pub)支持 B 区和 C 区的楼组排布，没有具体门牌点位。另据[校内植被研究图 5](https://html.rhhz.net/CHDLXX/html/d24cf18e-6dd6-4f45-9cc7-459bfed01501.htm#Figure5)可辨 J6 与 J4 之间的 S2，楼牌安装位置仍待近照核实。','',
 ...['A','B','C'].map(c=>{const i=place.findIndex(q=>q.type==='楼号'&&q.name.startsWith('G'+c));return '- '+c+' 区　'+refs(evidence(place[i],i))}),'',
 '| 楼号或楼组 | 照片与记录 | 待核实部分 | 资料 |','|---|---|---|---|',
 ...[['GA13','GA13'],['GB2','GB2'],['GC2、GC4','GC2'],['GC5、GC7、GC9','GC7'],['GC6','GC6'],['GC11、GC13、GC15、GC17','GC11'],['GC12、GC14','GC12']].map(([label,k])=>{
   const i=place.findIndex(q=>q.name===k&&q.type==='楼号');
   assert(i>=0,'楼号缺失 '+k);
   const row=evidence(place[i],i);
   return '| '+label+' | '+row.seen+' | '+row.inferred+' | '+refs(row)+' |'
 }),'',
 '## 重做核对','',
 '在 work 目录构建后运行 `npm.cmd run survey`。outputs 下的“几何核对”目录包含五张分区图、模型轮廓与未配对屋面表、漫游点实景依据、相机参数和逐点投影表。CSV 中的 X、Z 为本地模型米制坐标，漫游点坐标代表观察位置。统计覆盖登记轮廓，不能用于导航或工程放样。','',
 '地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，依 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 使用。CMAB 数据由 Zhang、Zhao 与 Long 提供，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，经过局部裁切、投影转换和简化。详见 [NOTICE.md](NOTICE.md)。','');
writeFileSync('../SURVEY.md',list.join('\n'));
console.log({places:place.length,dorms:stalls.length,estimatedDorms:approx.length,urls:all.size,projections:pixels.length,medianAB:+median.toFixed(2),medianC:+cMedian.toFixed(2)})
