import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label,tally} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall} from './hall-shell.mjs';
import {deskScreen,rounded,shrub,sofa,chair,screen,poster,mapBoard} from './hall-furniture.mjs';
const {sin,cos}=Math;
export function turnstile(){
  const cobalt='#123c94',bright='#255bc7',ice='#70ddff';
  rounded(0,.036,0,.33,.059,1.52,.085,'#a2aab5',metal);
  // Two thin supports leave the glass below the blue waist rail visible.
  for(let t of [-1,1])rounded(0,.463,t*.463,.152,.852,.207,.032,'#a5b4ca',metal);
  for(let s of sides){
    box(s*.056,.473,.064,.012,.829,.756,'#66a1de',pane);
    box(s*.067,.122,.064,.02,.029,.741,'#56aaff',lamp);
    box(s*.067,.713,.064,.02,.019,.741,'#6d9dff',lamp);
  }
  rounded(0,1.212,-.245,.229,.949,.276,.036,cobalt,metal);
  box(0,.275,-.34,.201,.47,.567,cobalt);
  rounded(0,.956,-.012,.282,.169,1.532,.054,bright);
  for(const s of sides){
    box(0,.842,s*.706,.141,.11,.147,bright);
    box(0,.85,s*.788,.086,.031,.023,'#1effbd',lamp);
    quad(0,.476,s*.687,.147,.59,'#69adfa',lamp,s>0?0:PI);
    box(s*.122,.552,.068,.024,.744,.558,'#549cfc',pane);
    box(s*.141,.541,.068,.015,.03,.571,ice,lamp);
    box(s*.118,.924,.059,.022,.033,1.296,ice,lamp)
  }
  box(0,1.142,.433,.059,.266,.048,black);
  box(0,1.142,-.534,.048,.273,.052,black);
  box(0,1.347,-.552,.174,.333,.066,'#1e2129',metal);
  print('pad',0,1.347,-.586,.156,.303,PI,white,lamp);
  box(0,1.349,.442,.183,.344,.063,'#1c202a',metal);
  print('pad',0,1.346,.477,.161,.313,0,white,lamp);
  for(const s of sides)pipe([-.095,1.392+s*.231,-.251],[.299,1.392,-.251],.061,'#101828',flat,5);
  box(0,1.546,-.245,.181,.04,.279,bright)
}
function gates(f,z){
  const h=clear(f),two=f===2;
  room(f,two?'正门门厅':'北门门厅');
  frame(0,z,two?0:PI,()=>{
    pier(0,.089,h,two?1.114:2.098,1.012);
    mapBoard(f,0,.83,0,two);
    if(!two){
      for(let k=0;k<4;k++)box(0,.193+.821*k,.601,2.092,.007,.012,'#b9b09e',marble);
      box(0,.517,.608,.361,.139,.04,'#315852');
      quad(0,.517,.632,.162,.037,'#bcdebc',lamp);
      box(0,h-.021,.176,.157,.039,.183,black,metal)
    }else{
      // Relief strips at the entrance soffit above the gate hall.
      for(let side of sides){
        box(side*5.546,3.645,.024,9.967,.308,.853,'#f4f1ed');
        for(let j=0;j<4;j++)box(side*5.546,3.399+.062*j,.439,9.966,.041,.037,'#d0c9b9',metal)
      }
    }
    for(const s of sides){
      for(let j=0;j<2;j++){
        const base=(two?1.14:1.373)+j*4.44;
        box(s*(base+1.535),.018,0,3.487,.037,1.635,'#c4c9d3',metal);
        for(let i=0;i<4;i++){
          const x=s*(base+i*1.024);
          instance('blueGate',x,0,0,s>0?PI:0,turnstile);
          block(x,0,.293,1.584);
          if(i<3){
            box(x+s*.514,.025,.02,.716,.018,1.463,'#c5cdda',metal);
            box(x+s*.506,.042,.609,.337,.007,.028,'#b3ebff',lamp)
          }
        }
      }
      box(s*10.61,.591,0,3.55,1.139,.052,'#cddbef',pane);
      block(s*10.61,0,3.55,.107);
      box(s*10.61,1.092,0,3.559,.128,.064,blue);
      for(const i of sides)box(s*10.61+i*1.54,.624,0,.046,1.243,.046,steel,metal);
      pier(s*7.92,-5.76,h,1.21,1.14);
      screen(s*7.92,2.139,-5.131,.811,0,'display');
      for(let i=0;i<2;i++)shrub(s*(8.85+.793*i),-5.114,.918);
      if(two){
        glassWall(s*9.09,-6.415,s*18.2,-6.415,h,6,true);
        beam(s*18.2,-6.415,s*18.2,6.62,h,cream);
      }
    }
    const x=two?-13.41:-14.639;
    for(let i=0;i<9;i++){
      instance('locker',x+i*.455,0,-2.936,0,()=>{
        box(0,1.017,0,.454,2.018,.48,'#ced5e0',metal);
        for(let j=0;j<5;j++){
          box(0,.251+.378*j,.244,.434,.359,.044,'#244f96');
          box(.149,.282+.378*j,.279,.039,.097,.03,steel,metal);
          box(-.117,.34+.378*j,.27,.115,.041,.014,'#f1f3f6')
        }
      })
    }
    block(x+1.809,-2.936,4.1,.57);
    zone(two?'二层正门':'北门门厅',0,.03,30.6,13.56);
    mark('门厅',0,-1.741);
    spot(two?'main':'north',two?'正门':'北侧门厅',0,two?5.552:7.084,0,two?-.048:-.067,two?'a34XzIaBC':'UaVfaC3Pl',two?72:78)
  });
}
function desk(){
  room(2,'中庭服务台');
  // A curved white information counter, with a low metallic toe and light line.
  frame(.42,-1.42,0,()=>{
    const n=58;
    for(let i=0;i<n;i++){
      const t=(i/n-.5)*5.67,k=((i+1)/n-.5)*5.67;
      const p=(a,y,r)=>[(4.93+r)*sin(a),y,(3.067+r)*cos(a)];
      for(const [y,u,r,c,m] of [[.018,.097,-.057,'#8e989c',metal],[.098,.126,-.021,'#70dfff',lamp],[.127,1.063,0,'#f1f0ec',marble],[1.063,1.1,.025,white,marble]]){
        face([p(t,y,r),p(k,y,r),p(k,u,r),p(t,u,r)],c,m)
      }
      face([p(t,.016,-.852),p(k,.016,-.852),p(k,1.1,-.852),p(t,1.1,-.852)],'#c7c3ba',marble);
      face([p(t,1.1,.025),p(k,1.1,.025),p(k,1.1,-.852),p(t,1.1,-.852)],white,marble);
      if(i===0||i===n-1){
        const e=i?k:t;
        face([p(e,.02,-.852),p(e,.02,0),p(e,1.1,0),p(e,1.1,-.852)],milk,marble)
      }
      const [x,,z]=p((t+k)*.5,0,-.415);block(x,z,.96,.932)
    }
    for(let j=0;j<9;j++){
      const t=(j-4)*.601;
      deskScreen(4.51*sin(t),1.104,2.693*cos(t),t);
      chair(3.416*sin(t),1.788*cos(t),t+PI,'#717679','sled')
    }
    for(const s of sides)for(let i=0;i<2;i++){
      const x=s*(2.75+1.021*i),z=3.93-i*.586;
      rounded(x,.243,z,1.03,.419,.644,.268,'#d7a54a',textile,4);
      rounded(x,.045,z,.934,.079,.496,.223,iron,metal,3);
      block(x,z,1.01,.635)
    }
  });
  for(let i=-1;i<=1;i++)sofa(-9.361,-1.537+i*2.579,H,'#586b67');
  for(let i=-1;i<=1;i++)sofa(10.483,-1.537+i*2.579,-H,'#67777b');
  for(const s of sides)for(let i of sides)shrub(s*8.927,-1.5+i*5.235,1.082);
  for(let i=0;i<12;i++){
    const x=(i-5.5)*1.461;
    const word=['富强','民主','文明','和谐','自由','平等','公正','法治','爱国','敬业','诚信','友善'][i];
    box(x,2.106,-14.65,1.43,4.08,.307,'#e8d8c0',marble);
    for(let j=0;j<2;j++)label(word[j],x,2.442-j*.625,-14.49,.582,.65,0,'#ebdcca','#844831');
    box(x+.671,2.075,-14.48,.032,3.65,.041,'#fff5d1',lamp)
  }
  block(0,-14.65,17.606,.372);
  // Thin oak strips flank the freestanding column carrying the information screen.
  frame(15.416,2.21,-H,()=>{
    solid(0,2.195,0,1.769,4.39,.85,'#c78e5c',wood);
    for(const s of sides)for(let i=0;i<3;i++){
      solid(s*(1.009+.213*i),2.19,0,.122,4.37,.868,'#ca925c',wood)
    }
    screen(0,2.536,.497,2.718);
    label('惟 真 求 新',0,1.263,.451,1.705,.457,0,'#c58b5a','#175188')
  });
  zone('中庭',0,-1.5,31.2,20.1);mark('服务台',0,-1.5);
  spot('atrium','中庭服务台',1.72,9.733,-.113,.372,'',76);
  spot('lightwell','回廊与采光顶',4.76,6.73,-.599,1.091,'',77);
  spot('stairs','中庭悬梯',-9.935,11.219,-.5,.232,'',72)
}
function canopy(){
  room(8,'冥想空间与吊顶');
  box(0,-.804,-1.5,17,1.382,20.09,'#ab734d',wood);
  for(const s of sides){
    box(s*8.345,-1.574,-1.5,.304,.174,20.1,'#c39163',wood);
    box(s*7.146,-1.534,-1.5,.092,.109,16.079,'#ffe2a6',lamp);
    box(0,-1.534,-1.5+s*8.035,14.292,.109,.081,'#ffe2a6',lamp)
  }
  for(let i=0;i<3;i++){
    const v=6.37-i*.798;
    for(const s of sides){
      box(s*v,-1.521,-1.5,.107,.065,2*v,'#865637',wood);
      box(0,-1.521,-1.5+s*v,2*v,.065,.107,'#865637',wood)
    }
  }
  for(let i=0;i<4;i++)cylinder(0,-1.574-.064*i,-1.5,4.518-.301*i,.121,i%2?'#ab7149':'#875236',64,wood);
  cylinder(0,-1.824,-1.5,3.19,.098,'#fffef6',64,lamp);
  for(let i=-3;i<=3;i++)for(const s of sides){
    for(const [x,z] of [[i*2.467,s*8.896],[s*7.803,i*2.318]]){
      cylinder(x,-1.543,z-1.5,.132,.107,steel,12,metal);cylinder(x,-1.607,z-1.5,.087,.039,white,12,lamp)
    }
  }
  for(const s of sides){
    // Segmented curved sofas, open at the centre aisle.
    const c='#385d95';
    for(let j=-2;j<=2;j++){
      const a=(j-.67)*.358,x=s*(4.167+3.078*sin(a)),z=-.586+3.078*cos(a);
      frame(x,z,s*a,()=>{
        rounded(0,.232,0,1.074,.253,.834,.083,'#30538b',textile,4);
        rounded(0,.411,.083,1.097,.131,.658,.077,c,textile,4);
        rounded(0,.603,-.303,1.039,.485,.211,.052,'#385890',textile,4);
        for(let k of sides)for(let v of sides)box(k*.411,.067,v*.305,.049,.133,.055,'#ddd8c8',metal);
        block(0,0,1.061,.822)
      })
    }
    sofa(6.814*s,-9.501,0,c,3);
    frame(s*4.337,4.329,s*.449,()=>{
      rounded(0,.302,0,1.523,.372,.721,.331,c,textile,7);
      for(let k of sides)box(k*.517,.062,0,.059,.124,.056,alum,metal);
      block(0,0,1.511,.717)
    });
    for(let j of [-1,1])for(let n=0;n<2;n++){
      const x=s*(2.383+n*3.798),z=-3.772+j*1.968;
      frame(x,z,n===0?s*H:0,()=>{
        block(0,.072,1.942,1.065);
        rounded(0,.841,-.419,1.969,1.668,.128,.06,'#a49e98',textile);
        for(const k of sides)rounded(k*.92,.83,.037,.119,1.649,1.036,.058,'#a9a19c',textile);
        box(0,.755,-.024,1.749,.074,.721,'#e1cba9',wood);
        chair(0,.61,0,'#b26c59','sled')
      })
    }
  }
  mark('冥想空间',0,1.07);spot('quiet','冥想空间',0,6.966,0,-.032,'ev6ESMkVi',69)
}
export function focalPoints(){
  gates(1,-22.421);gates(2,23.45);desk();canopy()
}
