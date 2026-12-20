import {box,group,glass,rod,cos,sin,PI,sign,cyl,poly,rect,line,texture,face,circle} from './mesh.mjs';
import {frame as local,redBrick,glazing as panes,doors,keepClear,seeded} from './site-kit.mjs';
import {inside,dist} from './mesh.mjs';
export function administration(block,data){
  // The published maintenance plan labels this building 11F. On the city's
  // south-gate panorama the two-storey base supports eight straight bands
  // and a recessed level beside the ninth band on the curved bay.
  const record=data.buildings.find(q=>q.id===510567647);
  record.tags['building:levels']='11';
  record.source='south gate panorama + facilities plan + Huagong aerial';
  const brick='#984839',red='#9e4a38',cap='#e7e4da',stone='#d6d4c9',warm='#b5b3a9',frame='#dcd9ce',dark='#344148';
  group('行政楼／南侧办公主楼');
  // Two independent views place the upper storeys well west of the
  // semicircular end of the podium. See the College of Chemical Engineering
  // banner and the news photograph facing north through the south gate.
  const cx=-143.6,cz=-52.6;
  const glazing=['#2b424e','#375467','#526a79','#42606e','#2e4854'];
  let r=2371;const R=()=>((r=(Math.imul(1664525,r)+1013904223)>>>0)/4294967296);
  rect(-136.3,-38,75.6,35,.03,'#d5d0c7','石板',11);
  for(let j=0;j<19;j++){
    const x=-162.8+j*3.12;
    if(x<-145.2||x>-128.5)rect(x,-29.37,.112,5.18,.097,'#efeee2');
  }
  box(cx,4.72,cz,59.7,9.45,19.65,stone);
  block(cx,cz,59.7,19.65);
  for(let s of [-1,1]){
    const M=local(cx,cz+s*9.85,s===1?0:PI);
    for(let j=0;j<2;j++){
      const y=2.412+j*4.242;
      if(s<0)panes(M,0,y,.123,58.86,3.261,29,dark,'银边窗',.21);
      else{
        for(let i=0;i<5;i++){
          const u=-22.71+i*4.17;
          panes(M,u,y,.15,3.226,2.95,3,dark,'银边窗',.263);
          M.b(u,y-1.514,.228,3.446,.14,.391,cap);
        }
        panes(M,6.17,y,.188,15.33,3.48,9,'#304c5b','天光窗',.241);
        panes(M,22.336,y,.17,13.74,3.19,7,'#395361','天光窗',.241);
      }
      M.b(0,4.314+j*4.26,.279,59.9,.576,.774,cap);
    }
    if(s<0)for(let j=-7;j<=7;j++)M.b(j*4.194,4.53,.57,.744,9.06,1.06,cap);
    M.b(0,9.127,.27,60.18,1.275,1.857,cap);
  }
  group('行政楼／十开间红砖上部');
  const X=-151.956,Z=-52,W=43.24,E=X+W/2,bay=3.921;
  const floorY=9.45,pitch=4.07,top=floorY+8*pitch;
  box(X,(floorY+top)*.5,Z,W,top-floorY,17.22,brick);
  // The upper block is fully supported by the podium collision volume.
  // Read the southern face as ten bays. Outer openings are narrower.
  // The unseen rear uses the same module and is less certain.
  for(let s of [-1,1]){
    const M=local(X,Z+8.61*s,s===1?0:PI);
    M.plane(0,(floorY+top)*.5,.018,W-.016,top-floorY,redBrick,'#e9e3db',13.974,10.86);
    for(let j=0;j<8;j++){
      const y=floorY+pitch*(j+.524);
      M.b(0,y-1.337,.137,W+.08,.218,.294,'#e1ddd4');
      M.b(0,y-1.48,.114,W+.08,.086,.269,'#734236');
      for(let i=0;i<10;i++){
        const x=(i-4.5)*bay,end=(i===0||i===9);
        const w=end?1.634:3.046;
        M.b(x,y,.052,w+.25,2.564,.113,'#53392f');
        M.g(x,y,.124,w,2.34,.173,glazing[Math.floor(R()*5)]);
        for(let u of [-1,1]){
          M.b(x+u*(w-.062)/2,y,.252,.071,2.396,.146,frame);
          M.b(x,y+1.168*u,.259,w+.127,.068,.224,frame)
        }
        M.b(x,y+.651,.229,w,.079,.134,frame);
        M.b(x,y-1.217,.245,w+.29,.083,.415,cap);
        if(!end){
          M.b(x,y,.333,.195,2.427,.421,stone);
          M.b(x,y+1.272,.334,3.488,.111,.64,cap);
          for(let u of [-1,1])M.b(x+u*.981,y,.249,.059,2.414,.133,frame);
          if(R()<.36)M.b(x+(R()<.5?-1:1)*.538,y-.308,.227,.786,1.749,.037,'#9c9d96')
        }
        if(R()<(s===1?.78:.616)){
          const k=(i%2?1:-1)*(end?.15:.842);
          M.b(x+k,y-1.732,.425,1.045,.721,.442,'#e2e1d9');
          M.plane(x+k,y-1.732,.656,.995,.648,'空调 · 风机');
          M.b(x+k,y-2.135,.418,1.12,.053,.489,'#685e50');
          M.link([x+k+.537,y-1.748,.369],[x+k+.616,y-1.308,.104],.036,'#cac3b4',5)
        }
      }
    }
    for(let k=0;k<8;k++)M.b((k-3.5)*bay,(floorY+top)*.5,.553,.158,top-floorY,.257,frame);
    M.b(0,top+.118,.269,W+.77,.373,1.072,stone);
  }
  for(let s of [-1,1]){
    const wing=local(X+s*W/2,Z,s*PI/2);
    wing.plane(0,(top+floorY)/2,.04,17.16,top-floorY,redBrick,'#efefe9',5.2,9.591);
    for(let i=0;i<8;i++){
      let y=floorY+pitch*(i+.524);
      wing.b(0,y-1.337,.09,17.379,.194,.249,cap);
      if(s<0)panes(wing,2.26,y,.136,5.063,2.378,2,dark,'天光窗',.106)
    }
  }
  box(X,top+.248,Z,W+.85,.337,18.41,cap);
  box(E-17.98,top+1.935,-53.54,36.64,3.44,12.9,brick);
  box(X-14.88,top+1.815,-52.61,7.541,3.164,12.64,brick);
  for(let k=0;k<5;k++){
    const F=local(E-17.317+3.75*k,-47.011);
    F.g(0,top+1.724,0,3.029,1.707,.162,'#365565');
    F.b(0,top+1.732,.115,.102,1.71,.131,frame);
    F.b(0,top+.825,.171,3.178,.111,.292,cap)
  }
  box(E-17.54,top+3.745,-53.823,37.481,.267,13.586,stone);
  group('行政楼／弧形玻璃转角与塔冠');
  for(let j=0;j<9;j++){
    let y=11.76+j*4.07;
    for(let k=0;k<9;k++){
      const a=PI*(k+.5)/9;
      let x=E+5.1*sin(a),z=-49.09+5.1*cos(a);
      glass(x,y,z,1.83,3.59,.3,glazing[Math.floor(R()*4)],a);
      box(x,y-1.71,z,1.94,.48,.82,stone,a);
      box(x,y+.85,z,1.83,.13,.4,'#bcc6c6',a);
      box(x+.9*cos(a),y,z-.9*sin(a),.094,3.68,.37,frame,a);
    }
  }
  for(let x of [E+1.4,E+5.9]){
    box(x,28.86,-56.2,3.99,38.28,11,red);
    for(let j=0;j<10;j++)box(x,10.22+j*4.06,-56.2,4.14,.21,11.17,cap);
    box(x,47.91,-56.2,4.2,.21,11.15,cap);
  }
  box(E+3.54,28.61,-56.3,.66,38.5,10.23,'#34383c');
  // Perforated brick screen. Build the reveals as well as both exterior faces.
  const ring=(s,t,R)=>[E+3.64+s*4.28,50.27+R*sin(t),-56.24+R*cos(t)];
  const edge=(s,t)=>ring(s,t,2.3/Math.max(Math.abs(cos(t)),Math.abs(sin(t))));
  for(let i=0;i<48;i++){
    const a=i*PI/24,b=a+PI/24;
    for(const s of [-1,1]){
      face([ring(s,a,1.36),ring(s,b,1.36),edge(s,b),edge(s,a)],red,null,null,s<0);
    }
    face([ring(1,a,1.36),ring(-1,a,1.36),ring(-1,b,1.36),ring(1,b,1.36)],'#773f34')
  }
  for(const s of [-1,1])box(E+3.64,50.27,-56.24+s*3.95,8.56,4.6,3.3,red);
  box(E+3.64,52.73,-56.24,8.93,.36,11.49,cap);
  for(let s of [-1,1]){
    for(let i=0;i<4;i++){
      box(E-14.42+i*5.16,46.648,-49.713+s*3.83,.363,1.629,.486,dark);
    }
    box(E-8.579,47.306,-49.713+s*4.606,26.751,.214,.218,'#a5a29a')
  }
  box(E-8.579,47.464,-49.713,26.794,.26,9.526,stone);
  cyl(X-11.9,48.27,-53.773,.046,.152,7.842,'#7c898c',9);
  for(let i of [-1,1])rod([X-11.9,49.65,-53.773],[X-11.9+3.1*i,45.957,-54.165],.018,frame,4);
  group('行政楼／西翼与接待厅');
  const pod=(x,z,r,a0,a1)=>{
    let n=20,k=(a1-a0)/n,w=2*r*Math.tan(k*.5),p=[];
    for(let i=0;i<=n;i++){
      let a=a0+i*k;p.push([x+r*sin(a),z+r*cos(a)]);
      if(i===n)break;
      a+=k/2;const u=x+sin(a)*r,v=z+cos(a)*r;
      for(let j=0;j<2;j++)glass(u,2.25+j*4.31,v,w+.1,3.62,.3,'#435d66',a);
      for(let h of [.29,4.37,8.61])box(u,h,v,w+.27,h>8?.91:.73,.91,cap,a);
      box(u+w*.48*cos(a),4.26,v-w*.48*sin(a),.1,8.7,.38,frame,a)
    }
    poly(p,8.97,stone);line(p,.7,9.08,cap)
  };
  pod(-114.73,-52,10,-.06,PI+.06);pod(-167,-15.5,11.45,-PI*.51,PI*.51);
  block(-167,-14.8,20.5,19.7);block(-111.47,-52,12,17.68);
  box(-170.46,4.58,-32,13.8,9.16,30,stone);block(-170.46,-32,13.8,30);
  for(let s of [-1,1]){
    glass(-170.46+s*7.0,4.42,-32,.31,7.86,27,'#3c5661');
    for(let j=0;j<12;j++)box(-170.46+s*7.27,4.6,-45+2.51*j,.36,9.1,.33,cap)
  }
  // The six deep, pale fins seen below the left-hand windows form
  // a separate colonnade. They don't cut across the entrance doors.
  group('行政楼／门前柱廊与台基');
  for(let k=0;k<6;k++){
    const x=-168.395+k*4.169;
    box(x,5.267,-38.374,.363,10.54,.57,cap);
    box(x,10.341,-40.618,.386,.397,5.024,cap);
    block(x,-38.374,.363,.57);
  }
  box(-157.967,10.217,-38.328,21.285,.195,.38,cap);
  box(-157.967,4.541,-40.533,21.379,.294,4.835,stone);
  const doorX=-137.438,entry=local(doorX,-41.713,0,block);
  entry.b(0,.445,3.62,15.8,.812,7.812,'#b1b0a9');
  entry.b(0,.822,3.62,15.853,.093,7.874,cap);
  for(let j=0;j<5;j++){
    let h=.16*(j+1)+.073,v=9.165-.36*j;
    entry.b(0,h/2,v,15.776,h,.389,'#a5a29a');
    entry.b(0,h-.024,v+.021,15.84,.054,.415,'#dad8cb');
  }
  (data.platforms??=[]).push([doorX,-38.1,15.855,7.876,.767,1.845,0,1]);
  doors(entry,0,.215,7.242,3.524,6,.869,frame);
  entry.b(0,6.84,3.1,16.334,.332,7.782,'#77868b');
  for(let j=-6;j<=6;j++)entry.b(j*1.31,7.092,3.1,.105,.2,7.913,frame);
  for(let s of [-1,1]){
    entry.b(s*7.818,3.393,6.63,.545,6.794,.544,stone);
    entry.block(s*7.818,6.63,.545,.544);
    entry.b(s*7.325,4.439,1.613,.68,8.869,4.394,cap);
    entry.block(s*7.325,1.613,.68,4.394);
    entry.b(s*7.68,1.016,7.72,.195,.096,2.882,'#a8a399');
  }
  entry.b(0,8.434,1.58,15.306,2.853,4.381,cap);
  entry.b(0,6.997,6.941,16.45,.379,.262,stone);
  entry.paving(0,16.144,34.687,13.886,.073,'#f2efeb','石板',6.149);
  entry.line([[0,19],[-5,30.51],[-6.66,44.97]],4.61,.095,'#f0ede0','人行道 · 透水砖',5);
  grounds(data)
}

// South of the office forecourt is a wooded strip, with the mast visible
// above the poplars in the university's south-gate panorama. Tree positions
// are chosen inside the verge, never in the diagonal service lane.
function grounds(d){
 const F=local(0,0),R=seeded(8506593);
 const left=[-197.07,20.33],right=[-57.14,-24.46];
 keepClear(d,[[-129,11.45,96.076,47.101],[-139.894,-26.343,42.639,36.805]]);
 group('校园南界／杨树林与办公楼前庭');
 let occupied=[];
 function clear(x,z){
   return inside(x,z,d.boundary)&&dist(x,z,left,right)>6.15&&
    !d.boundary.some((a,i)=>dist(x,z,a,d.boundary[(i+1)%d.boundary.length])<2.138)&&
    !occupied.some(([u,v])=>Math.hypot(x-u,z-v)<3.371);
 }
 for(let i=0;i<4;i++)for(let j=0;j<22;j++){
    let x=-184.021+5.684*j+.669*R(),z=15.842-(184.021+x)*.321+5.299*i+R()*1.129+6.331;
    if(z<-10||!clear(x,z)||x>-105&&x<-83&&z<5.23)continue;
    occupied.push([x,z]);
    F.instance(i===0&&j%4===0?'proto_tree3':'proto_treePoplar',x,.012,z,.85+.33*R(),R()*6.28,1.063+R()*.444)
 }
 // Irregular low shrub clusters beside the trees and short hedges by the forecourt.
 for(let i=0;i<146;i++){
    let x=-171+99*R(),z=9.24-(146+x)*.288+18*R();
    if(!clear(x,z))continue;
    F.instance('proto_bush'+(i%4),x,.042,z,.79+.348*R(),R()*6.28,.682+.376*R())
 }
 for(let j=0;j<2;j++){
   let start=j===0?-157.665:-131.996;
   for(let i=0;i<(j===0?11:20);i++)F.instance('proto_greenPom',start+i*1.113,.098,-18.716,.738,R()*4,.323)
 }
 F.paving(-137.423,-9.123,29.46,.123,.106,'#e0dcce','道路 · 侧石',5);
 const L=local(-124.321,15.96);
 L.disc(0,13.63,0,.112,.272,27.02,'#b9c0bf',10);
 for(let i=0;i<2;i++){
   let y=23.379+1.813*i;
   L.disc(0,y,0,.814,.776,.113,'#c6c7c8',12);
   for(let j=0;j<5;j++){
      let A=L.sub(0,0,j*2*PI/5);
      A.b(0,y+.465,.648,.302,.789,.187,'#e4e4df');
      A.link([0,y-.533,.152],[0,y,.698],.038,'#a3a9aa',5)
   }
 }
}
