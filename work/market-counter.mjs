// Counter fittings are derived proxies. No photographs or made-up prices.
import {PI,face,tone} from './mesh.mjs';
import {print,lines,bowls,title,disc,fill} from './market-print.mjs';
import {bottles,tray,steam,steel,tin,iron,alloy,graphite,foam,lampLine,wheel} from './market-props.mjs';
const blue='#2674ae',gold='#d78c21',warm='#f6cf89',red='#bd3928';

function hood(G,x,y,d,w){
 G.b(x,y,d,w,.093,.31,'#596062');
 for(let s of [-1,1]){
   const z=d+s*.14;
   face([G.p(x-w/2,y+.04,z),G.p(x+w/2,y+.04,z),G.p(x+.18,y+.34,z),G.p(x-.18,y+.34,z)],s<0?iron:alloy,null,null,s<0);
   face([G.p(x+w*.5*s,y+.04,d-.14),G.p(x+w*.5*s,y+.04,d+.14),G.p(x+.18*s,y+.34,d+.14),G.p(x+.18*s,y+.34,d-.14)],tin,null,null,s>0)
 }
 G.b(x,y+.411,d,.357,.166,.287,iron)
}
function striped(G,w){
 G.b(0,.648,-.046,w-.1,.939,.175,blue);
 for(let k=-3;k<=3;k++)G.b(w*k*.131,.691,.044,.129*w,.756,.033,k%2?'#e6b34c':blue);
 G.b(0,1.109,-.097,w-.108,.107,.521,alloy);G.b(0,1.156,-.069,w-.134,.027,.539,steel);
 G.b(0,2.368,-.007,w,.46,.154,blue);G.b(0,2.638,.061,w,.092,.206,tin);
 G.b(0,2.91,.011,w+.065,.588,.206,gold);
 G.b(0,3.211,.035,w+.082,.049,.232,steel);
 lampLine(G,0,2.126,-.082,w*.818,.072)
}
export function dualWindow(F,w,d){
 // One L-shaped counter. No internal wall at the corner. Both outward
 // signs read 冰糖葫芦 but there is just one address and one camera ID.
 F.b(0,.222,-d/2,w,.133,d,iron);
 F.b(0,2.467,-d/2,w,.221,d,tin);
 F.b(0,1.406,-d+.066,w,2.513,.119,blue);
 F.b(w*.5-.058,1.407,-d/2,.116,2.512,d,blue);
 F.b(w*.5-.126,1.782,-d/2,.039,1.252,d-.17,'#efeac9');
 F.b(0,1.71,-d+.132,w-.147,1.468,.026,'#b6c5b9');
 for(const x of [-w*.5+.06,w*.5-.06])for(const z of [-.022,-d+.061]){
   F.b(x,1.423,z,.172,2.546,.198,blue);F.b(x,1.435,z+.093,.086,2.566,.024,'#3881b4')
 }
 const A=F.sub(-w*.5,-d*.5,-PI/2);
 striped(F,w);striped(A,d);
 print(A,'冰糖葫芦横街转角',0,2.916,.124,d-.058,.533,'#dfa62a',title('冰糖葫芦',foam,'SimHei',.613,1.43),165);
 const n=33;
 for(let i=0;i<n;i++){
    const x=(i/n-.5)*d,X=x+d/n,c=i%2?foam:'#274b70';
    face([A.p(x,2.56,.099),A.p(X,2.56,.099),A.p(X,2.344,.578),A.p(x,2.344,.578)],c);
    A.b((x+X)*.5,2.292,.568,d/n,.132,.032,c)
 }
 // Chilled glass cabinet seen from the cross street.
 A.b(0,1.08,-.095,d*.81,.397,.61,'#b2b7a2');
 for(let i=-1;i<=1;i++)tray(A,i*.693,1.281,-.187,.64,.304,i+2);
 for(let x of [-1.238,-.415,.415,1.238]){
    A.link([x,1.302,.21],[x,1.716,.061],.019,tin);
    A.b(x,1.581,-.394,.032,.521,.032,alloy)
 }
 A.g(0,1.49,.154,2.422,.367,.013,'#b5bfb1');
 A.b(0,1.722,-.16,2.493,.045,.53,steel);
 print(A,'横街白灯箱',0,1.987,-.008,2.454,.285,'#fffbe9',title('冰 糖 葫 芦','#a13221','SimHei',.51),63);
 F.b(.832,.857,.097,.891,.476,.058,'#e4b632');
 for(let z of [.788,.893,.968])F.b(.841,z,.135,.628,.02,.009,'#a66331')
}

export function returnHatch(G,w,d){
 // South return of the blue door. Side text is kept distinct from the
 // short white lettering on the end above the barrel.
 const A=G.sub(0,-d,PI),B=G.sub(w/2,-d/2,PI/2);
 for(const [F,L] of [[A,w],[B,d]]){
    F.b(0,1.558,.029,L,2.738,.055,blue);
    F.b(0,3.008,.042,L+.015,.631,.224,'#c3852d');
    print(F,'驴火回头'+L,0,3.016,.162,L-.091,.591,'#cd8c2a',title(L===w?'驴肉火烧':'宇森驴肉火烧',foam,'SimHei',.538,1.368),153);
    F.b(0,3.333,.038,L+.045,.042,.256,steel);
    F.b(0,.26,.085,L,.186,.115,'#235883');
    for(let j=-2;j<=2;j++)F.b(j*L*.19,.668,.082,L*.089,.65,.092,'#e1b149')
 }
 B.b(-.33,1.776,.124,d*.681,1.264,.162,'#675337');
 B.b(-.316,1.179,.216,d*.677,.121,.459,tin);
 for(let i=0;i<3;i++)tray(B,i*.59-.802,1.241,.178,.52,.296,i);
 lampLine(B,-.343,2.39,.214,d*.581);
 print(B,'火烧黄竖牌',.778,1.757,.239,.5,.829,'#e3bc44',lines(['驴肉',.5,.241,.795,.19,'#422623'],['火烧',.5,.648,.79,.295,'#933625']),107);
 const n=33,W=d-.129;
 for(let j=0;j<n;j++){
   const x=W*((j+.5)/n-.5),c=j%2?foam:'#325784';
   B.b(x,2.537,.321,W/n,.029,.503,c);B.b(x,2.461,.573,W/n,.171,.035,c)
 }
}

export function serviceWindow(F,w,d,name){
 const porridge=name==='粥、馅饼、酸辣粉',tang=name==='旭日小香锅',cake=name==='许师傅熏肉大饼';
 const pancake=name==='煎饼果子'||name==='临沂菜煎饼',fried=name==='潍坊炸串',sea=name==='小海鲜';
 const y=1.169;
 if(![porridge,tang,cake,pancake,fried,sea].some(Boolean)&&!['地瓜坊','凉皮卷饼','特色炒米粉（西墙）'].includes(name))return false;
 // Warm tiled hatch, service lamps, raised lids. Menu artwork is generic.
 const col=porridge?'#a1856e':sea?'#92b1aa':tang?'#dfb34d':fried?'#9e3927':'#d6bc90';
 F.b(0,1.515,-d+.109,w-.263,1.657,.069,col);
 for(let i=-3;i<=3;i++)F.b(i*w*.119,1.697,-d+.152,.009,1.28,.021,tone(col,.853));
 F.b(0,1.15,-d+.291,w-.277,.07,.451,alloy);
 F.b(0,1.083,-d+.41,w-.311,.177,.124,iron);
 lampLine(F,0,2.322,-.278,w*.763,.081);
 const side=(s,bg=red)=>{
   const X=F.sub(s*(w*.5-.423),.042);
   X.b(0,1.717,0,.481,1.045,.05,'#66362b');
   print(X,'服务窗口'+bg+name+s,0,1.71,.035,.44,.976,bg,(g,W,H)=>{
      const alt=(name.charCodeAt(0)+(s+1)/2)%4;
      if(alt%2===0){
         for(let j=0;j<(alt?3:2);j++){
            disc(g,'#eed6a2',W*.5,33+j*44,16);
            disc(g,'#ab5828',W*.5,33+j*44,11);
            for(let m=0;m<7;m++)fill(g,m%2?'#d0954d':'#779342',W*.46+Math.sin(m)*6,30+j*44+Math.cos(m)*7,4,3)
         }
      }else{
         for(let j=0;j<8;j++){
            fill(g,'#dfb37e',9,19+j*14,21+(j+alt)%3*5,4);
            fill(g,'#dfb37e',49,19+j*14,7,3.6)
         }
      }
   },152,false);
   for(let j=0;j<5;j++)X.b(0,1.274+j*.037,.043,.339,.017,.005,warm)
 };
 if(porridge){
    side(-1);side(1,'#6e3223');
    for(let i=-1;i<=1;i++){
       const u=i*.458;
       F.disc(u,y+.234,-.188,.201,.192,.468,alloy,18);
       F.disc(u,y+.469,-.181,.21,.206,.047,steel,18);
       F.b(u,y+.503,-.178,.094,.035,.031,graphite);
       for(const s of [-1,1])F.b(u+s*.189,y+.369,-.171,.067,.061,.083,iron)
    }
 }else if(tang){
    hood(F,-.483,2.018,-1.124,.943);
    for(let j=0;j<4;j++)F.b(-.483,1.311+j*.147,-1.15,.891,.055,.553,graphite);
    side(1,'#e5b449');steam(F,-.672,y,-.209,2,.207);
    for(let i=0;i<3;i++)tray(F,-.207+i*.387,y,-.117,.347,.347,i+1);
    bottles(F,-1.043,y,-.061,2,.92)
 }else if(cake||pancake){
    side(1);F.b(-.509,2.13,-.679,1.061,.084,.117,iron);
    const x=-.264;
    F.disc(x,y+.072,-.245,.486,.473,.157,graphite,24);
    F.disc(x,y+.157,-.24,.415,.403,.028,cake?'#b8793c':'#dbad6f',21);
    for(let j=0;j<4;j++)F.b(x+.037*j,y+.184,-.246+j*.051,.267-.022*j,.019,.036,j%2?'#6c7a38':'#a04730',j*.357);
    F.b(x-.221,y+.211,-.195,.43,.019,.021,'#795033',.865);
    steam(F,.594,y,-.133,3,.163,true);bottles(F,-.834,y,-.164,3)
 }else if(sea||fried){
    F.b(0,2.004,.043,w-.376,.319,.065,iron);
    print(F,'横街灯牌'+name,0,2.004,.081,w-.406,.298,sea?'#e9b23b':'#b61d14',bowls(6),92);
    for(let i=0;i<5;i++){
       const u=(i-2)*.457;
       tray(F,u,y,-.115,.406,.356,i);
       if(fried)for(let j=-2;j<=2;j++)F.link([u+.049*j,1.273,-.105],[u+.049*j+.087,1.593,-.214],.007,'#bea071',4)
    }
    if(sea){
       F.g(0,1.511,.251,w-.561,.358,.014,'#839997');
       F.b(0,1.704,-.08,w-.523,.044,.711,alloy);
       F.b(0,1.042,.311,w-.5,.241,.061,red);
       print(F,'冷柜横条',0,1.034,.351,w-.561,.213,red,bowls(6),75,false)
    }
 }else if(name==='地瓜坊'){
    // Deep white window, low stack on the right, no canvas valance.
    F.b(0,1.072,.058,w-.366,.183,.343,steel);
    for(let j=0;j<4;j++)tray(F,(j-1.5)*.523,1.183,-.126,.496,.453,j===2?0:1);
    for(let i=0;i<6;i++)F.disc(.836,1.352+i*.061,-.094,.163,.153,.057,foam,12);
    lampLine(F,0,2.234,.12,w-.467,.097)
 }else{
    side(-1);side(1);
    for(let i=-1;i<=1;i++)tray(F,i*.449,y,-.053,.417,.371,i+2);
    hood(F,0,2.014,-1.131,1.036);
    bottles(F,-.263,1.201,-d+.334,7)
 }
 return true
}

// Empty turquoise electric cargo trike, modelled from the broadside in
// the street walk. Wheels and rear box are separate from the scooter set.
export function cargoTrike(F){
 const c='#216779',edge='#397b89',tire='#23282a';
 F.block(0,0,2.579,1.041);
 for(let s of [-1,1])wheel(F,-.658,.426,s*.492,.214,c);
 wheel(F,1.026,.422,0,.213,c);
 F.link([-.661,.423,-.491],[-.661,.422,.496],.066,graphite,9);
 F.b(-.078,.496,0,2.106,.114,.283,graphite);
 F.b(-.42,.711,0,1.706,.136,1.082,c);
 F.b(-.469,.786,0,1.539,.049,.969,'#596c6c');
 for(let s of [-1,1]){
    const z=s*.522;
    F.b(-.472,.941,z,1.639,.394,.05,edge);
    F.b(-.472,1.152,z,1.685,.048,.069,c);
    for(let j=0;j<5;j++){
       const x=-1.111+.319*j;
       F.b(x,.927,z+s*.027,.261,.232,.021,'#1d5e71');
       F.b(x,1.039,z+s*.043,.256,.011,.019,'#488898')
    }
    for(let x of [-1.206,-.432,.239]){
       F.b(x,.758,z+s*.041,.114,.086,.057,iron);
       F.b(x,.773,z+s*.067,.067,.041,.036,tin)
    }
    F.b(-1.323,.651,s*.446,.051,.14,.09,red);
    F.b(-.47+s*.807,.929,0,.064,.43,1.061,c);
    F.b(.478,.613,s*.243,.615,.048,.114,edge);
    F.link([1.037,.422,s*.12],[.836,1.318,s*.091],.029,alloy,7);
    F.link([.838,1.341,s*.11],[.776,1.387,s*.366],.022,graphite,7);
    F.link([.809,1.383,s*.283],[.796,1.393,s*.398],.031,tire,7);
    F.link([.814,1.361,s*.23],[.839,1.637,s*.362],.011,tin,6);
    F.link([.853,1.634,s*.366],[.891,1.643,s*.367],.063,graphite,9)
 }
 F.b(.416,.764,0,.281,.342,.597,c);F.b(.448,.977,0,.382,.119,.64,tire);
 F.b(.281,1.121,0,.081,.311,.667,tire);F.b(.737,.876,0,.191,.693,.391,c);
 F.b(.963,1.234,0,.179,.156,.205,tire);F.link([1.053,1.233,0],[1.076,1.232,0],.072,foam,11);
 F.b(-.438,1.179,.007,1.39,.046,.968,'#c9bea5',.025);
 F.b(-.424,1.208,.436,1.336,.034,.026,'#9e8f75')
}
