// South face in the school's 学海餐厅 panorama. The front hall has three
// visible levels, with an open crown and a separate rear fourth storey.
// Metre spacing and the structure hidden behind the wings are inferred.
import {PI,cos,sin,group,face} from './mesh.mjs';
import {block,blocks} from './landmarks.mjs';
import {frame,sides,clad,redBrick,doors} from './site-kit.mjs';
const rock='#d2cfc4',edge='#ece9df',ash='#878985',rust='#964734',trim='#364047';
const R=26.4,step=PI/24;
function deck(F,r0,r1,y0,y1,angle,c,n=40){
 const pt=(a,r,y)=>F.p(r*sin(a),y,r*cos(a));
 let a=-angle;
 for(let i=1;i<=n;i++){
   const b=angle*(2*i/n-1);
   for(const [r,y,s,h] of [[r1,y0,r1,y1],[r1,y1,r0,y1],[r0,y1,r0,y0],[r0,y0,r1,y0]]){
     face([pt(a,r,y),pt(b,r,y),pt(b,s,h),pt(a,s,h)],c,null,null,false,y===h?undefined:[.855,.855,1,1])
   }
   a=b;
 }
 for(let k of sides){
   let a=k*angle;
   face([pt(a,r0,y0),pt(a,r1,y0),pt(a,r1,y1),pt(a,r0,y1)],c)
 }
}
function back(F,tone){
 group('学海餐厅／后楼与悬空侧翼');
 // Service block and two side galleries with pierced spandrels.
 F.b(0,7.117,-22.197,84.172,14.234,18.396,rust);
 F.b(0,7.117,-6.532,55.41,14.234,13.071,rock);
 F.b(-1.904,9.154,-34.434,55.288,18.308,13.678,rust);
 for(const [G,w,n,rows] of [[F.sub(-1.904,-41.29,PI),55.29,15,4],...[1,-1].map(k=>[F.sub(k*42.1,-22.197,k*PI/2),18.38,5,3])]){
   G.plane(0,rows*2.263+.613,.045,w,rows*4.526,'教学楼 · 陶砖','#fff',n/4,rows/3);
   for(let i=0;i<rows;i++)G.b(0,4.526*(i+1)+.246,.131,w+.07,.124,.319,rock);
 }
 F.paving(0,-22.198,84.18,18.41,14.252,tone,'屋面 · 防水层',12);
 F.paving(0,-6.519,55.424,13.039,14.251,tone,'屋面 · 防水层',12);
 F.paving(-1.904,-34.434,55.332,13.698,18.324,tone,'屋面 · 防水层',12);
 for(let k of sides){
   const wing=F.sub(34.897*k,-13.009);
   wing.plane(0,7.116,.026,14.38,14.23,'教学楼 · 陶砖','#eee7e1',1,1);
   F.sub(k*27.7,-6.5,k*PI/2).plane(0,7.113,.028,12.97,14.23,'教学楼 · 砂灰窗带','#d8d9d3',1,1);
   // Three open bays under one two-row window strip. Light returns
   // are set behind the brick screen and come into view from the side.
   const A=F.sub(k*29.84,4.15),w=10.91;
   clad(A,0,15.857,-2.415,w,5.608,6.431,redBrick);
   A.b(0,18.902,-2.46,w+.21,.613,6.524,edge);
   for(let j=-4;j<=4;j++)for(let y of [15.183,16.711]){
     A.plane(j*1.132,y,.825,.804,.889,'暗铜窗','#aaa6b2');
     A.b(j*1.132,y-.501,.9,.835,.064,.231,'#a89283');
   }
   for(let u of [-1,0,1]){
     const x=u*(w-.529)*.5;
     clad(A,x,6.6,.413,.548,13.189,.788,redBrick);
     A.block(x,.413,.548,.79);
     if(u!==k){
       A.b(x,6.514,-1.671,.427,13.072,3.836,'#dedace');
       A.block(x,-1.67,.427,3.83)
     }
   }
   for(let y of [4.362,8.91,13.001]){
     A.b(0,y,-1.834,w,.26,4.891,rock);
     A.b(-3.286*k,y,-9.617,4.329,.26,10.88,rock);
     clad(A,0,y+.037,.504,w,.641,.596,redBrick)
   }
   for(let [u,h] of [[4.681,1.555],[3.927,1.747],[3.433,1.132]])A.disc(k*u,19.2+h/2,-1.533,.075,.102,h,'#807c75',7);
   for(let i=0;i<3;i++){
     let x=k*(4.58+i*5.645);
     F.b(x,15.107,-16.622,3.457,1.761,2.961,'#a6a39d');
     F.b(x,16.033,-16.622,3.631,.155,3.2,rock)
   }
 }
}
function windows(G,w,a){
 const run=Math.abs(a);
 const bay=run===6; // projecting brick reveals flanking the entry
 for(let j=0;j<3;j++){
   const [lo,hi,bars,col,metal]=[[.657,4.286,8,'#22303a','#9da5a0'],[5.586,8.376,12,'#444e54','#a3a9a8'],[9.79,12.48,5,'#394258','#2e333d']][j];
   const h=hi-lo,m=(lo+hi)/2;
   if(j===0&&run<=2){
     const M=G.sub(0,a===0?-.3:.082);
     doors(M,0,0,w-.194,3.574,8,.65,a===0?'#573e36':'#8f9c9f');
     M.b(0,3.49,.095,w-.168,.064,.127,metal);
     M.b(0,1.468,.116,w-.211,.091,.08,a===0?'#64463d':'#436363');
     if(a===0){
       M.b(0,3.284,.109,3.94,.269,.079,'#34605e');
       M.b(-2.777,2.639,.108,.631,.361,.084,'#548aa4')
     }
     continue
   }
   const z=bay&&j<2?.987:0;
   G.g(0,m,z,w+.014,h,.143,col);
   for(let i=0;i<=bars;i++){
     const x=(i/bars-.5)*w;
     G.b(x,m,z+.091,j===1?.039:.072,h,.081,metal);
     if(j===2&&(i+run)%4===1&&i<bars)G.b(x+.316,m-.386,z+.097,.041,h-.805,.07,metal)
   }
   G.b(0,hi-(j===2?.84:.711),z+.096,w,.064,.09,metal);
   for(let s of sides)G.b(0,m+s*h*.5,z+.073,w,.055,.105,metal)
 }
 if(bay){
   for(let s of sides){
     const r=s*(w/2-.43);
     clad(G,r,4.677,.514,.874,9.355,1.46,redBrick);
     G.block(r,.588,.874,1.312)
   }
   for(let [y,h,c] of [[.48,.974,rock],[4.966,1.352,edge],[8.978,1.173,rust]])G.b(0,y,.471,w,h,1.113,c)
 }
}
function entrance(F){
 group('学海餐厅／弧形门廊与金字');
 for(let i=0;i<3;i++){
   let r=R+3.79-.375*i;
   deck(F,R-.69,r,.058+i*.18,.239+i*.18,.443-i*.003,i%2?'#96968e':'#828480',22);
   deck(F,r-.199,r+.029,.214+i*.18,.252+i*.18,.443-i*.003,'#c2beb3',22)
 }
 deck(F,R-.7,R+2.729,.578,.662,.435,'#bdb9af',22);
 deck(F,R-.402,R+2.429,4.141,5.274,3*step+.006,rock,21);
 deck(F,R-.411,R+2.554,5.223,5.387,3*step+.011,edge,21);
 deck(F,R+2.377,R+2.473,4.107,4.221,3*step+.012,ash,21);
 for(let i of [-3,-1,1,3]){
   const x=(R+2.413)*sin(i*step),z=(R+2.413)*cos(i*step);
   F.disc(x,2.917,z,.313,.394,5.69,edge,16);F.block(x,z,.768,.768)
 }
 for(let j=0;j<4;j++){
   const a=(j-1.5)*.127,A=F.sub((R+2.594)*sin(a),(R+2.594)*cos(a),a);
   for(let s of sides)A.b(s*.172,5.419,-.019,.043,.633,.072,'#57472d');
   A.sign('学海餐厅'[j],0,5.903,.021,1.479,1.415,'#ab8839')
 }
 for(let k of sides){
   const G=F.sub(k*12.981,24.917,k*.132);
   G.b(0,.26,-1.275,2.208,.543,5.775,'#a9a79e');
   for(let a of sides){
     G.b(a*.992,.326,-1.248,.24,.677,6.193,'#ddd9cc');
     for(let i=-2;i<=2;i++)G.disc(.923*a,1.051,-1.314+i*1.378,.032,.032,.936,trim,7);
     for(let y of [.892,1.157,1.507])G.b(a*.92,y,-1.315,.058,.052,5.712,'#666e6e')
   }
   G.b(k*1.203,.973,.619,.519,.388,.104,'#244f86');
   G.sign('♿',k*1.203,.979,.68,.351,.341,edge)
 }
}
export function xuehai(item,tone){
 const F=frame(509,-585,0,block);
 const arc=Array.from({length:49},(_,i)=>[sin((i-24)*step/2)*R,cos((i-24)*step/2)*R]);
 const backPlan=[[27.705,0],[27.705,-13.005],[42.09,-13.005],[42.09,-31.4],[25.74,-31.4],[25.74,-41.293],[-29.549,-41.293],[-29.549,-31.4],[-42.09,-31.4],[-42.09,-13.005],[-27.705,-13.005],[-27.705,0]];
 const contact=[...arc,...backPlan].map(v=>F.xz(...v));
 blocks.push({p:contact,holes:[]});
 item.p=[...arc.slice(3,46),[25.931,4.94],[35.295,4.94],[35.295,-1.48],[27.705,-1.48],...backPlan.slice(1,-1),[-27.705,-1.48],[-35.295,-1.48],[-35.295,4.94],[-25.931,4.94]].map(v=>F.xz(...v));
 // Trim the two arc ends underneath the projecting screens in the register.

 item.holes=[];item.tags.height='19.21';item.c=[508.157,-595.857];
 back(F,tone);
 group('学海餐厅／环窗、圆柱与镂空檐');
 F.poly(arc,14.19,tone,'屋面 · 防水层',11);
 for(let [a,b,c] of [[0,.68,rock],[4.257,5.61,rock],[8.349,9.819,rock],[12.44,14.266,rock]]){
   deck(F,R-.57,R+.047,a,b,PI/2,c,72);
   deck(F,R-.238,R+.241,b-.113,b+.043,PI/2,edge,72);
   if(a)deck(F,R-.228,R+.264,a-.014,a+.108,PI/2,edge,72);
 }
 const roof=R-.262;
 for(let i=-12;i<=12;i+=2){
   const a=i*step,ww=2*R*sin(step);
   windows(F.sub(R*cos(step)*sin(a),R*cos(step)*cos(a),a),ww+.06,i);
   if(i===12)continue;
   const b=(i+1)*step;
   F.disc(R*sin(b),7.771,R*cos(b),.244,.317,15.543,rock,16);
   for(let y of [14.434,14.739,15.085])F.b(roof*sin(a),y,roof*cos(a),ww,.045,.058,trim,a);
 }
 // Rearward return of the last half-bays.
 for(let k of sides)F.b(k*25.916,7.16,-1.795,.186,14.328,3.652,rock);
 deck(F,R+1.102,R+2.68,15.36,15.912,PI/2,edge,72);
 deck(F,R-2.291,R-1.28,15.36,15.912,PI/2,edge,72);
 for(let i=-33;i<=33;i++){
   const a=PI*i/66,r=R-.136;
   F.b(r*sin(a),15.624,r*cos(a),.404,.535,2.627,edge,a)
 }
 entrance(F);
 group('道路／学海餐厅前场');
 F.paving(0,13.248,88.64,53.328,.169,'#aaa7a0','沥青',6.47);
 for(let k of sides){
   const p=[[43.92*k,27.437],[39.263*k,28.877],[35.65*k,29.218],[32.722*k,29.693],[30.973*k,30.291],[29.601*k,31.232],[28.807*k,32.627],[28.239*k,34.219],[28.036*k,36.724],[28.055*k,39.778]];
   F.line(p,.124,.187,'#cdbc73');
   F.instance('proto_tree4',k*38.84,.168,4.314,1.008,.81,.985);
   F.instance('proto_tree3',k*41.319,.155,12.771,.94,4.813,1.229);
   F.instance('proto_treePoplar',k*38.535,.165,1.237,.668,3.376,.678);
   const B=F.sub(k*35.741,35.432);
   B.b(0,.199,0,8.442,.133,6.84,rock);
   B.paving(0,0,8.123,6.662,.276,'#869656','草甸',3.6);
   B.instance('proto_treePlane0',k*1.227,.263,-1.34,.911,.699,.976);
   B.instance('proto_tree5',-k*.706,.263,.721,.859,2.114,1.05);
   for(let i=0;i<8;i++)for(let j of sides)B.instance('proto_bush3',i*1.068-3.723,.245,2.935*j,.843,2.831*i,.632);
   for(let i=-2;i<=2;i++)for(let j of sides)B.instance('proto_bush3',j*3.684,.244,i*1.008,.886,i*2.3,.659);
   F.paving(k*25.934,16.659,3.267,2.578,.197,'#c4c1b9','石板',3.4);
 }
}
