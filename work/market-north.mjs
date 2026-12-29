// The rear alley is identified by the steel stair on the right and by the
// sign that wraps around the steamed-bun kiosk on the left (35–43 seconds).
// X/Z positions, covered depth and the number of unnamed units are estimates.
import {courtUpper,courtBikes,hotel,recessed,grill,teaCorner} from './market-court-detail.mjs';
import {relief} from './market-letters.mjs';
import {westernWindow,alleyEast} from './market-alley.mjs';
import {field,fieldKey} from './market-field.js';
import {frieze,diamond} from './market-strip.mjs';
import {frame} from './site-kit.mjs';
import {PI,face,group} from './mesh.mjs';
import {rearLane} from './market-plan.js';
import {print,fill,glyph,disc,bowls,title,lines} from './market-print.mjs';
import {ac,tin,steel,alloy,iron,graphite,foam,lampLine,steam,bottles,cable,parked} from './market-props.mjs';
const amber='#b2732b',red='#ab2826',pale='#d8d5c6',blue='#286a8e',sash='#999894';
function panel(F,key,u,y,v,w,h,c,art,res=141){
 F.b(u,y,v-.099,w,h,.179,c);
 if(art)print(F,key,u,y,v,w-.044,h-.026,c,art,res);
 F.b(u,y-h/2,v-.055,w,.034,.153,iron);
 F.b(u,y+h/2,v-.06,w+.017,.037,.182,tin)
}
function module(data,F,row,i,width,name,color,extra={}){
 const code=row==='八号楼后巷'?(i<2?fieldKey('S',41+i):fieldKey('K',14+i)):
    row==='后巷西口'?(i?'S040':'K023'):row==='七号楼对面'?'S048':i<3?fieldKey('S',43+i):fieldKey('K',i+7);
 if(data.editable)group('北门小吃街／'+row+'／'+code+' '+(field[code]?.name||name||'待核门面'));
 data.street.bays.push({row,name,width,color,xz:F.xz(0,0),a:F.a,...extra})
}
function glaz(F,w,c,door=false){
 const n=Math.max(3,Math.round(w/1.108));
 F.b(0,1.399,.063,w,2.524,.126,c);
 F.b(0,.219,.199,w,.162,.492,'#979180');
 F.b(0,.305,.208,w,.038,.494,'#c4bbaa');
 let W=(w-.165)/n;
 for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*W;
    F.g(x,1.414,.152,W-.045,2.173,.047,door?['#465b60','#695947','#6a604b'][j%3]:'#36474b');
    F.b(x-W*.5,1.434,.183,.042,2.249,.054,steel);
    F.b(x,2.121,.184,W,.047,.053,steel);
    if(door)F.b(x,1.113,.187,W-.051,.047,.019,c);
    if(j===1)F.b(x+.361*W,1.328,.232,.028,.568,.052,steel)
 }
 F.b(0,2.544,.093,w,.124,.379,iron);lampLine(F,0,2.503,.232,w*.773,.071)
}
function steamWindow(F,w,side=false){
 F.b(0,1.371,.089,w,2.466,.183,'#aba9a1');
 F.b(0,1.548,.21,w-.632,1.36,.092,'#4f4942');
 for(let s of [-1,1])F.b(s*(w*.5-.391),1.612,.257,.085,1.56,.098,alloy);
 if(side){
   F.g(0,1.582,.269,w-.871,1.424,.026,'#42464a');
   F.b(0,1.932,.305,w-.763,.034,.047,tin);
   F.b(0,1.674,.287,.037,1.333,.054,steel);
   F.b(.417,.826,.316,w*.413,.087,.618,alloy);
   for(const a of [-1,1])F.b(.417+a*w*.174,.493,.521,.055,.714,.052,iron);
   F.block(.417,.431,w*.416,.459);
   return
 }
 F.b(0,.992,.41,w-.334,.132,.704,alloy);
 F.b(0,.924,.51,w-.3,.041,.564,steel);
 for(const u of [-.388,0,.388]){
   const x=u*w;F.b(x,.568,.601,.061,.806,.066,iron);
   F.b(x,.234,.587,.091,.083,.103,tin)
 }
 for(let j=-1;j<=1;j++)steam(F,j*.731,1.061,.438,j===-1?3:j===0?2:4,.321,true);
 F.block(0,.382,w-.326,.802);
 lampLine(F,0,2.317,.36,w-.704,.116)
}
function shopFridge(G,c){
 G.b(0,1.137,0,.792,1.947,.619,c);
 G.b(0,1.095,.321,.684,1.593,.064,'#484f4e');
 for(let j=0;j<5;j++){
    const y=.38+j*.274;
    G.b(0,y,.407,.654,.024,.145,steel);bottles(G,0,y+.017,.387,6,.769)
 }
 G.b(0,1.96,.328,.762,.263,.061,c);G.b(0,1.961,.37,.543,.053,.022,foam);
 G.block(0,0,.839,.914)
}
function stop(F,x,z){
 F.b(x,.279,z,1.023,.244,.379,'#77756e');
 for(let j=0;j<3;j++)F.b(x,.41+.098*j,z,1.006,.098,.375-j*.066,j===1?'#383739':'#deac3b');
 F.block(x,z,1.025,.35)
}
export function rearRow(data,block){
 group('北门小吃街／八号楼后巷');
 const {x,z,turn,depth}=rearLane,G=frame(x,z,turn,block);
 // The side road crosses at x≈163. Its clear mouth bounds the two runs.
 const widths=[5.48,6.21,5.47,5.23,6.51,7.48,6.91,8.02,8.48];
 const l=widths.reduce((s,a)=>s+a,0);
 G.b(l*.5,1.633,-depth*.5,l,3.051,depth,'#8e8d86');
 G.b(l*.5,3.236,-depth*.5,l+.13,.194,depth+.095,tin);
 G.block(l*.5,-depth*.5,l,depth);
 for(let j=0;j<Math.floor(l/1.11);j++){
    G.b(.467+j*1.11,3.343,-depth*.5,.032,.053,depth-.017,'#737974')
 }
 let cursor=0;
 const name1='济南大包',name2='悦强超市';
 for(let [j,w] of widths.entries()){
   const F=G.sub(cursor+w*.5,0),name=j===0?name1:j===1?name2:'';
   module(data,F,'八号楼后巷',j,w,name,j>1?'#e7a132':amber);
   if(j>1){westernWindow(F,w,j);cursor+=w;continue}
   const base='#da9128';
   if(!j){
      steamWindow(F,w);
      const H=G.sub(0,-depth*.5,-PI/2);
      steamWindow(H,depth,true);
      panel(H,'济南大包折角',0,2.962,.225,depth+.313,.914,'#c5852f',title(name1,foam,'SimHei',.541,1.555),163);
      G.b(-.217,1.147,.228,.17,1.957,.177,'#968476');
      for(const X of [F,H]){
        print(X,'济南大包下部',0,.641,.288,X===F?w-.18:depth-.28,.766,'#4ebbbf',frieze(0),111,false);
        panel(X,'梅干菜竖条',X===F?-w*.288:depth*.218,1.789,.425,.481,1.416,'#b72c2c',lines(...[...'梅干菜烧饼'].map((s,i)=>[s,.5,.106+i*.194,.78,.141])),264)
      }
      diamond(F,-1.98,1.65,.381,.247)
   }else{
     glaz(F,w,'#48423d',true);
     for(let k=0;k<5;k++)shopFridge(F.sub(k*.842-2.549,.692),['#b91c22','#dfdfda','#214580','#b92226','#2e6044'][k]);
     for(let j of [-1,1]){
        const B=F.sub(j*1.448,.053),s=1.39;
        face([B.p(-s,2.591,.212),B.p(s,2.591,.212),B.p(s,2.326,1.277),B.p(-s,2.326,1.277)],'#ece5de');
        B.b(0,2.242,1.273,s*2,.161,.056,'#e9ded4');
        for(const t of [-1,1])B.link([t*s,1.814,.218],[t*s,2.358,1.234],.02,tin,5)
     }
     panel(F,'老干妈小牌',w*.34,2.91,.299,1.72,.847,base,lines(['老干妈',.5,.274,.671,.322],['炒 饭',.5,.744,.591,.321]),159)
   }
   panel(F,'后巷'+name,0,2.962,.258,w-.009,.914,base,j?((g,W)=>{
       glyph(g,name,.343*W,106,.591*W,129,foam,'SimHei','bold',7);
       glyph(g,'生活用品',.754*W,77,.099*W,22,foam,'SimHei');
       glyph(g,'批发零售',.754*W,128,.099*W,22,foam,'SimHei')
   }):title(name,foam,'SimHei',.589,1.627),184);
   cursor+=w
 }
 group('北门小吃街／后巷转角与挡墩');
 for(let j of [.443,1.57,2.71,6.962])stop(G,j,2.968);
 const B=G.sub(0,-depth,-PI/2),w=4.796,h=3.825,total=w+h;
 B.b(-total/2,1.717,-3.073,total,3.149,6.146,'#9b938b');
 B.b(-total/2,3.331,-3.099,total+.048,.186,6.267,'#b1ae9c');
 B.block(-total/2,-3.069,total,6.137);
 for(const [i,name,mid,breadth,c] of [[0,'',-w-h/2,h,'#ede6d8'],[1,'益禾堂',-w/2,w,'#176249']]){
   const F=B.sub(mid,0);
   module(data,F,'后巷西口',i,breadth,name,c);
   glaz(F,breadth,i?'#d0d0c5':'#362f2f',true);
   panel(F,'后巷西头'+i,0,2.966,.266,breadth-.044,.942,c,i?((g,W,H)=>{
      disc(g,foam,W*.176,102,72);disc(g,c,W*.176,102,65);
      glyph(g,'禾',W*.177,100,63,65,foam,'STXingkai');
      glyph(g,'益禾堂',W*.494,111,W*.348,82,foam,'SimHei','bold',4);
      glyph(g,'YI HE TANG',W*.807,137,W*.222,22,foam,'Arial')
   }):((g,W)=>{
     disc(g,'#ae2420',W*.183,106,61);
     disc(g,foam,W*.18,100,42);disc(g,'#ac342e',W*.172,86,29);
     glyph(g,'沪上阿姨',.619*W,82,.546*W,78,'#49392f','SimHei','bold',6);
     glyph(g,'AUNTEA JENNY',.619*W,150,.438*W,21,'#473d37','Arial','bold',2)
   }),167);
   if(!i){
     teaCorner(F.sub(-h/2,-3.069,-PI/2));
     diamond(F,-.605,1.433,.322,.284);diamond(F,.605,1.433,.322,.284);
     for(let k=-1;k<=1;k++)lampLine(F,k*1.154,2.441,.304,.987,.058)
   }
   if(i){
      for(let j=0;j<3;j++)lampLine(F,(j-1)*1.206,2.442,.273,.991,.07);
      panel(F,'绿色取餐灯牌',-1.714,1.495,.267,.706,1.463,'#dbcf92',bowls(3),97)
   }
 }
 grillReturn(data,G,depth);
 alleyEast(data,block);
 group('北门小吃街／八号楼后巷');
 for(let j=0;j<3;j++)cable(G,[.313,3.262,-1.14-j*.149],[17.13,3.367,-.935-j*.275],.346,.013,iron)
}

// The camera pans clockwise past outdoor tables at 00:33–35. The lit
// grill faces *across* the tables, not along the red food court wall.
// An additional daytime pass resolves the prefix and the red folding canopy.
function grillReturn(data,G,d){
 const depth=8.621,start=6.137,w=9.485,north=d+depth;
 const H=G.sub(start+w*.5,-north,PI),name='烧烤大排档';
 module(data,H,'七号楼对面',0,w,name,'#8f5227',{apron:depth});
 H.b(0,1.767,-depth*.5,w,3.243,depth,'#344346');
 H.b(0,3.48,-depth*.5,w+.07,.204,depth+.207,'#7e888a');
 H.block(0,-depth*.5,w,depth);
 // Roof ribs, a slightly raised ochre fascia, individual coloured edge
 // lights and the small feet of the floodlights visible in the pan.
 for(let i=0;i<11;i++)H.b((i-5)*.869,3.601,-depth*.5,.052,.074,depth,tin);
 H.b(0,3.102,.226,w-.044,1.027,.179,'#995e2e');
 H.b(0,3.092,.358,w-.041,1.047,.049,'#a15b2b');
 relief(H,'烤德尚烧烤大排档',.139,3.123,.391,8.856,.629,.064,{color:'#f1e8de',side:'#ad7767'});
 for(let j=-23;j<=23;j++)H.b(j*.195,3.615,.388,.033,.035,.046,'#efe1c2');
 for(let j=-2;j<=2;j++){
    H.b(1.729*j,3.712,.207,.048,.229,.05,graphite);
    H.b(1.729*j,3.824,.211,.289,.203,.063,'#344041');
    H.b(1.729*j,3.828,.249,.239,.161,.017,'#c7c5bc')
 }
 grill(H,w);
 // Red tarpaulin folds over a separate truss. Keep the route along the outside.
 const canopy='#a3212b';
 for(const s of [-1,1]){
   H.b(3.488*s,1.296,2.027,.081,2.391,.081,steel);
   H.b(3.488*s,1.294,2.026,.182,2.266,.151,canopy);
   H.block(3.488*s,2.026,.186,.169);
   const span=(x,y,z)=>[H.p(-x,y,z),H.p(x,y,z)];
   face([...span(3.639,2.485,1.038),...span(3.631,2.281,1.061+s*1.058).reverse()],canopy);
   face([H.p(s*3.628,2.276,.029),H.p(s*3.628,2.492,1.045),H.p(s*3.628,2.276,2.117)],canopy)
 }
 H.b(0,2.181,2.128,7.26,.204,.027,canopy);
 for(let j=-10;j<=10;j++)H.b(j*.339,2.174,2.149,.021,.192,.018,'#92242a');
 group('北门小吃街／七号楼对面围挡');
 const length=22.656,B=G.sub(start+w+length*.5,-north+.427,PI);
 B.b(0,1.707,-(depth-.427)*.5,length,3.105,depth-.427,'#747d7b');
 B.b(0,3.303,-(depth-.427)*.5,length+.11,.124,depth-.321,'#6f7777');
 B.block(0,-(depth-.427)*.5,length,depth-.427);
 B.b(0,2.858,.114,length,.839,.221,'#526764');
 for(let j=0;j<35;j++)B.b((j-17)*.644,1.333,.024,.024,2.371,.041,'#66716f');
 for(let j of [-1,0,1]){
    const x=j*4.982+3.637;
    B.b(x,1.227,.067,1.442,2.153,.097,iron);
    B.b(x,1.252,.127,1.309,2.086,.031,'#727e79');
    B.b(x,2.373,.141,1.764,.087,.294,steel);
    B.b(x-.546,1.086,.179,.119,.042,.087,tin)
 }
 const C=B.sub(length*.5-5.404,0);
 panel(C,'牛肉板面鸡块米线',0,2.883,.389,10.677,1.017,'#ae581f',title('牛肉板面  鸡块米线',foam,'SimHei',.545,1.831),153);
 print(C,'米线彩墙',0,1.311,.248,10.629,2.148,'#5e3e39',frieze(4),122,false);
 for(let j of [-1,0,1]){
    const R=C.sub(j*3.16,.273);
    R.b(0,1.593,0,2.351,1.21,.067,iron);
    R.g(0,1.616,.054,2.279,1.076,.027,'#483638');
    R.b(0,1.429,.081,2.277,.146,.014,'#ac3328');
    R.b(0,1.587,.107,.043,1.142,.039,tin);
    R.b(0,.933,.177,2.489,.05,.401,steel)
 }
 for(let j=-4;j<=4;j++){
    const x=j*2.426;
    B.b(x,4.22,-.149,.035,1.846,.041,graphite);
    B.link([x,3.332,-1.713],[x,4.931,-.149],.025,iron,5);
    if(j<4)B.link([x,3.349,-.149],[x+2.426,5.03,-.149],.013,iron,5)
 }
 for(let y of [3.421,5.036])B.b(0,y,-.149,19.441,.034,.038,iron);
 for(let i=0;i<2;i++)parked(B,-5.31+i*.986,1.416,1.357+i*.285,(3-i)%4,.147,.905)
}

function chair(F){
 const c='#dcd9cf';
 F.b(0,.58,0,.428,.069,.426,c);
 for(let s of [-1,1])for(let t of [-1,1]){
    F.link([.203*s,.146,.207*t],[.161*s,.573,.15*t],.03,c,5)
 }
 for(let s of [-1,1])F.link([.182*s,.599,-.177],[.168*s,.969,-.246],.024,c,6);
 for(let i=-2;i<=2;i++)F.link([.055*i,.629,-.17],[.063*i,.951,-.231],.018,c,5);
 F.b(0,.972,-.244,.353,.082,.051,c);F.b(0,.651,-.191,.366,.066,.05,c)
}
function setting(F,n){
 F.b(0,.911,0,1.255,.059,.763,'#d4d2c8');
 for(let a of [-1,1]){
   for(let s of [-1,1])F.b(.475*a,.527,s*.283,.044,.717,.041,alloy);
   F.b(.481*a,.349,0,.043,.043,.589,alloy);
   chair(F.sub(a*.245,a*.76,a>0?PI+.177*n:.126*n))
 }
 if(n%2)chair(F.sub(-.951,.034,PI/2-.121));
 F.b(.313,1.012,.069,.138,.132,.161,'#b87556');
 F.b(.319,1.098,.062,.097,.047,.028,foam);
 F.block(-.107,0,n%2?2.138:1.527,1.968)
}
export function foodCourt(data,G,block){
 // 1:02:14–02:24. The salon projects into the alley right of the food-hall entrance.
 const widths=[5.36,3.861,8.952,4.997,5.014,4.676,4.539,4.918,5.073];
 const l=widths.reduce((s,w)=>s+w,0);
 if(Math.abs(l-47.39)>.005)throw Error('Court footprint drift: '+l);
 group('北门小吃街／七号楼入口');
 courtUpper(G);
 let u=0;
 for(const [i,w] of widths.entries()){
    const name=['可临宁','好时光美食广场','南京灌汤包'][i]||'',c=i===0?'#2c3337':i===1?'#2b2324':i===2?'#262730':['#72594c','#807c6c','#687873','#7e7464'][i%4];
    const F=i===2?G.sub(u+1.427,5.037,-PI/2):G.sub(u+w/2,i<2?1.058:.407);
    module(data,F,'七号楼南面',i,w,name,c);
    if(i===2){
      F.b(0,1.692,-3.374,w,3.126,6.746,c);
      F.b(0,3.304,-3.361,w+.134,.153,6.867,iron);
      F.block(0,-3.381,w,6.776);
      const B=F.sub(w/2,-3.344,PI/2);
      for(let j=0;j<10;j++){
        B.b((j-4.5)*.661,1.741,.03,.616,3.091,.095,'#847a76')
      }
    }else{
      F.b(0,1.881,-.147,w,3.572,.432,'#979789');
      F.block(0,-.175,w,.943)
    }
    glaz(F,w,c,i<3);
    if(i===0){
       hotel(F,w);
       const T=G.sub(1.131,.92);
       panel(T,'酒店红色竖牌',0,7.152,.13,1.856,5.674,'#ae4439',lines(
         ['可',.5,.177,.557,.169],['临',.5,.444,.562,.174],['宁',.5,.707,.571,.179]),489);
       for(let j=0;j<3;j++)G.b(2.764,9.548-.334*j,.969,1.024,.123,.238,foam);
       panel(T,'酒店侧行小字',1.316,7.127,.152,.528,4.348,'#a34439',lines(...[...'连锁酒店'].map((c,i)=>[c,.5,.149+.235*i,.72,.137])),541);
       F.b(.621,3.924,.689,w-.97,.212,1.948,foam);
       lampLine(F,.633,3.761,1.011,w*.751,.164)
    }else if(i===1){
       F.b(0,3.611,.204,w,1.836,.117,'#2a2626');
       for(let j=0;j<26;j++)F.b((j-12.5)*.147,3.594,.303,.027,1.837,.056,'#352d2a');
       recessed(F,w);
       F.b(0,3.372,.348,w-.076,1.331,.136,'#1d1b1f');
       relief(F,'美食城',0,3.39,.431,w-.458,.868,.099,{color:'#da232d',side:'#771927'});
       for(let x of [-.824,.824])F.b(x,4.451,.297,.064,1.088,.092,graphite);
       F.b(0,4.175,.292,2.464,.042,.067,iron);
       relief(F,'长生',0,4.571,.388,2.55,.988,.106,{color:'#cc2029',side:'#751625'});
       for(let k=0;k<5;k++)F.b(-.487,.182+k*.046,1.151-k*.212,2.128,.092,.238,'#aca399');
    }else if(i===2){
       F.b(0,1.594,.235,w-.089,2.684,.143,c);
       F.g(-.793,1.612,.337,w-.213-1.746,1.518,.058,'#333833');
       for(let j=0;j<4;j++)for(let k=-3;k<=3;k++){
         const x=-3.92+j*1.922+.084*k;
         F.b(x,1.615,.394+(k%2)*.02,.084,1.502,.031,k%2?'#c7cec5':'#e8ede7')
       }
       for(let k of [-4.309,-2.351,-.067,2.655])F.b(k,1.626,.418,.097,1.641,.048,graphite);
       F.g(3.596,1.361,.339,1.192,2.278,.071,'#424744');
       F.b(3.188,1.176,.411,.028,.482,.048,steel);
       panel(F,'BOY烫染',0,2.956,.411,w,.964,c,(g,W,H)=>{
          glyph(g,'BOY',W*.155,105,W*.236,121,foam,'Georgia','bold',5);
          glyph(g,'·  烫染理发馆',W*.465,103,W*.304,62,foam,'SimHei','bold',3);
          glyph(g,'一家专业烫染的理发馆',W*.813,153,W*.291,35,foam,'SimHei')
       },147);
       panel(F,'理发馆窗贴',1.79,1.623,.435,1.136,1.318,'#322933',(g,W,T)=>{
         for(let j=0;j<9;j++)for(let k=0;k<7;k++)fill(g,j%2?'#e3bb44':'#d24147',W*(.077+k*.126),T*(.057+j*.102),.097*W,.07*T)
       },86);
       for(const t of [-3.688,4.249]){
         F.disc(t,.428,.726,.18,.23,.516,red,10);
         F.link([t,.648,.727],[t,1.241,.727],.033,'#684c38',6);
         for(let j=0;j<6;j++)F.disc(t+.126*Math.sin(j*2.56),.763+.073*j,.733+Math.cos(j*2.56)*.114,.187,.101,.23,j%2?'#974732':'#883729',7);
         F.block(t,.72,.425,.426)
       }
    }else{
       panel(F,'',0,3.054,.287,w,1.13,c);
       // Rear of the salon hides these bays. No menu or trade is assigned.
       F.b(0,2.506,.243,w-.042,.055,.179,'#b8b4a3');
       if(i===3||i===4){
         // Only light bars and the thin vertical yellow panel are legible
         // beyond the salon, not the adjacent business names.
         for(let k=0;k<4;k++){
            const color=['#2eaa80','#537cbe','#b25785','#dbc569'][k];
            panel(F,'七号楼光条'+k,w*(k-1.5)*.237,1.394,.316,.063,2.119,color,(g,W,h)=>fill(g,color,0,0,W,h),162)
         }
         for(let k=0;k<4;k++){
            let ax=(k-1.5)*1.226;
            F.link([ax,3.594,.139],[ax,3.88,.52],.024,iron,5);
            F.b(ax,3.883,.516,.42,.083,.14,tin);
            lampLine(F,ax,3.829,.522,.392,.134)
         }
         if(i===3)F.b(-w*.43,3.912,.242,.51,1.224,.135,'#d2a128')
       }
    }
    u+=w
 }
 group('北门小吃街／七号楼外摆');
 courtBikes(G);
 const E=frame(105.51,-1013.595,-.0094,block);
 // Empty furniture, kept off the main passage. Count is illustrative.
 for(let j=0;j<7;j++)for(let k=0;k<2;k++)if((j+k)%5!==0)setting(E.sub(j*3.471,k*3.252,(j%3-1)*.057),1+(j+k)%3);
 for(let i=0;i<3;i++){
    const S=E.sub(4.759+i*7.238,-.875);
    S.disc(0,2.897,0,.051,.079,5.431,tin,8);S.block(0,0,.157,.153);
    for(let a of [-1,1]){
       S.link([0,5.171,0],[a*.488,5.621,0],.044,iron,6);
       S.b(a*.498,5.611,0,.478,.103,.286,iron);
       lampLine(S,a*.498,5.549,.012,.382,.244)
    }
 }
}
