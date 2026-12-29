// November and December clips overlap at the serving line. The camera
// can travel from the booth tables to the counter. Further stalls and
// the number of seating bays are not constrained by those two clips.
import {PI,face,tone,texture} from './mesh.mjs';
import {begin,shot,light,section,raised,panes,surface,pad,lit,shopFloor,R,ivory,red,ink} from './study-kit.mjs';
import {print,fill,disc,dash,glyph,bowls,lines,title} from './market-print.mjs';
import {bottles,steam,steel,tin,alloy,iron,graphite} from './market-props.mjs';
const cyan='#128566',lemon='#fed92c',sapphire='#234092',dark='#202127',milk='#e2d8bc',brass='#ca7647';
function board(F){
 section('取餐灯箱');
 F.b(0,2.967,-.098,7.928,1.042,.366,'#262928');
 print(F,'中式档口',0,2.969,.103,7.814,.941,lemon,(g,w,h)=>{
   // Green-centred circles surrounded by the dotted ochre ring.
   for(let j=0;j<4;j++){
      const x=w*(.536+j*.129);
      disc(g,'#e09a2c',x,99,83);disc(g,'#fff9e6',x,99,75);
      for(let i=0;i<43;i++)disc(g,ivory,x+79*Math.cos(i*.146),99+79*Math.sin(i*.146),2.42);
      glyph(g,'中式快餐'[j],x,96,92,91,'#0e856c','KaiTi','bold',2)
   }
   disc(g,'#fff2b3',w*.066,91,62);disc(g,'#d99249',w*.066,84,36);
   for(let i=-1;i<=1;i++)disc(g,'#f5ebdd',w*.066+i*15,50,18);
   fill(g,'#efe8d4',w*.05,58,47,22);
   fill(g,'#1e2024',w*.043,144,w*.068,5);
   glyph(g,'厨四哥',w*.268,83,w*.287,114,'#c9291a','KaiTi','bold',2);
   fill(g,red,w*.412,33,21,64);for(let j=0;j<3;j++)fill(g,ivory,w*.415,41+16*j,11,8);
   g.fillStyle='#11a169';g.beginPath();g.roundRect(w*.122,143,w*.194,41,22);g.fill();
   glyph(g,'米饭无限续碗',w*.219,163,w*.153,24,'#fffffc','SimHei','bold');
   glyph(g,'学生民工不容易',w*.376,145,w*.106,14,'#4d3823','SimHei');
   for(let j=0;j<7;j++)fill(g,'#857035',w*(.325+j*.015),159,w*.01,11)
 },206);
 // The blue passage sign is between the red counter and the yellow one.
 for(const [x,w,c,id] of [[-4.881,1.781,'#1464b7',0],[-8.18,4.784,'#bb2430',1],[5.835,3.68,'#922655',2],[9.06,2.689,'#bb263e',3]]){
   F.b(x,2.961,-.111,w+.025,1.067,.368,dark);
   print(F,'左右灯箱'+id,x,2.967,.09,w-.044,.942,c,(g,W,H)=>{
     if(!id)lines(['通道出入口',.5,.321,.867,.372],['↓',.5,.749,.283,.337])(g,W,H);
     if(id===1){
       glyph(g,'重庆鸡公煲',W*.451,81,W*.683,98,ivory,'KaiTi','bold',3);
       for(let j=0;j<4;j++)fill(g,ivory,W*(.112+j*.178),162,.146*W,7);
       disc(g,'#f9ca69',W*.899,116,68);disc(g,'#973d1f',W*.899,116,53);
       for(let i=0;i<23;i++)disc(g,['#fec677','#da8027','#428143'][i%3],W*.898+R()*62-30,87+R()*55,7)
     }
     if(id===2){
       glyph(g,'烤盘饭',W*.303,81,W*.526,102,'#e9bd36','SimHei','bold',3);
       fill(g,ivory,W*.048,147,W*.612,31);
       for(let j=0;j<13;j++)fill(g,'#a36147',W*(.062+j*.046),154,W*.027,16);
       g.save();g.translate(W*.669,36);g.scale(.75,.746);bowls(1)(g,241,182);g.restore()
     }
     if(id===3)for(let j=0;j<3;j++)fill(g,'#fff0dd',W*(.177+j*.233),59,W*.172,86);
   },204);
 }
 print(F,'烤盘饭图',5.51,2.119,.068,3.044,.567,'#e7c0a1',bowls(4),172,false);
 // Backlit menu and red panel behind the staff position.
 F.b(-2.211,1.743,-1.996,3.551,1.652,.213,'#eeeae3');
 print(F,'厨四哥墙面',-2.877,1.705,-1.861,2.167,1.516,'#fff8ef',(g,w,h)=>{
    glyph(g,'厨四哥',w*.214,24,w*.284,29,red,'KaiTi');
    glyph(g,'中 式 快 餐',w*.553,27,w*.291,16,cyan);
    g.save();g.translate(0,43);g.scale(1,.519);bowls(3)(g,w,h);g.restore();
    for(let i=0;i<5;i++)for(let j=0;j<2;j++)fill(g,red,w*(.148+.376*j),145+i*8,w*(.147+.038*((i+j)%3)),2)
 },405);
 print(F,'中式档口红屏',-1.147,1.715,-1.866,1.211,1.531,'#c0132f',(g,w,h)=>{
   glyph(g,'抖音扫码',w*.48,25,w*.41,14,'#ffffff','SimHei','bold');
   for(let j=0;j<2;j++)fill(g,'#fff2d8',w*.172,42+8*j,.65*w,3);
   // Abstract seal in place of the photographed payment code.
   disc(g,'#d72536',w*.491,103,41);disc(g,ivory,w*.49,103,37);
   disc(g,red,w*.494,105,27);glyph(g,'四',w*.49,103,33,25);
   glyph(g,'厨四哥',w*.496,161,.602*w,20,'white','KaiTi')
 },212,false);
 for(let j=0;j<4;j++){
    let x=-8.26+j*5.088;
    light(x,2.637,1.533,'#ffde96',4.8,5.6)
 }
}
function copper(F,x,z){
 surface('铜灯',()=>{
   F.link([x,3.941,z],[x,2.345,z],.014,ink,7);
   F.disc(x,2.276,z,.042,.043,.154,graphite,12);
   for(let [a,b,c,d] of [[2.186,2.235,.049,.042],[2.131,2.186,.052,.049],[2.064,2.131,.087,.052],[1.973,2.064,.168,.087],[1.924,1.973,.202,.168],[1.881,1.924,.217,.202],[1.869,1.881,.227,.215]])
     F.disc(x,(a+b)/2,z,c,d,b-a,brass,24);
   F.disc(x,1.864,z,.21,.211,.014,'#613730',24)
 });
 surface('灯带',()=>F.disc(x,1.855,z,.193,.185,.012,'#fff1b1',20))
}
function serving(F){
 section('取餐台');
 F.b(0,.468,.354,7.919,.924,.982,'#c1b198');
 F.b(0,.071,.388,7.927,.129,.938,'#675753');
 F.b(0,.912,.347,8.044,.085,1.116,'#dbcec4');
 for(let i=0;i<6;i++)F.b(-3.39+i*1.35,.479,.846,.015,.82,.007,'#807266');
 for(let i=0;i<7;i++){
    const x=-3.24+1.079*i;copper(F,x,.473);
    if(!(i%2))light(x,1.791,.472,'#ffd08b',1.479,1.93)
 }
 surface('金属',()=>{
    F.b(0,.965,.326,6.587,.038,.821,steel);
    F.b(0,.963,.796,7.963,.038,.082,tin);
    for(let j=0;j<3;j++)F.b(0,1.006,.048+j*.344,6.601,.044,.036,alloy);
    for(let i=-8;i<=8;i++)F.b(i*.403,1.014,.396,.031,.052,.687,steel);
 });
 const hues=['#8e3821','#a25a21','#768932','#b9884a','#a23f26','#bbab53','#6e3b29','#856a2b'];
 section('保温盘');
 for(let i=0;i<16;i++)for(let j=0;j<2;j++){
   const x=(i-7.5)*.403,z=.217+j*.344,k=(i+j*5)%8;
   F.b(x,.988,z,.372,.027,.304,tone(hues[k],.73));
   for(let l=0;l<19;l++){
     const U=x+.291*(R()-.5),V=z+.237*(R()-.5);
     F.b(U,1.005+.018*R(),V,.045+R()*.061,.027+R()*.029,.027+R()*.034,tone(l%6?hues[k]:l%2?'#8aaf4d':'#529532',.663+.828*R()),2.4*R())
   }
   if((i+j)%3===0){
      F.link([x-.032,1.029,z],[x+.138,1.176,z-.141],.009,steel,7);
      F.disc(x-.038,1.044,z,.041,.066,.019,alloy,10)
   }
 }
 for(let s of [-1,1]){
   let u=s*3.628;
   for(let i=0;i<13;i++)F.b(u,.953+.014*i,.495,.421,.016,.303,i%2?'#ebe7db':'#f8f2df');
   bottles(F,u,.962,.147,4,1.243)
 }
 for(let [x,color] of [[-3.337,'#b86c23'],[-2.942,'#c0af56']]){
   F.disc(x,.76,-1.385,.153,.159,1.049,tin);F.disc(x,1.335,-1.385,.192,.172,.148,color)
 }
 F.block(0,.301,8.052,1.264);
 for(let s of [-1,1]){
   const x=s<0?-8.19:7.252;
   F.b(x,.496,.196,s<0?4.761:6.477,.968,.747,'#e7e4de');
   F.b(x,.987,.216,s<0?4.834:6.557,.055,.847,steel);
   F.block(x,.198,s<0?4.856:6.553,.877);
   bottles(F,x-1.407,1.014,.341,8,.86);
   steam(F,x+.97,1.02,.192,3)
 }
 for(let i=0;i<3;i++){
   const x=5.04+i*1.314;
   F.b(x,1.11,-1.824,1.119,2.21,.628,tin);
   F.g(x,1.283,-1.489,.961,1.602,.018,'#4e504b');
   for(let j=0;j<4;j++)F.b(x,.649+.398*j,-1.46,1.048,.042,.086,alloy)
 }
 F.b(1.79,1.263,-2.06,4.607,2.498,.123,'#b2ada0');
 for(let x of [.326,1.874,3.433]){
   panes(F,x,-1.989,1.483,1.42,1.685,2,steel,.053,false);
   F.b(x,1.392,-1.976,1.409,1.754,.03,'#4f5959')
 }
}

// A curved double-tube back is repeated on the blue chairs. Feet and
// stretchers are individual parts so their silhouettes survive close views.
function chair(F){
 const t=sapphire;
 F.block(0,0,.471,.517);
 pad(F,0,0,.941,.893,.014);
 for(let s of [-1,1]){
    for(let d of [-1,1])F.link([s*.222,.012,d*.212],[s*.198,.444,d*.185],.014,t,7);
    F.link([s*.208,.196,-.205],[s*.208,.196,.205],.012,t,6);
    F.link([s*.196,.399,-.196],[s*.217,.777,-.191],.016,t,7);
    F.link([s*.214,.436,.137],[s*.215,.738,.119],.015,t,7)
 }
 for(let y of [.746,.819]){
   let p;
   for(let i=0;i<=11;i++){
     let a=(i/11-.5)*3.778,v=[.219*Math.sin(a),y-.036*(1-Math.cos(a)),.029-.212*Math.cos(a)];
     if(p)F.link(p,v,.014,t,8);p=v
   }
 }
 F.b(0,.446,0,.434,.053,.42,t); F.b(0,.479,0,.398,.021,.404,'#49413e');
 F.b(0,.671,-.192,.296,.139,.031,'#334f8d')
}
function setMeal(F,x,z){
 const d=F.sub(x,z,.14-R()*.29);
 d.b(0,.794,0,.406,.027,.288,'#ad352e');
 d.b(-.039,.819,0,.292,.021,.222,'#f0ece3');
 d.disc(-.116,.845,.031,.069,.057,.038,'#fcf6dc',13);
 for(let i=0;i<11;i++)d.disc(R()*.134-.064,.853,.068-R()*.123,.014,.019,.021,['#855113','#d28828','#598c3e'][i%3],6);
 for(let i=0;i<2;i++)d.b(.14+i*.013,.823,0,.007,.006,.219,'#c19563');
 d.disc(.246,.849,.04,.047,.039,.142,'#fffaf0',11);
 d.disc(.246,.923,.04,.043,.033,.009,'#854438',12)
}
function common(F,j){
 F.b(0,.738,0,2.143,.079,.828,'#534c42');
 F.b(0,.774,0,2.154,.026,.836,'#705736');
 F.block(0,0,2.121,.831);pad(F,0,0,3.491,1.519,.007);
 for(const s of [-1,1]){
    F.disc(.674*s,.349,0,.229,.21,.698,sapphire,22);
    for(let k of [0,1,2])F.disc(.674*s,.047+k*.293,0,.231,.233,.04,'#1f3169',17);
    for(let k=-1;k<=1;k++){
      const u=k*.651,v=s*(.748+.082*R());
      chair(F.sub(u,v,s<0?0:PI+(R()-.5)*.36));
      if((j+3*k+s)%4===0)setMeal(F,u,s*.199)
    }
 }
 F.b(.473,.882,0,.193,.182,.153,ivory);
 F.b(.471,.973,0,.089,.026,.031,'#fffaf2')
}
function booths(F){
 const green='#799256';
 // Two facing benches in each visible booth. Walk along the open side.
 for(let j=0;j<3;j++){
    const T=F.sub(-3.795,4.764+j*2.207);
    T.b(0,.729,0,1.71,.075,.812,'#ddceb6');T.b(0,.776,0,1.743,.024,.818,'#ebe0d4');
    T.disc(0,.368,0,.081,.079,.68,steel,12);
    T.block(0,0,1.719,.812);pad(T,0,0,2.412,1.321,.006);
    if(j!==1)setMeal(T,-.103,-.131);
    for(let s of [-1,1]){
       const B=T.sub(0,.789*s,s===1?PI:0);
       B.b(0,.227,0,1.934,.413,.592,milk);
       B.b(0,.472,0,1.962,.135,.56,j===2?'#c58145':'#d5bd92');
       B.block(0,0,1.964,.583);
       for(let u of [-.874,.874])B.link([u,.311,-.246],[u,1.062,-.246],.039,alloy,9);
       for(let y of [.655,.907]){
           B.link([-.966,y,-.213],[.966,y,-.213],.132,j===2?'#c97632':green,16);
           for(let s of [-1,1])B.link([s*.937,y,-.213],[s*.986,y,-.213],.134,steel,14)
       }
    }
 }
 // Tall chair-rail on the planter side of the booths.
 F.b(-4.96,.563,6.971,.399,1.091,6.596,'#c7b69e');F.block(-4.96,6.971,.411,6.59);
 F.b(-4.96,1.123,6.971,.425,.086,6.612,'#f4ead4');
 F.b(-4.96,1.17,6.971,.361,.018,6.487,'#423827');
 for(let j=0;j<118;j++){
    const x=-4.957+.167*(R()-.5),z=3.768+R()*6.413;
    F.link([x,1.148,z],[x+.177*(R()-.5),1.238+R()*.228,z+R()*.189],.042,tone('#537338',.719+R()*.468),4,.006)
 }
}
function islandLight(F,x,z){
 const A=F.sub(x,z);
 for(let u of [-1.513,1.513])A.link([u,3.032,0],[u,4.513,0],.009,graphite,6);
 surface('灯带',()=>{
   A.b(0,3.205,0,3.461,.421,.893,'#fac161');
   A.b(0,2.995,0,3.473,.051,.866,'#fff0c7');
   for(let s of [-1,1]){
      A.disc(s*1.728,3.205,0,.447,.447,.414,'#f6b652',29);
      A.disc(s*1.728,2.995,0,.438,.442,.058,'#ffebbc',29)
   }
 });
 for(let v of [-.448,.448])for(let j=0;j<32;j++)A.b(-1.667+j*.108,3.201,v,.009,.414,.013,'#cd994f');
 for(let s of [-1,1])A.b(0,3.204,s*.449,3.459,.012,.013,'#af8344');
 light(x,2.879,z,'#ffe0a1',9.346,5.612)
}
function opposite(F){
 // Visible when the November pan turns away from the copper lamps. The
 // red noodle stall and the adjacent green panel form a relative pair.
 // Exact distance to the initial camera and the far end are unknown.
 const A=F.sub(0,11.78,PI);
 section('转身所见');
 A.b(0,1.41,-.305,21.68,2.868,.179,'#bbb9ae');
 for(let [k,[u,w,col]] of [[-7.983,5.434,'#bd2548'],[-2.913,4.614,'#b8222e'],[2.292,5.76,'#158273'],[7.988,5.412,'#d5995e']].entries()){
    const B=A.sub(u,0);
    B.b(0,2.931,.003,w-.014,1.062,.437,steel);
    print(B,'后排灯箱'+k,0,2.947,.228,w-.156,.924,col,(g,W,H)=>{
       if(k===1){
         glyph(g,'鸡汤粉丝面',W*.407,102,W*.678,97,ivory,'SimHei','bold',2);
         g.save();g.translate(.784*W,45);g.scale(.697,.72);bowls(1)(g,246,155);g.restore()
       }else{
         for(let j=0;j<5;j++){
            let x=(.115+j*.158)*W;
            const color=k===2?'#effffb':'#feeede';
            fill(g,color,x,56,W*.096,84);fill(g,col,x+W*.034,93,W*.064,18)
         }
         fill(g,ivory,W*.176,155,W*.568,4);
       }
    },128);
    B.b(0,1.013,.256,w-.188,.112,.859,'#eae1d4');B.b(0,.533,.156,w-.239,.942,.634,'#c9b7a7');
    B.b(0,.171,.477,w-.241,.126,.023,tin);B.block(0,.222,w-.148,.932);
    for(let x of [-1.219,.041,1.284]){
       B.b(x,1.739,-.147,1.19,1.179,.156,'#383e4b');
       for(let y of [1.154,1.688,2.387])B.b(x,y,-.027,1.195,.048,.086,alloy);
       for(let j=0;j<5;j++)B.disc(x+(j-2)*.175,1.811,-.011,.066,.063,.214,tone('#815435',.46+R()),8);
    }
    steam(B,.771,1.093,.319,3,.146,true);bottles(B,-1.039,1.093,.22,5);
    B.b(-w/2+.061,1.317,-.03,.15,2.534,.372,steel);
    for(let j=0;j<4;j++)B.b(-w*.496+j*.25*w,2.212,.267,.044,.406,.147,iron);
    B.b(0,2.536,.336,w-.041,.079,.42,graphite)
 }
 lit(A,0,3.569,.528,21.361,.053,.054,'#f9edc9');
 A.b(0,3.635,.371,21.718,.093,.72,'#3a4b46');
 for(let u of [-10.666,10.666])for(let j=0;j<10;j++){
    const z=.44+j*1.56;
    const H=A.sub(u,z,u<0?PI/2:-PI/2);
    H.b(0,1.351,-.081,1.547,2.691,.095,'#a99a83');
    H.b(0,1.527,-.026,1.472,1.993,.07,'#343a44');
    H.b(0,1.681,.011,1.428,.063,.102,'#716e69');
    H.b(0,.271,.011,1.532,.488,.118,'#735b44');
    H.b(0,3.031,-.038,1.547,.96,.112,['#944549','#347269','#798294','#9d7651'][Math.floor(j/3)]);
    H.b(.772,1.724,.039,.082,3.377,.13,iron);
    for(let i=0;i<4;i++)H.b(-.541+.347*i,3.011,.036,.198,.263,.039,'#d4cdbc')
 }
}
export function meals(){
 const F=begin({title:'厨四哥中式快餐',tag:'档口与座席',date:'2026.11–12',night:false,
   area:[-9.752,9.981,.36,10.563],interior:true,
   ref:[['11 月 27 日 · 取餐与座位','https://www.bilibili.com/video/BV1J71pzFEqp/?t=21'],
        ['12 月 22 日 · 档口两侧','https://www.bilibili.com/video/BV1pVSKzaEUE/?t=21'],
        ['12 月 28 日 · 菜盘近景','https://www.bilibili.com/video/BV1CZ2WzCEUj/']],
   seen:'两段镜头都能看到蓝色出入口牌、黄色厨四哥中式快餐、右侧紫色烤盘饭，前方有铜吊灯、不锈钢餐盘和蓝色椅子。转身的镜头还可见鸡汤粉丝面。',
   gap:'只还原这一段档口和能看到的座位类型。座椅排数、柜台进深、菜品及对面档口的方位与间距为估计。不能据此确定它属于哪一座美食城。'});
 section('就餐区');
 F.b(0,-.144,4.015,22.034,.279,16.27,'#8f8177');
 shopFloor(F,0,4.17,22.021,16.832,'#ecdfca',.794,'#ac9e8d','浅米地砖');
 F.b(0,4.672,4,22.04,.284,16.683,'#14161c');
 for(let s of [-1,1]){
    F.b(s*10.942,2.264,4.093,.146,4.526,16.77,'#886c51');
    F.b(0,2.252,4.091+s*8.291,21.96,4.576,.173,'#6b5649')
 }
 for(let x of [-5.059,8.812]){
    F.b(x,2.267,8.403,.473,4.508,.485,'#ae8660');F.block(x,8.403,.473,.485)
 }
 section('黑顶设备');
 for(let i=0;i<21;i++){
    const u=(i-10)*1.059;
    F.b(u,4.375,4.031,.084,.186,16.617,'#303235');
    for(let z of [1.46,4.715,8.63,10.843]){
       F.b(u,4.139,z,1.057,.053,.044,'#363a45');
       if(i%2===0){
           F.disc(u,4.064,z,.095,.085,.158,'#363940',8);
           surface('灯带',()=>F.disc(u,3.982,z,.076,.072,.019,ivory,12))
       }
    }
 }
 for(let z of [1.911,5.733,9.436]){
    F.link([-10.81,4.276,z],[10.812,4.276,z],.119,'#343945',10);
    for(let x of [-6.461,2.541]){
      F.b(x,4.081,z,1.218,.159,1.193,steel);F.b(x,3.997,z,.91,.061,.921,'#575958');
      for(let k=-4;k<=4;k++)F.b(x,3.953,z+k*.091,.889,.036,.034,'#c2bfb7')
    }
 }
 F.b(0,3.697,-1.113,21.693,.291,4.282,'#394b42');
 for(let z of [.153,1.029]){
   lit(F,0,3.508,z,21.712,.036,.042,'#ffebbe');
   F.b(0,3.514,z-.089,21.72,.041,.063,ink)
 }
 for(let i=0;i<68;i++)F.b(-10.433+.312*i,2.539,-1.351,.074,.053,2.31,'#b4b1a4');
 for(let k=-11;k<=11;k++){
   const u=k*.9;
   F.b(u,3.877,.669,.022,.98,.026,ink);F.link([u,3.541,.665],[u,3.303,.558],.061,ink,10)
 }
 for(let [x,z] of [[-6.295,5.442],[2.931,5.197],[2.941,9.68],[-5.621,9.766]])islandLight(F,x,z);
 board(F);serving(F);opposite(F);section('蓝椅与卡座');
 booths(F);
 for(let j=0;j<3;j++){
   for(let i=0;i<2;i++)common(F.sub(1.549+j*3.243,4.857+i*3.036,.011*(j-1)),i+2*j)
 }
 for(let i=0;i<2;i++)common(F.sub(-7.866,5.379+3.211*i),i);
 shot('档口全貌',-1.736,1.572,7.647,-.012,1.91,.07,53.141);
 shot('取餐台',3.782,1.631,1.513,-.441,1.074,.199,51.87);
 shot('相邻档口',1.248,1.621,3.411,5.146,2.226,.078,56.4);
 shot('就餐区',-1.752,1.687,2.083,1.824,1.472,7.955,64.01)
}
