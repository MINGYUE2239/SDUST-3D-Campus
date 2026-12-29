// One path representation in the browser and the numerical checks. A
// corner gets a rounded fillet only if the shortcut is actually walkable.
import {levelAt} from './terrain.js';
import {CatmullRomCurve3,Vector3} from 'three';
const {PI,abs,sin,cos,hypot,min,max,atan2}=Math;
const distance=([x,z],[u,v])=>hypot(x-u,z-v);
const mix=([a,b],[c,d],t)=>[a+(c-a)*t,b+(d-b)*t];
export function clearLine(a,b,test,pad=0,step=.24){
 const n=Math.ceil(distance(a,b)/step);
 for(let i=1;i<=n;i++)if(test(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,pad))return false;
 return true
}
function fillet(line,test,trail){
 const p=line.filter((v,i)=>i===0||distance(line[i-1],v)>.003);
 const out=[p[0]];
 for(let i=1;i<p.length-1;i++){
   const a=p[i-1],b=p[i],c=p[i+1],l=distance(a,b),r=distance(b,c);
   let ok=false;
   const onFootpath=trail&&b[0]<-840&&b[1]>-191&&b[1]<57;
   for(let rad=min(onFootpath?1.855:5.6,.407*l,.407*r);rad>.28;rad*=.4){
     const left=mix(b,a,rad/l),right=mix(b,c,rad/r),trial=[left];
     for(let k=1;k<=7;k++){
       trial.push(mix(mix(left,b,k/7),mix(b,right,k/7),k/7));
       if(!clearLine(trial[k-1],trial[k],test,.071,.17))break;
       if(k===7){out.push(...trial);ok=true}
     }
     if(ok)break
   }
   if(!ok)out.push(b)
 }
 out.push(p.at(-1));
 return out
}
export function walkCurve(line,data,test,central=false){
 let path=fillet(line,test,data.trail);
 if(central){
   const cat=new CatmullRomCurve3(line.map(([x,z])=>new Vector3(x,0,z)),false,'centripetal');
   cat.arcLengthDivisions=1250;
   path=cat.getSpacedPoints(1280).map(p=>[p.x,p.z]);
 }
 const lengths=[0];
 for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+distance(path[i-1],path[i]));
 const length=lengths.at(-1);
 function at(m){
    if(m<=0)return path[0];
    if(m>=length)return path.at(-1);
    let a=0,b=lengths.length-1;
    while(a+1<b){const i=(a+b)>>>1;if(lengths[i]<m)a=i;else b=i}
    return mix(path[a],path[b],(m-lengths[a])/(lengths[b]-lengths[a]))
 }
 function pose(m,lead=5){
   const [x,z]=at(m),from=at(m-.4),to=at(m+lead);
   const yaw=atan2(to[0]-from[0],from[1]-to[1]),y=levelAt(data,x,z),lookH=levelAt(data,...to);
   return {x,z,y:y+1.77,yaw,pitch:.042+atan2(lookH-y,lead)*.79}
 }
 return {path,at,pose,length}
}
export function oval(q,k=0,sub=210){
 const {cx,cz,R,straight,lane}=q,r=R+.3+lane*k,points=[];
 for(let s of [1,-1])for(let i=0;i<=sub;i++){
   const a=PI*i/sub;
   points.push([cx+s*r*cos(a),cz+s*(straight+r*sin(a))])
 }
 points.push(points[0]);return points
}
export function excursions(data){
 const road=id=>data.roads.find(q=>q.id===id).p;
 const lake=[...road(1330704287),...road(510567543).slice(4,8),...road(1330704284).slice().reverse().slice(1),...road(510567548).slice(0,3).reverse().slice(0,1),[-177,-638.773],[-186.98,-638.57]];
 const climb=id=>[...road(id===1464155379?1464155378:1464155383).slice(id===1464155379?3:0),...(id===1464155380?road(1464155378).slice(9):[]),...road(id).slice(1),...road(1464155381).slice(1),[-849.62,-179.79]];
 const point=i=>[data.places[i].x,data.places[i].z];
 const join=(...ids)=>ids.flatMap((id,i)=>(id<0?road(-id).slice().reverse():road(id)).slice(i?1:0));
 const gateToTower=[...join(-1494609581,-1494609582,1494609583,-1494609586).slice(0,-1),point(15)];
 const westLane=[...road(510567519).slice().reverse().slice(0,2),...road(510567520).slice(3,5),point(66)];
 const westCourt=[...road(319837358).slice(0,2),...road(510567520).slice(2,4).reverse(),point(41)];
 const garden=[...data.walks.find(q=>q.kind==='名人园东西拼石带').p,...join(510567571,510567572),...data.walks.find(q=>q.kind==='晨读园南北通道').p.slice(1),...road(510567573).slice(1),point(113)];
 const routes=[
  ['南门至图书信息中心','升旗台 · 墨水河西桥 · J1',data.route,5.35,3],
  ['漫步砚湖','湖畔球场 · 西岸林荫道 · 北岸',lake,3.19,4],
  ['若水园木栈道','南岸出发，经湖心小岛到北岸',data.testPaths.find(q=>q.label==='若水园南北栈道').path,1.92,31],
  ['若水园石拱桥','从园南的林间道过桥，沿水向北',data.testPaths.find(q=>q.label==='若水园石拱桥至北岸').path,2.11,5],
  ['登笔架山','从山脚沿东线至乾惕亭内',climb(1464155379),2.46,110],
  ['笔架山另一侧','经林间休读点，沿西线到乾惕亭',climb(1464155380),2.51,110],
  ['海天路向西','自科创园沿若水园南岸向西',road(510567536),5.67,33],
  ['A 区学生社区','公寓连廊 · U+ 空间',data.walks.find(q=>q.kind==='court').p,1.93,72],
  ['风雨操场一圈','内道测量线约 400 米',oval(data.tracks[0],0,80),4.28,6],
  ['高地操场一圈','山脚下的 400 米跑道',oval(data.tracks[1],0,80),4.28,12],
  ['科创园运动场一圈','东校区 · 400 米跑道',oval(data.tracks[2],0,80),4.28,13],
  ['西门进校园','国家大学科技园 · 工程实训中心',gateToTower,4.021,15],
  ['杨树林荫道','从 J8 东侧向北转入步云路，到减速带前',westLane,3.57,66],
  ['西教学区','涌泉路 · 蓝顶实验楼 · S3 北面',westCourt,3.92,41],
  ['海天路中段','若水园南侧 · 教学中轴 · J14 北侧',join(1478502638,1478502636,-510567526,1478502639,510567527,1478502641),5.073,9],
  ['致远路向西','风雨操场 · 学苑餐厅 · 砚湖南岸',join(510567538,1494609588,1478502653,1478502624,510567540),5.175,7],
  ['笔架山南麓','从海天路西端沿山海花园至科技园',road(510567591),5.834,54],
  ['名人园到晨读园','铜像与石廊 · 题名石 · 青石坐凳 · 流苏花径',garden,1.612,113],
  ['墨水河南岸','由西向东沿河漫步，经柳荫道到读书少女',[
    ...data.walks.find(q=>q.kind==='J2 北园柳荫道').p.slice(4).reverse(),[-65.012,-225.263],point(64)
   ],2.062,64],
  ['踏石入红亭','砚湖东岸 · 三列汀步 · 登阶入亭观湖',data.yan.walk,1.068,186],
  ['从北门到小吃街','出校门 · 下穿渭河路 · 街口小摊',
    [[12.556,-879.381],[15.492,-887.765],[15.37,-891.955],...data.street.paths[0].slice(0,-2),point(192)],2.894,192],
  ['小吃街两侧店铺','友客与蜜雪 · 西墙摊位 · 知音网咖 · 正新鸡排',
    [point(192),[89.182,-956.48],...data.street.paths[1].slice(0,4),[87.915,-996.238],
     ...data.street.paths[2].slice(2,-1).reverse(),...data.street.paths[6].slice(2,7),point(197)],1.804,197],
  ['横街到八号楼西墙','从横街穿过糖葫芦转角，沿公寓走到外梯，再看西墙连摊与驴肉火烧',
    [[39.769,-959.542],[76.728,-959.591],point(206),[89.2,-960.7],[88.64,-968.4],[88.64,-988.73],
     [89.12,-990.67],[95.88,-990.24],[95.88,-987.35],point(202),[95.88,-967.2],
     ...data.street.paths[6].slice(2,6),point(205)],2.314,205],
  ['后巷到长生美食城','从济南大包绕到烤德尚，穿过外摆桌椅，走到七号楼的酒店和美食城入口',
    [[125.82,-991.08],[116.57,-991.134],[105.692,-991.204],[100.273,-991.217],[94.014,-991.31],point(210),
     [89.566,-994.32],[88.772,-1000.87],[89.607,-1007.281],[93.179,-1012.46],[98.891,-1017.956],
     [104.812,-1018.333],[107.767,-1019.217],[109.231,-1020.374],
     [109.112,-1022.923],[107.132,-1024.358],[104.417,-1023.137],point(211)],1.987,211],
  ['北门过街看横街','校名墙东侧 · 渭河路东斑马线 · 横街内排 · 冰糖葫芦转角',
    [[15.437,-895.947],[15.864,-899.343],[15.823,-902.552],[16.166,-904.37],[16.596,-913.007],[19.516,-916.708],
     [26.319,-918.135],[28.681,-919.736],[28.941,-926.851],[28.992,-941.914],[27.547,-947.427],
     ...data.street.paths[5].slice(3,-1).reverse(),[61.029,-959.586],[76.728,-959.591],point(206)],2.548,206],
  ['八号楼到九号楼','古茗门前向东 · 连棚和钢拱 · 烧烤广场 · 九号楼转角',
    [point(198),...data.street.paths[6].slice(5),[153.447,-958.019],[158.491,-956.922],
     [161.786,-955.806],[164.144,-955.435],point(221)],1.891,221],
  ['后巷穿过连棚','悦强超市 · 八号楼背面 · 拱架下穿 · 九号楼南侧',
    [[99.276,-991.001],...data.street.paths[7].slice(2,5),...data.street.paths[8].slice(1,-1).reverse(),
     [162.851,-957.563],[168.327,-957.092],[176.243,-957.731],[182.534,-957.668],point(224)],2.335,224],
  ['沿公寓北行','便利店 · 石墩 · 理发店 · B 座入口',
     [[88.611,-1019.562],...data.street.paths[10].slice(0,3),[82.821,-1051.721],[77.826,-1054.582],
      [75.819,-1056.71],[78.641,-1057.26],[82.216,-1056.21],...data.street.paths[11].slice(1,-1),point(226)],1.847,226],
  ['从后巷东口到济南大包','牛杂转角 · 川香源 · 蜀南人家 · 家常菜 · 悦强超市',
     [...data.street.paths[7].slice(1).reverse(),point(210)],2.24,210],
  ['从美食城回到街角','沿元宝山路朝南 · 图文快印 · 今天自习吧 · 海文考研 · 蓝亭',
    [[39.231,-1048.451],[36.54,-1045.341],[34.765,-1038.641],point(237),[30.109,-1024.914],[29.993,-1014.923],point(238),[30.155,-1003.18],[29.474,-996.362],point(239)],1.91,239]
 ];
 return routes.map(([name,desc,line,speed,dest],id)=>({name,desc,line,speed,dest,id,
   target:distance(line.at(-1),point(dest))<.01?data.places[dest]:undefined}))
}
