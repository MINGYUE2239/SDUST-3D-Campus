// S006. The listing shows a nominal 8 m depth, 4 m frontage and 30 m².
// The caption dimensions and the photo-fit (3.048 m between sign joints)
// disagree. Keep the public fascia in place. Fit the kitchen *inside* it.
// Local coordinates are the same as the eight-block facade before fasciaHeight.
// Left / right are from the pavement, photographs 3,5,9 and 10.
import {PI,face,tone,texture} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {print,fill,glyph,disc} from './market-print.mjs';
import {iron,foam,alloy,steel,tin,graphite,lampLine,cable} from './market-props.mjs';

export const kitchenDepth=8;
const yellow='#dea32f',milk='#f0eadb',metal='#aaa8a2',coal='#292628',blue='#214287';
const vtop=1.412;
const axis=PI/2;
let rnd;
function cold(F,w,h,part){
 part('金属');
 // Upright four-door cabinets. Viewed sideways from the centre aisle.
 F.b(0,h/2+.621,-.321,w,h,.646,metal);
 F.b(0,.607,-.353,w-.093,.143,.521,iron);
 F.b(0,h+.523,.012,w-.018,.185,.053,tin);
 for(let j=0;j<10;j++)F.b(-w*.378+j*.022,h+.503,.042,.012,.082,.009,iron);
 F.b(w*.338,h+.54,.044,.218,.096,.026,graphite);
 for(let j=0;j<3;j++)F.b(w*.308+j*.037,h+.546,.061,.018,.038,.006,j?'#ab3123':'#104e54');
 for(const s of [-1,1])for(let row=0;row<2;row++){
    const d=(h-.224)/2,y=.63+(row+.5)*d;
    F.b(s*w*.249,y,.008,w*.492,d-.018,.077,row?'#d2cfc7':'#aba89f');
    F.b(s*.043,y,.056,.023,d-.038,.021,iron);
    F.b(s*.081,y,.073,.032,d-.044,.059,steel);
    F.b(s*w*.269,y+.338*d,.052,w*.35,.012,.011,alloy)
 }
}
function table(F,x,z,w,d,h=vtop){
 F.b(x,(h+.612)/2,z,w,h-.612,d,metal);
 F.b(x,.584,z,w-.062,.09,d-.089,iron);
 F.b(x,h-.034,z,w+.027,.069,d+.021,steel);
 for(let s of [-1,1]){
    F.b(x+s*(w*.5+.011),(h+.647)*.5,z-.003,.027,h-.647,d-.04,alloy);
    for(let j=-1;j<2;j++)F.b(x+s*(w*.5+.027),h-.119,z+.21*j,.009,.026,.145,iron);
 }
}
function extractor(F,u,w){
 F.b(u,2.758,.68,w,.453,.111,'#88847e');
 F.link([u+w*.31,2.794,.661],[u+w*.31,3.04,.616],.194,alloy,15);
 // Folded triangular side returns and individual tilted grease filters.
 const y=2.591,v=.719,d=.681;
 F.b(u,y,v,w,.112,.074,alloy);
 F.b(u,2.986,.022,w,.109,.162,iron);
 F.b(u,2.931,d/2,w,.138,d,metal);
 for(let s of [-1,1]){
    const x=u+s*(w/2-.011);
    face([[x,2.53,.75],[x,3.038,.75],[x,3.038,.006],[x,2.701,.006]].map(p=>F.p(...p)),steel);
    F.link([x,2.536,.737],[x,2.676,.009],.016,alloy,5)
 }
 for(let i=0;i<25;i++){
    const x=u-w/2+(i+.5)*w/25;
    F.link([x,2.655,.07],[x,2.797,.647],w/55,i%3?'#4e5051':'#646462',4);
    F.link([x-.009,2.624,.066],[x-.009,2.767,.646],w/136,steel,4)
 }
 F.b(u,2.803,.711,w,.329,.069,steel);
 for(let s of [-1,1])F.b(u+s*w*.254,2.824,.75,w*.487,.304,.02,alloy);
 F.b(u,2.808,.764,.031,.352,.031,metal);
 F.disc(u,3.011,.409,.116,.146,.227,tin,14)
}
function cooker(F,part){
 part('金属');
 const H=F.sub(-1.435,-1.861,axis);
 table(F,-1.092,-2.108,.692,2.998);
 extractor(H,.146,2.224);
 part('铁板与炸锅');
 H.b(.066,1.513,.375,1.082,.212,.633,iron);
 H.b(.066,1.62,.378,1.067,.031,.618,'#564139');
 H.b(.066,1.689,.076,1.075,.128,.031,tin);
 for(const s of [-1,1]){
    H.b(.066+s*.521,1.659,.371,.034,.099,.562,'#817571');
    H.link([.039+s*.371,1.495,.692],[.039+s*.371,1.495,.759],.039,coal,9);
    H.b(.051+s*.332,1.652,.566,.186,.039,.049,'#d5aa71',s*.174)
 }
 H.b(.164,1.65,.291,.163,.01,.108,alloy,.3);
 H.link([.248,1.661,.316],[.482,1.687,.366],.014,'#93623d',6);
 H.b(-.872,1.56,.343,.566,.297,.544,alloy);
 for(let i=0;i<2;i++){
    H.b(-1.004+i*.263,1.712,.343,.244,.02,.493,steel);
    H.b(-1.004+i*.263,1.722,.343,.194,.013,.444,'#52402b');
    H.link([-1.014+i*.263,1.755,.381],[-.986+i*.263,1.839,.733],.011,coal,7)
 }
 const B=F.sub(-1.074,-1.635,.688);
 B.b(0,2.249,.015,.443,.437,.026,'#87adce');
 for(let s of [-1,1])B.link([s*.181,2.45,.013],[s*.181,2.639,.013],.004,graphite,4);
 print(B,'炸鸡立牌',0,2.249,.034,.434,.431,'#8bb0d2',(g,w,h)=>{
    for(let i=0;i<2;i++){
       glyph(g,i?'春游去':'带炸鸡',w*.5,62+84*i,w*.917,78,'#395d32','SimHei','bold');
       glyph(g,i?'春游去':'带炸鸡',w*.5,57+84*i,w*.823,62,'#fffbd5','SimHei','bold')
    }
 },169,false);
 for(let a of [-1,1]){
   H.link([-.432,1.474+a*.065,.048],[-.626,1.998,.109],.009,coal,5);
   H.link([-.541,1.473+a*.065,.048],[-.657,1.928,.06],.009,coal,5)
 }
 H.b(-.165,1.417,.666,.35,.01,.163,'#e0d7b1',.183);
 for(let a of [-1,1]){
   H.b(-.899+a*.05,1.77,.417,.012,.019,.216,alloy,a*.029);
   H.b(-.925+a*.056,1.777,.573,.012,.024,.137,a===1?'#bc5a2e':coal,a*.029)
 }
 for(let i=-1;i<2;i++)H.b(i*.94+.025,1.021,.741,.898,.633,.024,i%2?'#d4bc94':'#c8b389');
 for(let i of [-.52,-.398,.419,.563])H.b(i,1.133,.764,.019,.244,.04,iron);

 H.b(.71,2.269,.02,.275,.399,.014,milk);
 for(let i=0;i<12;i++)H.b(.703,2.413-i*.027,.032,.21,.004,.008,'#948979');
 H.b(.563,1.87,.05,.126,.15,.037,foam);
 H.b(.567,1.87,.081,.042,.071,.026,graphite);
 cable(H,[.565,1.859,.091],[.673,2.696,.093],.32,.009,coal);
 for(let s of [-1,1]){
    const x=.861+s*.093;
    H.disc(x,1.544,.438,.046,.057,.26,'#a54322',9);
    for(let i=0;i<7;i++)H.disc(x,1.503+i*.026,.438,.051,.054,.011,i%2?'#d18b3c':milk,11);
    H.disc(x,1.689,.438,.054,.052,.041,milk,10);
    H.disc(x,1.506,.577,.047,.051,.188,s===1?'#c58325':'#a65717',10);
    H.disc(x,1.615,.577,.019,.042,.038,foam,8)
 }
 // Return of the short translucent panel between the two work surfaces.
 F.b(-1.071,1.953,-3.074,.696,.92,.023,'#859ca8');
 F.b(-1.07,2.151,-3.046,.624,.441,.039,'#a7ad5c');
 F.b(-1.066,2.438,-3.059,.649,.091,.029,iron);
 F.b(-.74,1.95,-3.001,.018,1.046,.028,tin)
}
function shelf(F,u,v,d){
 const A=F.sub(u,v,-axis);
 for(const s of [-1,1])for(let n of [.061,.581])A.b(d*.484*s,1.528,n,.035,1.95,.038,steel);
 for(const y of [.681,1.274,1.917,2.391]){
    A.b(0,y,.319,d,.046,.594,tin);
    A.b(0,y,.626,d,.081,.027,steel)
 }
 for(const row of [0,1,2])for(let i=-1;i<=1;i++){
    let y=[.704,1.296,1.946][row],h=.185+.124*rnd();
    A.b(i*d*.302,y+h*.5,.338,d*.28,h,.42,['#b3956b','#e6e1d0','#9b764d'][(row+i+2)%3]);
    A.b(i*d*.302,y+h*.5,.552,d*.146,.058,.011,'#fff3d1')
 }
 for(let i=0;i<7;i++){
    A.disc(.119*i-.421,2.484,.315,.151,.145,.149,i<4?'#293036':'#f6f1ea',9)
 }
}
function stool(F,x,z,h,c,r){
 F.disc(x,.54+h,z,r,r,.079,c,16);
 F.disc(x,.506+h,z,r*1.03,r*1.03,.025,'#332826',16);
 for(let i=0;i<3;i++){
    const a=i*PI*2/3;
    F.link([x+r*Math.cos(a)*.94,.549,z+r*Math.sin(a)*.94],[x+r*Math.cos(a)*.58,.509+h,z+r*Math.sin(a)*.58],.024,iron,7)
 }
}
function right(F,part){
 part('金属');
 table(F,1.122,-1.67,.623,1.967);
 const A=F.sub(1.445,-1.631,-axis);
 part('备餐');
 print(A,'鸡排侧牌',-.092,2.286,.047,1.838,.825,'#302829',(g,w,h)=>{
    fill(g,'#9a2722',7,7,71,h-14);
    for(let j=0;j<6;j++)fill(g,'#fce7c5',16+10*j,23+5*(j%2),5,56);
    glyph(g,'正新鸡排',w*.602,49,w*.576,47,milk,'SimHei','bold');
    glyph(g,'超大',w*.561,114,w*.499,56,milk);
    for(let i=0;i<3;i++)fill(g,'#a98761',w*.348,163+i*9,w*.496-i*9,3)
 },154,false);
 for(let j=0;j<8;j++)for(let k=0;k<8;k++)A.b(.362+j*.075,.741+k*.016,.647,.054,.007,.009,iron);
 A.b(-.171,1.57,.176,.766,.287,.31,'#a6c7c5');
 A.b(-.165,1.715,.18,.786,.042,.329,'#cde2d9');
 A.b(.28,1.422,.337,.682,.02,.411,'#c5b89b');
 A.b(.237,1.441,.387,.413,.023,.275,'#e8dab4');
 A.b(-.532,1.521,.247,.415,.222,.348,alloy);
 A.b(-.532,1.736,.248,.394,.211,.346,'#7a9699');
 for(let j=0;j<4;j++){
   const x=-.519+.132*(j%2),z=.167+Math.floor(j/2)*.155;
   A.disc(x,1.913,z,.068,.062,.155,steel,12);
   A.disc(x,1.998,z,.069,.066,.015,iron,12)
 }
 A.b(-.989,1.07,.214,.433,.916,.329,alloy);
 shelf(F,1.448,-3.525,1.59);
 cold(F.sub(.79,-5.192,-axis),1.629,1.948,part);
 table(F,1.086,-6.648,.724,.885,1.34)
}
function tiles(F,w,d){
 const s=.476,n=17;
 for(let j=0;j<n;j++)for(let i=-3;i<=2;i++){
    const z=-(j+.5)*d/n,x=(i+.5)*s;
    F.b(x,.536,z,s-.006,.034,d/n-.005,tone('#cbc4b7',.825+.159*rnd()));

 }
 const key='北街 · 取餐间旧地砖';
 texture(key,768,768,(g,W,H)=>{
    fill(g,'#c8bfaf',0,0,W,H);
    for(let k=0;k<6;k++)for(let l=0;l<6;l++){
       const u=k*128,v=l*128;
       const c=['#aaa18f','#cbc4b3','#aea48e','#b0a08b','#beb7ad'][Math.floor(rnd()*5)];
       fill(g,c,u+2,v+1,125,125);
       for(let i=0;i<330;i++){
         const ex=Math.pow(rnd(),2.32)*61,ey=Math.pow(rnd(),2.55)*61;
         fill(g,i%5?'#e9e8dc87':'#78625557',u+(i%2?ex:123-ex),v+(i%3?ey:122-ey),.54+rnd()*7,1.07+rnd()*6);
       }
       for(let i=0;i<56;i++)fill(g,i%2?'#e4e0d7a4':'#66523d4c',u+.75+rnd()*114,v+rnd()*113,5+rnd()*9,1+rnd()*4);
    }
    for(let i=0;i<550;i++)fill(g,'#e5e3de72',rnd()*W,rnd()*H,.84+rnd()*4,6+rnd()*52)
 });
 F.paving(0,-d/2,6*s,d,.557,'#dedbd4',key,s*6);
 F.b(0,.503,-d*.5,w,.044,d,metal)
}
export function kitchen(F,w,part=()=>{}){
 rnd=seeded(623011);
 const d=kitchenDepth;
 part('地砖与墙面');
 tiles(F,w,d);
 for(let s of [-1,1]){
    F.b(s*(w/2-.043),1.763,-d/2,.086,2.536,d,yellow);
    F.b(s*(w/2-.094),1.194,-d/2,.027,1.281,d,milk);
    F.b(s*(w/2-.108),1.802,-d/2,.027,.106,d,coal);
    F.b(s*(w/2-.066),1.392,.068,.058,2.684,.144,'#565655');
    F.b(s*(w/2-.122),2.912,-d/2,.098,.144,d,milk)
 }
 F.b(0,3.062,-d/2,w,.113,d,'#e6dfd2');
 for(let j=0;j<18;j++)F.b(0,3.001,-.3-.443*j,w-.078,.008,.008,'#89877e');
 for(let j=0;j<4;j++){
    const z=-1.74*j-1.062;
    for(let x of [-.816,.018,.816]){
       if(j===0&&x<-.5)continue;
       if(Math.abs(x)>.5){
         F.b(x,2.992,z,.124,.036,.219,coal);
         for(let dz of [-.047,.047])F.disc(x,2.967,z+dz,.034,.032,.015,foam,9)
       }else{
         F.disc(x,2.988,z,.087,.092,.028,alloy,13);
         F.disc(x,2.974,z,.072,.073,.017,milk,13);
         lampLine(F,x,2.967,z,.107,.099)
       }
    }
 }
 F.b(0,1.715,-d,w,2.752,.112,yellow);
 F.b(.797,1.481,-7.935,.893,1.897,.023,graphite);
 F.b(.798,1.56,-7.913,.791,1.8,.033,'#395459');
 F.b(.79,1.072,-7.885,.728,.629,.023,'#494238');
 for(let s of [-1,1])F.b(.797+s*.436,1.504,-7.868,.059,1.98,.105,milk);
 F.b(.797,2.498,-7.865,.936,.084,.102,milk);
 F.link([.851,2.01,-7.874],[.851,2.01,-7.806],.241,alloy,17);
 for(let j=0;j<5;j++){
    let a=j*PI*.4;
    F.link([.851,2.01,-7.771],[.851+.224*Math.cos(a),2.01+.224*Math.sin(a),-7.775],.033,iron,6)
 }
 cold(F.sub(-.504,-7.196),1.484,1.976,part);
 part('纸箱');
 for(let j=0;j<4;j++){
    F.b(-.202,.715+j*.325,-6.711,.574,.324,.427,j%2?'#a9784b':'#bd8959');
    F.b(-.222,.715+j*.325,-6.487,.182,.104,.017,milk)
 }
 part('金属');
 table(F,-1.116,-5.056,.681,2.809);
 F.b(-1.036,1.451,-5.681,.395,.029,1.224,'#327268');
 F.b(-1.083,1.486,-4.221,.527,.033,.818,steel);
 F.b(-1.083,1.498,-4.221,.468,.021,.757,iron);
 F.link([-1.311,1.388,-4.421],[-1.311,1.939,-4.421],.021,alloy);
 F.link([-1.311,1.93,-4.421],[-1.109,1.93,-4.421],.024,alloy);
 F.link([-1.109,1.93,-4.421],[-1.109,1.881,-4.421],.027,alloy);
 part('备料');
 // Shelf, glassware, kettle and hanging cloth under the wall screen.
 const L=F.sub(-1.443,-5.521,axis);
 for(let s of [-1,1])for(let v of [.044,.528])L.b(.415*s,1.951,v,.03,1.142,.03,steel);
 for(let y of [1.978,2.434]){
   L.b(0,y,.28,.872,.038,.541,alloy);
   for(let j=0;j<3;j++){
      L.b(-.254+j*.248,y+.109,.32,.224,.192,.324,j?'#9c805f':'#ece6d9');
      L.b(-.254+j*.248,y+.109,.491,.103,.055,.012,foam)
   }
 }
 for(let j=0;j<5;j++)L.b(.171,2.659+.031*j,.321,.327,.029,.301,graphite,j*.131);
 L.b(.692,2.381,.043,.642,.443,.038,graphite);
 L.b(.692,2.381,.076,.603,.405,.044,'#648cab');
 for(let i=0;i<6;i++)L.b(.714,2.249+i*.052,.104,.458,.009,.011,'#adc0ca');
 L.b(.591,1.617,.333,.367,.371,.367,'#c5c1a4');
 L.b(.636,1.716,.518,.289,.192,.271,'#734239');
 L.b(.647,1.543,.627,.271,.284,.073,'#673b32');
 L.disc(-.674,1.563,.378,.079,.099,.251,'#6686a1',9);
 L.disc(-.674,1.702,.378,.071,.081,.042,tin,9);
 cable(L,[-.896,1.931,.358],[-.724,1.528,.221],.237,.006,graphite);
 cooker(F,part);right(F,part);
 part('座凳');
 stool(F,-.363,-3.418,.669,blue,.189);
 F.b(-.5,.941,-2.405,.241,.053,.393,'#8f5731');
 for(let s of [-1,1]){
   for(let t of [-1,1])F.b(-.5+s*.09,.732,-2.406+t*.166,.041,.411,.044,'#693a21');
   F.b(-.5,.728,-2.406+s*.161,.195,.047,.046,'#794832')
 }
 F.b(-.38,1.256,-3.398,.096,.024,.162,graphite,.23);
 F.disc(-.363,.568,-3.418,.211,.234,.056,steel,16);
 F.b(1.274,2.761,-4.645,.262,.314,1.01,milk);
 for(let n=0;n<5;n++)F.b(1.127,2.716+n*.017,-4.645,.02,.006,.92,iron);
 cable(F,[.073,2.993,-3.199],[.526,2.994,-4.442],.239,.008,graphite)
}
