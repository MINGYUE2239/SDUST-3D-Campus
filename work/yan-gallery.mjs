// Self-contained Yan Lake field guide. The only photographs referenced are
// external links. The in-page plates are captured from the offline model.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {loadImage,createCanvas} from '@napi-rs/canvas';
import {poolId,gauges,southRim,gallery} from './yan-plan.mjs';
import {cameras,lakePhotos} from './yan-lens.js';
import {excursions} from './excursions.js';
import {views as angles} from './airspace.js';
const out='../outputs';
const site=process.env.SHOT_DIR||resolve(out,'sites'),atlas=process.env.ATLAS_PATH||resolve(out,'atlas');
const dir=process.env.YAN_DIR||resolve(out,'lake-aligned');
const json=f=>JSON.parse(read(f,'utf8'));
const campus=json('modeldata.json'),q=campus.yan;
const tour=excursions(campus).find(t=>t.name==='踏石入红亭');
const selected=json(resolve(site,'pose-check.json')),aerial=json(resolve(atlas,'checks.json'));
const trace=json(resolve(dir,'views.json')),poses=json(resolve(out,'视角.json'));
const audit=json(resolve(out,'砚湖核查.json'));
assert(tour&&tour.dest===186);
for(let item of [selected,aerial,trace])assert.deepEqual(item.errors,[]);
assert.equal(trace.views.length,lakePhotos.length);
async function image(file,width=1440,shape){
 const v=await loadImage(file);
 if(shape)assert.deepEqual([v.width,v.height],shape);
 else assert(Math.abs(v.width/v.height-16/9)<.004,file);
 const w=Math.min(v.width,width),h=Math.round(w*v.height/v.width);
 const c=createCanvas(w,h),g=c.getContext('2d');
 g.imageSmoothingQuality='high';g.drawImage(v,0,0,w,h);
 return 'data:image/webp;base64,'+c.toBuffer('image/webp',91).toString('base64')
}
const entries=[
 ['F45','红亭近景','把视线放低到屋檐旁，六条屋脊从宝顶展开。白色石阶下，木栏沿岸向北，汀步从另一边接向东岸。'],
 ['P185','东岸红亭','沿左边的扶栏走，右手边是芦苇。走到汀步尽头，先登两级接岸踏步，再上亭基。'],
 ['P187','三列汀步','站在亭前回望东岸，看石块在弯道上的排布。内侧石块略短，三列之间留出水隙。'],
 ['P186','亭内观湖','从朱柱之间看水面，抬头看挑出的斗拱、青绿彩枋和六边形藻井。可以绕石桌走动。'],
 ['P188','北汊小桥','木桥横跨两片水面交汇的窄口。面向南侧，能看到水面上的低堰和通往大湖的两条岸线。'],
 ['P191','西北弧堰','从道路桥往西看，弧形石堰把两岸连起来。堰顶按航拍中露出水面的浅色石带建模。'],
 ['F46','北汊上空','从西北向东南俯瞰，小水面、支汊桥和北岸步道从近处排向湖心。'],
 ['P189','紫藤长廊','沿廊架和木凳走向弧形石阶。廊柱、梁下的藤蔓和穗状花序在模型中分开制作。'],
 ['P30','砚湖题名石','在亲水平台回望题名石。环形铺装从石刻前铺向扇形台阶，后方可见长廊。'],
 ['P190','南岸木道','从木道望向临水平台，顺着木栏向东走，可到达正看石塔的位置。'],
 ['P4','三座石塔','面向北岸，比较三座石塔的高低和间距。细杆与石塔分开建模，水面会反射红亭和树影。'],
 ['F44','南岸向北','把南岸平台、湖中三座石塔、东北红亭和北侧球场放在同一画面中观察。']
];
const stops=[];
for(const [k,title,desc] of entries){
 const flying=k[0]==='F',n=Number(k.slice(1)),p=flying?angles[n]:campus.places[n];
 const id=k[0]+String(n).padStart(3,'0'),link=(flying?'flight':'place')+'='+n;
 const cam=poses.find(q=>q.name.startsWith(id+' '));
 assert(cam&&cam.name.endsWith(p.name),k);
 let file;
 if(flying){
    const name=k[0]+String(n).padStart(2,'0')+'_'+p.name;
    assert(aerial.shots.includes(name),name);file=resolve(atlas,name+'.jpg')
 }else{
    const shot=selected.seen.find(s=>s.id===n);assert(shot&&shot.name===p.name,k);
    assert(shot.position.every((v,j)=>Math.abs(v-cam.position[j])<.025),'Stale camera '+id);
    file=resolve(site,shot.file)
 }
 stops.push({id,n,title,desc,link,level:flying?'航拍':'步行',pos:[p.x,p.z],yaw:p.yaw,img:await image(file)})
}
const notes=[
 ['正南俯瞰','三座石塔围成三角形。用北侧排球场的四角、岸边球场、红亭和桥的相对位置估计透视。','水面边界以可见的驳岸为准。树冠遮住的部分、远端小水面与两组场地之间的间距仍有偏差。','山科金秋'],
 ['西北俯瞰','这里能同时看到支汊桥、浅色弧堰、北侧小桥和大湖。沿水面轮廓调整了北汊弯道和步道分叉。','桥台下方和驳岸背面不可见，石块分缝、桥栏构造和堰顶高程为推估。照片拍摄时的远景和校内建筑可能与现状不同。','山科秋景'],
 ['南岸平视','从临水平台看红亭与三座塔。将三根细杆与各塔分别定位，保留它们之间的水面。','相机离栏杆的距离和镜头焦距从画面反算。水位及细杆实际用途没有资料可确认。','山科金秋'],
 ['东岸近景','扶栏沿汀步左侧转弯，右边是芦苇。用亭侧九排内能辨认的石面中心对照弧度和列距。','照片没有拍全入口。模型为 18 排、每排 3 块，总数、缝宽及靠岸处的级数仍需实测。','九月山科霞光美'],
 ['西岸长焦','从西岸看同一座亭子。翘角、朱柱与后排柱子的重合关系帮助确定方向，木栏的转角也可见。','亭基有遮挡，斗拱、彩绘和座凳形状按局部照片推估。雪、树形、光照与水中倒影由场景实时模拟。','元宵雪景']
];
const studies=[];
for(const [i,v] of trace.views.entries()){
 const [title,desc,limit,album]=notes[i],k=lakePhotos[i];
 assert.equal(k.file+'.jpg',v.file);assert.deepEqual(v.pose,cameras[i]);
 assert(v.dots.length>=5&&v.dots.every(p=>p.camera<.094));
 const numbers=v.dots.map(p=>p.error).sort((a,b)=>a-b);
 const half=Math.floor(numbers.length/2);
 const median=(numbers[half]+numbers[numbers.length-1-half])/2;
 const stop=stops.find(s=>s.link===(i===4?'flight=45':v.id));assert(stop);
 studies.push({title,desc,album,limit,link:stop.link,position:stop.title,file:k.file,source:k.source,photo:k.image,
   w:v.width,h:v.height,dots:v.dots,median:+median.toFixed(1),img:await image(resolve(dir,v.file),1600,[v.width,v.height])});
}
const near=([x,z])=>x>-390&&x< -146&&z>-855&&z< -584;
const rings=name=>campus[name].filter(q=>q.p.some(near)).map(q=>q.p);
const lines=[...campus.roads,...campus.pathLinks].filter(q=>q.p.some(near)).map(q=>[q.p,q.tags?.highway==='service'?5.6:2.04]);
const map={
 water:campus.waters.find(q=>q.id===poolId).p,land:rings('buildings'),fields:rings('sports'),lines,
 bridges:[q.spill.points,southRim,gallery,q.trace],landmarks:[q.pavilion,q.marker,...q.towers],gauges,
 wood:[[-262.933,-770.49],[-268.17,-774.27],[-278.88,-771.13],[-283.05,-764.652]],
 groves:campus.instances.filter(([k,x,,z])=>k.startsWith('proto_tree')&&near([x,z])).map(([,x,,z,s])=>[x,z,2.91*s])};
const data={stops,studies,map,walk:tour.id,paths:audit.paths.routes.length,checks:studies.reduce((n,v)=>n+v.dots.length,0)};
const html=read('yan-gallery.html','utf8').replace('__GUIDE__',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
write(resolve(out,'砚湖导览.html'),html);
console.log({stops:stops.length,views:studies.length,marks:data.checks,KiB:Math.round(Buffer.byteLength(html)/1024)});
