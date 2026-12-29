// The corner in the shop photograph is also visible during the July turn,
// which separates both sides of the covered lane from the south elevation.
import {parkedRow} from './market-parked.mjs';
import {southNine,shedWalk} from './market-nine.mjs';
import {group,PI,face,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {cable} from './market-props.mjs';
import {ac,parked,shutter,iron,graphite,tin,foam,steel} from './market-props.mjs';
const brick='北街 · 细条红砖',plaster='北街 · 浅色外墙';
function smallWindow(F,x,h,w=1.42,t=1.985){
 F.b(x,h,.07,w+.136,t+.14,.147,'#d3d1c5');
 F.g(x,h,.155,w,t,.052,'#667680');
 for(const s of [-1,1])F.b(x+w*s/6,h,.215,.043,t,.046,'#d3d2cb');
 F.b(x,h+t*.232,.225,w,.06,.048,'#cacac2');
 F.b(x,h-t*.511,.162,w+.211,.056,.313,'#d3c5b6')
}
function lower(F,u,w,colour,shut){
 const A=F.sub(u,0);
 A.b(0,1.573,.065,w,2.819,.103,'#494744');
 if(shut)shutter(A,0,.168,1.553,w-.226,2.712);
 else{
    const n=Math.max(3,Math.round(w/1.04));
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*w/n;
      A.g(x,1.527,.147,w/n-.052,2.674,.055,'#36434d');
      A.b(x-w/n*.5,1.536,.201,.058,2.673,.063,i%3?tin:iron);
      if(i===1)A.b(x-w/n*.351,1.431,.289,.028,.614,.028,steel)
    }
    A.b(0,2.447,.189,w,.056,.084,tin);
    A.b(0,1.118,.195,w-.224,.09,.039,tone(colour,.872))
 }
 A.b(w*.5-.062,1.628,.195,.129,2.971,.176,'#e6e0ce');
 A.b(0,3.555,.201,w-.036,1.36,.428,colour);
 A.b(0,4.273,.227,w,.059,.508,steel);
 A.b(0,2.836,.294,w,.054,.613,'#433935');
 for(let j of [-1,1])A.b(j*(w*.5-.121),3.558,.421,.035,1.273,.025,tone(colour,.73))
}
function shadedFront(F,L,data){
 F.plane(L/2,7.281,.036,L,6.142,brick,'#f3ded1',L*.366,2.14);
 const pitch=(L-6.652)/10;
 for(let k=0;k<10;k++){
   const x=5.801+pitch*(k+.5);
   F.b(x,6.457,.071,pitch-.087,4.259,.125,'#343b43');
   F.b(x,7.995,.258,pitch-.093,.141,.073,'#202228');
   for(let j=-1;j<=1;j++){
      F.g(x+j*pitch*.267,6.537,.173,pitch*.261,2.716,.043,k%3===1?'#485960':'#40555d');
      F.b(x+j*pitch*.267,6.531,.234,pitch*.257,.054,.051,k%2?tin:iron)
   }
   F.b(x-pitch*.487,6.474,.144,.791,4.288,.205,'#c2c5be');
   F.b(x-pitch*.487,6.312,.265,.162,4.021,.042,iron);
   if(k%2===0||k===3){
      ac(F,x-pitch*.487,6.071,.382,.951,false);
      cable(F,[x-pitch*.487,5.894,.472],[x-pitch*.487+.721,6.017,.305],.254,.018,iron,7)
   }
 }
 F.b(L/2,4.334,.064,L,.198,.264,'#c5bfb4');
 F.b(L/2+.709,8.811,.647,L-1.604,.075,1.393,'#514f4e');
 // Dark returns around the two-storey entrance over the corner shop.
 F.b(4.812,7.043,.152,.291,3.277,.214,'#443a39');
 F.b(5.666,7.316,.192,1.371,1.745,.273,'#30333b');
 for(let h of [6.665,7.654])F.b(5.611,h,.328,1.166,.041,.046,steel);
 F.b(2.812,6.824,.144,1.969,.819,.119,'#583c39');
 for(let h of [6.748,6.944])F.b(2.812,h,.215,1.761,.11,.046,'#82756c');
 F.b(L/2,8.731,1.262,L-.96,.043,.06,tin);
 for(let j=0;j<39;j++)F.b(1.583+j*(L-1.777)/38,8.721,.647,.169,.091,1.396,foam);
 southNine(F,L,data,lower);
}
function tanks(F,L){
 // Sloping banks of dark receivers under light horizontal header tanks.
 for(let j=0;j<10;j++){
   const A=F.sub(3.24+j*(L-6.28)/9,-19.89);
   A.link([-1.547,11.851,0],[1.547,11.851,0],.236,'#c8ced0',9);
   for(let s of [-1,1]){
      A.link([s*1.38,10.064,-.198],[s*1.38,11.69,0],.038,iron,5);
      A.link([s*1.38,11.69,0],[s*1.38,10.205,1.838],.038,steel,5)
   }
   face([A.p(-1.326,10.215,1.868),A.p(1.326,10.215,1.868),A.p(1.326,11.784,.057),A.p(-1.326,11.784,.057)],'#314e65');
   for(let k=-5;k<=5;k++)A.link([.251*k,10.211,1.866],[.251*k,11.731,.131],.049,'#426889',5);
   ac(F,1.103+j*5.424,10.431,-1.85,.901,false)
 }
}
function westFacade(A,D){
 A.plane(D/2,5.237,.053,D,10.251,plaster,'#d5dfd3',5,2);
 for(let j=0;j<6;j++){
   const u=2.37+j*(D-5.744)/5;
   smallWindow(A,u,4.992,j===0?1.881:1.353,1.823);
   smallWindow(A,u,7.09,j===0?1.881:1.353,1.823);
   for(let y of [4.992,7.09]){
      for(let k of [-1,1])A.b(u+.416*k,y,.256,.017,1.806,.022,'#bfc4c7');
      for(let j=-2;j<=2;j++)A.b(u,y+j*.278,.247,1.337,.025,.016,'#d2d6d5')
   }
   A.b(u,6.123,.347,j===0?2.1:1.579,.117,.29,'#b16a55');
   A.b(u,4.462,.347,j===0?2.1:1.579,.117,.29,'#b16a55')
   if(j===1||j===4)ac(A,u+.854,7.166,.299,.887)
 }
 A.b(D*.451,6.982,.188,.103,6.746,.137,iron);
 A.b(D*.433,4.326,.189,1.142,.069,.193,iron);
 for(let j=0;j<4;j++)lower(A,(j+.5)*D/4,D/4,['#ad9f85','#e0d6c7','#c6786a','#398467'][j],j<2);
 ac(A,D-4.63,5.851,.312,.903);
 for(let u of [D-7.137,D-9.332,D-15.119,D-21.163]){
   A.disc(u,6.734,.356,.118,.118,7.353,'#c5cecd',9);
   for(let y of [4.381,7.33,9.824,10.276])A.disc(u,y,.356,.142,.142,.093,iron,9);
   A.link([u,10.381,.346],[u,10.562,.255],.125,'#d0d2cb',9);
   A.link([u,10.549,.254],[u,10.549,-.316],.122,'#c6cdca',9)
 }
 cable(A,[D-5.344,10.29,.214],[D-5.824,8.078,.238],.971,.024,iron,9);
 cable(A,[1.16,6.813,.342],[D-.185,6.647,.269],1.15,.014,graphite,19);
}
export function eastBackdrop(G,p,blocks,data){
 const [[x,z],[X,Z],[a,b]]=p,L=Math.hypot(X-x,Z-z),D=Math.hypot(X-a,Z-b),turn=-Math.atan2(Z-z,X-x);
 const F=G.sub(x,z,turn),A=F.sub(0,-D,-PI/2);
 group('北门小吃街／九号楼街口');
 blocks.push({p,holes:[]});
 F.b(L/2,5.04,-D/2,L,10.071,D,'#dbd6c9');
 F.b(L/2,10.058,-D/2,L-.12,.166,D-.216,'#93918b');
 for(let u of [0,L])F.b(u,10.221,-D/2,.142,.378,D,foam);
 for(let v of [0,-D])F.b(L/2,10.21,v,L,.403,.152,foam);
 shadedFront(F,L,data);westFacade(A,D);tanks(F,L);
 const back=F.sub(L,-D,PI),far=F.sub(L,0,PI/2);
 for(let i=0;i<11;i++)smallWindow(back,(i+.536)*L/11,7.187,2.665,2.32);
 for(let i=0;i<6;i++)smallWindow(far,(i+.478)*D/6,7.181,1.754,2.224);
 group('北门小吃街／九号楼东端钢梯');
 // Black external staircase at the near edge of the alley (part 3, 2:26).
 const B=far.sub(2.456,.012),dy=4.621/26;
 for(let k=0;k<26;k++){
    const x=k*.253,h=.248+(k+1)*dy;
    B.b(x,h,.883,.287,.047,1.46,'#322e33');
    if(k%2===0)B.b(x,h+.473,1.584,.042,.97,.044,iron)
 }
 for(let s of [.226,1.574]){
    for(let h of [.203,.727,1.236])B.link([-.128,h,s],[6.503,h+4.621,s],h>.33?.028:.061,graphite,5);
    B.b(7.277,2.486,s,.097,4.737,.098,graphite);
    for(let j=0;j<6;j++)B.b(6.66+j*.266,5.345,s,.044,1.092,.047,iron);
    B.b(7.325,5.872,s,1.638,.052,.04,iron)
 }
 B.b(7.284,4.831,.846,1.761,.108,1.576,iron);
 B.b(7.278,5.994,.066,1.167,2.306,.089,graphite);B.g(7.277,6.252,.124,1.032,1.674,.032,'#394647');
 B.block(4.061,.815,8.286,1.657);
 group('北门小吃街／九号楼前街');
 // The old panorama includes a red inflatable arch. It is absent in
 // the later view along this road. Keep only the steelwork over the lane.
 G.paving(202.824,-973.652,80.584,42.542,.131,'#787879','沥青',5.935);
 G.paving(166.112,-973.403,10.635,42.976,.148,'#6a6b6f','沥青',5.29);
 G.paving(197.604,-957.418,94.381,10.241,.143,'#656365','沥青',4.45);
 G.paving(202.351,-947.402,79.98,9.983,.142,'#c6b9a8','人行道 · 透水砖',5.34);
 for(let i=0;i<10;i++){
   G.paving(163.176,-949.64-i*.876,6.661,.386,.159,'#eee8dc')
 }
 const R=seeded(148000);
 for(let i=0;i<11;i++){
   const x=173.574+i*6.444;
   G.b(x,.23,-950.734,5.71,.197,2.265,'#afa697');
   G.block(x,-950.734,5.71,2.265);blocks.at(-1).soil=.336;
   G.paving(x,-950.734,5.514,2.053,.336,'#777e51','草甸',3.472);
   G.instance('proto_treePlane'+i%2,x,.337,-950.734,.872+R()*.209,R()*PI);
   for(let k=0;k<4;k++)G.instance('proto_bush'+(i+k)%4,x-2.127+1.422*k,.306,-950.327,.8,R()*PI,.61)
 }
 for(let i=0;i<9;i++)parked(F,8.998+i*5.847,1.622+R()*.391,R()-.5,i%3,.154,.852+R()*.17);
 shedWalk(G,data);parkedRow(G);
}
