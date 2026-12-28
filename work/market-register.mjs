// Build the public reference register and the static guide from one inventory.
// Unit numbers belong to the model only. X/Y are east and north in metres.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {storeWalk,previousShops} from './market-doors.js';
import {streetNote,surveyCount,sources} from './market-survey.js';
import {booth,returnRow,gableRow,inscription} from './market-plan.js';
const base='../outputs/';
const {street}=JSON.parse(readFileSync('modeldata.json','utf8'));
const cameras=JSON.parse(readFileSync(base+'北门小吃街视角.json','utf8')).filter(c=>c.kind==='店招');
const doors=storeWalk(street);
assert.equal(doors.length,surveyCount);assert.equal(cameras.length,surveyCount);
assert.deepEqual(doors.slice(0,22).map(q=>q.name),previousShops);
const modules=[...street.bays.map(q=>({...q,kind:'固定门面'})),...street.kiosks.flatMap(q=>Array.from({length:q.n},(_,i)=>({...booth(q,i),kind:'摊位'})))];
const rows=new Map(),used=new Set();
const dir=a=>Math.abs(Math.sin(a))>.707?(a>0?'南 → 北':'北 → 南'):(Math.cos(a)>0?'西 → 东':'东 → 西');
const printable=row=>row==='西列'?'天和公寓沿街':row;
const fixed=x=>+x.toFixed(3);
for(const m of modules){
 const group=printable(m.row);
 if(!rows.has(group))rows.set(group,[]);
 rows.get(group).push(m)
}
const gaps={
 '八号楼南面':['east','杨国福以东可见黄、绿或灰红色牌。2024 年有米线、塔斯汀、牛肉板面等，照片中字样和顺序不能再确认。'],
 '天和公寓沿街':['west','蜜雪冰城与糕点之间的黄色门楣，只能读出图形轮廓。'],
 '公寓南面':['stroll','约 49–56 秒之间镜头有切换，保留三家相邻顺序及第四块黑牌的可见残字，其余门面保留示意。'],
 '七号楼南面':['stroll','约 31–35 秒，南京灌汤包右侧只可见连续灯箱，留空。'],
 '后巷西口':['stroll','约 35–37 秒，益禾堂旁可见红色店招，文字与宽度待核。'],
 '八号楼后巷':['stroll','约 42–44 秒，超市旁还有多家小店。远处招牌被遮挡，数量与后排长度为估计。'],
 '巷中西窗':['west','侧向照片可见沿街彩绘板和金属翻盖，遮挡后的开间、用法与数量为估计。'],
 [gableRow]:['stroll','约 38–40 秒。第五窗的店名模糊，未把字幕提及的壮馍或金丝牛肉饼强行定位。'],
 [returnRow]:['stroll','约 8–11 秒。地瓜坊东侧还有连续餐摊，无法核清每一窗的名称或末端总数。'],
 '横街内排':['stroll','约 45–49 秒。更远处为蓝黄挡板和多种遮板，字样、摊位数量未确认。'],
 '横街临路排':['stroll','约 3–5 秒及 45–49 秒。外侧遮阳棚与蓝色框架可见，未据远景填字。']
};
const units=[];
for(const [row,entries] of rows){
 function label(i){
   const q=entries[i];return !q?'排端':q.name||q.blade||'未辨认'
 }
 for(const [i,m] of entries.entries()){
   const {width,xz:[x,z],a,name,kind,blade=''}=m;
   const [source,empty]=gaps[row]||['school','按全景和遮挡关系推估，尚无可辨认的店招。'];
   const door=doors.find(d=>d.name===name),note=name?streetNote(door):null;
   const sign=name==='温州眼镜'?'温州眼镜批发':inscription(name);
   const angle=dir(a);
   const id=door?.id??null,tag=note?.tag||(blade?'相邻侧面':'待核');
   const refs=note?.docs||(blade?[sources.stroll]:[sources[source]]);
   if(name){
     assert(door&&!used.has(name),name);used.add(name);
     assert.equal(cameras[id].shop,id);
     assert(cameras[id].name.includes(name));
   }
   const item={row,slot:i+1,kind,sign,name,blade,angle,tag,ref:refs[0][0],date:refs[0][2],refs,
       detail:note?.detail||(blade?'友客便利在转角的另一面，与公寓东面合记。':empty),
       gap:note?.limit||'门面数量、分隔和颜色均按影像估算。',from:label(i-1),to:label(i+1),
       width:fixed(width),x:fixed(x),y:fixed(-z),turn:fixed(a),id,cam:door?cameras[id].name.split(' ')[0]:'',
       rank:door?door.rank+1:null,href:door?'?shop='+id:''};
   units.push(item)
 }
}
assert.equal(used.size,doors.length);
assert.equal(units.length,119);
assert.equal(used.size,48);
for(const [row,expected] of [[gableRow,['旭日小香锅','许师傅熏肉大饼','粥、馅饼、酸辣粉','特色炒米粉（西墙）','','凉皮卷饼','上海特色鸡柳','煎饼果子']],
 [returnRow,['','','','','','','地瓜坊','一品串串香','驴肉火烧']],
 ['公寓南面',['','京华眼镜','幸运咖','原浆啤酒','芒果（残字）','','','']],
 ['七号楼对面',['烧烤大排档']],
 ['天和公寓沿街',['友客','蜜雪冰城','','孔酥生糕点','TATA','烤鸭','温州眼镜','临榆炸鸡腿','A座入口','迷尚造型','阿水大杯茶','品奈眼镜','7-ELEVEN']]]){
  assert.deepEqual(rows.get(row).map(e=>e.name),expected)
}
const heads=['模型街段','沿排方向','模型序号','门面或摊位','模型定位名','招牌辨认或品类','附属牌或侧面','核对标记','同排前一格','同排后一格','画面依据','待核范围','面宽估计_米','模型中心X_米向东','模型中心Y_米向北','独立工程镜头','离线网页参数','切换次序','首项参考日期说明','参考页及时间段','来源链接'];
const records=units.map(q=>[q.row,q.angle,q.slot,q.kind,q.name,q.sign,q.blade,q.tag,q.from,q.to,q.detail,q.gap,q.width,q.x,q.y,q.cam,q.href,q.rank??'',q.date,q.refs.map(r=>r[0]).join(' / '),q.refs.map(r=>r[1]).join(' ')]);
const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
writeFileSync(base+'北门小吃街门面核对表.csv','\uFEFF'+[heads,...records].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
writeFileSync(base+'北门小吃街门面核对表.json',JSON.stringify(units,null,2)+'\n');
console.log('Street inventory',units.length,'modules',used.size,'anchors',rows.size,'rows');
