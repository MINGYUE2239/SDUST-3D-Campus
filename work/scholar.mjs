// C dining hall, 学者餐厅. The southeast door, main step sector and roof are
// visible from both 餐厅 › 学者餐厅 and 人文景观 › 钟楼地面 in the school tour.
// Photographic fits, not an as-built drawing. Orientations turn from south to east.
import {PI,sin,cos,face,group,poly,box,glass,texture} from './mesh.mjs';
import {frame,sides,clad,redBrick,marble,inscription,glazing,rectangle} from './site-kit.mjs';
const x=-461.8,z=-588.7,R=29.75,radian=PI/180,heading=-.0113;
const ivory='#e1dfd6',smoke='#252c38',silver='#bcbfc0',red='#823633',ledge='#d0d0c6';
const piers=angle=>angle*radian+heading;
const point=(angle,r,h)=>[x+r*sin(piers(angle)),h,z+r*cos(piers(angle))];
const bay=(angle,r=R)=>frame(...xz(angle,r),piers(angle));
function xz(a,r){const [u,,v]=point(a,r,0);return [u,v]}
function arc(r,a,b,k=2.5){return Array.from({length:Math.round((b-a)/k)+1},(_,i)=>xz(a+i*k,r))}
const plinth=.942,ground=.117,rise=(plinth-ground)/5;
const portals=[{a:50,span:20,d:4.552},{a:0,span:10,d:3.95}];
export const scholar={x,z,r:R,heading,plinth,ground,steps:5,tread:.348,portals};
function band(r,y,h,c,depth=0,a=-130,b=130,tex,unit=4.65){
  const n=Math.ceil((b-a)/5),w=(b-a)/n;
  for(let j=0;j<n;j++){
    const m=a+j*w,t=m+w,A=point(m,r,y),B=point(t,r,y),C=point(t,r,y+h),D=point(m,r,y+h);
    const l=m*r*radian/unit,u=t*r*radian/unit;
    face([A,B,C,D],c,tex,tex?[[l,h/unit],[u,h/unit],[u,0],[l,0]]:null,false,[.876,.876,1,1]);
    if(depth){
      const v=r-depth;
      face([D,C,point(t,v,y+h),point(m,v,y+h)],c);
      face([point(m,v,y),point(t,v,y),B,A],c,null,null,false,[.68,.68,.85,.85])
    }
  }
}
function landing({a,span,d}){
  group('餐厅／学者餐厅弧形踏步');
  for(let j=0;j<5;j++){
    const r=R+d-j*scholar.tread,hi=ground+(j+1)*rise,lo=hi-rise;
    const w=span;
    const outer=arc(r,a-w,a+w),inner=arc(j<4?r-scholar.tread-.01:R-.083,a-w,a+w);
    poly([...outer,...inner.reverse()],hi,'#a29f9c',[],'石板',4.238);
    band(r,lo-.004,rise+.004,'#77736c',0,a-w,a+w);
    band(r+.017,hi-.02,.02,'#bcb6af',.05,a-w,a+w);
    for(let s of sides){
      let G=bay(a+s*w,R);
      G.b(s*.017,hi*.5,r-R-.171,.058,hi,.346,'#a8a39d');
      if(j===4)G.b(s*.012,hi*.5,(r-R)/2,.129,hi+.01,r-R,'#aca39a')
    }
  }
  // Low return cheeks along the two exposed ends of each curved landing.
  for(let s of sides){
    const G=bay(a+s*span,R),L=d-1.392;
    G.b(s*.016,plinth*.499,L*.5,.201,plinth,L,'#9a948b');
    G.b(s*.016,plinth-.038,L*.5,.238,.094,L+.04,'#c0bbb0')
  }
}
function panelLine(A,w,y0,y1,num,colour,alt=0){
  const h=y1-y0,grid=w/num;
  for(let j=0;j<num;j++){
    const u=grid*(j+.5)-w/2;
    A.g(u,y0+h*.5,-.026,grid+.009,h,.145,Array.isArray(colour)?colour[(alt+j)%colour.length]:colour)
  }
  for(let j=0;j<=num;j++)A.b(grid*j-w*.5,y0+h*.5,.054,.079,h+.035,.125,smoke);
  for(let y of [y0,y1])A.b(0,y,.061,w,.084,.148,smoke)
}
function curvedDoor(A,w){
  // Four glass leaves in each half, individual rails, pull handles and blue bands.
  panelLine(A,w,plinth,4.927,4,'#253344');
  A.b(0,3.074,.092,w,.113,.17,smoke);
  A.b(0,4.064,.09,w,.062,.128,smoke);
  for(let j=0;j<4;j++){
    const u=w*((j+.5)/4-.5),k=j%2?-1:1;
    A.b(u,1.991,.096,w*.25-.09,.147,.028,'#293d90');
    for(let l=-1;l<=1;l++)A.b(u+l*.174,1.99,.113,.122,.021,.008,'#9aafd3');
    A.b(u,3.713,.052,w*.206,.204,.013,'#777d78');
    A.b(u,1.073,.096,w*.25-.08,.103,.047,smoke);
    const p=u+k*(w*.125-.137);
    for(let h of [1.59,2.18])A.link([p,h,.095],[p,h,.22],.024,'#989996',8);
    A.link([p,1.541,.22],[p,2.23,.22],.028,'#babdba',8)
  }
}
function curvedFacade(){
  group('餐厅／学者餐厅两层弧窗');
  band(R-.602,.075,11.527,'#38322e');
  band(R-.008,.09,1.66,'#c1bdb1',.34,-130,-10);
  band(R-.008,.09,1.66,'#c1bdb1',.34,10,40);
  band(R-.008,.09,1.66,'#c1bdb1',.34,60,130);
  for(const [lo,hi] of [[5.114,6.613],[10.11,11.705]]){
    band(R+.006,lo,hi-lo,'#f2dfdc',.304,-130,130,redBrick,3.761);
    band(R+.116,lo-.187,.209,ledge,.464);
    band(R+.075,hi-.067,.106,ledge,.245)
  }
  for(let i=-130;i<130;i+=10){
    let a=i+5,A=bay(a,R*Math.cos(5*radian)-.046),w=2*R*sin(5*radian);
    const entry=i===40||i===50||i===-10||i===0;
    if(entry)curvedDoor(A,w);
    else{
      A.b(0,1.778,.124,w+.033,.139,.359,ledge);
      panelLine(A,w,1.846,4.927,4,['#4a5360','#535966','#393f4a','#464d59','#3a4453'],(i+140)/10);
      for(let yy of [3.375,4.601])A.b(0,yy,.088,w,.075,.124,smoke);
      A.b(0,1.611,.115,w,.157,.105,'#bdb5a9')
    }
    panelLine(A,w,6.612,9.949,4,['#373c4a','#485160','#3e414d','#5f6471','#303a4a'],(i+160)/10);
    A.b(0,8.129,.079,w,.083,.156,smoke);
    A.b(0,9.541,.079,w,.071,.15,smoke);
    A.b(0,9.746,.05,w-.083,.337,.082,'#a3a39c');
    for(let j of [-1,0,1])A.b(j*w/4,9.731,.106,.073,.381,.05,smoke);
    // Hopper panels visible in the upper strip. The dark frame returns behind them.
    if([-100,-50,-20,10,60,90,110].includes(i)){
      const u=w*.125;
      const P=[[-u+.052,8.19,.402],[u-.046,8.19,.402],[u-.046,9.476,.137],[-u+.052,9.476,.137]];
      const leaf=P.map(([v,y,z])=>[v-u,y,z]);
      face(leaf.map(l=>A.p(...l)),'#546576');
      for(let n=0;n<4;n++)A.link(leaf[n],leaf[(n+1)%4],.033,smoke,6)
    }
  }
  group('餐厅／学者餐厅竖肋与金字');
  for(let i=-130;i<=130;i+=10){
    const A=bay(i),to=12.77;
    A.b(0,to/2,.149,.371,to,.735,ivory);
    A.b(0,to-.044,.149,.411,.086,.747,'#ccc8b9');
    if(i%30===0)A.b(0,11.111,.522,.033,2.813,.023,'#bcb6ab');
    A.b(0,11.838,.427,.383,.019,.208,'#b7b3ad')
  }
  for(let a of [0,50]){
    const A=bay(a);
    A.b(0,3.135,.535,.624,.902,.049,'#a67934');
    A.b(0,2.282,.532,.328,.657,.046,'#e2e1d9');
    A.b(0,2.431,.566,.287,.234,.015,'#ad2540');
    for(let i=-3;i<=3;i++)A.b(0,3.161+i*.094,.567,.433-.013*Math.abs(i),.016,.011,'#e5c995');
  }
  for(let [j,ch] of Array.from('学者餐厅').entries()){
    let A=bay(50+(j-1.5)*4.154,R+.252);
    for(let s of sides)A.b(s*.193,10.837,-.123,.048,.589,.249,'#654d2f');
    inscription(A,ch,0,10.926,.026,1.287,1.363,'#d0a554',false,'STXingkai');
  }
}

// Upper gallery, blue roof edging, radial screens and equipment seen from above.
function condenser(A,u,y,v,sy=1){
  const G=A.sub(u,v);
  G.b(0,y+.47*sy,0,1.09,.938*sy,.692,'#cbd0cc');
  G.b(0,y+.3*sy,.348,.938,.389*sy,.026,'#8c9993');
  G.b(0,y+.724*sy,.348,.938,.345*sy,.026,'#afb6b6');
  for(let i=0;i<5;i++)G.b(0,y+(.143+.079*i)*sy,.374,.95,.025,.023,'#c7ccce');
  for(let k of sides)G.b(.397*k,y+.03,0,.072,.094,.766,'#777f7b');
  G.link([0,y+.94*sy,0],[0,y+.96*sy,0],.267,'#445455',12)
}
function crown(F,skin){
 group('餐厅／学者餐厅退台与设备');
 poly([...arc(R-.049,-130,130),...arc(R-3.65,-130,130).reverse()],10.749,'#aaa69c',[],skin,7);
 band(R-3.393,10.683,.527,ledge,.32);
 band(R-3.52,11.17,3.318,'#26323d');
 band(R-3.323,14.346,2.245,ivory,.45);
 band(R-3.29,16.553,.132,'#cecbc4',.413);
 for(let j=-130;j<130;j+=10){
   let A=bay(j+5,(R-3.321)*cos(5*radian));
   const w=2*(R-3.321)*sin(5*radian);
   panelLine(A,w,11.18,14.35,5,['#343d4b','#3d454e','#464952','#53575b'],(j+130)/10);
   A.b(0,13.713,.067,w,.072,.133,smoke)
 }
 for(let j=-130;j<=130;j+=10){
   const B=bay(j,R-3.294);
   B.b(0,13.72,.021,.354,5.87,.429,ivory);
   B.b(0,16.839,.041,.224,.668,.218,'#dad7cb')
 }
 for(let h of [11.94,12.287,12.643])band(R-.065,h,.047,silver,.037);
 for(let j=-130;j<=130.01;j+=2.5){
   const B=bay(j,R-.073);
   B.disc(0,12.172,0,.024,.027,.982,silver,6);
   B.disc(0,11.742,0,.07,.07,.109,'#aaaeac',6);
 }
 for(let j of [-83,-56,-25,6,8,23,37,48,75,78,81,106]){
   const A=bay(j,R-1.384);
   condenser(A,0,10.75,0,j>=73&&j<=81?1.923:1.35);
   A.b(-.583,10.822,-.433,.078,.081,1.84,'#b2ae9a')
 }
 for(let j of [8,48,103]){
   let B=bay(j,R-1.452);
   B.b(.583,11.129,-.215,.578,.691,1.188,'#809698');
   B.b(.583,11.62,-.912,.579,1.691,.59,'#748a91');
   for(let y of [10.94,11.785,12.331])B.b(.583,y,-.915,.61,.056,.615,'#b0b8b4')
 }
 group('餐厅／学者餐厅环形钢架与弧顶');
 for(let r of [25.42,26.166,26.913,29.198,30.032,30.878]){
   band(r,17.196,.146,ivory,.154,-130,139);
   band(r-.154,17.196,.146,'#d0cfbf',0,-130,139)
 }
 for(let j=-130;j<=139;j+=5){
   let B=bay(j,28.149);
   B.b(0,17.131,0,.156,.162,5.669,'#d8d6cc');
   if(!(j%10)){
     B.b(0,16.849,-1.899,.214,.617,.251,'#c2bfb6');
     B.b(0,16.841,.848,.168,.673,.174,'#dedbce');
     B.link([0,15.332,-1.593],[0,17.083,.887],.101,'#cfcfbd',6)
   }
 }
 const a=arc(25.736,-100,100);
 poly(a,16.164,'#696a69',[],skin,8.43);
 band(25.736,15.354,.813,'#3c8ab7',.25,-100,100);
 // Shallow folded sheet, seams run across the roof.
 for(let j=-31;j<=31;j++){
    const u=j*.809,l=Math.sqrt(25.625**2-u*u);
    F.b(u,16.186,(l-4.38)*.5,.049,.042,l+4.38,'#787975')
 }
 F.b(0,16.203,2.197,16.277,.092,8.187,'#a5a59a');
 for(let j=-7;j<=7;j++)F.b(j*1.1,16.262,2.19,.059,.078,8.188,'#c4bda9');
 F.b(.18,15.994,-9.879,42.111,.297,11.219,'#8a8b86');
 for(let k of [-1,0,1])for(let l=0;l<3;l++){
    let u=10.431*k+(l-1)*1.352;
    F.b(u,16.429,-3.336,1.236,.584,2.31,'#8c8d85');
    F.b(u,16.739,-3.336,1.294,.09,2.44,'#5c615f');
    F.b(u,16.402,-2.169,.81,.283,.072,'#333b3c')
 }
 // A rectangular high canopy at the back, distinctly separate from the ring.
 for(let j=-2;j<=2;j++)for(let s of sides)F.b(j*5.521+3.812,16.771,-17.54+s*6.787,.345,4.156,.345,ledge);
 F.b(3.813,18.839,-17.54,24.684,.314,16.164,'#ddddda');
 for(let j=-12;j<13;j++)F.b(3.813+j*.953,19.012,-17.54,.037,.061,16.15,'#bdbdb9')
}
function corner(F,block){
 group('餐厅／学者餐厅东侧楼梯间');
 const A=F.sub(29.755,-1.45);
 clad(A,0,8.484,-.92,6.086,16.769,9.64,redBrick,'#f7e4da');
 A.b(0,16.9,-.89,6.357,.537,9.733,'#cdc8be');
 A.b(3.116,8.61,-2.582,.328,17.01,4.59,ivory);
 const [cx,cz]=A.xz(0,-.866);
 block(cx,cz,6.087,9.643,A.a);
 for(let j=0;j<4;j++){
   let y=4.556+j*3.089;
   const ww=2.286,hh=j===0?2.453:1.881;
   panelLine(A.sub(.793,3.985),ww,y-hh*.5,y+hh*.5,j===0?3:2,'#39404c');
   for(let k of [-1,1])A.b(.796,y+hh*k*.5,4.057,ww+.176,.118,.184,smoke);
   A.b(.796,y+hh*.144,4.076,ww,.077,.094,smoke);
   const S=A.sub(3.093,1.921,PI/2);
   panelLine(S,2.11,y-hh*.5,y+hh*.5,2,'#373e4a')
 }
 // Signboard visible in the campus panorama. No fictitious phone numbers,
 // shop names, payment or personal details added.
 A.b(.45,3.011,4.44,5.028,.989,1.052,'#9f2937');
 for(let j=0;j<8;j++){
   const u=.469+(j-3.5)*.409;
   A.b(u,3.087,4.988,.31,.145,.023,'#c27880');
   A.b(u,2.934,4.988,.259,.055,.024,'#bb6a76')
 }
 A.g(.789,1.478,3.94,2.294,2.18,.11,'#424141');
 for(let j of [-1,0,1])A.b(.79+j*1.123,1.48,4.056,.074,2.131,.139,'#acaca4');
 for(let j=0;j<2;j++)A.b(.789,.155+.16*j,4.327,3.721,.212,1.593-.72*j,'#8a8883');
 A.b(-1.075,1.683,3.985,1.062,1.229,.034,'#912835');
 for(let j=0;j<5;j++)A.b(-1.075,2.004-.127*j,4.008,.748+(j%3)*.064,.044,.009,'#ddd6cb')
}

export function scholarDining(item,blocks,roofTone,skin){
 const block=(x,z,w,d,a=0)=>blocks.push({p:rectangle(frame(x,z,a),0,0,w,d),holes:[]});
 const F=frame(x,z,heading,block);
 const rear=[xz(130,R),[-439.68,-611.568],[-427.096,-611.568],[-427.096,-626.537],[-476.686,-627.863],[-475.617,-618.49],[-484.39,-618.22],xz(-130,R)];
 const shape=arc(R,-130,130).concat(rear.slice(1,-1));
 item.p=shape;item.c=[x,z-3.59];item.holes=[];item.tags['building:levels']='3';blocks.push({p:shape,holes:[]});
 group('餐厅／学者餐厅北侧附翼');
 for(let i=0;i<rear.length-1;i++){
   const [u,v]=rear[i],[b,c]=rear[i+1],w=Math.hypot(b-u,v-c);
   const B=frame((u+b)/2,(v+c)/2,Math.atan2(v-c,b-u));
   B.plane(0,6.696,0,w,13.419,redBrick,'#e4c6bd',w/4.43,3.321);
   B.b(0,13.439,0,w+.029,.31,.427,ivory);
   for(let y of [4.712,9.15])B.b(0,y,0,w+.029,.231,.316,ivory);
   if(w>4.93){
     let n=Math.max(1,Math.round(w/5.213));
     for(let j=0;j<n;j++)for(let k=0;k<3;k++){
        const xx=((j+.5)/n-.5)*w;
        if(i===1&&k===0){
          B.b(xx,2.324,.128,w/n-.126,3.893,.224,ivory);
          B.b(xx,4.128,.362,w/n-.04,.842,.784,'#973449');
          B.g(xx,1.944,.342,2.697,3.344,.073,'#252d30')
        }else glazing(B,xx,2.666+k*4.077,.035,Math.min(w/n*.69,2.629),1.894,1,smoke,'银边窗',.119)
     }
   }
 }
 poly(rear,13.423,roofTone,[],skin,9.72);
 // Step down to the back-of-house wing behind the curved clerestory.
 F.b(.22,14.704,-15.206,41.58,2.543,.653,'#a09e95');
 for(let s of sides)F.b(s*20.727,14.773,-9.68,.413,2.653,10.88,'#a2a195');
 curvedFacade();for(let portal of portals)landing(portal);crown(F,skin);corner(F,block);
}
export function scholarPlaza(data,block){
 data.scholar=scholar;
 group('钟楼广场／学者餐厅前庭与花池');
 const C=frame(-416.803,-573.487,-.025,block);
 // Two-tone squares and continuous strip up to the opening below the bridge.
 C.paving(0,-.162,29.18,73.714,.108,'#dfdad6','石板',6.71);
 C.paving(0,-.162,15.585,73.718,.127,'#cfaa9f','石板',6.71);
 for(let j=-3;j<=3;j++)C.paving(0,j*7.777+1.716,29.076,.137,.139,'#a4807a');
 for(let j of [-1,1])C.paving(j*7.784,-.162,.168,73.756,.136,'#a27d7b');
 // The west and south paving edges follow the existing footway.
 C.poly([[-12,-16],[-49,-13],[-73,9.718],[-65,32.39],[-30,32.39],[-30,36.62],[-12,36.62]],.111,'#ded8d0','石板',7.665);
 for(let [u,v] of [[-8.939,-8.79],[-8.939,-3.44],[8.914,7.31],[8.914,14.972],[8.914,22.797],[16.713,22.797]]){
   const B=C.sub(u,v);
   B.paving(0,0,3.872,3.762,.154,'#776555','草甸',1.543);
   B.b(0,.175,0,3.922,.134,3.934,'#aaa490');
   B.b(0,.602,0,3.535,.828,3.524,'#486638');
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)B.instance('proto_bush2',j*1.141,.229,i*1.114,.898,(j+2)*3+i,.724);
   B.block(0,0,3.671,3.671)
 }
 // Roof canopy, lettering and slab above the main entrance cast real shadows.
 for(const q of portals){
   let a=q.a;
   for(let s of sides){
     const G=bay(a+s*q.span,R),L=q.d-1.236;
     block(...G.xz(.052*s,L*.5),.133,L+.12,G.a);
   }
 }
}
