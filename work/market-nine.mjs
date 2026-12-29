// The two sides of the July turn. Only visible inscriptions are counted.
// A screen hiding a long shed is not a sequence of independent shops.
import {group,PI,face,texture} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {print,glyph,fill,dash,disc,lines} from './market-print.mjs';
import {relief} from './market-letters.mjs';
import {cable,lampLine,foam,graphite,iron,tin,alloy,steel} from './market-props.mjs';

const nineRow='九号楼南面',sheds='八九号楼连棚';
const porcelain='#ecebe5',burgundy='#8e162c',red='#b91c31',sage='#d5d9c9',darkGreen='#18463a';
const atlasSign=(F,key,u,y,z,w,h,bg,fn,size=224)=>print(F,key,u,y,z,w,h,bg,fn,size);
function mount(data,F,row,i,width,color,name='',kind='固定门面'){
 if(data.editable)group('北门小吃街／'+row+'／'+String(i+1).padStart(2,'0')+' '+(name||'待核门面'));
 data.street.bays.push({row,name,xz:F.xz(0,0),width,a:F.a,color,kind})
}
function badge(g,x,y,r,col){
 disc(g,'#ffffff',x,y,r);
 disc(g,col,x,y,r*.938);
 disc(g,'#faf9eb',x,y,r*.563);
 glyph(g,'9',x,y,r*.76,r*.926,col,'Arial');
 disc(g,'#ffffff92',x-r*.413,y-r*.563,r*.212,r*.118)
}
function bluePanel(g,w,h){
 const grad=g.createLinearGradient(0,0,0,h);
 for(const [p,col] of [[0,'#273c78'],[.254,'#303a75'],[.533,'#414675'],[.827,'#ba9c7e'],[1,'#e6ae55']])grad.addColorStop(p,col);
 fill(g,grad,0,0,w,h);
 for(let i=0;i<7;i++)dash(g,'#ffffff1a',1,[-9,12+2.11*i],[w,1+2.62*i]);
 badge(g,w*.674,99,10.3,'#b3621e');
 glyph(g,'24',w*.815,10,w*.214,10,porcelain,'Arial');
 glyph(g,'九',w*.452,42,w*.633,35.55,porcelain,'Microsoft YaHei','bold',5);
 glyph(g,'号',w*.515,98,w*.62,35.18,porcelain,'Microsoft YaHei','bold',5);
 glyph(g,'台球  棋牌',w/2,142,w*.914,13,porcelain);
 glyph(g,'水吧',w/2,165,w*.396,12.17,porcelain);
 for(let i=0;i<3;i++)fill(g,'#794639',w*(.153+i*.253),189,w*.173,2);
}
function nineSign(F,W){
 // The bracket faces back along the west wall. A separate open red
 // vertical stack hangs around the corner, toward the south-west.
 const side=F.sub(.007,-1.053,-PI/2);
 for(let s of [-1,1]){
  side.b(.683*s,8.524,.192,.077,3.531,.366,iron);
  side.b(0,8.491+s*1.643,.253,1.776,.062,.433,steel)
 }
 side.b(0,8.5,.452,1.839,3.767,.234,'#394164');
 atlasSign(side,'九号／西墙蓝金',0,8.5,.578,1.807,3.735,'#383f6d',bluePanel,792);
 for(let s of [-1,1])side.b(s*.916,8.499,.551,.027,3.793,.141,steel);
 const blade=F.sub(-.091,.529,-.974);
 for(let k of [-1,1])blade.b(k*.284,5.316,.07,.041,3.161,.09,steel);
 for(let [j,ch] of Array.from('烧烤广场').entries()){
   const y=6.414-.719*j;
   blade.b(0,y,.121,.642,.056,.061,iron);
   // White channel stock is visible beyond the crimson acrylic caps.
   relief(blade,ch,0,y,.157,.903,.723,.086,{color:'#faf2de',side:'#9b9393'});
   relief(blade,ch,0,y,.247,.783,.593,.023,{color:'#f12d44',side:'#8a142b'})
 }
 blade.b(0,3.391,.173,.693,1.156,.234,darkGreen);
 atlasSign(blade,'九号／绿灯箱',0,3.39,.307,.655,1.121,darkGreen,(g,w,h)=>{
   glyph(g,'台球',w/2,37,w*.85,36,porcelain);glyph(g,'棋牌',w/2,94,w*.85,36,porcelain);
   fill(g,porcelain,4,135,w-8,57);badge(g,w/2,162,23,darkGreen)
 });
 const post=F.sub(-.317,-.006,-.948);
 post.b(0,1.529,.091,.716,2.694,.21,darkGreen);
 atlasSign(post,'九号／下竖牌',0,1.53,.211,.665,2.662,darkGreen,(g,w)=>{
   for(let [j,ch] of Array.from('台球棋牌').entries())glyph(g,ch,w/2,24+36*j,w*.68,28);
   dash(g,porcelain,5,[w*.88,164],[w*.178,164],[w*.434,157])
 },394);
 const c=W/2;
 F.b(c,4.987,.323,W-.155,1.362,.322,'#27202b');
 F.b(c,4.226,.326,W,.146,.63,'#928c86');
 atlasSign(F,'九号／南一层上牌',c,4.986,.494,W-.281,1.287,'#291f2c',(g,w,h)=>{
   badge(g,.093*w,105,52,'#983e49');
   glyph(g,'九号',w*.272,101,w*.227,93,'#ea7d87');
   glyph(g,'台球棋牌',w*.672,103,w*.512,95,'#ead9cf')
 });
 atlasSign(F,'九号／南下牌',c,3.511,.443,W-.145,1.253,darkGreen,(g,w,h)=>{
   badge(g,.107*w,96,63,'#276b55');
   glyph(g,'九号台球棋牌',w*.571,83,w*.765,94,'#dfe8d2');
   fill(g,'#d2daca',w*.555,154,w*.394,34)
 });
 // A solid return before the recessed glass lobby and a pair of
 // projecting equipment towers. The little posters omit the small print.
 F.b(W*.212,1.488,.239,W*.422,2.702,.215,'#80584e');
 for(let k=0;k<12;k++)F.b(W*.212,.253+.214*k,.351,W*.416,.009,.016,'#61433f');
 for(let k=0;k<3;k++){
   const x=W*(.085+.131*k);
   F.b(x,1.707,.382,W*.122,1.22,.045,'#e2dfda');
   print(F,'九号／贴画'+k,x,1.707,.41,W*.114,1.175,'#465b8a',(g,w,h)=>{
    const bg=[['#442836','#772745','#a74835'],['#223333','#446758','#947854'],['#354d68','#4b5670','#7e766c']][k];
    for(let i=0;i<3;i++)fill(g,bg[i],4,5+i*63,w-8,62);
    for(let i=0;i<8;i++)disc(g,'#dbcca429',w*(.28+.286*(i%3)),46+i*17,11);
    for(let j=0;j<7;j++)fill(g,'#d9d8b8',w*.14,18+j*19,w*(.7-(j%2)*.2),2)
   },134,false)
 }
 for(let u of [W*.509,W*.884]){
   F.b(u,1.41,.411,.583,2.532,.76,'#adaeae');F.block(u,.395,.581,.78);
   F.b(u,1.471,.821,.474,1.932,.076,'#252b2b');
   for(let j=0;j<4;j++)F.b(u,2.514+.066*j,.827,.462,.031,.053,iron);
   for(let s of [-1,1])F.b(u+.267*s,1.419,.815,.038,2.435,.082,steel);
   F.b(u,.228,.531,.678,.117,.908,'#cbc6b9')
 }
 const d=F.sub(W*.66,.339);
 for(let s of [-1,1]){
   d.b(s*.088,1.36,.046,.032,.854,.046,steel);
   for(let y of [.989,1.689])d.b(s*.088,y,0,.037,.032,.087,tin);
 }
 F.b(c,2.787,.454,W,.095,.827,iron);
 lampLine(F,W*.663,2.712,.746,1.513);
}
export const signWidths=[.111,.095,.072,.055,.082,.108,.072,.106,.069,.079,.084,.067];
export const plates=['#1c4639','#27232a','#9e2531','#ab8b69','#cec6b3','#aa9670','#736548','#4e3534','#ae7a58','#81625c','#686569','#777372'];
export function southNine(F,L,data,lower){
 let edge=0;
 for(let [k,r] of signWidths.entries()){
   const w=k===signWidths.length-1?L-edge:L*r,c=plates[k],A=F.sub(edge,0),u=w*.5;
   mount(data,A.sub(u,0),nineRow,k,w,c,k===0?'九号台球棋牌':'');
   lower(A,u,w,c,k===3||k===7||k===10);
   if(k===0)nineSign(A,w);
   else{
     A.b(u,4.953,.316,w-.096,1.341,.312,c);
     for(let j of [-1,1])A.b(.5*w+j*(u-.109),4.804,.506,.035,1.484,.032,tin);
     for(let j=0;j<3;j++)A.b(u,4.38+j*.534,.509,w-.248,.023,.027,'#c6b8a2');
     if(k<6){
       const sign=A.sub(.79,1.35,-1.136);
       sign.block(0,0,.943,.369);
       sign.b(0,1.288,0,.963,2.225,.211,steel);
       for(let a of [-1,1]){
          sign.b(0,1.303,.111*a,.867,2.147,.025,['', '#302f31','#aa2c37','#a03b40','#bd8f59','#a14638'][k]);
          for(let j=0;j<4;j++)sign.b(0,.88+j*.135,.134*a,.64-(j%2)*.147,.033,.02,foam)
       }
       sign.b(0,.203,0,1.08,.113,.362,iron)
     }
   }
   edge+=w
 }
 if(data.editable)group('北门小吃街／九号楼街口')
}

const cloth='北街 · 折痕围布',offWhite='#d4d0c4';
function screenPrint(){
 // Wrinkles, folded hems and hazy silhouettes seen through a PVC drop.
 const R=seeded(20260701);
 texture(cloth,1024,512,(g,w,h)=>{
   const wash=g.createLinearGradient(0,0,0,h);
   for(let [i,c] of [[0,'#665f58'],[.247,'#998f83'],[.75,'#756f67'],[1,'#53524f']])wash.addColorStop(i,c);
   fill(g,wash,0,0,w,h);
   for(let x=0;x<w;x+=12+R()*47)fill(g,'#eadbce1a',x,5+10*R(),7+43*R(),h*R());
   for(let i=0;i<337;i++){
     let x=w*R(),y=h*R(),t=x-9+R()*18;
     dash(g,i%2?'#201c1a1b':'#f3dbc81a',R()*2.4,[x,y],[t,y+h*.19],[x+R()*13,y+h*.53])
   }
   for(let i=0;i<=48;i++)dash(g,i%2?'#21201d36':'#ffe0ca48',R()*5.7,[21*i,512],[21*i+17,470-R()*48],[21*i+32*R(),391-R()*117]);
   for(let x of [0,8,1014,1022])dash(g,'#cdc3b7',3,[x,0],[x,h]);
   for(let i=0;i<3;i++)fill(g,'#e8ddd13b',0,488+i*6,w,3)
 })
}
function rainCover(F,w,len,side){
 const edge=w*side*.5,inside=-edge;
 F.b(0,.188,-len/2,w,.083,len,'#86827a');
 F.b(0,.22,0,w,.121,.224,'#54504c');
 F.b(0,.294,.076,w,.023,.132,'#b8b3ac');
 F.b(edge,.334,-len/2,.249,.345,len,'#a09a91');
 F.paving(0,-len*.5,w-.14,len-.164,.238,'#9e9282','石板',2.259);
 for(let s of [-1,1]){
   const strip=(x,y)=>[F.p(s*x,y,.17),F.p(s*x,y,-len)];
   const [p,q]=strip(w/2+.137,3.272),[r,t]=strip(0,3.87);
   face([p,q,t,r],s===1?'#e1dbcd':'#d7cfc3',null,null,s<0,[.86,.8,.976,1]);
   face([p,q,t,r],'#9d9284',null,null,s>0);
   F.b(s*w/2,3.121,-len/2,.146,.344,len+.144,offWhite);
   F.b(s*w/2,2.962,-len/2,.197,.043,len+.171,alloy)
 }
 F.b(0,3.142,.096,w+.164,.459,.236,'#c7c5bd');
 for(let y of [2.898,3.382])F.b(0,y,.241,w+.262,.049,.067,tin);
 face([F.p(-w*.5,3.349,.056),F.p(w*.5,3.349,.056),F.p(0,3.861,.056)],'#dad4c8');
 F.b(0,3.878,-len/2,.114,.076,len+.346,steel);
 const n=7,pitch=len/n;
 // Translucent side curtain on the aisle, visible seams at each upright.
 const T=F.sub(edge,0,side*PI/2);
 T.block(side*len/2,0,len,.213);
 F.block(0,-len+.202,w,.271);
 F.b(0,1.614,-len+.237,w,2.917,.153,'#afa698');
 for(let j=0;j<=n;j++){
    const z=-pitch*j;
    for(let s of [-1,1]){
       const u=s*w/2;
       F.b(u,1.762,z,.138,3.141,.14,porcelain);
       F.b(u,.31,z,.214,.169,.251,tin);
       if(!j||s!==side)F.block(u,z,.183,.188);
       F.link([u,3.292,z],[0,3.87,z],.046,steel,6);
       F.link([u,2.48,z],[u*.86,3.061,z],.032,tin,5);
    }
    F.b(0,3.081,z,w,.146,.125,steel);
    if(j===n)break;
    const x=side*(j+.5)*pitch;
    T.b(x,1.697,.004,pitch-.093,2.61,.05,'#878075');
    T.plane(x,1.655,.036,pitch-.135,2.632,cloth,'#fbfaf5');
    T.sub(x,-.038,PI).plane(0,1.655,0,pitch-.135,2.632,cloth,'#d6cab9');
    for(let s of [-1,1]){
      const b=x+s*pitch*.393;
      T.b(b,.514,.16,.365,.198,.352,'#b6aea0',.049*s);
      T.link([b,.551,.159],[b+.18*s,1.437,.045],.014,iron,5)
    }
    if(j%2===0)lampLine(F,0,3.001,z-.127,1.123);
    F.b(inside*.68,1.548,z-pitch/2,.058,2.543,pitch-.166,'#b7b9b0');
    F.block(inside*.68,z-pitch/2,.088,pitch-.131);
    for(let y of [.346,1.122,2.831])F.b(inside*.68,y,z-pitch/2,.118,.051,pitch-.164,tin);
    // A working surface with a low rail, one uninterrupted opening.
    F.b(inside*.578,.643,z-pitch*.54,.624,.874,pitch*.862,'#757775');
    F.b(inside*.578,1.105,z-pitch*.54,.68,.064,pitch*.884,'#aeafaa');
    F.block(inside*.578,z-pitch*.54,.643,pitch*.864)
 }
 for(let s of [-1,1])F.b(s*(w/2-.072),1.807,.078,.184,3.287,.169,porcelain);
 // The door faces are set back under the eave.
 for(let j=1;j<=4;j++){
    const u=-w/2+j*w/5;
    F.b(u,3.687,.108,.031,1.41,.031,steel);
    F.link([u,4.337,.082],[u,3.504,-1.15],.021,tin,6);
    F.b(u,4.369,.073,.193,.079,.19,iron);
 }
 for(let y of [3.281,4.044,4.388])F.b(0,y,.102,w,.043,.041,steel)
}
function letters(A,run,x0,y,step,w,h){
 for(let [i,ch] of Array.from(run).entries()){
   const x=x0+step*i;
   relief(A,ch,x,y,.153,w+.078,h+.062,.107,{color:porcelain,side:'#bbb7b0',unlit:true});
   relief(A,ch,x,y,.265,w,h,.045,{color:red,side:burgundy});
 }
}
function frontShade(data,G,i,x,z,w,d){
 const F=G.sub(x,z);
 mount(data,F,sheds,i,w,'#cfcbc2',i?'人间烟火 烧烤':'烧烤广场','连棚');
 rainCover(F,w,d,i?-1:1);
 if(!i){
    letters(F,'烧烤广场',-.658,3.777,1.134,.882,.899);
    F.b(-2.211,.982,.184,3.739,1.6,.096,'#81868b');F.block(-2.211,.18,3.739,.13);
    print(F,'西棚／出入口挡板',-2.211,.982,.242,3.69,1.535,'#839ca2',(g,w,h)=>{
      fill(g,'#a8b1a1',0,0,w,81);
      for(let j=0;j<4;j++){
        disc(g,'#bfc990',w*(j+.5)/4,36,26,32);dash(g,'#4d655d',5,[w*(j+.5)/4-8,51],[w*(j+.5)/4,24],[w*(j+.5)/4+11,54])
      }
      fill(g,'#6695a5',0,81,w,113);
      for(let j=0;j<2;j++)for(let k=0;k<14;k++)fill(g,j?'#9c4448':'#a3515a',w*.061+k*w*.063,107+39*j,19,17)
    },171,false)
 }else{
    letters(F,'人间烟火',-2.965,3.832,1.073,.868,.941);
    letters(F,'烧烤',1.846,3.827,1.021,.792,.858);
    // Two smaller, staggered characters between the large words. Their
     // tentative reading is recorded separately from the stable shop ID.
     letters(F,'淄',.614,4.129,.7,.484,.485);
     letters(F,'博',1.188,3.548,.7,.471,.484);
    for(let u of [.744,1.122])F.b(u,3.845,.173,.041,.833,.051,steel);
    F.b(.982,3.794,.115,.586,.045,.047,steel);
    F.b(3.622,1.533,-.418,.244,2.819,.462,'#365043');
    for(let k=0;k<3;k++)F.b(3.622,.65+.519*k,-.166,.216,.021,.048,steel);
    F.block(3.622,-.418,.243,.462)
 }
 return F
}
function waterBlock(A,x,z){
 // Segmented red/white water-filled barriers. Wide feet and hand slots.
 const F=A.sub(x,z);
 F.block(0,0,.848,.36);
 F.b(0,.24,0,.834,.167,.448,'#aa4237');
 for(let s of [-1,1]){
   F.b(.352*s,.506,0,.107,.46,.212,'#bf493e');
   F.b(.321*s,.19,0,.135,.084,.459,'#822d25')
 }
 F.b(0,.464,0,.796,.244,.211,'#dfd9cf');
 F.b(0,.644,0,.814,.141,.199,'#ab382c');
 F.b(0,.746,.002,.763,.059,.158,'#bd4339');
 F.b(0,.732,.092,.236,.02,.017,'#752b25');
 F.disc(.281,.799,.003,.052,.052,.046,'#993832',9)
}
function catenary(F,W){
 const steps=20;
 for(let s of [-1,1]){
   let x=s*W/2;
   F.b(x,4.245,0,.097,2.577,.099,steel);
   F.link([x,3.683,0],[x-s*.922,5.327,0],.032,tin,6);
   F.link([x,3.752,0],[x+s*2.464,4.485,0],.025,steel,5)
 }
 const p=(j,h)=>{const t=2*j/steps-1;return [W*t/2,4.734+1.921*(1-t*t)+h,0]};
 for(let j=0;j<steps;j++){
    for(let h of [0,.523])F.link(p(j,h),p(j+1,h),.031,iron,6);
    F.link(p(j,0),p(j,.523),.019,tin,5);
    F.link(p(j,0),p(j+1,.523),.012,tin,5);
    F.link(p(j,.523),p(j+1,0),.012,tin,5);
    for(let h of [.173,.343])F.link(p(j,h),p(j+1,h),.011,'#7a817d',4)
 }
 F.link(p(steps,0),p(steps,.523),.02,tin,5)
}
export function shedWalk(G,data){
 screenPrint();
 const west=156.48,east=166.924;
 frontShade(data,G,0,151.991,-962.328,8.978,23.764);
 frontShade(data,G,1,171.098,-963.633,8.348,24.706);
 if(data.editable)group('北门小吃街／连棚钢拱与挡墩');
 const A=G.sub((west+east)/2,-962.405),W=east-west;
 for(let u of [-1,1])A.paving(u*(W/2-.231),-11.346,.079,23.139,.166,'#b5aa8c');
 for(let j=0;j<3;j++){
    let z=-.118-j*10.228;
    catenary(A.sub(0,z),W);
    for(let i=0;i<3;i++)cable(A,[-W/2,5.567-i*.229,z],[W/2,5.429+i*.119,z+.294],i*.177+.354,.012,graphite,9);
    for(let i of [-1,1]){
       if(j>0)cable(A,[i*W/2,5.328,z+10.228],[i*W/2,5.328,z],.234,.018,iron,12);
       A.link([i*W/2,3.309,z],[i*W/2,5.384,z],.055,alloy,7);
       // The right-hand canopy sits slightly behind the west curtain.
       if(i===1)A.link([i*W/2,3.478,z],[i*W/2,3.24,z-1.239],.065,steel,7)
    }
 }
 for(let z of [1.021,-18.621])for(let i of [-1,1])for(let j=0;j<4;j++)waterBlock(A,i*(1.556+j*.94),z);
 for(let i=0;i<5;i++)A.paving(-.127,-1.123-i*4.736,.103,2.462,.167,'#b79a5e');
 for(let [i,x] of [-3.998,3.993].entries()){
   A.paving(x,-10.781,.488,21.784,.16,'#484949');
   for(let j=0;j<6;j++){
     const z=-.4-3.854*j;
     A.paving(x,z,.535,.728,.165,iron);
     for(let k=-3;k<=3;k++)A.paving(x,z+k*.092,.433,.049,.17,graphite)
   }
 }
}
