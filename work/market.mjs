// North gate / Weihe Road precinct. Replace the mapped buildings
// with their mapped plan rings and a separate photo-based shop layer.
import osm from './geo/district.json' with {type:'json'};
import {instances,PI,group} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {subway as S,marketWays,passageLights,road,gate} from './market-plan.js';
import {courtyard} from './market-bcourt.mjs';
import {westFront} from './market-yuanbao.mjs';
import {eastBackdrop} from './market-east.mjs';
import {shops} from './market-shops.mjs';
import {stalls} from './market-stalls.mjs';
import {buildSubway} from './market-passage.mjs';
import {prototypes,lampLine,cable,tin,iron,foam} from './market-props.mjs';
import {gateBuildings} from './market-gate.mjs';
import {junction} from './market-junction.mjs';
import {roadside} from './market-green.mjs';
import {resetPrint,expose} from './market-print.mjs';
const R=seeded(12192026),asphalt='沥青';
export const marketIds=new Set([1458907344,1458907347,1458907364,1458907387,1458907365,1458907345,1458907388,1458907389]);
const mass=id=>osm.records.find(q=>q.id===id).p;
function streetSurfaces(G){
 group('北门小吃街／街巷铺地');
 // Cut BOTH the foundation and the asphalt at the north staircase.
 // A second continuous layer would seal the right-hand side of the stairs.
 G.poly([[34.056,-1036.781],[154.07,-1036.781],[154.07,-951.781],[84.516,-951.781],[84.516,-955.079],[34.056,-955.079]],.123,'#adaba7','北街 · 灰麻踏面',5.768);
 G.paving(90.908,-990.516,18.512,77.487,.142,'#707071',asphalt,4.313);
 G.paving(62.343,-962.457,45.827,14.749,.149,'#888582',asphalt,5.23);
 G.paving(194.848,-991.24,87.231,17.735,.139,'#786f68',asphalt,5.479);
 G.paving(123.395,-1007.377,56.791,41.245,.147,'#d7d0c3','北街 · 灰麻踏面',9.875);
 G.paving(124.02,-957.631,50.45,11.317,.15,'#666467',asphalt,4.675);
 G.paving(154.732,-975.332,14.268,48.181,.145,'#777576',asphalt,5.659);
 // Expansion joint on the edge of the strip of kiosks and shop drains.
 for(let i=0;i<33;i++){
    const x=100.91+1.472*i;
    G.b(x,.181,-952.017,1.446,.103,.169,'#a69a90')
 }
 G.paving(133.082,-947.163,63.826,10.511,.126,'#ded3c8','人行道 · 透水砖',5.378);
 for(let [x,z,y] of [[87,-946.86,.156],[76.67,-949.559,.156],[87.31,-977.094,.142],[96.25,-981.48,.142],[87.057,-998.632,.142],[119,-1012.5,.147],[59.57,-964.745,.149]]){
    G.disc(x,y+.006,z,.366,.374,.023,'#4f4e4c',20);
    G.disc(x,y+.015,z,.315,.315,.018,'#706c63',20);
    for(let j=-3;j<=3;j++)G.b(x,y+.024,z+.077*j,.319+.045*(3-Math.abs(j)),.011,.017,'#4c4c4a')
 }
 for(let k=0;k<24;k++){
   let x=101.49+k*1.882;
   G.paving(x,-990.89,.044,4.611,.152,'#e7dbba');G.paving(x,-993.191,1.876,.042,.152,'#ede2c7')
 }
}
function alleyLighting(G){
 group('北门小吃街／街巷照明');
 for(let [x,z] of [[91.432,-975.672],[92.942,-1000.402],[96.207,-958.741],[53.19,-963.879],[109.857,-1028.115]]){
   const A=G.sub(x,z);A.disc(0,2.238,0,.046,.063,4.218,'#296580',8);A.block(0,0,.132,.132);
   A.link([0,4.15,0],[-.735,4.261,0],.033,'#296580');
   A.disc(-.746,4.197,0,.165,.217,.136,tin);A.disc(-.746,4.121,0,.19,.117,.046,foam);
   lampLine(A,-.725,4.079,0,.201,.189)
 }
 for(let j=0;j<3;j++){
    cable(G,[82,7.864+j*.081,-974.436],[100.54,8.692+j*.126,-978.682],1.416+j*.187,.016,iron,16);
    cable(G,[81.972,6.917+j*.321,-998.829],[100.421,8.952,-985.945+j*.611],1.51,.014,iron,14)
 }
}
function plant(G,blocks){
 // Retain the mature belt around the junction but clear obsolete district
 // scatter from the new pavement. The protected street meshes are added later.
 for(let i=instances.length-1;i>=0;i--){
   const [n,x,,z]=instances[i];
   if((x>12&&x<241&&z< -901&&z> -1034||x>33&&x<100&&z<=-1034&&z> -1081||x>-78&&x<241&&z< -894&&z> -973)&&/^proto_(tree|bush|lamp|bench|hedge|winePom|greenPom)/.test(n))instances.splice(i,1)
 }
 group('北门小吃街／街角绿带');
 for(let [x,z,w,d] of [[38.568,-949.893,13.716,8.817],[41.041,-954.762,12.812,.826],[36.393,-954.619,2.388,6.426],[40.412,-945.146,5.819,1.016],[32.699,-913.714,3.686,7.115],[43.13,-914.128,3.527,7.142],[108.352,-950.572,16.831,2.198],[131.545,-950.216,14.84,3.119],[144.098,-950.554,7.18,2.42],[151.013,-950.521,4.34,2.386]]){
    G.b(x,.196,z,w,.163,d,'#b4aea2');G.paving(x,z,w-.371,d-.368,.282,'#7b8753','草甸',4.33);
    G.block(x,z,w-.302,d-.302);blocks.at(-1).soil=.282;
    for(let i=0;i<w-1.3;i+=1.113)for(let s of [-1,1])G.instance('proto_bush'+Math.floor(R()*4),x-w*.5+.741+i,.254,z+s*(d/2-.629),.821+R()*.152,R()*PI,.52+R()*.122)
 }
 for(let [x,z,k] of [[32.69,-946.683,'Bloom0'],[38.174,-946.404,'Plane1'],[43.674,-949.128,'Bloom0'],[32.502,-916.197,'Bloom1'],[36.384,-954.604,'Bloom0']])
   G.instance('proto_tree'+k,x,.283,z,.698+R()*.139,R()*PI);
 for(let [i,x] of [101.635,107.196,113.613,125.412,131.149,137.134,143.851,151.132].entries())G.instance('proto_treePlane'+(i%2),x,.283,-950.52+R()*.453,.798+R()*.213,R()*PI);

}
export function market(data,blocks){
 resetPrint();
 const rings=[...marketIds].map(mass),apartment=rings[0];
 data.street={apartment,rings,bays:[],kiosks:[],paths:marketWays,subway:S,passageLights,road,gate};
 blocks.push({p:apartment,holes:[]});
 function block(x,z,w,d,a=0,level){
   const c=Math.cos(a),s=Math.sin(a);
   const p=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+(u*c+v*s)*.5,z+(v*c-u*s)*.5]);
   blocks.push({p,holes:[],personRadius:w*d<3?.232:.293,...(level?{level}:{})})
 }
 const G=frame(0,0,0,block);
 plant(G,blocks);prototypes();
 const mark=blocks.length;
 buildSubway(block);
 // Keep the lower bore walls for normal pathfinding. A user walking at
 // grade can pass above those segments without being sent down a storey.
 for(let i=mark;i<blocks.length;i++){
    const b=blocks[i],x=b.p.reduce((v,q)=>v+q[0],0)/b.p.length;
    if(Math.abs(x-S.x)<6.012)b.level='below'
 }
 gateBuildings(G);junction(G,!!data.context);roadside(G,blocks);
 streetSurfaces(G);alleyLighting(G);
 shops(data,block);stalls(data,block);
 eastBackdrop(G,rings[4],blocks,data);
 courtyard(G,data,rings[5],blocks,block);
 westFront(G,data);
 expose();
}
export function marketViews(data){
 const add=(name,x,z,yaw,pitch,fov,alias)=>data.places.push({name,x,z,yaw,pitch,fov,alias:'北门小吃街 美食街 北门夜市 天和工业园 '+alias,type:'小吃街',estimated:true});
 add('北门小吃街',89.913,-949.338,-.121,.119,65,'入口 友客 AB公寓');
 add('北门地道南口',21.863,-907.724,1.438,.012,64,'过街通道 渭河路 校内出发');
 add('北门地道内',S.x+.236,S.south-8.4,-.013,-.039,68,'地下通道 地下人行道');
 add('地道口小摊',89.552,-953.134,-1.992,.111,51.5,'北口 水果 年糕 烤肠');
 add('友客与蜜雪冰城',87.047,-969.395,-.469,.137,65,'蜜雪冰城 友客 AB公寓 西侧');
 add('正新鸡排',115.579,-957.991,.11,.187,76.5,'正新鸡排 自助小火锅 啵啵鱼 石锅鸡 杨国福');
 add('兰州拉面与知音网咖',103.479,-957.533,.923,.037,71,'兰州拉面 板面 古茗 网咖');
 add('小吃街主巷',90.71,-965.27,-.215,.14,67,'桥頭排骨 特色炒米粉');
 add('天和公寓沿街',87.239,-988.801,-.64,.172,68,'好想来 A座入口 温州眼镜 高联考研 阿水大杯茶 临榆炸鸡腿 迷尚造型 孔酥生糕点 烤鸭 鸡柳大人 TATA');
 add('横街棚市',77.875,-959.591,-1.566,.055,63,'庆客隆 超市 横街 潍坊炸串 临沂菜煎饼 元姐烤串 京华眼镜 原浆啤酒 西雅苏');
 add('西墙条纹棚',95.243,-973.44,2.777,.048,66,'煎饼果子 里脊肉饼 爆汁烤冷面');
 add('杨国福与石锅鸡',123.148,-957.206,-.782,.127,71,'八号楼南侧 冰糖葫芦 砂锅 啵啵鱼 袁记云饺 塔斯汀 张亮麻辣烫 芈阿姨');
 add('公寓便利店转角',87.213,-1023.825,-2.554,.134,63,'品奈眼镜 7-ELEVEN 阿水大杯茶 便利店 711');
 add('蓝亭与驴肉火烧',104.89,-959.642,-2.888,.043,61,'一品串串香 驴肉火烧 蓝亭 地瓜坊');
 add('糖葫芦摊',88.535,-959.541,-.948,.008,54,'冰糖葫芦 横街 转角');
 add('八号楼西墙',89.765,-987.423,2.209,.161,65,'西侧摊位 蓝黄亭 旭日小香锅 许师傅熏肉大饼 粥 馅饼 酸辣粉 炒米粉');
 add('天和公寓 A 座入口',87.24,-1001.93,-1.498,.175,65,'临榆炸鸡腿 迷尚造型 温州眼镜 好想来 AB公寓');
 add('公寓南面店铺',62.537,-966.048,-.978,.119,71,'京华眼镜 好好吃粉 原浆啤酒 N多寿司  西雅苏 超市正门');
 add('济南大包与后巷',90.041,-991.371,.975,.095,70,'沪上阿姨 益禾堂 悦强超市 后巷 外楼梯 大包 如意饼店 广东炒粉 水饺 羊汤 家常菜 蜀南人家 川香源');
 add('长生美食城',104.192,-1019.852,.342,.168,69,'七号楼 可临宁 BOY 理发馆 露天烧烤 烤德尚烧烤大排档');
 add('横街尽头的超市',33.615,-969.923,.823,.287,69,'庆客隆 生活超市 正门 文印 温州眼镜批发');
 add('北门校名墙',-6.961,-911.943,2.632,.012,45,'山东科技大学 北大门 校名石 护栏');
 add('北门广场东侧',25.773,-917.369,-2.337,.094,67,'渭河路 门房 浮雕 蓝白护栏');
 add('地道南口下行',S.start-1.815,S.south+.295,1.538,-.295,74,'室内 地下通道 踏步 灯带');
 add('地道北端转角',S.x-1.834,S.north+.846,1.474,.142,57,'室内 北口 出口 楼梯 转角');
 add('山科大北门指示牌',S.end+1.963,S.north-1.019,-2.276,-.131,67,'北口 北侧 楼梯 过街地道 陶棕墙面');
 add('地道北口外',S.end+9.423,S.north+.63,-1.542,.07,66,'北口 棚顶 实景 入口');
 add('渭河路东斑马线',28.525,-918.581,-.338,.022,74,'人行横道 红绿灯 元宝山路 路口 北门');
 add('元宝山路街角',-11.318,-944.5,2.702,.062,69,'红绿灯 路口 渭河路 校门');
 add('九号楼西南转角',164.833,-956.799,1.176,.194,51.7,'门面 九号楼 街口 渭河路 九号台球 棋牌 烧烤广场');
 add('烧烤广场连棚',161.72,-954.965,.009,.151,66,'八九号楼 钢拱 遮阳棚 人间烟火 红白路障');
 add('连棚内街',161.731,-974.732,3.061,.087,68,'八号楼东 九号楼西 拱架 烧烤');
 add('九号楼沿街',186.931,-956.611,-.954,.225,63,'九号台球 转角 梨花韩食 齐祺渔锅 瑞鑫宾馆 零食舱 雅香居 蓝鲨网咖 君穆兰 盖饭坊 红枫晴 小福牛板面');
 add('公寓北侧转角',83.264,-1055.728,-.833,.301,76,'B座 灰色立柱 黄管 理发店 停车带 楷模造型 美利达 爵士男发馆');
 add('公寓 B 座入口',92.885,-1066.744,-1.482,.332,74,'入口 美甲 米色灯箱 B座入口 白山墙 临停车位');
 add('从北侧回望小吃街',91.802,-1042.847,-3.11,.168,58,'7-ELEVEN 公寓A 北排 石球 A座入口');
 // Preserve P192–P227 and extend the sequence with the registered pedestrian angles.
 add('东门房与登记棚',19.59,-906.56,-2.895,.103,59,'北门 出口 车辆 桌椅 岗亭 登记入校');
 add('从对面看北门',3.178,-943.247,-3.081,.041,44,'校名墙 红棚 车道 西门房 北大门');
 add('渭河路西侧隔离栏',-21.11,-921.158,1.431,.055,61,'自行车道 护栏 白色圆拱栏 配电杆');
 add('西侧信号架',-10.283,-943.812,.837,.087,64,'北门十字路口 斑马线 电动车 共享单车');
 add('庆客隆街角',15.693,-951.807,.825,.057,58.4,'小吃街入口 三联牌 公示栏 绿路牌 配电箱 美食街');
 add('渭河路北指示牌',60.918,-950.316,-1.003,-.044,63,'过街隧道 北口 渭河路北 导向');
 add('地道图书馆灯箱',44.387,-947.106,-.334,-.058,64,'地道转角 图书馆 灯箱 马赛克墙');
 add('九号楼背街',170.208,-991.053,1.044,.054,69,'东巷 蜀南人家 麻辣香锅 贤友居 川香源 稻乡源');
 add('恰好食光美食城',31.639,-1057.387,.762,.253,66,'天和公寓 B座 大龙燚 火锅 元宝山路 果好 鲜果汇 向云端网咖');
 add('公寓西北角图文快印',34.628,-1033.271,2.293,.093,65,'元宝山路 复印 打印 A座西北角');
 add('元宝山路沿街',29.852,-1010.636,1.313,.076,66,'元宝山路 A座 自习吧 台球 螺蛳粉 海文考研 六号公馆');
 add('小笼包与蓝亭',30.731,-988.13,1.972,.07,69,'昌悦祥宾馆 西服定制 正宗南京小笼包 庆客隆 好想来');
 for(let [i,path] of marketWays.entries())data.testPaths.push({label:'小吃街 '+['地道','西列','东列','北段','公寓前','棚市','八号楼南檐','楼后小巷','烧烤广场连棚','九号楼南面','公寓北侧横街','B座停车带','B座人行道'][i],path})
}
