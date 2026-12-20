// B district. The original canteen and the two short bars on its eastern
// side are distinct from the new southern extension and the B5 enclosure.
import {PI,group} from './mesh.mjs';
import {frame,sides,seeded,clad,rectangle,footprint,redBrick,marble,doors,glazing,keepClear} from './site-kit.mjs';
import {concrete,white,steel,parapet,bed,entranceSteps,shrubs,zebra} from './streetscape.mjs';
import {vent,ribbon,portico} from './academic.mjs';
const fh=3.287,rust='#994d3a',chestnut='#844735',charcoal='#4e5253',plain='#d8d7cc',R=seeded(91355);
export const bAreaIds=[1005579014,1005579015];
function slab(F,w,d,n,flat=false){
 let H=fh*n+.297;
 F.block(0,0,w,d);
 clad(F,0,H/2,0,w,H,d,redBrick);
 F.b(0,.426,0,w+.112,.851,d+.156,'#b6ab9e');
 parapet(F,0,0,w,d,H,flat?concrete:rust,rust,.843);
 return H
}
// On both sides of Xuehai the canteen-facing end has a wider projecting
// central stack, one red bay between two enclosed pale balcony stacks.
// This differs from the narrower stair core of the shorter B blocks.
function unitEnd(G,w,h,k,facingCourt){
 const mid=(facingCourt?1:-1)*k*.667,face=G.sub(mid,0);
 const span=3.448,L=3*span;
 G.b(0,1.775,.089,w+.075,3.546,.194,'#d9d5ca');
 G.b(0,h-.393,.106,w+.187,.216,.224,concrete);
 G.b(k*w*.305,h+.779,.159,w*.394,1.671,.32,rust);
 face.block(0,.889,L+.241,1.772);
 for(let i of sides){
   let u=i*(L/2+.346);
   clad(face,u,h*.5+.126,.846,.82,h+.252,1.754,redBrick);
   face.block(u,.846,.82,1.754);
   face.b(u,1.782,.853,.861,3.543,1.803,'#d2cdc3');
 }
 face.b(0,1.788,.864,L,3.555,1.735,'#d2cdc3');
 for(let i of [-1,0,1]){
   let x=span*i,bay=i===0;
   for(let j=0;j<6;j++){
     const y=.234+j*fh;
     const base=j===0?'#dfd8cc':bay?rust:'#e5e1d9',width=span-(bay?.97:.11);
     face.b(x,y+.602,1.427,span+.012,1.528,.635,base);
     if(j&&bay)face.plane(x,y+.594,1.751,span,1.512,redBrick,'#fff',1.037,.446);
     if(bay)for(let s of sides)face.b(x+s*1.486,y+2.271,1.435,.538,1.962,.608,base);
     face.plane(x,y+2.214,1.683,width,1.832,j?'银边窗':'砖楼窗',j?'#d0d3dc':'#a69c94',j?2:1);
     face.b(x,y+1.337,1.735,width+.113,.077,.177,rockTrim);
     if(i)face.sub(x+i*span*.501,1.21,i*PI/2).plane(0,y+2.131,.059,1.102,1.768,'银边窗','#d3d9d4');
     if(j>0&&!(j===2&&i===k))vent(face,x-i*1.119+.097*k,y+1.101,1.772);
   }
 }
 face.b(0,h-.017,1.051,L+.287,.243,2.201,rockTrim);
 face.b(0,h+.286,.639,3.675,.676,1.35,rust);
 for(let i of sides){
   const u=i*L*.455;
   face.disc(u,h+.53,-.21,.089,.116,1.242,steel,6)
 }
}
const rockTrim='#c9c5bb';
function brickAndBalconies(M,w,short,east,front){
 const n=6,h=fh*n+.232,count=short?11:27,span=(w-.496)/count;
 M.plane(0,h/2+.11,.045,w-.45,h-.218,'公寓 · 阳台门窗','#e5e0d9',count/4,2);
 for(let i=0;i<=n;i++)M.b(0,.216+i*fh,.69,w+.046,.192,1.456,plain);
 const row=M.sub(0,0);
 row.block(0,.679,w,1.379);
 for(let i=0;i<count;i++){
   const x=span*(i-(count-1)/2);
   let ix=east?i:count-1-i;
   const last=ix===0,red=ix%4===1||ix===count-1||(last&&!front);
   if(red){
     let width=span-.974;
     for(let k of sides){
       const u=x+k*(span/2-.249);
       M.b(u,h*.5+.427,1.319,.506,h+.855,.771,rust);
       M.plane(u,h*.5+.439,1.711,.506,h+.84,redBrick,'#fff',.146,h/3.31)
     }
     M.b(x,h+.297,.804,span,.952,1.734,rust);
     for(let j=0;j<n;j++){
       const y=.236+j*fh;
       M.b(x,y+.612,1.392,width+.166,1.394,.623,rust);
       M.plane(x,y+.611,1.712,width+.034,1.383,redBrick,'#fff',width/3.24,.447);
       M.plane(x,y+2.236,1.542,width+.048,1.899,'银边窗','#c6ceca',1.5);
       if(j>0&&(ix+j)%4!==2)vent(M,x+(east?-.7:.7),y+1.033,1.723)
     }
   }else{
     for(let j=0;j<n;j++){
       const y=.236+j*fh;
       M.b(x,y+.605,1.316,span+.019,1.143,.152,white);
       M.b(x,y+1.201,1.352,span+.009,.086,.189,rockTrim);
       if(j===0||last||j===1&&ix%7===0)M.plane(x,y+2.219,1.331,span-.092,1.862,'银边窗','#d2d1d2',2);
       if(j&&(ix+j*3)%7)vent(M,x+(i%2?-.989:1.104),y+.906,1.424)
     }
     M.b(x+span*.5,h*.5,.728,.148,h,1.44,'#dbd8d1');
     M.b(x,h+.151,.755,span+.058,.207,1.887,edgeTrim);
   }
 }
 M.b(0,h+.159,.991,w+.533,.215,2.353,white);
}
const edgeTrim='#e1e3da';
function residenceFront(M,w,n,cols){
 const y0=.237,h=n*fh,W=w-.565,u=W/cols;
 M.plane(0,h/2+y0,.039,W,h,'公寓 · 阳台门窗','#cbd7dc',cols/4,n/3);
 for(let i=0;i<=n;i++){
   let y=y0+i*fh;
   M.b(0,y,.677,w+.066,i?.209:.35,1.395,white);
   if(i<n){
     M.plane(0,y+.702,1.274,W,1.127,'阳台 · 护栏','#a7b5bc',cols/2);
     M.b(0,y+.486,1.213,W,.882,.118,plain);
     M.b(0,y+1.198,1.309,W,.063,.098,charcoal)
   }
 }
 for(let i=0;i<=cols;i++){
   let x=-W*.5+u*i;
   if(i===0||i===cols)M.b(x,h*.5+.38,.756,.671,h+1.316,1.557,rust);
   else M.b(x,h*.5+.243,.741,.214,h,1.376,concrete);
 }
}
function returns(M,w,n,cols,screen=false){
 const h=fh*n;
 M.plane(0,h*.5+.216,.035,w-.81,h,'教学楼 · 陶砖','#e5d9d4',cols/4,n/3);
 for(let j=0;j<=n;j++)M.b(0,.245+j*fh,.181,w+.089,.165,.329,screen?concrete:'#865141');
 for(let i=0;i<=cols;i+=2){
   let x=(i/cols-.5)*(w-.36);
   M.b(x,h*.5+.321,.188,.466,h+.291,.356,rust);
 }
}
// The 2026 move-in photograph looks south across this courtyard. The
// southwest end of the entrance band reads GB2 in small white characters.
function gbCourt(E){
 const length=26.512;
 E.block(0,-5.387,length,10.775);
 clad(E,0,3.694,-5.387,length,7.388,10.775,redBrick);
 E.b(0,1.768,-5.321,length+.066,3.537,10.925,plain);
 E.b(0,3.536,.098,length+.093,.121,.217,white);
 E.b(0,7.416,-5.368,length+.163,.16,11.165,white);
 for(let s of sides){
   for(let u of [4.811,8.068,11.442]){
     for(let j of [0,1]){
       let x=s*u,y=j*3.31+2.033;
       E.b(x,y,.118,1.918,1.972,.203,plain);
       E.plane(x,y,.226,1.68,1.71,'天光窗',j?'#d1cbc2':'#abb6b7');
       E.b(x,y-.884,.245,1.858,.072,.137,rockTrim);
       if(!j)for(let i=-4;i<=4;i++)E.b(x+i*.16,y,.263,.026,1.676,.053,steel);
     }
   }
   E.b(3.368*s,3.581,.482,.488,7.158,1.106,plain);
   E.block(3.368*s,.482,.488,1.106);
   E.b(2.192*s,5.361,.284,2.023,2.596,.557,white);
   E.plane(2.192*s,5.37,.576,1.773,2.268,'银边窗','#cfcdc7')
 }
 E.b(0,5.474,.296,2.519,2.794,.59,plain);
 E.b(0,3.956,.889,9.254,1.448,1.791,'#531c22');
 for(let j=-34;j<=34;j++) E.b(j*.133,3.957,1.856,.072,1.366,.156,'#763031');
 for(let y of [3.241,4.674])E.b(0,y,.933,9.452,.081,2.113,white);
 E.sign('GB2',-3.642,3.729,1.967,1.009,.508,'#faf9f2');
 for(let j=-12;j<=12;j++)E.b(j*.224,3.154,.974,.158,.091,1.758,'#88715a');
 doors(E,0,.282,6.047,2.689,6,.443,'#465052');
 entranceSteps(E,0,.487,7.36,2,.145,.151,.376);
 E.paving(0,3.455,11.752,4.716,.142,'#c3bdb4','石板',6.38);
 for(let s of sides){
   E.b(3.165*s,.515,.917,.342,.552,1.421,plain);
   E.b(3.165*s,.83,.929,.396,.077,1.497,white)
 }
}
// Paired red brick piers alternating with stacked, pale, glazed bays.
function gbNorth(M,w){
 M.b(0,1.683,.099,w+.069,3.377,.238,plain);
 const pitch=(w-9.866)/9;
 for(let col=0;col<9;col++){
   const x=(col-4)*pitch;
   M.b(x,10.05,.219,3.394,19.714,.417,plain);
   M.b(x-1.817,10.071,.38,.066,19.687,.067,'#b0a596');
   for(let j=0;j<6;j++){
     let y=fh*j+2.031;
     M.plane(x,y,.441,3.327,1.817,'银边窗','#e5e0d7',2);
     if(j>0)vent(M,x+1.136,y-1.082,.44);
     for(let s of sides){
       const u=x+3.339*s;
       M.plane(u,y,.049,2.155,1.871,'天光窗','#d5d2c9');
       M.b(u,y-.977,.093,2.206,.083,.213,rockTrim);
       if(j===0){
         M.plane(u,y,.234,2.155,1.871,'天光窗','#afb2ab');
         for(let i=-6;i<=6;i++)M.b(u+i*.152,y,.281,.026,1.859,.037,'#504b48')
       }
     }
   }
 }
}
function oldPair(data,block,c,dest){
 const east=c>500,long=east?105.237:105.479,short=east?41.856:long;
 group('学生生活区／B区'+(east?'东院':'西院'));
 const F=frame(c,-586.472,.006,block);
 for(let j of sides){
   let w=j===1?short:long,t=17.69,u=east&&j>0?(w-long)*.5:0;
   const B=F.sub(u,j*22.077);
   let h=slab(B,w,t,6);
   const p=rectangle(B,0,0,w,t);
   if(east)footprint(data,j===1?'B1 学生公寓原段':'B3 学生公寓',p,[],6,'panorama+plan');
   else{
     let item=data.buildings.find(b=>b.id===(j===1?1005579015:1005579014));
     item.p=p;item.c=B.xz(0,0);item.tags.name=j===1?'GB2':'GB4';item.tags['building:levels']='6'
   }
   brickAndBalconies(B.sub(0,t*.5),w,east&&j===1,east,j===1);
   if(!east&&j===1)gbNorth(B.sub(0,-t*.5,PI),w);
   else returns(B.sub(0,-t*.5,PI),w,6,Math.round(w/3.93));
   for(let i of sides){
    if(i>0&&j===1&&east)continue;
    unitEnd(B.sub(i*w*.5,0,i*PI/2),t,h,i,j===1);
    if(w>54)clad(B,i*w*.264,h+.86,-1.73,4.487,1.872,3.621,redBrick)
   }
 }
 F.paving(0,0,long-1.122,26.438,.123,'#bdb6a8','石板',6.278);
 if(!east)F.paving(long*.5-3.254,0,20.821,26.344,.136,'#9b9692','沥青',6.71);
 // Central security desk and entrance canopy on the canteen side.
 const s=east?-1:1,E=F.sub(s*(long/2-6.77),0,s*PI/2);
 for(const q of data.buildings){
   if(!east&&/^GB[24]$/.test(q.tags.name)||east&&/^B3 /.test(q.tags.name)){
     q.door=[...E.xz((q.tags.name==='GB2'?-1:1)*2.05,.3),E.a];
     if(east)q.codeEstimated=true;
   }
 }
 if(east){
 E.block(0,-5.387,11.828,10.775);
 clad(E,0,3.268,-5.387,11.828,6.535,10.775,redBrick);
 E.plane(0,4.781,.034,7.029,1.916,'砖楼窗','#fff',2);
 E.b(0,3.18,1.64,12.562,.397,3.577,'#84796b');
 doors(E,0,.092,7.126,2.625,6,.23);
 E.b(0,.179,1.285,8.9,.341,2.292,'#beb8a9');
 }else gbCourt(E);
 for(let n=-3;n<=3;n++){
   let x=n*10.148;
   bed(F,x,1.612,9.773,6.257,'proto_tree'+(n+4),.848,.126)
 }
 shrubs(F,[[-34.91,-1.008],[34.915,-1.008]],.896,'proto_bush1',.225);
 for(let j of sides){
   const lane=F.sub(j*(long/2+4.514),0);
   lane.paving(0,1.861,8.878,75.448,.126,'#99978f','沥青',5.27);
   if(east&&j>0)continue;
   for(let m=0;m<5;m++)bed(F,(m-2)*12.123,36.051,9.126,5.033,'proto_treePlane'+m%2,.937,.135);
 }
 F.paving(0,33.96,109.717,7.281,.127,'#dcd7c7','石板',8.085)
}
function extension(data,block){
 group('学生生活区／B1东段与两层连廊');
 const F=frame(634.94,-564.56,.006,block),D=18.22,w=63.648,h=slab(F,w,D,6,true);
 footprint(data,'B1 学生公寓东段',rectangle(F,0,0,w,D),[],6,'design');
 const G=F.sub(0,D/2),cols=15;
 residenceFront(G,w,6,cols);
 for(let i=-3;i<=3;i++){
   let x=w*i/7.5;
   G.b(x,h/2+.484,1.333,1.057,h+.795,.993,i%3===0?rust:concrete);
   if(i%3)G.b(x,h*.52,1.859,.581,h*.966,.089,rust);
 }
 for(let j=0;j<=6;j++)G.b(0,.276+j*fh,1.381,w,.301,.584,j===0||j===6?rust:concrete);
 returns(F.sub(0,-D*.5,PI),w,6,16);
 const end=F.sub(w/2,0,PI/2);
 end.plane(0,h*.5,.056,6.912,h-.621,'公寓 · 侧墙','#fff',.5,2);
 end.b(-D*.282,h*.5,.174,.299,h,.396,white);
 F.b(-20.223,h+.802,-2.671,4.76,1.721,5.274,white);
 const C=F.sub(27.244,-20.769,PI*.5);
 slab(C,23.385,5.236,2,true);
 for(let j of sides){
   let B=C.sub(0,j*2.618,j<0?PI:0);
   for(let k=0;k<2;k++)ribbon(B,0,1.917+k*fh,.047,21.42,2.219,8,'天光窗',concrete);
   B.b(0,6.981,.195,23.546,.256,.412,white)
 }
 footprint(data,'B1 两层连廊',rectangle(C,0,0,23.385,5.236),[],2,'design');
}
function b5(data,block){
 group('学生生活区／B5南北楼与下沉庭院');
 const F=frame(721.38,-587.812,.006,block),W=86.172,D=69.341,T=18.045,GAP=D-2*T;
 const courtyard=rectangle(F,0,0,W-2*T,GAP);
 const item=footprint(data,'B5 学生公寓',rectangle(F,0,0,W,D),[courtyard],12,'design');
 item.southLevels=6;
 for(let j of sides){
  const tall=j<0,n=tall?12:6;
  const B=F.sub(0,j*(D-T)/2),h=slab(B,W,T,n,true);
  const M=B.sub(0,j*T/2,tall?PI:0),E=B.sub(0,-j*T/2,tall?0:PI);
  if(tall){
   for(let i=0;i<n;i++){
    let y=2.012+i*fh;
    M.plane(0,y,.121,W-1.075,2.192,'银边窗','#dce3e4',23);
    M.b(0,y-1.144,.182,W-1.043,.209,.398,white)
   }
   for(let x of [-21.991,-15.145,15.145,21.991]){
     M.b(x,h*.51,.396,1.184,h*.993,.732,rust);
     M.b(x,h*.501,.785,.371,h*.986,.062,concrete);
   }
   residenceFront(E,W,n,22);
   for(let k of sides){
     E.b(k*(W/2-2.251),h*.5,1.532,3.917,h,.556,'#aab5b8');
     E.plane(k*(W/2-2.251),h*.5,1.836,3.225,h-1.322,'银边窗','#bdcdd3',1,n)
   }
   E.b(0,h-.265,1.336,W,1.206,1.012,rust);
  }else{
   residenceFront(M,W,n,21);
   returns(E,W,n,22);
   clad(M,0,h*.5,1.272,13.549,h,.693,marble);
   for(let l=1;l<6;l++)glazing(M,0,l*fh+2.036,1.646,11.572,2.256,5,steel,'银边窗',.14);
   M.b(0,.462,2.654,14.313,.937,2.989,concrete);
   entranceSteps(M,0,4.127,14.341,6,.122);
   doors(M,0,1.819,10.425,2.795,10,.926);
   portico(M.sub(0,1.341),14.524,3.885,4.457);
   for(let s of sides)M.b(s*6.537,h*.5,1.756,.684,h,.925,white);
  }
  for(let k of sides){
   let end=B.sub(k*W/2,0,k*PI/2);
   end.plane(0,h*.5,.055,T*.605,h-.904,'公寓 · 侧墙','#ebeef2',3/4,n/3);
   for(let i=1;i<n;i++)end.b(0,i*fh+.282,.118,T*.69,.226,.207,plain);
   clad(B,k*17.624,h+1.359,-j*3.728,5.796,2.915,4.381,redBrick);
  }
  const A=F.sub(j*(W-T)/2,0,j*PI/2);
  slab(A,GAP,T,6,true);
  for(let u of sides){
   const G=A.sub(0,u*T/2,u<0?PI:0);
   for(let l=0;l<6;l++){
     G.plane(0,l*fh+1.973,.051,GAP-.296,2.433,'银边窗','#d1dbdc',10);
     G.b(0,l*fh+.429,.202,GAP,.708,.512,white)
   }
   for(let k=-4;k<=4;k++)G.b(k*GAP/10,9.837,.265,.311,19.634,.445,concrete);
  }
 }
 // Only represent the exterior court. There is no traversable basement.
 F.paving(0,0,W-2*T,GAP,.106,'#a8a79a','石板',5.18);
 for(let j of sides){
   for(let n=0;n<3;n++)F.b(0,.224+(2-n)*.087,j*(GAP/2-1.586-.441*n),W-2*T,.522+(2-n)*.182,.599,'#b6ae9e');
   for(let k=-2;k<=2;k++)bed(F,8.183*k,j*6.696,5.811,6.889,'proto_tree'+(k+3),.816,.131);
 }
 F.paving(0,41.599,W+12.665,13.374,.138,'#d7d6cc','石板',8.87);
 for(let j of sides){
   F.paving(j*49.261,1.156,10.459,84.624,.134,'#c3beb1','石板',6.72);
   F.paving(j*49.261,1.158,6.319,84.614,.142,'#797b7c','沥青',6.36);
   for(let i=0;i<5;i++){
     const x=j*(11.561+i*6.775);
     bed(F,x,39.517,6.546,5.773,'proto_treePlane'+i%2,.852,.142);
     shrubs(F,[[x-2.892,42.02],[x+2.886,42.02]],.716,'proto_bush3',.252)
   }
   for(let k=-4;k<=4;k++){
     F.instance('proto_tree'+(k+4),j*45.074,.13,k*8.141,.635+R()*.134,5*R(),.845);
     if(k%2===0)F.instance('proto_lamp',j*45.14,.122,k*8.11+2.979,.872,-j*PI/2)
   }
 }
}
export function eastHousing(data,block){
 keepClear(data,[[661.742,-581.72,224.053,97.75],[400.04,-585.646,126,87],[506.495,-572.308,110.412,99.42],[697.415,-535.434,207,32]]);
 oldPair(data,block,398.086);
 oldPair(data,block,613.821);
 extension(data,block);b5(data,block);
 group('道路／致远路东段与学生公寓庭园');
 const A=frame(505.957,-535.004,.006,block);
 for(let j of sides){
  A.paving(188.472,j*6.654,166.092,10.847,.095,'#dad5ca','石板',7.52);
  A.paving(188.472,j*6.654,166.092,7.42,.102,'#717578','沥青',5.236);
  for(let i=0;i<19;i++)A.paving(111.342+i*8.72,j*6.653,3.452,.146,.118,'#e6e5dd')
 }
 for(let i=0;i<17;i++)bed(A,114.193+i*8.448,0,8.202,3.982,'proto_treePlane'+i%2,.792,.117);
 for(let s of sides){
   const R=A.sub(44.281*s,-19.494);
   R.paving(0,-8.075,24.419,30.63,.139,'#c7c2b5','石板',7.446);
   R.paving(0,1.432,19.064,12.337,.155,'#a19d94','沥青',5.691);
   bed(R,s*3.25,1.588,10.975,10.342,'proto_treePlane1',1.389,.168);
   shrubs(R,[[s*8.351,-3.04],[-s*1.746,-3.04],[-s*1.746,6.178],[s*8.351,6.178]],1.084,'proto_bush2',.284);
   R.instance('proto_tree4',s*6.66,.312,-1.171,.893,R.a,.882)
 }
}
