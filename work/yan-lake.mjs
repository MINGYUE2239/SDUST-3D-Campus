// Yan Lake. Separate the stone edge, reedbed, auditorium steps, wooden
// crossings and gazebo. The bank is cut through both layers of the terrain.
import {group,face,texture,tone,inside,dist,rock,instantiate,line,PI,sin,cos,hypot} from './mesh.mjs';
import {frame,sides,seeded,keepClear} from './site-kit.mjs';
import {arc,arcSegments,solid} from './streetscape.mjs';
import {pavilion,turn,marker,markerTurn,waterLevel,towers,gauges,poolId,sill,stones,northMarsh,gallery,southRim,landing,eastCrossing} from './yan-plan.mjs';
import {redPavilion} from './yan-pavilion.mjs';
const R=seeded(424230),V=(a,b,t)=>a.map((x,j)=>x*(1-t)+b[j]*t);
const gap=(a,b)=>hypot(b[0]-a[0],b[1]-a[1]),ang=(a,b)=>Math.atan2(a[1]-b[1],b[0]-a[0]);
const run=(d,a,b,h,r,H=h)=>(d.decks??=[]).push([...a,...b,h,H,r]);
const floor=(d,c,y,r)=>run(d,c,c,y,r);
const wood='#ad7544',cap='#c99457',concrete='#aaa294',curb='#cbc4b6',white='#e6dfd1';
const gabion='砚湖 · 砌石岸壁',grain='砚湖 · 荔枝面花岗岩',woodGrain='砚湖 · 木栏';
function between(points,fn){
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],l=gap(a,b);if(l>.002)fn(a,b,l,ang(a,b),i)
 }
}
function textures(){
 texture(gabion,512,256,(g,w,h)=>{
   g.fillStyle='#5d574b';g.fillRect(0,0,w,h);
   for(let i=0;i<4;i++){
     let x=i%2?-83:-13;
     while(x<w){
       let size=83+119*R();
       g.beginPath();g.moveTo(x+3,i*64+8);g.lineTo(x+6,i*64+1);
       g.lineTo(x+size-11,i*64+2);g.lineTo(x+size-2,i*64+6);g.lineTo(x+size-4,i*64+59);
       g.lineTo(x+size-9,i*64+64);g.lineTo(x+7,i*64+61);g.lineTo(x+1,i*64+55);g.closePath();
       g.fillStyle=['#a59a83','#998e80','#a6a096','#b3a998','#a59688','#80796a'][Math.floor(R()*6)];g.fill();
       g.fillStyle='#ece1c956';g.fillRect(x+6,i*64+3,size-18,2);x+=size
     }
   }
   for(let i=0;i<32768;i++){g.fillStyle=i%2?'#ffffff1e':'#2c241a24';g.fillRect(R()*w,R()*h,.7+R()*2,.6+R()*2)}
 });
 texture(grain,320,320,(g,w,h)=>{
   g.fillStyle='#afaba3';g.fillRect(0,0,w,h);
   for(let i=0;i<51600;i++){
     g.fillStyle=['#5a524352','#ded6c771','#1b191472','#fffced82','#7169552a'][i%5];
     g.fillRect(R()*w,R()*h,.45+R()*1.5,.5+R()*1.5)
   }
 });
 texture(woodGrain,128,512,(g,w,h)=>{
    g.fillStyle='#b7814c';g.fillRect(0,0,w,h);
    for(let i=0;i<440;i++){
      let x=R()*w,y=R()*h;
      g.lineWidth=R()*1.49;g.strokeStyle=i%3?'#552f191c':'#ffe0a02d';
      g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-6,y+36,x+4,y+142,x-2,y+280);g.stroke()
    }
 })
}
function reeds(){
 for(let i=0;i<3;i++){
   group('proto_yanReeds'+i);
   const F=frame(0,0),N=i===2?10:17;
   for(let j=0;j<N;j++){
    const t=j*2.39996,r=R()*.445,x=r*cos(t),z=r*sin(t),h=.92+R()*.926,k=R()*.285+.058;
    const A=F.sub(x,z,t),tip=[0,h,k],straw=(i===1||R()<.16),c=straw?'#a09050':j%3?'#67823e':'#91a65f';
    A.link([0,-.05,0],tip,.012,c,4,.004);
    for(let n=0;n<5;n++){
     const q=.286+.113*n,a=t+n*2.37,d=.151+R()*.331,w=.013+R()*.013;
     const k1=[x+k*q*sin(t),h*q,z+k*q*cos(t)];
     const L=(l,v,m)=>[k1[0]+l*d*sin(a)+w*m*cos(a),k1[1]+v,k1[2]+l*d*cos(a)-w*m*sin(a)];
     face([k1,L(.42,d*.76,1),L(.72,d*.896,.41),L(.72,d*.885,-.41),L(.42,d*.72,-1)],c,null,null,false,[.57,.93,1,1,.72]);
     const bend=d*(.69+R()*.29);
     face([L(.72,d*.896,.41),L(1.062,bend,.216),L(1.062,bend,-.216),L(.72,d*.885,-.41)],c);
     face([L(1.062,bend,.216),L(1.313,bend*.669,0),L(1.062,bend,-.216)],c)
    }
    if(j%3===1){
      for(let m=0;m<7;m++){
        const h0=.018*m,rad=R()*.081+.02;
        const b=[0,h+h0,k+h0*.326],e=[rad*cos(m*2.39),h+.123+h0,k+h0+rad*sin(m*2.39)];
        const C=j%2?'#c9ac6c':'#d8bc85';A.link(b,e,.016,C,4,.004)
      }
    }
   }
 }
}
function mass(xs,spacing,depth,s,h=waterLevel-.056){
 between(xs,(a,b,l,t)=>{
    let n=Math.ceil(l/spacing);
    for(let i=0;i<n;i++){
      const [x,z]=V(a,b,(i+R()*.79)/n);
      const X=x+(R()-.5)*depth,Z=z+(R()-.5)*depth;
      const tall=Z> -728.6&&X> -198.94?.91:1;
      instantiate('proto_yanReeds'+Math.floor(R()*3),X,h,Z,s*(.82+R()*.41),R()*6.2,tall*s*(.77+R()*.49))
    }
 })
}
function edges(data){
 const shore=data.waters.find(q=>q.id===poolId).p;
 group('砚湖／驳岸 · 水线与抛石');
 between([...shore,shore[0]],(a,b,l,t)=>{
    const [x,z]=V(a,b,.5),A=frame(x,z,t),h=.026;
    const wet=waterLevel+.157,dy=waterLevel-.37;
    // Masonry waterline with a darker, irregular splash zone.
    for(let [y,Y,L,U] of [[dy,wet,.27,.58],[wet,h,.63,1]]){
      face([A.p(-l/2,y,0),A.p(l/2,y,0),A.p(l/2,Y,0),A.p(-l/2,Y,0)],'#f6f5ed',gabion,[[0,1],[l/2.35,1],[l/2.35,1-(Y-y)/1.18],[0,1-(Y-y)/1.18]],false,[L,L*.93,U*.97,U])
    }
    const north=z< -741&&z> -759&&x> -268;
    const marsh=x>-202&&x< -190.7&&z< -722;
    const point=x> -213&&x< -197&&z< -715&&z> -746;
    if(!point&&!north&&!marsh){
      A.b(0,.012,0,l+.04,.101,.236,'#a49985');
      A.paving(0,0,l+.046,.23,.065,curb,grain,1.8)
    }
    for(let i=.081;i<l;i+=.49+R()*(point?.551:north?1:2.42)){
      const [u,v]=A.xz(i-l/2,(R()-.39)*.567);
      if(marsh||u> -235&&u<-209&&v>-653||u>-209&&u<-190&&v<-721&&v>-729.59&&
        data.roads.find(q=>q.id===1330704291).p.slice(1,12).some(p=>gap(p,[u,v])<1.54))continue;
      const k=.57+R()*.688,yr=(point?.499:.405)*k;
      rock(u,waterLevel+yr*.51+R()*.137,v,k*(.599+R()*.36),yr,k*(.484+R()*.332),['#75695c','#7b756f','#978b77','#968c7f','#675c4e'][Math.floor(R()*5)],.46,i%3.98<.92?1:0)
    }
 });
 mass(northMarsh,.289,1.953,1.143);
 mass([[-208.33,-742],[-201.5,-739],[-197,-736.35],[-193,-728.76]],.38,1.645,1.139,-.157);
 mass([[-199.33,-731.37],[-196,-729.61],[-193.44,-726.69],[-191.36,-726.53]],.247,.789,1.28);
 mass([[-194.13,-732.57],[-197.35,-734.1],[-194.56,-728.98]],.226,1.227,1.41);
 mass([[-298.58,-777.55],[-302.11,-786.65],[-301.7,-793.1]],.482,1.65,1.124);
 mass([[-270.02,-777.44],[-272.11,-788.87],[-273.99,-800.75]],.351,1.744,1.04);
}
function timber(points,y,block,posts){
 between(points,(a,b,l,t,i)=>{
   let n=Math.max(1,Math.round(l/1.64)),w=l/n;
   let F=frame(...V(a,b,.5),t,block,y);
   for(let j=i===1?0:1;j<=n;j++){
     const x=j*w-l/2;
     if(posts)posts.push([...F.xz(x,0),y+1.135]);
     F.b(x,.559,0,.154,1.122,.154,wood);
     F.b(x,.111,0,.179,.212,.181,'#93603d');
     F.b(x,1.113,0,.169,.044,.17,cap);
     for(let k=0;k<4;k++)F.sub(x,0,k*PI/2).plane(0,.643,.078,.152,.843,woodGrain);
     for(let k of sides)for(let H of [.219,.928])F.link([x,H,k*.076],[x,H,k*.086],.018,'#553f2b',7,.011)
   }
   F.b(0,.154,0,l,.096,.112,wood);F.b(0,.958,0,l,.093,.122,cap);
   for(let j=0;j<n;j++){
      const x=(j+.5)*w-l/2;
      F.b(x,.554,0,.064,.758,.069,wood);
      for(let k of sides)F.link([x+k*(.5*w-.06),.194,0],[x,.922,0],.051,cap,4);
   }
   F.block(0,0,l,.127)
 })
}
function crossing(data,block){
 group('砚湖／三列汀步与不锈钢栏杆');
 const hot='#dfdfd6',cool='#868886',shade='#66665d',W=.339;
 const {rowWidth,railOffset,railHeight,overrun}=eastCrossing;
 const top=.024,points=[],n=data.yan.stepCount,rail=[];
 // Equal increments of arc length keep the joints consistent through
 // the turn. Stations are sampled again by the route and footing tests.
 let prev=stones(0),look=[[0,0]],length=0;
 for(let i=1;i<=160;i++){
    let p=stones(i/160);length+=gap(prev,p);look.push([length,i/160]);prev=p
 }
 const sample=u=>{
   let d=Math.max(0,Math.min(1,u))*length;
   let i=Math.max(1,look.findIndex(([s])=>s>=d));
   let [a,t]=look[i-1],[b,v]=look[i];return stones(t+(v-t)*(d-a)/(b-a))
 };
 const loc=u=>{
   // Positive local z is the open-water side as the path runs west.
   const bearing=ang(sample(u+.006),sample(u-.006));
   return frame(...sample(u),bearing,block)
 };
 const blocks=[];
 for(let i=0;i<n;i++){
   const F=loc((i+.5)/n),row=[];
   for(let k of [-1,0,1]){
     const J=F.sub(0,k*rowWidth),D=W+.011;
     // The inner edge of a curved run is shorter. Limit the stones in
     // that row to keep the joints open all the way to the landing.
     const width=gap(loc(i/n).xz(0,k*rowWidth),loc((i+1)/n).xz(0,k*rowWidth));
     const l=Math.min(width-.054,.363);
     const q=[[-l/2,-D/2],[l/2,-D/2],[l/2,D/2],[-l/2,D/2]].reverse();
     solid(J,q,waterLevel-.15,top-.019,'#827965','#817868');
     for(let j=0;j<4;j++){
       const P=J.sub(0,0,j*PI/2);
       P.plane(0,(top+waterLevel)/2,j%2?l/2+.002:D/2+.002,j%2?D:l,top-waterLevel-.029,grain,'#dcd5c5',.68,1.13,[.37,.37,.98,.98])
     }
     const p=q.map(([a,b])=>[a*.955,b*.955]);
     for(let j=0;j<4;j++){
       const m=(j+1)%4,f=(r,y)=>J.p(r[0],y,r[1]);
       face([f(q[j],top-.02),f(q[m],top-.02),f(p[m],top),f(p[j],top)],'#a6a199')
     }
     J.poly(p,top,tone('#fcf6ef',.89+R()*.11),grain,.629);
     row.push(J.xz(0,0))
   }
   blocks.push(row)
 }
 group('砚湖／汀步 · 不锈钢扶手');
 // The tube follows a smooth arc between the posts. The last post
 // stands beyond the last stone, on the edge of the upper landing.
 for(let i=0;i<=2*n+1;i++){
    const F=i===2*n+1?loc(1).sub(-overrun,0):loc(i/(n*2));
    if(i%2===0)points.push(F.xz(0,0));
    rail.push(F.xz(0,railOffset));
    if(i%6===0||i===2*n+1){
       const y0=waterLevel-.057;
       F.disc(0,(railHeight+y0)*.5,railOffset,.023,.027,railHeight-y0,cool,10);
       F.disc(0,railHeight-.007,railOffset,.03,.031,.041,hot,10)
    }
 }
 between(rail,(a,b,l,t)=>{
    const F=frame(...V(a,b,.5),t,block);
    for(let [y,r] of [[railHeight,.032],[railHeight*.652,.018],[railHeight*.312,.018]]){
      F.link([-l/2-.011,y,0],[l/2+.011,y,0],r,cool,10);
      F.link([-l/2,y+r*.784,0],[l/2,y+r*.784,0],r*.371,hot,6);
      F.link([-l/2,y-r*.69,0],[l/2,y-r*.69,0],r*.37,shade,6)
    }
    F.block(0,0,l,.045)
 });
 group('砚湖／汀步 · 接岸踏步');
 between(points,(a,b)=>run(data,a,b,top,.722));
 for(let [i,j] of [[0,1],[1,-1]]){
    const P=loc(i);
    for(let [dc,h] of [[.144,.122],[.507,.234]]){
      P.b(dc*j,(waterLevel+h)/2,0,.435,h-waterLevel,1.753,'#8e887c');
      P.b(dc*j,h-.041,0,.443,.074,1.823,concrete);
      P.paving(dc*j,0,.449,1.836,h,white,grain,.97)
    }
    const a=P.xz(0,0),b=P.xz(j*.686,0);run(data,a,b,top,.899,.234);
   if(!i){
      const E=P.xz(1.183,0);
      P.b(1.061,.117,0,.861,.232,2.096,'#b6aea4');
      P.paving(1.079,0,.848,2.092,.235,white,grain,1.034);
      P.b(1.718,.076,0,.47,.148,2.124,concrete);
      P.paving(1.718,0,.47,2.11,.149,'#e3dccf',grain,.956);
      P.line([[1.91,0],[5.004,0]],2.167,.101,'#e9e4d9','石板',4.067);
      run(data,b,E,.234,.98);run(data,E,P.xz(2.067,0),.234,.94,.101)
    }
 }
 data.yan.treads=blocks;data.yan.trace=points;data.yan.rail=rail;data.yan.stoneTop=top;
 // Leaf bases follow the inner curve right up to the side of the stones.
 // Use a separate random sequence so a change here won't move the trees.
 group('砚湖／汀步 · 芦丛与浅滩');
 const g=seeded(98874);
 for(let i=0;i<48;i++){
   const F=loc(.079+(i+.34*g())*.877/48);
   const [x,z]=F.xz(0,-1.31-.31*g());
   instantiate('proto_yanReeds'+[2,0,2,1,0][i%5],x,waterLevel-.05,z,.697+g()*.25,g()*6.28,(1.29+g()*.39)*(1-.53*Math.max(0,i-32)/16));
   const r=.272+.157*g();
   rock(x,waterLevel+.196+g()*.153,z,r,.244+.064*g(),r*1.082,'#625543',.319);
   const [u,v]=F.xz(0,-.839-.102*g());
   rock(u,waterLevel+.168+g()*.22,v,.077+.047*g(),.225,.137,'#817463',.18)
 }
}
function promontory(data,block){
 group('砚湖／亭基与挑台');
 const W=frame(0,0,0,block);
 const top=.163;
 const J=frame(...sill[3],ang(sill[3],stones(.994)));
 const pts=[[-202.04,-725.51],[-205.73,-726.09],[-208.36,-733.05],[-209.69,-737.08],[-209.56,-740.39],
 [-206.12,-741.89],[-203.61,-735.54],[-200.74,-734],[-199.94,-730.04],J.xz(-.68,-1.052),J.xz(-.68,1.258)];
 solid(W,pts,waterLevel-.06,top,'#e1d6c3','#81776a','石板',4.86);
 // The station spacing changes where the steps meet the bend.
 // A short turning apron receives the two shallow steps before the
 // three hexagonal plinths. Its first seam aligns with the top landing.
 const apron=[J.xz(-.67,-.895),J.xz(-.67,.895),PPoint(-.927),PPoint(.927)];
 function PPoint(u){return frame(...pavilion,turn).xz(u,2.548)}
 solid(W,apron,.174,.239,white,concrete,grain,.89);
 // On the west-bank telephoto the near rail turns away at the last
 // stone step. The stainless handrail beyond remains unobstructed.
 timber(gallery,top,block,data.yan.fence=[]);
 group('砚湖／东岸 · 苇塘后木栏');
 timber([[-190.94,-725.97],[-193.019,-732.09],[-194.92,-736.21],[-197.728,-739.66],[-200.85,-741.64]],.115,block);
 group('砚湖／红亭 · 路灯');
 for(const [x,z] of [[-204.38,-726.19],[-207.97,-733.14],[-200.08,-734.37]]){
   const F=frame(x,z);F.disc(0,.43,0,.043,.068,.596,'#424240',8);F.disc(0,.756,0,.064,.062,.135,'#f0dca8',9);F.disc(0,.839,0,.067,.076,.034,'#4b4b3c',9)
 }
 const P=frame(...pavilion,turn,block);
 // Irregular band of fieldstone and soil below the left railing. Keep
 // its projection clear of the actual landings and the row of studs.
 group('砚湖／红亭临水石岸');
 const stoneBank=[[-199.3,-727.32],[-200.76,-725.34],[-203.49,-724.81],[-206.09,-725.83],[-208.59,-730.85],[-210.1,-735.78]];
 const behind=stoneBank.map(([x,z])=>V([x,z],pavilion,.236));
 const section=(a,i)=>[...a.slice(0,1),i,...a.slice(1)];
 between(stoneBank,(a,b,l,t,i)=>{
    const p=behind[i-1],q=behind[i];
    face([section(a,-.417),section(b,-.417),section(q,.146),section(p,.146)],'#7f704c','天然岩石 · 片麻状纹理',[[0,0],[l*.8,0],[l*.8,1],[0,1]],false,[.34,.46,.92,.85]);
    for(let j=0;j<l;j+=.21+R()*.386){
      const [x,z]=V(a,b,j/l),r=.271+R()*.538;
      rock(x,waterLevel+.237+R()*.167,z,r*.839,.17+r*.335,r*.744,'#776f66',.395,2);
      if(j>.553){
        const [u,v]=V([x,z],pavilion,.192);
        instantiate('proto_sedges',u,.025,v,.47+R()*.38,j,.21+R()*.19)
      }
    }
 });
 const soil=seeded(36319);
 between(stoneBank,(a,b,l,t)=>{
    for(let j=.018;j<l;j+=.147+soil()*.203){
      const [x,z]=V(V(a,b,j/l),pavilion,.071+soil()*.123);
      const r=.149+soil()*.165;
      rock(x,waterLevel+.48+soil()*.184,z,r,.128+r*.3,r*.87,tone('#6f665b',.815+.334*soil()),.412,1);
      if(soil()>.431)instantiate('proto_sedges',x,.038,z,.254+soil()*.282,t+5*soil(),.158+soil()*.183)
    }
 });
 floor(data,pavilion,top,3.92);
 run(data,P.xz(0,2.61),J.xz(-.676,0),.241,.991,.236);
 for(let j of [-1,1])P.line([[j*1.978,.833],[j*1.891,-.671]],.109,top+.006,'#777469');
 const north=[[-206.49,-734.61],[-207.71,-738.61],[-207.05,-744.13],[-205.63,-752.93],[-204.15,-759.74],[-196.61,-769.91]];
 W.line(north,3.316,.089,'#aaa7a0');W.line(north,3.072,.097,'#dfd7c6','石板',4.38);
 W.line([[-207.02,-740.95],[-209.5,-751.96],[-214.77,-758.97],[-225.85,-761],[-247.07,-761.22],[-260.75,-760.28],[-266.22,-766.37],[-268.36,-774.12]],2.368,.116,'#cec7b7','石板',4.133);
 run(data,[-207.94,-739.69],[-206.1,-733.18],top,1.335);
 crossing(data,block);
 redPavilion(data,block)
}
function beacons(block){
 // The pale stone shafts have a round perforated lantern chamber. The
 // three towers form the irregular triangle seen from the south rail.
 group('砚湖／三座石塔');
 for(const [x,z] of towers){
    const F=frame(x,z,0,block,waterLevel);
    const profile=[[0,.27],[.09,.304],[.148,.29],[1.123,.276],[1.194,.296],[1.246,.27],[1.28,.218],
     [1.324,.215],[1.34,.272],[1.411,.346],[1.59,.373],[1.672,.338],[1.786,.232],[1.802,.29],[1.85,.389],
     [1.903,.387],[1.935,.287],[2.024,.211],[2.062,.164],[2.155,.17],[2.19,.255],[2.249,.274],[2.29,.185],
     [2.351,.129],[2.454,.116],[2.484,.194],[2.537,.183],[2.581,.11],[2.652,.084],[2.683,.092],[2.755,.058],[2.802,.021]];
    for(let i=1;i<profile.length;i++){
      let [a,r]=profile[i-1],[b,t]=profile[i];
      F.disc(0,(a+b)/2,0,t,r,b-a,i===1?'#776e61':i===2?'#afa48c':i===3?'#c3bba7':i%3?'#cfc8bd':'#e5decd',22);
    }
    for(let i=0;i<6;i++){
      const A=F.sub(0,0,i*PI/3);
      A.link([0,1.549,.306],[0,1.549,.359],.123,'#948b7b',14,.121);
      A.link([0,1.549,.357],[0,1.549,.367],.107,'#504c42',14,.105);
      A.link([0,1.549,.367],[0,1.549,.376],.105,'#25251e',16,.001);
      A.link([0,1.939,.232],[0,1.892,.382],.026,'#b5ad9d',6,.032)
    }
 }
 for(const [x,z] of gauges){
   const F=frame(x,z);F.disc(0,-.399,0,.022,.041,1.022,'#827b6b',7);F.disc(0,.162,0,.021,.023,.115,'#e1dcc9',7)
 }
}
function westBank(data,block,markerStone){
 const F=frame(...marker,markerTurn,block),high=.739;
 group('砚湖／西岸 · 题名石与扇形亲水台');
 const ring=r=>arc(0,0,r,-PI,PI,78).slice(0,-1);
 // Only the front crescent reaches the water. On land the low annular
 // steps connect directly to the paved square and pergola.
 const approach=[[-323.95,-698.97],[-310.64,-698.3],[-299.3,-694.48],marker,[-277.46,-672.74]];
 line(approach,4.13,.094,'#dfd9ca','石板',4.3);
 const base=[[-307.79,-698.79],[-302.42,-702.91],[-292.46,-700.23],[-287.12,-697.79],[-280.8,-693.87],[-278.39,-681.82],[-282.6,-672.31],[-299.64,-673.32],[-308.51,-681.24]];
 solid(frame(0,0),base,-.087,.091,'#cec7ba','#948d7e','石板',3.974);
 for(let i=0;i<6;i++){
   const r=16.656-i*.927,h=.099+i*.128;
   solid(F,ring(r),i?h-.135:waterLevel-.073,h,i%2?'#d4d1c9':'#d6d2c4','#9b998f','石板',5.164);
   F.line(arc(0,0,r-.103,-PI,PI,78),.111,h+.006,'#b0a995')
 }
 // Extra submerged edge and revetment at the foot of the fan.
 const fan=r=>arc(0,0,r,-.612,.591,31);
 for(let i=0;i<2;i++){
   const h=-.179+.128*i,r=18.313-i*.866;
   const contour=[...fan(r),...fan(15.956).reverse()];
   solid(F,contour,waterLevel-.096,h,'#b2af9d','#8f897f','石板',5.316)
 }
 (data.terraces??=[]).push([...marker,11.56,16.92,high]);
 floor(data,marker,.082,16.57);
 F.poly(ring(11.86),high+.007,'#e1d4bd','石板',4.092);
 F.line(arc(0,0,11.51,-PI,PI,74),.293,high+.014,'#a9836d');
 for(let i=0;i<56;i++){
   const t=PI*2*i/56;
   const J=F.sub(9.742*sin(t),9.742*cos(t),t+.785);
   J.paving(0,0,.516,.516,high+.017,i%2?'#655c51':'#887463')
 }
 const baseF=F.sub(0,-.994,0);
 baseF.line(arc(0,0,5.23,-PI,PI,54),.136,.756,'#ae8464');
 baseF.b(0,.813,0,5.379,.132,4.635,'#a3856e');
 baseF.paving(0,0,5.2,4.477,.881,'#aca068','草甸',3.18);
 const T=baseF.sub(.33,.128,.014);
 markerStone(frame(T.x,T.z,T.a,block,.603));
 for(const [u,v,r] of [[-1.294,-.172,.669],[1.202,-.133,.47],[1.663,-.777,.338],[-.83,.879,.297]]){
   rock(...baseF.p(u,.866+r*.389,v),r,r*.953,r*.639,'#92877a',.284,1)
 }
 for(let i=0;i<32;i++){
   const a=R()*2*PI,r=1.227+R()*.514;
   if(Math.abs(a-2*PI)<.539||a<.574)continue;
   baseF.instance('proto_sedges',1.19*sin(a)*r,.891,r*cos(a),.33+R()*.158,a,.272)
 }
 group('砚湖／西岸 · 紫藤廊架');
 // Looping vine growth above the ribs. Reuse a single set of hanging
 // racemes in the shaded recesses rather than using opaque green caps.
 group('proto_yanWisteria');
 for(let j=0;j<5;j++){
   let t=j*2.38,x=.119*sin(t),z=.128*cos(t),h=.285+R()*.31;
   let T=frame(x,z);T.link([0,0,0],[.05,-h,0],.008,'#6e8052',4,.003);
   for(let i=0;i<12;i++){
     let a=i*2.38,k=.038*(1-i/14),y=-h*i/12;
     T.link([.05*i/12,y,0],[.05*i/12+k*sin(a),y-.049,k*cos(a)],k*.47,i%3?'#ad97b7':'#836b9a',4,k*.713)
   }
 }
 group('砚湖／西岸 · 紫藤廊架');
 arcSegments(F,0,0,18.661,2.407,3.873,8,(A,w,i)=>{
   for(let j of sides){
     A.b(0,3.234,1.529*j,w+.549,.225,.252,'#d8d4c9');
     for(let k of (i===0?[-1,1]:[1])){
       A.b(k*w*.5,1.601,1.527*j,.221,3.21,.222,'#d6d1c5');
       A.b(k*w*.5,.334,1.527*j,.365,.581,.369,'#a69d8e');
       A.block(k*w*.5,1.527*j,.238,.244)
     }
   }
   A.paving(0,0,w+.583,4.248,.108,'#e3ded3','石板',4.13);
   for(let j=-2;j<=2;j++){
      A.b(j*w*.199,3.434,0,.118,.209,3.986,'#e1d9c8');
      A.instance('proto_bush'+(j+2)%4,w*.193*j,3.377,R()*1.687-.993,.873+R()*.686,R()*5,.484+R()*.339);
      if(i+j!==2)A.instance('proto_yanWisteria',w*.211*j,3.448,-1.694+.633*R(),.735+R()*.78,R()*PI)
   }
   A.instance('proto_bench',0,.128,.787,1.073,PI);
   for(let k=0;k<13;k++){
      const v=t=>[w*.5+.19*sin(1.123*t),.314+t*.244,1.53+.176*cos(1.123*t)];
      A.link(v(k),v(k+1),.028,'#645140',5)
   }
 })
}
function southBank(data,block){
 group('砚湖／南岸 · 半圆观水台和短木道');
 const A=frame(-221.77,-650.74,0,block);
 const dais=[[-11.47,-.168],[11.47,-.168],[11.47,2.209],...arc(0,2.209,11.47,PI*.5,-PI*.5,36).slice(1).map(([x,z])=>[x,2.209+(z-2.209)*.689])];
 solid(A,dais,waterLevel-.161,.121,'#e0dbce','#848078','石板',4.794);
 for(let r of [10.986,11.238]){
   A.line(arc(0,2.209,r,PI*.5,-PI*.5,36).map(([x,z])=>[x,2.209+(z-2.209)*.689]),.106,.126,'#938678')
 }
 timber(southRim,.129,block);
 run(data,[-232.19,-649.62],[-211.52,-649.61],.121,.895);
 run(data,[-231.38,-646.65],[-212.141,-646.66],.121,2.94);
 const B=frame(-237.213,-648.7,-.012,block);
 B.b(0,.028,0,7.756,.19,3.091,'#866044');
 B.paving(0,0,7.741,3.084,.127,'#dbd4be','栈道木板',2.82);
 timber([B.xz(-3.83,-1.472),B.xz(3.83,-1.472)],.127,block);
 run(data,B.xz(-3.84,0),B.xz(3.866,0),.127,1.574);
 A.line([[11.31,3.535],[16.53,5.38],[26.65,6.895]],3.317,.093,'#ded5c5','石板',4.109);
 A.line([[-19.844,2.203],[-24.076,3.191],[-29.493,6.291]],3.146,.096,'#d6ccba','石板',4.46);
 group('砚湖／东岸 · 树荫下的临水步道');
 line([[-188.191,-655.25],[-187.59,-675.77],[-187.27,-706.42],[-187.77,-721.279],[-188.48,-724.101]],2.916,.103,'#ddd3c1','石板',4.931);
 for(let k=0;k<10;k++){
   let x=-183.41+.074*k,z=-657.033-6.673*k;
   instantiate('proto_treePlane'+(k%2),x,0,z,.889+R()*.184,.33+k*.678);
   if(k%2)instantiate('proto_bench',x-1.685,.077,z-.776,.983,-PI/2)
 }
}
function spillway(data){
 group('砚湖／西北支汊 · 弧形石堰');
 const points=[[-337.764,-804.28],[-338.42,-804.62],[-339.467,-804.77],[-340.407,-804.675],[-342.05,-804.02],[-343.34,-803.25],[-344.05,-802.3],[-344.2,-801.22],[-344.45,-799.03],[-344.94,-796.738],[-345.68,-795.22],[-347.21,-793.28],[-348.94,-792.18],[-349.11,-791.158]];
 const top=waterLevel+.295,g=seeded(31781245);
 data.yan.spill={points,top};
 // Extrude a single watertight strip, including the outer bends. Capstones
 // taper in plan at each joint instead of overlapping at the changes of yaw.
 function rim(i,h,s){
   const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
   return frame(...points[i],ang(a,b)).p(0,h,.236*s)
 }
 const low=waterLevel-.724;
 between(points,(a,b,l,t,i)=>{
    const F=(k,h,s)=>rim(i-1+k,h,s);
    for(let s of sides){
     const v=[F(0,low,s),F(1,low,s),F(1,top-.034,s),F(0,top-.034,s)];
     face(s<0?v.reverse():v,'#b4a188',gabion,[[0,1],[l/1.4,1],[l/1.4,0],[0,0]],false,[.47,.47,.98,.98])
    }
    const n=Math.ceil(l/.419),p=(v,s,h=top)=>V(F(0,h,s),F(1,h,s),v/l);
    const surface=(u,v,h)=>[p(u,-1,h),p(u,1,h),p(v,1,h),p(v,-1,h)];
    face(surface(0,l,top-.034),'#716453');
    face(surface(0,l,low).reverse(),'#655f56');
    for(let m=0;m<n;m++){
      const u=m*l/n+.007,v=(m+1)*l/n-.007;
      const h=top-g()*.024,P=surface(u,v,h),Q=surface(u,v,top-.036);
      const c=tone('#cdc0ac',.92+g()*.092);
      face(P,c,grain,[[0,0],[0,1],[.75,1],[.75,0]]);
      for(let j=0;j<4;j++)face([P[j],P[(j+1)%4],Q[(j+1)%4],Q[j]],'#a2947b')
    }
 });
 for(let i of [0,points.length-1]){
   const q=[rim(i,low,-1),rim(i,low,1),rim(i,top-.034,1),rim(i,top-.034,-1)];
   face(i===0?q:q.reverse(),'#73624c')
 }
}
function northBank(data,block,bridge){
 spillway(data);
 group('砚湖／北汊 · 小桥、跌水与庭步');
 const q=[[-262.933,-770.49],[-268.17,-774.27],[-278.88,-771.13],[-283.05,-764.652]];
 bridge(data,block,q,3.638,.434);
 const A=frame(0,0);
 const dam=[[-274.73,-754.83],[-272.04,-755.45],[-269.22,-755.99],[-266.87,-756.05],[-264.16,-755.51],[-261.65,-754.67]];
 between(dam,(a,b,d,t)=>{
    let F=frame(...V(a,b,.5),t,block);
    F.b(0,waterLevel-.087,0,d+.172,.514,.857,'#786f61');
    F.paving(0,0,d+.129,.891,waterLevel+.172,'#d9d4c8','青白石',1.83);
    for(let i=0;i<11;i++)F.b(i*d/11-d/2,waterLevel+.035,.472,.029+R()*.12,.087+R()*.166,.061,'#a3b0a5')
 });
 A.line([[-299.87,-738.76],[-291.34,-741.4],[-283.96,-742.81],[-275.07,-743.31],[-273.77,-747.13],[-276.41,-755.17],[-279.79,-764.88],[-281.72,-766.87]],2.431,.11,'#d2cebd','石板',4.937);
 A.line([[-275.96,-748.68],[-285.33,-748.28],[-298.18,-743.12],[-306.4,-741.91]],2.198,.107,'#d2c9af','石板',4.152);
 const fork=[[-285.427,-763.191],[-286.241,-765.34],[-286.31,-768.047],[-287.41,-770.614],[-289.84,-771.12],[-296.11,-774.45],[-300.19,-774.23],[-304.34,-775.35],[-307.98,-777.99],[-313.15,-777.4],[-324.8,-774],[-331.14,-773.74]];
 const returnPath=[[-296.11,-774.45],[-296.53,-769.92],[-299.8,-762.33],[-304.84,-755.62]];
 for(const p of [fork,returnPath]){
   A.line(p,2.39,.106,'#ddd2b8','石板',4.386);
   data.pathLinks.push({w:2.39,p})
 }
 for(let p of [[-294.87,-744.37],[-288.92,-745.95],[-281.72,-746.17],[-262.82,-762.79],[-251.31,-764.19],[-240.08,-764.14],[-221.72,-764.03],[-207.31,-760.56],[-297.08,-695.87],[-244.11,-645.42]]){
   instantiate('proto_bench',p[0],.036,p[1],.98,.058)
 }
}
function groves(data){
 const R=seeded(78548);
 const water=data.waters.find(q=>q.id===poolId).p;
 const trees=[[-192.46,-731.57],[-195.41,-740.35],[-200.99,-747.18],[-214.87,-757.89],[-221.96,-758.38],[-229.21,-758.96],[-236.04,-757.59],[-245.36,-757.15],[-254.57,-757.12],[-261.32,-760.16],[-266.02,-773.51],[-274.44,-779.51],[-281.94,-774.49],[-276.22,-749.32],[-300.32,-740.13],[-305.73,-731.59],[-305.39,-716.6],[-300.87,-705.35],[-277.55,-704.01],[-263.32,-667.75],[-254.62,-657.61],[-242.84,-649.09],[-235.6,-645.83],[-206.91,-648.83],[-196.4,-648.32]];
 const paths=[...data.roads,...data.pathLinks].filter(q=>q.p.some(([x,z])=>x< -164&&x> -341&&z< -611&&z> -823));
 const trunk=(name,x,z,s)=>{
   const a=R()*6.28;
   const conflict=(x,z)=>inside(x,z,water)||paths.some(q=>q.p.some((v,i)=>i&&dist(x,z,v,q.p[i-1])<(q.tags?.highway==='footway'?1.674:2.449)));
   if(conflict(x,z)){
     const offset=[[-2,0],[2,0],[0,2],[0,-2],[-2,2],[2,-2]].find(([dx,dz])=>!conflict(x+dx,z+dz));
     if(!offset)return;
     x+=offset[0];z+=offset[1]
   }
   // Restrict the spread of the low branching crowns at both walks.
   if(name==='proto_treeWillow'&&x> -210&&z> -656){
       if(x< -201){s=.908;x=-204.662;z=-648.959}
       else{s*=.692;z-=1.38}
   }
   if(name==='proto_treeWillow'&&x< -279&&z< -770){s=.732}
   if(name==='proto_treeWillow'&&x> -193&&z< -726&&z> -736){z-=2.56;s*=.846}
   instantiate(name,x,.006,z,s,a,s*(.981+.136*sin(8*a)))
 };
 for(let [x,z] of trees)trunk('proto_treeWillow',x,z,.983+R()*.416);
 const rows=[
   [[-293.36,-673.93],[-269.15,-667.59],[-259.38,-655.31],[-246.45,-647.3]],
   [[-308.02,-743.36],[-310.11,-720.81],[-310.96,-706.22]],
   [[-298.35,-749.94],[-281.65,-754.76]], [[-262.62,-765.35],[-201.09,-765.44]],
   [[-192.66,-756.44],[-189.18,-741.33]], [[-179.4,-752.22],[-180.33,-649.36]],
   [[-189.58,-709],[-189.43,-660.7]], [[-193.23,-639.16],[-207.62,-639.11]],
   [[-235.11,-638.16],[-271.46,-638.11]]
 ];
 for(let q of rows)between(q,(a,b,d)=>{
   for(let t=.007;t<1;t+=(4.491+R()*1.546)/d){
     let [x,z]=V(a,b,t),n='proto_tree'+[0,1,4,5,6,7,2,3,8][Math.floor(R()*9)];
      trunk(n,x+(R()-.5)*1.278,z+(R()-.5)*1.383,.927+R()*.382);
      if(x<-200||x>-184)for(let k=0;k<4;k++){
         let X=x+(R()-.5)*4.859,Z=z+(R()-.5)*4.29;
         if(!inside(X,Z,water))instantiate('proto_bush'+(k%4),X,.028,Z,.91+R()*.45,R()*5,.534+R()*.492)
      }
   }
 });
 trunk('proto_treeGinkgo',-277.93,-745.11,1.266);
 for(let x of [-310,-305,-300,-295,-290,-284,-278]){
    trunk('proto_treePlane'+(x%2?1:0),x,-679.84+R()*2,.887+R()*.244)
 }
 trunk('proto_treeGinkgo',-285.47,-761.15,1.33);
 for(let [x,z] of [[-292,-767],[-298,-760.8],[-302,-768],[-308,-764],[-313,-767],[-307,-772],[-317,-781],[-319,-789],[-323,-788],[-312,-783],[-304,-757],[-311,-754],[-314,-760],
   [-322,-815],[-314,-814],[-307,-812],[-300,-814],[-293,-813.5],[-286,-813],[-279,-812],[-272,-812],[-265,-816.4],[-257,-816.9],[-248,-817],[-240,-817.2],
   [-282,-671],[-275,-669],[-271,-664],[-268,-658],[-261,-654],[-251,-652],[-276,-661],[-263,-639],[-254,-642],[-284,-685],[-279,-699],[-289,-701]]){
   trunk('proto_treePlane'+(R()<.5?1:0),x,z,1.048+R()*.289)
 }
 for(let z of [-744.89,-740.92]){
    trunk('proto_treePlane'+(R()<.5?1:0),-171.72,z,1.449+R()*.269)
 }
 trunk('proto_treeWillow',-186.021,-735.99,.987)
}
export function yanLake(data,block,stone,bridge){
 keepClear(data,[[-248,-706,134,131],[-281,-777,41,26]]);
 textures();reeds();edges(data);beacons(block);
 promontory(data,block);westBank(data,block,stone);southBank(data,block);
 northBank(data,block,bridge);groves(data)
}
export function yanViews(data){
 const aim=(name,[x,z],[u,v],pitch,fov,alias)=>({name,x,z,yaw:Math.atan2(u-x,z-v),pitch,fov,type:'湖畔',alias});
 const P=frame(...pavilion,turn);
 Object.assign(data.places[4],aim('砚湖',landing,[-235.51,-710.43],.063,51,'砚湖全景 三座石塔 三潭印月 南岸'));
 Object.assign(data.places[30],aim('砚湖题名石',[-276.21,-686.82],[-287.21,-688.37],.021,46,'砚湖石 紫藤花架 西岸'));
 const entry=P.xz(0,.934);
 // Curve around the small stone table to reach the lake-facing view.
 const turnIn=Array.from({length:13},(_,i)=>P.xz(.817*sin(PI*i/18),.817*cos(PI*i/18)));
 const interior=turnIn.at(-1);
 data.places.push(
   aim('砚湖红亭',data.yan.treads[4][2],[-204.975,-729.21],.081,57,'红亭 六角亭 亭子 凉亭 砚湖东北 岸边 汀步'),
   aim('红亭内看砚湖',interior,[-209.15,-660.31],-.054,92,'亭内 临水 石桌 彩绘'),
   aim('砚湖汀步',data.yan.treads.at(-1)[1],[-192.53,-724.02],-.242,65,'踏石 砚湖石桥 金属栏 回望东岸'),
   aim('砚湖北汊小桥',[-273.54,-772.69],[-266.25,-746.01],-.063,61,'北岸 石堰 木桥'),
   aim('砚湖紫藤廊',[-299.47,-695.78],[-305.95,-683.13],.033,56,'花架 长廊 西岸'),
   aim('砚湖南岸木道',[-240.34,-648.59],[-213.39,-659.1],-.018,62,'沿湖木道 观景台 南岸短木栈道'),
   aim('砚湖西北弧堰',[-335.283,-797.638],[-345.38,-799.7],-.245,56,'支汊 石堰 道路桥 北汊水面')
 );
 data.testPaths.push({label:'砚湖红亭进亭台阶',path:[P.xz(0,4.41),entry]},
 {label:'砚湖南岸短木道',path:[[-240.57,-648.7],[-233.96,-648.7]]},
 {label:'砚湖题名石临水阶台',path:[[-280.04,-686.63],[-271.28,-685.28]]});
 data.yan.entry=entry
 const walk=[[-185.95,-723.64],[-189.12,-724.35],...data.yan.trace,
   frame(...sill[3],ang(sill[3],stones(.994))).xz(-.726,0),P.xz(0,3.27),entry,...turnIn];
 data.yan.walk=walk;
 data.walks.push({kind:'汀步入红亭',w:1.204,guide:1.318,p:walk})
}
