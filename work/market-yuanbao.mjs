// 元宝山路. At 04:15 in walk 2 the camera turns from building A to B,
// then back. Each model bay is tied to a ring edge, not to elapsed time.
// These units follow the earlier 162 positions to keep shared links stable.
import {diningSigns} from './market-court-art.mjs';
import {relief} from './market-letters.mjs';
import {group,tone} from './mesh.mjs';
import {field,fieldKey} from './market-field.js';
import {print,fill,glyph,title,lines,disc} from './market-print.mjs';
import {diamond} from './market-strip.mjs';
import {ac,parked,iron,alloy,steel,graphite,foam} from './market-props.mjs';
const ivory='#ede8dd',red='#a8212a',blue='#185388',night='#242027',jamb='#c7c1b7',tile='#777675',ironBlue='#304653';
const streetName='北门小吃街／';
function opening(A,x,y,z,w,h,col=alloy,window='#36474e',n=2,pull=true){
 const X=A.sub(x,z);
 for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5);
   X.g(u,y,.036,w/n-.038,h,.039,window);
   if(pull&&Math.abs(k+.5-n/2)<1){
     const s=Math.sign(k+.5-n/2)||1,f=u-s*w/n*.377;
     X.b(f,y-.093,.153,.027,.583,.031,steel);
     for(const d of [-1,1])X.b(f,y-.093+d*.249,.115,.04,.032,.093,steel)
   }
 }
 for(let k=0;k<=n;k++)X.b(w*(k/n-.5),y,.082,.056,h+.051,.083,col);
 for(const s of [-1,1])X.b(0,y+s*h*.5,.082,w+.089,.069,.085,col)
}
function box(A,key,x,y,z,w,h,c,painter,res=177,lit=true){
 A.b(x,y,z-.083,w,h,.164,c);
 print(A,'元宝山／'+key,x,y,z+.008,w-.018,h-.016,c,typeof painter==='string'?title(painter):painter,res,lit)
}
function stack(text,col=ivory,scale=.748){
 return (g,w,h)=>[...text].forEach((c,j)=>glyph(g,c,w*.5,h*((j+.5)*scale/text.length+(1-scale)/2),Math.min(h*scale/text.length*.837,w*.733),h*scale/text.length*.803,col,'SimHei','bold',3))
}
function base(A,w,top=4.162,c=tile){
 A.b(0,top*.54,.111,w-.005,top-.177,.201,'#303638');
 const n=Math.ceil(w/1.047);
 for(let k=0;k<n;k++)for(let j=0;j<5;j++)A.b(((k+.5)/n-.5)*w,.198+top*(j+.5)/5,.228,w/n-.009,top/5-.015,.036,tone(c,.973+.021*Math.cos(13*k+j)));
 A.b(0,top+.214,.363,w,.222,.771,'#cec9c1');
 A.b(0,.212,.42,w,.131,.943,'#a59f92');
 A.block(0,.162,w,.741)
}
function grating(A,x,w,unit=true){
 const T=A.sub(x,.881);T.b(0,.672,0,w,1.001,.965,graphite);
 for(let j=0;j<10;j++)T.b(0,.261+j*.094,.522,w-.073,.041,.143,'#b0aea5');
 for(const u of [-1,1])T.b(u*(w/2-.027),.673,.493,.049,1.066,.174,'#bab8af');
 T.b(0,1.173,.011,w+.065,.078,1.127,'#887564');
 if(unit)ac(T,.077,1.602,.088,1.071,false);
 T.block(0,0,w,1.063)
}
function spot(A,x,y,z){
 A.b(x,y+.035,z-.194,.033,.043,.476,iron);
 A.b(x,y,z,.218,.135,.174,'#2f3030');A.b(x,y-.062,z,.207,.021,.15,foam)
}
function entry(data,F,row,index,start,w,c){
 const key=fieldKey('S',index),name=field[key].name,A=F.sub(start+w*.5,0);
 group(streetName+row+(data.editable?'／'+key+' '+name:''));
 data.street.west.push({kind:'固定门面',row,name,width:w,color:c,xz:A.xz(0,0),a:A.a});
 return A
}
function cornerCourt(A,w){
 // The September phone view gives the lightbox hierarchy. The red
 // return walls, pitched awning and blue glazing survive the oblique view.
 A.b(0,9.359,.287,w,18.54,.509,'#c26a56');
 A.b(0,12.711,.568,w*.772,11.375,.383,'#214564');
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){
   const x=w*.763*((i+.5)/6-.5),h=7.101+2.072*j;
   A.g(x,h+1.013,.756,w*.763/6-.028,2.046,.073,(i+j)%3?'#395972':'#42657b')
 }
 for(let i=0;i<=6;i++)A.b(w*.763*(i/6-.5),12.846,.796,.041,10.531,.068,'#273e49');
 for(let s of [-1,1]){
    const x=w*.411*s;
    A.b(x,9.471,.461,.261,18.232,.773,ivory);
    for(let j=0;j<5;j++){
       const B=A.sub(w*.458*s,0),h=5.747+j*2.798;
       opening(B,0,h,.598,1.01,2.369,iron,'#406e73',1,false);
       if(s>0&&j%2===1)ac(B,.215,h-1.094,.835,.762,false)
    }
    A.b(s*4.972,2.214,.698,.514,4.288,1.399,red);
    A.b(s*4.97,2.49,1.404,.391,2.706,.042,'#bd343b');
    if(s===1)box(A,'美食城竖牌',4.976,2.225,1.476,.413,3.184,red,stack('恰好食光美食城'),428)
 }
 A.b(0,2.436,.375,9.871,4.352,.588,'#5c4536');
 const div=[-4.379,-2.979,-1.645,1.488,2.947,4.326];
 const {artLandscape,courier,smallBox}=diningSigns();
 const tints=['#b91829','#e7d4b1','#bd2928','#92c9de','#71c518'];
 for(let i=0;i<5;i++){
    const mid=(div[i]+div[i+1])/2,v=div[i+1]-div[i],inlet=i===2;
    opening(A,mid,1.499,.679,v-.062,2.385,night,'#30353b',inlet?4:1,inlet);
    A.b(mid,3.205,.695,v-.015,1.021,.312,night);
    const art=inlet?courier:(g,W,H)=>smallBox(i,g,W,H);
    print(A,'元宝山／入口小灯箱'+i,mid,3.219,.868,v-.096,.909,tints[i],art,299);
    A.b(mid,1.089,.806,v-.09,.068,.044,'#9b794d');
    for(const z of [-1,1])A.b(mid,1.09+z*.039,.825,v-.094,.012,.026,'#f1dba2');
    if(inlet){
       for(let s of [-1,1]){
          A.b(s*.299-.078,1.495,.889,.044,.772,.043,'#d8c8a8');
          for(let y of [1.165,1.839])A.b(s*.299-.078,y,.859,.04,.044,.109,steel);
       }
    }else for(let k=0;k<3;k++){
       A.b(mid,2.601-k*.067,.804,v*.711,.025,.012,k===0?'#a09984':'#5a6765')
    }
    A.b(mid,.345,.777,v-.014,.079,.074,iron)
 }
 for(let s of [-1,1]){
    A.b(s*4.478,1.991,.705,.131,3.421,.201,night);
    for(let i=0;i<6;i++)A.b(s*(4.584+.037*i),2.052,.804,.021,3.311,.143,'#393834')
 }
 A.b(0,3.999,1.52,10.624,.289,2.093,'#aa2226');
 A.b(0,3.816,1.531,10.433,.083,2.062,'#e1c3ad');
 for(let i=-4;i<=4;i++)A.disc(i,3.776,1.999,.047,.074,.033,foam,8);
 A.b(0,5.652,1.03,10.216,3.112,.664,red);
 A.b(0,7.755,1.083,10.238,1.324,.337,'#17202c');
 relief(A,'恰好食光美食城',-.041,7.762,1.264,8.63,.87,.079,{color:'#f4efdb',side:'#706856'});
 A.b(0,5.653,1.293,10.083,2.719,.271,'#131414');
 print(A,'元宝山／山野灯箱',0,5.653,1.445,9.931,2.659,'#222320',artLandscape,387,false);
 for(let s of [-1,1]){
   A.b(0,5.65+s*1.359,1.451,10.057,.032,.041,'#c99e5e');
   A.b(s*5.021,5.65,1.451,.031,2.704,.042,'#c99e5e')
 }
 A.b(-3.361,5.136,1.476,3.118,1.536,.049,'#16171a');
 for(let k=0;k<21;k++)A.b(-4.865+.149*k,5.131,1.51,.065,1.513,.028,'#1a1e24');
 relief(A,'燚',-3.741,5.208,1.542,1.162,1.153,.078,{color:'#f1ebde',side:'#8e7e67'});
 relief(A,'大龍燚',.714,5.291,1.501,5.183,.812,.088,{color:'#f9efdb',side:'#777268'});
 relief(A,'旷野鲜火锅',2.671,4.685,1.478,3.994,.29,.05,{color:'#f1eadb',side:'#635f53'});
 A.b(0,.215,1.135,10.513,.152,2.58,'#b1a99a');
 A.block(0,.317,10.227,1.27)
}
function northShop(A,w){
 base(A,w,4.086,'#817773');
 opening(A,0,1.839,.331,w-.848,2.87,ivory,'#414942',4);
 box(A,'浅牌',0,3.696,.523,w-.038,1.126,'#f1eee4',(g,W,H)=>{
   glyph(g,'MUQING',W*.366,H*.612,W*.454,H*.244,'#605c52','Arial','bold',4);
   for(let j of [0,1,2])fill(g,'#afa992',W*(.219+j*.091),H*.212,W*.064,H*(.123+.059*(j%2)));
   fill(g,'#1d694c',W*.924,0,W*.076,H)
 });
 for(let j=0;j<4;j++)A.b(-w*.161,.403-j*.066,.533+.206*j,w*.646,.168,.813,'#9b958a');
 for(let k=0;k<15;k++)A.b(w*.339,.439-k*.017,.739+.097*k,w*.274,.115,.105,'#918c82');
 A.block(0,.766,w-.103,.732)
}
function copyShop(A,w){
 base(A,w,4.21,'#98725f');
 const d=w*.493;
 opening(A,.081,1.532,.336,d,2.585,iron,'#352a24',4);
 for(let j=0;j<26;j++)A.b(.081+d*(j+.5)/52,1.468,.518+j%2*.025,d/52+.019,2.418,.057,j%2?'#c18132':'#d2953e');
 box(A,'快印',0,3.523,.64,d+.574,.991,'#b9812a',(g,W,H)=>{
   fill(g,blue,W*.184,0,W*.621,H);glyph(g,'图 文 快 印',.492*W,.462*H,W*.653,H*.672,ivory,'SimHei','bold',3)
 });
 for(let j=0;j<2;j++)box(A,'印刷服务'+j,-d*(.122+j*.242),1.579,.524,d*.237,2.333,'#493d39',stack(j?'打印装订':'复印胶装','#edc7a0'),334,false);
 box(A,'眼镜竖牌',-d*.65,1.622,.566,1.082,2.444,red,stack('温州眼镜'),328);
 box(A,'复印侧牌',-w*.409,2.617,.569,1.68,1.235,blue,lines(['复印',.5,.388,.845,.361],['大幅面打印',.5,.825,.78,.14]));
 for(let x of [-.332,.342])spot(A,w*x,4.185,1.133);
 ac(A,w*.419,.753,.569,1.04,false);
 A.b(w*.39,2.621,.411,1.711,1.139,.134,'#e6dfcc');
 for(let i=0;i<5;i++)A.b(w*.397,2.295+i*.148,.487,1.124,.058,.023,i===4?red:blue)
}
function shop(A,i,w){
 const pale='#d7d4c5',dark='#474244',glass='#2f3535';
 base(A,w,4.137,i===1?'#675346':i>4?'#454644':'#53595e');
 const sign=(name,c,p,y=3.576,z=.574,h=1.139)=>box(A,name,0,y,z,w-.049,h,c,p,201);
 const spring=(x,at=1.823,depth=.569)=>diamond(A,x,at,depth,.261);
 if(i===0){
   opening(A,0,1.449,.318,w*.819,2.383,ivory,'#303c40',4);
   for(const x of [-1,1])spring(.461*x);
   for(let k=-1;k<=1;k+=2)A.b(k*.959,1.234,.47,1.821,.107,.037,'#305889');
   box(A,'今天自习',-.534,3.761,.493,w-1.118,1.542,'#287fb4',lines(['今天自习吧',.49,.414,.771,.332],['考研    考编    自习室',.5,.744,.658,.109]));
   box(A,'壹号台球',w*.5-.546,3.761,.497,1.051,1.544,'#126548',stack('壹号台球'),238);
   box(A,'门边招牌',-w*.35,1.454,.491,.615,1.623,'#5289ac',(g,W,H)=>{
     for(let j=0;j<3;j++){fill(g,'#98b3b4',8,H*(.033+j*.331),W-16,H*.284);fill(g,'#306373',17,H*(.155+j*.33),W*.637,H*.119)}
   },226,false);
   box(A,'考研层牌',w*.459,1.859,.606,.548,1.756,blue,stack('今天寄宿考研'),292);
   ac(A,w*.405,.643,.898,.864,false)
 }else if(i===1){
   opening(A,0,1.507,.294,w-.917,2.614,graphite,'#282c2e',4);
   for(let k=0;k<7;k++)A.b(0,2.673+.051*k,.42,w-.74,.04,.162,'#979184');
   for(let x of [-1,1])spring(.46*x);
   sign('螺蛳粉','#5a392b',(g,W,H)=>{
      for(let j=1;j<12;j++)fill(g,'#492c23',0,H*j/12,W,1.92);
      glyph(g,'阿 茜 螺 蛳 粉',W*.5,H*.494,W*.812,H*.463,ivory,'SimHei','bold',4)
   });
   for(let j=0;j<2;j++){
      const Q=A.sub(w*.46-j*.41,.743+j*.427,.468-.812*j);
      box(Q,'粉竖招'+j,0,1.226,.251,.537,2.051,'#edd8cf',stack('阿茜螺蛳粉',j?graphite:red),351);
      Q.b(0,.247,0,.571,.088,.68,iron)
   }
   A.block(w*.405,.994,.837,1.046)
 }else if(i===2){
   opening(A,-.232,1.536,.304,w-.84,2.538,ivory,'#708489',4);
   for(let x of [-1,1])spring(x*.493-.996);
   sign('海文考研','#1d4672',lines(['海 文 考 研',.311,.481,.506,.53],['全国直营',.786,.352,.283,.235],['山科大教学服务中心',.785,.699,.36,.143]));
   box(A,'考研服务',w*.211,1.54,.528,1.498,2.294,'#89aebf',stack('万学教育',blue),313,false);
   for(let x of [-.31,.32])A.b(-1.022+x,2.801,.41,.651,.268,.116,'#b0372a');
   grating(A,-w*.419,1.079);
   grating(A,w*.436,.761,false)
 }else if(i===3){
   opening(A,.132,1.541,.284,3.477,2.533,'#d2d3ca','#7e8584',4);
   for(let k of [-1,1])spring(.444*k+.13);
   sign('六号公馆',ivory,(g,W,H)=>{
      fill(g,'#1c3f73',W*.024,H*.067,W*.194,H*.845);
      for(let k=0;k<2;k++)glyph(g,k?'公馆':'六号',W*.119,H*(.302+k*.362),W*.132,H*.309,ivory);
      glyph(g,'美 发 专 业 店',W*.619,H*.531,W*.651,H*.546,'#18397c','SimHei','bold',5)
   });
   grating(A,-w*.407,1.41,false);grating(A,w*.431,1.089,false);
   for(let k of [-1,1]){
     const C=A.sub(k*1.611,1.326,k*.163);
     C.b(0,.519,0,.518,.091,.447,'#bc9b6f');C.b(0,.827,-.203,.477,.586,.068,pale);
     for(let s of [-1,1])for(let t of [-1,1])C.b(s*.197,.353,t*.16,.042,.321,.037,'#b9a37c');
     C.block(0,0,.511,.442)
   }
 }else if(i===4){
   const x=-w*.223;
   opening(A,0,1.511,.251,w-.391,2.609,dark,glass,8,false);
   sign('No1',night,lines(['No.1',.216,.5,.241,.557,'#ab2330','Arial'],['美 发 连 锁 机 构',.667,.509,.548,.357,'#e1cdb2','SimHei']));
   opening(A,x,1.56,.426,1.933,2.53,ivory,'#282a29',2,false);
   box(A,'门白拱窗',x,1.587,.572,1.932,2.498,'#e5dfd5',(g,W,H)=>{
     for(let k=0;k<2;k++){
       const x=W*(.251+k*.502);disc(g,'#272527',x,.261*H,.188*W,.196*H);
       fill(g,'#282728',x-.188*W,.261*H,.376*W,H*.686);
       fill(g,ivory,x-2.4,.069*H,4.8,H*.871);
       for(let y of [.294,.718])fill(g,ivory,x-.188*W,y*H,.376*W,5.61)
     }
   },385,false);
   for(let k of [-1,1]){
      spring(x+k*.482,1.483,.615);A.b(x+1.126*k,1.545,.58,.237,2.519,.041,red);
      for(let j=0;j<7;j++)A.b(x+1.127*k,.717+j*.294,.607,.11,.116,.028,'#b19861')
   }
   grating(A,-w*.434,1.187);
   grating(A,.301,1.554,false);
   for(let k=0;k<16;k++)A.b(1.433+k*.158,.587,1.663,.129,.914,.061,'#714438');
   for(const y of [.387,.816])A.b(2.618,y,1.606,2.59,.067,.052,'#59332b');
   A.block(2.64,1.661,2.637,.144);A.disc(2.23,1.317,1.004,.042,.044,2.301,alloy);
   A.disc(2.23,1.722,1.007,.052,.303,1.467,'#844446',11)
 }else if(i===5){
   A.b(0,1.428,.354,w-.417,2.476,.193,'#222326');
   for(let k=0;k<5;k++)A.b(-.324,.226+.111*k,1.131-.137*k,1.461,.136,.177,'#5c6064');
   A.block(-.324,.827,1.522,.774);
   box(A,'寄宿考研',-w*.246,2.618,.616,w*.479,.831,blue,title('今天寄宿考研',ivory,'SimHei',.313),142);
   box(A,'台球厅',w*.242,2.618,.619,w*.477,.832,'#236a50',title('台球厅',ivory,'SimHei',.523));
   sign('昌悦祥',red,'昌悦祥宾馆',3.644,.669,1.178);
   box(A,'公寓竖板',-w*.411,1.171,.861,.644,1.713,blue,stack('四季公寓','#d8c76b'),292)
 }else if(i===6){
   box(A,'干洗租赁',-.221,3.139,.568,w*.816,1.776,red,lines(['西服定制',.5,.346,.762,.381],['干洗 · 租赁',.5,.731,.597,.212]));
   box(A,'定制侧板',-w*.411,1.646,.581,.657,2.893,red,stack('昌悦祥宾馆'),382);
   box(A,'底板',.43,1.344,.536,1.897,1.611,'#2e5872',lines(['今天自习吧',.5,.346,.799,.219],['寄宿考研',.5,.743,.678,.209]));
   grating(A,.214,1.974)
 }else{
   A.b(-.226,1.652,.308,w-.763,2.897,.168,'#222323');
   opening(A,-.147,1.516,.371,w-.911,2.715,iron,'#25282a',2);
   sign('南京小笼包',red,lines(['正宗南京小笼包',.5,.341,.915,.42],['十元快餐',.5,.77,.682,.33]),3.478,.632,1.239);
   box(A,'早餐图例',-w*.485,2.137,.811,.722,3.785,'#9d6144',(g,W,H)=>{
      for(let k=0;k<6;k++){
        const y=(k+.5)/6*H;
        disc(g,ivory,W*.5,y,W*.457,H*.078);disc(g,k%2?'#d2ac73':'#ae552e',W*.5,y,W*.384,H*.064);
        for(let a=0;a<6;a++)disc(g,(k+a)%2?'#e2b06a':'#d68a51',W*(.5+.216*Math.sin(a)),y+W*.201*Math.cos(a),W*.102)
      }
   },584,false)
 }
 for(let k=-1;k<=1;k++)spot(A,k*w*.331,4.214,1.021)
}
export function westFront(G,data){
 const p=data.street.apartment,r=data.street.rings[5];data.street.west=[];
 const wall=(p,i)=>{
   const [x,z]=p[i],[a,b]=p[(i+1)%p.length];
   return [G.sub(x,z,Math.atan2(z-b,a-x)),Math.hypot(a-x,b-z)]
 };
 const [D,L]=wall(r,13),[B]=wall(r,0);
 const court=entry(data,D,'公寓B西南角',73,0,L,red);
 cornerCourt(court,L);
 const net=entry(data,B,'公寓B西端',74,0,9.438,'#7a817c');
 base(net,9.435,4.116,'#6d6d69');
 opening(net,.071,1.538,.414,8.686,2.412,'#413d3b','#444f55',6,false);
 for(let k=0;k<46;k++)net.b(-4.629+k*.206,3.696,.439,.09,1.107,.162,'#a5a5a2');
 box(net,'网咖红字',0,3.634,.616,9.243,1.105,'#786c5e',title('向云端网咖','#df3035','SimHei',.678),218);
 box(net,'网咖阳台',.272,5.725,.846,5.726,.882,ivory,title('向云端网咖','#ac252e','SimHei',.56),174,false);
 for(let k=0;k<6;k++)net.b(-1.11+k*.83,1.702,.748,.81,2.81,.157,'#9d9a8d');
 net.b(1.177,2.876,.853,5.383,.368,.038,red);
 net.block(1.177,.683,5.521,.431);ac(net,-3.181,.744,.808,1.017,false);
 const [N]=wall(p,2),[C,V]=wall(p,3),[W,T]=wall(p,4);
 northShop(entry(data,N,'公寓A北排西端',75,23.299,6.127,ivory),6.127);
 copyShop(entry(data,C,'公寓A西北角',76,0,V,'#986a57'),V);
 const widths=[4.82,4.17,5.124,5.74,8.34,3.84,3.91,3.87],span=widths.reduce((a,b)=>a+b);
 let u=0;
 for(let i=0;i<8;i++){
   const w=widths[i]*T/span,c=['#287fb4','#5a392b','#1d4672',ivory,night,red,red,red][i];
   shop(entry(data,W,'公寓A西侧',77+i,u,w,c),i,w);u+=w
 }
 group(streetName+'元宝山路步道与防撞墩');
 // Northbound continuation of the branch behind the apartment corner.
 // In walk #2, 04:16–04:25, the entrance lane narrows past a line of
 // evergreens, the foreground bollards and parked two-wheelers.
 G.paving(10.177,-1062.891,22.891,85.811,.125,'#767473','沥青',5.287);
 G.paving(23.754,-1047.515,4.214,113.882,.143,'#888681','沥青',5.277);
 for(let x of [1.491,5.14,8.117,12.14,16.291,19.61]){
    for(let k=0;k<14;k++)G.paving(x,-1015.337-k*6.257,.102,3.913,.14,x===8.117||x===12.14?'#bba26f':'#d6d0bd')
 }
 G.paving(10.183,-1031.2,1.783,30.44,.314,'#667447','草甸',3.8);
 G.b(10.183,.206,-1031.2,1.892,.194,30.442,'#a09e95');
 for(let j=0;j<22;j++)G.instance('proto_'+(j%4?'greenPom':'winePom'),10.169,.311,-1016.689-j*1.387,.699,j*.784,.749);
 G.poly([[23.473,-1077.91],[35.99,-1077.91],[37.444,-1149.115],[45.19,-1158.72],[23.473,-1158.72]],.144,'#8d8881','沥青',5.418);
 for(let i=0;i<8;i++){
   const z=-1065.964-i*6.47;
   G.b(23.762,.229,z,3.228,.181,6.432,'#898578');
   G.paving(23.767,z,2.93,6.261,.322,'#6a723d','草甸',4.134);
   G.instance('proto_tree'+(i%3===0?'Wood1':i%3===1?'4':'9'),23.763,.287,z,.956+.1*Math.sin(i),i*.75,1.342);
   for(let j=0;j<4;j++)G.instance('proto_greenPom',23.019,.315,z-2.56+j*1.616,.836,j,.702);
   if(i<4)parked(G,28.618+(i%2)*.629,z-2.217,1.317-i*.126,i,.163,1.03)
 }
 for(let z of [-1013.312,-1032.655,-1078.851]){
   for(let k=0;k<2;k++){
     const F=G.sub(21.029,z+.471*k);
     F.b(0,.147,0,.531,.023,.426,'#585750');
     for(let i=-3;i<=3;i++)F.b(i*.066,.166,0,.031,.021,.371,'#3d3f3c')
   }
 }
 // The walkable strip runs from the inter-building turn to the crossing.
 G.poly([[23.11,-1078.14],[36.2,-1078.14],[36,-1071.61],[45.31,-1059.53],[45.21,-1022.111],[35.68,-983.77],[36.04,-981.48],[43.128,-973.413],[43.156,-968.934],[24.818,-968.311]],.1463,'#aeaba0','北街 · 灰麻踏面',5.287);
 G.paving(26.585,-1023.33,2.303,109.31,.148,'#aaa095','人行道 · 透水砖',3.435);
 for(let i=0;i<15;i++){
   const z=-978.611-i*6.413;
   if(z< -1032&&z> -1058)continue;
   G.b(30.674,.149,z,9.377,.006,.022,'#8f8b83')
 }
 for(let k=0;k<3;k++){
   const Q=G.sub(30.147+2.373*k,-1054.96-.226*k);
   Q.b(0,.213,0,.963,.162,.731,'#c59027');
   Q.b(0,.389,0,.844,.22,.566,'#34322d');
   Q.b(0,.593,0,.751,.191,.467,'#dda529');
   for(let x of [-1,1])Q.b(x*.26,.406,.289,.112,.197,.022,'#d3a652');
   Q.block(0,0,.94,.736)
 }
 for(let k of [0,1]){
   G.disc(41.292+k*1.418,.708,-1055.331,.051,.079,1.111,'#ac242a',9);
   G.disc(41.292+k*1.418,.918,-1055.331,.057,.063,.186,ivory,9);
   G.disc(41.292+k*1.418,.239,-1055.331,.181,.224,.167,'#922824',9);
   G.block(41.292+k*1.418,-1055.331,.299,.28)
 }
 for(let k=0;k<3;k++)parked(G,27.186+k*.323,-1061.153-1.384*k,-1.392,k,.156,.902);
 for(let [x,z]of [[32.144,-984.718],[32.61,-1008.512],[33.135,-1020.02],[42.371,-1032.467]]){
    G.disc(x,.152,z,.379,.389,.011,'#55534e',16);G.disc(x,.158,z,.309,.321,.011,'#756f67',16);
    for(let k=-2;k<=2;k++)G.b(x,.169,z+k*.099,.414,.011,.021,'#3c3d38')
 }
}
