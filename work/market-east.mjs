// The oblique shop photograph ends on the dark, vertical 九号 panel.
// Keep that neighbouring building in the same coordinate frame as the
// district footprint. Its indistinct shop names are deliberately omitted.
import {group,PI,face,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {print,glyph} from './market-print.mjs';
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
function shadedFront(F,L){
 F.plane(L/2,7.281,.036,L,6.142,brick,'#f3ded1',L*.366,2.14);
 const pitch=(L-2.66)/10;
 for(let k=0;k<10;k++){
   const x=1.33+pitch*(k+.5);
   F.b(x,6.457,.071,pitch-.087,4.259,.125,'#343b43');
   for(let j=-1;j<=1;j++){
      F.g(x+j*pitch*.267,6.537,.173,pitch*.261,2.716,.043,k%3===1?'#485960':'#40555d');
      F.b(x+j*pitch*.267,6.531,.234,pitch*.257,.054,.051,k%2?tin:iron)
   }
   F.b(x-pitch*.487,6.474,.144,.791,4.288,.205,'#c2c5be');
   F.b(x-pitch*.487,6.312,.265,.162,4.021,.042,iron);
   if(k%2===0||k===3)ac(F,x-pitch*.487,5.08,.332,1,false);
 }
 F.b(L/2,4.334,.312,L,.198,.709,'#c5bfb4');
 F.b(L/2,8.811,.607,L-.99,.135,1.341,'#ece6da');
 F.b(L/2,8.731,1.262,L-.96,.043,.06,tin);
 for(let j=0;j<39;j++)F.b(.853+j*(L-1.666)/38,8.721,.594,.098,.085,1.313,foam);
 const swatches=['#323834','#ccb887','#815042','#aba79b','#635e52','#916858','#724838','#68504c','#d0c4b6','#317797','#dea832','#92342e'];
 for(let k=0;k<swatches.length;k++)lower(F,L*(k+.5)/swatches.length,L/swatches.length,swatches[k],k===4||k===7)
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
 A.plane(D/2,5.237,.053,D,10.251,plaster,'#faf8ee',5,2);
 for(let j=0;j<6;j++){
   const u=2.37+j*(D-5.744)/5;
   smallWindow(A,u,5.472,j===0?1.881:1.353,1.823);
   smallWindow(A,u,8.178,j===0?1.881:1.353,1.823);
   if(j===1||j===4)ac(A,u+.774,6.903,.264,.851)
 }
 A.b(D*.451,6.982,.188,.103,6.746,.137,iron);
 A.b(D*.433,4.326,.189,1.142,.069,.193,iron);
 for(let j=0;j<4;j++)lower(A,(j+.5)*D/4,D/4,['#ad9f85','#e0d6c7','#c6786a','#398467'][j],j<2);
 A.b(D-1.15,8.036,.367,2.021,4.116,.447,'#243348');
 print(A,'九号楼竖牌',D-1.149,8.029,.6,1.948,3.951,'#2b384e',(g,w)=>{
    glyph(g,'九',w/2,45,w*.669,57,foam,'STKaiti');glyph(g,'号',w/2,113,w*.651,57,foam,'STKaiti');
    g.fillStyle='#af9b62';g.fillRect(0,157,w,41);
    g.fillStyle='#bdc3c8';g.fillRect(.23*w,149,.54*w,2.1)
 },287,false)
}
function streetArch(A){
 // A red arch is visible in the panorama. Position and radius are estimates.
 const x=4.91,rad=4.273;
 for(let s of [-1,1]){
   A.disc(x+s*rad,1.149,0,.316,.305,2.035,'#bd2a29',10);
   A.block(x+s*rad,0,.613,.613);
   A.b(x+s*rad,.325,0,.856,.337,.923,'#813333')
 }
 let p=[x+rad,2.166,0];
 for(let i=1;i<=23;i++){
   const a=PI*i/23,h=[x+rad*Math.cos(a),2.166+3.416*Math.sin(a),0];
   A.link(p,h,.314,i%5?'#c83c39':'#bd342d',11);p=h
 }
}
export function eastBackdrop(G,p,blocks){
 const [[x,z],[X,Z],[a,b]]=p,L=Math.hypot(X-x,Z-z),D=Math.hypot(X-a,Z-b),turn=-Math.atan2(Z-z,X-x);
 const F=G.sub(x,z,turn),A=F.sub(0,-D,-PI/2);
 group('北门小吃街／九号楼街口');
 blocks.push({p,holes:[]});
 F.b(L/2,5.04,-D/2,L,10.071,D,'#dbd6c9');
 F.b(L/2,10.058,-D/2,L-.12,.166,D-.216,'#93918b');
 for(let u of [0,L])F.b(u,10.221,-D/2,.142,.378,D,foam);
 for(let v of [0,-D])F.b(L/2,10.21,v,L,.403,.152,foam);
 shadedFront(F,L);westFacade(A,D);tanks(F,L);
 const back=F.sub(L,-D,PI),far=F.sub(L,0,PI/2);
 for(let i=0;i<11;i++)smallWindow(back,(i+.536)*L/11,7.187,2.665,2.32);
 for(let i=0;i<6;i++)smallWindow(far,(i+.478)*D/6,7.181,1.754,2.224);
 group('北门小吃街／九号楼前街');
 streetArch(F.sub(18.17,10.316,PI/2));
 G.paving(202.824,-973.652,80.584,42.542,.131,'#787879','沥青',5.935);
 G.paving(166.112,-973.403,10.635,42.976,.148,'#6a6b6f','沥青',5.29);
 G.paving(197.604,-957.418,94.381,10.241,.143,'#656365','沥青',4.45);
 G.paving(202.351,-947.227,79.98,10.811,.142,'#c6b9a8','人行道 · 透水砖',5.34);
 G.paving(196.123,-928.092,92.601,27.826,.113,'#636469','沥青',6.741);
 for(let z of [-914.773,-941.607,-937.958,-918.343])G.paving(195.75,z,93.961,.129,.132,'#eee7d9');
 for(let z of [-928.28,-927.92])G.paving(194.922,z,93.823,.102,.133,'#eda23c');
 for(let z of [-921.624,-924.79,-931.41,-934.62])for(let i=0;i<11;i++)G.paving(152.446+i*8.771,z,3.771,.134,.138,'#f4eddf');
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
 for(let i=0;i<11;i++)parked(F,1.584+i*5.767,2.26+R()*.511,R()-.5,i%3,.154,.852+R()*.17)
}
