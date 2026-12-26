// The east teaching precinct. OSM plans anchor the buildings. Fronts facing
// the pond, the auditorium, J9's glass hall and its 11 white tiles, and the
// J15 plaza are based on distinct photo references (see SURVEY.md).
import {PI,cos,sin,group,face,tone,rock} from './mesh.mjs';
import {sides,seeded,frame,clad,doors,glazing,redBrick,marble,granite,inscription,keepClear} from './site-kit.mjs';
import {bed,shrubs,parapet,entranceSteps,concrete,white,ash,steel,arcSegments,arc,solid,zebra} from './streetscape.mjs';
import {electricalEntrance} from './faculty-entries.mjs';
import {bar,vent,ribbon,course,bayNumber,portico} from './academic.mjs';
const R=seeded(145615),red='#964d3b',dark='#744234',rim='#d8d4cf',post='#c7beb0',al='#a6b2b3',metal='#424c54';
export const eastIds=[510567632,20030467,21430728,510567636,510567635,510567634];
function mark(data,id,name,n){
 const a=data.buildings.find(q=>q.id===id);
 a.tags.name=name;a.tags['building:levels']=String(n);return a
}
function stair(data,F,w,l,n,name){
  const h=.088+n*.142;
  F.b(0,h*.5,l*.5,w,h,l,concrete);
  entranceSteps(F,0,l,w-.04,n,.088,.142,.342);
  (data.platforms??=[]).push([...F.xz(0,l*.5),w,l,h,n*.342,F.a,1,.088,name,n]);
  for(let s of sides){
    F.b(s*(w*.5+.239),h*.5+.126,l*.5,.478,h+.235,l,ash);
    F.b(s*(w*.5+.244),h+.239,l*.5,.498,.077,l+.116,rim);
    for(let k=0;k<n;k++){
      let off=l+.342*(k+.5),H=h-k*.142+.191;
      F.b(s*(w*.5+.239),H*.5,off,.478,H,.354,ash);
      F.b(s*(w*.5+.239),H,off,.499,.061,.346,concrete)
    }
  }
  return h
}
function bayFace(F,u,w,n,levels,scheme=0){
 const M=F.sub(u,0),step=w/n;
 M.b(0,2.173,.132,w,4.159,.281,scheme===1?post:'#c3beb7');
 for(let j=0;j<n;j++){
   let x=(j+.5-n*.5)*step,b=step*(scheme===2?.691:scheme===1?.815:.764);
   for(let i=0;i<levels;i++){
      let y=2.565+3.969*i,z=i?.063:.317,l=i?2.263:2.82;
      M.plane(x,y,z,b,l,scheme===1&&j%2?'银边窗':scheme===2?'天光窗':'砖楼窗',j%3===0?'#f4f7ff':'#e9e7e4');
      M.b(x,y-l*.5,z+.127,b+.143,.117,.326,rim);
      if(!i){
        for(let k=0;k<7;k++)M.b(x+b*(k/7-.421),y,z+.139,.025,l,.043,steel);
      }else if(scheme!==2){
        M.b(x,y-1.571,.111,b+.071,.814,.258,scheme===1?concrete:'#d3cbc1');
        if(R()>.681)vent(M,x+step*.447,y-.526,.211)
      }else M.b(x,y+1.288,.139,b+.212,.179,.257,dark)
   }
   if(j<n-1&&scheme!==2)M.b(x+step*.5,levels*1.986,.194,scheme===1?.49:.213,levels*3.962,.431,scheme===1?white:red)
 }
 M.b(0,levels*3.976+.258,.231,w+.069,.179,.627,concrete)
}
function ring(data,block,cfg){
 let [id,name,x,z,a,w,d,fw,bw,left,right,n,style]=cfg;
 mark(data,id,name,n);
 group(name+'／内院及外墙');
 const M=frame(x,z,a,block),H=3.973*n+.761,X=(right-left)*-.5,w0=w-left-right,d0=d-fw-bw;
 // Treat the four strips as separate pieces, leaving the mapped air well clear.
 if(id===510567634){
   for(let s of sides)bar(M.sub(s*(w+21.314)*.25,0),(w-21.314)*.5,fw,H);
   bar(M,21.32,fw,9.756);
   for(let j=-6;j<=6;j++)M.b(j*1.62,10.578,-fw*.5,.085,1.194,.073,al);
   M.b(0,11.177,-fw*.5,20.053,.09,.088,al);
   for(let j=0;j<=6;j++)M.b(0,20.193,-1.143-j*2.23,21.71,.312,.213,white);
   for(let s of sides)course(M.sub(s*10.649,-fw*.5,-s*PI/2),0,10.26,.037,fw,4,2)
 }else bar(M,w,fw,id===20030467?18.37:H);
 let rear=M.sub(0,-d,PI);bar(rear,w,bw,H);
 course(rear,0,.249,.067,w-1.31,Math.round(w/4.422),n);
 course(M.sub(X,-fw,PI),0,.248,.049,w0-.22,Math.round(w0/4.14),id===510567634?2:id===20030467?4:n,'庭院窗格');
 course(rear.sub(-X,-bw,PI),0,.248,.049,w0-.22,Math.round(w0/4.14),n,'庭院窗格');
 for(let s of sides){
   const C=M.sub(s*w*.5,-d*.5,s*PI/2),th=s<0?left:right;
   const wing=M.sub(s*(w-th)*.5,-fw+.042);bar(wing,th,d0+.085,H);
   course(wing.sub(-s*th/2,-d0*.5,-s*PI/2),0,.253,.055,d0-.155,Math.round(d0/4.291),n,'庭院窗格');
   if(s===-1&&id===510567634||s===1&&id===510567636){
     // Courtyard labs have a tall red return with a thin strip of classroom windows.
     const B=C.sub(0,.087);
     B.b(0,2.28,.101,d,4.385,.267,'#b4a899');
     for(let i=0;i<n;i++){
       B.plane(-21.818,2.559+i*3.967,.316,11.124,1.361,'天光窗','#fff',2);
       B.plane(-7.035,2.559+i*3.967,.298,1.807,3.262,'天光窗');
       if(i>0)vent(B,-9.186,1.643+i*3.967,.31);
       B.b(-2.899,2.192+i*3.967,.331,.422,3.423,.719,concrete)
     }
     bayFace(B,15.171,d-31.556,6,n,1);
     B.b(-29.077,H*.5,.517,.718,H+.09,1.166,white);
   }else if(id===20030467){
     // The slab at the front is lower than the classroom blocks.
     bayFace(C.sub(-s*fw*.5,0),0,d-fw-.92,7,n,0);
     for(let k=0;k<4;k++){
       C.plane(s*((d-fw)*.5-3.02),2.654+k*4.079,.082,5.957,2.466,'砖楼窗');
       C.b(s*((d-fw)*.5-3.02),4.372+k*4.079,.143,5.944,.984,.372,white)
     }
   }else if(s<0&&id!==510567636)bayFace(C,0,d-.9,Math.round(d/6.264),n,style);
   else course(C,0,.268,.062,d-.847,Math.round(d/4.334),n);
   let k=s*(w/2-5.495);
   const tower=M.sub(k,-d+7.797,PI);
   clad(tower,0,H+1.184,0,6.698,2.336,9.892,redBrick);
   tower.b(0,H+2.476,0,7.173,.27,10.428,concrete);
   for(let j=0;j<4;j++)tower.b(0,H+1.111+j*.218,5.014,4.191,.129,.059,steel);
   for(let j=0;j<3;j++){
     let u=s*(w*.5-2.23);if(id===20030467)continue;M.b(u,H+.464,-6.772-j*2.736,2.459,.871,2.191,post);
     M.disc(u,H+.958,-6.772-j*2.736,.677,.71,.181,steel,12)
   }
 }
 M.paving(X,-fw-d0/2,w0+.146,d0+.123,.092,'#c5c0b8','石板',5.829);
 if(w0>12&&d0>12)for(let s of sides)bed(M,X,-fw-d0/2+s*d0*.205,Math.max(3,w0-7),d0*.32,'proto_tree'+(s+4),.815);
 return M
}
// J5. The archival construction photograph and south panorama agree on
// the raised brick screen, white-capped ends and the open strip on top.
// The OSM and CMAB outlines both leave a notch in the rear. The school
// wayfinding diagram shows a closed court instead. Keep this edge provisional.
function lecture(data,block){
 const b=mark(data,510567632,'J5 逸夫教学楼',5);
 b.tags.alt_name='逸夫讲堂';
 keepClear(data,[[210.56,-89,43,57],[248.11,-88.5,67.5,82],[186.19,-87.18,22,26]]);
 const A=frame(215.886,-87.91,-PI/2+.019,block);
 const H=21.681,u=33.177,t=9.662,inner=u-t,span=43.704;
 const C=A.sub(0,-7.263);
 group('J5 逸夫教学楼／讲堂与采光顶');
 bar(C,47.598,29.301,17.182);
 // Leave a clear strip behind the west portico. Three shallow layers
 // of glass, rafters and mullions suggest the skylight visible through it.
 const rear=C.sub(0,-29.301,PI);
 course(rear,0,.318,.07,29.836,7,4);
 for(let s of sides){
   C.b(s*10.742,17.958,-13.726,.289,1.219,19.219,concrete);
   C.b(s*11.174,17.96,-13.726,.127,1.226,19.421,steel);
   C.b(s*10.969,18.619,-13.726,.835,.132,19.432,white);
 }
 C.g(0,18.25,-13.726,21.44,.224,19.271,'#425e6b');
 for(let k=-8;k<=8;k++)C.b(k*1.322,18.416,-13.726,.105,.199,19.285,al);
 for(let k=-6;k<=6;k++)C.b(0,18.509,-13.726+k*1.596,21.612,.158,.122,'#c2bcb2');
 for(let s of sides){
  group('J5 逸夫教学楼／'+(s<0?'北':'南')+'翼白色窗格');
  const T=A.sub(26.679*s,-8.227);
  // Both wings carry a four-level white grid over a shadowed base.
  bar(T,20.469,53.696,18.391);
  const side=T.sub(10.256*s,-29.33,PI/2*s);
  const G=side.sub(0,.272),w=45.747,pitch=w/9;
  G.b(0,2.062,.008,w+.524,4.065,.492,'#625e58');
  G.b(0,4.079,.362,w+.76,.571,1.426,concrete);
  for(let i=0;i<9;i++){
    let x=(i-4)*pitch;
    G.g(x,1.971,.346,pitch-.389,3.581,.146,'#334046');
    glazing(G,x,2.038,.434,pitch-.567,3.299,3,'#526069','天光窗',.138);
    G.b(x,.298,.538,pitch-.404,.266,.292,'#b4afa4');
    G.b(x,2.792,.516,pitch-.346,.103,.139,'#63717a');
    G.b(x,3.764,.573,pitch-.378,.241,.248,'#77726a');
    for(let j=0;j<4;j++){
      const y=5.894+j*3.418;
      for(let k of sides){
        G.plane(x+k*pitch*.25,y,.022,pitch*.5-.176,2.067,'银边窗',i%3===1?'#b3c6d0':'#bac5c6');
        G.b(x+k*pitch*.25,y-1.06,.14,pitch*.5-.093,.113,.432,concrete);
      }
    }
    G.b(x,10.985,.311,.149,13.537,.494,'#b1b4ae');
    for(let k of sides)G.b(x+pitch*.347*k,2.028,.464,.178,3.666,.293,post);
  }
  for(let i=0;i<=9;i++){
    const x=(i-4.5)*pitch;
    G.b(x,2.014,.872,.645,4.044,1.179,post);
    G.b(x,11.625,.373,.39,15.192,.747,white);
    G.block(x,.835,.646,1.255);
    G.b(x,19.143,-.536,.45,.495,2.524,white);
    G.b(x,19.807,-1.479,.314,1.505,.311,post);
    G.b(x,20.328,-1.48,.622,.324,.666,al);
  }
  for(let j=0;j<8;j++)G.b(0,4.751+j*1.708,.368,w+.212,.153,.436,j%2?white:concrete);
  G.b(0,20.64,-1.18,w+1.168,.339,2.468,'#e4dfd2');
  G.b(0,20.463,-.071,w+1.203,.155,.198,white);
  // The end of the balcony is set in behind each of the entrance pylons.
  const throat=T.sub(6.748*s,.046);
  throat.b(0,9.112,0,6.872,17.851,.139,'#4b4340');
  for(let j=0;j<5;j++){
    throat.plane(0,2.282+j*3.501,.091,5.64,2.622,'天光窗','#c7c9c8');
    throat.b(0,3.765+j*3.532,.578,6.684,.811,1.285,concrete);
    throat.b(0,4.272+j*3.532,.935,6.63,.064,.07,steel);
  }
  const end=T.sub(0,-53.699,PI);
  for(let j=0;j<5;j++){
   for(let i=-2;i<=2;i++)end.plane(i*3.93,2.235+3.446*j,.062,3.077,2.048,'砖楼窗');
   end.b(0,3.458+j*3.449,.097,19.773,.184,.347,concrete)
  }
  const court=A.sub(16.434*s,-49.3,-s*PI/2);
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)court.plane(i*4.516,2.314+j*3.478,.028,3.483,2.023,'庭院窗格');
  for(let i=0;i<3;i++){
    const x=(i-1)*3.135;
    T.b(x,19.015,-42.616,2.619,1.24,3.151,post);
    T.disc(x,19.684,-42.616,.881,.854,.13,steel,16)
  }
  group('J5 逸夫教学楼／白顶双塔');
  const P=A.sub(s*(u-t*.5),0);
  bar(P,t,7.284,H-1.336);
  P.b(0,2.144,.041,t+.049,4.218,.159,concrete);
  P.b(0,H-.674,-3.584,t+.121,1.325,7.427,'#e9e7df');
  P.b(0,H-.019,-3.584,t+.182,.113,7.467,white);
  const ext=P.sub(s*t*.5,-3.617,s*PI/2);
  ext.b(0,2.139,.074,7.356,4.273,.153,concrete);
  for(let i=0;i<4;i++)ext.plane(-s*2.824,6.12+i*3.637,.021,.856,2.168,'暗铜窗');
  const strip=s*(inner+span*.5)*.5;
  A.b(strip,12.32,-.527,1.91,11.566,.166,'#3f3b36');
  for(let i=0;i<3;i++)A.b(strip,9.366+i*3.724,-.178,1.854,.939,.49,white);
 }
 group('J5 逸夫教学楼／西墙题名与顶架');
 A.b(31.507,19.247,.076,1.136,1.078,.126,'#e9e3d8');
 A.sign('J5',31.507,19.233,.144,1.076,.874,'#293641');
 // The gold name is on the masonry itself, near its lower edge.
 clad(A,0,13.493,-.925,span,9.384,1.925,redBrick);
 A.sign('逸 夫 教 学 楼',0,10.399,.087,8.548,1.216,'#49321d');
 A.sign('逸 夫 教 学 楼',-.053,10.451,.111,8.547,1.213,'#c8a369');
 A.b(0,8.834,-3.797,span+.019,.297,7.502,'#773e30');
 A.b(0,18.171,-3.785,span,.128,7.493,'#8f5647');
 A.b(0,20.796,-1.999,48.147,.36,3.172,'#dedcd2');
 A.b(0,20.608,-.519,48.35,.147,.289,white);
 for(let k=0;k<6;k++){
   const x=(k-2.5)*8.398;
   A.b(x,19.432,-1.67,.333,2.487,.364,al);
   A.b(x,20.399,-1.71,.617,.316,.766,post);
   A.b(x,19.434,-6.454,.294,2.512,.357,al);
   A.b(x,20.665,-4.693,.313,.35,5.345,al)
 }
 group('J5 逸夫教学楼／玻璃门厅与双排廊柱');
 const landing=stair(data,C,39.18,9.226,8,'J5');
 C.g(0,4.783,.085,43.644,8.323,.114,'#26363a');
 const metal='#383e40',glaze='#bfced3';
 // Thirteen lower lights between the inner piers. Four groups above.
 for(let i=0;i<13;i++){
   let x=(i-6)*1.717;
   C.plane(x,5.205,.177,1.703,2.853,'天光窗',glaze);
   C.b(x-.853,5.133,.218,.064,3.129,.131,metal)
 }
 doors(C,0,.184,22.344,3.005,14,landing,metal);
 for(let j=0;j<4;j++){
   const x=(j-1.5)*5.587;
   glazing(C,x,7.767,.181,4.998,1.863,4,metal,'天光窗',.107);
   C.b(x-2.79,7.765,.267,.629,2.152,.523,post);
 }
 for(let y of [4.81,6.103,7.778])C.b(0,y,.298,42.563,.081,.123,metal);
 C.b(0,6.584,.405,43.664,.788,.941,concrete);
 for(let s of sides){
   for(let i=0;i<3;i++)glazing(C,(13.54+i*3.392)*s,4.698,.182,3.317,7.622,2,metal,'天光窗');
   for(let k of [4.081,7.233])for(let j of [7.984,9.173,12.936,14.044,19.387]){
     const x=j*s,wide=j===19.387?.476:.594;
     C.b(x,4.889,k,wide,7.794,.764,'#ded9cc');
     C.b(x,1.399,k,wide+.087,.402,.836,'#b9afa1');
     C.block(x,k,wide+.038,.805)
   }
   C.b(s*11.378,4.877,.767,.891,7.908,.921,'#c7bfb2');
   C.block(s*11.378,.767,.891,.923);
 }
 for(let k of [4.081,7.233]){
  C.b(0,6.544,k,39.182,.357,.774,white);
  C.b(0,8.64,k,39.132,.286,.816,concrete)
 }
 for(let j=-9;j<=9;j++)C.b(j*2.064,8.593,3.528,.106,.18,6.974,'#b4aa9d');
 A.paving(0,8.617,51.017,16.465,.096,'#e0d9ce','石板',5.342);
 for(let s of sides){
   for(let x of [8.194,15.877])A.paving(s*x,10.125,.102,12.923,.108,'#dcb359');
   for(let k=0;k<3;k++)bed(A,s*(23.506+5.922*k),9.07,5.172,8.641,'proto_treePlane'+k%2,.898);
 }
}
function j7(data,block){
 const A=ring(data,block,[20030467,'J7',220.51,-202.516,-PI/2-.011,74.452,51.454,14.254,9.358,25.955,29.729,5,0]);
 keepClear(data,[[211,-202,36,49],[248,-201,58,75],[183.22,-201,26,26]]);
 group('J7／北端外伸楼梯间与侧窗');
 // The north end steps out in both directions. Four window bands are
 // visible on this elevation, while the campus diagram lists five levels.
 const N=A.sub(-36.213,4.57);
 bar(N,13.278,15.386,18.171);
 N.b(0,2.154,.093,13.38,4.294,.236,post);
 const cheek=N.sub(6.659,-2.31,PI/2);
 cheek.b(0,2.165,.048,4.637,4.244,.136,post);
 for(let j=0;j<4;j++){
   const y=2.81+4.269*j;
   N.plane(-3.709,y,.248,4.772,2.485,'砖楼窗');
   N.b(-3.709,y+1.559,.198,5.083,.819,.477,white);
   cheek.plane(-1.104,y,.212,1.621,2.048,'银边窗');
   N.sub(-6.651,-7.696,-PI/2).plane(0,y,.115,12.63,2.187,'银边窗','#fff',4)
 }
 N.b(4.612,9.217,.157,.161,17.68,.319,al);
 const S=A.sub(31.612,1.87);
 clad(S,0,9.328,-1.124,11.159,18.64,2.409,redBrick);
 S.b(0,2.109,.127,11.32,4.156,.272,post);
 S.b(0,18.695,-1.038,11.291,.22,2.645,white);
 S.block(0,-1.112,11.121,2.371);
 for(let k=0;k<4;k++){
    const y=2.67+k*4.267;
    S.plane(2.712,y,.337,5.08,2.657,'砖楼窗');
    S.b(2.712,y-1.655,.391,5.203,.93,.569,white)
 }
 group('J7／两组七道竖窗与折角砖饰');
 clad(A,0,12.977,.62,52.945,11.47,1.334,redBrick);
 A.b(0,18.713,1.411,52.881,.116,1.931,white);
 A.b(0,7.611,1.358,52.409,.743,2.019,red);
 for(let s of sides){
   for(let i=0;i<7;i++){
     const x=(4.641+i*2.379)*s;
     A.g(x,11.553,1.399,1.452,6.883,.245,'#343b43');
     for(let y of [9.938,11.571,13.372])A.b(x,y,1.557,1.454,.124,.177,metal);
     for(let j of sides)A.b(x+.986*j,11.558,1.807,.546,7.124,.871,red);
     A.b(x,15.082,1.912,1.755,.189,1.053,concrete)
   }
   A.b(s*22.717,12.766,1.798,6.118,10.956,1.023,red);
   for(let i=0;i<8;i++){
     const y=8.998+.947*i;
     A.b(s*2.069,y,1.593,2.805,.264,.67,'#8a4332');
     A.b(s*.539,y,1.904,1.312,.273,.717,red,s*.522)
   }
   for(let i=0;i<4;i++){
     const x=(6.268+4.465*i)*s;
     A.b(x,3.727,2.087,.647,7.421,.898,white);
     A.block(x,2.087,.668,.914);
     A.b(x,.628,2.087,.813,1.118,1.052,'#adaca3')
   }
   glazing(A,12.669*s,3.869,.067,16.548,6.337,6,metal,'天光窗');
   A.b(12.754*s,3.896,.307,16.648,.396,.743,concrete);
   A.b(s*23.694,3.671,1.094,5.882,7.332,2.386,red);
   A.b(s*23.694,1.52,1.22,5.934,3.002,2.371,post);
   A.block(s*23.694,1.171,5.9,2.421);
   for(let i=0;i<4;i++)bed(A,s*(12.284+7.196*i),11.484,5.624,5.695,'proto_treePlane'+i%2,.885);
   A.paving(s*18.902,5.526,36.461,7.719,.101,'#dcd4c5','石板',5.926)
 }
 const base=stair(data,A,10.732,4.37,4,'J7');
 doors(A,0,.341,8.981,3.441,8,base);
 glazing(A,0,5.673,.28,8.997,3.146,5,steel,'天光窗');
 A.paving(0,13.694,19.628,21.944,.104,'#e1dcd1','石板',6.1);
 bayNumber(A,'J7',35.503,17.704,2.203);
}
function j9(data,block){
 const A=ring(data,block,[21430728,'J9',370.631,-92.47,PI/2+.013,71.242,60.739,15.086,11.333,16.031,16.772,5,1]);
 group('J9／玻璃立面与十一方饰块雨篷');
 keepClear(data,[[354.627,-91.661,54,72],[389,-92,39,36]]);
 for(let s of sides){
   bayFace(A,22.716*s,24.846,5,5,2);
   A.b(9.724*s,10.262,.286,1.136,20.615,.734,white);
   A.b(15.695*s,10.346,.224,.871,20.766,.535,red);
   for(let i=0;i<3;i++)vent(A,s*14.56,4.967+i*1.379,.273);
   A.b(s*15.479,5.163,.989,9.727,.185,2.033,grey);
   for(let k=0;k<3;k++)bed(A,s*(16.55+k*7.664),7.821,6.23,9.538,'proto_treePlane'+k%2,.876)
 }
 const landing=stair(data,A,21.124,2.632,6,'J9');
 glazing(A,0,11.566,.095,18.643,17.655,15,'#486172','天光窗');
 for(let i=0;i<11;i++)A.b(0,4.266+i*1.543,.203,18.553,.06,.162,'#6c8592');
 for(let s of sides)A.b(s*7.132,12.059,.284,.144,16.211,.319,'#455c68');
 clad(A,0,6.934,.717,14.566,1.468,1.297,redBrick);
 for(let i=-5;i<=5;i++)A.b(i*1.351,6.983,1.398,.508,.496,.104,white);
 doors(A,0,.414,10.866,4.832,8,landing);
 A.b(0,6.163,2.196,15.308,.137,4.183,'#94afb1');
 for(let i=-3;i<=3;i++)A.b(2.378*i,6.041,2.247,.132,.215,4.11,'#737f80');
 for(let k of [-2,0,2])A.link([k*2.426,7.783,.196],[k*2.426,6.187,4.192],.051,al,6);
 A.paving(0,19.516,38.523,37.501,.098,'#e2dbcd','石板',4.879);
 for(let s of sides)A.paving(s*6.131,13.554,.109,15.828,.118,'#d6aa67');
}
const grey='#878784';
function j13(data,block){
 const F=ring(data,block,[510567635,'J13 计算机学院',429.57,-109.542,-PI*.5+.015,47.19,62.87,14.908,14.964,15.27,15.602,4,0]);
 const H=16.679;
 group('J13／西门厅与白色折板');
 keepClear(data,[[421,-108,24,56],[457,-108,71,49]]);
 // West facade from the college home page: six regular upper lights followed
 // by the two-window tower, alternating steel louvres and exposed openings.
 const step=3.095,origin=-14.848,M=F.sub(origin,.471);
 F.b(0,.233,0,47.2,.46,.217,'#9f9a8f');
 F.b(0,2.184,.285,32.775,4.139,.71,'#b9bab8');
 for(let k=0;k<8;k++){
   const x=step*(k+.5);
   for(let i=0;i<(k>5?4:3);i++){
     let y=6.34+i*3.769;
     M.plane(x,y,k>=6?1.083:.095,2.694,2.443,'银边窗','#e5e4e3',1,1);
     M.b(x,y-1.234,k>=6?1.139:.165,2.767,.091,.248,'#797970');
     if((k===4||k===3)&&i>0&&k+i!==4)vent(M,x+.89,y-1.154,.255);
   }
   M.b(x+step*.5,9.694,.139,.443,11.153,.763,white);
   M.b(x,15.323,.156,step+.05,.376,.814,white);
   for(let j=0;j<2;j++)M.b(x,7.955+j*3.772,.171,step+.049,.409,.767,white)
 }
 // The stair head projects above the long brick parapet.
 const T=M.sub(7*step,-.473),wt=step*2+.29;
 clad(T,0,16.541,-2.373,wt,6.626,7.833,redBrick);
 for(let s of sides){
   T.plane(1.506*s,17.667,1.615,2.633,3.082,'银边窗');
   T.plane(1.506*s,13.892,1.615,2.639,3.008,'银边窗');
   T.b(step*s,15.742,1.761,.45,8.219,.631,white);
   T.sub(s*wt*.5,-2.391,s*PI/2).plane(-1.941*s,17.548,.031,1.701,2.717,'天光窗')
 }
 T.b(0,15.744,1.737,.436,8.232,.685,white);
 T.b(0,15.647,1.756,wt,.46,.704,white);
 T.b(0,19.627,1.74,wt,.479,.721,white);
 T.b(0,19.937,-2.375,wt+.169,.151,8.082,red);
 for(let k of [1,2,5]){
   const x=(k+.5)*step;
   M.b(x,8.883,.713,step-.369,9.065,.18,'#496170');
   for(let j=0;j<50;j++)M.b(x,4.432+.183*j,.899,step-.146,.077,.386,j%5===0?'#696e71':'#858889',0)
   for(let s of sides)M.b(x+1.451*s,8.974,.873,.177,9.388,.621,al);
   M.b(x,13.613,.913,3.141,.194,.671,al);
 }
 // Large porcelain planes flank the dark entrance, the right one contains a tall return cut.
 function panel(x,y,w,h,v){
   F.b(x,y,v-.09,w,h,.172,'#e3e0d2');
   const n=Math.max(1,Math.round(w/.838)),m=Math.max(1,Math.round(h/1.366));
   for(let k=1;k<n;k++)F.b(x+w*(k/n-.5),y,v,.016,h,.011,'#afaca1');
   for(let k=1;k<m;k++)F.b(x,y+h*(k/m-.5),v,w,.021,.011,'#bab5a5')
 }
 panel(-15.843,8.965,8.118,9.461,1.532);
 panel(6.021,8.964,4.769,9.465,2.022);
 panel(11.862,8.966,5.698,9.474,2.025);
 panel(10.86,13.071,5.33,1.269,2.03);
 F.g(8.69,8.436,1.456,.74,8.351,.182,'#345163');
 F.g(9.855,12.047,1.476,2.728,.773,.163,'#345163');
 panel(7.614,2.479,7.849,3.479,2.012);
 inscription(F,'计算机科学与工程学院',5.886,9.063,2.065,1.071,8.599,'#574222',true,'STKaiti');
 for(let i=0;i<4;i++)F.b(4.651+i*1.677,3.078,2.073,1.432,.53,.067,i===1?'#b9a989':'#a28f55');
 for(let s of sides){
   const A=F.sub(s*18.859,.116);
   for(let k=0;k<4;k++)A.plane(0,2.339+k*3.73,.094,4.74,2.354,'银边窗','#fff',2);
   A.b(.44*s,7.483,.237,5.236,12.127,.316,red);
   for(let i=0;i<3;i++)A.plane(-1.457*s,2.556+3.844*i,.412,2.097,2.243,'银边窗');
   for(let i=0;i<3;i++)A.b(3.21*s,2.426+i*4.047,.226,.895,1.067,.281,white);
   for(let i=0;i<3;i++)A.plane(3.21*s,4.34+i*4.044,.202,.859,2.792,'天光窗')
 }
 const L=F.sub(-4.036,.525);
 const floor=stair(data,L,15.516,2.58,4,'J13');
 doors(L,0,.272,15.47,3.619,10,floor,al);
 for(let i=0;i<=5;i++)L.b((i-2.5)*3.095,2.328,.792,.416,3.911,1.231,white);
 L.b(0,4.639,.924,15.823,.359,1.572,white);
 F.paving(-2.91,11.25,46.515,23.316,.098,'#ddd7ca','石板',4.417);
 bayNumber(F,'J13',-21.051,15.333,.169);
 for(let i=0;i<4;i++)bed(F,-15.873+i*8.174,7.36,2.401,2.736,'proto_treePlane'+i%2,.414);
 for(let s of sides){
   bed(F,s*16.983,14.693,9.614,5.781,'proto_treePlane'+(s>0?0:1),1.037);
   shrubs(F,[[s*12.233,17.198],[s*21.67,17.198],[s*21.67,12.125]],.912,'proto_greenPom',.189);
   F.instance('proto_greenPom',s*9.428,.14,13.837,1.231,1.667)
 }
}
function j11(data,block){
 const A=ring(data,block,[510567636,'J11',370.916,-191.013,PI/2-.013,53.523,68.151,14.511,14.821,15.859,16.169,5,0]);
 group('J11／弧形门墙和梯井');
 keepClear(data,[[376,-184.231,35,62],[338,-191.78,71,55]]);
 for(let s of sides){
   const T=A.sub(s*19.712,.41);
   clad(T,0,11.174,-2.63,9.163,22.364,8.672,redBrick);
   T.block(0,-.667,9.232,5.387);
   for(let j of sides){
     const x=j*3.381;
     clad(T,x,11.473,2.133,.956,22.924,3.882,granite,'#e2c1be');
     T.b(x,22.985,2.124,1.069,.169,4.267,'#c7aea5')
   }
   glazing(T,0,11.332,2.081,5.883,20.047,3,steel,'银边窗');
   for(let i=0;i<=4;i++)T.b(0,4.339+i*4.065,2.347,5.87,.974,.47,white);
   const ret=T.sub(4.599*s,-1.29,s*PI/2);
   for(let i=0;i<5;i++)ret.plane(.432*s,2.981+4.122*i,.022,1.373,1.106,'天光窗');
   for(let i=0;i<5;i++)A.plane(s*25.476,2.237+3.946*i,.142,1.764,2.342,'银边窗')
 }
 electricalEntrance(A,data);
 A.b(0,17.869,.425,30.384,2.126,.62,red);
 A.b(0,19.642,.102,30.728,.293,.824,white);
 for(let j=-5;j<=5;j++)A.b(j*2.873,21.206,-2.616,.127,1.416,.115,steel);
 A.b(0,21.963,-2.611,28.993,.11,.115,steel);


 for(let s of sides)for(let i=0;i<4;i++){
  A.disc(14.858*s,.101,8.125+i*3.241,.389,.423,.021,'#685e53',14);
  A.paving(s*(9.412+2.866*i),13.416,.114,5.632,.102,'#d4b06b')
 }
}
function j15(data,block){
 const F=ring(data,block,[510567634,'J15 土建楼',441.168,-186.096,-PI/2+.0045,52.318,62.784,14.874,14.877,15.758,15.908,5,1]);
 group('J15／西门厅与悬索玻璃雨篷');
 keepClear(data,[[437,-189,52,58],[476,-190,72,56]]);
 for(let s of sides){
   let A=F.sub(18.223*s,1.393);
   clad(A,0,10.581,-3.612,15.67,21.098,8.421,redBrick);
   A.block(0,-.539,15.461,2.625);
   A.b(0,1.73,.735,15.725,3.371,.33,concrete);
   A.b(-4.719*s,10.721,1.261,1.009,21.389,1.794,white);
   A.b(0,20.87,.991,15.907,1.019,3.151,white);
   for(let i=0;i<5;i++){
    A.plane(0,2.609+i*3.981,.949,7.661,2.994,'天光窗','#fff',2);
    A.b(0,4.093+i*3.979,1.138,7.799,.419,.497,i<1?white:red);
    A.plane(5.547*s,2.638+i*3.982,.928,2.336,2.641,'银边窗')
   }
   A.b(4.227*s,10.722,1.121,.266,20.851,.674,white);
   A.b(7.363*s,10.652,1.121,.814,20.963,.995,white);
   A.b(-4.73*s,8.361,1.96,1.123,.19,.663,'#c7c0b6');
   A.b(-4.73*s,12.381,1.96,1.123,.19,.663,'#c7c0b6');
   A.b(-4.382*s,6.961,3.34,6.844,12.016,.446,red);
   A.b(-3.431*s,2.898,3.623,8.223,4.221,.34,'#dedad3');
   A.block(-4.126*s,3.318,7.31,.717);
   if(s===1){
     A.b(5.719,12.018,1.588,3.58,17.687,.887,white);
     inscription(A,'土木工程与建筑学院',5.661,13.233,2.075,1.349,11.703,'#7d572c',true,'STKaiti')
   }
   bed(A,0,6.693,15.765,4.238,'proto_tree9',.887);
   for(let j of sides)A.instance('proto_tree10',j*4.842,.175,6.811,.653,R()*4)
 }
 glazing(F,0,5.013,.142,20.77,9.697,9,'#707672','银边窗');
 for(let k=1;k<7;k++)F.b(0,k*1.601,.293,20.733,.095,.164,metal);
 for(let i=0;i<=18;i++)F.b((i-9)*1.146,10.696,.16,.061,.978,.069,al);
 F.b(0,11.193,.142,20.995,.081,.095,al);
 for(let i of sides)F.b(i*10.611,10.368,.617,.866,20.562,1.387,white);
 F.b(0,20.398,1.994,52.332,1.878,2.901,white);
 doors(F,0,.182,12.936,4.223,10,.159,al);
 F.b(0,7.014,2.607,16.188,.096,5.212,'#9fb3b6');
 for(let i=-3;i<=3;i++){
   F.b(i*2.465,6.829,2.698,.104,.228,5.101,al);
   if(i%2)F.link([i*2.465,9.973,.219],[i*2.465,7.183,4.672],.041,'#c8c9c6')
 }
 for(let i=0;i<4;i++)F.b(0,6.817,.19+i*1.558,16.186,.156,.161,al);
 F.paving(0,14.152,20.643,28.698,.097,'#bcb5ac','石板',5.291);
 F.paving(0,14.159,3.871,29.002,.112,'#dacdbb','石板',4.914);
 for(let j of sides)F.paving(2.091*j,14.159,.299,29.002,.114,'#a2715c');
}
function memorial(data,block){
 group('珠山园／陈子荫纪念像');
 // A static architectural detail with a simplified casting. No facial scan.
 const F=frame(406.431,-195.542,.01,block);
 const c='#655444',shade='#473c34';
 keepClear(data,[[406,-189,27.687,46.611]]);
 const floor=frame(407.284,-185.087,0,block);
 floor.paving(0,0,62.178,62.359,.081,'#c5b9af','石板',4.394);
 for(let y=-1;y<=1;y++)floor.paving(0,y*12.447,62.128,.194,.089,'#9d8174');
 F.b(0,.156,0,4.556,.192,5.728,'#bcab99');
 F.b(0,.294,0,4.263,.094,5.094,'#c7b7a3');
 clad(F,0,.431,0,1.863,.254,1.553,granite,'#e6dec4',1.849);
 clad(F,0,1.037,0,1.236,1.005,1.151,granite,'#ffe0cd',2.26);
 F.b(0,1.607,0,1.261,.144,1.162,'#b9a08c');
 inscription(F,'陈子荫',0,1.224,.611,.843,.321,'#f9c365',false,'STKaiti');
 F.block(0,0,1.886,1.581);
 let prev;
 for(let [y,w,t,v] of [[1.661,.288,.233,0],[1.869,.32,.239,-.017],[2.106,.517,.234,-.01],[2.216,.567,.247,-.02],[2.283,.397,.221,-.02],[2.342,.165,.142,0],[2.439,.156,.154,0],[2.472,.121,.154,.038],[2.531,.153,.181,.052],[2.686,.171,.197,.037],[2.817,.163,.187,.02],[2.886,.101,.123,.026],[2.924,0,0,0]]){
   const pts=Array.from({length:20},(_,i)=>F.p(w*sin(i*PI*.1),y,v+t*cos(i*PI*.1)));
   if(prev)for(let i=0;i<20;i++)face([prev[i],prev[(i+1)%20],pts[(i+1)%20],pts[i]],tone(y>=2.817?shade:c,.893+.176*R()));
   prev=pts
 }
 for(let s of sides){
   rock(...F.p(.171*s,2.619,.015),.039,.068,.041,c,.065,1);
   F.link([s*.176,2.363,.062],[s*.085,2.246,.211],.034,shade,5);
   F.link([s*.041,2.153,.233],[s*.278,2.154,.196],.013,'#8a7059');
   F.link([s*.053,2.69,.233],[s*.115,2.681,.189],.017,'#42382e');
   F.b(2.913*s,.322,0,.762,.544,6.089,'#ac947d');
   F.paving(2.913*s,0,.67,5.999,.614,'#807557','草甸',1.063);
   shrubs(F,[[s*2.902,-2.619],[s*2.902,2.595]],.47,'proto_greenPom',.539);
   F.instance('proto_treePlane0',s*6.972,.081,.269,.934,1.24);
 }
 for(let j=0;j<4;j++)rock(...F.p(0,1.781+j*.114,.231),.021,.019,.022,'#a58568');
 rock(...F.p(0,2.62,.248),.042,.067,.037,c,.1,1);
 F.instance('proto_tree11',.03,.057,-3.777,.659,.983,.494);
 for(let s of sides)F.instance('proto_tree9',1.565*s,.057,-3.977,.587,2.607,.534);
 for(let s of sides)for(let i=0;i<5;i++){
  let x=(9.878+i*3.483)*s;
  F.paving(x,31.365,.098,5.367,.099,'#d4ab64');
  F.paving(x,33.99,3.49,.09,.099,'#deb562')
 }
 for(let s of sides)for(let k=0;k<3;k++){
   const u=15.114*s,v=[-9.833,-1.462,24.811][k];
   bed(F,u,v,6.701,6.923,'proto_treePlane'+k%2,.796);
   for(let i of sides)F.instance('proto_bush1',u+i*1.739,.163,v+2.167,.927,k*1.689)
 }
}
export function eastAcademic(data,block){
 lecture(data,block);j7(data,block);j9(data,block);j11(data,block);j13(data,block);j15(data,block);
 memorial(data,block)
}
