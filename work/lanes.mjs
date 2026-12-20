// Marking patterns for the campus streets. A dash station follows cumulative
// distance through bends. Stop edge lines at the width of a crossing street.
import {PI,sin,cos,hypot,group,line,rect,texture,dist,instantiate,face,bytes} from './mesh.mjs';
import {footway,vergeLevel} from './river.js';
import {sides,frame,keepClear,seeded} from './site-kit.mjs';
import {bed,shrubs,zebra,arc,concrete,steel,white} from './streetscape.mjs';
const R=seeded(4358),butter='#e3bd60',paint='#edeadf',charcoal='#3f4343';
export function pavingFinish(){
 const G=seeded(24553);
 texture('人行道 · 透水砖',512,512,(c,w,h)=>{
   c.fillStyle='#928c80';c.fillRect(0,0,w,h);
   for(let j=0;j<19;j++)for(let i=-1;i<10;i++){
     let x=(i+.5*(j%2))*w/10,y=j*h/19;
     c.fillStyle=['#ccbfaa','#cfc6b6','#c9bfac','#d3c8b6','#c5b6a6'][Math.floor(G()*5)];
     c.fillRect(x+1,y+.81,50.58,h/19-1.16);
     c.fillStyle='#efe6db';c.fillRect(x+.85,y+1.2,50.22,.88);
     c.fillStyle='#8e847d';c.fillRect(x+.81,y+h/19-.52,50.16,.67)
   }
   for(let i=0;i<61800;i++){
     c.fillStyle=G()<.55?'#3a322439':'#ffffff37';
     c.fillRect(w*G(),h*G(),1.3,1.19)
   }
 });
 texture('道路 · 侧石',512,512,(c,w,h)=>{
   c.fillStyle='#b7b4aa';c.fillRect(0,0,w,h);
   for(let i=0;i<65000;i++){
     c.fillStyle=['#08080539','#fefbfb5c','#4d493f21'][i%3];
     c.fillRect(w*G(),h*G(),G()*3.74,1.74)
   }
 })
}
const spine=new Set([319837358,510567517,510567520,510567521,510567522,510567523,510567524,510567529,510567531,510567532,510567542,510567543,510567544,510567548,510567553,510567554,510567591,510567630,510567631,510567712,510567713,510567717,1318447723,1478502616,1478502630,1478502631,1494609581,1494609582,1494609589,1594276443]);
const split=new Set([510567518,510567519,1478502619,1478502621,1478502622,1478502623]);
const crossing=([a,b],[c,d])=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],du=d[0]-c[0],dv=d[1]-c[1],l=hypot(dx,dz),k=hypot(du,dv),det=dx*dv-du*dz;
 if(Math.abs(det)<l*k*.31||Math.abs(det)<1e-6)return;
 const x=c[0]-a[0],z=c[1]-a[1],s=(x*dv-z*du)/det,t=(x*dz-z*dx)/det;
 if(s<-.04||s>1.04||t<-.04||t>1.04)return;
 return [s*l,Math.abs(l*k/det)]
};
function paintLanes(records){
 const spurs=records.filter(q=>!q.path).flatMap(({id,p,w})=>p.slice(1).map((b,i)=>({id,e:[p[i],b],w})));
 group('道路／车道边缘和中心标线');
 for(const {id,p,w,avenue,base,wide} of records){
  if(!spine.has(id)&&!split.has(id)&&!wide&&!avenue)continue;
  let station=0;
  for(let i=1;i<p.length;i++){
    const a=p[i-1],b=p[i],L=hypot(a[0]-b[0],a[1]-b[1]);
    if(L<.1)continue;
    const ang=Math.atan2(a[1]-b[1],b[0]-a[0]),G=frame(a[0],a[1],ang);
    const cuts=[];
    for(const r of spurs){
      if(r.id===id)continue;
      const c=crossing([a,b],r.e);
      if(!c)continue;
      const ext=Math.min(11,(r.w*.5+1.674)*c[1]);
      cuts.push([c[0]-ext,c[0]+ext])
    }
    let lo=0,parts=[];
    for(let [start,end] of cuts.sort((a,b)=>a[0]-b[0])){
      if(start>lo+.17)parts.push([lo,Math.min(L,start)]);lo=Math.max(lo,end)
    }
    if(L>lo+.17)parts.push([lo,L]);
    for(const [u,v] of parts){
      if(v-u<.795)continue;
      let mid=G.xz((u+v)/2,0);
      if(Math.abs(mid[0])<46&&mid[1]>-22||mid[0]>1046&&mid[1]<-416&&mid[1]>-490)continue;
      const sloping=mid[0]<-445&&mid[0]>-1304;
      const outside=mid[0]<-1780||mid[0]>1207||mid[1]<-993||mid[1]>321;
      function stripe(t,l,h,c,b,plane=0){
        const pts=[],steps=Math.ceil((h-l)/(sloping?2.082:84));
        for(let j=0;j<=steps;j++)pts.push(G.xz(l+(h-l)*j/steps,t));
        line(pts,b,base+.008+plane,c)
      }
      for(let k of sides){
        stripe(k*(w*.5-.349),u,v,paint,.118);
        if(outside||wide)continue;
        // Water table and chamfered kerb. Split on the same intervals as road markings.
        stripe(k*(w*.5-.103),u,v,'#797873',.174,-.004);
        stripe(k*(w*.5-.007),u,v,'#595c59',.056,-.002);
        const count=Math.ceil((v-u)/(sloping?1.973:48));
        for(let i=0;i<count;i++){
          let W=(v-u)/count;
          for(let a of [.004,.222]){
            const P=(t,y)=>G.p(u+(i+t)*W,base+y,k*(w/2+a));
            face([P(0,-.052),P(1,-.052),P(1,.066),P(0,.066)],'#b7b2a5',null,null,false,[.64,.64,1,1])
          }
          G.paving(u+(i+.5)*W,k*(w*.5+.113),W,.218,base+.066,'#fff','道路 · 侧石',2.81);
        }
        stripe(k*(w*.5+.015),u,v,'#e3ded1',.029,.058);
      }
      const dash=(wide?7.978:6.098);
      for(let t0=-(station%dash);t0<v;t0+=dash){
        let A=Math.max(u,t0),B=Math.min(v,t0+.486*dash);
        if(B-A>.279)stripe(0,A,B,avenue||wide||split.has(id)?paint:butter,.139,.002)
      }
    }
    station+=L
  }
 }
}
function bump(M,y,width=6.052){
 const n=Math.floor(width/.352),step=width/n;
 for(let x=0;x<n;x++){
  let u=(x-(n-1)/2)*step;
  M.b(u,y+.016,0,step-.003,.048,.434,'#313534');
  M.b(u,y+.044,0,step-.008,.031,.308,x%2?charcoal:'#dfb54e');
  if(x%2===0)for(let s of sides)M.b(u+s*.117,y+.063,0,.039,.008,.053,'#615a46')
 }
}
function stormDrain(M,y){
 M.paving(0,0,.429,.882,y,'#3f4240');
 M.paving(0,0,.373,.811,y+.003,'#252b29');
 for(let j=-4;j<=4;j++)M.paving(0,.089*j,.364,.032,y+.006,'#777874');
 M.paving(0,0,.035,.823,y+.008,'#686864')
}
function crossings(){
 group('道路／过街线与减速垄');
 for(let [x,z,a,w,d,y] of [
   [-196.17,-106.561,.009,6.142,3.11,.104],[-196.17,-87.629,.009,6.142,3.135,.104],
   [-186.932,-97.523,PI/2,6.172,3.177,.104],[-205.69,-97.514,PI/2,6.296,3.135,.104],
   [-195.131,-220.45,.008,6.06,3.184,.108],[-205.028,-232.114,PI/2,6.174,3.17,.107],
   [-56.01,-106.428,.017,6.163,3.274,.109],[54.397,-108.231,-.007,6.163,3.269,.109],
   [54.677,-89.252,-.007,6.16,3.26,.109],[-56.12,-88.146,.017,6.13,3.261,.109],
   [194.762,-87.274,.01,6.176,3.244,.114],[194.776,-106.349,.01,6.169,3.244,.114],
   [185.386,-96.803,PI/2-.019,6.142,3.362,.114],
   [-332.699,-535.349,-.004,14.355,3.54,.123],[320.58,-548.527,.664,7.329,3.94,.123],
   [-177.878,-567.772,.017,6.208,3.044,.114],[180.274,-565.826,-.014,6.2,3.042,.114],
   [455.92,-533.946,PI/2+.009,20.808,3.725,.15],[557.654,-534.642,PI/2+.008,20.82,3.725,.15],
   [-210.126,-313.991,PI*.5-.352,21.881,3.711,.119],
   [158.317,-290.757,PI*.5+.422,19.824,3.722,.118]
 ]){
    const G=frame(x,z,a);
    zebra(G,0,0,w,d,y);
    for(let k of sides)stormDrain(G.sub(k*(w*.5-.213),k*(d*.5+.882)),y+.002)
 }
 for(let [x,z,a,w,y=.096] of [
   [-196.221,-109.07,.009,6.063],[-196.26,-85.065,.009,6.06],
   [-208.12,-97.511,PI/2,6.11],[-183.926,-97.578,PI/2,6.08],
   [-56.012,-108.88,.017,6.126],[54.328,-110.663,.009,6.129],
   [194.773,-109.177,0,6.043],[-195.186,-217.337,.008,6.072],
   [-1411.738,-226.555,1.609,6.067,.203],[180.29,-568.632,-.014,6.091]
 ])bump(frame(x,z,a),y,w)
}
function planter(M){
 M.b(0,.395,0,2.218,.361,.774,'#704e37');
 for(let j of sides){
   M.b(0,.392,j*.408,2.289,.379,.044,'#975c41');
   for(let k=-4;k<=4;k++)M.b(k*.247,.409,j*.436,.182,.367,.02,'#aa6f46');
   M.b(j*1.082,.293,0,.145,.424,.816,charcoal);
 }
 M.b(0,.61,0,2.373,.087,.91,'#704a31');
 for(let j=-2;j<=2;j++)M.instance(j%2?'proto_winePom':'proto_greenPom',j*.434,.622,0,.446,R()*5,.273);
}
function southApron(data,block){
 group('南大门／前湾港路与行人过街');
 const M=frame(0,0,0,block);
 keepClear(data,[[0,25.404,99.541,43.16]]);
 // The actual entrance fans outward onto the two carriageways.
 const oil='#66696a',y=.117;
 // The paved parking apron fans out to each side. Its old rectangular
 // outline left a bright lawn between the gate and the first hedge.
 const P=seeded(32145);
 for(const s of sides){
    const side=[[31.08,8.388],[42.897,7.435],[56.417,13.587],[60.881,19.144],[55.597,22.621],[42.615,23.366],[32.109,25.097]];
    M.poly(side.map(([x,z])=>[s*x,z]),.118,'#747373','沥青',5.277);
    for(let i=0;i<5;i++)M.paving((43.734+2.604*i)*s,11.337+1.077*i,.111,4.61,.135,butter,null,1,-.381*s);
    M.line([[42.665*s,7.135],[55.697*s,12.763],[60.939*s,18.886]],.166,.148,'#d1cabb');
    for(let j=0;j<10;j++){
       const length=j*2.938,x=(44.662+length)*s,z=Math.min(8.328,3.258+length*.348);
       M.instance('proto_winePom',x,.061,z,2.337+.289*P(),2.34*j,2.385+.295*P());
       M.instance('proto_greenPom',x+.613*s,.051,z-1.571,2.581+P()*.294,j*.914,3.517+P()*.578);
       if(j%2===1)M.instance('proto_tree'+j,x,.064,z-1.977,.702+P()*.275,j*1.342,.741)
    }
    // Low folded hedge and tall white street lights, on either side of
    // the planted islands, as in the outward-looking south gate panorama.
    for(let j=0;j<17;j++){
       const u=(61.47+j*1.739)*s,v=s>0?21.187:23.17+j*.23,level=s>0?footway(u):.079;
       M.instance('proto_bush'+(j%3),u,level+.01,v,1.132+P()*.403,j,.822);
       M.instance('proto_bush1',u,level,v+.998,1.206,j*.983,.684)
    }
    for(let j=0;j<4;j++){
       const u=(65.55+8.342*j)*s,v=s>0?15.217-.083*j:23.727+1.202*j;
       M.instance(j%2?'proto_treeGinkgo':'proto_treePlane1',u,s>0?vergeLevel(u,v):.095,v,.893+P()*.181,j*1.181,.907)
    }
    for(const u of [60.273,84.57]){
       const L=frame(u*s,s>0?21.631:29.647+.127*(u-60),.145,block,s>0?footway(u):0);
       L.disc(0,4.67,0,.074,.121,9.154,'#d7dbd4',8);
       L.disc(0,.566,0,.163,.183,.85,steel,10);
       for(const i of sides){
          L.link([0,8.487,0],[0,9.607,1.373*i],.064,white,8);
          L.b(0,9.672,1.506*i,.442,.127,.967,white);
          L.b(0,9.604,1.543*i,.375,.057,.859,'#f4efcd')
       }
    }
 }
 for(const [left,right] of [[60,91],[106,119]]){
    for(let x=left;x<right;x++){
       const v=(u,z,t)=>[u,footway(u)+t,z];
       face([v(x,20.573,.036),v(x,22.74,.036),v(x+1,22.74,.036),v(x+1,20.573,.036)],'#84a44f','草甸',[[x/4,0],[x/4,.5],[(x+1)/4,.5],[(x+1)/4,0]]);
       for(let z of [20.612,22.74])M.link(v(x,z,.071),v(x+1,z,.071),.101,concrete,6);
       if(x>100)M.instance('proto_bush'+(x%4),x+.5,footway(x+.5)+.066,21.679,1.341,x*1.433,.862);
    }
 }
 // Wait on the level pavement between the two hedges. Keep the rear
 // panel on the landward side, leaving a clear path to the curb.
 const hut=frame(98.615,17.824,0,block,footway(98.615));
 hut.paving(0,1.718,13.2,5.657,.006,'#eee4cc','人行道 · 透水砖',4.138);
 for(let i=0;i<16;i++)hut.paving((i-7.5)*.782,4.343,.613,.312,.023,'#dec073');
 hut.b(0,2.942,0,9.138,.136,1.851,'#a7b4b1');
 hut.b(0,2.796,.85,9.141,.269,.113,'#72929f');
 for(let k=-1;k<=1;k++){
    const u=k*2.938;
    hut.b(u,1.613,-.276,2.731,1.707,.148,steel);
    hut.b(u,1.595,-.179,2.631,1.569,.045,k?'#496e90':'#acbac3');
    for(let s of sides)hut.b(u+s*1.44,1.501,-.275,.106,2.796,.127,'#788389')
 }
 hut.block(0,-.269,8.922,.328);
 M.poly([[-44.7,19.51],[-33.38,16.621],[-29.67,5.164],[-16.14,5.341],[-13.747,20.63],[-9.217,26.167],[9.321,25.87],[13.621,21.777],[16.385,5.211],[29.675,5.108],[35.266,17.824],[44.396,18.739],[43.948,31.51],[-44.866,41.415]],.108,oil,'沥青',5);
 for(let s of sides){
    const link=frame(s*34.778,s<0?49.936:39.556,PI/2+.147);
    zebra(link,0,0,23.861,4.148,.237);
    const G=frame(s*22.192,2.936);
    G.paving(0,2.761,12.921,17.654,.11,oil,'沥青',6.541);
    for(let k of sides){
     G.line([[k*6.327,-5.339],[k*6.327,14.078],[k*7.539,20.624],[k*11.733,24.291]],.148,y+.006,paint);
     for(let p=0;p<6;p++)G.paving(k*2.328,p*4.281-3.731,.132,2.293,.123,paint)
    }
    G.paving(-s*.633,9.25,.153,28.69,.123,paint);
    G.paving(-s*.428,22.119,10.647,.183,.122,paint);
    G.paving(-s*2.033,15.817,.196,2.858,.121,paint);
    for(let k of sides)G.paving(-s*2.033+k*.203,14.876,.152,1.014,.123,paint,null,1,k*.467);
    for(let i=0;i<7;i++){
       let x=29.569*s,z=7.346+2.076*i;
       M.disc(x,.384,z,.068,.123,.522,'#d49b37',8);
       M.disc(x,.609,z,.081,.086,.081,'#f4e6be',8)
    }
    for(let i=0;i<3;i++)planter(M.sub(s*(3.617+i*3.715),26.3,-.018*s));
    planter(M.sub(s*13.488,24.062,-s*.676));
    for(let j=0;j<3;j++)planter(M.sub(s*14.549,11.363+j*4.2,PI/2));
    for(let j=0;j<4;j++){
      let x=s*(33.284+2.794*j);
      M.paving(x,12.839,.112,5.424,.129,butter);
    }
    const z=s<0?29.05:24.241;
    bed(M,s*50.72,z,15.977,6.892,null,.921,.097);
    shrubs(M,[[s*44.457,z+2.472],[s*56.871,z+2.472]],1.114,'proto_bush1',.189);
    for(let i=0;i<5;i++)M.instance('proto_greenPom',s*(44.838+i*2.872),.244,z-.547,2.012,3*R(),1.676);
    for(let i=0;i<4;i++)M.instance('proto_treePoplar',s*(43.095+i*4.521),.066,-1.849,.738,R()*5,.913);
    for(let k of sides)M.b(s*35.416,.497,5.061+k*2.857,3.314,.883,.332,concrete);
    for(let l of [-2,2])G.paving(l,3.42,.224,3.297,.126,paint);
    const T=M.sub(s*27.794,2.528,-.057*s);
    T.b(0,2.622,0,3.359,.174,2.817,'#7b392e');
    for(let k of sides)T.b(k*1.49,1.382,-1.022,.081,2.604,.081,'#86433a');
    for(let j=0;j<5;j++)T.b(0,2.731+.127*j,0,3.153-j*.58,.157,2.611-j*.493,'#913c32');
 }
 // The trunk road spans the west terrace and is offset by 10.8 cm.
 // Cut the through-sidewalk at the driveway. Its original 16.7 cm layer
 // would otherwise continue across the mouth and hide the lane markings.
 M.poly([[-44.781,29.237],[-25.116,32.156],[-13.816,30.558],[7.481,26.862],[29.763,24.795],[44.133,24.713],[44.256,33.05],[21.794,35.5],[-27.776,42.69],[-44.844,46.14]],.195,oil,'沥青',5);
 M.line([[-53.28,43.948],[-28.31,37.102],[-22.31,36.107],[21.29,29.44],[34.715,28.252],[45.271,28.039]],.155,.216,paint);
 for(let side of sides)for(let i=0;i<2;i++){
    const t=2.15+i*3.347;
    for(let j=-3;j<=3;j++){
      let x=8.366*j;
      M.line([[x-1.771,44.465-.151*(x-1.771)+side*t],[x+1.771,44.465-.151*(x+1.771)+side*t]],.141,.221,paint)
    }
 }
 // Close the median with asphalt and keep both pedestrian crossings visible.
 M.line([[-84.449,62.623],[-24.118,47.777],[22.835,40.65],[96.361,36.363]],4.199,.204,oil,'沥青',6.3);
 for(let j of sides){
   M.line([[-85.405,62.942+j*.133],[-37.76,51.18+j*.133]],.128,.224,butter);
   M.line([[38.066,39.716+j*.133],[91.438,36.811+j*.133]],.128,.224,butter)
 }
}
// Site sign elevation from the facilities office. The positions correspond
// to virtual junctions, not surveyed post coordinates.
const names={海天路:'HAITIAN LU',致远路:'ZHIYUAN LU',步云路:'BUYUN LU',涌泉路:'YONGQUAN LU',碧波路:'BIBO LU',思贤路:'SIXIAN LU'};
function streetBlade(F,title){
 const ns=['涌泉路','碧波路'].includes(title);
 const col=ns?'#0d6a45':'#1268a2';
 const key='标识_道路_'+title;
 for(let reverse of [false,true])if(!bytes.has(key+(reverse?'背':'')))texture(key+(reverse?'背':''),720,204,(g,w,h)=>{
   g.fillStyle='#f1f0e8';g.fillRect(0,0,w,h);
   g.fillStyle=col;g.fillRect(3,3,w-6,136);
   g.textAlign='center';g.textBaseline='middle';g.font='bold 93px "Microsoft YaHei"';
   g.fillStyle='#f9faf2';
   for(let j=0;j<3;j++)g.fillText(title[j],w*(.254+.246*j),69);
   g.fillStyle='#26292b';g.font='bold 32px "Microsoft YaHei"';
   const edge=ns?['南 S','北 N']:['西 W','东 E'];if(reverse)edge.reverse();
   g.fillText(edge[0],68,171);g.fillText(edge[1],w-68,171);
   g.font='bold 29px Arial';g.fillText(names[title],w/2,172)
 });
 F.disc(0,1.239,0,.045,.061,2.437,'#a5a9a7',9);
 F.disc(0,.188,0,.115,.126,.341,'#97958e',9);
 F.block(0,0,.114,.113);
 F.b(0,2.481,0,1.22,.365,.076,'#d4d5cd');
 F.plane(0,2.481,.043,1.2,.34,key);
 F.sub(0,0,PI).plane(0,2.481,.043,1.2,.34,key+'背');
 F.b(0,2.273,0,.164,.069,.102,'#c7c9c7')
}
function campusIdentity(data,block){
 group('校园设施／路名牌');
 for(let [x,z,ang,t] of [
    [-201.68,-104.671,PI/2,'涌泉路'],[-188.945,-92.163,0,'步云路'],[201.128,-102.764,PI/2,'碧波路'],
    [-45.681,-238.248,-.28,'海天路'],[-322.815,-526.443,.08,'致远路'],[309.312,-527.479,.012,'致远路'],
    [418.148,-374.632,-.149,'海天路'],[761.283,-379.976,.12,'海天路'],
    [1005.728,-376.74,.003,'海天路'],[18.872,-872.640,0,'思贤路']
 ]){
    const B=frame(x,z,ang,block);
    streetBlade(B,t);
    (data.streetLabels??=[]).push({p:[x,z],a:ang,name:t})
 }
}
export function streets(data,block,records){
 paintLanes(records);crossings();southApron(data,block);campusIdentity(data,block)
}
