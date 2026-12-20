// West side of J6. Geometry is matched visually to the "J14北" panorama,
// the Earth Day photographs and a front-on view from the college. Window
// groups, the gold sign, spherical stone and display cases are outside.
// https://cgse.sdust.edu.cn/info/1250/7232.htm
// https://cgse.sdust.edu.cn/info/1267/9299.htm
// https://cgse.sdust.edu.cn/info/1267/9069.htm
import {group,PI,sin,cos,face,texture} from './mesh.mjs';
import {sides,inscription,clad,granite,redBrick,rectangle,marble,seeded,keepClear} from './site-kit.mjs';
import {arcSegments,entranceSteps,parapet,concrete,steel,white,ash} from './streetscape.mjs';
const pale='#dbdbd2',grey='#8e918d',R=seeded(84199);
function graniteSphere(A){
 const tex=texture('地质文化广场 · 石刻球面',1024,512,(ctx,w,h)=>{
   ctx.fillStyle='#d1c3ae';ctx.fillRect(0,0,w,h);
   for(let j=0;j<75672;j++){
     ctx.fillStyle=R()<.5?'#74523738':'#fffff841';
     ctx.fillRect(w*R(),h*R(),1.74*R()+.635,1.076*R()+.489)
   }
   for(let i=0;i<36;i++){
     let x=i*w/36;ctx.fillStyle=i%6?'#53433996':'#44352caa';ctx.fillRect(x,0,.886,h);
     if(i<18)ctx.fillRect(0,i*h/18,w,1.075)
   }
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#9c351d';
   ctx.font='bold 11px Arial';ctx.fillText('Eurasian Plate',w*.541,h*.344);
   ctx.font='bold 14px "Microsoft YaHei"';ctx.fillText('欧 亚 板 块',w*.517,h*.291);
   ctx.strokeStyle='#885c42';ctx.lineWidth=1.243;
   for(let k=0;k<5;k++){
     ctx.beginPath();
     let i=k*w/5+3,v=256+61*sin(k*2);
     for(let j=0;j<64;j++){v+=R()*14-7;i+=2.881+R()*1.421;ctx.lineTo(i,v+Math.sin(i*.029)*18)}
     ctx.stroke()
   }
 });
 const C=A.sub(-4.693,12.784);
 C.b(0,.289,0,3.257,.337,3.258,'#4e4740');
 C.b(0,.497,0,3.061,.099,3.076,'#78716b');
 clad(C,0,.744,0,2.674,.412,2.679,marble,'#dad4c6');
 C.disc(0,1.02,0,.746,.887,.182,'#45413d',28);
 C.block(0,0,3.215,3.215);
 const point=(a,b)=>C.p(1.259*sin(a)*cos(b),2.216+1.259*sin(b),1.259*cos(a)*cos(b));
 for(let i=0;i<48;i++)for(let j=0;j<24;j++){
    const a=i*PI/24-PI,b=(j-12)*PI/24,t=a+PI/24,h=b+PI/24;
    const u=i/48,w=(i+1)/48,v=1-j/24,k=1-(j+1)/24;
    const P=[point(a,b),point(t,b),point(t,h),point(a,h)],UV=[[u,v],[w,v],[w,k],[u,k]];
    if(j===0){P.splice(1,1);UV.splice(1,1)}else if(j===23){P.pop();UV.pop()}
    face(P,'#fffcf6',tex,UV)
 }
}
function bowWindow(B){
 // A shallow bow with pale stone cheeks, two sets of tall mullions, three
 // horizontal panes per storey, and five separate gilded characters.
 const radius=23.225,depth=1.989;
 const arc=a=>B.sub(radius*sin(a),radius*cos(a)+depth-radius,a);
 arcSegments(B,0,depth-radius,radius,-.411,.411,40,(F,len,i,a)=>{
   const pane=i>=8&&i<32;
   F.b(0,5.438,-.116,len+.006,1.811,.266,pale);
   F.b(0,16.871,-.116,len+.011,1.537,.263,pale);
   if(!pane)F.b(0,11.231,-.124,len+.016,9.813,.231,pale);
   else{
     F.b(0,11.246,-.122,len+.027,9.862,.108,'#7b8d90');
     for(let j=0;j<2;j++){
       F.plane(0,8.768+4.881*j,-.061,len+.015,4.814,'银边窗',i%5?'#ebefef':'#b2c3c6',.235,1,[.84,.84,1,1],(i%4)*.236);
       for(let k=0;k<3;k++)F.b(0,6.311+4.901*j+k*1.631,-.037,len+.024,.091,.164,steel);
     }
     if(i%2===0)F.b(-len/2,11.209,-.041,.074,9.896,.167,steel);
     F.b(0,11.202,-.023,len+.017,.35,.201,pale)
   }
   if(!pane&&i%4===0)F.b(len/2,11.143,.003,.027,12.536,.047,ash);
   for(let y of [4.556,6.344,16.153,17.66])F.b(0,y,.029,len+.013,.039,.031,'#a7a6a0');
   if(!pane)for(let y of [9.595,12.804])F.b(0,y,-.007,len+.014,.037,.061,'#b6b6ae');
   for(let y of [4.512,17.682]){
     const r=radius+.007,u=a-.010275,v=a+.010275;
     const p=(t,dy)=>B.p(r*sin(t),y,dy);
     face([p(u,0),p(v,0),p(v,r*cos(v)+depth-radius),p(u,r*cos(u)+depth-radius)],pale,null,null,y>5)
   }
 });
 for(let [i,c] of Array.from('地球科学馆').entries()){
   const F=arc((i-2)*.07);
   inscription(F,c,0,5.641,.089,1.122,1.121,'#d4ae51',false,'STXingkai')
 }
 B.b(0,11.103,0,18.459,13.167,.107,'#bdbbb2');
}
function plaza(data,F){
 const span=23.822,H=19.72;
 clad(F,0,H/2,-9.346,span,H,18.692,redBrick,'#fffafa');
 F.b(0,.732,-9.352,span+.15,1.461,18.827,'#b5b1a7');
 F.block(0,-9.346,span,18.692);
 parapet(F,0,-9.346,span,18.692,H,concrete,'#934937',.782);
 F.b(0,20.678,-15.345,2.085,1.947,3.654,concrete);
 F.b(0,21.729,-15.345,2.289,.173,3.903,ash);
 for(let k=0;k<3;k++)F.disc(-1.82-.592*k,20.539,-15.621,.193,.15,1.651,grey,8);
 bowWindow(F);
 const y0=1.229;
 F.b(0,.611,.837,8.719,1.232,1.729,concrete);
 entranceSteps(F,0,1.652,8.455,8,.133,.137,.361);
 (data.platforms??=[]).push([F.x,F.z,8.488,3.38,y0,2.887,F.a,1]);
 for(let s of sides){
   const G=F.sub(11.916*s,-9.334,PI/2*s);
   for(let k=0;k<5;k++){
      G.plane(-5.713*s,2.498+3.857*k,.023,2.846,1.857,'银边窗');
      G.b(-5.713*s,1.511+3.857*k,.076,3.007,.147,.187,concrete)
   }
   F.b(4.381*s,2.43,.841,.416,4.838,1.771,'#c2bcaf');
   F.b(2.696*s,2.691,.203,1.864,2.91,.198,'#c3c0bc');
   for(let j=0;j<22;j++)F.b(2.696*s,y0+.127*j,.309,1.828,.041,.048,'#e2ddd1');
   for(let j=0;j<(s>0?2:1);j++){
     const x=s*(5.987+j*.986);
     F.b(x,3.05,.034,.826,.519,.049,j||s<0?'#bea378':'#c5c6b5');
     for(let k=0;k<3;k++)F.b(x,3.117-.076*k,.068,k?.544:.223,.021,.019,'#796a50')
   }
 }
 F.g(0,2.783,.224,3.547,3.105,.11,'#3f5049');
 for(let j of [-2,-1,0,1,2])F.b(j*.879,2.779,.333,.057,3.087,.109,'#5a5650');
 for(let y of [1.286,2.32,3.716,4.271])F.b(0,y,.326,3.562,.061,.12,'#635f56');
 F.b(0,2.315,.372,3.53,.068,.119,'#ceab55');
 F.b(0,4.323,.836,8.681,.327,1.979,grey);
 for(let i of sides)F.link([4.127*i,1.986,1.441],[4.127*i,.861,4.553],.044,steel,8);
 F.paving(0,13.584,20.36,27.101,.139,'#e5dfd7','石板',4.725);
 for(let j=-3;j<=3;j++)F.paving(j*3.216,15.317,.166,22.984,.143,'#b88970');
 for(let j=0;j<7;j++)F.paving(0,4.781+3.207*j,20.33,.166,.143,'#b98971');
 graniteSphere(F);
 for(let s of sides){
   const G=F.sub(s*10.324,13.074,-s*PI/2);
   for(let i=-3;i<=3;i++){
      let u=i*2.524;
      G.b(u,1.327,0,.082,2.384,.111,steel);
      for(let y of [.848,2.405])G.b(u,y,.019,2.564,.088,.07,steel);
      G.b(u,1.657,.042,2.388,1.339,.058,'#bbbfb4');
      G.b(u,2.192,.083,2.392,.263,.013,i%3?'#657f90':'#a96355');
      G.b(u,1.437,.082,1.901,.145,.014,'#dedcc2')
   }
   G.b(0,2.536,.066,17.793,.104,1.152,'#929d99',0);
   G.block(0,0,17.841,.208)
 }
}

export function westFront(data,F,b,h,bar,course){
 group('J6／地球科学馆与地质文化广场');
 keepClear(data,[[-301.543,-158.681,51.233,89.149]]);
 const H=23.227,A=F.sub(0,-61.594,PI);
 bar(A,56.696,12.208,H);
 course(A,0,.207,.073,55.807,13,6);
 const C=A.sub(0,-12.214,PI);
 course(C,0,.203,.052,55.958,13,6,'庭院窗格');
 course(F.sub(0,-17.853,PI),0,.173,.043,56.18,13,6,'庭院窗格');
 const P=F.sub(0,-33.585);
 P.paving(0,0,56.452,31.477,.094,'#d0c6b7','石板',6);
 for(let s of sides){
    let G=P.sub(s*17.515,0);
    G.paving(0,0,11.63,15.776,.106,'#87a257','草甸',4.313);
    for(let j of sides)G.instance('proto_tree5',0,.119,4.946*j,.689,R()*6,.713);
    const X=A.sub(s*38.923,31.611);
    bar(X,8.003,8.687,h+1.818);
    X.plane(-1.402*s,12.404,.081,2.273,23.642,'银边窗','#fff',1,6);
    for(let j=0;j<6;j++)X.b(-1.402*s,3.731*j+2.095,.196,2.332,.213,.196,concrete);
    const G1=A.sub(s*36.363,24.479);
    for(let j=0;j<6;j++){
       G1.plane(-5.076*s,j*3.893+2.214,.132,1.663,1.851,'银边窗');
       G1.b(-5.076*s,j*3.893+1.184,.211,1.821,.134,.217,concrete)
    }
    const U=A.sub(20.207*s,15.983);
    U.paving(0,0,15.739,32.229,.079,'#666969','沥青',4.896);
    for(let t=0;t<10;t++)U.paving(5.281*s,t*2.587-14.363,4.982,.101,.083,'#efebdf');
    U.paving(2.78*s,-2.853,.093,23.361,.083,'#efe4d6');
    // Vents, small stair enclosures and the open parapet grid above the wings.
    clad(F,37.227*s,h+1.571,-60.941,14.132,3.162,5.092,redBrick);
    F.b(37.227*s,h+3.274,-60.941,14.391,.252,5.321,concrete);
    for(let j=0;j<4;j++){
       const D=F.sub((31.815+j*2.837)*s,-75.6);
       D.b(0,h+.514,0,1.667,.996,1.851,ash);
       D.b(0,h+.995,0,1.842,.11,2,white);D.disc(0,h+1.123,0,.566,.603,.145,steel,14)
    }
 }
 plaza(data,F.sub(0,-80.215,PI));
 // The west forecourt is open to the street. Only the east court is an
 // enclosed hole. Keep the outlines consistent with the walkable surface.
 const p=[[-44.5,.38],[44.5,.38],[44.5,-86],[42.94,-86],[42.94,-93.21],[34.91,-93.21],[34.91,-86],[28.23,-86],[28.23,-61.6],[11.911,-61.6],[11.911,-80.21],[-11.911,-80.21],[-11.911,-61.6],[-28.23,-61.6],[-28.23,-86],[-34.91,-86],[-34.91,-93.21],[-42.94,-93.21],[-42.94,-86],[-44.5,-86]];
 b.p=p.map(v=>F.xz(...v));b.holes=[rectangle(F,0,-33.615,56.456,31.433)];
 b.source='adjusted-plan'
}
