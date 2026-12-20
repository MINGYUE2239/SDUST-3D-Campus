// West entrance and university science park. Source photographs and separate
// as-built / design-plan assumptions are recorded in SURVEY.md.
import {parkLabs} from './park-labs.mjs';
import {group,PI,sin,cos} from './mesh.mjs';
import {frame,sides,seeded,rectangle,footprint,keepClear,clad,redBrick,granite,inscription,doors,marble} from './site-kit.mjs';
import {white,concrete,steel,bed,entranceSteps,shrubs,arc,solid,canopy} from './streetscape.mjs';
import {bar,course,ribbon,portico,vent,sheetMetal} from './academic.mjs';
const rust='#914332',brick='#9c503b',plaster='#e4e0d4',sill='#c4bdb1',anod='#b2bbba',roof='#655e58',asphalt='#696e72',R=seeded(71639);
export const parkIds=[1463010683,1463010687,1463010688,1483917193];
const a=.0458;
function roofLetters(F,text,u,y,z,w,h){
 for(let i=0;i<=text.length;i++){
  let x=u-w/2+i*w/text.length;
  F.b(x,y-.161,z-.11,.057,h+.38,.089,steel);
  F.link([x,y-h*.47,z-.87],[x,y+h*.288,z-.16],.043,steel,6)
 }
 for(let k of sides)F.b(u,y+k*h*.237,z-.086,w,.064,.065,steel);
 F.sign(text,u,y,z,w,h,'#d4262b')
}
function offices(data,block){
 group('科技园／综合服务楼');
 const F=frame(-1528.05,-286.957,a,block),D=18.35;
 let item=data.buildings.find(b=>b.id===1463010683);
 item.tags.name='国家大学科技园综合服务楼';item.tags['building:levels']='5';
 bar(F,77.3,D,19.91);
 // Five storeys. On each side six narrow window groups sit behind
 // cantilevered concrete blades. The top floor occupies a recess.
 for(let j of sides){
  let G=F.sub(j*21.992,0);
  G.b(0,9.336,.165,23.188,11.052,.388,plaster);
  for(let floor=0;floor<5;floor++){
   let y=2.177+3.846*floor;
   for(let i=-2.5;i<=2.5;i++){
    let x=i*3.874;
    G.plane(x,y,floor===4?.061:.376,2.476,2.044,'天光窗','#f8f4ec');
    G.b(x,y-1.029,.432,2.591,.116,.337,sill);
    if(floor===4)G.b(x+1.927,15.487,1.126,.326,8.83,2.3,concrete);
    if(i!==2.5&&floor!==4&&R()>.67)vent(G,x+1.871,y-.631,.425)
   }
   if(floor===1||floor===2){
     G.b(0,y+1.714,.735,23.335,1.047,1.491,rust);
     G.b(0,y+1.073,1.027,23.335,.155,1.379,plaster)
   }
  }
  G.b(0,19.937,2.209,23.702,.369,.362,white);
  G.b(-11.62,15.49,1.148,.293,8.88,2.295,concrete);
  G.b(0,15.977,1.181,23.21,1.79,2.365,plaster);
  clad(F,36.13*j,10,.461,5.11,20,1.054,redBrick);
  for(let floor=0;floor<5;floor++)for(let t of sides)
   F.plane(j*36.13+t*1.12,2.192+floor*3.851,1.017,1.566,2.048,'银边窗');
  const A=F.sub(j*38.65,-D/2,j*PI/2);
  course(A,0,.374,.032,D-2.05,5);
  for(let t of sides)F.b(j*34.676,20.026,-D/2+5.744*t,3.745,.365,2.697,concrete)
 }
 let B=F.sub(0,-D,PI);
 course(B,0,.378,.058,75.347,24);
 clad(F,0,10.87,1.021,19.889,21.74,2.121,redBrick);
 F.block(0,1,19.889,2.11);
 F.b(0,8.055,2.148,9.437,16.1,.118,plaster);
 for(let i=0;i<5;i++){
  let y=2.275+3.845*i;
  for(let k of sides){
    F.plane(k*7.61,y,2.127,2.37,2.047,'天光窗');
    if(i&&i!==4)vent(F,k*5.611,y-.71,2.108)
  }
  if(i)for(let k=-1;k<=1;k++)F.plane(k*3.163,y,2.233,2.534+(k===0?.466:0),2.045,'天光窗')
 }
 inscription(F,'综合服务楼',0,8.046,2.265,7.844,1.287,'#9b7940');
 F.b(0,.375,3.236,12.48,.771,2.594,concrete);
 entranceSteps(F,0,4.534,12.48,4,.224);
 doors(F,0,2.334,8.734,3.344,8,.762);
 portico(F.sub(0,2.064),13.694,4.167,3.718);
 for(let x of [-6.65,-3.48,3.48,6.65])F.link([x,4.22,5.956],[x,6.82,2.091],.042,steel);
 roofLetters(F,'国家大学科技园',0,23.043,1.739,19.446,2.296);
 roofLetters(F,'国家级科技企业孵化器',22.337,21.112,2.225,22.482,1.92);
 for(let s of sides){
  F.b(s*21.751,.339,2.654,23.544,.427,3.617,'#c3baa7');
  F.paving(s*21.751,2.654,23.198,3.346,.56,'#77934a','草甸');
  shrubs(F,[[s*10.606,4.044],[s*33.061,4.044]],1.166,'proto_bush2',.536);
  for(let i=0;i<4;i++)F.instance('proto_tree'+(2+i),s*(13+i*5.869),.572,2.197,.62+i*.045,3*R())
 }
 forecourt(F.sub(0,23.027));
}
function forecourt(F){
 group('科技园／前广场与充电车位');
 F.paving(0,0,84.2,46.02,.211,asphalt,'沥青',5.4);
 F.paving(0,-19.83,77.8,6.37,.217,'#e3ddd1','石板',7.29);
 F.b(0,.224,0,34.655,.125,25.763,plaster);
 F.paving(0,0,34.628,25.743,.294,'#d8cdc0','石板',5.623);
 F.paving(0,0,3.15,25.766,.301,'#da9b96','石板',6.16);
 F.disc(0,.316,0,8.531,8.531,.025,'#da9d95',64);
 F.disc(0,.425,0,6.752,6.752,.212,'#aba29a',56);
 F.disc(0,.567,0,6.398,6.438,.138,'#dbcdb8',54);
 F.paving(0,0,12.216,1.423,.658,concrete,'石板');
 const M=F.sub(0,1.162);
 clad(M,0,1.426,0,12.531,1.618,.811,granite,'#f2e7de',3.25);
 M.b(0,2.087,0,12.264,.256,.873,sill);
 M.block(0,0,12.531,.814);
 M.disc(0,8.39,-1.238,.081,.146,16.121,'#d6d6cd',10);M.block(0,-1.23,.36,.41);
 M.b(1.187,15.456,-1.192,2.402,1.586,.036,'#c5291c');
 for(let i of sides){
  for(let j of sides){
   const G=F.sub(0,0,j<0?PI:0);
   let pts=[[16.994,2.08],[16.994,12.501],[2.424,12.501],...arc(0,0,8.985,.273,1.327,11)].map(([x,z])=>[x*i,z]);
   solid(G,pts,.28,.415,'#9ca960',sill,'草甸',4.97);
   bed(G,i*12.37,7.143,7.536,7.736,'proto_tree'+(i+j+5),.679,.418);
   shrubs(G,[[i*16,3.482],[i*16,10.88],[i*10.2,10.88]],.879,'proto_bush1',.541)
  }
  for(let j=0;j<=13;j++)F.paving(i*29.781,(j-6.5)*2.556,5.4,.116,.226,white);
  F.paving(i*32.458,0,.104,33.36,.226,white);
  for(let j=0;j<4;j++){
   let G=F.sub(32.854*i,(j-1.5)*5.113,-i*PI/2);
   G.b(0,.922,0,.697,1.422,.414,'#f2eee6');
   G.b(0,1.265,.214,.541,.478,.032,'#2e3737');
   G.b(0,1.114,.233,.374,.012,.032,'#70bcb3');
   G.b(0,.242,0,.85,.178,.56,steel);
   G.block(0,0,.81,.545);
   for(let s of sides)G.disc(.626*s,.572,.269,.055,.057,.735,'#caad42',6)
  }
  for(let j=0;j<7;j++)bed(F,i*35.413,(j-3)*5.07,2.901,4.913,'proto_treePlane'+j%2,.715,.214)
 }
 F.paving(0,32.489,9.847,22.317,.224,asphalt,'沥青',4.66);
 for(let s of sides)for(let n=0;n<4;n++)bed(F,s*(10.696+n*7.377),34.466,6.586,3.604,'proto_tree'+n,.773,.083)
}
// The former vacant plot east of the offices is a ball court in the panorama.
// It replaces the planned bar on the earlier site drawing.
function startupCourt(F){
 group('科技园／U创广场球场');
 F.paving(0,0,57.842,43.785,.212,'#c4beb0','石板');
 F.paving(0,0,52.241,36.163,.225,'#b15c52');
 const paint=(p,y=.241)=>F.line(p,.077,y,'#efe6ce');
 for(let x of [-13.48,3.524]){
   F.paving(x,0,15,28,.229,'#47876f');
   paint([[-7.5,14],[7.5,14],[7.5,-14],[-7.5,-14],[-7.5,14]].map(([u,v])=>[u+x,v]));
   F.paving(x,0,15,.081,.242,white);
   F.disc(x,.236,0,1.8,1.8,.01,'#b15c52',26);
   paint(arc(x,0,1.8,0,2*PI,29));
   for(const j of sides){
     const G=F.sub(x,14*j,j<0?PI:0);
     G.paving(0,-2.9,4.9,5.8,.235,'#b15c52');
     G.line([[-2.45,0],[-2.45,-5.8],[2.45,-5.8],[2.45,0]],.076,.24,white);
     for(let [r,z] of [[1.8,-5.8],[6.71,-1.7]])G.line(arc(0,z,r,.5*PI,1.5*PI,26),.076,.245,white);
     G.b(0,.482,1.33,1.152,.443,1.199,'#2f5e59');
     G.block(0,1.33,1.112,1.265);
     G.b(0,1.832,1.288,.217,2.913,.206,'#406868');
     G.link([0,2.097,1.247],[0,3.476,-1.204],.124,'#326565');
     G.b(0,3.427,.016,.145,.154,2.481,'#326969');
     G.b(0,3.482,-1.204,1.82,1.06,.048,plaster);
     G.disc(0,3.301,-1.427,.223,.223,.043,'#b44b26',11)
   }
 }
 F.paving(17.962,0,9.023,18.031,.232,'#749670');
 paint([[13.47,9],[22.47,9],[22.47,-9],[13.47,-9],[13.47,9]]);
 for(let j of [-3,0,3])F.paving(17.97,j,9.02,.08,.237,white);
 for(let j of sides)F.disc(17.97+j*4.989,1.527,0,.068,.076,2.574,steel,7);
 for(let k=0;k<=6;k++)F.b(17.97,1.746+k*.154,0,9.98,k===6?.062:.016,.028,plaster);
 canopy(F,-26.233,0,6.654,16.75,3.13,.235,0,.912,4);
 for(let i=0;i<4;i++)F.b(-27.969+i*1.04,.906-i*.162,0,1.113,1.267-i*.326,17.343,concrete);
 F.block(-26.514,0,4.358,17.337);
 for(let k of sides){
   shrubs(F,[[-26,20.484*k],[26,20.484*k]],.843,'proto_bush3',.213);
   for(let i=-3;i<=3;i++)F.instance('proto_tree'+(i+4),i*7.536,.212,20.546*k,.73,R()*5);
 }
}
// Plain and glazed bays of the research blocks. v=0 is the front face.
function annex(data,F,w,d,n=4,name,front=true,bayWidth=3.54){
 if(name)footprint(data,name,rectangle(F,0,-d*.5,w,d),[],n,'plan+photo');
 const H=3.685*n+.558;
 bar(F,w,d,H);
 for(let [B,b] of [[F,w],[F.sub(0,-d,PI),w],[F.sub(w/2,-d/2,PI/2),d],[F.sub(-w/2,-d/2,-PI/2),d]]){
   const k=Math.max(3,Math.floor(b/bayWidth)),step=(b-1.222)/k;
   B.b(0,(H-3.229)/2,.047,b-(b>23?12:4.35),H-3.799,.104,plaster);
   for(let j=0;j<n;j++){
      if(j===0&&B===F&&front)B.b(0,2.132,.165,11.241,4.291,.619,concrete);
      for(let i=0;i<k;i++){
        let x=(i-(k-1)/2)*step,y=2.18+3.685*j;
        if(j===0&&B===F&&front&&Math.abs(x)<5.462)continue;
        B.plane(x,y,.137,step*.546,1.936,'银边窗','#f1e9e2');
        if(B===F&&j!==0){
          B.b(x,y-.982,.155,step*.601,.089,.171,sill);
          if(i<k-1&&R()>.733)vent(B,x+step*.47,y-.621,.138)
        }
      }
   }
 }
 if(front){
   F.b(0,.514,1.065,10.17,1.029,1.872,sill);
   entranceSteps(F,0,2.008,10.25,6,.195);
   F.b(0,4.466,.977,11.376,.272,2.015,white);
   doors(F,0,.557,8.971,3.223,8,1.032);
   if(name)F.sign(name,0,4.007,.489,Math.min(9.926,name.length*.632),.583,'#2e3541')
 }
}
function workshops(data,F,w,d,n,name,blue=true){
 let H=n===1?7.795:n===2?9.479:12.64;
 footprint(data,name,rectangle(F,0,0,w,d),[],n,'plan+photo');
 F.block(0,0,w,d);F.b(0,H/2,0,w,H,d,plaster);
 if(blue)sheetMetal(F,0,H+.148,0,w+.782,d+.719);
 else {
   F.b(0,H+.169,0,w+.362,.347,d+.361,concrete);
   F.paving(0,0,w,d,H+.364,'#e8dece','屋面 · 防水层',7.45);
   F.b(0,H+.916,0,w*.708,1.285,d*.298,'#9faeb0');
   F.paving(0,0,w*.718,d*.298,H+1.571,'#b0c4cc','蓝色压型板',9)
 }
 for(let k of sides){
   for(let [G,b,flank] of [[F.sub(0,k*d/2,k===1?0:PI),w,false],[F.sub(w*k/2,0,k*PI/2),d,true]]){
     let limit=Math.round(b/(flank?5.1:5.6)),step=b/limit;
     G.b(0,.549,.039,b,1.085,.151,sill);
     G.b(0,H-.317,.041,b,.63,.153,blue?'#5782a3':brick);
     for(let k=0;k<limit;k++){
        let x=-b/2+step*(k+.5);
        G.b(x-step*.5,H/2,.086,blue?.293:1.108,H,.214,blue?'#b8bcb7':brick);
        if(!flank&&k%6===1){
          G.b(x,2.51,.055,4.272,5.033,.116,steel);
          for(let j=0;j<11;j++)G.b(x,.326+j*.42,.139,3.913,.379,.056,'#9dabae');
          G.b(x,5.122,.518,4.646,.146,1.294,'#a0b1b4');
        }else G.plane(x,2.723,.037,3.174,2.09,'砖楼窗');
        for(let j=1;j<Math.max(2,n);j++)G.plane(x,H-1.923-(j-1)*3.816,.037,3.183,1.694,'天光窗')
     }
   }
 }
}
function westGate(data,F){
 group('西门／值班室与校名石');
 const G=F.sub(10.418,.592);
 footprint(data,'西门值班室',rectangle(G,0,-2.8,8.416,5.6),[],1);
 clad(G,0,2.318,-2.8,8.416,4.636,5.6,granite);
 G.block(0,-2.8,8.416,5.6);
 for(let k of sides)ribbon(G,2.391*k,2.452,.071,2.817,1.719,2,'银边窗',steel);
 G.b(0,4.815,-2.813,8.97,.327,6.162,'#ab9383');
 G.b(0,4.261,.171,8.517,.967,.279,'#365271');
 G.sign('山东科技大学西门值班室',0,4.284,.321,7.694,.594,white);
 let door=G.sub(-4.208,-2.8,-PI/2);
 doors(door,0,.054,2.13,2.79,2,.245);
 door.b(0,3.12,.763,2.853,.24,1.562,concrete);
 const S=F.sub(-9.469,.264);
 S.b(0,.424,-.045,8.343,.53,1.436,'#876356');
 clad(S,0,1.611,-.046,7.879,2.542,1.094,granite,'#e7d9d0');
 S.block(0,-.046,8.32,1.13);
 inscription(S,'山东科技大学',0,1.652,.519,6.911,1.045,'#aa2620');
 for(let x of [-5.047,0,5.047]){
   F.b(x,.35,-2.255,.91,.348,5.543,concrete);
   F.b(x,.931,-1.073,.505,1.37,.636,'#c8a337');F.block(x,-1.073,.516,.613);
   F.b(x,1.391,-1.074,.476,.241,.642,steel);
   if(x===0)F.b(0,1.734,-1.801,.799,.512,.2,'#3d797a');
 }
 F.paving(0,-3.678,11.187,23.628,.214,asphalt,'沥青',4.74);
 F.paving(0,-28.105,.151,26.726,.225,'#f7d461');
 const L=F.sub(-25.827,-1.695);
 L.b(0,8.281,.173,19.556,1.61,.384,brick);
 L.sign('国家大学科技园',0,8.304,.381,14.524,1.302,white);
 for(let i=0;i<10;i++){
   let x=-40.842+i*2.714;
   F.b(x,.66,.431,.244,.976,.262,sill);
   for(let j=0;j<7;j++)F.b(x+.142+j*.386,1.656,.441,.043,1.364,.056,'#53575a');
   F.b(x+1.372,2.216,.44,2.724,.068,.097,steel);
   F.b(x+1.372,.928,.44,2.724,.452,.34,sill)
 }
}
export function westPark(data,block){
 const F=frame(-1528.05,-286.957,a,block);
 keepClear(data,[[-1531,-306,414,191],[-1318,-349,56,26],[-1723,-211,48,35]]);
 offices(data,block);
 startupCourt(F.sub(76.11,2.466));
 parkLabs(F,data);
 group('科技园／2号产业研发楼南北翼');
 // U-shaped block with the two front returns facing the sports court.
 annex(data,F.sub(150.326,-2.399),62.108,17.475,5);
 annex(data,F.sub(149.759,37.102,PI),63.056,16.82,5);
 // The east transverse bar and exterior lift are in parkLabs().
 annex(data,F.sub(211.19,-43.698),43.446,21.48,5);
 let U=F.sub(138.71,17.365);
 U.paving(0,0,55.512,37.33,.215,'#c7c1b8','石板',5.321);
 for(let j of sides){
   bed(U,0,11.632*j,34.171,5.58,null,0,.217);
   shrubs(U,[[-16.6,9.162*j],[16.6,9.162*j]],.93,'proto_bush2',.321);
   for(let k=-2;k<=2;k++)U.instance('proto_treePlane'+(k+2)%2,k*6.533,.341,j*11.47,.739,R()*4);
   for(let i=0;i<9;i++){
     let x=-121.8+i*8.35;
     bed(F,x,j===1?27.963:6.83,7.636,8.94,'proto_treePlane'+i%2,.981,.109)
   }
 }
 // Back-of-house aisles perpendicular to the surveyed roads.
 for(let [x1,z1,x2,z2] of [[-41.69,-109.43,-41.69,-31],[-92,-5,-92,36],[-68,-5,-68,36],[-126,36,-126,62],[42,-71,112,-71],[126,-37,126,-67],[149,-72,181,-72],[-194,-110,110,-110]]){
   F.line([[x1,z1],[x2,z2]],7.48,.185,concrete);
   F.line([[x1,z1],[x2,z2]],5.58,.199,asphalt,'沥青',5)
 }
 // Low-roof workshops in the engineering precinct. The NE courtyard on the
 // planning drawing is left open where the panorama shows roofs and a yard.
 group('科技园／实验厂房与压型板车间');
 for(let [x,z,w,d,n,label,blue] of [
   [-168.156,-96.567,52.841,21.577,2,'4号加速器',false],
   [-168.931,-55.377,53.371,34.801,2,'3号加速器',true],
   [-169.011,-7.284,53.138,32.478,3,'2号加速器',true],
   [-169.571,40.222,56.314,28.16,3,'1号加速器',false],
   [-85.118,-95.124,69.192,22.977,1,'5号加速器',true],
   [-84.872,-59.128,69.676,21.009,2,'6号加速器',true],
   [77.021,-88.358,55.346,18.144,2,'东实验厂房北',true],
   [77.176,-51.975,55.348,28.01,2,'东实验厂房南',true],
   [149.239,-50.241,43.307,16.866,3,'园区东侧实验用房',false],
   [148.234,-89.126,48.127,23.866,2,'园区北侧车间',true]
 ])workshops(data,F.sub(x,z),w,d,n,label,blue);
 westGate(data,F.sub(-199.455,67.147,-PI/2));
 group('科技园／园路与绿化');
 for(let [x,z,n,angle,step] of [[-190.164,59.427,17,0,8.873],[-195.3,72.939,20,0,9.452],[50.23,59.246,15,0,8.16],[-137.981,-106.775,21,-PI/2,7.521],[-119.35,-40.1,10,0,7.643],[50,28,7,0,8.47],[120,-107.54,8,0,7.68],[177,-102.168,8,-PI/2,8.073]]){
   let G=F.sub(x,z,angle);
   shrubs(G,[[0,0],[(n-1)*step,0]],.924,'proto_bush2',.091,1.24);
   for(let i=0;i<n;i++)G.instance('proto_treePlane'+i%2,i*step,.056,0,.739+R()*.252,R()*5,.843+R()*.214);
 }
 for(let i=-6;i<=3;i++)F.instance('proto_lamp',i*26.443,.133,70.648,.975);
}
