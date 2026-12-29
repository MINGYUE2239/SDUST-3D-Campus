// This insert shares doorway width and kitchen geometry with S006.
// Rebase the public threshold to zero for the study viewer.
import {batches,texture} from './mesh.mjs';
import {fasciaHeight} from './market-plan.js';
import {begin,shot,light,section} from './study-kit.mjs';
import {eastRow,zheng} from './market-shops.mjs';

export function kitchenScene(){
 const [name,width]=eastRow[5];
 const F=begin({title:name,shop:5,tag:'取餐台后方',date:'2026.12.19 更新',night:false,interior:true,
    area:[-.658,.594,-6.231,-.713],
    ref:[['组照第 3、5、9、10 张 · 正反两向','https://qd.58.com/shangpu/89407795245532x.shtml'],
         ['门店地址 · 仅核位置','https://m.mxj.com.cn/map/shandong/qingdao-3851.html']],
    seen:'八号楼南面，从自助小火锅往东的下一个门面。面向店内，左侧是煎台、排烟罩和杯架，右侧有备餐台、层架和立式冷柜。中间的过道通向蓝凳和后门。',
    gap:'主街 S006 和这里共用同一套柜台、后厨模型。挂牌写面宽 4 米、进深 8 米，按门头接缝估算的开间约 3.05 米。保留接缝和 8 米进深，净高、设备间距和颜色仍为近似。'});
 texture('北街 · 顶灯',16,16,g=>{g.fillStyle='#fff4e3';g.fillRect(0,0,16,16)});
 section('出餐柜与操作间');
 zheng(F,width,section);
 F.block(-.363,-3.418,.377,.377);
 F.block(-.484,-2.406,.334,.334);
 F.block(-.202,-6.711,.574,.427);
 for(const b of batches.values())if(b.name.startsWith(name+'／')){
    for(let k=1;k<b.p.length;k+=3)b.p[k]=fasciaHeight(b.p[k])-.54
 }
 // Daylight outside the cropped opening.
 F.b(0,1.245,1.177,3.102,2.596,.046,'#d3e3e9');
 for(let u of [-1.31,-.59,.394,1.139])F.b(u,1.146,1.127,.054,2.387,.059,'#999994');
 F.b(0,.716,1.098,3.02,.053,.107,'#afafa6');
 F.b(0,1.652,1.097,3.02,.053,.099,'#afafa6');
 for(let j=0;j<4;j++)light(.044,2.093,-1.74*j-1.062,'#fff4e0',1.319,3.83);
 light(.135,1.844,.49,'#d4e6f6',3.684,3.93);
 light(.539,1.673,-7.381,'#d4e6e3',.793,2.39);
 shot('门内全貌',.109,1.535,-.774,-.011,1.207,-3.627,75.2);
 shot('煎台',.559,1.55,-1.031,-1.029,1.227,-2.349,74.441);
 shot('冷柜',-.073,1.548,-3.831,.376,1.336,-6.057,67.24);
 shot('回看前台',.139,1.64,-5.735,.156,1.214,-1.193,63.71)
}
