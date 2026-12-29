// Observations from the walk toward Yuanbaoshan Road, BV1uEAZzTEyf 00:07–01:11.
// Use the registered mast feet, not assumed lane centrelines. Signal phases,
// spacing of the hoops, and the parked vehicles are a static reconstruction.
import {PI,face,group} from './mesh.mjs';
import {frame,sides} from './site-kit.mjs';
import {fill,disc,dash,glyph,print} from './market-print.mjs';
import {parked,iron,tin,graphite,steel,alloy,foam,cable} from './market-props.mjs';
import {car} from './market-parked.mjs';
const rail='#e9ebe4',back='#b1b5af',dark='#2f3435',red='#b51829',navy='#204b8a',dirt='#767573',slate='#5b6264';
const rack='proto_streetArch';
function section(high){
 group(rack+high);
 const F=frame(0,0),L=3,height=high?.971:.553,count=high?12:13,b=.151;
 F.b(0,b,0,L,.072,.046,rail);
 F.b(0,height*.574,0,L,.046,.035,'#d7d8d3');
 F.b(-L/2,.094,0,.252,.066,.386,graphite);
 F.b(-L/2,.131,0,.194,.055,.196,slate);
 F.b(-L/2,.09,0,.083,.046,.487,dark);
 F.b(-L/2,height*.49,0,.043,height*.787,.054,rail);
 F.b(-L/2,height*.655,0,.052,.092,.056,'#c13e2d');
 for(let j=0;j<count;j++){
   const u=(j+.5)*L/count-L/2,r=(L/count-.049)/2,h=height-r;
   for(const s of sides)F.b(u+r*s,(b+h)*.5,0,.018,h-b,.019,rail);
   const point=a=>[u-Math.cos(a)*r,h+Math.sin(a)*r,0];
   for(let k=0;k<6;k++)F.link(point(k*PI/6),point((k+1)*PI/6),.0113,rail,5)
 }
}
export function hoopFence(G,median){
 section(0);section(1);
 group('北门小吃街／渭河路圆拱隔离栏');
 for(const [z,length] of [[-923.421,62.107],[-940.338,62.107],[median,62.78]]){
    let x=-78.157,n=21,w=length/n,high=+(z===median);
    G.block(x+length/2,z,length,.212);
    for(let i=0;i<n;i++){
       const u=x+(i+.5)*w;
       G.instance(rack+high,u,.123,z,w/3,0,1);
       if(high&&i%4===3){
         const P=G.sub(u,z,-.483);
         P.b(0,.789,0,.198,.297,.046,'#e9dc9a');
         for(let j=0;j<2;j++)for(let s of sides)P.b(.041*s,.719+j*.14,.028,.076,.118,.024,j===+(s>0)?red:'#ead588')
       }
    }
    const B=G.sub(x+length,z);
    B.b(0,.212,0,.259,.121,.521,dark);
    B.b(0,.299,0,.157,.094,.252,'#675f54');
    B.b(0,.443,0,.062,.319,.084,rail);
    B.b(0,.506,0,.083,.087,.091,'#d33a24')
 }
 group('北门小吃街／渭河路标线及隔离栏')
}
function stack(A){
 // Facing the crossing. Three roundels in the same panel. The 40 is
 // transcribed only where it is legible in this particular photograph.
 A.b(0,4.338,.161,1.101,3.494,.059,rail);
 print(A,'元宝山路北行侧三牌',0,4.338,.201,1.084,3.457,'#f5f4ec',(g,w,h)=>{
    const x=w/2;
    for(let j=0;j<3;j++){
      const y=35+65*j;
      disc(g,'#b40e25',x,y,28.3);
      disc(g,j?'#fcfaf4':'#164da3',x,y,23.83);
      if(!j)for(let s of sides)dash(g,'#c22037',4.18,[x-18,y-18*s],[x+18,y+18*s]);
      if(j===1){
         fill(g,'#282627',x-15,y-3.1,10,6.2);
         g.fillStyle='#282627';g.beginPath();g.moveTo(x-6,y-3);g.lineTo(x+7,y-11);g.lineTo(x+7,y+11);g.lineTo(x-6,y+3);g.fill();
         for(let a of [11,16])dash(g,'#292629',1.7,[x+a-2,y-a*.52],[x+a,y],[x+a-2,y+a*.52]);
         dash(g,'#b40e25',3.8,[x-18,y-18],[x+18,y+18])
      }
      if(j===2)glyph(g,'40',x,y,32.1,24.8,'#171719','Arial','bold')
    }
 },431,false)
}
function signal(A,u,y,index){
 const B=A.sub(u,0),left=index===0;
 for(const s of sides){
   B.b(s*.715,y+.273,0,.068,.539,.046,steel);
   B.b(s*.715,y+.306,.084,.086,.058,.176,steel)
 }
 B.b(0,y,0,2.109,.638,.238,'#1e2428');
 B.b(0,y,-.137,2.078,.617,.081,'#929995');
 for(let j=-1;j<=1;j++){
    const C=B.sub(.667*j,.006);
    C.b(0,y,-.183,.573,.486,.031,'#8b928f');
    for(const t of [-1,1])C.b(t*.271,y,-.194,.018,.482,.036,tin);
    C.b(0,y+.282,.238,.563,.05,.278,'#15171a');
    for(let t of sides)C.b(.252*t,y+.143,.218,.034,.234,.182,'#14181b');
    C.link([0,y,.115],[0,y,.171],.227,graphite,15);
    C.link([0,y,.163],[0,y,.185],.189,['#401816','#433927','#153632'][j+1],16);
    if(j===-1){
       if(!left)C.link([0,y,.185],[0,y,.196],.167,'#fa3125',18);
       else for(let [a,b] of [[[.127,0],[-.119,0]],[[-.12,0],[-.023,.104]],[[-.119,0],[-.023,-.102]]])
         C.link([a[0],y+a[1],.196],[b[0],y+b[1],.196],.022,'#ff3021',7)
    }
 }
}
export function boxMast(G,x,z,a,board){
 const A=G.sub(x,z,a),H=6.936;
 A.b(0,.271,0,1.083,.277,.544,'#aaa8a1');
 A.block(0,0,1.098,.542);
 for(let j of sides){
   A.b(.442*j,H*.5+.142,0,.17,H-.12,.247,rail);
   A.b(.442*j,.338,0,.239,.304,.32,back);
   for(let t of sides)A.disc(.451*j,.411,.211*t,.036,.039,.084,steel,6)
 }
 for(const h of [.496,1.358,2.433,H-.823,H])A.b(0,h,0,1.023,.141,.222,rail);
 A.b(0,4.384,-.006,.782,3.811,.075,'#b5bcb8');
 A.b(0,4.381,.063,.721,3.708,.057,'#c7ccc7');
 A.b(5.704,H,0,10.853,.225,.193,rail);A.b(5.752,H+.114,.002,10.877,.036,.21,foam);
 for(let j of [.751,4.374,7.562,10.986])A.b(j,H,0,.048,.249,.23,'#c6c9c3');
 for(let [i,u] of [5.921,10.006].entries())signal(A,u,H-.413,i);
 if(board)stack(A.sub(0,0,PI));
 else{
   for(let s of [-1,1]){
     A.b(0,.948,.12*s,.291,.194,.007,'#969e9b');
     for(let j=0;j<3;j++)A.b(0,.888+j*.052,.132*s,.191,.014,.008,'#caccc5')
   }
 }
}

// Street furniture visible between the blue-glazed corner and the portal.
function notices(G){
 const F=G.sub(28.13,-956.536,-1.966);
 for(let j=0;j<4;j++){
    const A=F.sub((j-1.5)*1.597,(j%2)*.077,(2-j)*.023);
    const frame=j===0?'#405846':j===1?'#32587b':j===2?'#475156':'#7f3b3c';
    A.block(0,0,1.513,.168);
    for(let d of sides){
       const x=.727*d;
       A.b(x,1.078,0,.057,1.824,.058,frame);
       A.b(x,.201,0,.121,.154,.142,'#a3a09a');
       A.b(x,1.961,-.028,.069,.087,.12,steel)
    }
    A.b(0,1.428,0,1.528,1.089,.072,frame);
    A.b(0,1.969,0,1.594,.042,.246,dark);
    print(A,'公告框'+j,0,1.426,.046,1.422,.977,j===3?'#aa3035':'#f3ede2',(g,w,h)=>{
       // The frame colours and typographic weights are visible, not the body text.
       if(j===3){
         glyph(g,'小吃街招商',.5*w,74,.686*w,43,'#f8eee3','SimHei');
         for(let k=0;k<3;k++)fill(g,'#e0aea0',.19*w,126+12*k,w*(.609-.049*k),4)
       }else{
         fill(g,j===1?'#205596':'#923735',.256*w,13,.493*w,10);
         for(let u of [-1,1])fill(g,'#aa664e',13,30+148*(1+u)*.5,w-26,1.8);
         const n=j===0?2:1;
         for(let x=0;x<n;x++)for(let k=0;k<12;k++){
           const len=(w*.886/n)*(k%4===3?.617:k%3?.942:.822);
           fill(g,k%5===1?'#956656':'#746961',(.057+.46*x)*w,42+11*k,len,2.478)
         }
       }
    },111,false)
 }
 const bin=G.sub(27.701,-952.926,-.79),mint='#639185';
 bin.b(0,.857,0,.827,1.414,.629,mint);
 bin.b(0,1.611,0,.937,.089,.688,'#78968b');
 bin.b(0,1.431,.317,.663,.162,.037,iron);
 bin.b(0,1.437,.341,.563,.111,.031,'#3f594f');
 bin.b(-.023,.831,.325,.421,.366,.012,'#aabaaa');bin.block(0,0,.844,.694);
 // Two staggered short pale stone bollards, observed looking northeast.
 for(let i=0;i<2;i++){
    const A=G.sub(25.164+1.04*i,-957.613+.398*i,-.23);
    A.b(0,.419,0,.237,.533,.229,'#b4a797');
    A.b(0,.616,0,.242,.036,.232,'#867b71');
    A.b(0,.691,0,.242,.029,.238,'#d8c8b1');A.block(0,0,.249,.242)
 }
}
function utility(G){
 const F=G.sub(23.956,-966.258,-.083);
 F.b(0,.289,0,3.125,.397,2.839,'#9c9485');
 F.b(0,1.862,0,2.927,2.851,2.642,'#c1b8a1');
 F.block(0,0,3.169,2.862);
 for(let s of sides){
    const A=F.sub(0,s*1.339,s<0?PI:0);
    for(let t of sides){
      const B=A.sub(.671*t,0);
      B.b(0,1.858,0,1.331,2.641,.134,'#dbdace');
      B.b(-t*.439,1.765,.081,.035,.21,.019,graphite);
      for(let j=0;j<7;j++)B.b(0,.766+j*.046,.079,1.057,.019,.042,'#aaa8a4')
    }
    F.b(s*1.487,1.84,0,.089,2.784,2.741,'#bda784')
 }
 F.b(0,3.293,0,3.167,.199,2.832,'#846b54');
 F.b(0,3.408,0,2.984,.049,2.69,'#9f8771');
 function whiteFence(A,w){
   const N=Math.ceil(w/.216);
   A.block(0,0,w,.107);
   for(let y of [.454,1.061])A.b(0,y,0,w,.066,.058,rail);
   for(let i=0;i<N;i++){
      const x=(i+.5-N/2)*w/N;
      A.b(x,.717,0,.067,1.073,.077,'#e5e5df');
      A.disc(x,1.304,0,.001,.055,.107,rail,4)
   }
 }
 whiteFence(F.sub(0,2.011),4.038);whiteFence(F.sub(-2.019,-.291,-PI/2),4.656);
 const R=G.sub(29.145,-965.861,-1.479);
 R.b(0,1.443,0,3.347,2.597,2.416,'#31292a');
 for(let i=0;i<22;i++)R.b(-1.61+i*.154,1.403,1.228,.112,2.536,.037,i<14?'#302d2e':'#a92025');
 for(let s of sides)R.b(s*1.683,1.419,0,.075,2.551,2.464,s>0?'#ad2424':'#36292c');
 R.b(0,2.811,.024,3.694,.143,2.735,iron);
 for(let j=0;j<16;j++)R.b(-1.653+j*.221,2.901,.05,.039,.035,2.684,tin);
 R.block(0,0,3.412,2.574);
 const A=R.sub(2.484,1.976,.883);
 A.disc(0,1.714,0,.063,.073,3.148,'#22528a',10);
 A.block(0,0,.177,.186);
 A.b(0,2.636,.072,.684,.877,.059,rail);
 print(A,'公示栏台阶图',0,2.641,.111,.615,.79,navy,(g,w)=>{
   for(let i=0;i<4;i++)fill(g,rail,16+i*27,141-i*19,27,22+i*19);
   disc(g,rail,64,33,12);
   dash(g,rail,8,[38,92],[56,55],[73,86],[98,73]);
   dash(g,rail,9,[56,55],[62,84],[49,116]);
   fill(g,rail,20,178,w-40,4)
 },132,false);
 const M=G.sub(29.588,-960.417,-.955);
 M.block(0,0,.808,.471);M.b(0,1.274,0,.812,2.211,.446,steel);
 print(M,'转角食街',0,1.258,.228,.761,2.074,'#efbe37',(g,w)=>{
   for(let [i,c] of [...'美食街'].entries())glyph(g,c,.489*w,38+i*63,.631*w,47,'#292326','SimHei','bold',3)
 },262,false)
}
function bikeBay(G){
 for(let [j,z] of [-953.438,-954.371,-955.004,-956.312,-956.983,-958.755,-959.867,-960.808].entries()){
   const x=-1.014-.068*(j%2);
   parked(G,x,z,PI+.081-.039*(j%3),j%3?5:6,.156,.915);
   G.paving(-.126,z,.047,.512,.147,'#d6d2c4')
 }
 for(let i=0;i<3;i++)parked(G,21.228+.379*(i%2),-965.43-i*.831,1.023,i===1?2:6,.172,.847);
 for(let i=0;i<5;i++){
    const x=19.829+[.0,.132,-.23,-.067,.112][i],z=-971.336-i*5.41;
    car(G.sub(x,z,1.543+.027*(i%3)),4.411+i*.014,1.793,1.541-.065*(i%2),['#e1ded8','#5e686e','#2c3238','#f2e8d2','#515058'][i],i%2)
 }
}
function cornerTiles(G){
 const color='#ddbd91',t='人行道 · 透水砖';
 G.poly([[-17.824,-942.667],[-12.161,-942.637],[-7.497,-948.011],[-2.476,-954.669],[-2.436,-965.675],[-4.445,-965.389],[-4.461,-956.001],[-14.486,-945.181],[-17.834,-945.1]],.148,color,t,3.586);
 G.poly([[32.23,-943.02],[25.228,-948.584],[21.998,-959.304],[22.049,-977.587],[30.045,-977.683],[34.987,-967.245],[36.119,-960.323],[33.12,-958.523],[31.186,-953.091],[30.87,-948.462]],.161,'#d9b896',t,3.725);
 function guide(A,w,y){
   A.paving(0,0,w,.327,y,'#cd9f58');
   for(let j=-2;j<=2;j++)A.paving(0,j*.063,w,.034,y+.009,'#e4be84');
   for(let i=0;i<Math.floor(w/.36);i++)A.paving(-w/2+(i+1)*.36,0,.009,.329,y+.011,'#b59763')
 }
 guide(G.sub(-8.443,-949.254,.859),13.27,.16);
 guide(G.sub(-3.371,-959.452,PI/2),10.316,.16);
 guide(G.sub(26.978,-954.882,1.013),12.678,.168);
 guide(G.sub(23.638,-960.36,1.535),1.217,.169);
 for(let [x,z] of [[27.04,-951.768],[24.117,-955.961],[-4.886,-953.671]]){
   const A=G.sub(x,z,.086);
   A.b(0,.154,0,.558,.032,.657,'#807568');
   for(let j=-3;j<=3;j++)A.b(j*.067,.174,0,.021,.009,.564,'#585752')
 }
}
export function approach(G){
 group('北门小吃街／元宝山路街角');
 cornerTiles(G);notices(G);utility(G);bikeBay(G);
 const C=G.sub(3.986,-958.854,-PI/2);
 // Hooked left-turn marking on the southbound approach.
 C.paving(0,0,4.258,.181,.147,'#d9d4cc');
 C.poly([[.565,0],[1.746,-1.279],[1.073,-1.32],[1.118,-1.78],[2.399,-1.581],[2.151,-.438],[1.889,-.781],[.973,.114]],.149,'#e2dcd6');
 C.poly([[-1.055,0],[.301,1.267],[-.257,1.235],[-.201,1.733],[.936,1.579],[.808,.521],[.43,.867],[-.472,-.026]],.149,'#e2dcd6');
 // Narrow double-sided green street marker behind the east signal.
 const roadTag=G.sub(22.308,-958.957,-PI/2);
 roadTag.disc(0,1.713,0,.046,.052,3.192,'#66716d',9);
 roadTag.block(0,0,.106,.112);
 roadTag.b(0,3.166,0,1.945,.558,.084,foam);
 for(let a of sides)roadTag.sub(0,a*.051,a<0?PI:0).b(0,3.204,.003,1.911,.402,.024,'#267364');
 // Boxes on a slim central post, backs visible from the walk.
 const T=G.sub(10.296,-962.928,.05);
 T.disc(0,4.26,0,.048,.057,7.942,alloy,7);
 T.b(0,5.725,0,1.111,1.437,.114,'#c7c4bf');
 T.b(0,4.601,0,1.128,.649,.114,'#b9b7b0');
 for(let h of [4.452,4.721,5.351,5.86,6.21])T.b(0,h,.088,1.071,.028,.094,tin);
 for(let j=0;j<4;j++){
   const x=-22.691+j*36.713;
   if(j===1)continue;
   const A=G.sub(x,-918.953,PI*.5);
   A.disc(0,7.341,0,.137,.242,14.473,'#726e65',11);A.block(0,0,.436,.451);
   for(let k=0;k<4;k++){
     const h=10.477+k*1.068;
     A.b(0,h,0,3.468,.096,.162,iron);
     for(let a of sides){
        A.disc(a*1.455,h+.132,0,.063,.061,.261,'#726251',7);
        if(j!==3)cable(G,[x,h+.244,-918.953+a*1.455],[x+36.713*(j?1:2),h+.229,-918.953+a*1.455],j?.956:1.964,.014,graphite,20)
     }
   }
 }
}
