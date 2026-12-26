// Exterior surfaces around the new B5 courtyard. Gallery structure and room
// heights follow the published specification. Court furnishings are illustrative.
import {PI,group,poly} from './mesh.mjs';
import {frame,rectangle,footprint,clad,redBrick,marble,sides,doors,glazing} from './site-kit.mjs';
import {concrete,white,steel,parapet,bed,entranceSteps} from './streetscape.mjs';
import {b5 as spec,b5Level as floor,excavation} from './b-dimensions.js';
import {portico,ribbon} from './academic.mjs';
const {w:W,d:D,t:T,base,courtDepth:B,courtWidth:A,patio,drop}=spec;
const rust='#994d3a',stone='#dbd6cb',dark='#4e5351',metal='#acadaa';
const clear=D-2*T,width=W-2*T;

function bar(F,w,d,n){
 const h=floor(n);
 F.block(0,0,w,d);
 clad(F,0,h*.5,0,w,h,d,redBrick,'#f9eeeb',3.8);
 F.b(0,.421,0,w+.123,.835,d+.142,'#a6a098');
 parapet(F,0,0,w,d,h,concrete,rust,.93);
 return h
}
function rooms(M,w,n,count,court=false){
 const active=w-.623,bay=active/count;
 for(let i=0;i<n;i++){
    const y=floor(i),h=floor(i+1)-y;
    M.plane(0,y+h/2,.049,active,h,'公寓 · 阳台门窗','#e1e6e7',count/4,1/3,[.84,.84,1,1],0,(i%3)/3);
    M.b(0,y,.662,w+.079,i?.215:.341,1.381,white);
    M.plane(0,y+.688,1.288,active,1.115,'阳台 · 护栏','#acb8be',count/2);
    M.b(0,y+.489,1.224,active,.872,.117,court?rust:stone);
    M.b(0,y+1.196,1.295,active,.061,.096,dark);
    for(let x=-active*.5+.5*bay;x<active*.5;x+=bay)M.b(x,y+.962,1.278,.034,.424,.059,dark);
 }
 M.b(0,floor(n),.628,w+.074,.231,1.438,white);
 M.block(0,.713,active,1.357);
 const h=floor(n);
 for(let j=0;j<=count;j++){
    const end=j===0||j===count,x=bay*j-active/2;
    M.b(x,h/2+.19,.755,end?.626:.204,h+(end?1.17:0),1.523,end||court?rust:white);
    if(court||end)M.b(x,h/2+.22,1.579,end?.682:.249,h+.441,.174,rust);
 }
}
function facadeN(F,H){
 const P=F.sub(0,-T/2,PI),h=floor(12),bay=(W-1.16)/23;
 // Two brick-framed vertical cores interrupt otherwise continuous pale ribbons.
 for(let l=0;l<12;l++){
    const y=floor(l),d=floor(l+1)-y;
    P.b(0,y+.497,.265,W-.64,1.128,.593,stone);
    P.b(0,y+.049,.592,W-.665,.134,.15,white);
    P.plane(0,y+d*.584,.061,W-.845,d-.921,'银边窗','#dce3e4',23);
    for(let i=-11;i<=11;i++)P.b(i*bay+bay/2,y+d*.584,.175,.153,d-.489,.382,white);
 }
 for(let s of sides){
    const C=P.sub(s*14.944,.758);
    for(let t of sides){
       clad(C,t*2.038,h/2+.402,0,.807,h+.816,.938,redBrick);
       C.b(t*1.524,h/2+.181,.282,.139,h+.639,.612,white)
    }
    for(let k=0;k<12;k++){
       const y=floor(k),d=floor(k+1)-y;
       C.b(0,y+.394,.057,3.208,.871,.405,rust);
       C.plane(0,y+d*.599,.218,3.032,d-.876,'天光窗','#b1c3cf');
       C.b(0,y+.865,.277,3.194,.114,.283,concrete)
    }
    C.block(0,-.117,4.828,1.012);
    P.b(s*(W/2-.417),h/2+.412,.521,.861,h+.831,1.189,rust);
 }
 const E=F.sub(0,T/2);
 rooms(E,W,12,24,true);
 for(let k of sides){
   E.b(k*(W/2-2.331),H*.5,1.724,3.917,H,.551,'#aab5b8');
   E.plane(k*(W/2-2.331),H*.5,2.018,3.225,H-1.32,'银边窗','#bfced6',1,12);
 }
 E.b(0,h-.261,1.564,W,1.226,1.047,rust);
 // Three separate roof volumes, with a larger central service room.
 clad(F,0,h+1.837,-.47,12.231,3.641,9.819,marble);
 F.b(0,h+3.708,-.47,12.56,.171,10.169,white);
 for(let i=-2;i<=2;i++)F.plane(2.253*i,h+2.19,4.478,1.93,1.381,'暗铜窗')
}
function facadeS(BL,data,H){
 const F=BL.sub(0,T/2),E=BL.sub(0,-T/2,PI);
 // The public construction photograph has a broad opening at the centre
 // and paired narrow rectangular reveals on either side.
 for(let j of sides){
   const M=F.sub(j*24.548,0),w=36.112;
   for(let l=0;l<6;l++){
     const y=floor(l),h=floor(l+1)-y,top=l>=4;
     M.b(0,y+h*.17,.313,w,h*.316,.673,top?stone:rust);
     if(!top)M.plane(0,y+h*.17,.657,w,h*.306,redBrick,'#fff',w/3.42,h*.306/3.42);
     M.b(0,y+h*.322,.665,w,.087,.133,top?white:'#b99585');
     if(top)M.b(0,y+.024,.631,w,.119,.229,white);
     for(let k=0;k<5;k++){
        let x=(k-2)*w/5;
        for(let s of sides){
          const u=x+s*1.689;
          M.plane(u,y+h*.634,.048,2.599,h*.605,'银边窗','#ecf0f5');
          M.b(u,y+h*.327,.273,2.648,.142,.591,metal);
        }
        M.b(x,y+h*.631,.31,.655,h*.721,.577,top?white:rust);
        if(k)M.b(x-w/10,y+h*.621,.29,1.229,h*.763,.621,top?white:rust)
     }
   }
   for(let k=0;k<=5;k++)M.b((k-2.5)*w/5,H*.5,.638,k===0||k===5?.775:.324,H,.451,k===0||k===5?rust:concrete);
   M.b(0,H-.057,.478,w,.452,.879,white);
   M.block(0,.42,w,.835)
 }
 clad(F,0,H/2,.399,13.227,H,.613,marble);
 F.b(0,H*.5,.793,11.942,H-.545,.381,'#58626a');
 for(let i=1;i<6;i++){
   const y=floor(i);
   glazing(F,0,y+2.192,1.029,11.524,2.72,5,steel,'银边窗',.167);
   F.b(0,y+.653,1.126,11.693,.147,.318,white)
 }
 for(let s of sides){
    F.b(s*6.138,H*.5,1.169,.682,H+.06,1.063,white);
    F.block(s*6.138,1.136,.692,1.097);
 }
 F.b(0,.463,2.739,14.217,.914,3.51,concrete);
 entranceSteps(F,0,4.486,14.257,6,.11,.135,.357);
 doors(F,0,1.297,10.983,3.084,10,.924);
 portico(F.sub(0,1.181),14.622,4.158,4.104);
 F.block(0,.711,12.773,1.36);
 (data.platforms??=[]).push([...F.xz(0,2.739),14.216,3.51,.921,2.14,F.a,1]);
 for(let s of sides)for(let j of [.248,.498])F.block(s*14.622*j,4.828,.129,.128);
 for(let l=0;l<6;l++){
   let h=floor(l+1)-floor(l);
   E.plane(0,floor(l)+h/2,.045,W-.81,h,'教学楼 · 陶砖','#e7dad4',22/4,1/3,[.85,.85,1,1],0,l%3/3);
   E.b(0,floor(l),.121,W,.196,.274,'#824537');
 }
 for(let i=-5;i<=5;i++)E.b(i*7.813,H/2,.227,.516,H,.411,rust)
}
function sidesOfCourt(F){
 for(const k of sides){
   const A0=F.sub(k*(W-T)/2,0,k*PI/2);
   const h=bar(A0,clear,T,6);
   for(let u of sides){
     const G=A0.sub(0,u*T/2,u<0?PI:0);
     for(let l=0;l<6;l++){
       const y=floor(l),d=floor(l+1)-y;
       G.plane(0,y+d*.627,.056,clear-.296,d*.684,'银边窗','#d1dbdc',10);
       G.b(0,y+.594,.175,clear,1.168,.539,white)
     }
     for(let i=-4;i<=4;i++)G.b(i*clear/10,h/2,.265,.311,h,.445,concrete)
   }
 }
}
function topHouses(B,H,side){
 for(let k of sides){
    let x=k*(side>0?12.233:25.865),z=-side*3.728;
    clad(B,x,H+1.467,z,6.598,2.932,5.37,redBrick);
    B.b(x,H+2.992,z,6.835,.174,5.568,white);
    B.b(x+1.34,H+3.541,z-.544,1.767,1.043,2.555,'#b3b2ae');
    for(let u of sides){
       const end=B.sub(k*W/2,0,k*PI/2);
       end.b(u*4.556,H/2,.071,.225,H,.332,stone);
       if(side<0)end.b(u*2.745,H/2,.087,.727,H,.27,'#b8b4ab');
    }
    const end=B.sub(k*W/2,0,k*PI/2);
    for(let i=0;i<(side<0?12:6);i++){
       end.plane(0,floor(i)+2.21,.191,4.934,2.412,'银边窗','#d4dcdd',2);
       end.b(0,floor(i)+.969,.208,5.179,.112,.449,concrete)
    }
 }
}

// Recessed outdoor court. A real opening through both terrain surfaces,
// with two facing stair flights and edge protection, no interior basement.
function court(F){
 const lowest=patio-drop,half=A/2;
 group('学生生活区／B5采光庭院与下沉铺地');
 poly(rectangle(F,0,0,width+.216,clear+.161),patio,'#d5c9b8',[excavation()],'石板',5.4);
 F.paving(0,0,A+.176,B+.168,lowest,'#b8afa0','石板',5.467);
 function fence(G,x,l){
    const n=Math.ceil(l/1.497);
    G.b(x,.238,-.155,l,.194,.335,'#aa9a89');
    for(let i=0;i<=n;i++)G.b(x+l*(i/n-.5),.801,-.166,.057,1.132,.068,dark);
    for(let y of [.421,1.281,1.37])G.b(x,y,-.166,l+.068,.061,.061,dark);
    for(let j=0;j<n*5;j++)G.b(x+l*(j+.5)/(n*5)-l/2,.864,-.165,.018,.913,.018,'#868d8c');
    G.block(x,-.164,l,.23)
 }
 for(let s of sides){
    const G=F.sub(0,-s*B/2,s<0?PI:0);
    const E=F.sub(-s*A/2,0,s*PI/2);
    for(let [P,len] of [[G,A],[E,B]]){
      P.b(0,patio-drop/2,-.13,len+.062,drop+.125,.264,'#a59e91');
      P.b(0,-.095,.031,len,.484,.244,concrete);
      P.b(0,lowest+.086,.126,len,.194,.411,'#706b65')
    }
    fence(G,0,A);
    for(let j of sides)fence(E,j*(B/4+1.156),B/2-2.312);
    for(let i=-5;i<=5;i++){
       const x=i*3.236;
       G.plane(x,lowest+1.683,.039,2.598,2.39,'砖楼窗','#b8c9ce');
       G.b(x,lowest+2.931,.143,2.81,.165,.445,concrete);
       G.b(x,lowest+.426,.125,2.706,.132,.277,metal);
       G.b(x+1.592,lowest+1.81,.112,.415,3.547,.231,'#b8ada2')
    }
    // Two straight flights of eleven risers with an intermediate landing.
    const halfWidth=2.249,rise=drop/22,run=.334;
    for(let k=0;k<22;k++){
       const z=k*run+(k>=11?1.52:0),y=patio-(k+1)*rise;
       E.b(0,y-.164,z+run/2,halfWidth*2,.326,run+.01,'#bdb4a9');
       E.b(0,y-.015,z+run-.007,halfWidth*2,.035,.055,'#81796f')
    }
    E.b(0,patio-drop/2-.162,11*run+.76,halfWidth*2,.326,1.524,'#b9b1a3');
    const points=[[0,patio],[11*run,patio-drop/2],[11*run+1.52,patio-drop/2],[22*run+1.52,lowest]];
    for(let k of sides){
       const x=k*2.236;
       for(let j=1;j<4;j++){
          const [z,y]=points[j-1],[t,h]=points[j];
          E.link([x,y+.955,z],[x,h+.955,t],.037,steel,7);
          E.link([x,y+.462,z],[x,h+.462,t],.025,steel,6);
          const count=j===2?2:4;
          for(let u=0;u<=count;u++)E.b(x,y+(h-y)*u/count+.37,z+(t-z)*u/count,.059,1.181,.059,metal)
       }
       E.block(x,4.341,.121,8.956);
       E.b(k*6.018,lowest+1.754,.064,5.676,2.891,.123,'#66737a');
       ribbon(E,k*6.018,lowest+1.68,.144,5.339,2.318,3,'银边窗',dark,.113)
    }
    for(let j=-1;j<=1;j++){
       const x=5.811*j,z=s*5.393;
       F.b(x,lowest+.311,z,5.132,.615,2.863,'#bdad9d');
       F.paving(x,z,4.851,2.579,lowest+.621,'#779457','草甸',3.68);
       F.block(x,z,5.133,2.866).soil=lowest+.612;
       F.instance('proto_tree'+(j+4),x,lowest+.612,z,.587,j*2.33+s,.637);
       for(let a of sides)F.instance('proto_bush1',x+a*1.64,lowest+.616,z,.791)
    }
    for(let j=-1;j<=1;j++){
       const x=s*(A/2+3.322),z=7.971*j;
       bed(F,x,z,2.945,4.618,'proto_treePlane'+(j%2===0?0:1),.55,patio+.003);
       F.block(x,z,2.951,4.612).soil=patio+.105
    }
    for(let i=-3;i<=3;i++){
       let x=i*5.141;
       F.b(x,.256,s*12.691,4.559,.223,2.816,concrete);
       F.paving(x,s*12.691,4.41,2.693,.373,'#738951','草甸',3.629);
       for(let u=-2;u<=2;u++)F.instance('proto_bush'+(Math.abs(i+u)%3+1),x+.829*u,.37,s*12.69,.704);
       F.block(x,s*12.691,4.581,2.82)
    }
 }
}
export function makeB5(data,block){
 const F=frame(spec.x,spec.z,spec.a,block);
 const item=footprint(data,'B5 学生公寓',rectangle(F,0,0,W,D),[rectangle(F,0,0,width,clear)],12,'design');
 item.southLevels=6;
 item.levels=Array.from({length:13},(_,k)=>+floor(k).toFixed(3));
 data.b5Court={outline:excavation(),estimatedDepth:drop};
 for(let j of sides){
    const tall=j<0,BL=F.sub(0,j*(D-T)/2);
    group('学生生活区／B5'+(tall?'北塔楼':'南楼'));
    const H=bar(BL,W,T,tall?12:6);
    if(tall)facadeN(BL,H);else facadeS(BL,data,H);
    topHouses(BL,H,j)
 }
 group('学生生活区／B5东西两翼');
 sidesOfCourt(F);
 court(F);
 group('学生生活区／B5外围');
 return F
}
