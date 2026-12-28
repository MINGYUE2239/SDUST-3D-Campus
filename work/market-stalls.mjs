// Removable food cabins are a separate layer from the building envelopes.
// Rows of the same construction have their own shutter states, serving
// counters and stock. Names are opt-in, never filled from a menu generator.
import {relief} from './market-letters.mjs';
import {island,wallSigns,southSigns,laneSigns,gableRow,returnRow,pitch,inscription} from './market-plan.js';
import {serviceWindow,dualWindow,cargoTrike,returnHatch} from './market-counter.mjs';
import {PI,face,group,tone} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {fill,disc,dash,print,glyph,title,lines,comic,bowls,menu,setType} from './market-print.mjs';
import {cable,easel,shutter,lampLine,steam,tray,bottles,parked,cart,graphite,iron,tin,alloy,steel,foam,scarlet,teal,latte,amber} from './market-props.mjs';
const R=seeded(2495);
const blue='#1964a0',yellow='#edb331',warm='#f0e4c9',ink='#3a3b41';
function bar(F,u,y,v,w,h,d,c){
 F.b(u,y,v,w,h,d,c);F.b(u,y+h*.5,v,w+.013,.017,d+.022,steel)
}
function flatAwning(F,w,depth,i,eaves=false){
 const base=eaves?2.359:2.229,d=depth,lip=eaves?-.044+(i%3)*.05:i%3?.012:.048;
 for(let s of [-1,1]){
    F.link([s*(w*.5-.164),1.86,.069],[s*(w*.5-.164),base+lip-.004,d-.039],.021,i%3?'#927054':'#5c5655',5);
    F.b(s*(w*.5-.164),1.879,.103,.088,.078,.152,iron)
 }
 const P=(u,v,h=0)=>F.p(u,base+lip*v/d+h,v);
 for(let j=0;j<8;j++){
    const x=-w*.5+j*w/8,u=x+w/8;
    face([P(x,.027),P(u,.027),P(u,d),P(x,d)],tone('#666766',.882+R()*.225));
    if(j%2===0)F.link([x,base,.033],[x,base+lip,d],.017,'#43464b',5)
 }
 F.b(0,base+lip,d,w,.079,.069,iron);
 if(eaves){
   for(let t=1;t<5;t++)F.b(0,base+lip*t/5-.019,d*t/5,w-.019,.038,.043,'#474347');
   for(let a of [-1,1])F.link([a*w*.482,base+.02,.05],[a*w*.482,base+lip-.013,d],.033,alloy,4);
   if(i%2)lampLine(F,0,base-.038,d*.477,1.278,.061)
 }
}
function fabric(F,w,d,red=false){
 const col=red?'#ac2524':'#374e74',n=Math.round(w/.175)*2+1;
 for(let j=0;j<n;j++){
   const x=(j/n-.5)*w,u=((j+1)/n-.5)*w,c=j%2?'#f6f4e4':col;
   face([F.p(x,2.604,.072),F.p(u,2.604,.072),F.p(u,2.358,d),F.p(x,2.358,d)],c);
   face([F.p(x,2.227,d),F.p((u+x)*.5,2.207,d+.013),F.p(u,2.227,d),F.p(u,2.369,d),F.p(x,2.369,d)],c);
 }
 for(let a of [-1,1])F.link([a*w*.491,2.153,.089],[a*w*.491,2.357,d-.079],.016,tin,6)
}
function lettering(F,w,name,striped,i){
 const y=striped?2.892:2.811,c=striped?'#d58c29':i%7===5?'#e6ab35':'#d98a25',h=striped?.568:.581;
 F.b(0,y,.036,w-.013,h,.159,c);
 if(name&&(striped||name==='桥頭排骨'||name==='特色炒米粉')){
   print(F,striped?'蓝亭灯槽':'巷中金属底板',0,y,.126,w-.105,h-.049,c,()=>{},78,false);
   const k=name==='桥頭排骨'?.686:striped?Math.min(.912,.178*name.length):.84;
   relief(F,name,0,y+.003,.129,w*k,name.length>=7?.29:.337,.039)
 }else if(name)print(F,'亭头'+name,0,y,.126,w-.105,h-.049,c,(g,W,H)=>{
   glyph(g,name,W/2,93,Math.min(W*.917,177*name.length),126,'#fff7e2','SimHei','bold',9)
 },135);
 for(let a of [-1,1])F.b(0,y+h*.5*a,.042,w+.023,.034,.176,a===1?'#b9ad94':'#623f29');
 if(!name){
   // Paint fade and panel rails. Do not invent words for an unreadable fascia.
   for(let a of [-1,1])F.b(a*(w*.5-.047),y,.12,.021,h-.021,.013,'#af6627');
   for(let k=0;k<5;k++)F.b((R()-.5)*w*.88,y+(R()-.5)*.319,.12,.011,.013,.009,'#805b36')
 }
}
function foodStand(F,w,d,striped,i,name,quiet=false,eaves=false,hood=false){
 const base=.154,steelBlue=striped?blue:'#3f4545',v=-d*.5;
 F.b(0,1.458,-d+.045,w,2.581,.089,steelBlue);
 F.b(0,.217,v,w,.132,d,'#5f6662');
 F.b(0,2.484,v,w,.112,d,striped?'#326899':'#636962');
 F.b(0,2.548,v,w-.118,.033,d-.087,'#9ca5a8');
 for(let j=0;j<5;j++)F.b(-w*.4+w*.198*j,2.571,v,.028,.038,d-.049,'#778083');
 for(let a of [-1,1]){
    F.b(a*(w/2-.057),1.432,v,.114,2.612,d,steelBlue);
    F.b(a*(w/2-.084),1.537,.048,.146,2.742,.111,striped?blue:iron);
    F.b(a*(w/2-.119),1.641,.098,.041,1.55,.044,alloy)
 }
 lettering(F,w,inscription(name),striped,i);
 if(!name)trim(F,w,i,striped);
 const t=striped?2.621:2.445;
 F.b(0,2.399,.023,w-.139,.253,.177,steelBlue);
 if(i%4===0&&!striped)F.b(0,t-.007,.133,w*.913,.044,.067,iron);
 F.b(0,.658,-.145,w-.135,.955,.371,steelBlue);
 if(striped){
    for(let k=0;k<7;k++)F.b(w*(k-3)*.13,.664,.053,.131*w,.793,.054,k%2?yellow:'#1966ad');
    if(hood)flatAwning(F,w-.071,hood===2?.321:.698,i,true);
    else fabric(F,w-.081,.513+R()*.406);
 }else{
    print(F,'彩绘挡板'+i%3,0,.641,.063,w-.244,.882,'#e3b388',comic,164,false);
    flatAwning(F,w-.012,eaves?1.354+R()*.384:name?.636:.675+R()*.54,i,eaves)
 }
 bar(F,0,1.117,-.177,w-.132,.074,.933,alloy);
 F.b(0,1.046,.273,w-.136,.047,.047,'#525457');
 for(let a of [-1,1])F.link([a*w*.337,.814,.042],[a*w*.337,1.092,.271],.014,iron,5);
 const shut=quiet||name==='上海特色鸡柳'||(!name&&i%9===5&&striped);
 if(shut){
   const part=name==='上海特色鸡柳';
   shutter(F,0,.031,part?1.873:1.719,w-.224,part?.806:1.114);
   if(part){
     F.b(0,1.32,-.191,w-.23,.327,.054,graphite);
     F.b(0,1.89,.114,.38,.164,.019,'#b84737');
     for(let i=-2;i<=2;i++)F.b(i*.062,1.888,.127,.028,.067,.013,'#ded2b2')
   }
   if(i%3&&!part)F.b(.056,1.573,.091,.168,.069,.041,'#844433');
   return
 }
 if(striped&&name&&serviceWindow(F,w,d,name))return;
 if(i%5===2)shutter(F,0,.04,2.138,w-.251,.395);
 F.b(0,1.581,-d+.102,w-.16,1.66,.056,i%2?'#635652':'#887358');
 F.b(0,1.219,-d+.288,w-.223,.056,.372,tin);
 F.b(0,1.067,-d+.238,w-.239,.211,.171,'#554940');
 if(i%3!==2)print(F,'摊位菜单'+i%4,0,1.897,-d+.139,w*.699,.712,['#922c1d','#946437','#b73123','#2a5658'][i%4],bowls(4),119);
 if(i%2===1){
    const P=F.sub(w*.334,.076);
    P.b(0,1.71,0,w*.214,1.092,.052,'#353230');
    print(P,'彩色点单牌',0,1.717,.029,w*.198,1.049,scarlet,menu,177)
 }
 lampLine(F,0,2.284,-.084,w*.771);
 const left=-w*.251;
 if(i%4===1){
    steam(F,left,1.165,-.121,3,.198,true);steam(F,left+.521,1.165,-.109,1,.209);
    bottles(F,.281,1.171,-.147,4,.967)
 }else if(i%4===2){
    F.disc(-.262,1.216,-.229,.342,.348,.111,iron,20);
    F.disc(-.262,1.278,-.229,.312,.312,.021,'#dbac66',20);
    F.b(-.255,1.309,-.198,.528,.026,.029,'#925937',.58);
    bottles(F,left,1.169,-.207,3);
    steam(F,.363,1.161,-.157,2,.193)
 }else{
   for(let j=0;j<3;j++)tray(F,w*(j*.178-.227),1.169,-.164,w*.167,.398,i+j);
   if(i%3===1)steam(F,w*.338,1.167,-.301,2,.147);else bottles(F,w*.276,1.168,-.193,3,.891);
   for(let a of [-1,1])F.b(-w*.041+a*w*.279,1.433,.113,.026,.535,.026,tin);
   bar(F,-w*.041,1.696,-.093,w*.576,.032,.449,tin)
 }
 if(i%3===0){
    F.b(-w*.356,1.354,.116,.297,.353,.059,'#342b22');
    setType(F,'点餐',-w*.356,1.39,.151,.269,.12,'#b6251e',warm,'SimHei',78,false)
 }
}
function bank(data,block,row,start,a,width,n,depth,style,titles={},offset=0){
 const F=frame(...start,a,block);
 const rowData={row,start,a,width,n,depth,style,titles};
 if(row===returnRow){
    // A real break, with a folded hose, separates 地瓜坊 from 一品串串香.
    const widths=[2.67,2.71,2.58,2.54,2.64,2.57,2.79,2.81,2.96];
    let u=0;
    rowData.spans=widths.map((w,i)=>{
       if(i===7)u+=.73;
       const pos=u+w/2;u+=w;return [pos,w]
    });
    if(Math.abs(width-u)>.001)throw Error('South pitch '+u);
    F.block(9.25,-depth/2+.048,18.5,depth+.101);
    F.block(22.115,-depth/2+.048,5.77,depth+.101)
 }else F.block(width/2,-depth/2+.048,width,depth+.101);
 data.street.kiosks.push(rowData);
 group('北门小吃街／'+row);
 for(let i=0;i<n;i++){
    if(data.editable)group('北门小吃街／'+row+'／'+String(i+1).padStart(2,'0')+' '+(titles[i]||'摊位'));
    const [u,w]=pitch(rowData,i),X=F.sub(u,0);
    if(row===returnRow&&i>=n-2){
      endBooth(X,w,depth,i===n-1)
    }else if(row==='冰糖葫芦转角'){
      dualWindow(X,w,depth);
      tanghulu(X)
    }else if(style===2){
      X.b(0,1.362,-depth/2,w-.041,2.419,depth,'#424440');
      X.b(0,2.641,-depth/2,w-.021,.151,depth+.09,'#635e5b');
      X.b(0,2.58,.166,w,.061,.34,warm);
      shutter(X,0,.054,1.384,w-.12,2.249);
      X.b(0,2.189,.23,w-.046,.116,.476,'#393a36')
    }else{
      const blue=style===1||style===3||style===5||style===6;
      const hood=style===5?i<5:style===6?i===6?2:1:row==='横街内排'&&i<=10;
      foodStand(X,w,depth,blue,i+offset,titles[i]||'',style===3&&i%5===2&&!titles[i],style===4,hood)
    }
 }
 if(data.editable)group('北门小吃街／'+row);
 for(let k=0;k<Math.ceil(width/5);k++)cable(F,[k*5,2.711,-.409],[Math.min(width,k*5+5),2.676,-.449],.179,.016,iron,6);
 return F
}
function hoarding(F,w){
 const n=Math.ceil(w/4.33);
 for(let i=0;i<n;i++){
    const x=(i+.5)*w/n,W=w/n,i0=i+1;
    F.b(x,1.584,.11,W,2.881,.167,'#aeb6b7');
    F.b(x,1.553,.196,W-.094,2.187,.045,'#c7cbc9');
    F.b(x,2.894,.216,W,.114,.184,graphite);
    F.b(x,.304,.227,W,.315,.15,iron);
    F.b(x-W/2,1.573,.234,.106,2.92,.179,'#34393c');
    if(i<n-2){
       print(F,'街口板'+(i%3),x,1.651,.235,W-.407,1.887,'#e9e4d9',(g,w,h)=>{
         for(let j=0;j<4;j++){
           const c=['#C0CEC7','#bacac8','#daa195','#b65b53'][j];
           g.beginPath();g.moveTo(0,h);
           for(let k=0;k<=w+5;k+=5)g.lineTo(k,h*(.646+.067*j)+Math.sin(k*.026+i+j*.296)*13+Math.sin(k*.057)*7);
           g.lineTo(w,h);g.closePath();g.fillStyle=c;g.fill()
         }
         disc(g,'#cc6656',w*(.19+i0*.044),63,28)
       },125,false)
    }
 }
}
function bollard(F,x,z,a){
 const A=F.sub(x,z,a);
 A.b(0,.239,0,1.024,.164,.404,'#8e806b');
 for(let j=0;j<3;j++)A.b(0,.389+j*.125,0,.879,.143,.366-j*.069,j===1?'#28292b':yellow);
 A.block(0,0,1.017,.41)
}
export function stalls(data,block){
 // Independent gaps at both ends let a walker choose either frontage.
 const {west,east,north,south}=island;
 const len=south-north,w1=east-west;
 const W=bank(data,block,'巷中西窗',[west,north],-PI/2,len,6,w1,0,{5:'桥頭排骨',4:'特色炒米粉'},3);
 const A=bank(data,block,'街口西亭',[84.333,-952.087],PI/2,2.452,1,2.449,0,{},14);
 const C=bank(data,block,'街口东亭',[93.478,-955.686],-PI/2,3.118,1,2.458,0,{},5);
 bank(data,block,'横街临路排',[81.872,-954.539],PI,43.372,14,2.445,3,{},2);
 bank(data,block,'横街内排',[41.55,-958.766],0,39.639,13,2.565,3,laneSigns,5);
 bank(data,block,'横街公寓侧',[80.54,-962.55],PI,34.994,11,1.193,2);
 bank(data,block,gableRow,[97.436,-986.336],-PI/2-.0077,22.79,8,2.211,5,wallSigns,1);
 const V=bank(data,block,returnRow,[125.694,-955.817],PI-.0095,25,9,3.762,6,southSigns,19);
 const K=bank(data,block,'冰糖葫芦转角',[84.333,-958.766],PI/2,3.24,1,3.142,3,{0:'冰糖葫芦'},7);
 // Return faces are independent from the printed customer side.
 group('北门小吃街／棚背与通风口');
 returnPanels(frame(95.944,-955.724,PI,block),2.491,1,'#95938b');
 returnPanels(frame(96.012,-952.576,PI/2,block),3.136,2,'#9d9b94');
 returnPanels(frame(84.33,-954.563,PI,block),2.431,1,'#5a7196');
 returnPanels(frame(125.686,-952.036,PI/2,block),3.791,2,'#888b89');
 returnPanels(frame(east+.04,south,PI/2,block),len,6,'#5084a9');
 for(const k of [1,3,5]){
    const D=frame(east+.195,south-len*(k+.5)/6,PI/2,block);
    D.b(0,1.267,.006,.979,2.205,.091,steel);
    D.b(0,1.221,.065,.901,2.074,.06,'#deded5');
    D.g(0,1.762,.104,.749,.782,.029,'#35474d');
    D.b(-.371,1.018,.133,.035,.191,.043,graphite);
    D.b(0,2.43,.025,1.08,.112,.189,tin)
 }
 group('北门小吃街／街口零摊与公示板');
 backPanel(frame(west+w1/2,south+.096,0,block),w1-.025,true,'#dc9727');
 backPanel(frame(94.676,-952.487,0,block),2.371,false,'#b22a28');
 backPanel(frame((west+east)/2,north-.081,PI,block),east-west-.054,false,'#555257');
 // Two contrasting returns in the close portrait of the street entrance.
 fabric(A.sub(1.193,0),2.112,.527);
 fabric(C.sub(1.477,.046),2.198,.74,true);
 const Rside=A.sub(2.378,.243);
 Rside.b(0,1.535,0,.29,2.307,.301,'#97271d');
 for(let j=0;j<5;j++)Rside.b(0,2.363-j*.369,.16,.109,.077,.016,'#e29d2c');
 sandwich(A,2.326,.833,false);
 entranceProps(frame(0,0,0,block));
 hoarding(frame(38.471,-952.063,0,block),43.392);
 const S=frame(0,0,0,block);
 S.b(83.051,1.421,-952.042,2.653,2.534,.115,iron);
 streetBanner(S.sub(83.096,-951.957,.011));
 for(let [x,z,a,m] of [[82.67,-951.164,.034,0],[80.411,-951.167,.021,1],[86.987,-943.379,PI-.21,2],[84.649,-943.41,.197,3],[89.572,-943.26,-.174,3]])cart(S,x,z,a,.156,m);
 parked(S,94.313,-951.515,.026,4,.16);
 parked(S,91.622,-943.176,.136,4,.16,.831);
 parked(S,93.058,-954.819,1.865,2,.144,.893);
 parked(W,9.832,.878,-.28,1,.143,.87);
 parked(W,4.741,.833,.267,0,.143,.888);
 easel(S,east-.421,south+.785,.944,0,.143,.163);
 easel(W,8.342,.964,1.029,0,.143,.483);
 // Across the *mouths*, not in front of each shop. Preserve a walking gap.
 for(const [x,z,a] of [[99.424,-960.725,.009],[99.549,-958.266,.045],[99.687,-956.583,-.046]])
    bollard(S,x,z,PI/2+a);
 for(let j=0;j<2;j++)bollard(K,j?.513:2.957,1.681,.061*j);
 // A hose and pails sit in the break between the two raised cabins.
 V.b(18.876,1.36,-1.636,.723,2.49,.09,'#898d89');
 cable(V,[18.39,2.27,.132],[19.313,1.042,.183],.124,.029,scarlet);
 V.disc(18.781,.383,-.34,.15,.112,.315,steel,12);
 V.disc(18.963,.297,-.736,.204,.184,.291,'#7f9fac',12);
 V.b(21.272,.249,.412,4.19,.207,.822,'#877b70');
 V.b(21.272,.347,.423,4.21,.054,.842,'#b4a38a');
 V.b(20.671,.201,.971,2.773,.094,.251,'#97785b');
 V.block(21.272,.412,4.19,.81);
 cargoTrike(S.sub(92.117,-985.497,-PI/2+.092));
 // Displays on the far side of the service lane opposite the real hatch.
 easel(S,112.18,-957.159,1.354,1,.166,PI+.246);
 parked(S,110.824,-956.825,-.174,1,.156,.935);
 parked(S,117.875,-956.69,-.212,2,.158,.917);
 parked(S,121.089,-956.483,.261,1,.156,.947);
 for(let x of [41.5,62.36])parked(S,x,-964.27,0,1,.15,.87)
}

// The end of a row is visible for most of the entrance approach. Model
// the return panels, hinges, hoods and removable sign boards explicitly.
function backPanel(F,w,open,accent){
   F.b(0,1.382,.031,w,2.479,.098,'#43454a');
   print(F,'街口背板',0,.579,.084,w-.096,.736,'#bf7e51',comic,168,false);
   F.b(0,2.722,.056,w,.427,.145,accent);
   for(let a of [-1,1]){
      F.b(a*(w*.5-.038),1.484,.133,.06,2.67,.093,'#2a2c2a');
      F.b(a*(w*.5-.077),1.465,.137,.024,2.596,.039,tin)
   }
   if(open){
     flatAwning(F,w-.06,.529,31);
     F.b(0,1.572,.109,w-.141,1.203,.064,'#2e2420');
     bar(F,0,1.046,.163,w-.119,.092,.23,alloy);
     print(F,'端面菜牌',0,1.891,.148,w*.83,.547,'#ae3024',bowls(4),148);
     for(let i of [-1,1])tray(F,.214*w*i,1.102,.219,.364*w,.169,1+i);
     lampLine(F,0,2.229,.175,w*.829);
     F.b(0,2.477,.164,w-.062,.041,.101,steel)
   }else{
     shutter(F,0,.107,1.653,w-.118,1.423);
     F.b(-.186*w,1.531,.182,.649,1.027,.034,iron);
     print(F,'餐车折页',-.186*w,1.526,.208,.607,.972,'#ece0ca',menu,160,false)
   }
}
function sandwich(F,u,z,flip){
 const T=F.sub(u,z,flip?PI:0);
 T.block(0,0,.548,.352);
 for(let s of [-1,1]){
    T.b(s*.206,.829,0,.019,1.354,.025,graphite);
    T.b(s*.205,.175,0,.036,.051,.457,graphite);
 }
 T.b(0,1.052,0,.556,.967,.064,iron);
 for(let s of [0,1])print(T.sub(0,s?-.038:.038,s?PI:0),'小推牌',0,1.054,0,.526,.931,'#b63524',menu,197,false)
}
function tanghulu(F){
 F.b(0,2.764,.17,3.16,.764,.104,'#daa428');
 print(F,'冰糖葫芦',0,2.769,.228,3.07,.722,'#dca21f',title('冰糖葫芦','#fff5dd','SimHei',.609),160);
 F.b(0,2.061,.227,2.107,.454,.117,'#eed5ac');
 setType(F,'冰糖葫芦',0,2.079,.292,1.866,.329,'#f6ead3','#a21e19','SimHei',116);
 for(let i=0;i<12;i++){
   let u=(i-5.5)*.118,v=.092+R()*.12;
   F.link([u,1.126,v],[u-.07,1.904,v],.006,'#e2b762',4);
   for(let j=0;j<6;j++){
     let r=.042,k=1.326+j*.088,p=u-.021-.008*j;
     const c=j%3===0?'#a42218':'#bc2c1e';
     F.disc(p,k,v,r,r,.052,c,7);F.disc(p,k+.034,v,.019,r,.023,'#d3442c',7);
     F.disc(p-.01,k+.013,v+.039,.009,.006,.011,'#f5c08c',5)
   }
 }
}
function trim(F,w,i,style){
 // Generic food pictograms occupy faded spaces without assigning unverified
 // shop names to additional bays.
 const u=(R()-.5)*.118*w;
 if(style){
   if(i%2===0)F.b(.419*w,2.887,.127,.031,.393,.012,steel);
   else for(let j=0;j<5;j++)F.b(u+(j-2)*w*.14,2.894,.127,.056*w,.051,.011,'#e8bc72');
   return
 }
 const art=(g,W,H)=>{
   const x=W*.5,c=i%3===0?'#a72e22':'#6e3c25';
   for(let a of [-1,1]){
      fill(g,'#fbeac3',W*(a<0?.12:.686),H*.462,W*.192,3.2);
      fill(g,'#fbeac3',W*(a<0?.201:.686),H*.546,W*.112,3.2)
   }
   if(i%4===0){
     disc(g,'#ba3823',x,100,78);
     for(let j=0;j<4;j++){
        const l=(j-1.5)*23;
        dash(g,'#fff1cf',5,[x+l-16,146],[x+l+16,48]);
        for(let k=0;k<3;k++)disc(g,'#fff1cf',x+l-7+8*k,116-25*k,10)
     }
   }else if(i%4===1){
     g.fillStyle='#fff1d5';g.beginPath();g.arc(x,97,66,0,Math.PI);g.fill();
     for(let j=-1;j<=1;j++)dash(g,'#fff1d5',7,[x+j*26,79],[x-5+j*26,61],[x+3+j*26,53],[x+j*26,29]);
     fill(g,'#fff1d5',x-45,162,90,7)
   }else{
     disc(g,'#f4d79e',x,100,67);disc(g,c,x,100,60);disc(g,'#fcf1d9',x,100,44);
     for(let j=-1;j<=1;j++)dash(g,c,8,[x+j*14,126],[x+j*14+11,75])
   }
 };
 print(F,'食品图形'+i%4,0,2.804,.124,w-.053,.542,i%2?'#ce8424':'#d99421',art,124,false)
}
function entranceProps(F){
 for(let [x,z,a] of [[84.213,-951.219,1.282],[78.875,-951.28,.16]]){
   const A=F.sub(x,z,a);
   A.block(0,0,.438,.46);
   for(let j of [-1,1]){
      A.link([j*.221,.159,-.263],[j*.221,.653,.191],.012,iron,5);
      A.link([j*.221,.154,.294],[j*.221,1.09,-.216],.016,graphite,5);
   }
   A.b(0,.638,0,.465,.031,.451,'#353231');
   A.b(0,.947,-.16,.468,.245,.041,'#292625')
 }
 for(let j=0;j<3;j++){
   const A=F.sub(78.077-j*.562,-951.312);
   A.block(0,0,.54,.353);A.b(0,.188,0,.537,.062,.348,iron);
   for(let s of [-1,1]){
     A.b(0,.397,s*.168,.583,.033,.027,graphite);
     A.b(s*.266,.303,0,.027,.198,.369,graphite);
     for(let k=-4;k<=4;k++)A.b(k*.059,.289,s*.17,.021,.202,.022,graphite)
   }
 }
 // Short yellow perimeter barrier at the panel end beside the fruit tables.
 for(let j=0;j<5;j++){
   const u=71.414+j*1.155;
   F.b(u,.623,-951.128,.06,.932,.06,'#d1a122');F.b(u,.238,-951.128,.24,.186,.269,graphite);
   F.b(u,.53,-951.128,.063,.169,.063,graphite)
 }
 F.b(73.722,1.017,-951.128,4.701,.044,.049,'#d3a728');F.block(73.722,-951.128,4.731,.205)
}

// The right photograph shows two different structures opposite Gu Ming.
// The last has a full-height white door and a blue water barrel, the other
// has a half-height service shutter, no fabric and a yellow/blue plinth.
function endBooth(F,w,d,door){
 const blue='#156db1', trim='#4585ba', steelGrey='#adadb1';
 const y=door?3.011:2.928;
 F.b(0,1.461,-d*.5,w-.045,2.618,d,blue);
 F.b(0,2.768,-d*.5,w-.008,.117,d+.075,steelGrey);
 F.b(0,.206,.013,w-.083,.102,.074,'#4e5155');
 for(let a of [-1,1]){
   F.b(a*(w*.5-.064),1.439,.071,.099,2.542,.116,'#1e5e89');
   for(let i=0;i<6;i++)F.b(a*(w*.5-.067),.397+i*.428,.138,.041,.041,.014,tin)
 }
 const xs=door?[-1.053,1.018]:[-1.243,1.247];
 for(let a of xs)for(let j=0;j<6;j++){
    const v=.496+j*.409;
    F.b(a,v,.027,door?.643:.211,.387,.07,trim);
    F.b(a,v+.178,.057,door?.643:.211,.034,.024,blue)
 }
 if(door){
   returnHatch(F,w,d);
   const H=F.sub(-.14,0);
   H.b(0,1.322,.097,1.421,2.31,.177,'#d0cebf');
   H.b(0,1.274,.194,1.191,2.167,.047,'#efede7');
   H.b(0,1.823,.227,1.039,.796,.039,'#252526');
   H.b(.427,1.162,.268,.026,.178,.039,'#776b58');
   H.b(0,2.428,.226,1.589,.255,.448,'#c2bcb9');
   shutter(H,0,.307,2.349,1.436,.241);
   print(H,'驴火门贴',-.024,.762,.224,.813,.786,'#f8df68',lines(['驴肉火烧',.5,.25,.87,.25,'#752822'],['热 · 食',.5,.695,.62,.142,graphite]),162,false);
   print(H,'驴火小黄贴',1.122,1.406,.096,.691,.515,'#eecc4c',title('火 烧','#442d1a','STXingkai',.454),114,false);
   for(let j of [-1,1])H.b(0,.205,.458+j*.129,1.389,.114,.247,'#9a7b58');
   for(let j=-3;j<=3;j++)H.b(j*.166,.263,.443,.017,.006,.476,'#6c5b47');
   const x=1.654;
   F.disc(x,.505,.444,.249,.263,.631,'#1258a4',14);
   for(let h of [.223,.669,.734])F.disc(x,h,.444,.269,.268,.024,'#0a4589',14);
   F.disc(x,.856,.444,.184,.246,.107,'#2366bb',13);
   F.disc(x,.943,.444,.089,.09,.097,foam,8);
   F.block(x,.444,.48,.49)
 }else{
   const m=w-.421;
   F.b(0,1.748,.122,m,.993,.193,graphite);
   for(let j=0;j<9;j++){
     F.b((j-4)*(m/9),.762,.134,m/9,.879,.156,j%2?'#277dc4':'#e6b345')
   }
   shutter(F,0,.234,1.825,m,1.219);
   for(let s of [-1,1])F.b(s*m*.5,1.81,.233,.049,1.345,.089,steelGrey);
   F.b(0,1.214,.264,m+.095,.069,.294,'#968c78');
   F.b(0,2.477,.221,m+.103,.197,.228,'#638495');
   F.b(0,2.513,.363,m+.143,.042,.126,'#355477');
   F.b(.293,1.751,.274,.128,.068,.027,'#ba3f2e');
   F.b(-1.233,.288,.293,.106,.252,.291,'#b83726')
 }
 F.b(0,y,.042,w-.017,.641,.227,'#bd7b2e');
 for(let s of [-1,1])F.b(0,y+s*.316,.087,w-.017,.03,.273,steelGrey);
 const name=door?'驴肉火烧':'一品串串香';
 print(F,'沿路端头'+name,0,y,.169,w-.102,.616,door?'#d18b29':'#d98b22',title(name,'#f7efde','SimHei',.641,1.389),201);
 if(door){
   const G=F.sub(-w*.51-.04,.21);
   G.b(0,1.145,0,.051,1.893,.045,'#775d39');
   G.b(0,.313,0,.304,.273,.162,'#9a3d2c');
   for(let i=-3;i<=3;i++)G.b(i*.038,.264,.084,.019,.151,.014,ink)
 }
}

// Narrow unprinted side panels are visible when coming back down the
// second aisle. The return trim is bolted together, with a folded vent,
// cable, handles and rain caps rather than a full sign on the blind ends.
function returnPanels(F,w,n,c,utility=false){
 for(let j=0;j<n;j++){
   const x=(j+.5)*w/n,l=w/n-.033,G=F.sub(x,0),t=j%2?.046:.067;
   G.b(0,1.413,.012,l,2.462,.036,c);
   for(let i=0;i<6;i++){
      const y=.359+i*.411;
      G.b(0,y,.045,l-.058,.393,.053,tone(c,.94+R()*.089));
      G.b(0,y-.181,.077,l-.039,.029,.016,tone(c,.77))
   }
   G.b(0,.243,.063,l,.184,.093,'#52504e');
   for(let a of [-1,1]){
      G.b(a*l*.491,1.395,.062,.049,2.466,.109,'#6d7682');
      G.b(a*l*.486,1.337,.119,.018,2.371,.028,tin);
      for(let i=0;i<5;i++)G.b(a*l*.471,.369+i*.462,.111,.031,.032,.011,iron)
   }
   G.b(0,2.636,.05,l+.047,.147,.236,tone(c,.71));
   G.b(0,2.724,t,l+.038,.049,.235,steel);
   G.b(0,2.506,.087,l,.059,.148,'#a09886');
   if(!(j%3)){
      G.b(-.196,2.141,.113,.693,.443,.076,alloy);
      G.b(-.196,2.141,.158,.598,.389,.021,'#272c2e');
      for(let i=0;i<6;i++)G.b(-.196,2.005+i*.053,.193,.621,.027,.096,greyLouvre);
      G.b(.388,1.686,.114,.284,.44,.095,tin);
      G.b(.388,1.686,.165,.234,.392,.013,'#bfc0b9');
      G.b(.39,1.707,.179,.091,.046,.016,'#a34229');
      cable(G,[.387,1.951,.166],[.315,2.596,.138],.368,.012,iron,6)
   }else{
      let v=j%2?1.345:1.058;
      for(let a of [-1,1]){
        G.b(a*.366,1.247,.109,.033,1.922,.061,iron);
        G.b(a*.329,v,.136,.027,.316,.072,tin)
      }
   }
   if(utility&&j%3===0){
      G.b(.279,.576,.233,.436,.653,.343,'#22676c');
      G.b(.279,.908,.231,.462,.068,.401,'#195954');
      G.b(.279,.924,.362,.189,.058,.119,'#164b4b')
   }
 }
}
const greyLouvre='#969b94';
function streetBanner(G){
  G.b(0,1.516,.016,2.441,2.703,.043,'#44555a');
  print(G,'小吃街背彩',0,1.47,.042,2.426,2.494,'#434549',comic,191,false);
  G.b(0,1.447,.059,2.186,2.017,.039,'#b42c2a');
  print(G,'小吃街招商',0,1.44,.087,2.13,1.972,'#bd3030',(g,w,h)=>{
      glyph(g,'小吃街招商',w*.5,62,w*.924,32,'#fff4dc','SimHei','bold',4);
      fill(g,'#f7c097',w*.204,95,w*.582,1);
      for(let j=0;j<3;j++)disc(g,'#f1b58b',w*.416+j*w*.084,112,2.6);
      for(let i=0;i<5;i++){
         g.fillStyle=['#b12521','#df8247','#2d7a91','#edd1ac','#a52e28'][i];
         g.beginPath();g.moveTo(0,h);
         for(let x=0;x<w+4;x+=3)g.lineTo(x,142+12*i+Math.sin(x*.037+.87*i)*9);
         g.lineTo(w,h);g.fill()
      }
  },315,false);
  G.b(0,2.563,.174,1.217,.134,.437,steel);
  lampLine(G,0,2.484,.352,1.016,.113);
  for(let s of [-1,1])G.b(s*1.188,1.454,.051,.044,2.542,.057,iron)
}
