import {grade} from './terrain.js';
const {max,min,hypot,floor,sin,cos,atan2}=Math;
// The screen aspect changes framing, never world scale. Blender uses the
// same 16:9 framing and the same ground heights as the web camera.
export function overview(data,aspect){
 const vertical=aspect<.92;
 const v=vertical?{x:-735,y:1630,z:-309,yaw:Math.PI/2,pitch:-1.209}:{x:-362,y:1500,z:353,yaw:.03,pitch:-1.199};
 const ph=sin(-v.pitch),pv=cos(-v.pitch),sy=sin(v.yaw),cy=cos(v.yaw);
 let cover=0;
 for(const [x,z] of data.boundary){
   const dx=x-v.x,dz=z-v.z,f=sy*dx-cy*dz,alt=v.y-grade(x,z)-23;
   const depth=alt*ph+f*pv;
   cover=max(cover,Math.abs(dx*cy+dz*sy)/depth/aspect,Math.abs(ph*f-pv*alt)/depth)
 }
 const angle=2*Math.atan(cover*(vertical?1.117:1.114))*180/Math.PI;
 return {v,lens:min(119,max(vertical?86:51,angle))}
}
// Altitudes are absolute in the local scene. The tilted views look at the
// named structure, not at its ground-level approach point.
function orbit(name,x,y,z,tx,ty,tz,place){
 return {name,x,y,z,yaw:atan2(tx-x,z-tz),pitch:atan2(ty-y,hypot(x-tx,z-tz)),place}
}
export const views=[
 orbit('图书信息中心',102,70,-268,0,27,-433,3),
 orbit('校园全景',-385,1500,353,-356,0,-232,0),
 orbit('泰山广场中轴',-103,126,88,3,7,-188,1),
 orbit('砚湖与钟楼',-104,109,-552,-297,4,-713,4),
 orbit('若水园',680,96,-323,540,6,-454,5),
 orbit('北门与繁星广场',-86,104,-989,0,7,-710,14),
 orbit('B1 与 B5 公寓',859,97,-450,675,10,-591,60),
 orbit('风雨操场',374,107,-485,254,1,-651,6),
 orbit('笔架山与高地操场',-1041,182,-53,-708,28,-321,17),
 orbit('国家大学科技园',-1319,189,-120,-1530,68,-316,54),
 orbit('科创园区',1046,173,-128,794,10,-361,16),
 orbit('西区与山海花园',-521,199,235,-903,41,-74,57),
 orbit('南大门外',-.43,28.5,89,0,8,-5,0),
 orbit('办公楼与前庭',-42.19,50.1,69.2,-137,19,-47,87),
 orbit('机电学院与西教学区',-379.55,82.1,-190,-391,8,-12,40),
 orbit('测绘楼与蓝顶实验楼',-159.54,49.72,-89.4,-261,7,-107,34),
 orbit('东教学区',551.36,115.8,23.5,379,6,-163,47),
 orbit('学生社区与砚湖',-178,122,-927,-201,2,-630,30),
 orbit('地质文化广场',-375,84,-171,-270,7,-156,90),
 orbit('墨水河与公共教学楼',-3.69,64.93,-76.471,-.304,7.15,-249,2),
 // Camera matching the right-hand portion of the marine college banner.
 // Optical centre fitted against the gate, the square and the library.
 {name:'南北中轴对照',x:14.469,y:121.625,z:194.494,yaw:-.00834,pitch:-.22747,place:2},
 {name:'中轴低空近景',x:-5.793,y:61.187,z:108.708,yaw:.0087,pitch:-.1195,place:2},
 // Use the portal and library for registration, reserve J1 and dragon
 // column tops as checks on this third camera.
 {name:'正门长焦对照',x:.0952,y:38.05654,z:129.05663,yaw:-.00117,pitch:-.08207,place:0},
 // Keep the second site independent of the south-gate registration.
 {name:'科技园正面实拍对照',x:-1525.10987,y:87.78259,z:-145.72422,yaw:-.04068,pitch:-.09606,place:54},
 orbit('研究院与无人车测试场',1091,128,-411,939,5,-551,106),
 orbit('乾惕亭近景',-869.734,105.921,-167.404,-849.62,93.755,-179.79,17),
 orbit('晨读园与名人园',-242.717,68.177,-374.236,-275.151,3.113,-435.775,111),
 {name:'思源双鼎与旗台',x:0.476311,y:9.217287,z:-152.26469,yaw:-0.030538,pitch:-0.250281,place:117},
 {name:'从墨水河西侧看 J1',x:-236.766826,y:31.289653,z:-259.871223,yaw:1.421137,pitch:-0.17229,place:93},
 orbit('名人园铺地与石廊',-304.049,45.875,-418.13,-304.936,.1,-423.737,28),
 {name:'图书馆东翼与北门',x:174.619836,y:32.3192175,z:-522.8968469,yaw:-1.9928238,pitch:.0641535,place:120},
 // Near-vertical views registered from two separate logistics department aerials.
 {name:'泰山广场与三座教学楼',x:-.4388101,y:209.5545236,z:-241.9023018,yaw:-1.5699143,pitch:-1.5613232,fov:68,place:1},
 {name:'风雨操场与北侧球场',x:261.5164723,y:203.6446131,z:-675.248107,yaw:-1.5861366,pitch:-1.5552707,fov:60,place:6},
 {name:'从东侧看 J4 与 S2',x:-159.23,y:41.194,z:-124.52876,yaw:-1.975,pitch:-.417074,place:35},
 {name:'J2 文化广场双院',x:-111.683,y:58.752,z:-163.031,yaw:1.571,pitch:-1.512,fov:51,place:125},
 {name:'J3 内院与泰山广场',x:105.849,y:78.494,z:-162.667,yaw:-1.571,pitch:-1.394,fov:58,place:128},
 {name:'图书馆南立面航拍',x:-2.6444911,y:85.5720452,z:-257.2764457,yaw:-.0034314,pitch:-.2507091,fov:48,place:3},
 orbit('B5 下沉庭院',732.8,48.37,-573.92,718.31,-1.3,-590.05,60),
 orbit('B1 连廊与 B5 北楼',630.7,81.32,-706.46,696,16.9,-593.02,59),
 orbit('高地操场与西侧主席台',-593.48,38.61,-321.41,-645.07,1.08,-412.846,52),
 orbit('学者餐厅与钟楼广场',-418.196,45.287,-510.482,-421.104,6.391,-590.041,10),
 orbit('校医院南翼与院落',-482.174,35.146,-356.968,-517.347,10.36,-438.948,183),
 orbit('繁星广场与大学生活动中心',1.76,73.63,-642.321,-.372,5.065,-699.513,23),
 orbit('北门至圆厅的步行轴线',.461,116.273,-725.329,-.358,3.62,-790.197,22),
 {name:'砚湖南岸向北',x:-237.9368,y:66.4308,z:-583.2293,yaw:-.0093,pitch:-.547,fov:45.75,place:4},
 {name:'砚湖红亭近景',x:-219.52,y:9.237,z:-716.18,yaw:.833,pitch:-.273,fov:38,place:185},
 {name:'从北汊看砚湖全景',x:-348.5923,y:45.0716,z:-841.6011,yaw:2.4767,pitch:-.4306,fov:63.9,place:188},
 {...orbit('北门与小吃街',7.44,42.6,-918.81,73.44,1.5,-959.48,192),fov:58},
 {...orbit('俯瞰公寓与两列摊位',90.197,39.62,-944.057,90.908,.207,-977.373,196),fov:62},
 {...orbit('沿街看八号楼',98.551,15.935,-943.529,116.463,3.311,-962.42,197),fov:54},
 // Registered viewing directions from the same north-gate panorama station.
 {name:'北门全景与校内中轴',x:-.019,y:31.11,z:-927.881,yaw:-3.1413,pitch:-.62025,fov:74.48,place:213},
 {name:'渭河路和校门全貌',x:-.019,y:31.11,z:-927.881,yaw:-3.1393,pitch:-1.45453,fov:74.48,place:219},
 {name:'地道两端与沿街转角',x:-.019,y:31.11,z:-927.881,yaw:.7958,pitch:-.6776,fov:74.48,place:217},
 {...orbit('公寓 A、B 座与横街',119.19,40.635,-1038.412,72.689,2.772,-1048.261,225),fov:62}
];
export function airspace(data){
 const {cell,w,h,x0,z0,spans}=data.roofs,n=w*h;
 const roof=new Float32Array(n);
 for(let k=0;k<spans.length;k+=3)roof.fill(spans[k+2]/4,spans[k],spans[k]+spans[k+1]);
 const envelope=roof.slice();
 // Retain clearance over roadside crowns at low altitudes. Trees don't
 // affect line-of-sight checks for labels.
 for(const [name,x,y,z,k,,sy] of data.instances){
   if(!name.startsWith('proto_tree')&&name!=='proto_lamp')continue;
   const u=floor((x-x0)/cell),v=floor((z-z0)/cell);
   if(u<1||v<1||u>=w-1||v>=h-1)continue;
   const level=y+(data.treeTops?.[name]||6.17)*(sy||k);
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)envelope[(v+j)*w+u+i]=max(level,envelope[(v+j)*w+u+i]);
 }
 // Two separable max-plus sweeps anticipate roof changes in either direction
 // instead of snapping the camera up from street level at the wall.
 // Keep the look-ahead slope short enough for a low camera in a street
 // with a tall building behind it. Flight movement below limits actual climb.
 const drop=cell*2.76;
 for(let r=0;r<n;r+=w){
   for(let j=r+1;j<r+w;j++)envelope[j]=max(envelope[j],envelope[j-1]-drop);
   for(let j=r+w-2;j>=r;j--)envelope[j]=max(envelope[j],envelope[j+1]-drop)
 }
 for(let j=w;j<n;j++)envelope[j]=max(envelope[j],envelope[j-w]-drop);
 for(let j=n-w-1;j>=0;j--)envelope[j]=max(envelope[j],envelope[j+w]-drop);
 function top(x,z){
    const u=floor((x-x0)/cell),v=floor((z-z0)/cell);
    return max(grade(x,z),u<0||v<0||u>=w||v>=h?0:roof[v*w+u])
 }
 function clearance(x,z){
    let u=(x-x0)/cell-.5,v=(z-z0)/cell-.5,i=floor(u),j=floor(v);
    const terrain=grade(x,z);
    if(i<0||i>=w-1||j<0||j>=h-1)return terrain+4;
    u-=i;v-=j;
    let k=j*w+i;
    const cover=(1-v)*((1-u)*envelope[k]+u*envelope[k+1])+v*((1-u)*envelope[k+w]+u*envelope[k+w+1]);
    return max(terrain+4,cover+6.06,top(x,z)+2.675)
 }
 function visible(from,to){
   const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z,n=Math.ceil(hypot(dx,dz)/2.32);
   for(let s=1;s<n-1;s++){
     const a=s/n;
     if(top(from.x+dx*a,from.z+dz*a)>from.y+dy*a+.41)return false
   }
   return true
 }
 // The altitude needed for an oblique roof must not turn a small W press
 // into a large vertical jump. Include the climb in each frame's travel
 // distance. Substeps avoid tunnelling through a parapet on faster devices.
 function move(p,dx,dy,dz){
   const length=hypot(dx,dy,dz),hops=max(1,Math.ceil(length/.82)),budget=length/hops;
   if(!budget)return;
   dx/=hops;dy/=hops;dz/=hops;
   for(let i=0;i<hops;i++){
     const x=p.x,y=p.y,z=p.z;
     function target(s){
       const X=max(-1810,min(1190,x+s*dx)),Z=max(-1082,min(370,z+s*dz));
       const Y=max(clearance(X,Z),min(1920,y+s*dy));
       if(hypot(X-x,Y-y,Z-z)>budget+.0001)return false;
       p.x=X;p.z=Z;p.y=Y;return true
     }
     if(target(1))continue;
     let a=0,b=1;
     for(let j=0;j<9;j++){
       const u=(a+b)/2;
       if(target(u))a=u;else b=u
     }
   }
 }
 return {top,clearance,visible,move}
}
