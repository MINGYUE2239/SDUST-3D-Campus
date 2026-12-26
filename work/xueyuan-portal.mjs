// 学苑餐厅. View straight into the public entrance in 美丽科大云浏览 → 餐厅.
// Values derived from the rectified image and existing footprint. Distances along
// the recess and on the tree-obscured wings are constrained estimates.
import {PI,group,face,texture} from './mesh.mjs';
import {sides,clad,redBrick,marble,doors,inscription,seeded} from './site-kit.mjs';
import {arcSegments,concrete,bed,shrubs} from './streetscape.mjs';
const white='#f0eee9',trim='#d6d3c9',alloy='#aeb0ab',dark='#555a5b',bronze='#817460';
const R=seeded(512178);

function tiles(){
 texture('学苑 · 环纹水泥地砖',512,512,(g,w,h)=>{
   g.fillStyle='#877570';g.fillRect(0,0,w,h);
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
     g.save();g.translate(i*128+64,j*128+64);
     g.fillStyle=['#b68a7d','#c69789','#c99e91','#c6988a','#c29989','#c19186'][Math.floor(R()*6)];
     g.fillRect(-63,-63,126,126);
     g.beginPath();g.rect(-63,-63,126,126);g.clip();
     function detail(offset,color,lw){
       g.save();g.translate(0,offset);g.lineWidth=lw;g.strokeStyle=color;
       for(let r of [16,38,56,75]){g.beginPath();g.arc(0,0,r,0,PI*2);g.stroke()}
       for(let s of sides){
         for(let k=0;k<=2;k++){
           g.beginPath();g.moveTo(-64,s*(43+11*k));g.lineTo(-47,s*(43+11*k));g.stroke();
           g.beginPath();g.moveTo(64,s*(43+11*k));g.lineTo(47,s*(43+11*k));g.stroke()
         }
         for(let k of [-8,8]){
           g.beginPath();g.moveTo(s*15,k);g.lineTo(s*64,k);g.stroke();
           g.beginPath();g.moveTo(k,s*15);g.lineTo(k,s*64);g.stroke();
         }
       }g.restore()
     }
     detail(2,'#f7dad164',1.4);detail(0,'#744c4286',1.6);
     g.restore()
   }
   for(let i=0;i<51000;i++){
     g.fillStyle=i%2?'#fcf7e928':'#331a1127';g.fillRect(R()*512,R()*512,R()*1.71+.36,R()*1.71+.36)
   }
 });
}
function porchBed(F){
  group('学苑餐厅／入口铺地与绿岛');
  tiles();
  F.paving(0,13.18,16.96,26.95,.113,'#fffefa','学苑 · 环纹水泥地砖',1.736);
  for(let s of sides){
    F.paving(11.908*s,15.18,6.84,21.8,.105,'#c8d4cb','石板',4);
    bed(F,s*17.501,5.51,17.98,6.507,null);
    for(let x of [8.56,26.43])F.b(x*s,.136,5.5,.114,.164,6.591,'#bfb7a9');
    F.b(17.506*s,.146,8.793,17.91,.182,.12,'#b3aeab');
    for(let i=0;i<2;i++)shrubs(F,[[8.893*s,7.26+i*.9],[25.89*s,7.26+i*.9]],.477,'proto_bush2',.144,.701);
    for(let j=0;j<3;j++){
       const x=s*(9.937+j*4.04),z=5.653-.34*j;
       F.instance('proto_treeWillow',x,.134,z,.456+R()*.041,R()*4,.489+R()*.047);
    }
    for(let x of [14,20,25]){
       F.instance('proto_treePlane'+(x===20?0:1),s*x,.122,8.02,.876+R()*.103,R()*5);
    }
    F.instance('proto_treePlane0',s*10.21,.103,13.846,1.123,s*1.2);
    for(let x of [8.48,8.652])F.line([[s*x,8.97],[s*x,24.23]],.078,.114,'#b99c8a');
    // Shallow stainless racks flanking the approach, rather than park benches.
    const A=F.sub(s*8.032,1.63,-s*PI/2);
    A.block(0,0,3.97,.663);
    for(let z of [-.283,.283]){
      for(let i of [-1,0,1])A.b(1.932*i,.548,z,.055,.859,.052,dark);
      for(let y of [.328,.838])A.b(0,y,z,3.941,.061,.051,bronze)
    }
    A.b(0,.931,0,3.994,.137,.692,'#685d54');
    A.b(0,1.011,0,3.949,.047,.637,'#969c9a');
    for(let i=0;i<5;i++){
      let x=(i-2)*.772;
      A.b(x,1.139,-.034,.709,.236,.5,'#b7d2d4');A.b(x,1.112,.241,.644,.081,.017,'#679399')
    }
    // Small gray bins next to the brick jambs.
    F.b(s*6.698,.425,.777,.471,.634,.522,'#808589');
    F.b(s*6.698,.767,.777,.563,.081,.596,'#8d939f');
    F.b(s*6.698,.675,1.041,.219,.066,.035,'#393d44');
    F.block(s*6.698,.777,.475,.52);
  }
  for(let x of [-.382,.44]){
    F.b(x,.109,10.072,.78,.021,.742,'#655955');
    F.b(x,.121,10.072,.749,.009,.71,'#9e8d86');
    for(let j=-2;j<=2;j++)F.b(x,.128,10.072+.122*j,.679,.004,.008,'#806d64')
  }
}
function approach(F,data){
  const back=-6.872, edge=-3.596, foot=-2.298,landing=.587;
  F.b(0,landing/2,(back+edge)/2,11.386,landing,edge-back+.062,'#b3a99a');
  F.paving(0,(back+edge)/2,11.36,edge-back,landing+.004,'#ded8ca','石板',5.42);
  for(let i=0;i<3;i++){
    const y=landing-(i+1)*.1185,v=edge+.432*i;
    F.b(0,y/2,v+.216,7.91,y,.438,'#bdb5ab');
    F.b(0,y-.013,v+.421,7.92,.027,.039,'#817567');
    for(let j=-3;j<=3;j++)F.b(j*1.1,y+.003,v+.2,.009,.005,.39,'#9a918b')
  }
  (data.platforms??=[]).push([...F.xz(0,(back+edge)/2),7.86,edge-back,landing,foot-edge,F.a,1,.116]);
  for(let s of sides){
    const x=4.968*s,outer=.406;
    const v=(u,z,h)=>F.p(x+u,h,z);
    face([v(-.722,outer,.116),v(.722,outer,.116),v(.722,edge,landing),v(-.722,edge,landing)],'#beb6a7');
    F.b(s*4.113,.33,(edge+outer)/2,.361,.472,outer-edge,'#c5b9aa');
    F.b(s*4.113,.579,(edge+outer)/2,.382,.04,outer-edge,'#cbc2b9');
    F.block(s*4.113,(edge+outer)/2,.366,outer-edge);
    data.platforms.push([...F.xz(x,(back+edge)/2),1.43,edge-back,landing,outer-edge,F.a,1,.116])
  }
}

// The central entrance is recessed twice. A grey-beige soffit and a small
// blade canopy shade the two sets of doors at the far end.
function inner(F,data){
  group('学苑餐厅／三阶与双坡道');
  approach(F,data);
  group('学苑餐厅／内凹门廊');
  clad(F,0,6.061,-9.425,22.89,12.108,5.08,redBrick);
  F.block(0,-9.425,22.89,5.08);
  F.b(0,3.145,-6.81,11.282,5.46,.278,'#c4beb4');
  F.b(0,7.646,-6.781,11.282,4.916,.283,'#353a3e');
  F.b(0,10.185,-3.413,13.53,.32,7.416,'#a7a299');
  for(let i=-3;i<=3;i++)F.b(i*1.492,7.646,-6.594,.051,4.316,.053,alloy);
  F.b(0,8.603,-6.584,10.748,.062,.056,alloy);
  for(let s of sides){
    clad(F,s*8.797,7.12,-4.19,6.197,14.24,5.3,redBrick,'#f4ece5',3.71);
    F.block(s*8.797,-4.19,6.197,5.3);
    clad(F,s*6.268,5.228,-1.948,1.148,10.443,3.333,redBrick,'#ead7c5',3.66);
    F.block(s*6.268,-1.948,1.148,3.333);
    // Pale lower tiling returns to the entrance, behind the red brick face.
    const side=F.sub(s*5.68,-4.071,-s*PI/2);
    side.plane(0,2.851,.031,5.823,4.451,marble,'#eee7dc',1.65,1.433);
    side.b(0,.741,.066,5.832,.283,.121,'#93877d');
    for(let k=0;k<5;k++)side.b(k*1.193-2.396,2.657,.046,.013,4.007,.018,'#abaaa7');
    side.b(s*.852,2.123,.088,.49,.752,.06,'#425674');
    for(let j=0;j<3;j++)side.b(s*.852,2.289-j*.151,.127,.319,.047,.02,'#c2d2e4');
    let u=1.665*s;
    doors(F,u,-6.544,2.731,3.217,4,.592,'#9d9c8e');
    for(let y of [3.101,3.426])F.b(u,y,-6.433,2.735,.046,.13,'#9c9c91');
    F.b(s*4.286,2.577,-6.583,1.823,.969,.127,'#595b5f');
    F.b(s*4.286,2.577,-6.502,1.694,.865,.061,s<0?'#708595':'#a47863');
    F.disc(s*3.812,.848,-5.98,.236,.336,.509,'#7b6d5b',14);
    F.instance('proto_greenPom',s*3.812,1.064,-5.98,.5,s,1.263);
    F.block(s*3.812,-5.98,.521,.46)
  }
  F.b(0,3.201,-6.528,.486,.752,.092,'#8e662b');
  for(let j=0;j<2;j++)F.b(0,3.376-j*.341,-6.472,.277,.083,.042,'#e7cf7a');
  for(const [z,w,d,y,h] of [[-3.461,11.27,6.21,5.204,.463],[-1.528,11.23,.301,5.096,.923],[-4.343,11.09,.314,4.791,.504]]){
    F.b(0,y,z,w,h,d,'#cfcac2')
  }
  for(let i=0;i<2;i++){
    const z=-2.687-2.534*i,y=4.914-i*.211;
    F.disc(0,y,z,2.237,2.238,.129,'#b0aca4',28);
    for(let k=0;k<9;k++){
      let a=2*k*PI/9;
      F.disc(Math.cos(a)*1.695,y-.079,z+Math.sin(a)*.965,.075,.075,.022,'#fff9e9',8)
    }
  }
  // Six bays of frosted glazing, two long stainless ties into the upper soffit.
  group('学苑餐厅／吊杆雨篷');
  F.b(0,6.152,-.025,9.416,.093,3.879,'#a8b9b4');
  for(let i=-3;i<=3;i++){
    F.b(i*1.549,6.029,-.032,.096,.214,4.021,alloy);
    for(let j=-1;j<=1;j++)F.b(i*1.549+.766*(i===3?-1:1),6.079,j*1.62,1.465,.073,.079,'#cbcecc')
  }
  for(let i of sides){
    F.b(0,6.245,i*1.946,9.562,.469,.132,trim);
    F.b(4.724*i,6.191,0,.144,.382,3.944,trim);
    F.link([i*2.413,6.436,1.827],[i*2.413,9.898,-.671],.034,'#c6c5bf',9);
    F.disc(i*2.413,6.48,1.827,.096,.09,.107,bronze,9);
  }
}
export function xueyuanPortal(F,data){
  porchBed(F);inner(F,data);
  group('学苑餐厅／弧形门楣');
  // Curved white lintel is tangent to the four raised characters.
  const r=25.64,cz=1.014-r;
  arcSegments(F,0,cz,r,-.359,.359,36,(A,w,i,t)=>{
    // Shared radial endpoints avoid z-fighting lines between the arc panels.
    function panel(y,h){
      const corners=[-.359/36,.359/36].map(dt=>[r*Math.sin(t+dt),cz+r*Math.cos(t+dt)]);
      const pt=(k,b)=>F.p(corners[k][0],y+b*h/2,corners[k][1]);
      face([pt(0,-1),pt(1,-1),pt(1,1),pt(0,1)],white)
    }
    panel(11.424,2.893);
    A.b(0,11.424,-.442,w+.032,2.893,.823,white);
    if(Math.abs(t)>.268){
      panel(4.991,9.982);
      A.b(0,5.091,-.445,w+.032,10.177,.805,white);
      A.b(0,.288,-.344,w+.017,.392,.76,'#b6aca0');
    }
    for(const [y,z,d,h,c] of [[12.806,.162,1.375,.418,trim],[13.118,.086,1.162,.353,'#d6d2c7'],[13.432,.201,1.53,.25,white]]){
      A.b(0,y,z,w+.045,h,d,c)
    }
    if(i%3===0)A.disc(0,9.958,-.456,.088,.087,.026,'#fcf7ec',9)
  });
  for(let i=0;i<4;i++){
    const a=(i-1.5)*.1115,G=F.sub(r*Math.sin(a),cz+r*Math.cos(a),a);
    inscription(G,'学苑餐厅'[i],0,11.355,.075,1.565,1.557,'#ca9c42',false,'STKaiti');
  }
  for(let j of sides){
    let x=j*10.586;
    clad(F,x,7.886,-2.012,3.353,15.75,2.407,redBrick,'#f1e1d7',4.02);
    F.block(x,-2.012,3.37,2.407);
    for(let t=0;t<6;t++)F.b(j*9.532,1.661+t*1.852,-.356,1.828,.118,1.703,white);
    F.b(11.506*j,7.267,-.722,.124,14.515,.129,'#dedad2')
  }
  // Three open horizontal rails over the entrance. The recess behind them
  // has a solid roof and deep grey louvres, visible even from ground level.
  group('学苑餐厅／屋面横格');
  F.b(0,14.861,-4.858,16.55,3.323,.49,'#515558');
  for(let k=-9;k<=9;k++)F.b(k*.791,14.849,-4.598,.096,3.267,.115,'#9d9890');
  F.b(0,13.173,-2.548,18.74,.328,5.461,trim);
  F.b(0,16.988,-2.454,22.56,.432,6.391,white);
  for(let y of [14.441,14.872,15.291])F.b(0,y,-.384,15.011,.126,.421,white);
  for(let i of [-3,-1,1,3])F.b(i*2.384,15.072,-.461,.319,3.594,.605,white)
}

// Three-part upper windows with a high transom. Exposed downpipes run
// between the openings, as in the side views of the same panorama.
export function xueyuanWing(C,s){
  group('学苑餐厅／两翼竖窗与上层格栅');
  for(let i=0;i<9;i++){
    const x=(i*3.327-12.37)*s;
    for(let j=0;j<2;j++){
      let y=2.881+4.711*j;
      C.g(x,y,.057,2.114,2.85,.093,'#43505b');
      for(let a of [-1,-.341,.341,1])C.b(x+a*1.031,y,.113,.065,2.894,.101,dark);
      for(let b of [-1.416,.41,1.416])C.b(x,y+b,.12,2.116,.061,.119,dark);
      C.b(x,y-1.478,.071,2.275,.1,.321,'#c1bab0')
    }
    if(i%2===1){
      C.disc(x+1.694*s,10.323,.269,.217,.217,4.675,'#8e3f34',12);
      C.link([x+1.694*s,8.19,.272],[x+1.166*s,8.03,.44],.23,'#853b33',12);
      for(let j=0;j<3;j++)C.disc(x+1.694*s,8.42+1.534*j,.265,.238,.238,.106,'#744437',10);
    }
  }
  for(let i=0;i<5;i++){
    let x=(i*6.172-12.39)*s;
    C.plane(x,11.409,.05,5.946,1.855,'银边窗','#cecfc9',5);
    for(let k of [0,1,2])C.b(x,11.799+.375*k,.113,6.159,.129,.579,trim);
    clad(C,x-3.053*s,7.087,.163,.365,13.928,.601,redBrick);
  }
  C.b(0,11.763,-3.586,31.49,2.833,7.146,'#605852');
  C.b(0,13.463,-3.633,31.89,.38,8.361,white);
  for(let j of sides)C.b(15.656*j,11.882,-3.614,.21,2.91,7.391,brickColor);
}
const brickColor='#8c4438';
