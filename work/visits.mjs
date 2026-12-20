// Exterior door approaches belong to the model, not to an official address
// dataset. Estimated building numbers are carried all the way to the UI.
import {createCollision} from './collision.js';
import {clearLine} from './excursions.js';
const {PI,sin,cos,atan2,max,min}=Math;
const aliases={
 0:'南门 正门 前湾港路 579',1:'惟真求新 龙柱 双鼎',2:'J1楼 J1教学楼 一教 一号教学楼',3:'图书馆 图信中心 图书信息中心',4:'砚湖 湖心',5:'若水园 石桥 石拱桥',
 6:'B区运动场 风雨操场',53:'小西湖篮球场',7:'钟塔 钟楼 商场 购物广场',8:'学苑食堂 A区食堂 食堂',10:'学者食堂 C区食堂 食堂',11:'学海食堂 B区食堂 食堂',13:'科创园体育场 东操场',
 14:'北门 思贤路',15:'工程实训大楼 实训楼',16:'科技创新大楼 科创楼',17:'山顶 白亭 六角亭 笔架山白亭',18:'办公楼 行政办公楼',20:'东门 昆仑山路',
 21:'智能无人系统创新研究院楼 研究院',24:'大学生活动中心 大活',25:'卫生 校医务室',26:'牌坊 博学于文 笃行于道',29:'观书亭 徽竹园',
 35:'能源与矿业工程学院 安全与环境工程学院 能源学院 矿业学院',34:'测绘与空间信息学院 地球科学与工程学院',37:'化工学院 化学与生物工程学院',38:'外国语学院',43:'逸夫楼 逸夫讲堂 报告厅 逸夫教学楼',46:'电子信息工程学院 电气与自动化工程学院 自动化学院 电信学院',47:'计算机科学与工程学院',
 48:'土木工程与建筑学院',54:'综合服务楼 科技园',55:'西门',57:'家属区 教师公寓',59:'GB1 B区1号楼',60:'GB5 B区5号楼',
 69:'C区18号楼 C18 书香酒店 学术交流中心',72:'U+空间 智慧e站',73:'书香学生社区 GC12 GC14 科大站 共享书屋',77:'校友中心',78:'嵙大文创 砚湖东 文创店 A4–A6连廊',79:'菜鸟驿站 快递站'
};
export function visits(d){
 const {test}=createCollision(d);
 for(let [i,value] of Object.entries(aliases))d.places[i].alias=value;
 const meta={988812948:'学术交流中心宾馆',988812957:'配电房',988812958:'大学生活动中心',1005578983:'校友之家',
   1005578991:'综合商场',1005578992:'后勤管理处',1330813490:'科大文创',510567647:'行政楼',1458907391:'图书信息中心',1467928730:'图书信息中心裙房',1478502611:'太和钟楼',1494852474:'南大门'};
 for(const b of d.buildings){
   if(meta[b.id])b.tags['name:zh']=meta[b.id];
   if(b.id>=1483917194&&b.id<=1483917202)b.tags['name:zh']='山海花园西片住宅';
 }
 const extra=[];
 for(const b of d.buildings.filter(q=>q.door)){
   const [cx,cz,a]=b.door,code=b.tags.name.startsWith('B3')?'GB3':b.tags.name;
   const area=code[1],number=code.substring(2);
   const pos=(u,z)=>[cx+z*sin(a)+u*cos(a),cz+z*cos(a)-u*sin(a)];
   let best=Infinity,spot;
   const local=code==='GC2'?1:code==='GC4'?-1:0;
   for(let l of [10.93,12.127,9.43,8.662,7.355,6.246,5.33,13.22,14.58,16.1]){
      for(let u of local?[1.153*local,2.09*local,.163*local]:[.163,1.73,-1.738,3.632,-3.68]){
        const p=pos(u,l);
        if(test(...p,.571)||!clearLine(pos(0,1.94),p,test,.091))continue;
        let score=Math.abs(l-(local?8.662:['GB6','GB8'].includes(code)?9.43:11.93))+Math.abs(u-1.93*local)*.33;
        if(score>=best)continue;
        best=score;spot=p
      }
   }
   if(!spot)throw Error('Missing public approach in model '+code);
   const [x,z]=spot;
   extra.push({name:code,alias:area+number+' '+area+'区'+number+'号楼 '+area+'区公寓 学生公寓 宿舍',type:'楼号',estimated:!!b.codeEstimated,x,z,
      pitch:atan2(['GB6','GB8'].includes(code)?2.064:2.49,Math.hypot(x-cx,z-cz)),yaw:atan2(cx-x,z-cz)})
 }
 extra.sort((a,b)=>a.name[1].charCodeAt(0)-b.name[1].charCodeAt(0)||Number(a.name.slice(2))-Number(b.name.slice(2)));
 d.places.push(...extra)
}
