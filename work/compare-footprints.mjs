// Review aid, never applied automatically to model coordinates. The detector
// may see a roof, a single wing, multiple joined blocks, or no building at all.
import clip from 'polygon-clipping';
import {createCanvas} from '@napi-rs/canvas';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {inside} from './collision.js';
import assert from 'node:assert/strict';
const data=JSON.parse(readFileSync('modeldata.json'));
const detected=JSON.parse(readFileSync('geo/cmab.json'));
const root='../outputs/几何核对/';
mkdirSync(root,{recursive:true});
const {min,max,abs,hypot,round}=Math;
function mass(p){
 let area=0,x=0,z=0;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[j],[c,d]=p[i],s=a*d-b*c;
   area+=s;x+=(a+c)*s;z+=(b+d)*s;
 }
 if(!area)return [0,0,0];
 return [abs(area)*.5,x/(3*area),z/(3*area)]
}
function extent(r,i){
 const rings=[r.p,...(r.holes||[])];
 let [area,x,z]=mass(r.p);x*=area;z*=area;
 for(let h of rings.slice(1)){
   const [a,u,v]=mass(h);area-=a;x-=a*u;z-=a*v
 }
 const X=r.p.map(p=>p[0]),Z=r.p.map(p=>p[1]);
 const name=r.tags?.['name:zh']||r.tags?.name||String(r.id);
 return {i,id:r.id,name,rings,area,x:x/area,z:z/area,l:min(...X),r:max(...X),t:min(...Z),b:max(...Z),estimated:r.codeEstimated}
}
function overlap(m,r){
 if(m.r<=r.l||m.l>=r.r||m.t>=r.b||m.b<=r.t||m.area<=0||r.area<=0)return 0;
 const polygons=clip.intersection(m.rings,r.rings);
 let i=0;for(const geom of polygons)geom.forEach((v,j)=>{i+=mass(v)[0]*(j?-1:1)});
 const score=i/(m.area+r.area-i);
 assert(score>=-.0001&&score<=1.0001);
 return min(1,max(0,score))
}
const model=data.buildings.map(extent);
const refs=detected.records.map(extent).filter(r=>r.area>0&&inside(r.x,r.z,data.boundary));
assert(model.every(o=>o.area>0));
const candidates=[],best=new Map();
for(let m of model){
 for(let r of refs){
   const score=overlap(m,r);if(!score)continue;
   const dx=m.x-r.x,dz=m.z-r.z,dist=hypot(dx,dz);
   candidates.push({m,r,score,dx,dz,dist,relative:m.area/r.area})
 }
}
candidates.sort((a,b)=>b.score-a.score);
const scores=[],paired=new Set(),taken=new Set();
for(let pair of candidates){
 const {m,r,score,relative}=pair;
 if(!best.has(m))best.set(m,pair);
 if(!paired.has(m)&&!taken.has(r)&&score>=.40&&relative>=.55&&relative<=1.8){
   best.set(m,pair);scores.push(pair);paired.add(m);taken.add(r)
 }
}
assert(paired.size===taken.size&&scores.length>0);
function percentile(list,f){
 if(!list.length)return null;
 const x=list.slice().sort((x,y)=>x-y),n=(x.length-1)*f,i=Math.floor(n);
 return +((x[i]+(n-i)*((x[i+1]??x[i])-x[i])).toFixed(3))
}
const median=list=>percentile(list,.5);
const summary={records:model.length,referenceRoofs:refs.length,paired:scores.length,
 unpaired:model.length-scores.length,medianIoU:median(scores.map(a=>a.score)),
 medianCentroidGap:median(scores.map(a=>a.dist)),p90CentroidGap:percentile(scores.map(a=>a.dist),.9),
 medianDx:median(scores.map(a=>a.dx)),medianDz:median(scores.map(a=>a.dz))};
console.log(summary);
const note='比较的是项目平面登记轮廓与 CMAB 自动识别屋顶，包含连廊、裙房及分翼。没有实地测量或整体平移。差值不可解读为定位精度。';
const rule='按重叠面积与并集面积之比从高到低一对一匹配。比值至少 0.40，面积比 0.55 至 1.80。只统计通过筛选的配对。';
const attribution='地图数据 © OpenStreetMap contributors / ODbL 1.0  ·  CMAB © Zhang, Zhao & Long (2025) / CC BY 4.0  ·  文档中列有变换方式与许可链接。';
writeFileSync(root+'核对统计.json',JSON.stringify({note,rule,...summary,source:detected.source,base:data.source},null,2)+'\n');
const rows=[['序号','记录 ID','名称','中心 X (m)','中心 Z (m)','轮廓面积 (m²)','对照结果','候选 CMAB ID','候选面积 (m²)','交并比','X 差 (m)','Z 差 (m)','形心间距 (m)','楼号需核实']];
for(const m of model){
 const p=best.get(m),r=p?.r;
 const type=paired.has(m)?'配对':!p?'无重叠':p.score<.4?'少量或部分重叠':p.relative<.55||p.relative>1.8?'面积差较大':'候选已匹配其他轮廓';
 rows.push([m.i+1,m.id,m.name,m.x.toFixed(2),m.z.toFixed(2),m.area.toFixed(1),type,
   r?.id,r?.area.toFixed(1),p?.score.toFixed(3),p?.dx.toFixed(2),p?.dz.toFixed(2),p?.dist.toFixed(2),m.estimated?'估位':''])
}
function csv(rows,file){
 writeFileSync(root+file+'.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n')
}
csv(rows,'逐栋核对');
const unmatched=[['CMAB ID','中心 X (m)','中心 Z (m)','屋顶面积 (m²)','提示']];
for(const r of refs.filter(r=>!taken.has(r)).sort((a,b)=>b.area-a.area)){
  const f=candidates.find(q=>q.r===r);
  unmatched.push([r.id,r.x.toFixed(2),r.z.toFixed(2),r.area.toFixed(1),f?'可能与 '+f.m.name+' 部分重叠':'缺少重叠，可能误识别'])
}
csv(unmatched,'未配对的识别轮廓');

// The proof sheet puts both datasets in one metre frame. All layers use the
// same local transform. Do not rubber-sheet an individual building to fit.
function sheet(file,region,subtitle,extent,step=100){
 const [x0,z0,x1,z1]=extent;
 const W=2760,H=1820,w=W-164,h=1230,L=82,T=296;
 const scale=min(w/(x1-x0),h/(z1-z0)),cx=(x0+x1)*.5,cz=(z0+z1)*.5;
 const X=x=>W*.5+(x-cx)*scale,Z=z=>T+h*.5+(z-cz)*scale;
 const c=createCanvas(W,H),g=c.getContext('2d');
 const ink='#163c39',green='#0e665b',rust='#cb5934',paper='#f7f6f0',mist='#536762';
 function rect(x,y,a,b,col){g.fillStyle=col;g.fillRect(x,y,a,b)}
 function type(text,x,y,size,color=ink,bold=false,align='left'){
    g.font=(bold?'bold ':'')+size+'px "Microsoft YaHei UI","Microsoft YaHei",Arial,sans-serif';
    g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.fillText(text,x,y)
 }
 function path(rings,fill,stroke,line=1.5,open=false){
   g.beginPath();
   for(let r of rings){
     r.forEach(([x,z],i)=>i?g.lineTo(X(x),Z(z)):g.moveTo(X(x),Z(z)));
     if(!open)g.closePath();
   }
   if(fill){g.fillStyle=fill;g.fill('evenodd')}
   if(stroke){g.lineWidth=line;g.strokeStyle=stroke;g.stroke()}
 }
 function dot(x,z,r,col){g.fillStyle=col;g.beginPath();g.arc(X(x),Z(z),r,0,Math.PI*2);g.fill()}
 rect(0,0,W,H,paper);
 rect(L,61,69,7,green);type('SDUST    /    青岛校区        模型与资料核对',L,106,31,green,true);
 type(region,L,177,58,ink,true);type(subtitle,L,247,28,mist);
 let u=1490;
 for(let [s,a] of [['模型轮廓',summary.records],['一对一配对',summary.paired],['未配对',summary.unpaired],['配对形心距离中位数',summary.medianCentroidGap.toFixed(2)+' m']]){
    rect(u-33,106,2,110,'#ccd6d0');type(s,u,121,25,mist);type(String(a),u,185,52,ink,true);u+=275
 }
 type('全校统计  /  含连廊、门厅、分翼与裙房',W-L,245,24,mist,false,'right');
 g.save();g.beginPath();g.rect(L,T,w,h);g.clip();
 rect(L,T,w,h,'#e8ede8');path([data.boundary],'#fdfbf4','#aebbb3',2);
 g.lineJoin='round';g.lineCap='round';
 for(let v of data.greens)path([v.p,...v.holes],'#edf1de');
 for(let v of data.waters)path([v.p,...v.holes],'#b9dadd','#a3c4c9');
 for(let v of [...data.roads,...data.pathLinks,...data.walks])path([v.p],null,'#dbdbd1',max(1,scale*(v.w||4.67)),true);
 for(let x=Math.ceil((cx-w/(2*scale))/step)*step;x<cx+w/(2*scale);x+=step){
    rect(X(x),T,1,h,'#2b483621');
    if(X(x)>L+35)type(String(x),X(x),T+22,19,mist,false,'center')
 }
 for(let z=Math.ceil((cz-h/(2*scale))/step)*step;z<cz+h/(2*scale);z+=step){
    rect(L,Z(z),w,1,'#2b483621');type(String(z),L+8,Z(z),19,mist)
 }
 const on=r=>X(r.r)>=L&&X(r.l)<W-L&&Z(r.b)>T&&Z(r.t)<T+h;
 for(let m of model.filter(on))path(m.rings,'#117b662b',green,scale>1?2.6:1.8);
 for(let r of refs.filter(on))path(r.rings,'#e8653b14',rust,scale>1?2.2:1.45);
 for(let q of scores.filter(u=>on(u.m))){
   path([[[q.r.x,q.r.z],[q.m.x,q.m.z]]],null,'#4e5149',1.6,true);
   dot(q.r.x,q.r.z,scale>1?4.9:3.2,rust);dot(q.m.x,q.m.z,scale>1?4.9:3.2,green)
 }
 if(scale>1){
   const placed=[];
   for(let m of model.filter(on).sort((a,b)=>b.area-a.area)){
     if(m.area*scale*scale<1630)continue;
     const x=X(m.x),y=Z(m.z),size=scale>2?21:18;
     const tag=(m.name.match(/^([GJ][ABC]?\d+|S1|B\d+)/)?.[1]||m.name.replace('山东科技大学','').replace(/^山海花园(\w)区$/,'$1 区'));
     const id=String(m.i+1),label=m.area*scale*scale>4720&&tag.length<10?id+'  '+tag:id;
     const r=label.length*size*.418+4;
     if(x<L+r||x>W-L-r||y<T+58||y>T+h-22)continue;
     let v=[-25,25,-42,42].find(t=>placed.every(([a,b,k])=>abs(x-a)>k+r||abs(y+t-b)>size+9));if(!v)continue;
     placed.push([x,y+v,r]);g.font='bold '+size+'px "Microsoft YaHei UI","Microsoft YaHei"';
     g.lineWidth=6.6;g.strokeStyle='#fffdf4ea';g.textAlign='center';g.strokeText(label,x,y+v);
     type(label,x,y+v,size,ink,true,'center')
   }
 }
 let len=step*scale;
 rect(W-L-58-len,T+h-103,len+42,78,'#fffefaeb');
 rect(W-L-37-len,T+h-53,len,5,ink);rect(W-L-37-len,T+h-63,4,15,ink);rect(W-L-41,T+h-63,4,15,ink);
 type(step+' m',W-L-37-len*.5,T+h-80,21,ink,true,'center');
 g.restore();
 let p=L;
 for(let [col,t] of [[green,'模型平面登记轮廓'],[rust,'CMAB 识别的屋顶'],['#4e5149','配对形心连线']]){
    rect(p,1577,44,6,col);type(t,p+58,1580,27,ink,true);p+=391
 }
 type('校园局部坐标以米为单位，图上方朝北门。编号对应逐栋核对表。',W-L,1580,25,mist,false,'right');
 type(note,L,1646,28,ink);type(rule,L,1690,27,mist);
 rect(L,1730,w,1,'#c3cdc7');type(attribution,L,1763,22,mist);
 writeFileSync(root+file+'.png',c.toBuffer('image/png'))
}
sheet('01-全校轮廓','校园总图','并列保留差异，优先复核未配对与年代变化明显的区域。',[-1810,-973,1175,340],200);
sheet('02-教学中轴','教学区与南门','J1 的弧形楼体较长，较早期屋顶数据只覆盖其中一段。图书信息中心按校方公开资料保留。',[-511,-511,550,74]);
sheet('03-学生社区','公寓、餐厅与运动场','B1 和 B5 结合设计资料与施工报道。部分连廊在屋顶数据中连成大块。',[-645,-945,816,-405]);
sheet('04-西部校区','大学科技园与山海花园','住宅密集区存在方向不一的投影偏移，楼间距、楼高与立面仍需现场测量。',[-1810,-545,-432,317]);
sheet('05-科创园区','科创园区与若水园','科技创新中心和东大门采用校方项目资料，未用较早的识别结果替换新建筑。',[388,-699,1170,-105],100);
