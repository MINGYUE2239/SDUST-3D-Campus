// Build the public reference register and the static guide from one inventory.
// Unit numbers belong to the model only. X/Y are east and north in metres.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {storeWalk,previousShops} from './market-doors.js';
import {field,originalChecks,totals,isPending,surveyCodes} from './market-field.js';
import {streetNote,surveyCount} from './market-survey.js';
import {bayWalk,frontageRows,unresolved} from './market-bays.js';
import {returnRow,gableRow,inscription} from './market-plan.js';
const base='../outputs/';
const {street}=JSON.parse(readFileSync('modeldata.json','utf8'));
const views=JSON.parse(readFileSync(base+'北门小吃街视角.json','utf8'));
const cameras=views.filter(c=>c.kind==='店招'),other=views.filter(c=>c.kind==='格位');
const doors=storeWalk(street);
assert.equal(doors.length,surveyCount+24);assert.equal(cameras.length,doors.length);
assert.deepEqual(doors.slice(0,22).map(q=>q.key),previousShops);
const rows=frontageRows(street),used=new Set();
const positions=bayWalk(street,doors);
assert.equal(other.length,positions.length-doors.length);
const dir=a=>Math.abs(Math.sin(a))>.707?(a>0?'南 → 北':'北 → 南'):(Math.cos(a)>0?'西 → 东':'东 → 西');
const fixed=x=>+x.toFixed(3);
const units=[];
for(const [row,entries] of rows){
 function label(i){
   const q=entries[i];if(!q)return '排端';const cam=positions.find(p=>p.section===row&&p.slot===i+1).code;return field[cam]?.name||(!field[cam]&&q.name)||q.blade||cam+' 未辨认'
 }
 for(const [i,m] of entries.entries()){
   const {width,xz:[x,z],a,name,kind,blade=''}=m;
   const bay=units.length,position=positions[bay],empty=unresolved(row,blade);
   assert.equal(position.section,row);assert.equal(position.slot,i+1);
   const proof=position.lens?other[position.lens-1]:cameras[position.id];
   assert.equal(proof.bay,bay);
   const door=doors.find(d=>d.key===name),cam=position.code,now=field[cam];
   const note=now||(name?streetNote(door):null);
   if(bay<150)assert.equal(cam,surveyCodes[bay],'Historical view moved '+cam);
   const sign=now?.sign??m.sign??(name==='人间烟火 烧烤'?'人间烟火〔疑似淄博〕烧烤':name==='温州眼镜'?'温州眼镜批发':inscription(name));
   const angle=kind==='流动摊'?'东 → 西':dir(a);
   const id=door?.id??null,tag=note?.tag||empty.tag;
   const refs=note?.docs||empty.refs;
   if(name){
     assert(door&&!used.has(name),name);used.add(name);
     assert.equal(cameras[id].shop,id);
     assert(cameras[id].name.includes(door.name));
   }
   const type=tag==='校正空间'?'通道与接缝':row==='横街公寓侧'?'棚背':kind;
   const item={row,slot:i+1,kind:type,sign,name:now?now.name:name,blade,angle,tag,
       previous:now&&name&&now.name!==name?name:'',revisit:originalChecks.includes(cam),ref:refs[0][0],date:refs[0][2],refs,
       detail:note?.detail||empty.detail,
       gap:note?.limit||empty.gap,from:label(i-1),to:label(i+1),
       width:fixed(width),x:fixed(x),y:fixed(-z),turn:fixed(a),id,cam:proof.name.split(' ')[0],bay,bayRank:position.rank+1,
       rank:door?door.rank+1:null,href:door?'?shop='+id:'?bay='+bay};
   units.push(item)
 }
}
assert.equal(used.size,doors.length);
assert.equal(units.length,174);
assert.equal(new Set(units.map(t=>t.cam)).size,units.length);
const old=units.filter(t=>t.revisit).sort((a,b)=>a.cam.localeCompare(b.cam));
assert.deepEqual(old.map(q=>q.cam),originalChecks);
assert.equal(old.length,88);assert.equal(units.filter(t=>t.tag==='相邻侧面').length,2);
assert.equal(used.size,84);
for(const q of old){
 assert(q.detail.length>=14&&q.gap.length>=8&&q.refs[0][1].includes('?t='),q.cam);
 if(['校正空间','待核','只见外形'].includes(q.tag))assert.equal(q.sign,'',q.cam);
}
for(const [row,expected] of [[gableRow,['旭日小香锅','许师傅熏肉大饼','粥、馅饼、酸辣粉','特色炒米粉（西墙）','','凉皮卷饼','上海特色鸡柳','煎饼果子']],
 [returnRow,['','','','','','','地瓜坊','一品串串香','驴肉火烧']],
 ['公寓南面',['','京华眼镜','幸运咖','原浆啤酒','芒果（残字）','','','']],
 ['七号楼对面',['烧烤大排档']],
 ['八九号楼连棚',['烧烤广场','人间烟火 烧烤']],
 ['九号楼南面',['九号台球棋牌',...Array(11).fill('')]],
 ['公寓B南排',['','','','造型（残字）','双面空铺']],
 ['公寓B东排',['','美甲（残字）','B座入口']],
 ['公寓A北排',['','','','']],
 ['围挡旁流动摊',['脆皮烤肠','水果车']],
 ['路边流动摊',['保温桶长桌','紫色手推车','年糕']],
 ['天和公寓沿街',['友客','蜜雪冰城','','孔酥生糕点','TATA','烤鸭','温州眼镜','临榆炸鸡腿','A座入口','迷尚造型','阿水大杯茶','品奈眼镜','7-ELEVEN']]]){
  assert.deepEqual(rows.get(row).map(e=>e.name),expected)
}
const heads=['模型街段','沿排方向','模型序号','门面或摊位','模型定位名','招牌辨认或品类','附属牌或侧面','核对标记','同排前一格','同排后一格','画面依据','待核范围','面宽估计_米','模型中心X_米向东','模型中心Y_米向北','独立工程镜头','离线网页参数','切换次序','首项参考日期说明','参考页及时间段','来源链接','逐格网页参数','逐格切换次序','旧机位标签','原88处'];
const records=units.map(q=>[q.row,q.angle,q.slot,q.kind,q.name,q.sign,q.blade,q.tag,q.from,q.to,q.detail,q.gap,q.width,q.x,q.y,q.cam,q.href,q.rank??'',q.date,q.refs.map(r=>r[0]).join(' / '),q.refs.map(r=>r[1]).join(' '),'?bay='+q.bay,q.bayRank,q.previous,q.revisit?'是':'']);
const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
writeFileSync(base+'北门小吃街门面核对表.csv','\uFEFF'+[heads,...records].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
writeFileSync(base+'北门小吃街门面核对表.json',JSON.stringify(units,null,2)+'\n');
const audit=old.map(u=>records[u.bay]);
writeFileSync(base+'原88处逐一复核.csv','\uFEFF'+[heads,...audit].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
writeFileSync(base+'原88处逐一复核.json',JSON.stringify({totals,locations:old},null,2)+'\n');
// Consecutive blank runs in model order. Keep duplicated side panels
// out of the missing count, but allow them to bound an unidentified run.
const gaps=[];
for(const row of rows.keys()){
 const line=units.filter(item=>item.row===row);
 const label=u=>!u?'排端':u.name||u.blade;
 for(let a=0;a<line.length;a++){
   const u=line[a];
   if(!u.revisit||!isPending(u.tag))continue;
   let b=a;
   while(line[b+1]?.revisit&&line[b+1].tag===u.tag)b++;
   const end=line[b];
   gaps.push({row,angle:u.angle,count:b-a+1,start:u.slot,end:end.slot,first:u.bay,
      before:label(line[a-1]),after:label(line[b+1]),beginCam:u.cam,endCam:end.cam,status:u.tag,detail:line.slice(a,b+1).map(item=>item.cam+' '+item.gap).join(' / '),source:u.refs[0][1]});
   a=b
 }
}
gaps.sort((a,b)=>b.count-a.count||a.first-b.first);
assert.equal(gaps.reduce((n,g)=>n+g.count,0),old.filter(q=>isPending(q.tag)).length);
const missing=[['街段','沿排方向','需补拍处数','首格','末格','前方参考','后方参考','首格机位','末格机位','逐格查看参数','需核对之处','现有参考'],
 ...gaps.map(g=>[g.row,g.angle,g.count,g.start,g.end,g.before,g.after,g.beginCam,g.endCam,'?bay='+g.first,g.detail,g.source])];
writeFileSync(base+'待补实拍清单.csv','\uFEFF'+missing.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
writeFileSync(base+'待补实拍清单.json',JSON.stringify(gaps,null,2)+'\n');
console.log('Rechecked',totals);
console.log('Street inventory',units.length,'modules',used.size,'anchors',rows.size,'rows');
