// Six-sided lakeside pavilion. Every painted timber and each tiled roof
// segment is one shared sector. All projections, steps and collision guides
// use the same local-to-campus transform.
import {group,face,texture,tone,PI,sin,cos,hypot} from './mesh.mjs';
import {frame,sides,seeded} from './site-kit.mjs';
import {arc,solid} from './streetscape.mjs';
import {pavilion,turn,floor} from './yan-plan.mjs';
const vermilion='#a03123',dark='#6b211d',redTile='#9f3927',lip='#67281c';
const peacock='#205862',jade='#287773',lacquer='#14324b',gilt='#d3a45e',navy='#1c3343';
const side=PI/3,ap=Math.sqrt(3)*.5,post=1.636,half=post/2,beam=post*ap;
const R=seeded(730108);
function frieze(){
 // Hand-painted pattern cut to fit the observed rectangular beam. The
 // motifs refer to mountains and water. No lettering is inferred here.
 texture('砚湖彩枋 · 青绿山水',768,144,(g,w,h)=>{
  const rect=(x,y,b,d,c)=>{g.fillStyle=c;g.fillRect(x,y,b,d)};
  rect(0,0,w,h,'#193447');rect(4,4,w-8,h-8,'#b89250');rect(8,8,w-16,h-16,'#193762');
  for(let j of sides){
   g.save();g.translate(384,72);g.scale(j,1);
   for(let k=0;k<5;k++){
    g.strokeStyle=k%2?'#73aa94':'#bc9350';g.lineWidth=3;
    g.beginPath();g.moveTo(1,-50+k*3);g.lineTo(163,-50+k*3);g.bezierCurveTo(195,-45,179,-19,223,-11+k*3);
    g.bezierCurveTo(180,15,193,49,153,53-k*3);g.lineTo(0,53-k*3);g.stroke();
   }
   for(let u of [-1,1]){
    g.save();g.scale(1,u);
    g.strokeStyle='#ddb468';g.lineWidth=4;g.beginPath();g.moveTo(364,0);
    g.bezierCurveTo(350,12,343,67,287,38);g.bezierCurveTo(237,7,258,-2,235,11);
    g.bezierCurveTo(220,25,255,36,253,24);g.stroke();
    g.fillStyle='#67a398';g.beginPath();g.moveTo(217,50);
    g.bezierCurveTo(237,21,290,52,294,54);g.lineTo(204,54);g.fill();
    for(let i=0;i<6;i++){
      g.beginPath();g.ellipse(304+16*cos(i*PI/3),19+15*sin(i*PI/3),10,5,i*PI/3,0,2*PI);g.fill()
    }
    g.fillStyle='#dab365';g.beginPath();g.arc(304,19,6,0,2*PI);g.fill();g.restore()
   }
   g.restore()
  }
  g.save();g.beginPath();g.moveTo(225,27);g.lineTo(543,27);g.lineTo(569,72);
  g.lineTo(543,117);g.lineTo(225,117);g.lineTo(199,72);g.closePath();g.clip();
  const sky=g.createLinearGradient(0,26,0,118);sky.addColorStop(0,'#8fb7c2');sky.addColorStop(.6,'#c7d6c0');sky.addColorStop(1,'#70a7ae');rect(194,25,380,95,sky);
  for(let j=0;j<3;j++){
   g.fillStyle=['#819e9d','#547b79','#345652'][j];g.beginPath();g.moveTo(194,103+j*12);
   for(let x=190;x<580;x+=4)g.lineTo(x,64+j*14+10*sin(j*4+x*.05)+8*sin(j*.7+x*.093)+R()*7);
   g.lineTo(584,105+j*15);g.fill()
  }
  for(let j=0;j<22;j++)rect(199+R()*364,90+R()*27,6+R()*45,1,'#b2c6bd');
  g.restore()
 })
}
function roof(){
 group('proto_yanHips');
 const O=frame(0,0);
 // Radiating tile courses. The upward sweep increases towards the two
 // hips. Middle eaves are substantially lower than the animal finials.
 const edge=(u,t,dy=0)=>{
   const r=.069+2.759*t+.166*Math.pow(Math.abs(u),3)*t**3;
   return [u*r/2,3.735+2.13*Math.max(0,1-t)**1.67+.41*Math.pow(Math.abs(u),2.82)*t**3.32+dy,r*ap]
 };
 const N=18,M=10;
 for(let n=0;n<N;n++){
  const a=-1+n*2/N,b=-1+(n+1)*2/N,u=(a+b)/2;
  const color=tone(redTile,.84+R()*.337);
  for(let i=0;i<M;i++){
   let t=i/M,v=(i+1)/M,p=[edge(a,t),edge(a,v),edge(b,v),edge(b,t)];
   face(p,color,null,null,false,[.75,.91,1,.88]);
   face(p.map(([x,y,z])=>[x,y-.124,z]),'#54261c',null,null,true,[.63,.89,.89,.63]);
   let k=.013+.035*t;
   O.link(edge(u,t,.009),edge(u,v+.004,.007),k,'#ad402b',6,k+.004);
   if(i>1&&i%2===0)O.link(edge(a,v,.003),edge(b,v,.003),.0082,lip,4);
   if(i>=5)O.link(edge(u,t,-.124),edge(u,v,-.124),.04,'#733524',6);
  }
  const A=edge(a,1),B=edge(b,1);
  face([[A[0],A[1]-.126,A[2]],[B[0],B[1]-.126,B[2]],B,A],lip);
  const [x,y,z]=edge(u,1);
  O.link([x,y,z-.079],[x,y-.014,z+.049],.059,lip,10);
  O.link([x,y-.014,z+.045],[x,y-.014,z+.062],.048,'#c35b38',10,.044);
  O.link([x,y-.014,z+.062],[x,y-.014,z+.064],.043,redTile,10,.001);
  O.link([x,y-.135,z-.079],[x,y-.195,z-.027],.046,peacock,7,.026);
  if(n%2===0)O.link([x,y-.195,z-.027],[x,y-.207,z-.024],.022,gilt,6,.012)
 }
 // Rolled hip caps extend outside the eave and then curl back in.
 const ridge=Array.from({length:19},(_,i)=>edge(1,i/18,.071));
 for(const [r,h] of [[3.062,4.258],[3.135,4.342],[3.178,4.453],[3.177,4.565],[3.147,4.617]])ridge.push([r/2,h,r*ap]);
 for(let i=1;i<ridge.length;i++){
   const a=ridge[i-1],b=ridge[i],k=i<18?.086:.082-(i-18)*.007;
   O.link(a,b,k,lip,9,k*.978);
   O.link([a[0],a[1]+k*.81,a[2]],[b[0],b[1]+k*.82,b[2]],k*.42,'#bd5937',7);
   if(i<19)O.link([a[0],a[1]-.099,a[2]],[b[0],b[1]-.099,b[2]],.062,dark,6)
 }
 // Small seated ornaments silhouette against the sky along all six ribs.
 const K=O.sub(0,0,side/2);
 for(let i of [11,12.65,14.28,15.93]){
   const [,y,z]=edge(1,i/18,.122),v=z/ap;
   K.link([0,y,v-.059],[0,y+.097,v+.036],.043,'#7f3625',7,.057);
   K.link([0,y+.05,v+.017],[0,y+.157,v+.057],.036,lip,7,.028);
   K.link([0,y+.153,v+.041],[0,y+.142,v+.122],.043,'#a74c2c',6,.009);
   K.link([0,y+.038,v-.029],[0,y+.14,v-.096],.034,dark,6,.004)
 }
}
function timbers(){
 group('proto_yanPosts');
 const F=frame(0,0),p=F.sub(half,beam,side/2);
 for(const [y,t,h,r,c] of [[.039,.243,.078,.246,'#8b8680'],[.081,.257,.033,.249,'#b2aa9d'],[.132,.215,.086,.256,'#b4ac9f'],[.174,.207,.034,.22,'#c8bcad'],
   [.2,.168,.026,.185,'#75251c'],[1.703,.149,3.002,.17,vermilion],[3.144,.18,.074,.17,dark],[3.222,.167,.09,.174,gilt]])p.disc(0,y,0,t,r,h,c,24);
 // The blue and green interlocking timber ends are real geometry, as is
 // the void beneath the fretwork. Its silhouette is visible from the lake.
 F.b(0,3.191,beam,post+.036,.226,.204,lacquer);
 for(let y of [3.092,3.29])F.b(0,y,beam,post,.016,.213,gilt);
 F.b(0,3.35,beam,post+.064,.085,.241,jade);
 F.b(0,3.39,beam,post+.105,.022,.234,'#d7b779');
 for(let k of [-1,0,1]){
  const x=k*.524;
  F.b(x,3.423,beam,.19,.118,.296,peacock);
  F.b(x,3.493,beam,.29,.052,.328,gilt);
  for(let j of sides){
    F.b(x+j*.122,3.547,beam+.061,.064,.104,.394,navy);
    F.b(x+j*.131,3.605,beam+.064,.124,.036,.457,gilt);
    F.link([x,3.371,beam+j*.049],[x,3.706,beam+j*.486],.079,peacock,8,.087);
    F.b(x+j*.147,3.55,beam+.24,.094,.103,.23,jade)
  }
 }
 for(const [y,w,d,z,c] of [[3.65,1.88,.175,1.634,lacquer],[3.741,2.09,.156,1.795,dark],[3.681,2.53,.131,2.16,'#733221']]){
    F.b(0,y,z,w,.117,d,c);F.b(0,y-.065,z,w,.016,d*.86,c===lacquer?gilt:'#9b4e30')
 }
 // Knee braces, painted projecting capitals and the continuous soffit.
 p.b(0,3.363,0,.303,.228,.31,peacock);
 p.b(0,3.465,.101,.36,.052,.452,gilt);
 p.b(0,3.543,.114,.417,.128,.51,navy);
 p.b(0,3.188,.154,.196,.214,.081,gilt);
 p.b(0,3.188,.179,.172,.19,.052,peacock);
 p.b(0,3.188,.204,.115,.14,.012,lacquer);
 p.link([0,3.28,0],[0,3.922,1.196],.105,'#19465b',8,.064);
 p.link([0,3.362,0],[0,3.992,1.237],.059,'#994232',7,.038);
 F.b(0,3.036,beam,post-.16,.049,.073,navy);
 for(let j of sides){
  for(const pts of [
   [[.024,3.034],[.024,2.927],[.163,2.927],[.163,2.991],[.084,2.991],[.084,2.884],[.302,2.884],[.302,3.046]],
   [[.214,2.884],[.214,2.827],[.396,2.827],[.396,3.03]],
   [[.307,2.882],[.47,2.882],[.47,2.697],[.611,2.697],[.611,3.022]],
   [[.103,2.884],[.103,2.762],[.235,2.762],[.235,2.702],[.35,2.702],[.35,2.622],[.524,2.622],[.524,2.483],[.661,2.483],[.661,3.085]],
   [[.419,3.034],[.419,2.967],[.556,2.967],[.556,2.788],[.664,2.788]],
   [[.665,2.283],[.665,3.062]],[[.526,2.479],[.526,2.387],[.672,2.387]]
  ])for(let i=1;i<pts.length;i++){
    const [x,y]=pts[i-1],[a,b]=pts[i];
    F.b(j*(x+a)/2,(y+b)/2,beam,Math.abs(x-a)+.023,Math.abs(y-b)+.023,.054,navy)
  }
 }
}
export function redPavilion(data,block){
 frieze();roof();timbers();
 const P=frame(...pavilion,turn,block,floor),A=frame(...pavilion,turn,block);
 group('砚湖／红亭 · 六边须弥台与踏步');
 for(const [r,y,c] of [[2.896,.298,'#aba397'],[2.539,.46,'#b9b4a7'],[2.185,floor,'#cbc6b9']]){
   const ring=k=>arc(0,0,k,-side/2,PI*2-side/2,6).slice(0,-1);
   solid(A,ring(r-.022),y-.183,y-.047,c,'#8c877b');
   solid(A,ring(r),y-.047,y-.006,c,'#b9b4ab');
   solid(A,ring(r-.012),y-.006,y,c,c,'青白石',2.67);
   for(let j=0;j<6;j++){
     const B=A.sub(0,0,j*side);B.b(0,y+.002,r*ap-.017,r-.009,.005,.024,'#a7a399')
   }
 }
 (data.terraces??=[]).push([...pavilion,1.845,2.891,floor]);
 group('砚湖／红亭 · 彩枋和藻井');
 const spots=[];
 for(let i=0;i<6;i++){
   const a=i*side,G=P.sub(0,0,a);
   G.instance('proto_yanPosts',0,0,0);
   G.instance('proto_yanHips',0,0,0);
   G.plane(0,3.19,beam+.108,1.422,.198,'砚湖彩枋 · 青绿山水');
   P.sub(0,0,a+PI).plane(0,3.19,-beam+.105,1.41,.196,'砚湖彩枋 · 青绿山水');
   const at=G.xz(half,beam);
   const pillar=G.block(half,beam,.305,.305);
   // Circular bases are wider than the red upright. A 46 cm body can
   // pass between the actual bench fronts and the round tabletop.
   pillar.p=arc(...at,.255,0,Math.PI*2,16).slice(0,-1);
   pillar.personRadius=.23;spots.push(at);
   // Painted radial ribs on the soffit, visible by looking up from the seat.
   G.link([0,4.866,.191],[half,3.724,beam],.057,peacock,8,.078);
   const shade=[[0,4.958,0],[-half,3.75,beam],[half,3.75,beam]];
   face(shade.map(p=>G.p(...p)),i%2?'#296366':'#245963',null,null,true);
   for(let t of [.32,.52,.802,.994]){
     const y=4.958-1.208*t;
     G.b(0,y-.019,t*beam,post*t,.047,.069,t<.4?gilt:lacquer);
     G.b(0,y-.044,t*beam,post*t,.008,.032,gilt)
   }
   if(![0,2,4].includes(i)){
     G.b(0,.43,beam-.085,1.438,.077,.296,'#7f3022');
     G.b(0,.472,beam-.085,1.444,.021,.292,'#b04835');
     for(let j of sides)G.b(j*.499,.198,beam-.085,.072,.398,.134,dark);
     G.block(0,beam-.085,1.438,.296).personRadius=.23
   }
 }
 group('砚湖／红亭 · 宝顶与石凳');
 for(const [y,h,r,t,c] of [[4.704,.047,.29,.252,gilt],[4.635,.119,.19,.082,lacquer],[4.553,.074,.088,.037,gilt],
 [5.907,.119,.133,.18,lip],[6.003,.095,.189,.139,'#98422a'],[6.068,.049,.128,.179,'#ac5937'],
 [6.124,.112,.127,.115,lip],[6.34,.333,.197,.131,redTile],[6.512,.042,.177,.202,lip],[6.546,.043,.101,.166,redTile]]){
   P.disc(0,y,0,r,t,h,c,22)
 }
 // Low round stone table and small seats based on the snow close-ups.
 for(const [y,h,r,t,c] of [[.066,.132,.24,.32,'#aaa392'],[.361,.51,.176,.19,'#b2aa9c'],[.626,.068,.33,.2,'#aaa392'],[.705,.101,.434,.438,'#c3bbae'],[.763,.022,.42,.438,'#d4cebf']])P.disc(0,y,0,r,t,h,c,26);
 const table=P.block(0,0,.86,.86);
 table.p=arc(...pavilion,.439,0,Math.PI*2,24).slice(0,-1);
 table.personRadius=.23;
 data.yan.posts=spots
}
