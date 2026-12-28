// Small architectural fittings separated from the shop wall modules.
import {PI,face,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {print,lines,title,glyph,disc,dash,fill,bowls,menu} from './market-print.mjs';
import {cable,graphite,iron,alloy,steel,tin,foam,lampLine,bottles} from './market-props.mjs';
const R=seeded(4819),red='#c6202a',cream='#f7f0db',grey='#626671';
function specs(F){
 const L=F.sub(-1.467,.97,PI/2);
 F.b(-1.467,2.709,.721,.055,.053,1.311,graphite);
 F.b(-1.467,2.4,.593,.046,.046,.928,graphite);
 for(let a of [-1,1]){
  const P=L.sub(0,.037*a,a<0?PI:0);
  P.b(.017,2.432,0,1.151,.453,.065,'#b9cabc');
  print(P,'镜架挑牌',.017,2.42,.039,1.095,.418,'#d8d5c3',(g,w)=>{
    for(let s of [-1,1]){
      let x=w/2+s*w*.204;
      disc(g,'#282430',x,99,w*.188,77);
      disc(g,'#b5c7c7',x,101,w*.148,59);
      dash(g,'#e6e3dc',13,[x-51,89],[x+5,49]);
      dash(g,'#313137',13,[x+s*82,63],[x+s*130,51])
    }
    dash(g,'#242328',17,[w*.431,82],[w*.502,67],[w*.569,82])
  },89,false)
 }
}
function lightBox(A,u,y,v,w,h,bg,key,draw){
 A.b(u,y,v-.062,w,h,.123,bg);
 print(A,key,u,y,v+.008,w-.044,h-.034,bg,draw,143)
}
function folded(F,u,v){
 const K=F.sub(u,v);
 for(let i of [-1,1])for(let t of [-1,1]){
    K.b(i*.145,.991,t*.141,.037,1.547,.041,'#9b9e9d');
    K.link([i*.15,.993,t*.15],[i*.142,1.832,0],.017,tin,5)
 }
 for(let s of [-1,1]){
   for(let i=-3;i<=3;i++){
     const x=.062*i,y=.937+R()*.249,z=s*(.143+R()*.074),k=R()*.15;
     face([K.p(x,1.978+k,0),K.p(x+.057,2.044,.009*s),K.p(x+.054,y+.077,z),K.p(x,y,z+.027*s)],tone('#a23141',.7+.47*R()))
   }
 }
 K.block(0,0,.398,.377)
}
function glassFrost(A,w,n,c,y){
 for(let i=0;i<n;i++){
   const x=-w*.5+w*(i+.5)/n;
   A.b(x,y,.145,w/n-.076,.061,.009,c);
   A.b(x,y-.055,.145,w/n-.076,.009,.009,c)
 }
}
function ladder(A,x,z,h){
 const T=A.sub(x,z,-.042);
 for(let s of [-1,1]){
    T.link([.216*s,.25,.359],[.216*s,h,.035],.027,tin,5);
    T.b(.216*s,.286,.345,.072,.084,.096,graphite)
 }
 for(let i=0;i<6;i++)T.b(0,.476+i*.264,.325-.044*i,.434,.036,.072,steel);
 T.block(0,.21,.493,.283)
}
export function drinks(g,w,h){
 fill(g,'#c62929',0,0,w,48);glyph(g,'冰 饮',w*.5,23,w*.52,21,cream);
 for(let i=0;i<6;i++){
  const x=(i%3+.5)*w/3,y=88+Math.floor(i/3)*75;
  const c=['#cb5441','#e6b85f','#708f75','#ddce99','#bd915a','#c05371'][i];
  fill(g,c,x-14,y-21,28,38);
  fill(g,'#eae4d4',x-17,y-24,34,5);
  disc(g,'#fff8db',x,y-3,7);
  fill(g,'#ae867b',x-18,y+24,36,2);
  fill(g,'#ca8471',x-9,y+29,18,1)
 }
}
export function lowerShop(A,j,w){
 if(j===0){
    // Poster on the left door, ladder and two head-height fluorescent strips.
    glassFrost(A,w,6,'#83b5c8',1.209);
    ladder(A,2.707,.315,2.111);
    const top=A.sub(-1.782,.189);
    print(top,'橘贴标签',0,1.222,0,.609,.214,'#e56a39',title('便利店','#51231a','SimHei',.541),98,false);
    lightBox(A,1.081,1.779,.147,.417,.559,'#cf5125','友客鲜食',lines(['鲜 食',.5,.227,.689,.202],['便 当',.5,.583,.653,.139]),131);
    A.b(1.897,1.206,.259,.295,1.91,.218,'#deb12e');
    for(let k=0;k<7;k++)A.b(1.899,1.909-k*.125,.381,.237,.024,.019,k%2?graphite:red)
 }else if(j===1){
    for(let i=0;i<5;i++)lampLine(A,-1.799+i*.905,2.911,.287,.234,.118);
    A.b(-.27,2.739,.186,w-.27,.347,.181,'#aa1b26');
    print(A,'红门眉',-.25,2.741,.282,w-.528,.283,'#a51a1d',title('冰 淇 淋   与   茶','#f5dfb0','SimHei',.62),84);
    for(let s of [-1,1]){
       A.b(s*1.931,1.455,.183,.223,2.408,.219,red);
       A.b(s*1.924,.47,.191,.241,.451,.235,'#9e2622')
    }
    glassFrost(A,3.688,3,'#c2212b',1.49);
    A.b(-1.181,.531,.846,.561,.58,.403,'#158ca1');
    bottles(A,-1.349,.843,.81,5,.788)
 }else if(j===2){
    print(A,'黄门眉',0,3.617,.46,w-.161,.991,'#e4b141',(g,W)=>{
       for(let s of [-1,1]){
         let x=W*.226+s*39;
         disc(g,'#896335',x,93,48);disc(g,cream,x,93,43);
         disc(g,'#644231',x+15*s,90,17);
         disc(g,'#d7a241',x+15*s,90,11)
       }
       for(let k=0;k<4;k++){
          let x=W*(.428+k*.127),y=101+Math.sin(4*k)*12;
          g.beginPath();g.arc(x,y,24,PI,0);g.lineTo(x+20,y+12);g.lineTo(x-20,y+12);g.fillStyle='#704324';g.fill();
          dash(g,cream,5,[x-20,y+22],[x+20,y+22])
       }
    },164,false)
 }else if(j===3){
    A.b(0,2.586,.229,w-.184,.552,.071,'#994740');
    for(let k=-3;k<=3;k++)A.b(k*.625,2.551,.269,.028,.431,.014,'#c88667');
    A.b(0,3.184,.328,w,.056,.371,'#add1a8');
    for(let i=0;i<3;i++){
       let x=(i-1)*1.116;
       A.b(x,2.075,.551,.02,.659,.022,steel);
       A.b(x,1.779,.599,1.097,.048,.436,steel)
    }
    folded(A,-1.81,.892);
    A.b(.096,3.571,.37,w*.53,.69,.063,'#365135');
    for(let i=0;i<5;i++){
       let x=(i-2)*.41,y=3.541+R()*.11;
       A.disc(x,y,.412,.118,.107,.038,'#cfc8aa',8)
    }
 }else if(j===4){
    A.b(-2.027,1.316,.264,.658,2.144,.164,'#343b65');
    print(A,'高联',-2.027,1.392,.352,.614,1.886,'#26294e',lines(['高',.5,.141,.6,.153],['联',.5,.376,.6,.153],['考',.5,.61,.6,.153],['研',.5,.844,.6,.153]),213);
    lightBox(A,-1.195,1.091,.334,.739,1.648,'#daf1d2','验光表',(g,W)=>{
       let x=W/2,y=81;
       for(let a=0;a<32;a++){
          let v=PI*a/16;
          dash(g,'#24423d',2.32,[x+9*Math.cos(v),y+16*Math.sin(v)],[x+38*Math.cos(v),y+63*Math.sin(v)])
       }
       glyph(g,'验 光',x,173,W*.723,14,graphite)
    });
    const B=A.sub(-.833,.319);
    lightBox(B,0,2.764,.016,1.459,.427,'#312f2b','眼镜字',title('眼  镜','#e9c583','SimHei',.68));
 }else if(j===5){
    const tag=title('温州眼镜批发','#f4e8d5','SimHei',.664);
    lightBox(A,-w*.467,2.748,.372,2.288,.568,'#211f1f','白字门额',tag);
    A.b(.751,3.669,.43,2.004,.817,.061,'#854436');
    print(A,'餐馆圆牌',.749,3.687,.468,1.976,.772,'#854436',bowls(2),157,false)
 }else if(j===6||j===7){
    lightBox(A,.112,2.706,.272,w-.476,.565,j===6?'#964430':'#72492b','餐点图'+j,bowls(5));
    A.b(0,3.461,.497,1.936,.033,.013,'#dcc690')
 }else if(j===8){
    lightBox(A,0,3.651,.471,w-.15,1.107,'#24644c','阿水绿牌',lines(['阿水大杯茶',.5,.36,.762,.484],['A SHUI TEA',.5,.796,.42,.123,cream,'Arial']));
    glassFrost(A,w,5,'#949c72',1.07);
    // Illustrated glass decals are representative. No unverified prices.
    print(A,'茶饮窗贴',1.957,1.708,.167,.628,1.011,'#e2e7d4',(g,W)=>{
       fill(g,'#265343',0,0,W,45);glyph(g,'大 杯 茶',W*.493,22,W*.78,21,cream);
       for(let k of [-1,1]){
          let x=W*(.506+k*.189),y=k>0?124:139;
          dash(g,'#236146',4,[x,y-34],[x+8,y-64]);
          fill(g,k>0?'#598654':'#a97340',x-18,y-33,36,65);
          fill(g,'#eff3de',x-21,y-33,42,5);
          disc(g,'#e0c574',x,y,9)
       }
    },176,false)
 }else if(j===9){
    specs(A);
    lightBox(A,0,3.616,.482,w-.19,1.142,'#a6cdba','品奈浅绿牌',(g,W)=>{
       disc(g,'#455361',W*.128,98,76);disc(g,'#bdd8cc',W*.128,97,64);
       glyph(g,'P',W*.135,93,69,84,'#435c5b','Arial');
       glyph(g,'品奈眼镜',W*.593,74,W*.631,74,'#43534b','SimHei','bold',3);
       glyph(g,'OPTICAL',W*.497,146,W*.41,24,'#4d5e54','Arial')
    });
    print(A,'镜框陈列',-2.203,1.529,.163,.843,1.171,'#c1d3c8',(g,W)=>{
       glyph(g,'OPTICAL',W*.504,22,W*.774,15,'#345246','Arial');
       for(let r=0;r<3;r++){
          const y=58+r*52,c=['#232129','#885e42','#50656b'][r];
          dash(g,c,3,[W*.12,y-9],[W*.88,y-9]);
          for(let k of [-1,1]){
             let x=W*(.5+k*.171);
             disc(g,c,x,y,W*.15,17);disc(g,'#e0eadf',x,y,W*.124,13);
             dash(g,'#fff8ed',2,[x-11,y+5],[x+3,y-9])
          }
       }
    },168,false);
    for(let i=-1;i<=1;i++){
       A.b(i*.775,1.49,.17,.737,.391,.055,'#c5c8b3');
       A.b(i*.775,1.534,.208,.467,.029,.022,'#3d514a')
    }
 }else if(j===10){
    // Return blade, visible from the opposite direction in the third photo.
    A.b(-1.681,3.759,.921,.117,1.227,1.551,cream);
    for(let s of [-1,1]){
       const P=A.sub(-1.61+(s-1)*.071,.935,s*PI/2);
       print(P,'便利店竖标',0,3.762,.01,1.331,1.083,'#fbf8e8',(g,W)=>{
          for(let i=0;i<3;i++)fill(g,['#b54625','#31804f','#a12622'][i],0,33+i*54,W,27);
          fill(g,cream,W*.26,0,W*.48,200);
          glyph(g,'7',W*.504,88,W*.32,112,'#ce2d1e','Arial');
          glyph(g,'ELEVEN',W*.498,132,W*.452,21,'#236045','Arial')
       },143)
    }
    glassFrost(A,w,5,'#287259',1.352);
    for(let k=0;k<3;k++){
       const c=['#ab2c21','#277147','#da7136'][k];
       A.b(0,2.86+k*.066,.184,w-.147,.046,.015,c)
    }
    lampLine(A,.39,2.997,.473,2.933,.084)
 }
}
