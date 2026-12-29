// The street scene, the offline ledger and Blender use the same ordering.
// Never infer a tenant from a blank fascia, or count a second face twice.
import {booth,returnRow,gableRow} from './market-plan.js';
import {fieldKey,rechecked} from './market-field.js';
import {sources} from './market-survey.js';

export function frontageRows(street){
 const modules=[...street.bays.map(q=>({kind:'固定门面',...q})),...street.vendors,...street.kiosks.flatMap(q=>Array.from({length:q.n},(_,i)=>({...booth(q,i),kind:'摊位'})))];
 modules.push(...(street.extension||[]),...(street.west||[]));
 const rows=new Map();
 for(const m of modules){
   const row=m.row==='西列'?'天和公寓沿街':m.row;
   if(!rows.has(row))rows.set(row,[]);
   rows.get(row).push(m)
 }
 return rows
}
const gaps={
 '横街公寓侧':['stroll','依街景可见的背板与通道位置暂分格。模型用背板表示未看清的部分，后门和连接缝的数目仍待核。'],
 '街口西亭':['stroll','街口红色招商侧板与临路围挡相接。模型将字样简写为小吃街招商，实际全称、摊面开口和当前用途待核。'],
 '街口东亭':['stroll','以街口两侧的棚边、路牌和转角相对位置估放。彩板、遮阳篷和柜台为示意，仍缺近照。'],
 '公寓B南排':['bside','第 7 张只见造型店以西有绿、灰、深色牌面。格数和门宽据照片估计，未补写店名。'],
 '公寓B东排':['bside','同一空铺的侧面，和南排最东端合记一处。黄管、玻璃隔断及卷帘来自第 5、7 张。'],
 '公寓A北排':['bside','第 5 张左侧远处沿排可见数块色板和转角的停车标记。位置及数量暂估，店名未录。'],
 '九号楼南面':['nine','转角向东能看到深色、红色与浅色门楣，店前有斜靠的立牌和设备。招牌、相邻格数和分隔距离需补正面资料。'],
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
export function unresolved(row,blade){
 const [key,detail]=gaps[row]||['school','按全景和遮挡关系推估，尚无可辨认的店招。'];
 const side=blade==='友客侧面';
 return {tag:blade?'相邻侧面':'待核',refs:[sources[side?'stroll':key]],
   detail:side?'友客南面与公寓东面合记，同一门面在转角有两个展示面。':detail,
   gap:blade?'同一开间的两个朝向只记一处。侧面宽度与分隔按照片推估。':'门面数量、分隔和颜色均按影像估算，不能据此判断店名和营业情况。'}
}

// source place, stand-off from face, pitch in radians, vertical field,
// optional shift in local frontage coordinates. Camera eye is at walking
// height. The short offsets keep lenses clear of carts, cars and curbs.
const positions={
 '公寓南面':[209,3.657,.161,70],
 '八号楼南面':[203,4.91,.298,71],
 '天和公寓沿街':[196,5.05,0.158,56],
 '七号楼南面':[211,6.785,0.168,60],
 '八号楼后巷':[210,5.048,0.147,61],
 '后巷西口':[210,4.94,0.091,60],
 '九号楼南面':[224,6.832,0.203,64],
 '公寓B南排':[225,4.905,0.184,65],
 '公寓B东排':[226,5.969,.153,61,-7.539],
 '公寓A北排':[227,5.066,0.157,62],
 '巷中西窗':[199,3.43,.036,57],
 '街口西亭':[192,3.586,0.011,56],
 '街口东亭':[192,3.586,0.011,56],
 '横街临路排':[201,3.07,0.001,62],
 '横街内排':[201,3.12,0.011,61],
 '横街公寓侧':[209,3.318,0.002,61],
 '八号楼西墙蓝黄亭':[207,2.414,0.023,73],
 '渭河路北侧摊':[205,3.856,0.022,57]
};
const adjustments={
 '公寓南面/6':[209,3.397,.125,70],
 '公寓南面/8':[209,3.592,.135,67,3.761],
 '九号楼南面/3':[224,5.561,.251,68,.375],
 '公寓B南排/1':[225,7.778,.239,51,.427],
 '公寓B南排/2':[225,7.932,.153,51,.597],
 '横街公寓侧/1':[209,2.789,.003,65],
 '横街公寓侧/2':[209,2.681,.047,66],
 '横街公寓侧/10':[209,1.683,.041,87],
 '横街公寓侧/11':[209,1.685,.041,87],
 '渭河路北侧摊/2':[205,3.365,.013,60],
 '渭河路北侧摊/3':[205,3.188,.013,64]
};
export function bayWalk(street,doors){
 const result=[],rows=frontageRows(street);
 const groups=new Set([...doors].sort((a,b)=>a.rank-b.rank).map(d=>d.row==='西列'?'天和公寓沿街':d.row));
 const byName=new Map(doors.map(d=>[d.key||d.name,d]));
 let lens=0;
 for(const [row,modules] of rows){
   groups.add(row);
   for(const [i,b] of modules.entries()){
     const slot=i+1,bay=result.length;
     const door=byName.get(b.name);
     if(door){result.push({...door,bay,slot,section:row});continue}
     const opt=adjustments[row+'/'+slot]||positions[row];
     if(!opt||b.name)throw Error('Unmapped bay '+row+' '+slot);
     const [place,dist,pitch,fov,lateral=0]=opt;
     const {a,xz:[x,z],width,blade=''}=b,c=Math.cos(a),s=Math.sin(a);
     const info=unresolved(row,blade),code=fieldKey('K',lens+1),current=rechecked(code);
     result.push({id:null,bay,code,lens:++lens,slot,row,section:row,group:row,place,width,
       name:current?.name||blade||row+' '+String(slot).padStart(2,'0')+' · 待核',
       front:[x,z],x:x+s*dist+c*lateral,z:z+c*dist-s*lateral,
       yaw:-a+Math.atan2(-lateral,dist),pitch,fov,fit:Math.min(.663,.546*width/(dist-.263)),
       note:current||{seen:row+' 第 '+slot+' 格 · '+info.tag+'　'+info.detail,
         inferred:info.gap+' '+info.refs[0][2]+'。',refs:info.refs}})
   }
 }
 const ordered=Array.from(groups).flatMap(row=>result.filter(t=>t.section===row));
 const n=ordered.length;
 for(const [rank,p] of ordered.entries()){
   Object.assign(p,{rank,prev:ordered[(rank+n-1)%n].bay,next:ordered[(rank+1)%n].bay})
 }
 return result
}
