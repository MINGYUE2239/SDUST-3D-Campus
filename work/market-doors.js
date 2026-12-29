import {fieldKey,rechecked} from './market-field.js';
import {booth,gableRow,returnRow} from './market-plan.js';
// Stable ?shop and Blender S numbers. The gallery and [ / ] follow the
// physical order instead. Never renumber the first release when a former
// approximate position is corrected or a narrow opening becomes legible.
export const previousShops=['古茗','刘八两牛肉板面','知音网咖','兰州拉面','自助小火锅','正新鸡排','啵啵鱼 石锅鸡','杨国福',
 '友客','蜜雪冰城','温州眼镜','阿水大杯茶','品奈眼镜','7-ELEVEN','特色炒米粉','桥頭排骨','凉皮卷饼','上海特色鸡柳','煎饼果子','一品串串香','驴肉火烧','冰糖葫芦'];
export const shopKeys=[...previousShops,'孔酥生糕点','TATA','烤鸭','临榆炸鸡腿','A座入口','迷尚造型',
 '旭日小香锅','许师傅熏肉大饼','粥、馅饼、酸辣粉','特色炒米粉（西墙）','地瓜坊','潍坊炸串','临沂菜煎饼','小海鲜',
 '京华眼镜','幸运咖','原浆啤酒','益禾堂','济南大包','悦强超市','可临宁','好时光美食广场','南京灌汤包','庆客隆','芒果（残字）','烧烤大排档',
 '九号台球棋牌','烧烤广场','人间烟火 烧烤','脆皮烤肠','水果车','保温桶长桌','紫色手推车','年糕',
 '造型（残字）','双面空铺','美甲（残字）','B座入口','东北凉拌菜','陕西汉中凉皮','武汉鸭货','蜀南人家','麻辣香锅','贤友居菜馆','巴爷重庆鸡公煲','老四川川菜馆','陈子川三鲜水煮鱼','川香源川菜馆','稻乡源四川自贡菜','牛杂 · 烧烤',
 '恰好食光美食城','向云端网咖','MUQING 浅牌','图文快印','今天自习吧 · 壹号台球','阿茜螺蛳粉','海文考研','六号公馆 · 美发专业店','No.1 美发连锁','昌悦祥宾馆','西服定制','正宗南京小笼包'];
// Start at Gu Ming. Return to the corner along the opposite counters,
// follow both faces of the bent lane, the A block, then the rear alley.
const order=['八号楼南面',returnRow,'冰糖葫芦转角','横街东段','横街内排','公寓西南角','公寓南面','西列','公寓B南排','公寓B东排','公寓B西南角','公寓B西端','公寓A北排西端','公寓A西北角','公寓A西侧','七号楼南面','七号楼对面','后巷西口','八号楼后巷','后巷东延',gableRow,'巷中西窗','八九号楼连棚','九号楼南面','围挡旁流动摊','路边流动摊'];
export function storeWalk(street){
 const shops=[];
 function add(b,group,place,dist,pitch,fov,lateral=0,extra={}){
   const {a,xz:[x,z],width,name,row}=b;
   const cs=Math.cos(a),sn=Math.sin(a);
   const id=shopKeys.indexOf(name);
   if(id<0||shops[id])throw Error('Invalid street key '+name);
   shops[id]={group,row,name,place,id,x:x+sn*dist+cs*lateral,z:z+cs*dist-sn*lateral,
     yaw:-a+Math.atan2(-lateral,dist),pitch,fov,front:[x,z],width,fit:Math.min(.666,.533*width/(dist-.266)),...extra};
 }
 for(const b of street.bays){
   if(!b.name)continue;
   if(b.row==='八号楼南面'){
     const place=b.xz[0]<112?198:b.xz[0]<118?197:203;
     add(b,b.row,place,b.name==='古茗'?4.28:4.88,.292,68,b.name==='古茗'?2.02:0,{fit:.408})
   }else if(b.row==='西列'){
     const place=b.xz[1]>-982?196:b.xz[1]>-998?200:b.xz[1]>-1007?208:204;
     add(b,'天和公寓沿街',place,5.05,.161,b.width<3?54:61)
   }else if(b.row==='公寓西南角')add(b,b.row,212,9.152,.283,63,.572);
   else if(b.row==='公寓南面')add(b,b.row,209,3.608,.179,67);
   else if(b.row==='七号楼南面'){
     // The projecting salon faces west. Step clear of the cone beside the scooter rail.
     if(b.name==='南京灌汤包')add(b,b.row,211,9.895,.076,55,1.56);
     else if(b.name==='可临宁')add(b,b.row,211,9.264,.273,66,1.5);
     else add(b,b.row,211,6.451,.178,58)
   }else if(b.row==='七号楼对面')add(b,b.row,211,7.866,.102,61,.017);
   else if(b.row==='后巷西口')add(b,b.row,210,4.94,.091,57);
   else if(b.row==='八号楼后巷')add(b,b.row,210,5.289,.103,65,b.name==='济南大包'?-1.19:.723);
   else if(b.row==='九号楼南面')add(b,b.row,221,8.052,.314,67,-6.053);
   else if(b.row==='八九号楼连棚')add(b,b.row,222,6.667,.199,57,b.name==='烧烤广场'?2.151:-.828);
   else if(b.row==='公寓B南排')add(b,b.row,225,b.name==='双面空铺'?5.124:4.961,.188,64,b.name==='双面空铺'?1.496:.218);
   else if(b.row==='公寓B东排')add(b,b.row,226,b.name==='B座入口'?2.218:2.139,.594,76,-.019,{fit:.359});
   else throw Error('Missing frontage '+b.row)
 }
 for(const b of street.extension||[])add(b,b.row,210,4.799,.067,b.width>10?82:68);
 for(const b of street.west||[]){
   const k=shopKeys.indexOf(b.name);
   if(k===72)add(b,b.row,236,10.972,.237,62);
   else if(k===73)add(b,b.row,236,8.361,.165,59);
   else if(k===74)add(b,b.row,237,6.846,.103,61);
   else if(k===75)add(b,b.row,237,7.54,.112,64);
   else add(b,b.row,k<80?238:239,b.width>7?6.46:5.064,.128,64,k===83?-.728:0);
 }
 for(const b of street.vendors){
   const [dist,pitch,fov,lateral,fit]=({
     '脆皮烤肠':[3.138,-.306,47,-.526,.384],
     '水果车':[3.159,-.245,51,.47,.46],
     '保温桶长桌':[3.764,-.195,46,.584,.572],
     '紫色手推车':[2.773,-.296,49,-.034,.384],
     '年糕':[3.411,-.084,59,.398,.461]
   })[b.name];
   add(b,b.row,195,dist,pitch,fov,lateral,{fit})
 }
 for(const q of street.kiosks){
   for(const i of Object.keys(q.titles)){
     const b=booth(q,+i);
     if(q.row==='巷中西窗'){
       // From the old observation area point to the actual window, not to a fictitious second counter.
       const wall=street.kiosks.find(k=>k.row===gableRow),target=booth(wall,Number(i)-1);
       add(b,'巷中通道',199,3.43,.043,50,0,{
         front:target.xz,width:target.width,fit:.244,
         yaw:Math.atan2(target.xz[0]-b.xz[0]+3.43,b.xz[1]-target.xz[1])
       });
     }
     else if(q.row===gableRow)add(b,'八号楼西墙',+i<4?207:202,+i<1?3.419:2.324,.029,+i<1?59:74);
     else if(q.row===returnRow)add(b,'古茗对面',205,b.name==='驴肉火烧'?3.087:3.831,.022,57);
     else if(q.row==='横街内排'||q.row==='横街东段')add(b,q.row,201,3.212,.01,62);
     else if(q.row==='冰糖葫芦转角')add(b,'街口转角',206,4.202,.008,54,-2.967,{yaw:-.948,fit:.481});
     else throw Error('Missing kiosk '+q.row)
   }
 }
 if(shops.filter(Boolean).length!==shopKeys.length)throw Error('Incomplete shop registry');
 // For the cross street, walk west from the bent return. On all other
 // faces increasing local u is left to right for a person looking at them.
 const ids=shops.slice().sort((a,b)=>{
   const row=order.indexOf(a.row)-order.indexOf(b.row);
   if(row)return row;
   const dx=a.front[0]-b.front[0],dz=a.front[1]-b.front[1];
   if(a.row==='横街内排'||a.row==='横街东段'||a.row===returnRow||a.row.endsWith('流动摊'))return -dx;
   if(a.row==='西列'||a.row==='公寓B东排')return -dz;
   if([gableRow,'巷中西窗','后巷西口','公寓A西侧'].includes(a.row))return dz;
   return dx
 }).map(q=>q.id);
 for(const [i,id] of ids.entries())Object.assign(shops[id],{rank:i,prev:ids[(i+ids.length-1)%ids.length],next:ids[(i+1)%ids.length]});
 return shops.map(q=>{
   const code=fieldKey('S',q.id+1),note=rechecked(code);
   return {...q,code,key:q.name,...note&&{note,name:note.name}};
 })
}
