// North gate / Weihe Road precinct. Replace only the five mapped buildings
// with their mapped plan rings and a separate photo-based shop layer.
import osm from './geo/district.json' with {type:'json'};
import {instances,PI,group,rect,poly,texture,face,tone} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {subway as S,stairHoles,marketWays,island} from './market-plan.js';
import {eastBackdrop} from './market-east.mjs';
import {shops} from './market-shops.mjs';
import {stalls} from './market-stalls.mjs';
import {buildSubway} from './market-passage.mjs';
import {prototypes,lampLine,parked,cable,graphite,tin,iron,steel,alloy,foam} from './market-props.mjs';
import {print,resetPrint,expose,lines,fill,dash,glyph,disc} from './market-print.mjs';
const R=seeded(12192026),asphalt='沥青',slab='石板';
export const marketIds=new Set([1458907344,1458907347,1458907364,1458907387,1458907365]);
const mass=id=>osm.records.find(q=>q.id===id).p;
function streetSurfaces(G){
 group('北门小吃街／街巷铺地');
 const slabWithHole=(l,r,b,t,i)=>{
    poly([[l,b],[r,b],[r,t],[l,t]],S.deck,'#e9e0d2',[stairHoles[i].p],slab,5.344)
 };
 slabWithHole(18.012,89.41,-914.301,-907.269,0);
 slabWithHole(19.412,101.209,-952.031,-942.027,1);
 G.paving(92.621,-947.688,10.247,11.316,.157,'#e1d6c7',slab,5.34);
 G.paving(22.174,-905.22,10.727,7.019,.128,'#ded6c7',slab,5.35);
 G.paving(27.339,-906.814,15.547,3.182,.143,'#dfd2c1',slab,5.35);
 G.paving(94.063,-994.281,120.014,85,.123,'#adaba7','北街 · 灰麻踏面',5.768);
 G.paving(90.908,-990.516,18.512,77.487,.142,'#707071',asphalt,4.313);
 G.paving(62.343,-960.835,45.827,17.987,.149,'#888582',asphalt,5.23);
 G.paving(123.395,-1007.377,56.791,41.245,.147,'#d7d0c3','北街 · 灰麻踏面',9.875);
 G.paving(124.02,-957.631,50.45,11.317,.15,'#666467',asphalt,4.675);
 G.paving(154.732,-975.332,14.268,48.181,.145,'#777576',asphalt,5.659);
 // Expansion joint on the edge of the strip of kiosks and shop drains.
 for(let i=0;i<33;i++){
    const x=100.91+1.472*i;
    G.b(x,.181,-952.017,1.446,.103,.169,'#a69a90')
 }
 G.paving(133.082,-947,63.826,11.974,.126,'#ded3c8','人行道 · 透水砖',5.378);
 // Side road, corner drains, modular kerbs, scattered junction covers.
 for(let i=0;i<17;i++){
   let x=18.98+i*1.448;G.b(x,.137,-914.248,1.421,.167,.157,'#b0a293')
 }
 for(let side of [-1,1])for(let i=0;i<11;i++){
    let x=(side<0?33:101)+i*2.321;
    G.b(x,.133,-942.11,2.298,.122,.147,'#b3a898')
 }
 for(let [x,z,y] of [[26.491,-910.448,.156],[38.273,-912.37,.156],[87,-946.86,.156],[76.67,-949.559,.156],[87.31,-977.094,.142],[96.25,-981.48,.142],[87.057,-998.632,.142],[119,-1012.5,.147],[59.57,-964.745,.149]]){
    G.disc(x,y+.006,z,.366,.374,.023,'#4f4e4c',20);
    G.disc(x,y+.015,z,.315,.315,.018,'#706c63',20);
    for(let j=-3;j<=3;j++)G.b(x,y+.024,z+.077*j,.319+.045*(3-Math.abs(j)),.011,.017,'#4c4c4a')
 }
 for(let k=0;k<24;k++){
   let x=101.49+k*1.882;
   G.paving(x,-990.89,.044,4.611,.152,'#e7dbba');G.paving(x,-993.191,1.876,.042,.152,'#ede2c7')
 }
}
function waySign(F){
 F.disc(0,3.638,0,.102,.156,7.222,'#818a8b',11);
 F.disc(0,.433,0,.241,.268,.613,iron,9);F.block(0,0,.279,.279);
 for(let y of [5.232,6.377])F.b(-1.919,y,0,4.294,.079,.171,tin);
 F.b(-2.473,5.891,.192,4.078,1.961,.102,alloy);
 print(F,'渭河路蓝牌',-2.473,5.891,.25,4.015,1.895,'#175492',(g,w,h)=>{
    fill(g,foam,0,99,w,2);
    glyph(g,'西',24,31,25,26);glyph(g,'WEST',24,53,35,8);
    glyph(g,'↑   鞍山路',w*.504,43,.558*w,47);
    glyph(g,'AN  SHAN  ROAD',w*.569,79,w*.381,13,foam,'Arial');
    glyph(g,'黄河路  →',w*.518,142,w*.601,43);
    glyph(g,'HUANG  HE  ROAD',w*.444,178,w*.397,12,foam,'Arial')
 },215,false)
}
function roads(G){
 group('北门小吃街／渭河路及地道外沿');
 // Local registration hides the previous two disconnected road shoulders.
 G.paving(74.48,-928.093,151.694,27.807,.114,'#636469',asphalt,6.741);
 G.paving(16.22,-928.397,35.962,27.713,.121,'#626367',asphalt,6.734);
 for(let z of [-914.773,-941.607,-937.958,-918.343])G.paving(84.74,z,128,.129,.131,'#eee7d9');
 for(let z of [-928.28,-927.92])G.paving(87,z,123,.107,.133,'#efa83d');
 for(let z of [-921.624,-924.79,-931.41,-934.62])for(let i=0;i<14;i++)
   G.paving(29.64+i*8.771,z,3.771,.134,.137,'#f4efe0');
 for(let i=0;i<30;i++)G.paving(22.221,-914.97-i*.895,5.179,.406,.138,'#f4eddf');
 G.paving(25.596,-935.139,.411,12.962,.138,'#e6e0d2');
 G.paving(18.727,-921.08,.387,13.156,.138,'#e6e0d2');
 // Leave the public crossing open. The median is above the buried walkway,
 // so only sections outside its projection take part in walking collision.
 for(let i=0;i<48;i++){
   const x=34.327+i*2.351;
   G.b(x,.539,-928.094,.061,.784,.078,'#f0efe2');
   G.b(x,.175,-928.094,.305,.123,.439,'#5a5c5e');
   for(let j=0;j<2;j++)G.b(x+1.176,.354+j*.492,-928.094,2.359,.039,.04,'#e1e2df');
   for(let j=0;j<9;j++)G.b(x+.142+j*.257,.594,-928.094,.021,.493,.023,'#e5e3dc')
 }
 for(let [x,w] of [[47.66,26.496],[107.073,78.299]])G.block(x,-928.094,w,.264);
 for(let i=0;i<2;i++){
    let z=i?-942.32:-913.879;
    const A=G.sub(29.96,z,i?0:PI);
    A.disc(0,3.637,0,.147,.206,7.201,'#deddda',12);
    A.disc(0,.361,0,.272,.33,.421,'#6c7479',9);
    A.block(0,0,.372,.423);
    A.b(0,6.97,5.958,.166,.214,12.37,'#e0e1db');
    for(let m of [3.72,9.245]){
       A.b(0,6.43,m,.322,.489,1.367,graphite);
       for(let j=-1;j<=1;j++)A.link([-.161,6.442,m+j*.415],[-.212,6.442,m+j*.415],.133,j===i?'#299a53':'#6d2123',10)
    }
 }
 waySign(G.sub(78.653,-942.659,PI/2));
 let B=G.sub(54.81,-942.47,PI/2);
 B.disc(0,3.577,0,.089,.152,7.141,alloy);B.block(0,0,.254,.254);
 B.b(-2.187,5.984,.062,4.402,1.987,.123,tin);
 print(B,'车道预告',-2.187,5.984,.134,4.333,1.937,'#15457f',
   (g,w,h)=>{
    for(let j=1;j<4;j++)for(let y=12;y<198;y+=23)fill(g,foam,j*w/4,y,3,14);
    for(let [j,s] of ['↰','↑','↑','↓'].entries())glyph(g,s,(j+.5)*w/4,97,58,137)
   },165,false);
 for(let x of [34,97.14,119.415,143.689]){
   const z=-942.781;
   G.disc(x,5.378,z,.077,.159,10.412,'#788384',10);G.block(x,z,.263,.257);
   G.b(x,10.413,z+1.183,.089,.108,3.073,'#757773');lampLine(G,x,10.337,z+2.535,.303,.687)
 }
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
   if(x>16&&x<154&&z< -903&&z> -1034&&/^proto_(tree|bush|lamp|bench|hedge|winePom|greenPom)/.test(n))instances.splice(i,1)
 }
 group('北门小吃街／街角绿带');
 for(let [x,z,w,d] of [[39.756,-947.294,21.61,5.957],[53.81,-946.381,6.538,4.821],[42.66,-951.024,15.961,1.25],[36.8,-955,2.44,7.311],[108.352,-950.572,16.831,2.198],[131.545,-950.216,14.84,3.119],[144.098,-950.554,7.18,2.42],[151.013,-950.521,4.34,2.386]]){
    G.b(x,.196,z,w,.163,d,'#b4aea2');G.paving(x,z,w-.371,d-.368,.282,'#7b8753','草甸',4.33);
    G.block(x,z,w-.302,d-.302);blocks.at(-1).soil=.282;
    for(let i=0;i<w-1.3;i+=1.113)for(let s of [-1,1])G.instance('proto_bush'+Math.floor(R()*4),x-w*.5+.741+i,.254,z+s*(d/2-.629),.821+R()*.152,R()*PI,.52+R()*.122)
 }
 for(let [x,z,k] of [[32.69,-946.683,'Bloom0'],[38.174,-946.404,'Plane1'],[43.674,-947.617,'Bloom0'],[48.321,-947.161,'Plane0'],[54.217,-947.91,'Bloom0']])
   G.instance('proto_tree'+k,x,.283,z,.698+R()*.139,R()*PI);
 for(let [i,x] of [101.635,107.196,113.613,125.412,131.149,137.134,143.851,151.132].entries())G.instance('proto_treePlane'+(i%2),x,.283,-950.52+R()*.453,.798+R()*.213,R()*PI);
 for(let i=0;i<4;i++)G.instance('proto_treePlane'+(i%2),77.736+i*8.9,.026,-902.337,.825+R()*.164,R()*PI)
}
export function market(data,blocks){
 resetPrint();
 const rings=[...marketIds].map(mass),apartment=rings[0];
 data.street={apartment,rings,bays:[],kiosks:[],paths:marketWays};
 blocks.push({p:apartment,holes:[]});
 function block(x,z,w,d,a=0){
   const c=Math.cos(a),s=Math.sin(a);
   const p=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+(u*c+v*s)*.5,z+(v*c-u*s)*.5]);
   blocks.push({p,holes:[],personRadius:w*d<3?.232:.293})
 }
 const G=frame(0,0,0,block);
 plant(G,blocks);prototypes();buildSubway(block);streetSurfaces(G);roads(G);
 shops(data,block);stalls(data,block);
 eastBackdrop(G,data.street.rings.at(-1),blocks);
 expose();
}
export function marketViews(data){
 const add=(name,x,z,yaw,pitch,fov,alias)=>data.places.push({name,x,z,yaw,pitch,fov,alias:'北门小吃街 美食街 北门夜市 天和工业园 '+alias,type:'小吃街',estimated:true});
 add('北门小吃街',89.913,-949.338,-.121,.119,65,'入口 友客 AB公寓');
 add('北门地道南口',37.38,-911.025,1.57,.026,64,'过街通道 渭河路 校内出发');
 add('北门地道内',64.43,-917.87,.002,-.018,62,'地下通道 地下人行道');
 add('地道口小摊',93.968,-947.91,-1.622,.062,66,'北口 水果 年糕 烤肠');
 add('友客与蜜雪冰城',87.047,-969.395,-.469,.137,65,'蜜雪冰城 友客 AB公寓 西侧');
 add('正新鸡排',115.579,-957.991,.11,.187,76.5,'正新鸡排 自助小火锅 啵啵鱼 石锅鸡 杨国福');
 add('兰州拉面与知音网咖',103.479,-957.533,.923,.037,71,'兰州拉面 板面 古茗 网咖');
 add('小吃街中排',90.71,-965.27,-.215,.14,67,'桥頭排骨 特色炒米粉');
 add('天和公寓沿街',87.239,-988.801,-.64,.172,68,'好想来 A座入口 温州眼镜 高联考研 阿水大杯茶 临榆炸鸡腿 迷尚造型 孔酥生糕点 烤鸭 鸡柳大人 TATA');
 add('横街棚市',77.875,-956.565,-1.566,.055,63,'庆客隆 超市 横街 潍坊炸串 临沂菜煎饼 小海鲜 京华眼镜 原浆啤酒 幸运咖');
 add('西墙条纹棚',95.243,-973.44,2.777,.048,66,'煎饼果子 上海特色鸡柳 凉皮卷饼');
 add('杨国福与石锅鸡',123.148,-957.206,-.782,.127,71,'八号楼南侧 冰糖葫芦 砂锅 啵啵鱼');
 add('公寓便利店转角',87.213,-1023.825,-2.554,.134,63,'品奈眼镜 7-ELEVEN 阿水大杯茶 便利店 711');
 add('蓝亭与驴肉火烧',104.89,-960.046,-2.888,.043,61,'一品串串香 驴肉火烧 蓝亭 地瓜坊');
 add('糖葫芦摊',88.535,-956.633,-.948,.008,54,'冰糖葫芦 横街 转角');
 add('八号楼西墙',89.765,-987.423,2.209,.161,65,'西侧摊位 蓝黄亭 旭日小香锅 许师傅熏肉大饼 粥 馅饼 酸辣粉 炒米粉');
 add('天和公寓 A 座入口',87.24,-1001.93,-1.498,.175,65,'临榆炸鸡腿 迷尚造型 温州眼镜 好想来 AB公寓');
 add('公寓南面店铺',62.537,-965.222,-.978,.119,71,'京华眼镜 幸运咖 原浆啤酒 芒果 超市正门');
 add('济南大包与后巷',90.041,-991.371,.975,.095,70,'益禾堂 悦强超市 后巷 外楼梯 大包');
 add('好时光美食广场',104.192,-1019.852,.342,.168,69,'七号楼 可临宁 南京灌汤包 露天烧烤 烧烤大排档');
 add('横街尽头的超市',33.615,-969.923,.823,.287,69,'庆客隆 生活超市 正门 文印 温州眼镜批发');
 for(let [i,path] of marketWays.entries())data.testPaths.push({label:'小吃街 '+['地道','西列','东列','北段','公寓前','棚市','八号楼南檐','楼后小巷'][i],path})
}
