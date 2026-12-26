import {yanLake} from './yan-lake.mjs';
// Lake-specific shorelines and shared deck profiles. Coordinates are based
// on OSM plus the northward boardwalk extension described by the university.
import {group,PI,sin,cos,hypot,face,rock,inside,line,rect,texture,tone,poly,circle,dist,instantiate} from './mesh.mjs';
import {frame,seeded,sides,keepClear,marble,clad,inscription} from './site-kit.mjs';
import {arc,arcSegments,solid,bed,shrubs,concrete,white,ash,steel} from './streetscape.mjs';
const R=seeded(73104),stone='#d6d4c9',whiteStone='#ebe6da',timber='#885332',darkWood='#62412e',steelGray='#6f716d';
const reach=(d,a,b,height,finish,r)=>(d.decks??=[]).push([...a,...b,height,finish,r]);
const round=(d,x,z,r,h)=>reach(d,[x,z],[x,z],h,h,r);
function finishes(){
 texture('栈道木板',768,512,(g,w,h)=>{
   const step=32;
   for(let i=0;i<h/step;i++){
    const y=i*step;
    g.fillStyle=['#a46e4d','#ae7855','#b9815f','#9c684b'][Math.floor(R()*4)];
    g.fillRect(0,y,w,step);
    g.fillStyle='#35231e';g.fillRect(0,y,w,1.91);g.fillStyle='#dbb193';g.fillRect(0,y+2,w,1.12);
    for(let j=0;j<89;j++){
      let v=y+R()*step;
      g.strokeStyle=R()<.5?'#f3beb015':'#51332a28';g.lineWidth=.34+R()*1.516;
      g.beginPath();g.moveTo(0,v);g.bezierCurveTo(w*.25,v+R()*4,w*.65,v-R()*5,w,v);g.stroke()
    }
    for(let x of [32,49,w-32,w-49]){
      g.fillStyle='#473327';g.beginPath();g.arc(x,y+16,1.99,0,PI*2);g.fill()
    }
   }
 });
 texture('斑岩石面',768,768,(g,w,h)=>{
   g.fillStyle='#a7a59f';g.fillRect(0,0,w,h);
   for(let j=0;j<16;j++){
    let x=R()*w,y=R()*h,r=R()*312+87,f=g.createRadialGradient(x,y,0,x,y,r);
    f.addColorStop(0,j%2?'#685d4e89':'#63748573');f.addColorStop(1,'#aaa59300');g.fillStyle=f;g.fillRect(0,0,w,h)
   }
   for(let i=0;i<11;i++){
    let x=R()*w*.91,y=R()*h;
    for(let j=0;j<61;j++){
      g.strokeStyle=i%4?'#efe7c988':'#4f484342';g.lineWidth=R()**2*6+.417;g.beginPath();g.moveTo(x,y);x+=R()*15-3.22;y-=R()*15-2.13;g.lineTo(x,y);g.stroke()
    }
   }
   for(let i=0;i<137000;i++){
     g.fillStyle=['#46352a36','#fff0df42','#1926382b','#ebd9c927'][i%4];g.fillRect(R()*w,R()*h,1+R()*2,.8+R()*2)
   }
 });
 group('proto_timberRail');
 let B=frame(0,0);
 B.b(0,.534,0,.172,1.082,.171,timber);
 B.b(0,1.087,0,.214,.096,.214,'#694029');
 B.b(0,.128,0,.193,.273,.193,'#624b3c');
 group('proto_sedges');
 for(let i=0;i<56;i++){
   let a=i*2.399,r=R()*.46,x=r*cos(a),z=r*sin(a),h=.545+R()*.65,d=.13+.306*R();
   const A=[x,.011,z],B=[x+.064*cos(a+.8),0,z+.064*sin(a+.8)],C=[x+d*cos(a),h,z+d*sin(a)];
   face([A,B,C],['#89a052','#a6af63','#7a903c','#768042'][i%4],null,null,false,[.53,.52,1.18])
 }
 group('proto_lotusLeaf');
 for(let i=0;i<7;i++){
  let u=R()*1.46-.75,v=R()*1.36-.67,t=R()*PI*2,r=.18+R()*.26;
  let h=.048+R()*.157,last;
  B.link([u,.005,v],[u,h,v],.014,'#647931',4);
  for(let j=0;j<=11;j++){
    let a=t+j*.546,p=[u+r*cos(a),h+.058+.038*sin(a-t)+R()*.026,v+r*sin(a)];
    if(j)face([[u,h,v],p,last],i%3===0?'#85a34f':'#5b823e',null,null,false,[1.13,.88,.81]);last=p
  }
 }
 group('proto_lotusFlower');
 B.link([0,0,0],[.153,.513,0],.014,'#83994e',4);
 for(let i=0;i<13;i++){
  let a=i*2.398,r=.118+i*.007;
  face([[.153,.443,0],[.153+r*.57*cos(a),.532,r*.57*sin(a)],[.153+r*cos(a+.33),.713,r*sin(a+.33)],[.153+r*.61*cos(a+.68),.556,r*.61*sin(a+.68)]],i%2?'#e9acbd':'#f0c4cc')
 }
}
function timberRail(A,y,len){
 const n=Math.max(1,Math.round(len/1.955)),g=len/n;
 for(let i=0;i<=n;i++){
   const x=g*i-len/2;
   A.instance('proto_timberRail',x,y,0,1);
   if(i<n)for(const s of sides)A.link([x,y+(s>0?.938:.245),0],[x+g,y+(s>0?.245:.938),0],.054,timber,4)
 }
 A.b(0,y+.971,0,len,.138,.142,'#986442');A.b(0,y+.234,0,len,.077,.129,darkWood);
 A.block(0,0,len,.123)
}
// Mitred corners let a single unbroken railing follow both banks of the path.
function boardwalk(data,block,points,width=2.964,h=.565){
 let prev,L=0;
 for(let i=0;i<points.length;i++){
   const [x,z]=points[i],[ax,az]=points[Math.max(0,i-1)],[bx,bz]=points[Math.min(points.length-1,i+1)];
   let a=Math.atan2(z-az,x-ax),b=Math.atan2(bz-z,bx-x);
   if(i===0)a=b;if(i===points.length-1)b=a;
   let t=a+.5*Math.atan2(sin(b-a),cos(b-a)),r=width*.5/Math.max(.56,cos(t-a));
   const row=sides.map(s=>[x+sin(t)*r*s,h,z-cos(t)*r*s]);
   if(prev){
     let length=hypot(x-ax,z-az),v=length/3.24;
     face([prev[0],row[0],row[1],prev[1]],'#fff','栈道木板',[[0,L],[0,L+v],[1,L+v],[1,L]]);
     L+=v;
     reach(data,[ax,az],[x,z],h,h,width*.5);
     for(let k=0;k<2;k++){
       let [u,,v]=prev[k],[c,,d]=row[k],l=hypot(c-u,d-v),F=frame((c+u)/2,(v+d)/2,-Math.atan2(d-v,c-u),block);
       F.b(0,h-.189,0,l,.375,.222,darkWood);
       timberRail(F,h,l);
       for(let i=0;i<l;i+=3.154)F.b(i-l/2,h*.5,0,.218,h,.227,steelGray);
     }
   }
   prev=row
 }
 // Landings on the north inlet. The adjoining paths are below the deck.
 if(points[0][0]<0)for(const i of [0,points.length-1]){
    const [x,z]=points[i],[a,b]=points[i?i-1:1];
    const F=frame(x,z,Math.atan2(x-a,z-b),block);
    for(let j=0;j<3;j++){
      const y=h-(j+1)*.107;
      F.b(0,y*.5,.436*(j+.5),width+.16+j*.117,y,.443,'#b2a792');
      F.paving(0,.436*(j+.856),width+.135+j*.117,.064,y+.003,'#dbd0c1')
    }
    reach(data,[x,z],F.xz(0,1.427),h,.115,width*.52);
 }
}
function archedBridge(data,block){
 group('若水园／青石单孔拱桥');
 const F=frame(547.26,-438.041,-.16,block),wide=3.96,b=7.312;
 // The mapped polygons meet at a causeway. The photo shows open water
 // under the span; represent the short gap here and in the collision map.
 const p=[[-7,-4.995],[10,-4.994],[8,4.894],[-6,4.98]].map(t=>F.xz(...t));
 data.waters.push({id:'rs-cut',p,c:[F.x,F.z],holes:[],tags:{natural:'water'}});
 poly(p,.071,'#fff',[],'湖水',18);
 const H=t=>.146+1.549*(1-(t/b)**2),P=(x,t,y=0)=>F.p(x,H(t)+y,t);
 for(let k=0;k<32;k++){
    let a=-b+k*b/16,c=a+b/16;
    const f=[P(-wide/2,c),P(wide/2,c),P(wide/2,a),P(-wide/2,a)];
    face(f,'#efebe3','石板',[[0,k/8],[1,k/8],[1,(k+1)/8],[0,(k+1)/8]]);
    reach(data,F.xz(0,a),F.xz(0,c),H(a),H(c),wide*.5);
    for(let s of sides){
      const r=wide*.5*s,base=t=>F.p(r,-.25+1.488*(1-(t/(b*.874))**2),t);
      face([base(a),base(c),P(r,c),P(r,a)],k%2?stone:'#d1d0cc',null,null,s>0,[.624,.631,1,1]);
      F.link([r,H(a)+.038,a],[r,H(c)+.038,c],.122,stone,7);
    }
 }
 for(let s of sides){
   const u=(wide/2-.139)*s;
   for(let i=0;i<=10;i++){
     let a=-b+i*b/5;
     F.b(u,H(a)+.554,a,.223,1.163,.244,stone);
     F.disc(u,H(a)+1.123,a,.153,.141,.17,whiteStone,8);
     rock(...F.p(u,H(a)+1.251,a),.114,.141,.114,concrete,.04);
     if(!i)continue;
     let v=a-b/5;
     for(let k of [.237,.563,.969])F.link([u,H(a)+k,a],[u,H(v)+k,v],k===.969?.114:.079,whiteStone,8);
   }
   F.block(u,0,.154,2*b)
 }
 let path=[[546,-383],[545.333,-405.297],[546.475,-421.974],F.xz(0,b)];
 let pathN=[F.xz(0,-b),[550.38,-461.32],[561.15,-466.98],[571.67,-473.56],[575.226,-482.994],[577.94,-496],[579.319,-512.06]];
 data.testPaths.push({label:'若水园石拱桥至北岸',path:[...path,F.xz(0,0),...pathN]});
 for(let q of [path,pathN]){
   line(q,4.884,.112,'#d1c7b2','石板',5);
   for(let j=1;j<q.length;j++)reach(data,q[j-1],q[j],.112,.112,2.379)
 }
}
function pergola(A,w=25.5,d=4.731,n=7,height=3.667,vines=true){
 const step=w/n;
 A.paving(0,0,w+1.387,d+.967,.161,'#d6c2b8','石板',5.6);
 for(let j of sides){
   for(let k=0;k<=n;k++){
      let x=-w/2+k*step;
      A.b(x,height*.5+.104,d*.431*j,.43,height,.452,whiteStone);
      A.b(x,.416,d*.431*j,.548,.525,.564,'#b3ab9b');
      A.b(x,height-.134,d*.431*j,.601,.379,.624,concrete);
      A.block(x,d*.431*j,.446,.446);
      if(vines&&R()>.22){
        for(let q=0;q<4;q++)A.instance('proto_bush0',x-.01+R()*.227,.55+q*.799,d*.431*j,.362,R()*6,.791)
      }
   }
   A.b(0,height+.202,d*.431*j,w+1.13,.366,.304,white);
 }
 for(let j=0;j<=n*5;j++){
    let x=-w/2+step*j/5;
    A.b(x,height+.484,0,.176,.369,d+.932,j%5?whiteStone:'#c8c7bf');
    if(vines&&R()<.785)A.instance('proto_bush'+(j%4),x,height+.368,(R()-.5)*d*.89,.955+R()*.557,R()*6,.439+R()*.281)
 }
 for(let i=0;i<n;i++)if(i%3!==0)A.instance('proto_bench',(i-n/2+.5)*step,.175,-1.52,.965)
}

function tensile(A){
 const mast=7.877;
 for(let i=0;i<8;i++){
  const a=PI*i/4;
  A.disc(sin(a)*5.88,1.836,cos(a)*5.88,.081,.106,3.641,'#757269',8);
  A.block(sin(a)*5.88,cos(a)*5.88,.17,.17);
  A.link([sin(a)*5.88,3.636,cos(a)*5.88],[0,mast-.44,0],.04,steel,5)
 }
 const p=(i,j)=>{
   const t=i*2*PI/64,u=j/8,v=1-u,h=3.407+v**2.411*4.211+.38*sin(t*4)**2*u,r=.08+u*(5.963-.26*sin(t*4)**2);
   return A.p(r*sin(t),h,r*cos(t))
 };
 for(let i=0;i<64;i++)for(let j=0;j<8;j++)face([p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j)],i%8?'#f5e7cb':'#e1d8bf',null,null,false,[.877,.996,1.018,.92]);
 A.disc(0,mast-.11,0,.089,.165,.73,'#ece1bc',12);
 for(let i=0;i<4;i++)A.disc(0,mast+.21+i*.169,0,.04,.143-i*.024,.148,'#5b544b',8);
 A.poly(arc(0,0,6.094,0,PI*2,48),.134,'#d9cec1','石板',4.622)
}
function rsGarden(data,block){
 group('若水园／曲折木栈道');
 keepClear(data,[[485.2,-447,37,46],[543.96,-422,16,79],[563.89,-475.4,39.168,41.21],[573.65,-500,15,41],[657.218,-449,51.363,93.741],[575.86,-434,34,34],[545.7,-387,22,26],[506,-505,37,31]]);
 const south=[[478.42,-411.09],[477.66,-418.1],[478.34,-429.95],[483.969,-434.588],[484.692,-440.47]];
 const north=[[485.02,-450.24],[485.21,-459.348],[492.025,-467.343],[489.235,-478.004],[491.66,-486.31]];
 boardwalk(data,block,south);boardwalk(data,block,north);
 (data.testPaths??=[]).push({label:'若水园南北栈道',path:[...south,...north]});
 for(let [a,b] of [[[478.42,-408.183],south[0]],[south.at(-1),[485,-443.082]],[[485,-447.25],north[0]],[north.at(-1),[492.611,-489.02]]]){
  let r=hypot(b[0]-a[0],b[1]-a[1]),F=frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[0]-a[0],b[1]-a[1]),block);
  let start=a===south.at(-1)||a===north.at(-1),Y=k=>start?.564-.447*k:.117+.447*k;
  const P=(i,k)=>F.p(i*1.483,Y(k),r*(k-.5));
  face([P(-1,1),P(1,1),P(1,0),P(-1,0)],'#ffffff','栈道木板',[[0,0],[1,0],[1,1],[0,1]]);
  reach(data,a,b,Y(0),Y(1),1.48)
 }
 const I=frame(485.112,-445.326,.027,block);
 I.paving(0,0,9.27,8.791,.114,'#e0d4bd','石板',4.2);
 for(let j of sides){
   I.instance('proto_treeWillow',j*9.162,.105,j*.742,.992,R()*6);
   I.instance('proto_tree'+(4+j),j*5.795,.051,3.868,.662,R()*6);
   I.instance('proto_bench',3.46*j,.122,.39,1,-j*PI/2);
   shrubs(I,[[j*4.595,-4.624],[j*4.997,2.397]],.884,'proto_bush0',.09)
 }
 line([[462.61,-409.2],[478.42,-408.183],[507.15,-403.613],[523.63,-394.52]],3.153,.112,'#c8baac','石板',5.1);
 line([[492.6,-489.11],[500.231,-504.715],[514.2,-513.514]],3.062,.112,'#d5cfbb','石板',5.22);
 archedBridge(data,block);
 group('若水园／尖顶张拉篷和双岛');
 for(let s of sides){
  for(let i=0;i<7;i++){
   let a=545.352+s*(2.811+R()*.411),z=-410.224-i*2.91;
   instantiate('proto_sedges',a,.083,z,.99+R()*.526,R()*4);
   if(i===4||i===1)instantiate('proto_bush1',a,.094,z,.69,R()*.623)
  }
 }
 const T=frame(561.148,-466.984,.088,block);
 tensile(T);
 T.line([[-1,-1],[-9,.38],[-12.441,4.9]],2.11,.119,'#d6c7ae','石板',4.8);
 for(let [x,z] of [[555.81,-458.762],[566.99,-472.639],[574.31,-467.892],[578.9,-461.61],[542.25,-407.1],[555.53,-401.04]]){
   if(!data.waters.some(q=>inside(x,z,q.p)))instantiate('proto_treeWillow',x,.077,z,.93,R()*3.9)
 }
 for(let [x,z,q] of [[570.63,-436.659,6.41],[584.13,-442.379,5.808]]){
   const G=frame(x,z,.024,block);
   for(let i=0;i<7;i++)G.disc(0,.116+i*.247,0,q*(1-i*.127),q*(1.07-i*.127),.294,i>3?'#637b33':'#7c8f47',24);
   G.instance('proto_tree10',0,1.757,0,.852,R()*4);
   for(let i=0;i<9;i++){
     let X=4.347*sin(i*2.366),Z=3.89*cos(i*2.366);
     if(i%3)G.instance('proto_bush'+(i%4),X,.933,Z,.957,R()*4);
     else rock(...G.p(X,.718,Z),1.219,.877,.956,'#b8a288',.32,1)
   }
 }
 group('若水园／东岸圆形广场');
 const P=frame(660.937,-446.328,.093,block);
 solid(P,arc(0,0,23.91,0,2*PI,86),.009,.152,'#d9ae9b',ash,'石板',6.16);
 round(data,P.x,P.z,23.81,.152);
 for(let [r,w,c] of [[18.627,4.667,'#f1e8db'],[18.982,.571,'#655e57'],[14.713,.353,'#856f60'],[8.91,.799,'#eee4d4']])P.line(arc(0,0,r,0,PI*2,97),w,.164,c,'石板',5);
 P.poly(arc(0,0,8.61,0,PI*2,64),.166,'#e4c4b2','石板',5.188);
 for(let j of sides){
    pergola(P.sub(4.923,j*18.492,j<0?0:PI),23.561,4.682,7,3.805);
    for(let i=0;i<4;i++)P.instance('proto_tree'+((i+2)%5),-2.712+i*7.21,.04,j*24.611,.792+R()*.379,R()*6);
    P.instance('proto_treeWillow',-9.07,.131,j*19.98,1.048,R()*6);
 }
 arcSegments(P,0,0,23.595,-2.25,-.898,14,(A,l,i)=>timberRail(A,.159,l+.025));
 P.line([[21,0],[28,2.115],[39.23,-1.29]],4.221,.133,'#d7cfbb','石板',6.2);
 group('若水园／北侧亲水平台');
 for(let [x,z,r] of [[529.203,-507.078,8.385],[602.041,-500.78,9.372]]){
   const K=frame(x,z,.06,block);
   K.disc(0,.189,0,r,r,.341,'#9b8d7c',48);
   K.poly(arc(0,0,r,0,PI*2,48),.373,'#dacdb7','石板',5);
   round(data,x,z,r,.373);
   arcSegments(K,0,0,r-.151,-1.29,1.29,11,(A,l)=>timberRail(A,.382,l));
   K.line([[0,-r+1],[0,-r-5]],3.816,.137,'#c8bca8','石板',5);
   for(let i of sides)K.instance('proto_bench',i*3.479,.394,-1.764,1,-.366*i);
 }
}

function stoneMarker(F){
 const contour=[[-.856,0],[-.916,.512],[-.792,2.119],[-.645,2.952],[-.435,3.127],[-.327,3.037],[.548,2.986],[.887,2.032],[.948,1.482],[.676,.814],[.479,0]];
 const rock=contour.map(([x,y])=>[x,y+.273,.546]);
 // Planar inscription face sits on a separate cut, with a rough, veined back.
 for(let i=1;i<=rock.length;i++){
  const [x,y,z]=rock[i-1],[u,v,w]=rock[i%rock.length],a=F.p(x,y,z),b=F.p(u,v,w);
  face([F.p(.089,1.673,.546),b,a],'#eceae1','斑岩石面',[[.54,.471],[.51+u*.481,1-v*.286],[.51+x*.481,1-y*.286]]);
  const c=F.p(x*1.096,y-.014,-.379),d=F.p(u*1.069,v+.07,-.532);
  face([a,b,d,c],'#c6c3bd','斑岩石面',[[0,0],[.409,.048],[.422,.613],[.062,.524]]);
  face([d,c,F.p(.192,1.53,-.885)],'#737575');
 }
 inscription(F,'砚湖',-.058,1.807,.566,.749,1.539,'#b92026',true,'STKaiti');
 F.b(-.514,.331,2.51,.889,.214,.611,'#cfc9bf');
 F.block(0,0,1.718,1.317);
}
function ecology(data,block){
 const R=seeded(1139250354); // independent of reed and rock count at Yan Lake
 group('水岸／岸石与挺水植物');
 for(let q of data.waters.filter(q=>[18092783,18581966,1318447722].includes(q.id))){
   for(let i=0;i<q.p.length;i++){
    let [a,b]=q.p[i],[c,d]=q.p[(i+1)%q.p.length],l=hypot(c-a,d-b);
    for(let j=0;j<l;j+=2.03+R()*3.888){
      let x=a+(c-a)*j/l,z=b+(d-b)*j/l;
      if(Math.abs(x-546)<11&&z>-464||
         x>632&&x<685||x>-197&&x<-182||data.decks.some(([a,b,c,d,h,k,r])=>dist(x,z,[a,b],[c,d])<r+1.66))continue;
      if(R()>.66){
       const n=3+Math.floor(R()*3);
       for(let k=0;k<n;k++)rock(x+R()*3-1.5,.047+R()*.16,z+R()*2-1,.443+R()*.58,.225+R()*.47,.446+R()*.592,['#877b68','#a09683','#89837a','#94836d'][k%4],.31)
      }
      for(let k=0;k<4;k++){
        const X=x+R()*3.34-1.7,Z=z+R()*3.414-1.71;
        instantiate('proto_sedges',X,.076,Z,.59+R()*.61,R()*6.26);
      }
      if(R()>.574)for(let k=0;k<5;k++){
         let X=x+R()*12.13-6.058,Z=z+R()*12.171-6.065;
         if(!inside(X,Z,q.p)||data.decks.some(([a,b,c,d,h,k,r])=>dist(X,Z,[a,b],[c,d])<r+1.1))continue;
         instantiate('proto_lotusLeaf',X,.05,Z,.663+R()*.642,R()*6.26);
         if(R()>.726)instantiate('proto_lotusFlower',X,.05,Z,.731+R()*.416,R()*6.26)
      }
    }
   }
 }
}
export function waterfront(data,block){
 finishes();rsGarden(data,block);yanLake(data,block,stoneMarker,boardwalk);ecology(data,block);
}
