// Western laboratory precinct. The three existing bars are visible in
// sequence in the university "J14北" aerial, looking south across the trees.
import {PI,group,face,cos,sin,dist} from './mesh.mjs';
import {frame,rectangle,clad,keepClear,redBrick,seeded,sides,doors,glazing} from './site-kit.mjs';
import {bed,concrete,white,ash,steel,parapet,shrubs,zebra,entranceSteps} from './streetscape.mjs';
import {bar,ribbon,course,vent,portico} from './academic.mjs';
const R=seeded(87554),red='#a1513f',grey='#909797';
export const westLabIds=[510567649,510567650,510567651];
function doubleRow(C,w,n,x,high,loading=false){
 const unit=w/n;
 for(let i=0;i<n;i++){
   let X=x+(i+.5-n*.5)*unit,bay=unit*.651;
   for(let k=0;k<4;k++){
     const y=k*4.006+2.778;
     if(k===0&&loading&&i%2){
       C.b(X,1.943,.226,bay+.321,3.573,.195,'#6f7474');
       C.b(X,1.888,.313,bay,.0+3.458,.108,'#c7c8c0');
       for(let j=1;j<=15;j++)C.b(X,.11+.211*j,.392,bay,.028,.031,'#b7b7ae');
       continue
     }
     let z=k===0?.217:.058;
     C.plane(X,y,z,bay,k===0?2.441:1.949,'砖楼窗','#fff');
     const dep=k===0?.162:.229;
     C.b(X,y-.024,z+.056,.209,2.095,dep,k===0?ash:red);
     C.b(X,y+1.012,z+.069,bay+.135,.104,dep,'#734239');
     C.b(X,y-1.052,z+.073,bay+.106,.107,.329,concrete);
     if(k)C.b(X,y-1.586,z+.013,bay+.024,1.021,.219,white)
   }
   if(i===1||i===n-2)C.b(X+unit*.5,8.582,.159,.082,16.826,.125,'#dad9cf')
 }
}
function sidestrips(C,x,w,n,H,door=false){
   let step=w/n;
   for(let i=0;i<n;i++){
     let xx=x+(i+.5-n*.5)*step;
     for(let j=0;j<4;j++){
       if(door&&j===0)continue;
       const y=2.611+4.028*j;
       C.plane(xx,y,j?.048:.238,step*(i===1?.49:.615),j===1&&i===0?1.1:1.829,'银边窗','#e5ebec');
     }
   }
   if(door){
     doors(C,x,.395,w*.76,3.853,6,.174);
     C.b(x,4.294,1.503,w+.143,.221,3.22,concrete);
     C.paving(x,9.711,w-.75,19.585,.101,'#d9d7d2','石板',5.399)
   }
}
function brickLab(data,block,n){
 const first=n===0;
 let [id,x,z,w,d,ang]=first?[510567650,-391.317,-69.763,69.68,22.812,PI-.002]:[510567651,-392.31,-20.286,79.515,24.115,PI+.024];
 const B=frame(x,z,ang,block),H=17.613;
 const b=data.buildings.find(q=>q.id===id);
 // An exterior map and a south elevation, annex 2(b) and figure 6-1,
 // https://www.sdharmony.cn/upLoad/file/20250214/17395013565072599.pdf
 // The S5 exterior has four horizontal registers, which need not coincide
 // with its internal floors. Attribute two only as reported by the document.
 b.tags.name=first?'S3 实验楼':'S5 实验楼';b.tags['building:levels']=first?'4':'2';
 group('西教学区／'+b.tags.name);
 keepClear(data,[[x,z+10,w+8,52]]);
 const main=first?B.sub(3.347,0):B;
 const len=first?w-6.694:w;
 bar(main,len,d,H,redBrick,first?'#fff6f0':'#fffcf9');
 main.b(0,2.283,.029,len+.063,4.463,.324,'#c8c2b4');
 main.b(0,4.478,.222,len+.038,.177,.445,'#998d82');
 const rear=main.sub(0,-d,PI);
 if(first){
   rear.b(0,2.239,.095,len-.012,4.456,.231,'#d1d0ca');
   const x=-23.711;
   for(let k=0;k<4;k++){
     const y=k*4.006+2.689;
     rear.plane(-29.471,y,.256,1.612,1.909,'银边窗');
     rear.plane(x,y-.052,.239,6.516,3.413,'天光窗','#dadfe3',2);
     rear.b(x,y-1.852,.267,6.655,.389,.304,white);
     for(let i=0;i<6;i++){
       const u=-15.923+i*6.678;
       rear.plane(u,y,.248,4.831,2.052,'砖楼窗');
       rear.b(u,y,.327,.194,2.223,.225,ash);
       rear.b(u,y-1.264,.283,4.911,.517,.243,white);
       if(k>0&&i===1)vent(rear,u-1.736,y-1.397,.258)
     }
   }
   // Side gates border the paved court. Leave a passage between the piers.
   for(let x of [-29.987,-19.121]){
     const P=rear.sub(x,3.808);
     P.b(0,1.309,0,.712,2.618,.706,red);P.block(0,0,.72,.718);
     P.b(0,2.712,0,.876,.195,.878,concrete);P.disc(0,2.982,0,.197,.201,.372,white,10);
     let sign=x< -25?1:-1;
     for(let j=1;j<17;j++){
       let dx=j*.21*sign;
       P.b(dx,.908,0,.031,1.864+.36*Math.sin(j*.195),.041,steel)
     }
     for(let y of [.21,1.69])P.b(1.687*sign,y,0,3.408,.061,.045,steel);
     P.block(1.687*sign,0,3.379,.047)
   }
 }else course(rear,0,.577,.033,len-.723,18,4);
 for(let side of sides){
   let E=main.sub(side*len*.5,-d*.5,side*PI/2);
   E.b(0,2.266,.072,d+.066,4.469,.287,'#c8c2b4');
   sidestrips(E,0,14.167,4,H,!first&&side===-1);
   for(let j=0;j<4;j++)E.b(0,4.521+j*4.009,.119,d+.141,.146,.208,red);
   if(side===1)for(let j=0;j<2;j++)for(let i=0;i<4;i++)vent(rear,(j*2-1)*14.873,1.49+i*4.026,.076);
 }
 if(first){
   // Six pairs of upper casements and four small openings by the east end.
   doubleRow(B,43.223,6,-.412,H);
   sidestrips(B,-22.891,10.108,4,H,true);
   sidestrips(B,27.621,12.564,4,H);
   const M=B.sub(-30.356,-6.595);bar(M,8.971,16.322,H);
   course(M,0,.284,.036,8.689,3,4);
   const link=B.sub(-21.417,-17.411);
   const h=3.955,L=39.442;
   link.b(0,8.591,-L*.5,7.563,8.032,L,red);
   parapet(link,0,-L*.5,7.573,L,12.598);
   for(let s of sides){
     const C=link.sub(3.785*s,-L*.5,s*PI/2);
     for(let j=0;j<2;j++)ribbon(C,0,6.813+j*h,.097,32.599,2.049,10,'天光窗',concrete);
     for(let i of [0,1,2,3]){link.b(s*3.363,2.324,-5.091-i*8.838,.522,4.593,.567,concrete);link.block(s*3.363,-5.091-i*8.838,.522,.567)}
   }
   clad(B,-18.912,18.828,-18.572,6.127,2.452,8.931,redBrick);
   B.b(-18.912,20.128,-18.572,6.493,.326,9.143,concrete);
   B.plane(-18.399,18.661,-14.049,1.628,1.886,'天光窗');
   B.paving(-.111,-33.466,79.489,27.509,.098,'#d4d2cd','石板',4.806);
   for(let i=0;i<6;i++)bed(B,24.206-6.119*i,-27.614,3.224,3.131,'proto_treePlane'+i%2,.858)
 }else{
   doubleRow(B,49.069,7,-5.913,H,true);
   const high=B.sub(29.918,.629);
   bar(high,18.375,23.371,H+.454);
   high.b(0,2.272,.046,18.41,4.429,.374,'#c6c0b9');
   doubleRow(high,16.243,3,0,H+.454,true);
   const wing=rear.sub(-32.213,9.034);
   bar(wing,14.123,9.063,H-.322);doubleRow(wing,12.363,2,0,H);
   for(let i of sides)sidestrips(wing.sub(7.066*i,-4.473,PI*i/2),0,7.902,2,H);
   b.p=[[-39.7,0],[39.7,0],[39.7,-33.12],[25.153,-33.12],[25.153,-24.115],[-39.7,-24.115]].map(q=>B.xz(...q));
   sidestrips(B,-35.035,8.164,2,H);
   B.g(19.281,8.318,.393,2.531,16.53,.49,'#4e595c');
   for(let k=0;k<=4;k++)B.b(19.287,4.133*k+.196,.576,2.647,.244,.382,concrete);
   for(let k=0;k<3;k++)B.b(18.005+1.282*k,8.77,.689,.133,17.219,.142,white);
   for(let i of sides){
     const T=B.sub(i*33.195,-17.425);
     clad(T,0,18.618,0,8.826,2.183,10.868,redBrick);
     T.b(0,19.789,0,9.418,.265,11.49,concrete);
   }
   B.paving(4.851,-32.841,83.329,14.546,.094,'#e2dfd3','石板',5.228)
 }
}
function mechanical(data,block){
 group('西教学区／J8 机电学院主楼');
 const A=frame(-390.465,34.217,.01,block),H=16.643;
 const b=data.buildings.find(q=>q.id===510567649);
 b.tags.name='J8 机械电子工程学院';b.tags['building:levels']='4';
 keepClear(data,[[A.x,34,81,43.2]]);
 // The south end of the three-building group steps inward on its west side.
 // Reproduce the corner returns, stair cores and offset roof from the plan.
 const edge=[[-37,-7.85],[-28,-7.85],[-28,-14.11],[-16,-14.11],[-16,-7.85],[27,-7.85],[27,-12.9],[37,-12.9],[37,11.25],[-8,11.25],[-8,15.4],[-26,15.4],[-26,3.17],[-37,3.17]];
 b.p=edge.map(v=>A.xz(...v));b.c=A.xz(0,.651);b.source='adjusted-plan';
 function walls(x1,x2,z1,z2,y=H){
    const G=A.sub((x1+x2)/2,z2);
    bar(G,x2-x1,z2-z1,y,redBrick,'#fffbf9');
    G.b(0,2.147,-(z2-z1)*.5,x2-x1+.12,4.293,z2-z1+.118,'#d4d3cc');
    G.b(0,4.336,-(z2-z1)*.5,x2-x1+.34,.153,z2-z1+.32,concrete)
 }
 walls(-26,37,-7.85,11.25);walls(-37,-26.01,-7.85,3.17);
 walls(-28,-16,-14.11,-7.874,16.908);walls(27,37,-12.9,-7.89,16.858);
 walls(-26,-8,11.282,15.4,17.38);
 function row(F,x,w,n,base=0,last=4,bay=2.325){
  for(let j=base;j<last;j++)for(let i=0;i<n;i++){
    let u=x+(i-(n-1)*.5)*w/n,y=2.472+3.874*j;
    F.plane(u,y,.116,bay,1.908,'银边窗','#eef1ee');
    F.b(u,y-1.008,.196,bay+.163,.12,.279,concrete);
    F.b(u,y+.961,.122,bay+.106,.084,.214,'#8a4435');
    if(j>0&&R()<.37)vent(F,u+.193,y-1.511,.142)
  }
 }
 const south=A.sub(0,11.25),north=A.sub(0,-7.85,PI);
 row(south,14.732,44.026,12);
 row(A.sub(-17,15.4),0,16.364,5);
 row(A.sub(-22,-14.11,PI),-3.671,3.981,1,1,4,1.415);
 row(A.sub(32,-12.9,PI),-3.669,4.073,1,1,4,1.331);
 row(north,-5.664,40.692,11);
 row(A.sub(-37,-2.371,-PI/2),0,9.715,2);
 row(A.sub(-26,9.398,-PI/2),0,10.539,3);
 const E=A.sub(37,-.34,PI/2);
 row(E,-6.672,10.456,3);row(E,7.832,7.318,2);
 glazing(E,1.46,10.026,.205,4.631,10.849,6,steel,'银边窗');
 for(let k=0;k<3;k++)E.b(1.46,4.316+k*3.845,.328,4.821,.245,.334,concrete);
 doors(E,1.46,.22,5.206,3.903,6,.113);portico(E.sub(1.46,0),6.472,4.294,2.586);
 E.paving(1.447,6.61,6.911,13.75,.099,'#dddad3','石板',4.268);
 // This covered connector is visible between the poplars in the aerial.
 const link=A.sub(30.438,-21.423);
 link.b(0,8.68,0,4.57,8.226,17.064,red);
 link.b(0,12.913,0,4.873,.254,17.069,concrete);
 for(let s of sides){
   const face=link.sub(s*2.31,0,s*PI/2);
   for(let k=0;k<2;k++)ribbon(face,0,6.914+k*3.814,.016,14.692,2.228,5);
   for(let t of sides){
    face.b(t*6.182,2.268,0,.569,4.572,.52,concrete);
    face.block(t*6.182,0,.576,.532)
   }
 }
 for(let i=0;i<13;i++)A.instance('proto_treePoplar',-13.918+i*3.084,.048,-14.411,.813,R()*4,1.014+R()*.175);
 // Whitewashed trunks and low edging along the south path.
 const F=A.sub(14.346,16.912);
 for(let i=0;i<8;i++){
   const x=(i-3.5)*5.653;
   F.instance('proto_treePlane'+i%2,x,0,.203,.806,R()*4,.865);
   for(let k of sides)F.instance('proto_bush2',x+k*1.372,0,.034,.926,R()*4,.664)
 }
 F.paving(-3.881,3.196,51.918,3.419,.081,'#e1ded8','人行道 · 透水砖',4.141)
}
function lane(data,block){
 group('西教学区／林间小径与杨树行列');
 const F=frame(0,0,0,block);
 keepClear(data,[[-386,-158.887,96,129],[-333.472,-91.281,30.822,290.481],[-390,-88.298,105,24.636]]);
 F.line([[-390.416,-98.015],[-389.526,-126.557],[-386.27,-154.249],[-384.171,-177.311],[-387.842,-200.841],[-387.117,-228.414]],2.29,.076,'#c5bdaf','石板',3.199);
 F.line([[-442.575,-157.036],[-417.246,-159.184],[-387.212,-161.712],[-363.365,-173.344],[-337.572,-170.078]],2.17,.076,'#cbc3b6','石板',3.56);
 for(let s of sides){
   for(let i=0;i<31;i++){
     const x=-333.071+s*11.919+.008*(i*8.548-147),z=-218.086+i*8.464;
     if(Math.abs(z+98)<8||Math.abs(z+16)<7||Math.abs(z-8)<6)continue;
     for(let j=0;j<2;j++){
       if(s>0&&(z>8||Math.abs(z+158)<9.82)||s<0&&z>-60&&j>0)continue;
       F.instance('proto_treePoplar',x+j*s*3.491,.023,z+j*3.729,.817+R()*.34,R()*6,1.038+R()*.262)
     }
   }
   for(let i=0;i<11;i++){
     let x=-432.895+i*7.521;
     if(Math.abs(x+368)<4.76||Math.abs(x+390)<3.651)continue;
     F.instance('proto_treePlane'+i%2,x,.032,-97.925+s*(7.431+R()*.814),.968+R()*.328,R()*4);
     F.instance('proto_tree'+(s<0?2:9),x+1.781,.033,-98.113+s*(13.426+R()*1.387),1.229+R()*.249,R()*4,1.16+R()*.267)
   }
 }
 // One row of curb-side parking in the photo without any parked vehicles.
 for(let j=0;j<=12;j++){
    const x=-433.348+j*6.656;
    if(j===9||j===10)continue;
    F.paving(x,-95.991,.114,2.18,.098,'#f3f1e2');F.paving(x+2.921,-94.947,5.891,.107,.097,'#f4f2e9')
 }
 for(let j=0;j<133;j++){
   let x=-433.379+R()*80.952,z=-116.261-R()*102.822;
   if(Math.abs(-388.271-x)<4.082||Math.abs(z+164)<7.49||Math.abs(z+133)<17&&Math.abs(x+375)<18)continue;
   if(j%3===1)F.instance('proto_bush'+j%4,x,.045,z,1.051+R(),j,1.25);
   else F.instance('proto_tree'+(j%8),x,.031,z,.78+R()*.418,R()*5)
 }
 for(let i=0;i<9;i++)F.instance('proto_bush'+i%4,-422.883+i*4.912,.081,-109.621,1.241+R()*1.041,R()*6);
}
export function westLabs(data,block){
  brickLab(data,block,0);brickLab(data,block,1);mechanical(data,block);lane(data,block)
}
