// Movable equipment occupies its own register. The order is the one in
// the reverse views 8 and 9 of the Tianhe apartment photo set. The three
// unlabeled objects below are visual landmarks, not guessed businesses.
import {PI,group,face,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {print,dash,glyph,fill,disc} from './market-print.mjs';
import {iron,alloy,graphite,steel,foam,tin,bottles,cart,apron,parked} from './market-props.mjs';
import {cargoTrike} from './market-counter.mjs';
const R=seeded(25130),cranberry='#b12230',paper='#fff4d5',purple='#69437d';
function chassis(F,w,d,h,c){
 F.block(0,0,w,d);
 for(let s of [-1,1])for(let b of [-1,1]){
    const x=s*(w/2-.093),z=b*(d/2-.069);
    F.link([x,.243,z-.033],[x,.243,z+.033],.084,graphite,10);
    F.link([x,.243,z-.036],[x,.243,z+.036],.034,tin,8);
    F.b(x,.317,z,.031,.181,.064,iron);
    F.b(x+s*.048,.266,z,.097,.022,.045,alloy)
 }
 F.b(0,.5*h+.181,0,w,h-.338,d,c);
 F.b(0,.364,0,w+.031,.074,d+.022,tin);
 F.b(0,h-.024,0,w+.035,.076,d+.024,steel);
 for(let s of [-1,1])for(let k of [-1,1])F.b(s*(w/2-.018),h*.5+.193,k*d/2,.038,h-.34,.024,alloy)
}
function crispy(g,w,h){
 const white='#fff1e2';
 g.fillStyle=white;g.beginPath();g.roundRect(6,9,w-12,h-17,22);g.fill();
 for(let j=0;j<4;j++){
    const x=(.093+.131*j)*w;
    for(let [r,c] of [[1,'#c77f7b'],[.945,white],[.87,'#ce8b82'],[.84,white]])disc(g,c,x,53,w*.069*r,36*r);
    glyph(g,'脆皮烤肠'[j],x,53,.107*w,44,'#9e1629','SimHei','bold',3)
 }
 for(let j=0;j<3;j++){
   const x=w*(.05+.167*j);fill(g,'#361c19',x,123,w*.151,39);
   for(let k=0;k<3;k++)dash(g,k%2?'#ed9557':'#bc4832',8,[x+4+k*10,152],[x+18+k*10,129])
 }
 for(let j=0;j<2;j++){
   const x=w*(.586+.187*j);
   fill(g,'#61321d',x,75,w*.175,101);disc(g,'#40261f',x+w*.088,121,w*.081,36);
   for(let i=0;i<7;i++)dash(g,i%2?'#ca6b3b':'#ea9854',5,[x+w*.015+i*.016*w,138],[x+w*.054+i*.016*w,95]);
   disc(g,cranberry,x+w*.081,40,19);disc(g,'#f0e1cc',x+w*.081,40,14)
 }
 fill(g,'#bc5a52',w*.073,102,w*.389,3);
 fill(g,'#bf7367',w*.147,173,w*.263,3)
}
function hot(F){
 chassis(F,1.103,.698,1.078,iron);
 print(F,'脆皮烤肠红白立牌',0,.697,.369,1.032,.602,'#ac2331',crispy,232,false);
 F.b(-.236,1.163,.047,.581,.122,.522,alloy);
 for(let j=-4;j<=4;j++){
   const x=-.233+.061*j;
   F.link([x,1.235,-.184],[x,1.235,.274],.022,'#67615c',9);
   if(j!==-3&&j!==1){
      F.link([x,1.274,-.103],[x,1.274,.189],.025,'#a94627',9);
      for(let z of [-.102,.19])F.disc(x,1.273,z,.019,.018,.045,'#ca623c',8)
   }
 }
 for(let s of [-1,1])F.b(-.231,1.223,.046+s*.24,.589,.106,.044,'#b4aea0');
 bottles(F,.084,1.097,-.157,3,.816);
 F.disc(.123,1.185,.237,.055,.048,.155,'#dbc68a',9);
 F.disc(.123,1.276,.237,.048,.023,.042,foam,9);
 F.b(.379,1.12,.141,.229,.125,.319,'#d9d0b7');
 F.b(.497,1.146,.281,.03,.031,.31,steel);
 // The bags hang from a rail over the outside corner. Leave the
  // lettering clear, as seen from the west-looking camera.
  for(let i=0;i<6;i++){
     const u=.494+i*.01;
     F.b(u,.924,.44+.004*i,.103,.283+i*.006,.006,i%2?'#eeede4':'#dbd9cf',i*.031);
     F.link([u-.033,1.05,.436+i*.002],[.498,1.154,.404],.011,foam,5)
  }
  const A=F.sub(-.562,0,-PI/2);
  print(A,'烤肠车长边',0,.689,0,.682,.599,'#a6282f',crispy,175,false);
  F.b(.052,1.091,.342,1.013,.039,.059,'#734133');
}
function fruit(F){
 chassis(F,1.916,.893,.944,'#746257');
 for(let i=-1;i<=1;i++){
    const x=i*.623;
    F.b(x,.992,.015,.601,.137,.824,'#aa8864');
    for(let j=0;j<6;j++)for(let k=0;k<8;k++){
       const u=x+(j-2.5)*.094,v=(k-3.5)*.092;
       const y=1.098+(1-Math.hypot(j-2.5,k-3.5)/4.253)*.094;
       F.disc(u+R()*.008,y,v,.046,.041,.083,tone(['#c54823','#e9892a','#e0b52c'][i+1],.79+.395*R()),7);
       if((j+i+k)%4===0)F.b(u,y+.049,v,.037,.014,.013,'#587335',-.66+j)
    }
 }
 // Raised panel at the back, with only the visible colour and imagery.
 for(let s of [-1,1])F.b(s*.828,1.429,-.41,.036,.977,.036,iron);
 F.b(0,1.849,-.381,1.721,.425,.071,cranberry);
 print(F,'水果车额板',0,1.849,-.337,1.673,.382,cranberry,(g,w,h)=>{
   for(let j=0;j<3;j++){
     const x=w*(.14+.32*j);
     disc(g,'#92353a',x,103,89);
     disc(g,['#dc9134','#e8a545','#f0c059'][j],x,104,61);
     disc(g,'#a44524',x,100,39);
     disc(g,'#87a451',x+32,46,28,13)
   }
 },128,false);
 F.b(0,.565,.462,1.744,.329,.024,'#81685a');
  for(let i=0;i<18;i++){
    const x=(i-8.5)*.104,h=.618+.049*Math.cos(4.19*i);
    F.b(x,.943-h/2,.481+.009*Math.sin(i),.105,h,.022,tone('#969393',.73+.34*R()),.092*Math.cos(i))
  }
  const C=F.sub(1.278,.116,.027);
  for(let i of [-1,1])for(let k of [-1,1])C.link([i*.151,.161,k*.153],[i*.125,.563,k*.128],.026,'#dbd5bf',6);
  C.b(0,.567,0,.345,.053,.357,'#d5cdb6'); C.b(0,.634,0,.294,.079,.289,'#a4533d');
  C.block(0,0,.315,.322);
}
function urns(F){
 // The rims and hanging handles read separately at standing height.
 const w=3.114;
 F.block(0,0,w,.725);
 for(let j of [-1,1]){
   const x=j*w/4;
   F.b(x,.858,0,w/2-.01,.044,.69,tin);
   for(let s of [-1,1])for(let k of [-1,1]){
     const u=x+s*.621,v=k*.284;
     F.link([u,.159,v],[u,.851,-v],.017,iron,6);
     F.link([u,.421,v*.11],[u-.381*s,.842,v],.012,graphite,5);
   }
   for(let t of [-.279,.279])F.b(x,.744,t,w/2,.029,.026,graphite)
 }
 for(let j=0;j<8;j++){
   const x=(j-3.5)*.384;
   F.disc(x,1.141,-.089,.158,.174,.525,'#a8a8a2',14);
   F.disc(x,1.408,-.089,.187,.183,.047,'#cccac0',16);
   F.disc(x,1.44,-.089,.064,.064,.018,iron,8);
   for(let y of [.908,1.362])F.disc(x,y,-.089,.169,.174,.022,'#717575',14);
   F.b(x,1.244,.091,.103,.09,.039,iron);F.b(x,1.255,.117,.055,.061,.021,tin);
   F.b(x,1.083,.127,.033,.132,.097,alloy);
   F.b(x,1.083,.188,.039,.024,.104,iron);
   F.b(x,.971,.28,.251,.161,.019,paper);
   for(let k=0;k<3;k++)F.b(x,1.013-.042*k,.293,.123+.04*(k%2),.01,.005,k?tin:'#a7604b');
 }
 F.disc(.896,.414,-.591,.181,.172,.493,'#66969d',12);
 F.disc(.896,.68,-.591,.209,.214,.053,'#80b2bc',12);
 F.block(.896,-.591,.401,.403);
  // Extra drum on the folding cradle, separate from the eight on
  // the table. Layer the lid and lugs so they catch the side light.
  const T=F.sub(-1.883,-.045,.119);
  for(let k of [-1,1])for(let j of [-1,1])T.link([k*.168,.16,j*.131],[-k*.156,.521,j*.131],.013,steel,6);
  T.disc(0,.498,0,.199,.208,.035,graphite,12);
  T.disc(0,.777,0,.175,.173,.535,'#939697',16);
  T.disc(0,1.058,0,.194,.185,.047,'#bcbcb5',16);
  for(let s of [-1,1]){
     T.b(.188*s,.921,0,.059,.082,.103,iron);
     T.b(.205*s,.929,0,.031,.048,.148,tin)
  }
  T.block(0,0,.426,.426)
}
function violet(g,w,h){
 const ochre='#edde9f';
 for(let i=0;i<3;i++){
   fill(g,ochre,w*.064,26+i*32,w*(.623-.135*i),20);
   fill(g,'#a78560',w*.085,28+i*32,w*(.556-i*.135),13);
 }
 disc(g,'#472354',w*.785,103,52);
 for(let i=0;i<4;i++)dash(g,i%2?'#d7b6d6':'#b782bc',19,[w*.742,91+i*13],[w*.901,49+i*13]);
 for(let i=0;i<31;i++)fill(g,i%2?'#371f56':'#e7d8f5',i*w/31,174,w/31+1,12)
}
function purpleCart(F){
 chassis(F,1.246,.762,.963,purple);
 for(let s of [-1,1]){
   print(F.sub(0,.401*s,s<0?PI:0),'紫车／正',0,.667,0,1.19,.557,purple,violet,138,false);
   print(F.sub(.638*s,0,s*PI/2),'紫车／侧',0,.67,0,.688,.566,'#65426d',violet,127,false);
   F.b(s*.568,1.278,-.254,.025,.763,.03,alloy)
 }
 F.b(0,1.477,-.227,1.113,.587,.034,'#8262a3');
 print(F,'紫车／插牌',0,1.476,-.2,1.077,.559,'#bfadd4',(g,w,h)=>{
    // '手工' is legible. The flavour, price and vendor name are not.
    for(let s of [-1,1])for(let k=0;k<2;k++){
       fill(g,'#4a345f',(.483+s*(.227+.104*k))*w,17,.061*w,28);
       fill(g,'#b4a4cd',(.501+s*(.227+.104*k))*w,28,.034*w,6)
    }
    glyph(g,'手工',w/2,31,w*.263,36,'#422d5c','SimHei','bold',2);
    fill(g,'#715680',w*.073,56,w*.526,5);fill(g,'#5d4368',w*.617,56,w*.326,7);
    for(let j=0;j<5;j++){
       const x=(.109+.19*j)*w,y=99+(j%2)*55;
       disc(g,'#ebdfda',x,y,27);disc(g,'#9c8865',x,y,22);
       dash(g,'#6f4487',14,[x-24,y+29],[x+19,y-17]);dash(g,'#d3b2ed',9,[x-13,y+34],[x+24,y-11])
    }
  },178,false);
 for(let s of [-1,1]){
   F.b(s*.271,1.044,.063,.491,.132,.474,steel);
   F.b(s*.271,1.111,.063,.44,.028,.415,'#927496')
 }
}

function iceFlag(F){
 cart(F,0,0,0,.156,2);
 // Fringes and piping around the little hanging sign.
 for(let s of [-1,1])F.b(-.401+s*.241,2.616,-.232,.019,.907,.041,'#bb352e');
 F.b(-.401,3.093,-.249,.554,.038,.048,iron);
 F.b(-.398,2.124,-.246,.512,.039,.058,'#b93529');
  for(let i=0;i<8;i++){
    const x=-.629+i*.066;
    F.link([x,2.126,-.237],[x+.014,1.976+.036*Math.cos(2.1*i),-.223],.019,'#b83527',5);
    for(let s of [-1,1])F.b(-.402+s*.273,2.208+i*.114,-.223,.063,.045,.012,'#bc201f',s*.26)
  }
}
export function outdoor(G,data){
 // The facing direction and footprint here describe the photo, not a
 // reserved pitch. The west-going photo sees the short end of the grill.
 data.street.vendors=[];
 function make(name,row,x,z,a,width,color,sign,build){
   const F=G.sub(x,z,a);
   data.street.vendors.push({row,name,xz:F.xz(0,0),width,a,color,sign,kind:'流动摊'});
   if(data.editable)group('北门小吃街／流动摊／'+name);
   build(F)
 }
 make('脆皮烤肠','围挡旁流动摊',83.918,-952.547,1.408,1.103,cranberry,'脆皮烤肠',hot);
 make('水果车','围挡旁流动摊',81.699,-953.219,.021,1.916,'#b4492d','',fruit);
 make('保温桶长桌','路边流动摊',81.861,-947.454,PI+.054,3.114,'#878e90','',urns);
 make('紫色手推车','路边流动摊',79.162,-947.764,PI-.307,1.246,purple,'',purpleCart);
 make('年糕','路边流动摊',77.117,-947.524,PI-.153,1.415,'#edbd4a','年糕',iceFlag);
 group('北门小吃街／北口便道');
 cargoTrike(G.sub(81.761,-945.871,-.077));
 for(let [k,x,z,a] of [[0,84.43,-944.217,.092],[1,83.981,-945.159,.13],[2,73.955,-945.261,1.373]]){
   parked(G,x,z,a,k,.163,.883);apron(G,x,z,a,.163,.883,k+1)
 }
 // Slim two-footed blue public information board at the curb.
 const D=G.sub(84.376,-946.016,1.236);
 for(let s of [-1,1]){
   D.b(.301*s,.893,0,.029,1.504,.047,steel);
   D.b(.301*s,.189,0,.077,.046,.243,tin)
 }
 D.block(0,0,.656,.182);
 D.b(0,1.066,0,.629,1.224,.066,'#435651');
 print(D,'街口立牌',0,1.072,.054,.572,1.166,'#296389',(g,w)=>{
   disc(g,'#e0ddd0',w*.5,99,32);
   for(let i=0;i<3;i++)fill(g,'#cee3df',w*.127,28+i*8,w*(.74-.119*i),3.1);
   fill(g,'#e9edef',5,144,w-10,36);
   for(let j=0;j<2;j++)fill(g,'#577e8c',14,153+j*12,w-28,4.2)
 },184,false);
 // Grid cover in the walkway and raised band at the mouth of the alley.
 G.disc(82.62,.158,-949.231,.341,.345,.019,'#666761',20);
 G.disc(82.62,.169,-949.231,.286,.294,.015,'#918f82',19);
 for(let i=-3;i<=3;i++)G.b(82.62,.178,-949.231+.061*i,.441-.022*Math.abs(i),.008,.025,'#575654');
 for(let i=0;i<10;i++)G.b(84.431,.152,-943.193-i*1.181,.181,.074,1.167,i%2?'#b5afab':'#aaa59e')
}
