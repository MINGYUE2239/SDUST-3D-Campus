import {streetNote} from './market-survey.js';
import {entryFor} from './hall-records.mjs';
import {general,evidence} from './evidence.js';
import {views} from './airspace.js';

export function showEvidence(data,position,selected,flight,mode,floor,rooms=[],shop=null){
 const get=id=>document.getElementById(id);
 const pick=get('refPick');
 if(!pick.length){
    pick.add(new Option('青岛校区全景','-1'));
    for(let i=0;i<data.places.length;i++){
       const q=data.places[i];
       pick.add(new Option(q.name+(q.estimated?' · 估位':''),String(i)));
    }
 }
 // Only list the indoor entry while viewing its floor. Legacy exterior
 // camera numbers and the offline comparison page remain stable.
 pick.querySelector('option[value="-2"]')?.remove();
 pick.querySelector('option[value="-3"]')?.remove();
 if(shop)pick.add(new Option(shop.group+' · '+shop.name,'-3'));
 const closest=floor&&rooms.filter(q=>q.f===floor).map(q=>({
    q,d:Math.hypot(position.x-q.x,position.z+433-q.z)
 })).sort((a,b)=>a.d-b.d)[0];
 const stop=closest&&closest.d<3.6?closest.q:null;
 if(floor)pick.add(new Option('图书馆 · '+floor+'F'+(stop?' · '+stop.name:''),'-2'));
 function fill(){
   const i=Number(pick.value),q=data.places[i];
   const {seen,inferred,refs}=i===-3&&shop?(shop.note??streetNote(shop)):i===-2?insideNote(floor,stop,rooms):q?evidence(q,i):general;
   get('refSeen').textContent=seen;
   get('refGap').textContent=inferred;
   const refsBox=get('refLinks');
   refsBox.replaceChildren();
   for(const [text,url] of refs){
     const a=document.createElement('a');a.textContent=text;a.href=url;
     a.target='_blank';a.rel='noopener noreferrer';refsBox.append(a)
   }
 }
 let id=-1;
 if(mode==='fly'){
    if(flight>=0&&flight!==1)id=views[flight].place
 }else if(data.places[selected])id=selected;
 else if(selected===501||selected===502)id=3;
 else{
   let closest=89;
   for(let [i,q] of data.places.entries()){
     const r=Math.hypot(position.x-q.x,position.z-q.z);
     if(r<closest){closest=r;id=i}
   }
 }
 pick.value=String(shop?-3:floor?-2:id);pick.onchange=fill;fill();
 get('helpSheet').scrollTop=0;
 get('helpSheet').querySelector('.bodycopy').scrollTop=0;
}

function insideNote(f,stop,rooms){
 if(stop){
   const details=entryFor(stop,rooms);
   const seen='一二三四五六七八'[f-1]+'层 · '+stop.name+'　'+details.seen+'。';
   const more=details.refs.some(a=>a[1]==='https://yyl.sdust.edu.cn/')?[]:[['美丽科大云浏览','https://yyl.sdust.edu.cn/']];
   return {seen,inferred:details.limits+' '+details.instruction+'。',refs:details.refs.concat(more)}
 }
 const floors=['','一层有北侧与西侧门厅、24 小时自习室、书屋、报告厅门厅和通向二层的木阶梯。馆内报告厅的舞台、木饰面、红色座席和两侧电子屏参照校方活动照。','二层由正门进入，可见闸机、总服务台、中庭回廊和悬梯，沿西侧连廊可到演播厅、视听空间、头脑风暴室、悦享空间和微课堂。','三层北廊有 14 间研讨室，南侧有新书区，东侧有艺术大厅、摄影展廊和讲习所，西侧有孔子观欹与档案馆门厅。','四层有借阅区、山科书院与绘画展区。','五层按不同朝向的实景配置浅色阅读桌、藏书架和分区座椅。','六层参考四个方向的借阅区，分别处理书架与靠窗阅览桌。','七层参考东南西北四个借阅区的成列书架及阅览席。','八层中央是冥想区，北侧有报刊阅览区，南侧是外文图书借阅室，东、西两侧有窗边阅览席。'];
 return {seen:floors[f]+' 主要依据「美丽科大云浏览 → 场景 → 图书馆室内」中的实景。',inferred:(f===1?'千人报告厅位于东侧的判断依据包括校方入场通知。朝向、座位排数、出入口和台阶尺寸为推估。':'')+'按设计层高建模。墙线、房间位置、开间、家具数量及通道位置依照片估计。电梯为楼层切换，未模拟轿厢。请勿用于现场导航。',refs:[
  ['学校云浏览','https://yyl.sdust.edu.cn/'],
  ...(f===1?[
    ['舞台正面','https://gc.sdust.edu.cn/info/1053/3824.htm'],
    ['报告厅侧面','https://news.sdust.edu.cn/info/1122/81804.htm'],
    ['席位后方','https://jijian.sdust.edu.cn/info/1151/2236.htm'],
    ['报告厅入场通知','https://zzb.sdust.edu.cn/info/1038/3061.htm']
  ]:[]),
  ['基建处实景','https://jijian.sdust.edu.cn/info/1151/2529.htm'],
  ['设计层高 · 第 7 页','https://www.governbond.org.cn/uploadFiles/37/attachFiles/202503/46bc9354-2985-4aab-816f-ddde340eb178.pdf#page=7'],
  ['校方图书馆照片','https://www.sdust.edu.cn/info/1415/24659.htm']
 ]};
}
