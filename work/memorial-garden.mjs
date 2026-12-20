// 名人园. Plan measured visually in a rectilinear nadir view of the school's
// public panorama (heading 18°, horizontal FOV 35° at 1424 × 1316). Scale,
// translation and rotation are approximate, tied to the three path mouths and
// surrounding intersections. Keep the photographic layer outside the build.
import {PI,cos,sin,group,texture,inside,dist,instances} from './mesh.mjs';
import {frame,sides,keepClear,seeded} from './site-kit.mjs';
import {solid,arc,arcSegments} from './streetscape.mjs';
import {memorials} from './bronzes.mjs';
const S=.03358,px=(u,v)=>[(u-700)*S,(v-540)*S],R=seeded(66941);
const path=p=>p.map(([x,z])=>px(x,z));
const crazy='名人园 · 冰裂纹',slabs='名人园 · 麻石方砖';
function finishes(){
 // Periodic Voronoi paving, blue-grey stone and pink granite on a sand bed.
 // Generate once, not a photo texture. Cells wrap at the tile edges.
 const earth=['#526067','#858987','#c2b29f','#c5b7a3','#a19e93','#d3c5b8','#455662','#586978','#bfb7ae'];
 function noise(g,w,h){
   const img=g.getImageData(0,0,w,h),d=img.data;
   for(let i=0;i<d.length;i+=4){
     const k=17*(R()-.5)+10*(R()-.5)+(R()>.968?-44:0);
     d[i]+=k;d[i+1]+=k;d[i+2]+=k
   }
   g.putImageData(img,0,0)
 }
 texture(crazy,768,768,(g,w,h)=>{
  const n=12,s=w/n;
  const sites=Array.from({length:n*n},()=>[.05+.9*R(),.05+.9*R(),earth[Math.floor(R()*earth.length)]]);
  const at=(x,y)=>{const [a,b,c]=sites[((y+n)%n)*n+((x+n)%n)];return [(a+x)*s,(b+y)*s,c]};
  g.fillStyle='#77695a';g.fillRect(0,0,w,h);
  for(let i=-1;i<=n;i++)for(let j=-1;j<=n;j++){
    let [x,y,c]=at(i,j),p=[[-s,-s],[s,-s],[s,s],[-s,s]];
    for(let di=-2;di<=2;di++)for(let dj=-2;dj<=2;dj++){
      if(!di&&!dj)continue;
      let [u,v]=at(i+di,j+dj),dx=u-x,dz=v-y,k=.5*(dx*dx+dz*dz),q=[];
      for(let a=0;a<p.length;a++){
        const [m,b]=p[a],[r,t]=p[(a+1)%p.length],h=m*dx+b*dz-k,H=r*dx+t*dz-k;
        if(h<=0)q.push([m,b]);
        if((H<0)!==(h<0))q.push([m+(r-m)*h/(h-H),b+(t-b)*h/(h-H)])
      }
      p=q
    }
    g.beginPath();for(const [a,b] of p)g.lineTo(x+a,y+b);
    g.closePath();g.fillStyle=c;g.fill();g.lineWidth=2.3;g.strokeStyle='#665b4d';g.stroke();
    g.lineWidth=1;g.strokeStyle='#e7e4db80';g.stroke()
  }
  noise(g,w,h)
 });
 texture(slabs,512,512,(g,w,h)=>{
   g.fillStyle='#867e72';g.fillRect(0,0,w,h);
   for(let j=0;j<8;j++)for(let i=0;i<8;i++){
     const k=Math.floor(R()*26);
     g.fillStyle='rgb('+(194+k)+','+(189+k)+','+(180+k)+')';
     g.fillRect(i*64+.53,j*64+.48,63.4,63.4);
     g.fillStyle='#fffcf350';g.fillRect(i*64+1,j*64+1,62,1.2)
   }
   noise(g,w,h)
 })
}
function squareBench(G,x,z,r){
 const a=G.sub(...px(x,z),r);
 a.paving(0,0,1.874,1.874,.148,'#766f54','草甸',4);
 a.instance('proto_tree4',0,.132,0,.711,1.23,.834);
 for(let i=0;i<4;i++){
   const F=a.sub(0,0,i*PI/2);
   for(const t of sides)F.b(t*.899,.332,1.166,.253,.427,.49,'#beb9aa');
   for(let j=0;j<3;j++)F.b(-.22,.594,.992+j*.142,2.398,.078,.123,'#714c37');
   F.block(-.075,1.135,2.179,.436)
 }
}
function pergola(G,data){
 // Circular back wall of greenery, open stone colonnade on a raised seat.
 // End positions and the canopy depth remain estimates from the two views.
 const A=G.sub(...px(693,586)),radius=17.08,a=PI-1.192,b=PI-.174;
 const sector=(lo,hi,r1,r2)=>arc(0,0,r1,lo,hi,32).concat(arc(0,0,r2,hi,lo,32));
 const col='#c9c7b9';
 for(let j=0;j<3;j++){
   let t=.02*j;
   solid(A,sector(a+t,b-t,radius-1.629,radius+1.644),.04+j*.14,.214+j*.14,'#e2ded0','#beb9ad','石板',4.653)
 }
 arcSegments(A,0,0,radius,a+.04,b-.04,6,(q,w,i,t)=>{
   (data.platforms??=[]).push([q.x,q.z,3.221,w+.09,.494,.641,q.a+PI/2]);
   for(const s of sides){
     q.b(0,3.713,s*1.214,w+.137,.243,.237,col);
     for(const x of i===5?[-w/2,w/2]:[-w/2]){
       q.b(x,2.061,s*1.212,.242,3.273,.261,'#dedacc');
       q.b(x,.547,s*1.212,.331,.122,.342,'#a49d95');
       q.block(x,s*1.212,.251,.259)
     }
   }
   q.b(0,.939,.991,w+.042,.113,.465,col);
   q.b(0,.685,.991,.197,.417,.423,'#b3b2a6');
   q.block(0,.991,w,.46);
   for(let k=-2;k<=2;k++)q.b(w*k/5,3.899,0,.121,.161,3.282,'#c4bbab')
 })
}
export function grove(data,block){
 finishes();
 const G=frame(-308.75,-423.614,.15325,block);
 keepClear(data,[[-303.74,-424.21,42.223,39.51]]);
 group('名人园／弧形广场与冰裂纹拼石');
 const edge=path([[339,508],[348,458],[366,402],[396,351],[452,295],[440,278],
   [491,247],[538,223],[597,201],[650,192],[726,186],[738,93],[815,101],[875,111],
   [997,153],[1109,211],[1186,286],[1235,354],[1274,424],[1261,459],[1310,474],[1338,538],
   [1346,651],[1313,783],[1285,808],[1248,891],[1162,970],[982,1045],[903,956],[847,972],[772,991],
   [623,987],[611,923],[544,887],[465,823],[417,779],[377,698],[355,608],[360,553]]);
 G.poly(edge,.11,'#fcf9f5',slabs,4.01);
 G.line(edge.concat([edge[0]]),.192,.114,'#aaa49a');
 // The narrow dark band and the broader broken-stone tiling intersect
 // the circular paving at different positions, not concentric rings.
 G.line(arc(...px(704,568),9.884,.68,PI*2-.063,108),.176,.118,'#978d7e');
 const pieces=[
   [[412,510],[597,524],[739,535],[1011,569],[1328,587],[1348,651],[1209,635],[805,603],[716,591],[399,571]],
   [[1346,645],[1314,782],[1188,750],[1207,632]],
   [[468,580],[509,584],[495,672],[509,762],[477,728],[464,680]],
   [[658,604],[704,602],[651,975],[623,977],[637,765]],
   [[835,589],[883,599],[875,691],[859,766],[812,832],[829,708]],
   [[676,876],[847,831],[844,856],[707,904],[700,989],[659,985]]
 ];
 pieces.forEach((q,i)=>G.poly(path(q),.122+.002*i,'#faf8f6',crazy,4.799));
 const plants=[
  [[587,522],[609,494],[662,465],[708,454],[754,468],[798,534],[660,527]],
  [[884,610],[964,619],[963,695],[937,743],[901,774],[861,791],[875,694]],
  [[399,569],[472,576],[461,659],[455,724],[420,681],[401,623]]
 ];
 const species=['proto_bush0','proto_bush1','proto_bush2'];
 plants.forEach((q,i)=>{
   const p=path(q);
   G.poly(p,.149,'#808447','草甸',1.8);
   let X=p.map(pt=>pt[0]),Z=p.map(pt=>pt[1]);
   for(let x=Math.min(...X);x<Math.max(...X);x+=.473)for(let z=Math.min(...Z);z<Math.max(...Z);z+=.477){
     if(!inside(x,z,p))continue;
     G.instance(species[(i+1)%3],x,.128,z,.434+R()*.19,R()*6.28,.29+R()*.16)
   }
 });
 for(const [x,z,r] of [[729,494,1.217],[675,491,1.142],[924,659,1.067],[438,612,1.039]]){
    const [u,v]=px(x,z);G.instance('proto_greenPom',u,.131,v,r,R()*6.12,r*.91)
 }
 squareBench(G,1077,690,-.117);squareBench(G,819,929,-.031);
 for(const [x,z,r] of [[647,422,.647],[1030,445,.577],[603,783,.633],[1249,449,.716]]){
   let f=G.sub(...px(x,z),-.094);
   f.paving(0,0,1.56,1.61,.136,'#79784d','草甸',4);
   f.instance('proto_tree3',0,.141,0,r,R()*6.12,r*1.262)
 }
 for(const [x,z,a] of [[440,484,1.479],[631,912,-.177]]){
   const B=G.sub(...px(x,z),a);
   for(let i of sides){
     B.b(i*.228,.589,0,.422,.933,.441,i===1?'#386555':'#81473d');
     B.b(i*.228,.61,.223,.336,.628,.024,'#aaa798');
     B.b(i*.228,.993,.223,.334,.113,.024,'#343c34')
   }
   B.b(0,1.086,0,.976,.093,.508,'#535754');B.block(0,0,.893,.459)
 }
 // The north garden connects by a fork in the earth path and there is
 // a staggered row of round shrubs to the west of it.
 G.line(path([[765,120],[616,-4],[658,-308],[701,-502]]),1.034,.079,'#baa984','石板',3);
 G.line(path([[616,-4],[403,174]]),.818,.081,'#bda884','石板',4.4);
 for(let i=0;i<8;i++)for(let j=0;j<4;j++){
   const x=125+i*58+R()*28,z=126+j*53+(i-5)*12+R()*16;
   if(z>269-(x-364)*.22||x<368&&z>240)continue;
   const [u,v]=px(x,z);G.instance('proto_greenPom',u,.017,v,1.015+R()*.329,R()*6.2,.877+R()*.126)
 }
 group('名人园／弧形石廊');
 pergola(G,data);
 const works=memorials(G,px);
 const ring=q=>q.map(p=>G.xz(...p));
 data.memorialGarden={records:works,edge:ring(edge),beds:plants.map(p=>ring(path(p)))};
 const cross=path([[375,537],[577,560],[795,575],[1052,595],[1294,608]]).map(p=>G.xz(...p));
 data.walks.push({kind:'名人园东西拼石带',p:cross,w:1.79,estimated:true})
}

// Build after the general forest. The edge of the old stand of trees is
// continuous in the ground view but the small footprints show up as a
// single polygon on the public map. Leave all three paths open.
export function gardenBorder(data){
 const W=frame(0,0),rand=seeded(61092),{edge}=data.memorialGarden;
 const obstacles=[],trees=[];
 const close=(x,z)=>Math.abs(x+304)<54&&Math.abs(z+424)<51;
 const near=(x,z,d)=>obstacles.some(([a,b,w])=>dist(x,z,a,b)<w+d);
 for(const q of [...data.roads,...data.walks,...data.pathLinks]){
   for(let i=1;i<q.p.length;i++){
     let a=q.p[i-1],b=q.p[i];if(dist(-304,-424,a,b)<63)obstacles.push([a,b,(q.w||3.1)*.5])
   }
 }
 for(let [n,x,,z] of instances)if(n.startsWith('proto_tree')&&close(x,z))trees.push([x,z]);
 for(const [x,z] of data.memorialGarden.records.map(q=>q.position))trees.push([x,z]);
 const room=(x,z,r)=>!inside(x,z,edge)&&!edge.some((a,i)=>dist(x,z,a,edge[(i+1)%edge.length])<r);
 for(let j=0;j<690;j++){
    let x=-342+rand()*71,z=-455+rand()*55;
    if(!room(x,z,1.294)||near(x,z,.991)||trees.some(([u,v])=>Math.hypot(x-u,z-v)<4.833))continue;
    const t=j%4===0?'Plane'+(j%3?0:1):j%7===1?'Ginkgo':j%8;
    const k=.764+rand()*.409;W.instance('proto_tree'+t,x,.01,z,k,rand()*PI*2,k*(.872+rand()*.24));
    trees.push([x,z])
 }
 for(let j=0;j<85;j++){
   const [x,z]=edge[Math.floor(rand()*edge.length)],dx=x+304,dz=z+424,h=Math.hypot(dx,dz);
   const u=x+dx*(1.526+rand()*3.03)/h,v=z+dz*(1.526+rand()*2.737)/h;
   if(room(u,v,.628)&&!near(u,v,.726))W.instance('proto_bush'+j%4,u,.072,v,1.22+rand()*.47,rand()*6,1.051+rand()*.311)
 }
 for(let j=0;j<26;j++){
    let a=.156+j*.043,x=-308.77+20.253*sin(a+.15),z=-422.124-20.253*cos(a+.15);
    if(room(x,z,.768)&&!near(x,z,.78))W.instance('proto_bush1',x,.041,z,1.217+rand()*.119,rand()*5,.904+rand()*.243)
 }
}
