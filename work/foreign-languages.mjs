// West entrance of J3 seen from Taishan Square. A = façade local frame.
// The two event photographs show different messages on the same dot-matrix
// display. Keep just the 2026 recruitment scene, without event props.
import {group,face,texture} from './mesh.mjs';
import {sides} from './site-kit.mjs';

const frame='#b4aca0',linen='#ded6c7',stainless='#c4c6c3',steel='#545a5c';
const plate='标识_J3_求职驿站';
function marquee(){
 texture(plate,2048,198,(g,w,h)=>{
  g.fillStyle='#231719';g.fillRect(0,0,w,h);
  g.strokeStyle='#fa613a';g.lineWidth=5.4;
  for(const s of sides){
    g.save();g.translate(0,s===1?0:h);g.scale(1,s);
    g.beginPath();g.moveTo(16,10);
    for(let i=0;i<56;i++){
      const x=16+36*i;
      g.lineTo(x+18,10);g.lineTo(x+18,23);g.lineTo(x+36,23);g.lineTo(x+36,10)
    }
    g.lineTo(w-16,10);
    for(let y=10;y<92;y+=32){
      g.moveTo(16,y);g.lineTo(16,y+16);g.lineTo(27,y+16);g.lineTo(27,y+32);g.lineTo(16,y+32);
      g.moveTo(w-16,y);g.lineTo(w-16,y+16);g.lineTo(w-27,y+16);g.lineTo(w-27,y+32);g.lineTo(w-16,y+32)
    }
    g.stroke();g.restore()
  }
  g.fillStyle='#ff6940';g.textBaseline='middle';g.textAlign='center';
  g.font='bold 72px "SimSun","Microsoft YaHei",sans-serif';
  const title=Array.from('山东科技大学外国语学院2026求职驿站专场双选会');
  const widths=title.map(ch=>/\d/.test(ch)?.567:1),unit=1832/widths.reduce((a,b)=>a+b);
  let x=(w-1832)/2;
  for(let [i,ch] of title.entries()){
    const stride=unit*widths[i];g.fillText(ch,x+stride*.5,h*.51);x+=stride
  }
  g.fillStyle='#270e1373';
  for(let j=2;j<w;j+=4)g.fillRect(j,0,1,h);
  for(let j=3;j<h;j+=4)g.fillRect(0,j,w,1)
 });
}
function canopy(A){
 group('J3／白钢挑梁');
 // Ten tapered arms, with the back plate and the bolted clips exposed.
 const rails=Array.from({length:10},(_,i)=>(i-4.5)*1.417);
 const slope=v=>4.734-.035*v;
 for(const x of rails){
   A.b(x,4.421,.354,.243,.398,.048,linen);
   for(const s of sides){
     const a=x+.089*s;
     for(const y of [4.26,4.569])A.link([a,y,.374],[a,y,.403],.018,'#8d9089',6);
     const point=(v,y)=>A.p(x+s*.018,y,v);
     const q=[point(.377,4.248),point(4.586,4.465),point(4.586,slope(4.586)),point(.377,slope(.377))];
     face(s<0?q.reverse():q,linen)
   }
   // Flat flanges follow the tapered webs.
   for(const [y0,y1,w,d] of [[4.235,4.449,.143,.034],[slope(.371),slope(4.598),.149,.027]]){
     const pts=(v,y)=>[[x-w/2,y-d,v],[x+w/2,y-d,v],[x+w/2,y,v],[x-w/2,y,v]].map(q=>A.p(...q));
     const a=pts(.371,y0),b=pts(4.598,y1);
     for(let i=0;i<4;i++)face([a[i],a[(i+1)%4],b[(i+1)%4],b[i]],linen);
     face(b,linen)
   }
   for(let j=0;j<=4;j++){
     let v=.48+.981*j,y=slope(v);
     A.disc(x,y+.056,v,.023,.024,.113,steel,7);
     for(let s of sides){
       A.link([x,y+.053,v],[x+s*.105,y+.107,v],.012,stainless,7);
       A.disc(x+s*.105,y+.122,v,.032,.033,.043,steel,8)
     }
   }
 }
 for(const v of [1.421,2.402,3.383,4.364])A.link([-6.41,slope(v)-.068,v],[6.41,slope(v)-.068,v],.046,linen,10);
 group('J3／点支玻璃雨篷');
 const p=(x,v)=>A.p(x,slope(v)+.119,v);
 for(let i=0;i<9;i++)for(let j=0;j<4;j++){
   const u=rails[i]+(i===0?-.192:.007),r=rails[i+1]+(i===8?.192:-.007);
   const v=.48+j*.981+(j===0?-.132:.008),d=.48+(j+1)*.981+(j===3?.31:-.008);
   face([p(u,d),p(r,d),p(r,v),p(u,v)],'#a1c4c4')
 }
}
export function foreignLanguagesEntrance(A){
 marquee();
 group('J3／西门玻璃门厅');
 A.b(0,3.961,.19,12.838,1.486,.282,linen);
 A.b(0,3.604,.446,7.478,.72,.177,'#18181c');
 A.plane(0,3.604,.543,7.478,.72,plate,'#fff',1,1,[1,1,1,1]);
 A.g(0,1.929,.202,11.373,2.663,.11,'#3b4d54');
 for(const s of sides){
   // Middle swing leaves are closed. The hall beyond them is out of scope.
   for(const [u,w,y,h,v] of [[.498,.965,1.666,2.113,.296],[1.501,.966,1.666,2.113,.296],[2.675,1.27,1.929,2.638,.324],[4.71,1.526,1.929,2.638,.274],[5.576,.195,1.929,2.638,.274]]){
     A.g(u*s,y,v-.022,w,h,.044,u<2?'#2a3a3f':'#445661');
     A.b(u*s,2.062,v+.006,w,.081,.012,'#899a9f')
   }
   for(const x of [.99,2.046]){
     A.b(x*s,1.714,.325,.064,2.208,.094,frame);
     A.b(x*s,1.714,.376,.018,2.206,.012,linen)
   }
   for(const u of [2.046,3.35,3.918,5.499,5.692])A.b(s*u,1.929,.293,.079,2.638,.127,frame);
   A.b(3.627*s,1.932,.269,.492,2.681,.294,linen);
   A.b(3.627*s,.666,.426,.493,.157,.034,'#9a9990');
   for(let j=0;j<2;j++)A.b(3.627*s,1.632+j*.918,.416,.491,.007,.005,'#858478');
   for(const u of [.506,1.502])for(const y of [.666,2.735]){
     A.b(u*s,y,.329,.94,.096,.07,frame);
     A.b(u*s,y+.029,.364,.94,.009,.008,linen)
   }
   for(const x of [.135,1.847]){
     const a=x*s;
     A.link([a,1.325,.521],[a,2.104,.521],.022,stainless,10);
     for(let y of [1.458,1.961]){
       A.link([a,y,.313],[a,y,.534],.018,stainless,9);
       A.link([a,y,.312],[a,y,.341],.037,frame,9)
     }
   }
 }
 A.b(3.635,2.554,.438,.284,.21,.031,'#2982a5');
 for(let y of [2.522,2.579])A.b(3.636,y,.456,.216,.016,.014,'#d5dfe2');
 A.b(0,2.815,.303,11.398,.077,.126,frame);
 A.b(0,3.227,.298,11.444,.052,.086,steel);
 A.b(0,.599,.301,11.449,.061,.214,frame);
 A.b(0,3.021,.308,.065,.392,.105,frame);
 for(const s of sides)A.b(.018*s,1.704,.324,.018,2.221,.056,steel);
 canopy(A);
 group('J3／泰山广场立面')
}
