// Details visible while turning out of the apartment lane, walk 1 at 02:14–02:30.
// The three scooters and the folding tent describe a single recorded moment.
import {face,PI} from './mesh.mjs';
import {fill,disc,dash,glyph,print} from './market-print.mjs';
import {ac,cable,parked,alloy,tin,graphite,iron,foam,steel} from './market-props.mjs';
const black='#191921',verm='#bc2026',gold='#d3a563',copper='#795137';


// The light wall around the hotel, service slot and window jambs can also be seen
// in the hotel's street album. Its old ground-level signs are not used here.
const coral='#c85840',putty='#d6ccb0',cream='#eee7d2',ivory='#dddeda',shadow='#302c27';
function windowFrame(B,x,y,w,h,n,v,rows,phase=0){
 B.b(x,y,v,w+.091,h+.11,.103,shadow);
 const a=w/n,l=x-w/2;
 for(let i=0;i<n;i++){
   const t=l+(i+.5)*a,j=(phase*5+i*3)%11;
   B.g(t,y,v+.053,a-.036,h-.072,.037,['#485961','#516674','#52626a','#384852','#485963'][j%5]);
   if(j===2||j===8){
     B.b(t,y-h*.094,v+.078,a-.07,h*.766,.017,j===8?'#b0ac9f':'#d0cabc');
     for(let k=0;k<7;k++)B.b(t+(k-3)*a/8,y-h*.094,v+.091,.027,h*.753,.017,k%2?'#c9c9bd':'#aaa79e')
   }
 }
 for(let i=0;i<=n;i++)B.b(l+i*a,y,v+.114,(i===0||i===n)?.069:.046,h+.03,.057,ivory);
 for(let j of [0,...rows,1])B.b(x,y+h*(j-.5),v+.112,w+.03,j===0||j===1?.068:.048,.07,ivory);
 B.b(x,y-h*.5-.063,v+.069,w+.127,.074,.241,'#aca188')
}
function westOfHotel(G){
 const B=G.sub(0,0,-PI/2);
 // Left is the back of the building in this local view. The dark slit is a
 // service recess, distinct from the broad stair glazing and the small windows.
 B.b(-11.728,4.724,.038,23.413,9.284,.107,putty);
 B.b(-11.70,9.683,.083,23.647,.693,.159,putty);
 B.b(-11.78,10.116,.113,23.703,.177,.224,cream);
 B.b(-11.77,.453,.077,23.38,.572,.095,'#9e9483');
 B.b(-.731,5.414,.123,1.405,8.341,.226,'#302d2a');
 B.b(-.709,1.052,.224,1.284,1.787,.104,'#b0ab5b');
 for(let side of [-1,1]){
    B.b(-.728+side*.712,5.118,.233,.172,9.362,.334,putty);
    B.link([-.721+side*.377,2.084,.293],[-.721+side*.377,9.604,.304],.026,iron,6)
 }
 B.b(-.728,1.97,.376,1.568,.136,.57,'#7d7668');
 for(const y of [4.755,8.259]){
   B.b(-.734,y,.327,1.357,.286,.218,'#83a0aa');
   B.b(-.734,y+.16,.334,1.40,.049,.244,'#b9cbcc');
   ac(B,-.409,y-1.097,.263,.653,false);
   cable(B,[-1.205,y-.23,.326],[-.352,y-1.323,.425],.324,.022,'#7d756a',7)
 }
 for(const [j,u] of [-6.214,-10.068,-13.793,-17.455,-20.928].entries()){
   windowFrame(B,u,7.462,1.484,1.707,2,.181,[.758],j);
   if(j===0)windowFrame(B,u,3.424,2.625,4.874,4,.184,[.243,.456,.69,.867],3);
   else{
     windowFrame(B,u,4.531,1.524,1.535,2,.178,[.728],j+3);
     windowFrame(B,u,1.722,1.517,1.567,2,.176,[.765],j+6);
     ac(B,u-(j%2?.25:-.29),6.171,.137,.918);
     B.link([u-.849,.642,.151],[u-.849,9.87,.164],.035,'#bcaa8e',6);
     for(let y of [2.18,5.215,8.786])B.b(u-.85,y,.169,.126,.063,.129,steel)
   }
 }
 B.b(-3.272,4.836,.229,3.087,4.129,.178,'#aa927b');
 print(B,'七号楼西墙双层海报',-3.276,4.831,.328,3.049,4.084,putty,(g,W,H)=>{
    fill(g,'#efdfba',0,0,W,H);fill(g,'#ab2456',0,0,W,108);
    fill(g,'#3f2949',W*.804,0,W*.2,108);
    for(let j=0;j<5;j++)for(let i=0;i<6;i++){
       const x=.113*W+i*.136*W,y=13+j*18;
       const col=j===3?'#e5e8cc':j===1?'#e98431':'#eec440';
       fill(g,col,x,y,W*.105,9+(j+i)%6);
       dash(g,'#e9b65b',3,[x,y+7],[x+10,y-2],[x+14,y+11])
    }
    for(let i=0;i<3;i++){
       const t=(.195+i*.291)*W;
       disc(g,'#b0703b',t,150,17,21);
       disc(g,['#eed992','#97ad5f','#dba04a'][i],t,148,13,15);
       fill(g,'#be654d',t-15,182,30,3)
    }
 },223,false);
 for(let u of [-4.954,-1.62]){
    B.link([u,.667,.149],[u,8.428,.154],.021,'#a89983',6);
    for(let j=0;j<3;j++)B.b(u,1.237+3.196*j,.174,.099,.046,.091,tin)
 }
}
export function courtUpper(G){
 westOfHotel(G);
 // Paired slit windows, projecting cornice and the recessed glazed stair.
 G.b(4.781,5.076,.366,9.564,9.824,.571,coral);
 G.b(1.86,5.354,.252,3.804,10.461,1.178,coral);
 G.b(1.894,10.642,.272,3.945,.172,1.269,cream);
 windowFrame(G,4.625,6.589,1.649,4.868,3,.696,[.211,.424,.631,.839],4);
 G.b(7.589,6.977,.812,4.115,5.754,.649,coral);
 G.b(7.574,9.928,.647,4.293,.195,1.379,cream);
 for(let y of [5.759,7.684]){
    G.b(7.751,y,1.151,2.88,.788,.153,'#c37560');
    windowFrame(G,7.752,y,2.689,.611,2,1.169,[],5)
 }
 G.b(9.371,7.139,1.178,.106,5.136,.105,'#a84431');
 for(let y of [5,7.413,9.473])G.b(9.371,y,1.242,.194,.097,.054,'#b35d4c');
 // The end bays beyond the salon are extrapolated. Keep the window strip
 // independent of the six unresolved ground-floor observation points.
 G.b(28.47,6.834,.122,37.681,6.285,.205,putty);
 G.b(28.459,10.08,.133,37.783,.169,.333,cream);
 for(let y of [5.501,8.768])G.b(28.356,y,.34,37.698,.221,.395,'#bf6950');
 const span=37.22/7;
 for(let j=0;j<7;j++){
   const u=9.769+(j+.5)*span;
   windowFrame(G,u,7.118,span-.235,2.969,6,.266,[.29,.691],j+1);
   G.b(u-span/2,7.128,.33,.19,3.114,.172,cream);
   if(j===1||j===3||j===5){
      const x=u+.511*span;
      G.link([x,3.567,.35],[x,9.648,.35],.058,'#abaeaa',8);
      G.link([x,9.649,.35],[x,9.871,.126],.058,'#aeb0a6',8);
      for(let y of [3.978,5.243,7.757,9.387])G.b(x,y,.377,.192,.084,.157,steel);
      for(let side of [-1,1]){
         const a=x+side*.33;
         G.link([x,7.486,.466],[a,8.378,.978],.029,iron,6);
         G.b(a,8.38,1,.399,.202,.335,tin,side*.17);
         G.b(a,8.327,1.166,.304,.121,.076,foam,side*.17)
      }
   }
 }
 for(let x of [10.274,11.051,14.538,15.437,20.842,24.685,25.544,30.363,34.852,35.835,40.994,44.828]){
   ac(G,x,4.945,.254,.811,true);
   G.link([x+.392,4.949,.396],[x+.467,5.451,.31],.021,'#aaa188',6)
 }
}

function directory(g,W,H){
 fill(g,'#f9efed',0,0,W,H);
 fill(g,'#08776c',5,5,W-10,27);
 glyph(g,'长生美食城',.417*W,18,.616*W,18,'#ffda46','SimHei');
 fill(g,'#ffd644',W*.776,17,W*.132,3);
 dash(g,'#ffd644',2,[W*.887,13],[W*.94,18],[W*.887,23]);
 for(let j=0;j<2;j++)for(let i=0;i<23;i++)fill(g,i%7?'#b5565c':'#fff7ea',.072*W+i*W*.038,36+j*5,W*(i%3?.027:.016),3);
 const tones=['#c52b39','#f1c04d','#f0eee2','#ad3442','#a53634','#8c3129','#46312e','#db8952'];
 for(let i=0;i<6;i++){
    let edge=5;
    for(let j=0;j<3;j++){
       const x=edge,y=48+i*20.8,w=j===2?W-5-x:W*([.389,.371,.294,.322][(i+j)%4]);
       const tone=tones[(i*2+j)%8];
       fill(g,'#c6a9a3',x,y,w-1,19.4);
       fill(g,tone,x+.8,y+.6,w-2.5,17.6);
       for(let k=0;k<5;k++){
         const a=x+w*(.077+.17*k);
         fill(g,tone==='#f0eee2'?'#5a3426':'#ffefbc',a,y+4,w*.131,3.9+(i+k)%4)
       }
       fill(g,'#f2c7ad',x+w*.129,y+13,w*.685,2);
       edge+=w;
    }
 }
 fill(g,'#197a74',3,175,W-6,22);
 for(let k=0;k<13;k++)fill(g,foam,13+k*(W-23)/13,182,(W-24)/17,4);
}
function springStrip(F,u,y,v,h){
 F.b(u,y,v,.185,h,.048,'#841413');
 print(F,'酒店春联',u,y,v+.027,.184,h,'#b61719',(g,w,H)=>{
    fill(g,'#d56129',1,1,w-2,H-2);fill(g,'#b51816',1.5,2,w-3,H-4);
    for(let j=0;j<7;j++){
       const cy=17+27.4*j;
       disc(g,'#e36a21',w/2,cy,7.2,8.1);
       for(let k=0;k<5;k++)dash(g,'#671b11',1.34,[w/2-4+((j+3*k)%7),cy-5+k*2],[w/2+4-(k%3),cy-4.5+k*2],[w/2-2.4+k,cy-2+k*2])
    }
 },246,false)
}
function pot(F,u,v,y=.155){
 F.disc(u,y+.147,v,.223,.158,.309,'#973d25',14);
 F.disc(u,y+.309,v,.241,.239,.046,'#b35333',14);
 F.disc(u,y+.335,v,.218,.212,.026,'#46362e',14);
 for(let k=0;k<6;k++){
   const a=k*2.398,t=u+Math.sin(a)*.18,z=v+Math.cos(a)*.139,b=y+.512+(k%3)*.19;
   F.link([u,y+.344,v],[t,b,z],.012,'#60573f',5);
   F.disc(t,b,z,.118,.047,.145,k%2?'#877044':'#586238',6)
 }
}
export function hotel(F,w){
 // Narrow edge of the freestanding menu board, stone landing and curved vestibule.
 F.b(-1.883,1.813,.239,1.507,3.331,.121,'#bb604d');
 F.b(-1.884,1.808,.319,1.496,2.877,.064,alloy);
 print(F,'酒店左墙绿框导视',-1.874,1.808,.357,1.452,2.823,'#fff1e4',directory,534,false);
 F.b(.697,.263,.673,3.913,.219,1.802,'#b1a396');
 F.b(.697,.372,.669,3.952,.064,1.85,'#cebfb1');
 F.b(.697,.219,1.711,3.933,.112,.306,'#b5a799');
 F.block(.697,.938,3.904,1.849);
 F.b(.716,1.429,.261,3.794,2.473,.168,'#242221');
 for(let i=-2;i<=2;i++)F.g(.714+i*.686,1.518,.356,.658,2.246,.03,'#213932');
 for(let a of [-1,1]){
    F.b(.718+a*1.686,1.476,.409,.296,2.423,.143,'#4b2624');
    springStrip(F,.718+a*1.686,1.451,.497,1.877);
    F.b(.715+a*1.15,1.576,.523,.063,2.257,.079,alloy)
 }
 const D=F.sub(.73,.519),r=1.072;
 D.disc(0,2.332,0,r+.032,r+.032,.149,alloy,42);
 D.disc(0,2.429,0,r+.047,r+.047,.047,steel,42);
 D.disc(0,.443,0,r+.031,r+.031,.06,'#938e86',42);
 D.disc(0,1.393,0,.038,.038,1.839,tin,12);
 for(let j=-8;j<=8;j++){
   const a=j*PI/16,x=Math.sin(a)*r,z=Math.cos(a)*r;
   if(j%2===0&&Math.abs(j)>=2)D.b(x,1.371,z,.028,1.816,.033,alloy,a);
   if(j===8||j>=-2&&j<2)continue;
   const m=a+PI/32,L=D.sub(r*.995*Math.sin(m),r*.995*Math.cos(m),m);
   L.g(0,1.371,0,.207,1.814,.024,j<0?'#194239':'#295352');
   L.b(0,.522,.011,.215,.08,.027,iron);
   L.b(0,1.281,.011,.215,.024,.014,'#798788')
 }
 for(let i=-1;i<=1;i++){
   const R=D.sub(0,0,i*PI*2/3+.749);
   R.g(0,1.358,.471,.027,1.741,.913,'#2c4843');
   R.b(0,1.364,.932,.036,1.737,.041,steel);
   R.b(0,1.261,.471,.038,.042,.908,tin)
 }
 D.b(0,2.336,1.093,.521,.134,.033,'#9d2221');
 for(const i of [-1,1]){
    const Q=D.sub(i*.598,.904,i*.638);
    Q.b(0,2.33,.033,.461,.121,.012,'#c9c8c4');
    Q.b(.039*i,1.219,-.006,.048,.548,.049,steel)
 }
 F.b(.661,3.19,.42,3.922,1.078,.113,black);
 print(F,'可临宁酒店近字',.656,3.191,.491,3.782,1.005,black,(g,W,H)=>{
   glyph(g,'可临宁连锁酒店',.558*W,64,.782*W,61,'#eee7d8','SimHei','bold',4);
   glyph(g,'clean',.091*W,68,.135*W,31,'#dbded6','Arial');
   glyph(g,'山东科技大学北门店',.423*W,144,.578*W,28,steel,'SimHei');
   for(let k=0;k<3;k++)fill(g,'#adb4ac',W*.77,128+k*14,.143*W,5)
 },274);
 for(let j=0;j<4;j++)F.disc(-.716+j*.938,3.813,1.466,.069,.076,.033,'#fff3c8',8);
 pot(F,-.977,1.198,.411);
 for(let j=0;j<3;j++)F.b(-1.296,.537,.638+j*.455,.039,.428,.041,alloy);
 F.b(-1.296,.698,1.09,.057,.045,.989,steel)
}
export function recessed(F,w){
 F.b(0,1.404,.261,w-.082,2.598,.131,'#17191c');
 F.b(.117,1.413,.345,w-.36,2.411,.063,'#282226');
 for(let i=0;i<3;i++){
   const x=-1.334+.579*i;
   F.g(x,1.476,.392,.524,2.238,.044,['#31201c','#24181a','#381d1f'][i]);
   F.b(x-.28,1.449,.427,.055,2.262,.027,iron);
   F.b(x,1.345,.44,.525,.062,.019,'#6a3832')
 }
 F.b(1.034,1.476,.406,1.158,1.897,.093,black);
 print(F,'美食城粉色竖画',1.034,1.485,.459,1.044,1.777,'#f1dbdc',(g,W,H)=>{
   for(let j=0;j<15;j++)dash(g,'#edc4ca',2.8,[0,2*j+7],[W*.579,92+j*1.68],[W,.5+j*3.71]);
   for(let i=0;i<2;i++)glyph(g,i?'食':'美',W*.517,64+i*67,W*.5,48,'#9e2942','KaiTi')
 },274);
 for(let s of [-1,1])F.b(s*(w/2-.069),1.501,.512,.124,2.717,.652,'#222328');
 for(let j=0;j<3;j++)F.disc(-1.22+j*1.12,2.631,.568,.036,.034,.023,'#e7ceb0',8);
 F.b(.029,2.656,.494,w-.087,.106,.723,'#1a191a');
 F.b(-.579,.281,.688,2.165,.175,.865,'#928679');
 F.block(0,.435,w-.048,.794);
}
export function courtBikes(G){
 // Offset the parking rail into the space between the door and the lane.
 for(const [u,z,a,i] of [[3.837,4.046,-1.63,1],[4.784,3.97,-1.25,7],[5.742,4.149,-1.38,1]])parked(G,u,z,a,i,.151,.947);
 G.b(4.931,.18,5.39,2.342,.069,.122,tin);
 G.block(4.931,5.39,2.364,.13);
 for(let j=0;j<4;j++){
    let x=4.081+.579*j;
    G.disc(x,.417,5.39,.056,.056,.442,'#179876',10);
    G.disc(x,.637,5.39,.06,.06,.038,'#40a48e',10)
 }
 for(const [x,z,small] of [[3.736,5.392,0],[1.673,4.262,0],[-.249,4.261,0],[2.715,5.256,1]]){
   const T=G.sub(x,z,x*.283);
   T.b(0,.174,0,.301,.062,.3,graphite);
   T.disc(0,.437,0,.043,.137,.492,small?verm:'#27282a',9);
   if(small)for(let j=0;j<2;j++)T.disc(0,.289+.21*j,0,.106-.04*j,.124-.04*j,.094,foam,9);
   T.block(0,0,.3,.3)
 }
}

function polygon(g,c,...coords){
 g.fillStyle=c;g.beginPath();
 for(let [x,y] of coords)g.lineTo(x,y);
 g.closePath();g.fill()
}
function panda(g,x,y,s,hat=false){
 g.save();g.translate(x,y);g.scale(s,s);
 const ink='#251b20',white='#f6efdc';
 for(const a of [-1,1])disc(g,ink,23*a,-17,9);
 disc(g,ink,0,32,25,28);disc(g,hat?'#a61922':'#ece4d6',0,35,20,24);
 disc(g,ink,0,0,30,25);disc(g,white,0,0,28.5,23.5);
 for(const a of [-1,1]){
   g.save();g.translate(12*a,-1);g.rotate(-a*.63);
   disc(g,ink,0,0,8,10);disc(g,white,0,-2,3.75);disc(g,ink,.5,-1,2.14);
   disc(g,white,.9,-2.1,.88);g.restore();
   disc(g,'#d98779',18*a,10,4,2.4)
 }
 disc(g,ink,0,6,3.9,2.9);
 dash(g,ink,1.2,[-5,10],[0,12],[5,10]);
 if(hat){
   disc(g,'#6d2217',0,-22,21,8);disc(g,'#cf2b18',0,-23,20,7);
   disc(g,gold,0,-30,4);
   dash(g,gold,2,[-16,26],[6,38],[-5,54]);
 }
 g.restore()
}
function wall(g,W,H){
 g.save();g.scale(W/900,H/220);
 for(let i=0;i<17;i++){
   const x=636+i*17,y=16+(i*27)%150;
   dash(g,'#407538',5,[x+27,191],[x-11,y+6],[x,-2]);
   for(let j=0;j<5;j++){
     const a=j%2?1:-1,b=y-18*j;
     polygon(g,j%2?'#145334':'#53a044',[x,b],[x+a*22,b+3],[x+a*35,b+22],[x+a*13,b+12])
   }
 }
 for(let j=0;j<34;j++){
   const x=j*28-4,y=20*Math.sin(j*.451)+191;
   disc(g,'#ededc7',x,y,37,28);disc(g,'#3182ac',x,y+5,34,24);disc(g,'#14648d',x,y+14,35,19)
 }
 panda(g,821,51,.812);panda(g,881,45,.771);
 panda(g,507,110,1.17,true);
 for(let [x,y,s] of [[509,180,1],[822,154,1.23]]){
    g.save();g.translate(x,y);g.scale(s,s);
    disc(g,'#721d1f',0,5,71,27);disc(g,'#ae2523',0,2,67,20);
    disc(g,'#502231',0,-4,63,14);
    for(let j=0;j<33;j++){
       disc(g,['#c8311f','#ea9721','#418037','#f1d897','#75311f'][j%5],-49+((j*21)%98),-21+((j*7)%19),7,6);
    }
    for(let i=0;i<5;i++)disc(g,'#f1b352',13*(i-2),12,2.1);
    g.restore()
 }
 for(let x of [155,289,389,619]){
   g.save();g.translate(x,181);g.rotate(x<314?.39:-.44);
   disc(g,copper,22,1,12,22);disc(g,'#e4b536',22,1,10,18);
   fill(g,'#fff4d6',-20,-30,42,57);fill(g,'#df8b11',-18,-26,37,49);
   for(let i=-1;i<=1;i++)fill(g,'#ffcd43',11*i-3,-21,6,42);
   for(let j=0;j<6;j++)disc(g,foam,-18+7*j,-25,8+j%3);
   g.restore()
 }
 g.restore()
}

export function grill(H,w){
 // Serving shutters and the mural share a plane, then project the physical sill.
 H.b(0,1.413,.284,w-.054,2.353,.143,'#a35c22');
 print(H,'烧烤棚下彩绘',0,1.399,.361,w-.107,2.307,'#c77d31',wall,337,false);
 for(const [x,l] of [[-2.834,2.243],[-.839,1.664],[2.204,1.245]]){
   const Q=H.sub(x,.381),edges=[-l*.5,0,l*.5];
   Q.b(0,1.637,0,l+.121,1.014,.083,iron);
   for(let j=0;j<2;j++){
     Q.g((j-.5)*l*.5,1.623,.047,l*.493,.912,.02,j?'#554335':'#353335');
     Q.b((j-.5)*l*.5,1.473,.081,l*.483,.035,.023,'#735144')
   }
   for(let u of edges)Q.b(u,1.625,.074,.033,.966,.057,alloy);
   Q.b(0,2.104,.074,l+.048,.038,.073,tin);
   Q.b(0,1.126,.118,l+.151,.055,.229,steel);
 }
 // Gathered sides of a red fabric tent. Geometry follows the knots and flares at the ground.
 const cloth=['#78131f','#ac1b2a','#8e1420','#ae1a2c','#8c1422'];
 for(let side of [-1,1]){
   const x=side*3.49;
   const levels=[[.241,.368,.14],[.65,.263,.097],[1.315,.114,0],[1.525,.161,0],[1.882,.266,.016],[2.20,.212,.05]];
   function knot(k,j){
      let [y,w,b]=levels[j],t=k/12*PI*2,r=w*(k%2?.88:1.11);
      return H.p(x+side*b+Math.sin(t)*r,y,2.015+r*.677*Math.cos(t))
   }
   for(let j=1;j<levels.length;j++)for(let k=0;k<12;k++){
     face([knot(k,j-1),knot(k+1,j-1),knot(k+1,j),knot(k,j)],cloth[k%5])
   }
   H.b(x,1.324,2.012,.268,.068,.221,'#711929');
   H.disc(x-side*.139,.208,2.043,.124,.144,.124,graphite,9);
   H.b(x-side*.165,.384,2.042,.099,.347,.087,tin);
   H.link([x,.411,1.832],[x,1.941,.677],.017,alloy,6)
 }
 for(let j=-6;j<=6;j++){
    const u=j*.544;
    H.link([u-.243,2.066,2.154],[u,2.034,2.156],.021,'#981728',5);
    H.link([u,2.034,2.156],[u+.287,2.076,2.154],.021,'#881425',5)
 }
 H.b(3.913,.562,.541,.671,.864,.081,'#ddd7c6');
 H.g(3.906,.556,.596,.538,.679,.043,'#387391');
 for(let x of [-3.3,3.04,4.119]){
   H.b(x,1.411,.397,.029,2.322,.051,'#ae6224')
 }
}
export function teaCorner(T){
 // White return facing the grill plaza. One service aperture, with a separate red roundel.
 T.b(0,1.816,.032,6.11,3.287,.123,'#e3ded6');
 T.b(0,3.037,.131,6.117,.989,.151,'#c9c2ba');
 print(T,'沪上阿姨北侧',0,3.036,.218,6.052,.94,'#ece6df',(g,W,H)=>{
   const x=W*.108;
   disc(g,'#b22536',x,99,82);
   disc(g,'#f4ded8',x+4,108,51,55);
   disc(g,'#b22536',x+9,112,47,44);
   disc(g,'#f4ded8',x+2,119,35,34);
   disc(g,'#aa2432',x-4,125,3.36);
   dash(g,'#ae253a',6,[x-26,108],[x+1,113],[x+34,108]);
   glyph(g,'沪 上 阿 姨',W*.409,76,W*.415,64,'#736765','SimHei','bold',3);
   glyph(g,'AUNTEA JENNY',W*.409,142,W*.333,28,'#806b68','Arial');
   fill(g,'#bbb2a4',W*.687,20,4,158)
 },224);
 for(let y of [2.544,3.557])T.b(0,y,.167,6.194,.067,.267,tin);
 T.b(-1.288,1.464,.124,2.224,1.27,.137,iron);
 T.g(-1.288,1.472,.208,2.089,1.128,.025,'#2a3638');
 T.b(-1.425,1.466,.244,.022,1.144,.063,graphite);
 T.b(-1.288,.811,.231,2.244,.045,.23,alloy);
 for(let i=0;i<7;i++){
   T.disc(-1.612+i*.159,.951,.191,.045,.037,.192,i%2?alloy:foam,7)
 }
 T.b(1.211,1.496,.119,1.609,1.796,.061,'#eae5dc');
 T.b(-.078,.247,.131,6.065,.167,.109,'#a59c92');
 for(let i=0;i<3;i++){
    const x=-2.872+i*2.778;
    T.link([x,3.517,.071],[x,3.771,.247],.017,tin,6);
    T.b(x,3.814,.226,.263,.154,.07,graphite);
    T.b(x,3.805,.268,.196,.098,.013,steel)
 }
}
