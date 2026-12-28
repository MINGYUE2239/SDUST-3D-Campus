// The rear alley is identified by the steel stair on the right and by the
// sign that wraps around the steamed-bun kiosk on the left (35–43 seconds).
// X/Z positions, covered depth and the number of unnamed units are estimates.
import {frame} from './site-kit.mjs';
import {PI,face,group,tone} from './mesh.mjs';
import {rearLane} from './market-plan.js';
import {print,fill,glyph,dash,disc,bowls,title,lines} from './market-print.mjs';
import {ac,shutter,tin,steel,alloy,iron,graphite,foam,lampLine,steam,bottles,cable,tray,parked} from './market-props.mjs';
const amber='#b2732b',red='#ab2826',pale='#d8d5c6',blue='#286a8e',sash='#999894';
function panel(F,key,u,y,v,w,h,c,art,res=141){
 F.b(u,y,v-.099,w,h,.179,c);
 if(art)print(F,key,u,y,v,w-.044,h-.026,c,art,res);
 F.b(u,y-h/2,v-.055,w,.034,.153,iron);
 F.b(u,y+h/2,v-.06,w+.017,.037,.182,tin)
}
function module(data,F,row,i,width,name,color,extra={}){
 if(data.editable)group('北门小吃街／'+row+'／'+String(i+1).padStart(2,'0')+' '+(name||'待核门面'));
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
function shopFridge(G){
 G.b(0,1.137,0,.792,1.947,.619,'#ad262a');
 G.b(0,1.095,.321,.684,1.593,.064,'#484f4e');
 for(let j=0;j<5;j++){
    const y=.38+j*.274;
    G.b(0,y,.407,.654,.024,.145,steel);bottles(G,0,y+.017,.387,6,.769)
 }
 G.b(0,1.96,.328,.762,.263,.061,red);G.b(0,1.961,.37,.543,.053,.022,foam);
 G.block(0,0,.839,.914)
}
function umbrella(G){
 G.disc(0,.219,0,.241,.276,.119,iron,12);G.disc(0,1.421,0,.033,.035,2.551,steel,8);
 const n=10,top=G.p(0,2.715,0);
 for(let j=0;j<n;j++){
   const edge=(i,y)=>G.p(1.294*Math.cos(i*2*PI/n),y,1.294*Math.sin(i*2*PI/n));
   const a=edge(j,2.383),b=edge(j+1,2.383);
   face([a,top,b],j%2?'#43598b':'#4f6492');
   face([a,b,top],j%2?'#314264':'#3e4a71');
   face([a,b,edge(j+1,2.212),edge(j,2.212)],j%2?'#405780':'#32466b');
   G.link([0,2.665,0],[a[0]-G.x,2.383,a[2]-G.z],.012,tin,4)
 }
 G.disc(0,2.732,0,.04,.051,.091,iron,7);G.block(0,0,.436,.46)
}
function stop(F,x,z){
 F.b(x,.279,z,1.023,.244,.379,'#77756e');
 for(let j=0;j<3;j++)F.b(x,.41+.098*j,z,1.006,.098,.375-j*.066,j===1?'#383739':'#deac3b');
 F.block(x,z,1.025,.35)
}
export function rearRow(data,block){
 group('北门小吃街／八号楼后巷');
 const {x,z,turn,depth}=rearLane,G=frame(x,z,turn,block);
 const widths=[4.153,4.838,4.471,3.942,3.975,4.371,4.026,4.34,4.17];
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
   module(data,F,'八号楼后巷',j,w,name,amber);
   if(!j){
      steamWindow(F,w);
      const H=G.sub(0,-depth*.5,-PI/2);
      steamWindow(H,depth,true);
      panel(H,'济南大包折角',0,2.962,.225,depth+.313,.914,'#c5852f',title(name1,foam,'SimHei',.541,1.555),163);
      G.b(-.217,1.147,.228,.17,1.957,.177,'#968476')
   }else if(j>2&&j%3===1)shutter(F,0,.089,1.372,w-.163,2.399);
   else glaz(F,w,j%2?'#6c6e6b':'#786752',j<3);
   panel(F,'后巷'+name,0,2.962,.258,w-.009,.914,j===1?'#965d2e':amber,name?title(name,foam,'SimHei',.52,1.581):null,162);
   if(j===1){
     shopFridge(F.sub(-1.947,.703));
     umbrella(F.sub(-.66,1.491,-turn));
     G.b(cursor+.609,2.239,.491,.39,.767,.141,'#c64232')
   }
   if(j>1){
     const X=F.sub(-w*.435,.29);
     X.b(0,1.51,0,.188,2.748,.104,'#686662');
     if(j%2)panel(F,'后巷餐图',.563,2.113,.283,2.213,.395,red,bowls(4),83);
     if(j%3===0)ac(F,1.119,3.726,-.382,.892,false);
     if(j%3===2)F.b(-.897,2.971,.299,.627,.114,.011,'#d4984a')
   }
   cursor+=w
 }
 group('北门小吃街／后巷转角与挡墩');
 for(let j of [.443,1.57,2.71,6.962])stop(G,j,2.968);
 const B=G.sub(0,-depth,-PI/2),w=4.796,h=3.825,total=w+h;
 B.b(-total/2,1.717,-3.073,total,3.149,6.146,'#9b938b');
 B.b(-total/2,3.331,-3.099,total+.048,.186,6.267,'#b1ae9c');
 B.block(-total/2,-3.069,total,6.137);
 for(const [i,name,mid,breadth,c] of [[0,'',-w-h/2,h,'#892c28'],[1,'益禾堂',-w/2,w,'#176249']]){
   const F=B.sub(mid,0);
   module(data,F,'后巷西口',i,breadth,name,c);
   glaz(F,breadth,i?'#d0d0c5':'#735955',!!i);
   panel(F,'后巷西头'+i,0,2.966,.266,breadth-.044,.942,c,i?((g,W,H)=>{
      disc(g,foam,W*.176,102,72);disc(g,c,W*.176,102,65);
      glyph(g,'禾',W*.177,100,63,65,foam,'STXingkai');
      glyph(g,'益禾堂',W*.494,111,W*.348,82,foam,'SimHei','bold',4);
      glyph(g,'YI HE TANG',W*.807,137,W*.222,22,foam,'Arial')
   }):null,167);
   if(i){
      for(let j=0;j<3;j++)lampLine(F,(j-1)*1.206,2.442,.273,.991,.07);
      panel(F,'绿色取餐灯牌',-1.714,1.495,.267,.706,1.463,'#dbcf92',bowls(3),97)
   }
 }
 grillReturn(data,G,depth);
 group('北门小吃街／八号楼后巷');
 for(let j=0;j<3;j++)cable(G,[.313,3.262,-1.14-j*.149],[17.13,3.367,-.935-j*.275],.346,.013,iron)
}

// The camera pans clockwise past outdoor tables at 00:33–35. The lit
// grill faces *across* the tables, not along the red food court wall.
// Only the readable suffix is painted. The service screens to its east
// do not establish the number of separate businesses.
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
 panel(H,'烧烤大排档灯箱',0,3.102,.329,w-.044,1.027,'#995e2e',(g,W,T)=>{
    glyph(g,name,W*.602,102,W*.61,120,foam,'SimHei','bold',7);
    for(let j=0;j<97;j++){
      const x=(.5+j)*W/97,c=['#f7e8c1','#3849b5','#ad3e8d','#2270b5'][Math.floor(j/3)%4];
      for(let y of [8,T-8])disc(g,c,x,y,4.15)
    }
 },172);
 panel(H,'烧烤餐牌',w*.449,3.103,.354,.754,.887,'#893426',bowls(3),111);
 for(let j=-2;j<=2;j++){
    H.b(1.729*j,3.712,.207,.048,.229,.05,graphite);
    H.b(1.729*j,3.824,.211,.289,.203,.063,'#344041');
    H.b(1.729*j,3.828,.249,.239,.161,.017,'#c7c5bc')
 }
 H.b(0,1.402,.046,w-.069,2.331,.129,'#24383c');
 for(let x of [-4.493,-2.53,.449,2.142,4.489])H.b(x,1.344,.14,.101,2.394,.124,'#20282b');
 for(let j=0;j<3;j++){
   const x=-1.919+.898*j;
   H.g(x,1.338,.167,.831,2.224,.023,'#4f4740');
   H.b(x+.425,1.326,.22,.036,2.218,.05,'#908470');
   H.b(x+.343,1.199,.269,.034,.497,.044,steel)
 }
 // Coloured vertical blinds on the small dark window; no invented shop text.
 panel(H,'排档彩窗',1.259,1.618,.198,1.413,1.438,'#282631',(g,W,T)=>{
    for(let j=0;j<8;j++){
       const x=(.023+j*.121)*W;
       fill(g,['#ce5e2e','#b23350','#c52778','#8a3871'][j%4],x,7,W*.087,T-14)
    }
    for(let j=1;j<18;j++)fill(g,'#322647',3,j*11,W-6,3)
 },131);
 H.b(3.304,1.459,.161,2.028,1.773,.126,'#553e33');
 for(let j=0;j<2;j++)H.b(3.303+j*.682-.337,1.64,.259,.042,1.369,.024,iron);
 H.b(3.303,1.072,.454,2.342,.132,.83,alloy);
 for(let j=0;j<3;j++)tray(H,2.587+.714*j,1.14,.473,.664,.351,j);
 for(let s of [-1,1])H.b(3.302+s*1.034,.585,.713,.042,.846,.051,iron);
 H.block(3.301,.401,2.37,.824);
 lampLine(H,3.307,2.396,.342,1.94,.143);
 H.b(-3.441,1.471,.135,1.824,1.573,.13,'#1e2527');
 panel(H,'排档小灯箱',-3.452,2.17,.281,1.941,.304,'#a82b28',bowls(6),85);
 for(let i=-4;i<=4;i++){
    H.b(-3.422+i*.187,1.347,.232,.138,1.218,.042,i%2?'#363d40':'#45565a')
 }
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
 // The entrance of Good Time and the hotel are two signs at one end
 // of the mapped building, not part of the No.8 striped kiosk run.
 const widths=[5.36,3.861,8.952,4.997,5.014,4.676,4.539,4.918,5.073];
 const l=widths.reduce((s,w)=>s+w,0);
 if(Math.abs(l-47.39)>.005)throw Error('Court footprint drift: '+l);
 group('北门小吃街／七号楼入口');
 G.b(4.781,5.076,.366,9.564,9.824,.571,'#b35041');
 G.b(1.86,5.354,.252,3.804,10.461,1.178,'#a74438');
 G.b(1.894,10.642,.272,3.945,.172,1.269,'#bca591');
 for(let i=0;i<4;i++){
    G.g(4.112+i*.966,6.809,.707,.917,3.133,.067,'#415053');
    G.b(3.636+i*.966,6.844,.743,.044,3.176,.058,sash)
 }
 G.b(5.373,6.934,.767,3.694,.051,.052,steel);
 G.b(7.773,7.541,.731,2.756,.734,.151,pale);
 G.g(7.773,7.537,.834,2.629,.562,.031,'#39444f');
 for(let y of [5.193,8.127])G.b(28.273,y,.254,37.476,.247,.188,'#b76558');
 for(let j=0;j<5;j++)ac(G,11.73+j*5.027,4.791,.313,.902,false);
 let u=0;
 for(const [i,w] of widths.entries()){
    const name=['可临宁','好时光美食广场','南京灌汤包'][i]||'',c=i===0?'#2c3337':i===1?'#473934':i===2?'#a82328':['#a74732','#a08546','#597368','#85472d'][i%4];
    const F=G.sub(u+w/2,i<2?1.058:i===2?1.153:.407);
    module(data,F,'七号楼南面',i,w,name,c);
    F.b(0,1.881,-.147,w,3.572,.432,'#979789');
    F.block(0,-.175,w,.943);
    glaz(F,w,c,i<3);
    if(i===0){
       panel(F,'酒店门上横牌',0,3.234,.348,w-.03,1.346,c,lines(['可临宁连锁酒店',.5,.383,.838,.289],['山东科技大学北门店',.5,.746,.591,.132]),159);
       const T=G.sub(1.131,.92);
       panel(T,'酒店红色竖牌',0,7.152,.13,1.856,5.674,'#ae4439',lines(
         ['可',.5,.177,.557,.169],['临',.5,.444,.562,.174],['宁',.5,.707,.571,.179]),489);
       for(let j=0;j<3;j++)G.b(2.764,9.548-.334*j,.969,1.024,.123,.238,foam);
       panel(T,'酒店侧行小字',1.316,7.127,.152,.528,4.348,'#a34439',lines(...[...'连锁酒店'].map((c,i)=>[c,.5,.149+.235*i,.72,.137])),541);
       F.b(0,3.924,.724,w+.292,.181,1.971,steel);
       lampLine(F,0,3.761,1.011,w*.813,.164)
    }else if(i===1){
       F.b(0,3.611,.204,w,1.836,.117,'#5d4139');
       for(let j=0;j<26;j++)F.b((j-12.5)*.147,3.594,.303,.027,1.837,.056,'#ab835f');
       panel(F,'好时光',0,3.418,.376,w-.109,1.094,'#412e2e',title('好时光','#d6525c','SimHei',.765,1.111),174);
       panel(F,'美食广场',0,4.58,.374,w-.12,.825,'#684637',title('美食广场','#db6272','SimHei',.793,1.389),154);
       for(let s of [-1,1])F.b(s*(w*.5-.074),1.586,.288,.128,2.826,.182,graphite)
    }else if(i===2){
       panel(F,'南京灌汤包',0,3.056,.388,w,1.107,c,(g,W,H)=>{
         glyph(g,'南京灌汤包',.333*W,105,W*.587,114,foam,'STXingkai','bold',5);
         glyph(g,'花生油条   豆浆   豆腐脑',.828*W,67,W*.31,41,foam,'SimHei');
         glyph(g,'小米粥   八宝粥   胡辣汤',.828*W,134,W*.31,39,foam,'SimHei')
       },171);
       panel(F,'花生油条小牌',.485,2.233,.371,1.933,.513,'#aa2b30',title('花生油条',foam,'SimHei',.54),102);
       for(const x of [-.38,1.336])F.b(x,2.54,.281,.021,.213,.028,tin);
       for(let j=0;j<2;j++)lampLine(F,j*2.94-2.84,2.444,.418,2.623,.142);
       const A=F.sub(w*.5,-.298,PI/2);
       panel(A,'灌汤包侧面',0,3.057,.067,1.327,1.102,c,title('汤包',foam,'SimHei',.544),112);
       for(let k=0;k<3;k++)steam(F,2.741+k*.428,.352,.469,3,.207,true)
    }else{
       panel(F,'',0,3.054,.287,w,1.13,c);
       if(i%2)panel(F,'七号楼餐图',-.077,2.268,.243,w-.557,.404,'#ae342c',bowls(6),92);
       if(i===3||i===4){
         // Only light bars and the thin vertical yellow panel are legible
         // beyond the dumpling fascia, not the adjacent business names.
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
