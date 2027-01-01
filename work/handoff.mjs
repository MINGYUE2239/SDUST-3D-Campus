// Prepare an end-user copy without changing the web build or earlier releases.
// Run after the exports and tests in MODELING.md. The target must be a new folder.
import {resolve,dirname,relative,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {existsSync,readFileSync as read,writeFileSync as write,copyFileSync,mkdirSync,readdirSync,statSync} from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const work=dirname(fileURLToPath(import.meta.url)),repo=dirname(work),out=resolve(repo,'outputs');
const target=resolve(process.argv[2]||join(out,'青岛校区与北门小吃街'));
assert(!existsSync(target),'Please choose a new destination');
const pages=['小吃街导览.html','北门实景补录.html','砚湖导览.html','图书馆导览.html','图书馆设施导览.html','打开校园漫游.html','校园图册.html','实拍对照.html'];
const projects=['北门实景补录.blend','北门实景补录.glb','北门实景补录.json','北门小吃街.blend','北门小吃街.glb','北门小吃街视角.json','图书馆室内外.blend','图书馆室内外.glb','设施视角.json','青岛校区建模工程.blend','山东科技大学青岛校区.glb','视角.json'];
const interior=[
 ['atrium','中庭服务台'],['main','正门与闸机'],['woodstair','西厅木阶梯'],
 ['auditorium','千人报告厅'],['vessel','孔子观欹'],['academy','山科书院'],
 ['new','新书借阅区'],['w6','西借阅区'],['quiet','冥想空间'],['e8','东阅览区']
];
const outdoor=[
 ['atlas/F45_砚湖红亭近景.jpg','砚湖红亭近景'],['sites/185_砚湖红亭.jpg','砚湖汀步与红亭'],
 ['sites/186_红亭内看砚湖.jpg','红亭内看砚湖'],['sites/189_砚湖紫藤廊.jpg','砚湖紫藤廊'],
 ['atlas/F46_从北汊看砚湖全景.jpg','从北汊看砚湖全景'],['sites/190_砚湖南岸木道.jpg','砚湖南岸木道'],
 ['sites/08_学苑餐厅.jpg','学苑餐厅'],['sites/10_学者餐厅.jpg','学者餐厅'],
 ['atlas/F37_B5 下沉庭院.jpg','B5 下沉庭院'],['atlas/F38_B1 连廊与 B5 北楼.jpg','B1 连廊与 B5 北楼'],
 ['atlas/F39_高地操场与西侧主席台.jpg','高地操场'],['atlas/F40_学者餐厅与钟楼广场.jpg','钟楼广场'],
 ['sites/25_校医院.jpg','校医院'],['atlas/F41_校医院南翼与院落.jpg','校医院南翼'],
 ['atlas/F42_繁星广场与大学生活动中心.jpg','繁星广场与大学生活动中心'],['atlas/F43_北门至圆厅的步行轴线.jpg','尤洛卡广场']
];
const json=name=>JSON.parse(read(join(out,name+'.json')));
const hash=p=>createHash('sha256').update(read(p)).digest('hex');
const poses=json('视角');
const packageFiles=[];
function path(name){
 const dest=join(target,name);assert(!relative(target,dest).startsWith('..'));
 mkdirSync(dirname(dest),{recursive:true});return dest
}
function copy(file,name){
 const p=path(name);
 copyFileSync(file,p);assert.equal(hash(file),hash(p),name);
 return p
}
const utf8=(name,str)=>write(path(name),str);
const index=poses.filter(q=>q.room);
assert.equal(index.length,63);assert(json('馆内导览检查').floorPlans.every(q=>q.samples===index.length));assert.equal(json('馆内导览检查').plates.length,44);
assert.equal(json('图册检查').links,294);assert.equal(json('对照页检查').points,420);
const lib=json('图书馆工程检查');
const amenityViews=json('设施视角'),sit=json('坐姿视线检查'),reach=json('室内设施通达检查');
assert.equal(lib.amenities,amenityViews.length);
assert.equal(reach.stopCount,lib.amenities);assert.equal(reach.reachable,reach.seats);
assert.equal(sit.seats,reach.seats);assert.equal(sit.issues,0);assert.deepEqual(reach.errors,[]);
assert.equal(lib.cameras,index.length+10+amenityViews.length);assert.equal(lib.first,index.find(c=>c.room==='atrium').index);
assert.equal(json('Blender检查').cameras,poses.length);
const audit=json('图书馆GLB导入检查');
const footing=json('沿途高度检查'),walks=json('漫游路线视线检查'),eyes=json('视线检查');
assert(!eyes.errors.length&&!eyes.uneven.length&&eyes.views===240);
assert(!footing.off.length&&footing.paths.length===56);
assert(walks.tours===30&&!walks.intersections);
assert(!json('馆内几何检查').errors.length&&!json('馆内实测').errors.length);
assert(!json('图册检查').errors.length&&!json('馆内导览检查').errors.length);
assert.equal(json('paths').destinations,240);
const lake=json('砚湖导览检查'),walked=json('逐区实走检查');
assert(!lake.errors.length&&lake.stops.length===12&&lake.plates.length===5);
assert.equal(walked.issues,0);assert.equal(walked.count,424+2*(lib.amenities+reach.landings+reach.openStalls));
assert.equal(json('站点分片检查').offline,hash(join(out,'打开校园漫游.html')));
assert.equal(json('站点分片检查').index,hash(join(repo,'docs','index.html')));
for(const name of ['glTF检查','图书馆glTF检查']){
 const m=json(name);assert.equal(m.issues.numErrors,0);assert.equal(m.issues.numWarnings,0);
 assert.equal(m.sha256,hash(join(out,m.file)));if(name==='图书馆glTF检查')assert.equal(audit.sha256,m.sha256)
}
const market=json('小吃街导览检查'),street=json('北门小吃街模型检查');
assert.equal(market.views.length,55);assert.equal(market.shops.length,174);
assert.equal(market.walks.length,10);
assert.equal(market.slots,market.interactiveMap);
assert.equal(market.slots,street.positions);
assert.equal(street.cameras,229);assert.equal(street.storefronts,84);
const repeat=json('原88处逐一复核');
assert.equal(repeat.locations.length,88);
assert.deepEqual(repeat.totals,{'招牌可辨':48,'局部可辨':8,'只见外形':6,'校正空间':4,'待核':22});
assert.equal(json('待补实拍清单').reduce((sum,r)=>sum+r.count,0),market.missing);
assert.equal(json('北门实景补录工程检查').poses,16);
const levels=json('北门上下层检查');
assert.equal(levels.did.length,2);
assert.equal(levels.routes.length,10);
assert(levels.did.every(s=>s.overRoad&&s.underRoad&&!s.failures.length));
assert(levels.trails.every(t=>!t.miss)&&levels.routes.every(t=>!t.failure));
const edited=json('北门小吃街工程检查');
assert.equal(edited.editable+edited.openings,market.slots);
assert.equal(edited.openings,7);
assert.equal(market.errors.length,0);assert.equal(street.errors,0);
assert.equal(street.cameras,json('北门小吃街视角').length);
assert.equal(json('北门小吃街工程检查').cameras,street.cameras);
for(const f of pages){
 const dest=path(f);
 if(f==='小吃街导览.html'){
   const guide=read(join(out,f),'utf8');
   assert(guide.includes('北门小吃街漫游.html'));
   utf8(f,guide.replaceAll('北门小吃街漫游.html','打开校园漫游.html'))
 }else copy(join(out,f),f);
 assert(!/(?:[c-d]:[\\/]+Users[\\/]|file:\/\/\/)/i.test(read(dest,'utf8')),f)
}
for(const f of projects)copy(join(out,f),'建模工程/'+f);
for(const name of ['北门实景补录工程检查','北门小吃街工程检查','北门小吃街模型检查','北门上下层检查','小吃街净空检查','小吃街网页实走','店招视角检查','逐格视角检查','砚湖核查','砚湖导览检查','逐区实走检查','室内设施通达检查','坐姿视线检查','馆内净空检查','站点分片检查','馆内导览检查','馆内实测','馆内几何检查','图书馆工程检查','图书馆glTF检查','图书馆GLB导入检查','paths','视线检查','沿途高度检查','漫游路线视线检查','浏览器检查','图册检查','对照页检查','Blender检查','glTF检查']){
 const file=name+'.json',s=read(join(out,file),'utf8');assert(!/file:\/\/\/|[a-z]:[\\/]+Users[\\/]/i.test(s),file);
 copy(join(out,file),'资料与校验/运行检查/'+file)
}
for(const name of readdirSync(join(out,'几何核对'))){
 if(!/^(?:0\d-.*\.png|.+\.csv|馆内取景核对\.json|核对统计\.json|中轴相机\.json|中轴渲染核对\.json)$/.test(name))continue;
 copy(join(out,'几何核对',name),'资料与校验/几何核对/'+name)
}
const folder='资料与校验/';
for(const name of ['北门全景取点.csv','北门全景取点.json','北门小吃街门面核对表.csv','北门小吃街门面核对表.json','原88处逐一复核.csv','原88处逐一复核.json','待补实拍清单.csv','待补实拍清单.json','北门小吃街核对.json','北门小吃街视角.json']){
 copy(join(out,name),folder+'几何核对/'+name)
}
const rename={'docs/studies.html':'../北门实景补录.html','docs/market.html':'../小吃街导览.html','docs/':'../打开校园漫游.html','docs/lake.html':'../砚湖导览.html','docs/compare.html':'../实拍对照.html','docs/index.html':'../打开校园漫游.html','docs/library.html':'../图书馆导览.html','docs/library-facilities.html':'../图书馆设施导览.html','docs/catalog.html':'../校园图册.html','media/library-atrium.jpg':'../预览图/I013_中庭服务台.jpg'};
for(const name of ['NORTH-STREET.md','LIBRARY.md','LIBRARY-FACILITIES.md','LIBRARY-WALLS.md','LIBRARY-FIELD.md','YAN-LAKE.md','SURVEY.md','MODELING.md','NOTICE.md']){
 const text=read(join(repo,name),'utf8')
   .replaceAll('](https://mingyue2239.github.io/SDUST-3D-Campus/','](docs/')
   .replace(/\]\((?!http)([^)]+)\)/g,(m,key)=>{
   const [part,suffix]=key.split(/(?=[?#])/u,2);
   if(rename[part])return ']('+rename[part]+(suffix||'')+')';
   if(key.startsWith('work/')||key==='LICENSE')copy(join(repo,key),folder+key);
   return m
 });
 utf8(folder+name,text)
}
for(const [id,name] of interior){
 const q=index.find(a=>a.room===id);
 copy(join(out,'hall-shots',id+'.jpg'),'预览图/'+q.name.split(' ')[0]+'_'+name+'.jpg')
}
for(const [file,name] of outdoor)copy(join(out,file),'预览图/'+name+'.jpg');
for(let floor=1;floor<=8;floor++)copy(join(out,'hall-maps',floor+'F.png'),'预览图/楼层位置图/'+floor+'F.png');
for(const file of ['馆内取景核对.jpg','图书馆工程抽查.png','Blender抽查P185.png'])copy(join(out,file),'预览图/'+file);
const summary=json('几何核对/馆内取景核对');
const instructions=`山东科技大学青岛校区    青岛校区与北门小吃街
────────────────────────

从「小吃街导览.html」选择日景、夜景和店招
拖动预览图中线比对昼夜。在“原 88 处复核”里按证据筛选。在“逐店核对”里沿排查看 174 个位置。“下一处待补”循环查看 36 处，其中 22 处缺少可辨画面。
在“逐店核对”里点“看全街”或“看相邻”可在图上切换门面，核对名称和来源。
从“选路线”选地道、地面过街、连棚或公寓横街。按 [ 和 ] 切换店招。
从“北门实景补录.html”查看四组近景，其中美食城入口对应 S073，正新鸡排对应 S006，厨四哥和小宋烧烤的位置待核。
照片来自不同时间，店铺排序和尺寸含估算，详见资料与校验下的 NORTH-STREET.md。

从「砚湖导览.html」进入湖畔
挑选岸边或空中的机位，或选择“踏石入红亭”，沿汀步自动走进亭子。
点实景核对可查看 5 组机位，并通过来源链接查阅校方照片。

从「图书馆设施导览.html」选择座椅、电梯、卫生间和自助设备。按 R 试坐，按 [ 或 ] 换座，按 G 切换阅读灯。
进入轿厢后，点面板楼层或使用数字键 1 至 8 选层。

从「图书馆导览.html」进入馆内
选 1F–8F 查看楼层位置图。点击编号切换预览，扇形表示镜头朝向。
点“走进中庭”或下方房间图片，浏览器会从对应位置进入 3D 模型。
请在同一文件夹保留全部网页，使用支持 WebGL 2 的 Chrome 或 Edge。
若从压缩包打开，请先解压到同一目录。首次启动需解码模型，请等几秒。

在馆内
  数字 6      从室外到二层正门
  W A S D     行走，鼠标拖动环顾，滚轮调整视角
  M 或 E      选楼层。点地点名直接到达，点“步行”沿楼梯和通道前往
  Esc         中断自动步行
  F           从馆内切到航拍，飞行时 Q 降低、E 升高
  Home        回到图书馆南广场
  H           当层资料与帮助
  T           调整时间、天气、画质
  手机        左侧摇杆移动，拖动转向，点“楼层”选地点

建议先看
  2F 正门 → 中庭服务台 → 3F 孔子观欹 → 4F 山科书院 → 8F 冥想空间
  1F 西厅木阶梯 → 24小时自习室 → 千人报告厅 → 舞台
  校园图册可搜索 B5、学者餐厅、高地操场、校医院、繁星广场。

如何比对
  选「比对 → 显示核对点」。黄圈为照片标记，绿点为模型投影。
  视图为模型截图，可叠加本机照片。打开学校原始资料需要联网。
  学校云浏览  https://yyl.sdust.edu.cn/    场景 → 图书馆室内
  44 处同名实景和 19 个补充视角，共 63 个馆内点。试试进入 302、8 号研讨室和外文图书借阅室。
  ${summary.all.n} 个点在 432 × 324 画幅上的中位偏差为 ${summary.all.median} 像素。
  此数仅反映画面中的位置，不能用来判断建筑实测误差。

通行核对
  在 ${eyes.views} 个地面视点检查脚下位置，另检查 ${footing.paths.length} 段台阶、坡道或桥面。
  ${walks.tours} 条自动路线全长约 ${(walks.metres/1000).toFixed(2)} 公里，已检查镜头轨迹与模型的相交。
  这些检查仅针对模型，不代表实际通行条件。

还原范围
  米制模型。图书馆可进入一至八层主要公共区，九至十三层只建中庭可见部分。
  未制作地下层、非开放房间及其他楼宇内部。层高依据设计资料。
  墙线、座位数、窗格、开间和家具位置仍有估算。无实测一比一保证。
  本项目为个人制作，供虚拟参观使用，请勿据此现场导航或施工。
  资料来源、说明与署名见「资料与校验」文件夹。`;
const projectGuide=`

建模工程
  北门小吃街.blend / .glb  独立街区含 229 台相机，详见北门小吃街视角.json。
  北门实景补录.blend / .glb  四处近景共 16 台相机，Blender 文件按场景切换。
  图书馆室内外.blend       推荐 Blender 4.4。默认第 13 帧，左右键换镜头。
  第 1–63 帧为室内，第 64–73 帧为外景，第 74–187 帧为设施机位。
  图书馆室内外.glb         馆内外、前庭及 187 台相机。一层楼面为局部零点。
  青岛校区建模工程.blend    含图书馆的全校工程。
  山东科技大学青岛校区.glb  全校交换文件。各构件使用米制，保留相机和材质。
  视角.json                校园坐标下的 360 台相机，X 向东，Y 向上，Z 向南。

“预览图”包含八张楼层位置图、室内和室外预览及 Blender 抽查图。
“资料与校验”中 LIBRARY.md 对应楼层索引，SURVEY.md 对应逐处依据。
模型用于漫游，非打印切片。保存手工修改时请另存一份。
`;
utf8('使用说明.txt','\ufeff'+(instructions+projectGuide).replaceAll('\n','\r\n'));

async function sheet(isHall){
 const cards=isHall?['atrium','auditorium','academy','e8'].map(id=>{
   const q=index.find(a=>a.room===id);
   return ['hall-shots/'+id+'.jpg',q.name.split(' ')[0],q.name.split(' · ')[1]]
 }):[0,1,2,3,4,5].map(i=>{
   const [file,name]=outdoor[i];
   return [file,(file.startsWith('atlas')?'F':'P')+file.split('/').pop().split('_')[0].replace('F','').padStart(3,'0'),name]
 });
 const w=1080,h=isHall?675:608,pad=54,gap=20,W=w*2+gap+2*pad,H=202+(h+gap)*cards.length/2+68;
 const page=createCanvas(W,H),g=page.getContext('2d');
 const fg='#f6f7ee',accent='#ddbe8b',jade='#a9c4b5';
 g.fillStyle='#102e27';g.fillRect(0,0,W,H);
 function txt(s,x,y,font,c=fg,align='left'){
   g.textAlign=align;g.fillStyle=c;g.font=font;g.textBaseline='middle';g.fillText(s,x,y)
 }
 const sans='"Microsoft YaHei","SimHei",sans-serif',serif='"STSong","SimSun",serif';
 const icon=()=>{g.save();g.translate(pad,60);g.strokeStyle=accent;g.lineWidth=3.1;
   for(let i=0;i<8;i++){g.beginPath();g.moveTo(8+i*11,92);g.lineTo(8+i*11,14+Math.abs(i-3.5)*4);
     g.stroke()}
   g.strokeRect(0,1,93,93);g.fillStyle='#102e27';g.fillRect(26,61,41,39);g.strokeRect(29,65,35,29);g.restore()
 };icon();
 txt('S D U S T     /     Q I N G D A O',pad+134,64,'600 23px Arial',accent);
 txt(isHall?'图书馆室内导览':'砚湖与红亭',pad+131,130,'bold 61px '+serif);
 txt('山东科技大学青岛校区',W-pad,77,'500 37px '+sans,fg,'right');
 txt(isHall?'1 — 8 层公共空间     /     63 个视点':'240 个地面视点     /     54 个航拍视点',W-pad,136,'27px '+sans,jade,'right');
 for(const [j,[image,id,label]] of cards.entries()){
   const im=await loadImage(join(out,image));
   const x=pad+(j%2)*(w+gap),y=202+(j>>1)*(h+gap);
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   g.drawImage(im,x,y,w,h);
   const fade=g.createLinearGradient(x,y+h*.69,x,y+h);
   fade.addColorStop(0,'rgba(4,21,17,0)');fade.addColorStop(.48,'rgba(4,21,17,.21)');fade.addColorStop(1,'rgba(4,21,17,.87)');
   g.fillStyle=fade;g.fillRect(x,y+h*.69,w,h*.31);
   txt(label,x+34,y+h-48,'bold 38px '+sans);
   txt(id,x+w-35,y+h-48,'bold 32px Consolas',accent,'right')
 }
 txt('模型漫游截图',pad,H-46,'25px '+sans,jade);
 txt('S D U S T    ·    3 D',W-pad,H-46,'22px Arial',accent,'right');
 const file=isHall?'图书馆室内总览.jpg':'校园精修总览.jpg';
 utf8('预览图/'+file,page.toBuffer('image/jpeg',93))
}
await sheet(true);await sheet(false);
function scan(dir){
 for(const entry of readdirSync(dir,{withFileTypes:true})){
   const f=join(dir,entry.name);
   if(entry.isDirectory())scan(f);
   else if(entry.isFile()){
     const name=relative(target,f).replaceAll('\\','/');
     assert(statSync(f).size>0,name);
     packageFiles.push({name,bytes:statSync(f).size,sha256:hash(f)})
   }
 }
}
scan(target);
utf8('资料与校验/SHA256.txt',packageFiles.map(v=>v.sha256+'  '+v.name).join('\n')+'\n');
const browserOnly=process.argv[3];
if(browserOnly){
 const portable=resolve(browserOnly);
 assert(!existsSync(portable),'Choose a new, empty directory for the offline edition');
 for(const f of packageFiles){
   const a=f.name;
   if(!pages.includes(a)&&!(a.startsWith(folder)&&!a.startsWith(folder+'运行检查'))&&a!=='预览图/I013_中庭服务台.jpg')continue;
   const dst=join(portable,a);
   mkdirSync(dirname(dst),{recursive:true});copyFileSync(join(target,a),dst);assert.equal(hash(dst),f.sha256)
 }
 write(join(portable,'使用说明.txt'),'\ufeff'+(instructions+'\n\n本包包含浏览版。资料与校验下的 YAN-LAKE.md 和 LIBRARY.md 分别介绍砚湖与图书馆。\n').replaceAll('\n','\r\n'))
}
console.log('Prepared',packageFiles.length,'files,',Math.round(packageFiles.reduce((n,f)=>n+f.bytes,0)/1048576),'MiB');
