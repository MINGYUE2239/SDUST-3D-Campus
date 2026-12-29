// The structural joints of the A block follow the three reverse angles;
// the narrow TATA sign and stair entrance each share one structural bay.
// Frontage splits are image proportions within those joints.
import {field} from './market-field.js';
import {lightbox,threshold} from './market-faces.mjs';
import {diamond} from './market-strip.mjs';
import {PI,group,face} from './mesh.mjs';
import {print,fill,lines,title,glyph,disc,dash,bowls} from './market-print.mjs';
import {bottles,ac,iron,tin,alloy,steel,foam,graphite,lampLine,cable,tray} from './market-props.mjs';
const cream='#fff0d1',red='#bf2731',gold='#c8791a';
export const unitParts={
  3:[['孔酥生糕点',5.21,'#305334']],
  4:[['TATA',1.663,'#d5d4d0'],['烤鸭',2.717,'#87222b']],
  5:[['温州眼镜',4.72,'#b88446']],
  6:[['临榆炸鸡腿',2.781,'#e68c20'],['A座入口',1.549,'#e9e3d9']],
  7:[['迷尚造型',3.81,'#27272b']]
};
function box(F,key,x,y,z,w,h,c,paint,res=165,lit=true){
  F.b(x,y,z-.072,w,h,.126,c);
  print(F,key,x,y,z,w-.038,h-.033,c,paint,res,lit);
  F.b(x,y-h/2,z-.025,w+.012,.026,.077,iron)
}
function frame(F,w,c,bg=graphite){
  F.b(0,1.677,.018,w,2.839,.056,bg);
  F.b(0,3.578,.216,w-.012,1.166,.386,c);
  F.b(0,3.003,.231,w,.082,.453,iron);
  F.b(0,.274,.441,w,.065,.861,'#c9bfa9');
  for(const a of [-1,1]){
     F.b(a*(w/2-.062),1.648,.104,.125,2.89,.179,c);
     F.b(a*(w/2-.065),1.663,.205,.106,2.813,.025,tin)
  }
  lampLine(F,0,2.937,.26,Math.max(.637,w-.461),.068)
}
function bakery(F,w){
  frame(F,w,'#5e635d','#b39264');
  // 22–24 s. Three large brush characters followed by two smaller ones.
  box(F,'糕点绿灯箱',0,3.606,.449,w-.143,1.092,'#325b3a',(g,W,H)=>{
    for(const s of [0,H-7])fill(g,'#e8bd66',1,s,W,7);
    const x=W*.145;disc(g,'#dfb375',x,101,65);disc(g,'#7c422b',x,101,57);
    for(let j=-2;j<=2;j++)dash(g,'#e2b470',5,[x+j*14,137],[x+j*18-8,94],[x+j*13+4,62]);
    glyph(g,'孔酥生',W*.46,99,W*.475,107,cream,'STXingkai','bold',5);
    glyph(g,'糕点',W*.84,107,W*.215,71,cream,'SimHei','bold',5)
  },187);
  F.b(0,2.542,.164,w-.269,.631,.061,'#9a342a');
  F.b(0,2.784,.204,w-.245,.074,.058,'#ac5441');
  for(let j=0;j<14;j++)F.b((j-6.5)*.323,2.556,.202,.01,.491,.027,'#c96b57');
  F.b(.023,.713,.284,w-.284,.822,.456,'#b8925d');
  F.b(.032,.683,.512,w-.342,.586,.026,'#d9ae71');
  for(const y of [1.144,1.461,1.778]){
     F.b(.027,y,.348,w-.396,.046,.553,'#988878');
     lampLine(F,.024,y-.049,.577,w-.51,.036);
     for(let j=0;j<6;j++){
       const x=(j-2.5)*.727;
       F.b(x,y+.053,.387,.682,.055,.357,'#825932');
       for(let a=0;a<4;a++){
          const c=['#c8823b','#a76434','#d1984e','#daae60'][j%4];
          const u=x+(a-1.5)*.145;
          F.disc(u,y+.127,.403,.071,.078,.099,c,9);
          F.disc(u,y+.183,.403,.061,.069,.024,'#e3ac60',9)
       }
       F.b(x,y+.088,.623,.161,.07,.013,'#ebcd94')
     }
  }
  for(let i=-2;i<=2;i++)F.b(1.162*i,1.542,.596,.027,1.088,.041,steel);
  F.b(0,2.082,.372,w-.37,.074,.592,steel);
  lampLine(F,0,2.024,.502,4.39,.048);
  // Folded red parasol and a dark compressor on the jamb.
  for(let i=0;i<10;i++){
     const p=(j,h,r)=>F.p(-2.216+Math.cos(j*PI/5)*r,h,.83+Math.sin(j*PI/5)*r);
     face([p(i,.851,.185),p(i+1,.916,.175),p(i+1,1.987,.106),p(i,1.962,.11)],i%2?red:'#8c2f39')
  }
  F.disc(-2.216,1.129,.83,.016,.02,1.766,tin,6);
  F.disc(-2.216,.344,.83,.166,.176,.117,iron,10);
  F.block(-2.216,.83,.354,.34)
}
function tata(F,w){
  frame(F,w,'#b0b3b2');
  box(F,'TATA灰牌',0,3.616,.449,w-.043,1.063,'#e3e1db',(g,W)=>{
    glyph(g,'TATA',W*.5,73,W*.796,66,'#494441','Arial');
    for(let k=0;k<5;k++)fill(g,'#8e898a',W*(.13+.154*k),139,W*.104,11)
  });
  F.g(.11,1.612,.078,w-.467,2.471,.027,'#333c43');
  for(let j=0;j<7;j++)F.b(.096,.371+j*.102,.109-j*.007,w-.497,.054,.046,'#a6a8a3');
  box(F,'高联竖牌',-.653,1.328,.383,.611,1.942,'#212748',lines(['高',.5,.127,.617,.182],['联',.5,.371,.617,.182],['考',.5,.619,.617,.182],['研',.5,.865,.617,.182]),193);
  F.b(.575,1.651,.17,.034,2.732,.053,tin);
  print(F,'窄门小贴',.378,1.828,.215,.313,.449,'#d8d4a8',title('TATA','#922527','Arial',.16),84,false)
}
function duck(F,w){
  frame(F,w,'#ad7555','#cbb59a');
  box(F,'红底鸭档',0,3.616,.449,w-.045,1.062,'#952532',lines(['烤 鸭',.49,.42,.564,.476,cream,'STXingkai'],['烤 鸡',.5,.814,.343,.143,'#f4d0a4']),184);
  F.b(0,.692,.239,w-.483,.747,.39,'#9b3625');
  F.b(0,1.108,.278,w-.362,.114,.507,alloy);
  for(let j=-1;j<=1;j++)tray(F,.646*j,1.176,.264,.597,.33,j+1);
  for(let j=-1;j<=1;j++)F.b(.991*j,1.515,.447,.034,.73,.038,alloy);
  F.b(0,1.911,.276,w-.508,.037,.438,steel);
  for(let j=0;j<4;j++){
    const u=.491*(j-1.5);
    F.disc(u,2.862,.32,.011,.013,.251,graphite,6);
    F.disc(u,2.627,.32,.159,.157,.226,'#cf4d24',11);
    F.disc(u,2.492,.32,.107,.122,.038,'#d58f46',9);
    F.b(u,2.401,.327,.015,.169,.015,red);
    F.b(u,2.649,.477,.077,.067,.009,'#f1ad52')
  }
  bottles(F,.706,1.19,.457,3,.8)
}
function optics(F,w){
  frame(F,w,'#494a49','#8c826d');
  // A second red sign is visually above the optician. Keep both on a
  // common opening instead of manufacturing a second doorway.
  box(F,'眼镜上方旧板',-w*.307,3.6,.449,w*.372,1.065,'#a97031',(g,W,H)=>{
    for(let j=0;j<3;j++){
       fill(g,'#784127',W*j/3,0,3,H);
       fill(g,'#b15e32',W*(j+.15)/3,H*.218,W*.18,H*.57)
    }
  },137,false);
  box(F,'鸡柳大人叠牌',w*.187,3.603,.451,w*.615,1.069,'#81362c',(g,W,H)=>{
    disc(g,'#edcb8a',W*.167,98,54,66);
    disc(g,red,W*.164,91,33,43);
    glyph(g,'鸡柳大人',W*.621,77,W*.65,76,cream,'SimHei','bold',6);
    fill(g,'#d49b44',W*.381,133,W*.483,30)
  },171);
  box(F,'温州眼镜白字',0,2.722,.461,w-.124,.552,'#272223',title('温州眼镜批发','#faf5e4','SimHei',.714,1.43),136);
  for(let j=0;j<4;j++){
     const x=(j-1.5)*1.078;
     F.g(x,1.369,.098,1.041,2.083,.025,j%2?'#384950':'#4a4940');
     F.b(x-.535,1.388,.146,.029,2.09,.059,tin)
  }
  for(let s of [-1,1])F.b(.164*s,1.198,.188,.026,.655,.042,steel);
  box(F,'验光图牌',-1.653,1.177,.429,1.015,1.667,'#c3d5be',(g,W)=>{
    for(let j=0;j<40;j++){const a=j*PI/20;dash(g,'#1b3933',2,[W/2+15*Math.cos(a),81+15*Math.sin(a)],[W/2+48*Math.cos(a),81+61*Math.sin(a)])}
    glyph(g,'验 光',W/2,169,W*.656,19,graphite)
  },182,false);
  const L=F.sub(-w*.482,.856,PI/2);
  F.b(-w*.482,2.69,.779,.041,.044,1.25,iron);
  for(let s of [-1,1])box(L.sub(0,s*.061,s>0?0:PI),'折角眼镜字',0,2.437,.081,1.071,.461,'#242221',title('眼 镜','#f1d5a4','SimHei',.651),122);
  // The red-and-white grid is readable as a board, not as a price list.
  F.b(1.413,1.239,.46,1.49,1.764,.071,red);
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
     F.b(.881+j*.273,.723+i*.32,.505,.253,.297,.023,'#e5dfcc');
     F.b(.881+j*.273,.704+i*.32,.524,.146,.026,.009,'#9c6454')
  }
}

function fried(F,w){
  frame(F,w,'#e18a28','#b59c76');
  box(F,'临榆橙牌',0,3.607,.449,w-.037,1.092,'#e58822',(g,W,H)=>{
    disc(g,cream,W*.113,101,36,38);disc(g,cream,W*.145,72,11);
    glyph(g,'临榆',W*.353,104,W*.276,81,cream,'STXingkai','bold',4);
    glyph(g,'炸鸡腿',W*.751,101,W*.435,83,cream,'STXingkai','bold',5)
  },197);
  for(let j=-2;j<=2;j++){
     box(F,'临榆餐图'+j,j*.493,2.721,.316,.481,.516,j%2?'#b66b23':'#cd8027',bowls(1),91);
     F.disc(j*.493,3.024,.356,.041,.041,.041,foam,8)
  }
  F.b(0,.771,.277,w-.377,.899,.411,'#a46a31');
  F.b(0,.784,.494,w-.497,.742,.047,'#f4dfb5');lampLine(F,0,1.141,.516,w-.49,.048);
  F.b(0,1.248,.33,w-.329,.072,.502,alloy);
  for(let j=0;j<3;j++)tray(F,(j-1)*.704,1.289,.329,.643,.373,j+1);
  for(let a of [-1,1])F.b(a*(w/2-.227),1.558,.546,.037,.612,.031,steel);
  F.g(0,1.567,.557,w-.489,.537,.016,'#ad9f84');
  F.b(0,1.873,.352,w-.395,.043,.456,tin);
  for(let j=-2;j<=2;j++){
     const u=.423*j;
     F.disc(u,2.267,.237,.009,.011,.422,graphite,6);
     F.disc(u,2.091,.237,.056,.064,.128,'#a32a1e',9);
     F.disc(u,1.984,.237,.072,.146,.116,'#cf3929',12);
     F.disc(u,1.922,.237,.137,.142,.022,'#efb84b',12);
     lampLine(F,u,1.914,.234,.142,.118)
  }
  F.block(0,.424,w-.344,.355)
}
function entrance(F,w){
  frame(F,w,'#48433c','#1d2023');
  box(F,'A座入口红字',0,3.612,.449,w-.051,1.064,'#e5dfdc',lines(
     ['AB 公寓',.499,.218,.797,.159,'#7b3035'],['A座入口',.5,.574,.871,.355,'#9f2236']),184);
  F.b(0,2.733,.141,w-.183,.435,.13,'#b6974b');
  for(let j=0;j<5;j++)F.b(0,2.548+j*.083,.211,w-.218,.014,.009,'#826d42');
  // Dark recessed access behind a half-closed folding gate.
  for(let j=0;j<8;j++)F.b(-.118,.338+j*.089,.407-j*.045,w-.512,.073,.053,j%2?'#464344':'#524d4b');
  for(let j=0;j<5;j++)F.b((j+1)*.112,1.374,.36,.021,2.157,.024,graphite);
  for(let y of [.411,1.11,2.397])F.b(.341,y,.36,.6,.036,.037,'#4b4640');
  F.b(-.578,1.582,.249,.158,.246,.068,'#5c5852');
  F.b(-.579,1.63,.285,.097,.032,.015,'#588e6f');
  F.b(0,.313,.667,w-.115,.074,.298,'#6d655b')
}
function salon(F,w){
  frame(F,w,'#333438','#c0ac85');
  box(F,'造型侧楣',-1.201,3.603,.449,1.324,1.057,'#dad1bd',(g,W,H)=>{
    for(let j=0;j<3;j++){
       g.beginPath();g.arc(.5*W,103,71-j*5,1.1+.356*j,6.96-.178*j);g.strokeStyle='#272625';g.lineWidth=5;g.stroke()
    }
    fill(g,'#aa3833',W*.837,23,17,24)
  },164,false);
  box(F,'迷尚造型',.674,3.604,.449,2.407,1.059,'#252326',(g,W,H)=>{
    glyph(g,'迷 尚',W*.302,99,W*.438,98,'#dd2632','SimHei','bold',8);
    glyph(g,'造 型',W*.769,112,W*.339,64,'#da2b34','SimHei','bold',6)
  },175);
  // Mirrors and two empty chairs are shallow silhouettes behind the glass.
  for(const s of [-1,1]){
     const x=.184+s*.679;
     F.b(x,1.816,.061,.684,1.291,.047,'#807566');
     F.g(x,1.823,.093,.61,1.207,.023,'#b4b6ab');
     F.b(x,.576,.243,.576,.078,.359,iron);
     F.disc(x,.768,.252,.042,.047,.426,tin,8);
     F.b(x,.971,.248,.598,.139,.368,'#414043');
     F.b(x,1.23,.362,.584,.481,.137,'#403d3a')
  }
  F.g(.202,1.641,.446,2.441,2.638,.021,'#737570');
  for(const x of [-1.592,-1.033,1.445])F.b(x,1.677,.465,.039,2.697,.084,'#353335');
  F.b(-.262,2.497,.456,2.432,.039,.044,graphite);
  F.b(-1.244,1.476,.524,.026,.451,.028,steel);
  const P=F.sub(1.592,.651);
  for(let s of [-1,1])P.disc(0,1.696+s*.462,0,.095,.107,.096,tin,12);
  P.disc(0,1.69,0,.077,.077,.892,foam,12);
  for(let j=0;j<8;j++){
    const y=1.312+.106*j,c=j%2?red:'#384baf';
    P.link([-.074,y+.075,.039],[.071,y,.05],.027,c,6)
  }
  for(const y of [1.24,2.16])P.b(0,y,-.139,.046,.038,.356,tin);
  ac(F,1.56,.586,.306,.737,false);F.block(1.56,.519,.666,.412);
  cable(F,[1.881,2.522,.28],[1.884,.792,.598],.224,.017,foam)
}
const fit={'孔酥生糕点':bakery,TATA:tata,'烤鸭':duck,'温州眼镜':optics,'临榆炸鸡腿':fried,'A座入口':entrance,'迷尚造型':salon};
export function aBlock(data,F,start,j,w){
 const parts=unitParts[j];
 if(!parts)return false;
 let u=0;
 for(const [i,[name,width,color]] of parts.entries()){
    const G=F.sub(start+u+width*.5,0);
    if(data.editable)group('北门小吃街／公寓底商与街角／'+String(j+1).padStart(2,'0')+(parts.length===1?'':i?'B':'A')+' '+name);
    const q={row:'西列',name,width,color,xz:G.xz(0,.036),a:PI/2,structural:j};
    if(name==='温州眼镜')q.blade='鸡柳大人';
    data.street.bays.push(q);
    fit[name](G,width);
    u+=width
 }
 if(Math.abs(u-w)>.0001)throw Error('A block split '+j);
 return true
}

// Continuous turn past the short end of Youke. The frames around 55 s
// show three readable signs and the first two characters of the next.
// The public neighbourhood listing does not establish the missing text.
export function southernShop(data,B,w,k,outerBay,chain){
 const name=['','京华眼镜','幸运咖','原浆啤酒','芒果（残字）','','',''][k];
 const color=['#323d53','#dfd2bc','#e2a126','#e2d2a3','#bf1f29','#145a40','#f2efe6','#e5e2db'][k];
 const stamp=['K001','S037','S038','S039','S047','K002','K003','K004'][k];
 if(data.editable)group('北门小吃街／公寓南面／'+String(k+1).padStart(2,'0')+' '+field[stamp].name);
 data.street.bays.push({row:'公寓南面',name,width:w,color,xz:B.xz(0,0),a:B.a,...(k===7?{blade:'友客侧面'}:{})});
 if(k===7)outerBay(B,w,color,'',k,.304,false);
 else if(k!==0&&k!==6){
   threshold(B,w,{sill:.312,head:3.01,wide:k===3?1.974:1.746,frame:[null,alloy,tin,'#b6996c',red,iron][k],leaf:k===4?red:k===3?'#ae9163':steel,acrylic:k===3,door:[0,.65,.21,.49,.38,.672][k],festival:k===3||k===1,mat:k===3?'#5d786c':'#6c5541'});
   B.b(0,.239,.757,w,.175,1.228,'#978d7d')
 }
 B.b(0,.244,1.233,w,.197,.442,'#b7a698');
 B.b(0,.347,1.21,w,.029,.446,'#dbd1c6');
 if(k===7){
   box(B,'友客南面',0,3.604,.464,w-.04,1.127,'#edede3',(g,W,H)=>chain(g,W,H,'友客'),171);
   for(let i=0;i<3;i++)lampLine(B,(i-1)*1.327,2.946,.353,1.126,.064);
   B.b(0,.726,.554,w-.443,.748,.706,'#2c6f8d');
   for(let j=0;j<7;j++){
      const x=(j-3)*.525;
      B.b(x,.521,1.036,.496,.389,.409,j%2?'#815c39':'#ad774c');
      B.b(x,.559,1.246,.252,.097,.018,'#d5be98');
      tray(B,x,1.127,.548,.508,.468,j)
   }
   B.block(0,.985,w-.46,.489)
   return
 }
 const sign=(key,paint)=>lightbox(B,key,0,3.593,.457,w-.018,1.114,color,paint,188);
 if(k===0){
    B.b(0,2.266,.173,w-.018,4.019,.355,'#454b51');
    for(let a of [-1,1])B.b(a*w*.32,2.017,.364,.029,3.384,.039,iron);
    lightbox(B,'学长快修',0,4.271,.425,w-.027,.796,'#253c79',title('学长快修',foam,'SimHei',.497));
    lightbox(B,'移动侧牌',0,3.462,.428,w-.04,.832,'#248db1',lines(['中国移动',.372,.409,.541,.235],['China Mobile',.369,.693,.52,.103,foam,'Arial'],['5G',.838,.519,.228,.342,foam,'Arial']));
    for(let j=0;j<2;j++)ac(B,.505,.796+j*.864,.733,1.142,false);
    B.b(-.482,1.109,.796,.706,1.587,.565,'#55555b');
    B.g(-.48,1.234,1.091,.674,.834,.04,'#36464a');
    for(let j=0;j<2;j++)B.link([-.852+j*.691,.253,1.089],[-.852+j*.691,2.746,1.089],.022,tin,6);
    for(let a of [-1,1])face([B.p(-1.027,2.424,a>0?1.477:.343),B.p(.335,2.424,a>0?1.477:.343),B.p(-.318,2.978,.931)],'#263963');
    B.b(-.353,2.331,1.467,1.381,.171,.042,'#34528e'); B.block(0,.729,w-.042,.788);
    // Covered cases against the west corner seen from the market lane.
    for(const [i,c] of ['#16875d','#205f93','#297097','#209667','#8c729c'].entries()){
       const A=B.sub(-1.423+i*1.217,1.907+.034*i,.018*i);
       A.b(0,.542,0,1.188,.762,.643,c);A.b(0,.922,0,1.236,.089,.714,c);
       for(let t=0;t<3;t++)A.b((t-1)*.362,.736,.351,.014,.466,.012,'#8a9398');
       A.block(0,0,1.229,.713)
    }
 }else if(k===1){
   sign('好好吃粉',(g,W,H)=>{
     glyph(g,'好好吃粉',W*.333,103,W*.589,111,'#241b1d','STXingkai','bold',3);
     glyph(g,'HAO HAO CHI FEN',W*.343,177,W*.266,11,'#37322a','Arial');
     fill(g,'#45242a',W*.71,101,W*.254,48);
     glyph(g,'老长沙味道',W*.835,125,W*.229,31,'#f7ebd6','SimHei')
   });
   B.b(w*.464,1.697,.272,.336,2.538,.137,'#e9e9df');
   B.b(-w*.382,1.687,.249,.82,2.598,.178,'#f3eee2');
   ac(B,-w*.387,.743,.575,1.041,false)
 }else if(k===2){
   sign('N多寿司',(g,W)=>{
      glyph(g,'N多寿司',W*.291,95,W*.555,68,'#f7edd6','SimHei','bold',7);
      for(let i=0;i<4;i++){
        const x=W*(.617+i*.096);
        fill(g,'#883931',x-25,83,51,46);disc(g,foam,x,82,25,14);disc(g,'#db6430',x,78,15,10)
      }
   });
   B.b(w*.332,1.725,.267,.965,2.541,.109,'#ede6da');
   print(B,'寿司立牌',w*.331,1.721,.327,.945,2.493,'#e8e2cf',(g,W,H)=>{
     glyph(g,'寿司',W*.5,33,W*.709,21,graphite,'KaiTi');
     for(let i=0;i<8;i++){const x=W*(.245+.497*(i%2)),y=81+Math.floor(i/2)*28;disc(g,'#795134',x,y,15);disc(g,'#dfb574',x,y,11)}
   },233,false)
 }else if(k===3){
   sign('京华绿字',(g,W)=>{
     disc(g,'#8d3337',W*.111,91,53);disc(g,'#d8b775',W*.111,91,37);disc(g,'#923437',W*.111,91,26);
     glyph(g,'京华眼镜',W*.566,100,W*.705,106,'#257248','SimHei','bold',5)
   });
   for(let j=0;j<16;j++)B.b(-w*.489+j*.065,1.679,.263,.044,2.62,.042,j%2?'#c89d66':'#956b42')
 }else if(k===4){
   sign('西雅苏',(g,W)=>{
     disc(g,foam,W*.096,94,41);disc(g,red,W*.096,94,33);disc(g,foam,W*.096,94,17);
     glyph(g,'西雅苏',W*.332,93,W*.331,74,foam,'SimHei','bold',4);
     g.fillStyle='#e6d9ce';g.beginPath();g.roundRect(.519*W,56,.441*W,68,34);g.fill();
     glyph(g,'新疆炒米粉',W*.738,89,W*.398,42,'#682029','SimHei')
   });
   for(let a of [-1,1])B.b(a*w*.445,1.639,.269,.526,2.75,.411,red)
 }else if(k===5){
   sign('青岛原浆',(g,W)=>{
     glyph(g,'青岛原浆啤酒',W*.497,95,W*.912,105,'#ffe9c1','SimHei','bold',3);
     glyph(g,'青岛原浆啤酒',W*.497,95,W*.897,95,'#9f272a','SimHei','normal');
     for(let a of [-1,1])fill(g,cream,W*(.509+a*.244)-W*.206,164,W*.398,14)
   });
   box(B,'卤肉竖条',-w*.391,1.611,.379,.496,2.543,foam,lines(['卤',.5,.169,.798,.13,red],['肉',.5,.371,.781,.13,red]),368,false);
   bottles(B,-.531,1.177,.391,5,.892);B.b(-.34,1.146,.377,.731,.042,.294,alloy)
 }else if(k===6){
   sign('尚美',lines(['尚美',.23,.506,.393,.639,'#221d20','STXingkai'],['烫染美发沙龙',.703,.588,.526,.274,graphite,'SimHei']));
   const t=(w-1.191)/23;
   B.b(-.48,1.629,.141,w-1.086,2.684,.237,'#234e38');
   for(let j=0;j<23;j++)B.b(-.481+(j-11)*t,1.634,.273,.86*t,2.668,.047,j%2?'#206444':'#307450');
   diamond(B,-.496,1.606,.314,.317);
   for(let j=0;j<2;j++)ac(B,w*.5-.544,.774+j*.868,.471,1.036,false);
   B.block(w*.5-.537,.491,1.048,.66)
 }
}

export function marketEntrance(data,F,w){
 // Stand under the chamfer, looking north-east. Only the entrance is
 // modelled. There is no walk-through beyond the glass lobby.
 const name='庆客隆',color='#b08643',A=F.sub(w*.497,.582),width=w*.779;
 if(data.editable)group('北门小吃街／公寓西南角／01 庆客隆');
 data.street.bays.push({row:'公寓西南角',name,width,color,xz:A.xz(0,0),a:A.a,blade:'文印、温州眼镜批发'});
 A.b(0,4.36,-.119,width,8.514,.484,'#a9765c');
 // Six bays of blue glazing, four fin bands and flanking AC shelves.
 // The glazed crown overtops the neighbouring brick parapet (01:07).
 const CW=w*.497;
 A.b(0,15.528,-.016,CW,14.834,.254,'#243842');
 for(let j=0;j<6;j++){
    const x=(j-2.5)*CW/6;
    A.b(x,15.364,.131,CW/6-.06,14.527,.051,'#173248');
    for(let k=0;k<8;k++){
       const c=(j===4&&k>4)||(j===0&&k===4)||(j===1&&k===1)?'#1d6896':(k+j)%5===0?'#426579':(j+k)%2?'#335165':'#2c4051';
       A.g(x,8.867+k*1.827,.174,CW/6-.053,1.786,.027,c)
    }
 }
 for(let j=-3;j<=3;j++){
   A.b(j*CW/6,15.293,.204,.052,14.701,.067,'#697a7e');
   A.b(j*CW/6,23.325,-.017,.058,1.945,.072,alloy)
 }
 A.b(0,24.287,-.025,CW+.134,.069,.09,steel);
 for(let j=0;j<9;j++)A.b(0,7.95+j*1.828,.209,CW,.039,.071,'#718383');
 for(let i=1;i<=4;i++)for(let k=-2;k<=2;k++)A.b(0,7.829+i*3.587+.106*k,.259,CW+.011,.027,.146,'#5d727c');
 for(let a of [-1,1]){
    const R=A.sub(a*w*.384,0);
    R.b(0,14.431,-.111,w*.249,13.896,.441,'#a55543');
    for(let m=0;m<11;m++)R.b(a*(.608+m*.149),14.446,.147,.049,13.811,.094,'#bb6652');
    for(let j=0;j<4;j++){
       const B=R.sub(-a*.889,.166);
       const y=9.476+j*3.142;
       B.b(0,y,0,1.473,2.526,.104,iron);
       for(let s of [-1,1])B.g(.35*s,y,.064,.668,2.408,.029,'#44606a');
       B.b(0,y+.477,.088,1.428,.049,.043,graphite);
       B.b(0,y-1.276,.295,1.775,.142,.922,'#ded9cc');
       if(j<3)for(let k=0;k<2;k++)ac(B,k*.746-.392,y-.961,.197,.703,false);
       B.b(0,y+1.394,.24,1.728,.139,.826,'#eee2d6')
    }
    for(let j=0;j<5;j++)R.b(0,8.213+j*3.111,.197,w*.238,.126,.12,'#c27b6d')
 }
 for(let s of [-1,1]){
    const x=s*width*.421;
    A.b(x,3.896,.114,width*.158,7.493,.474,'#a47d6c');
    for(let i=0;i<12;i++)A.b(x,.351+i*.599,.358,width*.155,.015,.007,'#745946');
    A.b(x,3.856,.36,.021,7.15,.009,'#77544a')
 }
 // Gold ribs behind the red upper lettering.
 A.b(0,7.462,.29,width,1.78,.304,'#714627');
 for(let j=0;j<91;j++)A.b(width*((j+.5)/91-.5),7.454,.503,.074,1.73,.147,'#d6aa58');
 print(A,'庆客隆竖条',0,7.451,.582,width-.143,1.631,'#bd8f4d',(g,W,H)=>{
    for(let j=0;j<90;j++){
       fill(g,'#704227',j*W/90,0,W/232,H);fill(g,'#ddac54',j*W/90+2,0,2,H)
    }
    glyph(g,'庆客隆生活超市',W*.533,101,W*.881,133,'#c12039','SimHei','bold',7);
    disc(g,'#345e91',W*.042,83,29,42);fill(g,'#dfc158',W*.023,104,W*.039,23)
 },181,false);
 A.b(0,5.896,.152,width*.671,1.22,.164,'#172526');
 A.b(0,4.71,1.182,width*.761,.328,2.552,'#87877a');
 A.b(0,4.58,1.121,width*.744,.122,2.467,'#b1aa8e');
 for(let j=-3;j<=3;j++)lampLine(A,j*1.237,4.494,1.863,.174,.18);
 for(let s of [-1,1]){
    const u=s*3.213;
    A.g(u,5.843,.324,1.555,1.538,.123,'#3c4a4e');
    A.b(u,5.689,.411,.063,1.489,.062,iron);
 }
 for(let j=-8;j<=8;j++)A.b(j*.503,5.178,2.364,.029,.649,.029,alloy);
 A.b(0,5.514,2.364,8.229,.045,.049,tin);
 box(A,'快印楼上',-3.901,5.677,1.183,1.337,1.842,'#f2eee5',lines(
     ['图',.293,.207,.316,.238,red],['文',.293,.489,.316,.238,red],['快',.71,.195,.334,.249,red],['印',.71,.516,.334,.248,red]),246,false);
 // The top school-side sign is separate from the current red lower shop.
 box(A,'前好想来',0,3.59,.593,7.993,1.224,'#bc1823',(g,W,H)=>{
   disc(g,cream,W*.14,119,58,53);
   for(let a of [-1,1]){disc(g,cream,W*.14+a*23,67,18,38);disc(g,'#7b2c29',W*.14+a*18,113,7,9)}
   glyph(g,'好想来',W*.486,99,W*.503,116,cream,'SimHei');
   glyph(g,'品牌',W*.842,67,W*.152,49,cream);glyph(g,'零食',W*.842,131,W*.152,51,cream)
 },179);
 for(let j=0;j<34;j++){
    const A0=(j-16.5)*.089;
    A.b(A0,1.636,.58+.023*(j%2),.084,2.714,.051,['#d09c49','#cf8d32','#b67e38'][j%3]);
 }
 for(let [i,s] of ['煎饼果子','煎饼果子','凉菜熟食','特色拌鸡架'].entries()){
    const u=[-3.393,-2.311,2.31,3.401][i];
    box(A,'庆客柱牌'+i,u,1.683,.567,1.028,2.596,'#eae6de',(g,W,H)=>{
      for(let j=0;j<s.length;j++)glyph(g,s[j],W*.5,14+(j+.5)*171/s.length,W*.69,130/s.length,red,'SimHei')
    },278,false)
 }
 box(A,'超市眼镜竖牌',4.871,2.907,.542,1.801,3.459,'#e7b41f',lines(['温 州',.5,.174,.811,.167,red],['眼 镜',.5,.443,.83,.169,graphite],['批 发',.5,.676,.811,.163,graphite]),326);
 box(A,'文印入口',-4.966,2.682,.565,1.504,3.138,'#e6e3dc',lines(['图文',.5,.246,.837,.156,red],['快印',.5,.491,.822,.157,red]),261);
 ac(A,4.846,.758,.866,1.189,false);
 for(let j=0;j<5;j++){
   const B=A.sub((j-2)*1.628,2.6);
   B.b(0,.223,0,.461,.157,.39,'#2468ab');B.b(0,.439,0,.204,.382,.218,'#2984c5');
   B.b(0,.521,0,.223,.073,.238,'#c3d5e1');
   if(j<4)B.link([.113,.511,0],[1.524,.511,0],.031,j%2?graphite:'#c99b16',6);
 }
 A.b(0,.246,.373,width-.16,.153,1.356,'#b1a392');
 A.block(0,.246,width,1.12);
 // Shallow blue/yellow metal print booth against the west corner.
 const T=A.sub(-6.978,1.227,.038);
 T.b(0,1.432,0,2.223,2.535,1.483,'#21608a');
 T.b(0,2.782,-.066,2.342,.169,1.664,'#4a5554');
 T.g(0,1.849,.75,1.984,.948,.043,'#465257');
 for(let j of [-1,0,1])T.b(j*.921,1.826,.782,.038,.975,.064,alloy);
 for(let j=-4;j<=4;j++)T.b(j*.22,.724,.764,.219,1.118,.056,j%2?'#dda924':'#25749e');
 T.block(0,0,2.227,1.486)
}
