// Public, reproducible check of the placement in the north-gate panorama.
// Interpret these as image residuals of the *fit observations*. There is no
// independent field survey, common absolute elevation or GNSS control here.
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {subway as S,gate,road as R,crossings,crossBar,uRail,poleFeet} from './market-plan.js';

const size=[1440,910],f=532.658420379,origin=[-.019,-927.881,31.11];
// World-to-camera rotations about a single viewpoint. Each flat view was
// rectified separately against overlapping points on the source sphere.
const matrix={"point1":[[0.999999963,0,-0.0002719687],[0.0000315486,0.9932491211,0.1160007867],[0.0002701327,-0.116000791,0.9932490843]],
 "fit1":[[0.5162467768,-0.856439877,-0.0000512573],[0.7457246704,0.4494801792,0.4917949618],[-0.4211697774,-0.2539257877,0.8707110387]],
 "fit3":[[-0.996914513,0.0784940112,-0.0003793486],[-0.0687580605,-0.8709112165,0.4866065988],[0.0378653248,0.4851312638,0.8736211273]],
 "avenue":[[-0.1763512477,-0.9843272997,-0.0000676592],[0.6171781122,-0.1106266556,0.7790076514],[-0.7668059828,0.1373372135,0.6270144133]]};
const names={point1:'校门向下',fit3:'支路口',fit1:'校内地道口',avenue:'渭河路东望'};
const ends=(r,i)=>{const {x,z}=crossBar(crossings[r],i);return [x,z,.14]};
const lip=.472+3.54+S.deck,edge=S.width/2+.318;
const sets=[
['point1',[
 ['东过街首条',...ends(1,0),231,412],
 ['东过街倒数第二条',...ends(1,22),185,774],
 ['东过街收口',...ends(1,23),212,794],
 ['西过街首条',...ends(0,0),916,415],
 ['西过街末条',...ends(0,22),926,782],
 ['南侧路缘',0,R.south,.156,720,405],['北侧路缘',0,R.north,.156,720,790],
 ['东停止线内端',R.eastStop,-930.948,.14,136,571],['东停止线北端',R.eastStop,R.north+.572,.14,109,773],
 ['西停止线南端',R.westStop,R.south-.366,.14,990,409],['西停止线内端',R.westStop,-932.849,.14,998,605],
 ['通行护栏东',...uRail[1],.156,619,327],['通行护栏东弯',...uRail[4],.156,633,383],
 ['通行护栏顶点',...uRail[7],.156,725,394],['通行护栏西',...uRail[11],.156,790,320],
 ['校名墙东端',gate.x+5.868,gate.face,0,623,65],['校名墙西端',gate.x-5.868,gate.face,0,806,65]
]],
['fit3',[
 ['西侧杆脚',...poleFeet[0],.156,452,455],
 ['支路西杆脚',...poleFeet[1],.156,666,396],
 ['支路东杆脚',...poleFeet[2],.156,1020,291],
 ['路灯杆脚',...poleFeet[3],.156,1245,505],
 ['支路中岛',R.branch,-959.379,.156,880,307],
 ['支路西收口',...ends(2,0),671,423],['支路中部',...ends(2,16),882,423],['支路东收口',...ends(2,32),1090,450]
]],
['fit1',[
 ['校内雨棚檐一',S.start-S.overhang,S.south-edge,lip,349/2.16+565,265/2.16+110],
 ['校内雨棚檐二',S.start-S.overhang,S.south+edge,lip,498/2.16+565,207/2.16+110],
 ['校内西口一',S.start-.06,S.south-edge,S.deck,334/2.16+565,334/2.16+110],
 ['校内西口二',S.start-.06,S.south+edge,S.deck,474/2.16+565,280/2.16+110]
]],
['avenue',[
 ['街口雨棚檐一',S.end+S.overhang,S.north+edge,lip,206/4+600,365/4+216],
 ['街口雨棚檐二',S.end+S.overhang,S.north-edge,lip,600,349/4+216],
 ['车道蓝牌立柱',...poleFeet[4],.156,699.8,324.1],
 ['横臂立杆',...poleFeet[5],.156,672.5,376.12],
 ['指路蓝牌立柱',...poleFeet[6],.156,716.25,282.8]
]]];
const rows=[],round=n=>+n.toFixed(3);
for(const [name,list] of sets)for(const [part,x,z,y,u,v] of list){
 const [l,r,h]=origin;
 const [a,b,c]=matrix[name].map(([p,q,t])=>p*(l-x)+q*(r-z)+t*(h-y));
 assert(c>0);
 const actual=[size[0]/2+f*a/c,size[1]/2+f*b/c],d=Math.hypot(actual[0]-u,actual[1]-v);
 rows.push([names[name],part,x,z,y,u,v,...actual,d].map(s=>typeof s==='number'?round(s):s))
}
const sorted=rows.map(x=>x.at(-1)).sort((a,b)=>a-b);
const stats={points:sorted.length,medianPx:round((sorted[16]+sorted[17])/2),p90Px:sorted[Math.ceil(.9*sorted.length)-1],maxPx:sorted.at(-1)};
const report={
 source:'https://yyl.sdust.edu.cn/',view:'北门',
 note:'同一全景四个方向。仅检验模型在拟合用图像中的对应关系，不能代表实测误差、独立精度或现状。X 向东，Z 向南，Y 向上，单位米。坐标原点和视点高度为场景约定。像素从左上角计。',size,f,origin,matrix,names,stats,
 header:['取景','标记','X（米）','Z（米）','Y（米）','参照横像素','参照纵像素','投影横像素','投影纵像素','差距（像素）'],rows,
 bars:crossings.map(({name,n},r)=>({name,count:n,centres:Array.from({length:n},(_,i)=>ends(r,i).map(round))}))
};
writeFileSync('../outputs/北门全景取点.json',JSON.stringify(report,null,2)+'\n');
writeFileSync('../outputs/北门全景取点.csv','\uFEFF'+[report.header,...rows].map(row=>row.join(',')).join('\r\n')+'\r\n');
console.log('North gate image fit',stats,'Largest residuals',rows.slice().sort((a,b)=>b.at(-1)-a.at(-1)).slice(0,4).map(q=>[q[1],q.at(-1)]));
assert.equal(rows.length,34);
assert(stats.medianPx<4.5&&stats.maxPx<15,'Check north gate panorama alignment');
