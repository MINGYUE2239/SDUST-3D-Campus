// Public listing photographs 10, 4, 6. Browser viewport 1550 × 1048.
// Each [boundary, datum, x, y] targets a top, bottom or foot of the west
// elevation. Profiles with an occluded corner use the common fascia line.
// The views have different lenses and are NOT visitor camera presets.
import assert from 'node:assert/strict';
const shots=[
 {photo:10,cam:[-1.0586651,8.6835002,1.6329894,1.206445,0.2202391,0.0109432,704.8511995],points:[
   [1,0,397,513],[1,1,390,569],[1,2,384,726],[2,0,626,569],
   [2,1,622,610],[2,2,626,701],[3,0,691,583],[3,1,690,618],
   [4,0,772,605],[4,1,769,634],[5,0,818,619],[5,1,818,641],
   [6,0,844,626],[6,1,844,648],[7,0,860,633],[7,1,860,652],
   [8,0,888,638],[8,1,888,654],[9,0,902,642],[9,1,902,656],
   [10,0,916,645],[10,1,916,657]
 ]},
 {photo:4,cam:[54.5561375,11.0052696,1.6261853,-1.4650389,0.1127069,-0.0444541,2603.5019356],points:[
   [0,0,1000,710],[0,1,1000,740],[1,0,1066,692],[1,1,1066,731],
   [2,0,1152,641],[2,1,1152,712],[3,0,1188,631],[3,1,1188,704],
   [3,2,1188,882],[4,0,1298,606],[4,1,1298,692],[4,2,1298,903],
   [5,0,1389,579],[5,1,1389,670]
 ]},
 {photo:6,cam:[72.0620963,11.8203875,1.6724665,-1.5695087,0.2376512,-0.0289299,1197.4366742],points:[
   [0,0,972,773],[0,1,973,782],[1,0,992,763],[1,1,992,783],
   [2,0,1012,760],[2,1,1012,776],[3,0,1022,756],[3,1,1022,774],
   [4,0,1048,751],[4,1,1048,772],[5,0,1077,743],[5,1,1077,765],
   [6,0,1100,736],[6,1,1100,763],[7,0,1121,731],[7,1,1121,756],
   [8,0,1204,706],[8,1,1204,747],[9,0,1252,696],[9,1,1252,739],
   [10,0,1352,671],[10,1,1352,725]
 ]}
];
// In photo 10 the facing strip runs out of frame. Measure perpendicular
// distances to the cap, underside, worktop and base, not invented corners.
const stripes=[[[1473,267],[1281,455],[1188,548],[1121,612]],[[1472,408],[1281,551],[1188,606],[1121,648]],[[1470,837],[1281,795],[1173,757]],[[1450,1010],[1281,894],[1188,812]]];
export function westProjection(street,project,rank,fmt){
 const west=street.bays.filter(b=>b.row==='西列');
 const row=street.kiosks.find(k=>k.row==='巷中西窗');
 const x0=west[0].xz[0]-.036,u0=-west[0].xz[1]-west[0].width/2;
 const width=row.start[0]-x0;
 // Points describe structural joints, not every sub-tenant.
 const boundaries=west.filter((b,i)=>!i||west[i-1].structural!==b.structural).map(b=>-b.xz[1]-b.width/2-u0);
 assert.equal(boundaries.length,11);
 const samples=[],photos=[],all=[];
 for(const {photo,cam,points} of shots){
   const errors=[];
   for(const [i,k,x,y] of points){
     const [top,bottom,offset]=i<2?[4.0365,3.1095,.446]:i===2?[4.1725,2.9735,.446]:[4.169,3.047,.439];
     // At the first division the sign stops just before the grey pier.
     const [u,v]=project(cam,boundaries[i]-(i===1?.38:0),[top,bottom,.249][k],k===2?.533:offset);
     const err=Math.hypot(u-x,v-y);
     errors.push(err);samples.push([photo,'corner',i,k,x,y,fmt(u),fmt(v),fmt(err)])
   }
   if(photo===10)for(const [k,pts] of stripes.entries()){
     const d=width-[.126,.126,.286,.06][k],h=[3.104,2.511,1.14,.15][k];
     const [x0,y0]=project(cam,8,h,d),[x1,y1]=project(cam,56,h,d);
     const dx=x1-x0,dy=y1-y0;
     for(const [x,y] of pts){
       const err=Math.abs((y-y0)*dx-(x-x0)*dy)/Math.hypot(dx,dy);
       errors.push(err);samples.push([photo,'edge',k,x,y,fmt(err)])
     }
   }
   all.push(...errors);photos.push({photo,...rank(errors)})
 }
 const projected=rank(all);
 assert.equal(projected.count,72);
 assert(projected.median<10&&projected.p90<28);
 assert(photos[0].median<8&&photos[0].p90<30);
 return {source:'https://qd.58.com/shangpu/86699993793500x.shtml',
   basis:'公寓侧三张照片的 58 个门面标记及 14 个摊亭边缘标记。图像尺寸包含浏览器两侧的留白，统计单位为像素。以同组图片拟合，误差混合点到点及点到直线距离。不能从中推算实测精度。',
   spanMetres:fmt(width),note:'从沿街门脸基面到对面摊亭外侧的模型间距。未扣除停车、柜台及雨篷占用，不代表通行净宽。',
   projected,photos,samples}
}
