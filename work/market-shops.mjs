import {eastEnd,eastColours} from './market-faces.mjs';
import {field,fieldKey} from './market-field.js';
import {kitchen,kitchenDepth} from './market-kitchen.mjs';
import {foodCourt,rearRow} from './market-north.mjs';
import {aBlock,southernShop,marketEntrance} from './market-apartment.mjs';
import {westGable,steelStair} from './market-gable.mjs';
import {relief} from './market-letters.mjs';
import {lowerShop,drinks} from './market-close.mjs';
import {frontage,lowerJoint,sillJoint,tierDepth,sillDepth,openingFit,upperGrid,fasciaHeight} from './market-plan.js';
import {batches,PI,face,poly,texture,group,tone} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {fill,glyph,dash,disc,print,lines,title,bowls,setType,menu,counterList,orderScreen} from './market-print.mjs';
import {apron,cable,ac,easel,shutter,lampLine,steam,tray,bottles,parked,graphite,iron,tin,alloy,steel,foam,scarlet,teal,latte,amber} from './market-props.mjs';
const R=seeded(58356),white='#f5f0e4',dark='#24292e',brick='#843f32',red='#b6131e',cream='#fcf4dd',tea='#16624e';
const F8=frontage.a,L=frontage.w;
const sideKey='北街 · 细条红砖';
const pale='北街 · 浅色外墙';
// South elevation aligned with the canopy in the campus panorama and
// the three overlapping store views. East of Yang Guo Fu the March walk
// and upper pier lines constrain four groups with multiple entry doors.
export const eastRow=[
 ['古茗',2.881,'#aba298'],['刘八两牛肉板面',2.873,'#e9e3da'],['知音网咖',1.95,'#29272a'],
 ['兰州拉面',3.836,'#147963'],['自助小火锅',3.118,'#981725'],['正新鸡排',3.048,'#a32129'],
 ['啵啵鱼 石锅鸡',2.289,'#b51a23'],['杨国福',3.445,'#e67522'],['',5.697,eastColours[0]],
 ['',5.973,eastColours[1]],['',5.826,eastColours[2]],['',L-40.936,eastColours[3]]
];
export const westRow=[
 ['友客',6.36,'#eeede9'],['蜜雪冰城',5.26,'#c81226'],['',3.34,'#e9b238'],['',5.21,'#285329'],
 ['',4.38,'#803735'],['',4.72,'#814a32'],['',4.33,'#b5925a'],['',3.81,'#292727'],
 ['阿水大杯茶',5.12,'#22644a'],['品奈眼镜',5.71,'#9dc1ae'],['7-ELEVEN',5.76,'#eee9dc']
];
function facadeMaps(){
 texture(sideKey,512,512,(g,w,h)=>{
   fill(g,'#ba8576',0,0,w,h);
   for(let y=0;y<32;y++)for(let j=-1;j<9;j++){
      const x=j*64+(y%2)*32;
      fill(g,['#924c3a','#984e42','#914739','#954835','#8c4736'][Math.floor(R()*5)],x,y*16,62.6,14.8);
      fill(g,'#50171861',x+1,y*16+14,61,.9)
   }
 });
 texture(pale,512,512,(g,w,h)=>{
    fill(g,'#f1e9de',0,0,w,h);
    for(let i=0;i<22000;i++)fill(g,i%4?'#6a5c530c':'#ffffff25',R()*w,R()*h,R()*3,R()*2);
    for(let i=0;i<4;i++){fill(g,'#877e7753',0,i*128,w,1.3);fill(g,'#8e807138',i*128,0,1.41,h)}
 })
}
function glazing(F,x,y,w,h,n,z=.028,trim=alloy,tall=false){
 // Curtain wall with separate mullions, sills and operable top hung vents.
 const W=w/n;
 F.b(x,y,z,w+.064,h+.076,.137,trim);
 for(let i=0;i<n;i++){
   const u=x+(i+.5)*W-w/2;
   const col=tall?['#637b7c','#69858a','#809293','#54686b']:['#354957','#43515d','#4a5966','#374656'];
   F.g(u,y,z+.076,W-.044,h-.07,.029,col[Math.floor(R()*4)]);
   if(R()<.166){
     F.b(u,y-.112*h,z+.096,W-.075,h*.651,.011,'#acaa9c');
     for(let j=-2;j<=2;j++)F.b(u+W*j*.141,y-.11*h,z+.107,.035,h*.642,.019,'#999686')
   }
   if(R()<.17){
     F.b(u,y+.309*h,z+.095,W-.062,h*.31,.019,'#1f2528');
     const X=F.sub(u,z+.127),r=.467*W,k=h*.456,b=h*.166;
     face([X.p(-r,y+b,.198),X.p(r,y+b,.198),X.p(r,y+k,0),X.p(-r,y+k,0)],'#53646b');
     for(let s of [-1,1])X.link([s*r,y+b,.198],[s*r,y+k,0],.016,alloy,4);
     X.b(0,y+b,.198,W*.965,.034,.035,tin)
   }
 }
 F.b(x,y+.14*h,z+.111,w,.048,.042,trim);
 F.b(x,y-.51*h,z+.104,w+.1,.077,.131,trim)
}
function panelText(F,name,y,w,h,bg,art,res=187,v=.29){
 F.b(0,y,v*.5,w,h,v,bg);
 print(F,name,0,y,v+.007,w-.032,h-.04,bg,art,res);
 F.b(0,y+h/2,v*.521,w+.009,.041,v+.048,tone(bg,.93));
 F.b(0,y-h/2,v*.52,w,.027,v+.016,tone(bg,.581))
}
function blank(F,w,h,y,c,offset=.284){
 F.b(0,y,.5*offset,w,h,offset,c);
 for(let a of [-1,1])F.b(0,y+a*(h*.5-.029),offset,w,.048,.048,tone(c,.54));
 F.b(0,y-.24*h,offset+.008,w*.87,.033,.021,tone(c,1.15))
}
export function zheng(F,w,part){
 kitchen(F,w,part);
 if(part)part('门头与出餐柜');
 // The upper fascia is unlettered aluminium, in five panels, with a curved
 // return over the lower red band. Split each strip to catch raking light.
 F.b(0,5.133,.067,w-.018,1.453,.231,'#bcb9b1');
 for(let i=-2;i<=2;i++){
    const x=i*w/5,q=w/10-.008;
    F.b(x,5.057,.188,q*2,1.129,.039,tone('#ddddd9',1-.035*Math.abs(i)));
    for(let u of [-q+.055,q-.045])for(let h of [4.691,5.193,5.585])F.b(x+u,h,.213,.013,.013,.009,'#7a746b');
    for(let j=0;j<12;j++){
      const p=k=>[4.315+.193*Math.cos(k*Math.PI/12),.17+.152*Math.sin(k*Math.PI/12)];
      const [a,b]=p(j),[c,d]=p(j+1);
      face([F.p(x-q,c,d),F.p(x+q,c,d),F.p(x+q,a,b),F.p(x-q,a,b)],tone('#b1b4b4',.85+.27*Math.cos(j*.242)))
    }
 }
 F.b(0,4.493,.178,w,.032,.113,'#504f4c');
 F.b(0,4.096,.113,w,.069,.183,graphite);
 panelText(F,'鸡排灯箱',3.595,w,.838,'#ae3033',(g,W)=>{
    for(let s of [.061,.928])fill(g,'#3d3235',s*W,0,6,200);
 },231,.307);
 relief(F,'正新鸡排',-.011*w,3.586,.314,(w-.032)*.743,.445,.031);
 for(let a of [-1,1]){
    F.b(0,3.595+a*.437,.317,w,.056,.048,'#44454a');
    F.b(a*(w*.5-.061),1.886,.142,.091,2.545,.336,'#383b42')
 }
 // Security camera, corner conduit, blue plates, black service column.
 F.b(1.393,4.011,.411,.091,.12,.216,steel);
 F.link([1.393,4.046,.454],[1.342,3.945,.616],.056,foam,7);
 F.link([1.342,3.945,.616],[1.336,3.935,.631],.042,graphite,8);
 F.b(1.54,1.808,.018,.596,2.534,.249,'#292b2e');
 F.b(1.572,1.992,.186,.279,.188,.019,'#5f9bc1');
 F.b(1.629,1.754,.186,.113,.117,.024,'#c5ced5');
 for(let i=0;i<3;i++)F.b(1.542,2.016-.028*i,.201,.184,.009,.012,foam);
 cable(F,[1.286,3.081,.394],[1.432,4.01,.482],.26,.012,iron);
 cable(F,[1.441,4.033,.313],[1.458,6.149,.421],.61,.009,graphite);
 shutter(F,0,.024,3.085,w-.187,.139);
 F.b(-.031,3.021,.322,w-.287,.066,.552,tin);
 for(let i=0;i<8;i++)F.b(-.03,3.038,.146+i*.062,w-.302,.032,.029,alloy);
 const a=-.368;
 F.b(a,.991,-.195,2.064,.993,.645,'#5d4b3b');
 print(F,'正新炸串台',a,1.004,.135,2.042,.776,cream,counterList,336);
 F.b(a,1.401,-.174,2.132,.071,.673,steel);
 F.b(a,1.535,.121,2.08,.221,.093,'#73533a');
 print(F,'柜台横牌',a,1.534,.172,2.029,.194,cream,bowls(4),119);
 for(let j=-1;j<=1;j++)tray(F,a+j*.629,1.548,-.197,.587,.416,j+1);
 lampLine(F,a,1.856,.053,2.064,.135);
 for(let s of [-1,1])F.b(a+s*1.008,1.703,.103,.028,.367,.024,tin);
 F.b(-.58,1.76,-.694,1.514,.363,.049,iron);
 bottles(F,.39,1.643,.042,3,.672);
 F.b(-.778,2.66,-.204,1.297,.489,.226,graphite);
 print(F,'点单灯箱',-.777,2.665,-.085,1.245,.417,'#e3e6ec',orderScreen,170);
 F.b(1.05,2.223,.154,.157,1.473,.162,foam);
 const side=F.sub(.962,.142,-PI/2+.287);
 print(side,'竖菜单',0,2.209,.031,.575,1.411,cream,menu,242);

 ac(F,1.249,.96,.405,1.025,false);F.block(1.249,.594,.924,.47);
 cable(F,[1.759,.772,.454],[1.39,1.851,.193],.249,.015,foam);
 F.paving(-.294,.426,.638,.139,.555,'#d9b229');F.b(-.294,.559,.419,.375,.008,.022,'#655433');
 easel(F,-1.854,2.326,1.168,2,.144,-.35)
}
function pot(g,w,h){
 for(let x=1;x<w;x+=5){fill(g,'#59081288',x,0,1.7,h);fill(g,'#f1866e4d',x+2,0,1.3,h)}
 disc(g,'#711222',w*.195,98,67);disc(g,'#cf3e36',w*.193,94,58);
 disc(g,'#fbe5c6',w*.193,94,51);disc(g,'#ad2728',w*.193,94,43);
 glyph(g,'HOT POT',w*.193,59,w*.231,11);glyph(g,'SHOW',w*.193,128,w*.207,14);
 glyph(g,'B',w*.089,91,w*.126,28);glyph(g,'G',w*.301,91,w*.129,28);
 disc(g,'#fbe1c8',w*.193,90,26);disc(g,'#ce362c',w*.193,91,19);
 g.beginPath();g.arc(w*.193,84,14,0,PI);g.fillStyle='#f5dfa6';g.fill();
 fill(g,'#f4e3c3',w*.193-23,166,46,6);
 glyph(g,'涮涮演绎',w*.672,39,w*.545,45,cream,'SimHei','bold',6);
 glyph(g,'自助小火锅',w*.675,96,w*.571,41,cream,'SimHei','bold',6);
 glyph(g,'20.9',w*.625,151,w*.434,45,cream,'Arial','bold',7);glyph(g,'每位',w*.909,154,w*.107,20,cream)
}
function door(F,u,w,y,c=alloy,a=0,handle=1,H=2.497,v=.049){
 const A=F.sub(u,v,a);
 for(let s of [-1,1]){
    A.b(s*w*.5,y+H/2,0,.05,H,.068,c);
    A.b(0,y+(s<0?.063:H-.062),0,w,.115,.076,c)
 }
 if(!a)A.g(0,y+H*.507,-.041,w-.069,H-.146,.018,'#414d4f');
 A.b(handle*w*.348,y+1.081,.08,.027,.673,.034,steel);
 for(let j of [-1,1])A.b(handle*w*.348,y+1.082+j*.293,.042,.031,.034,.092,c);
 A.b(0,y+.866,.028,w-.059,.057,.014,c)
}
function room(F,w,y,c,i,d=2.421){
 F.b(0,y+1.464,-d,w,2.974,.054,tone(c,.42));
 F.b(0,y+.008,-d/2,w,.016,d,'#b7a894');
 F.b(0,y+2.588,-d/2,w,.143,d,'#61534a');
 for(let a of [-1,1]){
   F.b(a*(w*.5-.03),y+1.36,-d*.5,.06,2.72,d,tone(c,.765));
   F.b(a*(w*.5-.046),y+1.392,.093,.107,2.644,.194,i%2?'#93877c':graphite)
 }
 lampLine(F,0,y+2.504,-.513,w*.74);
 if(i!==6&&i!==5){
   F.b(0,y+.469,-d+.53,w-.14,.913,.584,'#8c704e');
   F.b(0,y+.934,-d+.53,w-.122,.061,.604,steel);
   F.b(-.06,y+1.901,-d+.069,w*.862,.491,.045,'#372b29');
   print(F,'内餐牌'+i%2,-.06,y+1.9,-d+.098,w*.831,.432,cream,bowls(4),115);
   bottles(F,-w*.22,y+.968,-d+.657,4,.88)
 }
}
function fish(F,w){
 panelText(F,'红底石锅鸡',5.03,w,1.811,red,lines(['爱辣',.112,.07,.151,.075],['全国连锁',.333,.126,.262,.047],['啵啵鱼',.5,.339,.867,.249,cream,'STXingkai'],['石锅鸡',.5,.668,.861,.26,cream,'STXingkai'],['十年老店',.722,.902,.337,.057]),235,.375);
 panelText(F,'石锅三碗',3.582,w,.994,'#f5e5cd',bowls(3,['啵啵鱼','石锅鸡','石锅拌饭']),136,.29);
 for(let a of [-1,1]){
    F.b(a*(w/2-.123),1.808,.121,.125,2.525,.254,red);
    door(F,a*(w*.5-.264),.702,.54,red,a*1.184,-a,2.44,.406);
    // Folded door return, clear of the down-facing menu.
    F.b(a*(w*.5-.304),.881,.476,.074,.686,.775,red,-a*.18);
 }
 for(let i=0;i<9;i++)F.b(.223,.54+.148*i,-.294-i*.246,1.112,.263,.249,'#a79b91');
 F.b(-.676,.986,-1.566,.342,.871,1.123,'#afa899');
 const M=F.sub(-w/2+.079,-.728,PI/2);
 print(M,'石锅门内牌',0,1.939,0,.943,1.215,foam,menu,194)
}
function ygf(g,w){
 disc(g,'#c34b18',w*.193,94,54);glyph(g,'杨',w*.193,92,91,84,cream,'STXingkai');
 glyph(g,'YANGGUOFU',w*.649,63,w*.559,26,cream,'Arial','bold',4);
 glyph(g,'杨国福',w*.662,125,w*.561,49,cream,'STKaiti','bold',6)
}
function foodRow(F,i,name,w,c){
 if(i===5){zheng(F,w);return}
 room(F,w,.54,i===6?'#5e5855':i===7?'#c59e6c':'#96724b',i);
 if(i===6){fish(F,w);return}
 const Y=5.014,tier=openingFit(w,i,lowerJoint),TF=F.sub(tier.shift,0);
 if(i===0){
   panelText(F,name,Y,w,1.656,c,(g,w)=>{
     disc(g,'#383431',w*.209,104,55,54);disc(g,'#d4c9b6',w*.209,101,49,48);
     glyph(g,'茗',w*.209,100,69,71,'#3a3531','STXingkai');
     glyph(g,'古茗',w*.637,100,w*.465,74,white,'SimHei','bold',6)
   });
   panelText(F,'goodme',3.58,w,.839,'#373537',title('Good me  古茗',white,'Arial',.319));
   shutter(F,0,.078,2.959,w-.186,.399)
 }else if(i===1){
   panelText(F,name,Y,w,1.656,c,lines(['刘八两',.491,.294,.851,.342,'#be3126','SimHei'],['牛肉板面',.5,.661,.877,.213,'#c83b2d','SimHei'],['科技大学店',.758,.891,.39,.085,'#b22b1d']));
   panelText(TF,'面碗',3.604,tier.width,.928,'#b68358',bowls(2),149,tierDepth);
   easel(F,.698,2.481,1.29,0,.143,.34);
   for(let j=0;j<2;j++){
      F.b(-.758,.999,-.964-j*.556,.332,.095,.314,'#be9258');
      for(let a of [-1,1])F.b(-.758+a*.122,.771,-.964-j*.556,.051,.509,.26,'#926e45')
   }
 }else if(i===2){
   panelText(F,name,Y,w,1.682,c,(g,w)=>{
     for(let j=0;j<w;j+=4)fill(g,'#626063',j,0,.73,200);
     dash(g,cream,6,[w*.269,31],[w*.5,89],[w*.732,31],[w*.269,31],[w*.481,66],[w*.621,42]);
     glyph(g,'知音网咖',w*.5,125,w*.919,37);
     glyph(g,'Zhiyin Internet Café',w*.5,166,w*.894,13,cream,'Arial')
   });
   panelText(TF,'网咖小字',3.57,tier.width,1.047,'#171821',(g,w)=>{
     for(let i=0;i<w;i+=5.6)fill(g,'#99999936',i,0,.94,200);
      g.beginPath();g.arc(w*.15,89,27,1.44,4.99);g.lineWidth=12;g.strokeStyle='#c92321';g.stroke();
      dash(g,'#c92321',11,[w*.164,61],[w*.232,74],[w*.124,107],[w*.219,127]);
      ['卓威包间','磁轴键盘','罗技鼠标','全场摇臂'].forEach((s,j)=>{
       const x=w*(j%2===0?.472:.815),y=54+Math.floor(j/2)*91;
       fill(g,'#354c82',x-.16*w,y-34,w*.32,68);
       glyph(g,s,x,y-6,w*.273,23);
       for(let n=0;n<12;n++)fill(g,'#a5b9d6',x-.121*w+n*.021*w,y+16,w*.012,2)
     })
   },185,tierDepth);
   F.b(-w/2-.164,1.773,.124,.456,2.54,.169,'#1d1c20');
   F.b(-w/2-.326,2.777,.213,.103,.106,.071,'#747472');
   F.b(-w/2+.092,4.036,.293,.152,.087,.186,foam,-.126);
   F.link([-w/2+.108,4.036,.362],[-w/2+.108,4.036,.389],.038,graphite,7)
 }else if(i===3){
   panelText(F,name,Y,w,1.678,c,(g,w,h)=>{
    for(let k of [3,h-7])fill(g,'#e2bf72',0,k,w,4);
    glyph(g,'清   ◎   真',w/2,39,w*.406,29,cream);
    glyph(g,'兰州拉面',w/2,122,w*.916,77,cream,'SimHei','bold',6)
   });
   panelText(TF,'拉面碗',3.585,tier.width,1.026,'#182435',bowls(6,[],true),196,tierDepth);
   F.b(-.298,1.469,.228,w*.713,.114,.012,teal);
   print(F,'拉面横带',-.298,1.469,.237,w*.68,.099,teal,title('兰 州 拉 面',foam,'SimHei',.66),57,false);
   for(let j=0;j<2;j++)ac(F,w*.5-.364,.934+j*.741,.345,.967,j===1);
   F.block(w*.5-.358,.553,.914,.394);easel(F,-.69,2.368,1.382,0,.142,.48);
   F.b(w*.485,1.371,.642,.22,1.637,.329,'#d79e21');
   F.b(w*.485,2.177,.666,.282,.451,.344,'#deb12b');
   print(F,'黄盒面板',w*.485,1.921,.846,.217,.869,'#dfac2a',(g,W)=>{
     for(let t=0;t<4;t++)fill(g,graphite,.182*W,13+t*19,.622*W,8);
     fill(g,'#ad4023',W*.14,123,W*.77,31)
   },164,false)
 }else if(i===4){
   panelText(F,name,Y,w,1.69,c,pot,227,.405);
   panelText(TF,'火锅横条',3.585,tier.width,.977,'#bd2530',(g,W)=>{
       fill(g,'#fff9ef',0,0,.257*W,200);
       glyph(g,'400',.129*W,81,W*.169,58,red,'Arial');
       glyph(g,'火锅',.118*W,142,W*.158,28,'#623b29');
       glyph(g,'涮涮演绎',.402*W,74,W*.251,41,cream,'SimHei','bold',4);
       glyph(g,'HOT POT SHOW',.402*W,118,W*.23,16,cream,'Arial');
       glyph(g,'火锅自由',.792*W,114,W*.368,55,cream,'SimHei','bold',4)
   },163,tierDepth);
   F.b(-w*.5+.184,1.794,.106,.632,2.502,.182,'#a5222b');
   print(F,'火锅价目板',-w*.5+.194,2.481,.211,.397,.474,cream,menu,140,false);
   F.b(-w*.5+.194,2.745,.212,.408,.077,.016,red)
 }else if(i===7){
   panelText(F,name,5.016,w,1.719,c,ygf,222,.398);
   panelText(F,'麻辣烫',3.575,w,1.024,'#cf4921',lines(['YANGGUOFU',.586,.18,.562,.112],['杨国福',.51,.496,.635,.37,'#fff1dd','STKaiti'],['麻辣烫 MALATANG',.623,.851,.542,.104]));
   F.b(0,.551,.381,w*.73,.014,.728,'#9b4738')
 }else{
    blank(F,w,1.688,5.02,c);blank(F,w,.929,3.564,i===8?'#24724b':'#6e2929')
 }
 const doorline=openingFit(w,i,sillJoint),n=i===7?4:i===8?6:w>=2.36?3:2;
 const l=doorline.width-.157-(i===2?.365:i===3?.629:0),A=F.sub(doorline.shift+(i===2?.186:i===3?-.309:0),0);
 for(let j=0;j<n;j++){
    let tilt=j===n-1&&[1,3,4,7].includes(i)?.997:i===7&&j===0?-.973:0;
    door(A,-l/2+l*(j+.5)/n,l/n,.54,i===3?'#a97137':i===2?'#2b2a29':i===7?'#ba985e':steel,tilt,j===0?1:-1,2.495,tilt?.427:sillDepth)
 }
 if(i===7)F.b(w/2-.109,1.797,.083,.239,2.478,.127,'#57301b')
}

// Eight structural bays, with a three-part centre sash, spandrel glass
// and pairs of ladder rails on each bright pier. The original factory's
// horizontal grid remains visible above the much narrower ground floor.
function eightWindow(F){
 const glass=['#535e67','#3e4e5e','#424950','#394254','#434e5d','#64696e','#475059','#455461'];
 const casing=['#1f242e','#a9a29a','#889096','#cbc6bc','#828786','#5c5e61','#85837b','#5d5e63'];
 const sill=5.865,mid=7.545,edge=9.182;
 F.plane(L*.5,7.493,.038,L,3.278,pale,'#ddd9d5',L/4,.816);
 for(let i=0;i<upperGrid.length-1;i++){
   const a=upperGrid[i]+(i===0?.896:1.087);
   const b=upperGrid[i+1]-(i===7?1.063:1.087);
   const x=(a+b)/2,W=b-a,V=W/3;
   F.b(x,(edge+sill)*.5,.066,W+.084,edge-sill,.11,'#22272e');
   for(let j=0;j<3;j++){
     const u=x+(j-1)*V;
     const under=i===2&&j===2?'#b4afab':i===2?'#76726d':glass[i];
     F.b(u,6.433,.134,V-.029,1.076,.064,under);
     F.b(u,8.575,.144,V-.024,1.149,.086,tone(glass[i],(i+j)%3===0?.92:1.117));
     F.b(u-V*.5,7.534,.174,.028,3.19,.061,graphite);
     F.b(u,7.485,.163,V-.027,1.067,.072,'#363a43');
     const sliding=i===2?j!==1:i===3?j===1:(i+j)%3===0;
     const color=sliding?'#e1dfd7':casing[i];
     if(sliding){
       F.g(u-.245*V,7.486,.2,V*.476,1.001,.026,'#677278');
       F.g(u+.245*V,7.486,.212,V*.461,1.001,.028,i===2?'#817765':'#46576a');
       F.b(u,7.487,.244,.042,1.002,.036,color);
       F.b(u+.031,7.487,.24,.017,1.011,.024,'#72787c');
       F.b(u+.09,7.446,.257,.032,.121,.034,iron)
     }else{
       F.g(u,7.483,.198,V-.075,1.004,.03,i===3?'#394558':i===1?'#3e636c':'#746f62');
       if((i+j)%3===1){
         F.b(u,7.884,.22,V-.081,.179,.013,'#9d927e');
         for(let k=0;k<4;k++)F.b(u,7.823+k*.046,.231,V-.081,.009,.016,'#c6bcaa')
       }
     }
     for(let k of [-1,1]){
       F.b(u+k*(V*.5-.032),7.49,.231,.036,1.063,.046,color);
       F.b(u,7.487+k*.517,.234,V-.041,.042,.057,color)
     }
     if(i===2&&j===2)for(let k=0;k<4;k++)F.b(u,6.013+k*.252,.187,V-.043,.016,.028,tin)
   }
   for(let h of [6.957,8.038,9.128])F.b(x,h,.22,W+.045,.042,.058,graphite);
   F.b(x,5.94,.198,W+.02,.038,.124,iron);
   if(i===0){
     F.b(x,7.462,.267,W-.127,2.682,.156,'#c3c1be');
     for(let k of [-1,0,1])F.b(x+k*W*.25,7.484,.358,.046,2.682,.034,'#777a7b');
     for(let s of [-1,1])F.b(x,7.458+s*1.337,.351,W-.091,.057,.103,'#45464a')
   }
 }
 for(let [i,x] of upperGrid.slice(1,-1).entries()){
   const skin=i===1?'#d7d9d9':i===3?'#969da1':'#bfc0ba';
   F.b(x,7.522,.098,2.143,3.278,.087,skin);
   for(let h of [6.267,7.286,8.316])F.b(x,h,.15,2.086,.018,.014,'#807f7f');
   for(let s of [-1,1]){
     const u=x+s*.719;
     for(let k of [-1,1])F.b(u+.348*k,7.481,.167,.056,3.211,.081,'#535a5d');
     for(let j=0;j<8;j++)F.b(u,6.024+j*.427,.163,.716,.038,.059,'#626769');
     F.b(u,8.968,.188,.74,.104,.115,iron)
   }
   if(i===0||i>=4){
     ac(F,x-.552,6.468,.205,1.052,true);
     cable(F,[x-.768,6.49,.328],[x-.913,8.996,.233],.147,.015,iron)
   }
 }
 // Brick reveal at both ends, open rafters and drip edge. The panorama
 // shows sky between the rafter tips. Keep the spaces physically open.
 for(let u of [.431,L-.502])F.plane(u,7.587,.183,u<1?.877:1.04,3.39,sideKey,'#efdbcd',.424,1.487);
 F.plane(L/2,9.267,.057,L,.53,sideKey,'#eed6be',L/2.4,.229);
 F.b(L/2,9.154,1.296,L-.43,.126,.117,white);
 F.b(L/2,9.143,.149,L-.494,.088,.183,iron);
 for(let k=0;k<=30;k++)F.b(.314+k*(L-.628)/30,9.128,.688,.093,.118,1.355,foam);
 for(let k of [2,6,11,16,22,26]){
   const u=.314+k*(L-.628)/30;
   F.b(u,9.022,.862,.183,.055,.166,'#d9d4c5');
   F.link([u,9.031,.848],[u-.041,8.883,.917],.044,iron,6);
   F.link([u-.041,8.891,.917],[u-.073,8.821,1.007],.085,'#363639',8)
 }
}
function outerBay(F,w,c,tag,index,floor=.231,foodPoster=index%3===1){
 const n=Math.max(2,Math.round(w/1.136)),H=2.833;
 F.b(0,1.832,-.078,w,3.226,.146,c);
 for(let j=0;j<n;j++){
   const W=(w-.19)/n,x=(j+.5)*W-(w-.19)*.5;
   if(j===1||j===2&&n>4){door(F,x,W,floor,tin,0,j===1?1:-1,H,.072);continue}
   F.g(x,floor+H*.5,.066,W-.054,H,.035,index%2?'#36494e':'#34424a');
   F.b(x-W/2,floor+H*.5,.132,.045,H,.067,alloy);F.b(x,2.511,.116,W,.056,.06,steel);
   if(foodPoster&&j===0)print(F,'广场菜单',x,floor+1.43,.146,W*.51,.796,scarlet,menu,162,false)
 }
 F.b(0,2.997,.231,w,.113,.51,iron);
 if(tag)panelText(F,tag,3.648,w,1.218,c,title(tag,white,'Microsoft YaHei',.548),156,.42);
 else blank(F,w,1.219,3.653,c,.414);
 F.b(w*.5-.049,1.747,.082,.099,3.364,.178,iron);
 if(floor<.51)F.b(0,floor/2,.547,w,floor,1.15,'#b4a897')
}
function store8(data,block){
 const front='北门小吃街／八号楼沿街立面';
 group(front);
 const F=frame(frontage.x,frontage.z,F8,block),depth=frontage.d;
 F.block(L/2,-depth/2,L,depth);
 // Leave an actual recess behind the photographed S006 counter. It remains
 // behind the public pedestrian boundary and can be inspected in the inset.
 const u0=eastRow.slice(0,5).reduce((v,b)=>v+b[1],0),u1=u0+eastRow[5][1],inside=kitchenDepth+.06;
 for(const [x1,x2,b] of [[0,u0,2.492],[u0,u1,inside],[u1,L,2.492]]){
    F.b((x1+x2)/2,4.692,-(depth+b)/2,x2-x1,9.21,depth-b,'#c4bbae')
 }
 F.b((u0+u1)/2,6.215,-(inside+2.492)/2,u1-u0,6.077,inside-2.492,'#cbcac3');
 F.b(L/2,6.215,-1.253,L,6.077,2.501,'#cbcac3');
 for(let s of [0,L])F.b(s,1.75,-1.272,.23,3.243,2.615,'#b5aba0');
 F.b(L/2,.164,-1.229,L,.676,2.538,'#aba399');
 // Three low granite steps and a continuous stone threshold.
 for(let j=0;j<3;j++){
   const v=1.681-.293*j,h=.15+(j+1)*.39/3;
   F.b(L/2,(h+.084)/2,v,L+.01,h-.084,.299,'#aba398');
   F.b(L/2,h-.015,v+.006,L+.037,.034,.311,'#d1c6b0');
   for(let i=.469*(j%2);i<L;i+=1.397)F.b(i,h-.055,v+.162,.012,.117,.008,'#74685d')
 }
 F.b(L/2,.311,.477,L,.456,.97,'#bab1a0');
 F.paving(L/2,.472,L,.957,.541,'#ebe3d6','北街 · 灰麻踏面',2.39);
 eightWindow(F);
  data.street.windowPiers=[...upperGrid];
 // Two neighbouring compressors sit above the pickup counter, and a pair
 // on the right hand jamb at the soup shop. Dangling return pipes stay
 // clear of the lettering at the head of the fish stair.
 for(let [k,[u,h]] of [[16.981,6.428],[18.231,6.52],[22.594,6.353],[22.572,7.198]].entries()){
    ac(F,u,h,.267,.976,false);
    cable(F,[u-.325,h-.141,.476],[u-.439,7.478,.292],k%2?.76:.53,.017,'#3b3f40',10)
 }
 let x=0;
 for(let [i,[name,w,c]] of eastRow.entries()){
    if(data.editable)group(front+'／'+String(i+1).padStart(2,'0')+' '+(name||field[fieldKey('K',i-3)].name));
    const B=F.sub(x+w/2,0);
    data.street.bays.push({row:'八号楼南面',name,xz:B.xz(0,0),width:w,a:F8,color:c});
    if(i<8)foodRow(B,i,name,w,c);
    else eastEnd(B,w,i-8);
    x+=w
 }
 group(front);
 for(let i of [5.876,11.469,12.12,16.849,18.538,22.216,28.973,34.86])cable(F,[i,8.987,.436],[i+.531,5.861,.232],.399,.011,iron);
 const M=F.sub(8.761,1.80);
 // Vertical menu placard, red foot mats, hinged lights, irregular grille.
 M.b(0,.749,.431,.385,1.042,.052,'#352424');
 print(M,'拉面立牌',0,.782,.466,.352,.973,'#3b2622',lines(['兰',.5,.162,.621,.181],['州',.5,.386,.621,.181],['拉',.5,.604,.621,.181],['面',.5,.827,.621,.182]),193);
 M.block(0,.433,.398,.108);
 M.b(0,.218,.429,.473,.103,.364,iron);
 for(let i of [4.126,9.133,13.169,21.828]){
    F.paving(i,.412,1.344,.765,.554,'#9a2c28');F.b(i,3.142,.466,1.886,.031,.347,tin);
 }
 F.paving(10.142,2.404,1.56,.962,.157,'#9f4936');
 for(let [u,v] of [[5.561,3.489],[13.98,2.966],[24.27,2.062],[39.584,2.891]]){
   F.paving(u,v,.872,.476,.157,'#53524c');
   for(let k=-5;k<=5;k++)F.paving(u+k*.071,v,.039,.418,.16,'#282626')
 }
 let joint=0;
 for(let [,w] of eastRow.slice(0,11)){
     joint+=w;
     F.b(joint,4.482,.351,.031,2.477,.074,tin)
 }
 // Refine the door head, canopy and parapet against three perspective
 // fits together. Change the vertical elevation only in this street batch.
 for(let b of batches.values())if(b.name===front||b.name.startsWith(front+'／')){
    for(let k=1;k<b.p.length;k+=3)b.p[k]=fasciaHeight(b.p[k])
 }
 group('北门小吃街／八号楼侧面与屋面');
 F.b(L/2,9.042,-depth/2,L-.098,.361,depth-.174,'#837d77');
 F.b(L/2,9.202,-depth/2,L-.411,.126,depth-.48,'#575657');
 F.b(L/2,9.553,-.148,L,.964,.21,brick);
 F.plane(L/2,9.541,-.024,L,.926,sideKey,'#e9e1da',L/2.2,.382);
 F.b(L/2,10.064,-.119,L+.12,.151,.359,steel);
 F.b(L/2,9.427,-depth,L,.599,.128,white);
 for(let a of [0,L])F.b(a,9.483,-depth/2,.169,.944,depth+.191,foam);
 for(let i=0;i<2;i++){
   const H=F.sub(i?L:0,i?0:-depth,i?PI/2:-PI/2);
   if(!i){westGable(H,depth);group('北门小吃街／八号楼侧面与屋面');continue}
   H.plane(depth/2,4.978,.156,depth,9.918,pale,'#f0eade',depth/5.12,2.16);
   for(let j=0;j<6;j++){
      const x=[2.061,6.123,8.881,12.619,16.522,20.368][j];
      for(let y of [4.796,7.35])glazing(H,x,y,j<2?1.406:2.09,1.829,2,.243,'#bebcb4');
      if(j===0||j===3)ac(H,x+.38,6.193,.373,.789,false);
      H.b(x,8.347,.307,2.28,.096,.308,'#b6816d')
   }
   for(let u of [4.12,14.823])H.b(u,5.16,.339,.081,9.417,.092,alloy);
   H.b(depth/2,1.265,.227,depth,2.492,.133,'#b3afa5');
 }
 const D=F.sub(L,-depth,PI);
 D.plane(L/2,4.571,.029,L,9.086,pale,white,8.73,1.968);
 for(let k=0;k<10;k++){
   glazing(D,k*3.946+2.091,6.785,2.712,2.17,3,.094,tin);
   if(k%3===1)D.b(k*3.946+1.985,1.722,.102,3.251,3.112,.114,'#617476')
 }
 steelStair(D,L);
 group('北门小吃街／八号楼侧面与屋面');
 // Raised utility room, parapet pipe runs, and rooftop cooling units.
 F.b(37.6,10.692,-18.618,7.391,2.948,5.312,'#d7d4ca');
 F.b(37.6,12.214,-18.618,7.697,.124,5.57,foam);
 F.g(36.237,10.86,-15.948,1.276,1.231,.059,'#313b41');
 for(let j=0;j<3;j++)F.b(22.336+j*.342,9.341,-11.711,.086,.117,22.008,alloy);
 for(let j=0;j<29;j++){
   const u=j<10?3.212+j*3.461:5.137+(j%10)*3.886+(R()-.5)*1.26;
   const v=j<10?-1.67:j<20?-9.546-R()*2.614:-19.765;
   ac(F,u,9.68,v,.996,false)
 }
 for(let [j,x] of [1.242,18.701,22.416,28.023,33.412,39.371,42.751].entries())parked(F,x,3.081,-.297+j*.092,[1,1,3,2,0,0,1][j],.151,.922);
 F.b(21.085,1.496,.422,.349,1.907,.338,'#e6ac26');F.block(21.085,.428,.366,.341);
 for(let k=0;k<7;k++)F.b(21.085,2.201-k*.129,.601,.24,.057,.019,'#593521');
 easel(F,20.605,1.889,1.16,0,.212,-.135);

}

// The two public faces either side of the supermarket differ from the
// dormitory returns. The west wing has repeated balconies. The south
// wing has glazed projections broken by strongly recessed window stacks.
function cornerWings(F,w,west){
 const count=west?10:9,jump=w/count;
 F.plane(w/2,12.71,.027,w,17.474,sideKey,'#fcf3ec',w/2.384,7.712);
 const masonry='#e9e3d8';
 for(let i=0;i<count;i++){
   const x=jump*(i+.5),open=west?i===count-1||i===0:i===2||i===6;
   const white=west||!open;
   const B=F.sub(x,0);
   // Upper storey tucked under the red roof beam.
   glazing(B,0,19.956,jump*.561,1.741,2,.092,'#433f3e');
   B.b(0,20.943,.192,jump*.589,.112,.455,masonry);
   if(i%2===1)ac(B,jump*.387,19.492,.187,.74,false);
   if(white)for(let a of [-1,1])B.b(a*(jump*.5-.091),11.496,.441,.176,14.912,.843,masonry);
   for(let j=0;j<4;j++){
      const y=6.556+j*3.477;
      if(open){
         glazing(B,0,y+.163,jump*.666,2.293,3,.14,'#4e4441');
         B.b(0,y+1.391,.179,jump*.717,.108,.487,masonry);
         B.b(0,y-1.349,.496,jump-.195,.181,1.065,masonry);
         for(let k=0;k<9;k++)B.b((k-4)*.347,y-.848,.972,.031,.883,.034,iron);
         for(let h of [-.422,-.71])B.b(0,y+h,.966,jump-.19,.044,.055,steel);
         ac(B,(j%2?1:-1)*1.042,y-.921,.573,.766,false)
      }else if(west){
         B.b(0,y,.076,jump-.142,3.151,.138,'#a19b90');
         glazing(B,0,y+.014,jump-.509,2.817,4,.259,'#3b4141',true);
         for(let a of [-1,1])B.b(a*(jump*.5-.132),y,.811,.184,3.334,.418,'#dbd9d2');
         B.b(0,y-1.478,.426,jump,.405,1.201,masonry);
         B.b(0,y-.084,1.016,jump,.051,.046,tin);
         for(let k=0;k<13;k++)B.b((k-6)*jump/14,y-.724,1.013,.022,1.229,.019,alloy);
         B.g(0,y-.739,.987,jump-.299,1.142,.032,'#77898c');
         if((j+i)%3)ac(B,.989,y-.928,.549,.719,false)
      }else{
         B.b(0,y,.379,jump-.07,3.416,.75,'#97a5a0');
         glazing(B,0,y,jump-.14,3.003,4,.764,'#d0d5ce',true);
         B.b(0,y-1.649,.449,jump,.302,1.123,masonry);
         B.b(0,y+1.611,.513,jump,.206,1.054,'#e6e4d9');
         for(let t of [-1,1])B.b(t*(jump*.5-.11),y,.923,.192,3.312,.143,'#e7dfd8')
      }
   }
   // Ground level is joined across the structural grid in market-yuanbao.mjs.
 }
 F.b(w/2,18.805,.367,w,.31,.984,'#ebe7dc');
 F.b(w/2,21.49,.129,w+.019,.167,.384,'#d7d6cd')
}
function dorm(F,w,count,south=false,near=false){
 const jump=w/count;
 F.plane(w/2,12.762,.022,w,17.428,sideKey,'#f6ece4',w/2.32,7.627);
 for(let i=0;i<count;i++){
   const x=jump*(i+.5),wide=south&&(i>0&&i<4||i>=count-4&&i<count-1);
   for(let j=0;j<6;j++){
      const y=5.787+j*2.814,bay=wide&&j<5;
      if(bay){
        F.b(x,y,.287,jump,2.811,.571,'#96a8a7');
        glazing(F,x,y,jump-.096,2.416,4,.58,'#ced2cd',true);
        F.b(x,y-1.324,.573,jump,.239,.416,white)
      }else{
        const W=Math.min(jump*.611,2.197);
        glazing(F,x,y,W,1.968,2,.109,'#272f34',true);
        F.b(x,y+1.067,.171,W+.19,.108,.503,'#e4e2d6');
        F.b(x,y-1.028,.239,W+.234,.159,.726,'#dad9d4');
        if((near||j===5&&R()>.32)&&R()>.272)ac(F,x-W*.5-.436,y-.675,.076,.801,false)
      }
   }
 }
 F.b(w/2,21.474,.047,w+.298,.168,.351,'#deded5');
 if(south){
    for(let i of [1,count-1])F.b(i*jump,12.559,.142,.236,17.632,.462,'#e4e1d3');
    F.b(w/2,18.529,.291,w,.192,.691,'#dbddd4')
 }
}
function flank(F,w){
 F.b(w/2,12.73,.072,w,17.269,.257,'#d1cfc2');
 F.plane(w/2,12.746,.208,w,17.322,pale,'#f1f0ea',w/4.77,3.74);
 for(let j=0;j<6;j++){
   let y=5.753+j*2.813;
   glazing(F,1.231,y,2.106,2.173,2,.213,'#313b3e',true);
   glazing(F,5.013,y,2.124,1.881,2,.266,'#293337',true);
   F.b(5.03,y-1.061,.372,2.429,.173,.692,white);
   for(let i=0;i<9;i++)F.b(.309+i*.217,y-.711,.361,.017,.691,.016,alloy);
   F.b(1.218,y-.38,.363,2.049,.026,.019,steel);
   if(j!==4)ac(F,3.516,y-.729,.301,.737,true)
 }
 F.b(w/2,21.503,.131,w+.077,.173,.488,foam);
 F.b(.036,12.735,.273,.142,17.652,.251,'#e8e7e3');
 for(let j=0;j<3;j++)cable(F,[2.723+j*.129,20.267-j*2.9,.399],[2.978+j*.091,4.479,.394],.937,.013,iron)
}
function apartmentBody(data,block){
 // Chamfered southwest corner and a recessed yard, following the eight
 // outer edges of the AB block instead of replacing it by one rectangle.
 group('北门小吃街／天和公寓屋面');
 const p=data.street.apartment;
 poly(p,21.355,'#b3b1a8');
 poly(p,.12,'#b8aa9a');
 // Narrow red pitched ridges below the high parapets seen in the university
 // overhead view. A separate bank of tilted collectors faces the court.
 for(let [x,z,w,d] of [[63.7,-976.41,34.743,11.242],[63.04,-1024.641,34.277,8.906]]){
   const roof=frame(x,z,0,block),l=w/2,h=d*.411;
   for(let s of [-1,1]){
     const base=(u,a)=>roof.p(u,21.623+a*1.048,s*h*(1-a));
     const strip=(u,a,r,b,col)=>face([base(u,a),base(r,a),base(r,b),base(u,b)],col,null,null,s<0,[.83,.84,1,1]);
     strip(-l,0,l,1,'#994239');
     for(let t=-l;t<l;t+=.193)roof.link([t,21.634,s*h],[t,22.691,0],.033,t%2<1?'#bf6954':'#b25b4b',5);
     roof.b(0,21.554,s*h,w,.213,.193,'#ede8da');
     face([base(l*s,0),base(l*s,1),roof.p(l*s,21.61,0)],'#9e6049')
   }
   roof.b(0,22.695,0,w+.114,.107,.177,'#b76858')
 }
 const solar=frame(78.01,-1003.3,PI/2,block);
 solar.b(0,8.179,0,17.535,.366,6.732,'#7f7b72');
 for(let j=-3;j<=3;j++){
   const A=solar.sub(j*2.167,1.804);
   face([A.p(-.896,8.482,0),A.p(.896,8.482,0),A.p(.896,9.738,-1.587),A.p(-.896,9.738,-1.587)],'#326f89');
   for(let i=-2;i<=2;i++)A.link([i*.446,8.498,.006],[i*.446,9.746,-1.588],.02,alloy,5);
   A.link([-.991,9.784,-1.608],[.991,9.784,-1.608],.183,foam,9);
   for(let k of [-1,1])A.b(.653*k,9.076,-1.598,.046,1.263,.049,iron)
 }
 group('北门小吃街／天和公寓外檐');
 for(let [i,[x,z]] of p.entries()){
    const [u,v]=p[(i+1)%p.length],d=Math.hypot(u-x,v-z);
    const F=frame(x,z,Math.atan2(z-v,u-x),block);
    F.b(d/2,10.698,-.289,d,21.434,.579,i===2||i===3?brick:'#c5c1b9');
    if(i===1||i===7)flank(F,d);
    else if(i===4||i===6)cornerWings(F,d,i===4);
    else if(i===5){
       F.b(d/2,11.012,.089,d,20.726,.414,brick);
       marketEntrance(data,F,d);
       group('北门小吃街／天和公寓外檐')
    }else dorm(F,d,Math.max(3,Math.round(d/3.786)),i===6||i===0,i===6);
    if(i===6){
       // The utility column is much narrower than a door bay. Preserve
       // the actual length of the surveyed wall and distribute the signs
       // between the chamfer and the two-faced convenience store.
       const marks=[0,.059,.225,.329,.506,.633,.721,.845,1];
       for(let k=0;k<8;k++){
          const w=d*(marks[k+1]-marks[k]),B=F.sub(d*marks[k]+w*.5,.147);
          southernShop(data,B,w,k,outerBay,chain)
       }
    }
    if(i===6)group('北门小吃街／天和公寓外檐');
 }
}
function chain(g,w,h,kind){
 if(kind==='友客'){
   for(let [i,c] of ['#0d7493','#0982a2','#c51a2a','#0d91a4','#167397'].entries()){
      const x=[.024,.077,.132,.842,.91][i];
      fill(g,c,x*w,22,w*(i<3?.047:.062),h-44)
   }
   glyph(g,'友客',.309*w,101,w*.199,113,'#ad0d22');
   glyph(g,'YOUKE',.616*w,109,w*.378,89,'#b41729','Arial')
 }else if(kind==='蜜雪冰城'){
   // Abstract ice crystal beside the wordmark, not a copied mascot.
   const x=.14*w;
   for(let j=0;j<6;j++){
     let a=j*PI/3,co=Math.cos(a),si=Math.sin(a);
     dash(g,cream,7,[x,99],[x+58*co,99+58*si]);
     for(let s of [-1,1])dash(g,cream,5,[x+32*co,99+32*si],[x+46*co-13*si*s,99+46*si+13*co*s])
   }
   glyph(g,'蜜雪冰城',.601*w,101,.682*w,123,cream,'SimHei','bold',4)
 }else{
   for(let j=0;j<3;j++)fill(g,['#e16c2c','#236047','#a62827'][j],0,22+j*57,w,37);
   fill(g,'#f5ecdf',w*.372,0,.256*w,h);
   glyph(g,'7',.5*w,78,.116*w,112,'#c42d21','Arial');
   glyph(g,'ELEVEN',.5*w,154,.221*w,29,'#144933','Arial')
 }
}
function arch(A,u,y,v){
 const B=A.sub(u,v),r=.152,h=y+1.827;
 for(let s of [-1,1]){
   B.disc(s*1.104,y+.912,0,r,r+.034,1.823,red,12);
   B.b(s*1.104,y+.14,0,.411,.266,.426,red);B.block(s*1.104,0,.386,.37);
   print(B,'冰城门柱',1.105*s,y+.991,.183,.19,1.219,red,lines(['蜜',.5,.125,.811,.14],['雪',.5,.374,.81,.14],['冰',.5,.624,.81,.14],['城',.5,.875,.81,.14]),165)
 }
 let prev;
 for(let j=0;j<=16;j++){
   let a=j*PI/16,p=[Math.cos(a)*1.107,h+Math.sin(a)*.651,0];
   if(prev)B.link(prev,p,r+.001,j<3||j>14?red:j%2?'#f3deac':'#d0c38b',10);
   prev=p
 }
 B.b(0,h+.595,.051,1.697,.334,.203,foam);
 print(B,'门拱',0,h+.597,.163,1.689,.338,'#eae4b2',title('蜜 雪 冰 城','#ba2530','SimHei',.6),98)
}
function westShops(data,block){
 group('北门小吃街／公寓底商与街角');
 const F=frame(81.943,-969.98,PI/2,block);
 const length=westRow.reduce((n,[,w])=>n+w,0);
 F.b(length/2,2.076,-1.764,length,4.052,3.503,'#b4ada3');
 F.block(length/2,-2.394,length,4.876);
 // The continuous concrete lintel sits behind the thin sign boxes. If it
 // extends into the lane, it cuts through the top line of the shop names.
 F.b(length/2,3.953,-.091,length,.399,.637,'#c0bbb5');
 F.b(length/2,4.272,.049,length,.326,.441,'#dbd6c8');
 F.b(26.058,4.126,-3.309,25.931,.327,7.334,'#aca69e');
 for(let j=0;j<4;j++){
   const y=4.124+j*.074;
   cable(F,[1.361,y+1.32,.393],[14.242,y+.417,.579],.503,.011,graphite);
   cable(F,[14.231,y+.4,.57],[26.36,y+.368,.429],.513,.013,iron);
   cable(F,[26.356,y+.368,.449],[50.344,y+.626,.341],.816,.011,graphite)
 }
 F.b(length/2,.187,1.674,length,.104,3.32,'#a79b8b');
 F.paving(length/2,1.673,length,3.303,.244,'#e7dcd3','石板',4.377);
 let start=0;
 for(let [j,[name,w,c]] of westRow.entries()){
   if(aBlock(data,F,start,j,w)){start+=w;continue}
    if(data.editable)group('北门小吃街／公寓底商与街角／'+String(j+1).padStart(2,'0')+' '+(name||'黄底双人头像牌'));
   const A=F.sub(start+w/2,0);
   data.street.bays.push({row:'西列',name,xz:A.xz(0,.036),width:w,a:PI/2,color:c,structural:j});
   outerBay(A,w,c,'',j,.248,false);
   if(j===0||j===1||j===10){
       const height=j===1?1.199:.927;
       const offset=j===0?-.163:j===1?.16:0,trim=Math.abs(offset)*2;
       A.b(offset,3.574,.346,w-.081-trim,height+.068,.188,j===1?red:foam);
       print(A,name,offset,3.573,.446,w-.121-trim,height,c,(g,W,H)=>chain(g,W,H,name),182)
     }
     if(j===0){
       for(let k=0;k<4;k++)lampLine(A,-2.314+k*1.57,2.953,.267,1.192,.072);
       A.b(-1.781,1.582,.149,.724,1.181,.055,'#c75823');
       print(A,'便利店海报',-1.782,1.576,.184,.694,1.145,'#cc4d22',lines(['关东煮',.5,.239,.834,.133,dark],['美味',.49,.481,.667,.197,cream],['YOUKE',.5,.816,.774,.071,white,'Arial']),176,false);
       easel(A,2.184,.931,.936,0,.251,.164)
     }else if(j===1){
       // Dark panelled pier between the two separately mounted light boxes.
       const column=A.sub(-w/2,0);
       column.b(0,2.229,.287,.611,4.013,.569,'#30363a');
       for(let j=0;j<6;j++){
          column.b(0,.579+.647*j,.589,.592,.635,.062,j%2?'#555859':'#535655');
          column.b(.022,.579+.647*j,.625,.014,.636,.01,'#73777b')
       }
       column.b(0,.293,.309,.674,.109,.731,'#747b7b');
       column.b(-.304,2.253,.644,.024,3.936,.028,tin);
       column.block(0,.462,.641,.464);
       arch(A,.55,.247,1.31);
       ac(A,-2.164,.701,.392,1,false);A.block(-2.157,.591,.95,.46);
       A.b(-.691,.796,.202,1.29,1.136,.301,'#ca1828');
       A.b(-.689,1.369,.226,1.402,.058,.507,'#f4efe2');
       print(A,'冰饮菜单',-.698,.819,.368,1.163,.825,'#fff4dc',drinks,149,false)
     }else if(j===9){
       for(let k=0;k<2;k++)ac(A,2.271,.811+.872*k,.434,1.109);
       A.block(2.272,.694,1.065,.568)
     }
   lowerShop(A,j,w);
   if(j===8)F.b(start,1.749,.092,.235,2.983,.239,iron);
   start+=w
 }
 group('北门小吃街／公寓底商与街角');
 // Suspended apartment sign spans the lower shop signs in the reverse view.
 const C=F.sub(27.13,.48);
 C.b(0,5.043,-.398,13.631,1.61,1.167,red);
 for(let s of [-1,1]){
   print(C,'好想来',3.302*s,5.043,.207,6.481,1.53,'#bc2932',(g,w)=>{
     disc(g,'#f7ebd8',w*.136,104,57,67);
     for(let a of [-1,1]){
       disc(g,'#a83c34',w*.136+a*17,100,8,14);
       disc(g,'#d5674d',w*.136+a*18,58,12,17)
     }
     g.beginPath();g.arc(w*.136,115,27,.21,2.93);g.lineWidth=6;g.strokeStyle='#b33b39';g.stroke();
     glyph(g,'好想来',w*.498,101,w*.497,126,cream,'SimHei');
     glyph(g,'品牌',w*.858,60,w*.174,54);
     glyph(g,'零食',w*.858,138,w*.174,54)
   },169);
   const B=C.sub(6.833*s,-.434,s*PI/2);
   print(B,'AB公寓侧',0,5.06,0,1.151,1.51,red,lines(['AB公寓',.5,.33,.858,.175],['A 座',.5,.689,.694,.314]),172);
   for(let j=0;j<3;j++)C.b(5.698*s,6.218,-j*2.732-.473,.293,3.857,.293,'#c8baa4')
 }
 C.b(0,8.114,-3.135,13.142,.274,6.62,'#b3ada0');
 C.b(0,8.246,-.022,13.36,.277,.47,'#cac2b3');
 C.b(-3.767,6.78,-.014,1.201,1.775,.391,'#a7252c');
 print(C,'公寓竖牌',-3.767,6.788,.191,1.064,1.656,red,lines(['AB',.5,.214,.791,.241],['公',.5,.513,.503,.239],['寓',.5,.819,.502,.237]),144);
 C.sign('AB公寓',0,8.929,.09,5.267,1.186,'#b2272a');
 for(let j=0;j<7;j++)C.b(-2.315+.759*j,8.68,-.061,.046,1.061,.085,iron);
 for(let j=0;j<25;j++){
   let x=.783+j*2.173;
   if(j%8===4)continue;
   F.disc(x,.431,3.212,.053,.061,.418,'#c59a1c',7);
   F.disc(x,.544,3.212,.057,.057,.082,'#564a32',7);
   F.block(x,3.212,.086,.085)
 }
 for(let [i,x] of [.564,2.416,3.577,5.773,7.626,12.084,13.233,14.997,23.614,24.599,26.438,27.461,31.262,32.5,35.868,43.427,46.773,48.21].entries()){
   const a=(i%2?-1.835:-1.327)+(R()-.5)*.4,s=.879+.082*R();
   const d=i%3===1?2.314:i%3===2?2.142:2.26;
   parked(F,x,d,a,i%4,.245,s);
   if([0,1,2,4,6,9,10,12,13,16].includes(i))apron(F,x,d,a,.245,s,i%5)
 }
 // Loose stop block, and a folding rack by the glasses store.
 F.b(4.751,.285,3.154,.369,.161,.255,'#ac9d81',-.115);
 F.block(4.751,3.154,.37,.253,-.115);
 for(let u of [18.526,19.626]){
    for(let j of [-1,1]){
       F.link([u+.254*j,.263,1.395],[u-.254*j,1.188,.927],.016,tin,6);
       F.link([u+.254*j,.263,.927],[u-.254*j,1.188,1.395],.016,tin,6)
    }
 }
 for(let d of [.927,1.395]){
   F.link([18.181,1.201,d],[20.033,1.201,d],.019,tin,7);
   for(let i=0;i<9;i++){
      let u=18.306+i*.184;
      F.b(u,.968,d,.158,.49+.04*(i%3),.057,['#744234','#c3ad8f','#55332a','#826956'][i%4],.163*i)
   }
 }
 F.block(19.09,1.17,1.855,.557);
 parked(F,17.43,1.959,.188,4,.245);
 easel(F,37.924,1.118,1.276,0,.24,.231)
}
function court(data,block){
 group('北门小吃街／北段侧巷');
 const F=frame(100.628,-1030.424,-.0093,block);
 F.b(23.697,4.661,-11.69,47.4,9.43,23.389,'#89998d');F.block(23.697,-11.69,47.4,23.39);
 F.b(23.7,9.382,-11.73,47.703,.223,23.699,'#626665');
 F.b(23.67,9.713,-.059,47.73,.691,.174,'#b3bcae');
 F.b(23.67,10.126,-.043,47.845,.157,.284,iron);
 const eastWall=F.sub(47.39,0,PI/2);
 for(let j=0;j<4;j++)for(let y of [2.722,6.899])glazing(eastWall,3.697+4.82*j,y,2.41,2.247,3,.101,tin);
 F.b(47.39,5.241,-.147,.277,8.195,.342,'#9fac97');
 foodCourt(data,F,block);
 rearRow(data,block);
 group('北门小吃街／北段侧巷');
 // Small block behind the external apartment terrace.
 const G=frame(81.32,-994.45,PI/2,block);
 G.block(8.837,-3.414,17.643,6.771);G.b(8.837,3.977,-3.414,17.653,8.049,6.768,'#b5ae9b');
 for(let [x,z] of [[40,-1005],[39.7,-989],[39.3,-1017]]){
    const A=frame(x,z,0,block);A.b(0,22.141,0,3.849,1.663,2.727,'#b6b0a5');A.b(0,23.021,0,4.102,.147,2.891,'#d4d0c3')
 }
}
export function shops(data,block){
 facadeMaps();apartmentBody(data,block);store8(data,block);westShops(data,block);court(data,block)
}
