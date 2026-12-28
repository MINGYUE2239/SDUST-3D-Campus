// The structural joints of the A block follow the three reverse angles;
// the narrow TATA sign and stair entrance each share one structural bay.
// Frontage splits are image proportions within those joints.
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
 const color=['#b49456','#211e24','#c62a2b','#18573c','#221e27','#333943','#3a3b43','#e5e2db'][k];
 if(data.editable)group('北门小吃街／公寓南面／'+String(k+1).padStart(2,'0')+' '+(name||(k===7?'友客侧面':'待核门面')));
 data.street.bays.push({row:'公寓南面',name,width:w,color,xz:B.xz(0,0),a:B.a,...(k===7?{blade:'友客侧面'}:{})});
 outerBay(B,w,color,'',k,.304,false);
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
 }else if(k===1){
   box(B,'京华眼镜',0,3.6,.453,w-.129,1.095,color,(g,W,H)=>{
     disc(g,cream,.143*W,99,49,54);disc(g,'#a5a8cf',.143*W,99,39,42);
     glyph(g,'京华眼镜',W*.59,106,W*.677,103,'#f0bb37','SimHei','bold',4)
   },174);
   box(B,'眼镜侧灯箱',-1.7,1.459,.368,.801,2.171,'#444c94',(g,W,H)=>{
      disc(g,'#cecfd7',W*.5,78,W*.395);
      dash(g,'#24283a',2,[W*.16,72],[W*.478,81],[W*.836,71]);
      fill(g,cream,W*.14,139,W*.734,8)
   },137)
 }else if(k===2){
   box(B,'幸运咖',0,3.599,.461,w-.111,1.107,color,(g,W,H)=>{
     disc(g,foam,W*.144,97,51,55);
     disc(g,'#c13225',W*.144,97,32,34);
     glyph(g,'幸运咖',W*.546,102,W*.487,98,foam,'SimHei','bold',7);
     glyph(g,'咖啡',W*.879,69,W*.131,32,cream,'SimHei')
   },176);
   for(let j=0;j<3;j++)lampLine(B,(j-1)*1.342,2.914,.428,1.058,.12);
   B.b(.451,.774,.326,2.471,.86,.364,'#9d4c30');
   B.b(.451,1.21,.342,2.562,.063,.437,cream);
   bottles(B,-.125,1.249,.285,8)
 }else if(k===3){
   box(B,'啤酒绿灯箱',0,3.611,.46,w-.109,1.111,color,(g,W,H)=>{
     glyph(g,'原浆啤酒',W*.5,76,W*.727,91,foam,'SimHei','bold',5);
     glyph(g,'原浆啤酒',W*.5,76,W*.708,73,'#b42b26','SimHei','normal');
     fill(g,cream,W*.145,143,W*.71,18)
   },178);
   for(let a of [-1,1])for(let j=0;j<27;j++)B.b((j-13)*.153,3.61+a*.504,.47,.041,.036,.022,'#bde697');
   box(B,'啤酒图牌',-1.644,1.727,.342,.942,2.246,'#568746',bowls(4),133);
   for(let j=0;j<2;j++){
     const x=1.081+j*.499;
     B.disc(x,.802,.585,.226,.225,.83,tin,13);
     for(let h of [.447,.867,1.156])B.disc(x,h,.585,.235,.235,.041,steel,13)
   }
 }else if(k===4){
   box(B,'黑底芒果残字',0,3.613,.457,w-.063,1.111,'#151722',(g,W,H)=>{
     glyph(g,'芒果',W*.283,.5*H,W*.39,H*.57,foam,'SimHei','bold',4);
     for(let j=0;j<14;j++){
        const t=W*j/14;
        fill(g,['#8f365b','#373a90','#a52240','#517890'][j%4],t,3,W/14,5);
        fill(g,['#346087','#7e3355','#99456f','#77416e'][j%4],t,H-7,W/14,5)
     }
   },175);
   B.b(0,2.723,.158,w-.385,.427,.113,'#af392d')
 }
}

export function marketEntrance(data,F,w){
 // Stand under the chamfer, looking north-east. Only the entrance is
 // modelled. There is no walk-through beyond the glass lobby.
 const name='庆客隆',color='#b08643',A=F.sub(w*.497,.582),width=w*.779;
 if(data.editable)group('北门小吃街／公寓西南角／01 庆客隆');
 data.street.bays.push({row:'公寓西南角',name,width,color,xz:A.xz(0,0),a:A.a,blade:'文印、温州眼镜批发'});
 A.b(0,4.36,-.119,width,8.514,.484,'#a9765c');
 A.b(0,13.237,-.044,w*.649,14.818,.226,'#263338');
 for(let j=0;j<8;j++){
    A.g((j-3.5)*w*.076,13.712,.131,w*.076-.038,13.318,.052,j%2?'#253846':'#2d3d45');
    A.b((j-4)*w*.076,13.91,.174,.058,13.69,.059,'#18282d')
 }
 for(let j=0;j<7;j++)A.b(0,8.901+j*1.75,.194,w*.629,.048,.036,'#23353a');
 for(let j=0;j<9;j++)A.b(0,8.725+j*.122,.299,w*.662,.083,.187,'#293438');
 for(let j=-3;j<=3;j++)A.b(1.346*j,21.752,-.631,.072,1.757,.058,graphite);
 A.b(0,22.61,-.631,8.203,.063,.071,iron);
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
    glyph(g,'庆客隆生活超市',W*.505,101,W*.93,117,'#a42b27','SimHei','bold',7)
 },181,false);
 A.b(0,5.896,.152,width*.671,1.22,.164,'#172526');
 A.b(0,4.71,1.182,width*.761,.328,2.552,'#87877a');
 A.b(0,4.58,1.121,width*.744,.122,2.467,'#b1aa8e');
 for(let j=-3;j<=3;j++)lampLine(A,j*1.237,4.494,1.863,.174,.18);
 box(A,'文印入口',-2.877,3.598,.47,2.392,1.079,'#226282',title('文印',foam,'SimHei',.588),167);
 box(A,'庆客隆前眼镜',1.214,3.593,.473,5.726,1.084,'#2c2928',title('温州眼镜批发','#e9e6d8','SimHei',.563),162);
 for(let j=0;j<7;j++){
    const x=(j-3)*1.111;
    A.g(x,1.617,.262,1.071,2.731,.032,'#58554b');
    A.b(x-.541,1.617,.308,.041,2.771,.063,alloy);
    lampLine(A,x,2.994,.477,.867,.141)
 }
 for(let a of [-1,1]){
    A.b(a*.564,1.464,.423,.028,.857,.035,tin);
    A.b(a*2.223,1.6,.409,.796,1.636,.157,foam);
    for(let j=-1;j<=1;j++)A.b(a*2.223,1.633+j*.356,.496,.364,.073,.016,red)
 }
 A.b(0,.246,.373,width-.16,.153,1.356,'#b1a392');
 A.block(0,.246,width,1.12);
 // Green pop-up canopy to the left of the entrance in the reverse shot.
 const T=A.sub(-4.261,2.786,.113),b=1.315;
 for(let s of [-1,1])for(let t of [-1,1])T.b(s*b,1.278,t*b,.034,2.273,.034,tin);
 for(let i=0;i<4;i++){
    const B=T.sub(0,0,i*PI/2);
    face([B.p(-b,2.421,b),B.p(b,2.421,b),B.p(0,3.284,0)],i%2?'#559246':'#46793b');
    B.b(0,2.337,b,2*b,.177,.035,'#519143')
 }
 T.b(0,1.082,.218,2.331,.059,.811,alloy);
 for(let i=0;i<4;i++){
    const x=(i-1.5)*.526;
    T.b(x,.614,.142,.495,.873,.658,i%2?'#619a41':'#567a38');
    bottles(T,x,1.124,.339,4)
 }
 T.block(0,0,b*2,b*2)
}
