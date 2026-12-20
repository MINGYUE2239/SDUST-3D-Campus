// South axis. See Taishan Square, gate and Li-Zhi arch panoramas at yyl.sdust.edu.cn,
// the campus account of the six columns and the bronze pair at sdust.edu.cn/info/1038/23802.htm.
import {PI,sin,cos,group,texture,face,box,cyl,rock,stoneGlobe,rod,rect,poly,circle,line,instantiate,inside,dist,hypot,tone} from './mesh.mjs';
import {flagCourt} from './terrain.js';
import {centralIslands} from './taishan-gardens.mjs';
import {flagFabric} from './stonework.mjs';
import {sides,seeded,frame,inscription,keepClear,clad,sand,marble} from './site-kit.mjs';
const ivory='#dbd8c9',gray='#a09e94',gold='#a09a75',weathered='#b0aa9a',R=seeded(6959);
const ring=(x,z,r,w,h,c,n=72)=>line(circle(x,z,r,n).concat([[x+r,z]]),w,h,c);
function material(){
 const polish=seeded(9029261);
 texture('两仪石 · 晶粒',1024,512,(g,w,h)=>{
   g.fillStyle='#dad5cc';g.fillRect(0,0,w,h);
   for(let k=0;k<194000;k++){
     g.fillStyle=['#75625626','#fffdfa57','#65625d35','#c5a49033','#48392a46'][k%5];
     g.fillRect(polish()*w,polish()*h,polish()*1.94+.238,polish()*1.61+.316)
   }
 });
 texture('广场拼花',1024,1024,(g,w,h)=>{
  const n=16,q=w/n;
  g.fillStyle='#8d8073';g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const v=(Math.floor(i/8)+Math.floor(j/8))%2;
   g.fillStyle=v?['#d4c9bd','#d5c7b7','#ccc0b1','#d6c3b7'][Math.floor(R()*4)]:['#d9d8cf','#dbd8ce','#deddd3','#d4d5cc'][Math.floor(R()*4)];
   g.fillRect(i*q+.47,j*q+.52,q-.9,q-.88);
   g.fillStyle='#ffeccc5c';g.fillRect(i*q+.56,j*q+1,q-1,.87);
   g.fillStyle='#4a353021';g.fillRect(i*q+.48,j*q+q-1,q-1,.7);
  }
  for(let i=0;i<182300;i++){g.fillStyle=i%2?'#5428181b':'#fff7e51b';g.fillRect(R()*w,R()*w,1.5,1.6)}
 });
 texture('红苋花毯',512,512,(g,w,h)=>{
  g.fillStyle='#842626';g.fillRect(0,0,w,h);
  for(let i=0;i<22300;i++){g.fillStyle=['#9b2625','#ad4842','#99292c','#ba443c','#792520','#734535','#b04132'][i%7];g.beginPath();g.ellipse(R()*w,R()*h,4.7,2.26,R()*PI,0,2*PI);g.fill()}
 });
}
// The relief is an original geometrical interpretation, not a scan.
// A continuous high-relief spine wraps around a fluted shaft, with scales, cloud scrolls and horns.
function dragon(){
 group('proto_dragon');
 for(let [high,depth,r,b] of [[.13,.26,1.35,1.39],[.315,.109,1.271,1.298],[.434,.14,1.105,1.206],[.55,.106,.932,1.04],[.691,.18,.765,.834]])cyl(0,high,0,r,b,depth,ivory,12);
 cyl(0,4.983,0,.566,.631,8.54,'#bebcaf',24);
 const end=(t,h,r)=>[sin(t)*r,h,cos(t)*r],P=(u,r=.618,off=0)=>end(PI*(u*4.66-.89)+.36*sin(u*16),.83+u*7.882+off,r-.052*u);
 for(let j=0;j<97;j++){
   let f=j/97,r=.102+.113*sin(PI*f*.88),p=P(f);
   rod(p,P((j+1)/97),r,'#d0cdc1',7,r*1.055);
   const [x,y,z]=p,theta=Math.atan2(x,z);
   if(j%2===0){
     const center=P(f,.605+r);
     rock(...center,.099,.138,.098,ivory,.1);
     rod(center,P(Math.max(0,f-.014),.705+r,.061),.074,'#dfdbd0',5,.014)
   }
   for(let s of sides)rod(P(f,.65+r*.46,.127*s),P((j+.73)/97,.651+r*.58,.079*s),.058,'#dddacc',4,.032);
 }
 for(let i=0;i<22;i++){
  const a=i*2.4,h=1.1+.335*i;
  let prev;
  for(let j=0;j<=12;j++){
   let t=j*.44,L=.24-j*.016,q=end(a+L*cos(t)*1.36,h+L*sin(t),.634-.002*i);
   if(j)rod(prev,q,.038,ivory,4);
   prev=q
  }
 }
 for(let i=0;i<4;i++){
  let a=i*PI/2+.51,y=2+i*1.416;
  rod(end(a,y,.57),end(a+.38,y-.42,.787),.103,ivory,6);
  for(let k=-1;k<=1;k++)rod(end(a+.38,y-.42,.784),end(a+.52+k*.23,y-.655,.72),.064,ivory,5,.026)
 }
 rock(0,8.3,.647,.362,.416,.351,'#d7d4c5',.14,1);rock(0,8.144,.902,.283,.182,.214,ivory,.17,1);
 for(let s of sides){
  rock(.177*s,8.417,.91,.089,.083,.066,'#afa997',.1);
  rod([.14*s,8.466,.84],[.356*s,8.702,.58],.099,ivory,6,.059);rod([.356*s,8.702,.58],[.386*s,8.888,.52],.058,ivory,5,.018);
  rod([.122*s,8.18,1.084],[.443*s,8.03,.903],.041,ivory,5,.017)
 }
 for(let [high,depth,r,b] of [[8.902,.156,.682,.639],[9.021,.102,.745,.686],[9.151,.163,.701,.71],[9.282,.133,.815,.673],[9.394,.064,.788,.828],[9.539,.216,.463,.68]])cyl(0,high,0,r,b,depth,ivory,20);
 for(let i=0;i<13;i++)cyl(0,10.111+.1*(i-6),0,Math.sqrt(Math.max(.0005,.436-(i-5.5)**2*.01)),Math.sqrt(Math.max(.0005,.436-(i-6.5)**2*.01)),.103,ivory,20);

}
// Scale and profiles estimated from the oblique and front photographs of
// the platform. The mask pattern is an approximation of the stone relief.
function vessel(x,z,block,ground=0){
 const patina='#9c9489',cast='#837f78',edge='#c5bbae',shadow='#68655f';
 const A=frame(x,z,0,block,ground);
 A.block(0,0,2.479,2.124);
 A.b(0,.089,0,2.87,.17,2.485,patina);
 A.b(0,.197,0,2.716,.067,2.329,edge);
 A.b(0,.249,0,2.599,.042,2.207,'#978e82');
 for(const sx of sides)for(const sz of sides){
   const a=.842*sx,b=.656*sz;
   A.disc(a,.683,b,.148,.116,.873,patina,16);
   for(let [y,r,h] of [[.297,.136,.037],[.377,.137,.057],[.756,.161,.044],[.948,.177,.041],[1.041,.195,.098]]){
     A.disc(a,y,b,r,r+.002,h,y>.46?cast:edge,16)
   }
   A.b(a,1.145,b,.35,.186,.361,patina);
 }
 A.b(0,1.695,0,2.106,1.012,1.705,cast);
 A.b(0,1.151,0,2.134,.089,1.762,patina);
 A.b(0,1.241,0,2.257,.098,1.899,edge);
 A.b(0,2.168,0,2.216,.078,1.824,shadow);
 A.b(0,2.253,0,2.344,.126,1.989,patina);
 A.b(0,2.336,0,2.382,.047,2.004,edge);
 A.b(0,2.364,0,2.176,.026,1.811,cast);
 for(let sx of sides){
   const a=sx*.655;
   for(let s of sides){
     A.b(a+s*.193,2.59,0,.129,.473,.171,patina);
     A.b(a+s*.193,2.42,0,.158,.134,.206,edge);
     A.b(a+s*.193,2.655,.088,.059,.226,.026,cast)
   }
   A.b(a,2.89,0,.58,.183,.222,patina);
   A.b(a,2.984,0,.603,.039,.235,edge);
   for(let s of sides)for(let i=-2;i<=2;i++)A.b(a+i*.101,2.887,.112*s,.047,.079,.031,cast)
 }
 for(let j=0;j<4;j++){
   const T=A.sub(0,0,j*PI/2),v=j%2?1.058:.858,L=j%2?1.678:2.068;
   T.b(0,1.701,v,L,.674,.064,patina);
   for(let u of [-1,0,1]){
     T.b(u*(L/2-.015),1.72,v+.045,.118,.859,.137,cast);
     for(let s=0;s<4;s++)T.b(u*(L/2-.015),1.405+s*.202,v+.131,.14,.11,.124,patina)
   }
   for(let m=0;m<17;m++){
     const u=L*(m-8)/18;
     for(let y of [1.351,2.044])T.b(u,y,v+.057,.048,.103,.061,edge)
   }
   for(let s of sides){
     let u=s*L*.262;
     for(let i of sides){
       T.b(u+.148*i,1.704,v+.068,.269,.338,.081,cast);
       for(let k=0;k<3;k++)T.b(u+.161*i,1.586+.114*k,v+.112,.185,.058,.052,patina);
       T.b(u+.067*i,1.759,v+.146,.065,.096,.084,edge)
     }
     T.b(u,1.765,v+.141,.072,.391,.159,patina);
     T.b(u,1.928,v+.104,L*.29,.061,.096,edge)
   }
 }
 // The inclined block behind the corner is visible in the east view.
 const k=Math.sign(x);
 A.b(-k*1.918,.488,.417,.654,.917,.606,patina);
 A.b(-k*1.918,.941,.415,.714,.083,.681,edge);
 A.b(-k*1.918,.996,.415,.619,.026,.585,shadow);
 A.block(-k*1.918,.417,.692,.612)
}
// Paired white uprights with an open strip of daylight between them,
// unlike the earlier double-headed lamps on the dragon column axis.
function shoreLight(G,x,z,h,base,block){
 const T=G.sub(x,z);
 const enamel='#dddeda',grey='#aeb5b2',warm='#fffeee';
 for(const s of sides){
    T.b(.103*s,base+.291,0,.123,.563,.118,grey);
    T.b(.104*s,base+h/2,0,.071,h,.087,enamel);
    T.b(.104*s,base+h-.178,0,.092,.467,.099,grey);
    T.b(0,base+.257,.069*s,.307,.467,.019,enamel);
    T.b(0,base+h+.108,.149*s,.239,.332,.052,grey);
 }
 const low=h+base-.074,high=h+base+.278;
 const ring=(s,y)=>[[-s,-s],[s,-s],[s,s],[-s,s]].map(([u,v])=>[x+u,y,z+v]);
 const a=ring(.137,low),b=ring(.419,high);
 for(let i=0;i<4;i++){
   const j=(i+1)%4;
   face([a[i],b[i],b[j],a[j]],warm);
   T.link([a[i][0]-x,low,a[i][2]-z],[b[i][0]-x,high,b[i][2]-z],.02,grey,5)
 }
 T.b(0,high+.017,0,.856,.046,.856,enamel);
 T.b(0,high+.048,0,.792,.021,.792,grey);
 for(let s of sides)T.b(0,high-.157,.301*s,.202,.339,.067,grey);
 if(block)T.block(0,0,.281,.194)
}
function forkLamp(x,z){
 cyl(x,1.31,z,.036,.072,2.61,'#d1d3c8',8);cyl(x,.32,z,.109,.136,.638,'#b3b7b4',8);
 for(let s of sides){
   rod([x,2.47,z],[x+.263*s,2.811,z],.041,'#bdc2bf',6);
   cyl(x+.263*s,2.899,z,.22,.061,.182,'#efefe7',12);
   cyl(x+.263*s,3.011,z,.238,.225,.061,'#bcc7c1',12)
 }
}
function taishan(data,block){
 const F=frame(0,0,0,block);
 keepClear(data,[[0,-119,108,209],[0,-232,52,28]]);
 group('泰山广场／方格花岗石与校训石');
 F.paving(0,-123,109.8,185,.057,'#ffffff','广场拼花',11.68);
 F.paving(0,-33.6,103.4,10.84,.054,'#fbfaf5','广场拼花',11.68);
 F.paving(0,-199.78,102,28.5,.056,'#f1eee7','石板',9);
 centralIslands(F);
 F.b(0,.691,-47.231,6.65,1.288,.773,'#bd9282');
 F.b(0,.092,-47.231,6.696,.106,.859,'#997669');F.block(0,-47.231,6.695,.853);
 inscription(F,'惟真求新',0,.751,-46.834,5.317,.799,'#ad261c',false,'STKaiti');
 for(let k of sides){
   for(let j=0;j<3;j++){
    let x=k*(4.941+j*1.93);
    F.b(x,.229,-47.231,.393,.337,.401,'#cec7b8');F.b(x,.413,-47.231,.379,.047,.383,'#efe7d5');block(x,-47.231,.397,.406)
   }
 }
 group('泰山广场／六尊盘龙柱');
 const columns=[];
 for(let k of sides){
   for(let [u,z] of [[16.102,-73.19],[16.714,-114.21],[17.417,-160.34]]){
     F.instance('proto_dragon',u*k,.118,z,1,-k*.61);
     block(u*k,z,2.58,2.58);columns.push([u*k,z])
   }
   for(let [x,z] of [[10.02,-76.22],[10.61,-111.03],[12.3,-151.26],[12.9,-181.23],[9.7,-55.46]])forkLamp(x*k,z);
   for(let j=0;j<16;j++){
     let z=-44-j*10.73;
     if(Math.abs(z+94)<7||Math.abs(z+162)<5)continue;
     F.instance('proto_treePlane'+(j%2),k*48.85,.071,z,.91+R()*.263,j*1.518,.91+R()*.257);
     if(j%2===0)F.instance('proto_lamp',k*43.04,.092,z,1,-k*PI/2);
   }
   for(let [x0,z0,x1,z1,n] of [[11.9,-45,11.9,-60,4],[14,-57,32,-57,6],[36,-70,36,-85,4],[23,-126,37,-125,5],[15,-132,15,-143,3],[20.3,-150,39,-150,4],[22.7,-174,38.4,-174,6],[29.7,-180,39.9,-189,4]]){
    for(let j=0;j<n;j++){
     let t=j/(n-1),x=(x0+(x1-x0)*t)*k,z=z0+(z1-z0)*t;
     cyl(x,.759,z,.074,.091,1.544,'#e5e2d8',7);
     F.instance('proto_'+((j+3)%4?'red':'green')+'Pom',x,1.187,z,1.533+R()*.21,j*1.2,1.8);
    }
   }
   for(let i=0;i<11;i++)for(let z of [-40.92,-128.59,-182.92]){
    let x=k*(31.1+i*1.46);F.instance('proto_winePom',x,.083,z,.842,i*1.7,.576)
   }
   for(let i=0;i<10;i++){
     const x=27.6+R()*13.4;
     F.instance('proto_tree'+[2,6,4,9][i%4],k*(i===4||i===5?47.5:x),.067,-128.4-i*7.36,.79+R()*.33,i*1.621,.805)
   }
   // Foreground rows in the spring panorama. Keep both transverse walks open.
   for(let i=0;i<10;i++){
     let z=-47.61-i*4.492;
     F.instance('proto_treeBloom0',k*(73+1.163*sin(i*1.02)),.012,z,.855+.22*R(),i*.981,.81+R()*.338);
     if(i%2===0)F.instance('proto_treeBloom1',k*(82.96+R()*2),.012,z+.38,1.08,1.31*i);
   }
   for(let i=0;i<5;i++){
     F.instance('proto_tree'+(i%2?11:'Poplar'),k*(92.52+R()),.014,-45.6-i*9.04,.976,i*3.161,.911);
     F.instance('proto_treeBloom2',k*(25.6+2.47*i),.086,-48.47-i*1.013,.852+R()*.247,i*1.93,.673);
   }
   for(let [x,z,t] of [[24.62,-52.04,1],[33.89,-48.84,2],[42.97,-65.63,1],[39.75,-74.74,0],[45.62,-122.55,2],[38.68,-138.95,1],[34.29,-184.42,2],[45.18,-207.611,2]]){
     F.instance(t===0?'proto_tree9':t===1?'proto_tree5':'proto_treeBloom2',k*x,.064,z,t===2?1.17:1.006,R()*6.28,.932);
   }
   for(let i=0;i<13;i++){
     const x=15+1.76*i,z=-44.21-.418*sin(i*.37);
     F.instance('proto_bush2',k*x,.058,z,.962,i*1.952,.84);
     F.instance('proto_greenPom',k*x,.067,z-.9,.84,i*1.266,.766);
   }
   for(let i=0;i<5;i++)F.instance('proto_treeGinkgo',k*(21.19+i*5.087),.061,-244.257-.443*i,.777+i*.012,i*2.843,.875+i*.013);
   for(let i=0;i<3;i++)F.instance('proto_treeWillow',k*(29.781+i*8.468),.083,-211.542+.188*i,.829,i*2.381,.884);
 }
 data.dragonColumns=columns;
 group('泰山广场／红苋花坛');
 const z=-93.64;
 F.disc(0,.191,z,14.183,14.25,.28,'#aaa698',72);
 F.disc(0,.322,z,13.96,13.96,.23,'#93a144',72);
 poly(circle(0,z,12.027,96),.471,'#fff',[],'红苋花毯',3.12);
 ring(0,z,14.378,.179,.076,'#9e8e77');ring(0,z,18.52,.16,.078,'#bbb3a6');
 for(let i=0;i<122;i++){
  let a=i*2*PI/122;
  F.instance('proto_greenPom',13.044*cos(a),.212,z+13.044*sin(a),.741,a,.245)
 }
 for(let i=0;i<1411;i++){
  const a=i*2.399963,r=11.995*Math.sqrt((i+.5)/1411);
  F.instance('proto_carpet',r*cos(a),.338,z+r*sin(a),.445+R()*.147,a,.103+R()*.048);
 }
 for(let g of data.greens.filter(g=>g.id>=1463010694&&g.id<=1463010697)){
   poly(g.p,.287,'#779040',[],'草甸',3);
   g.p.forEach(([x,z],i)=>{
    const [u,v]=g.p[(i+1)%g.p.length],l=hypot(u-x,v-z),n=Math.ceil(l/.91);
    F.b((x+u)/2,.169,(z+v)/2,l,.26,.34,'#4d6634',Math.atan2(z-v,u-x));
    for(let j=0;j<n;j++)F.instance('proto_greenPom',x+(u-x)*j/n,.1,z+(v-z)*j/n,.45,j*1.2,.217)
   })
 }
 flagPlaza(data,F,block)
}
// SDUST News 82919, 114569 and 113383. No centre bridge across the pond.
// The two display assemblies are different. The east one is a printed panel.
function flagPlaza(data,F,block){
 group('泰山广场／升旗台与思源双鼎');
 const {half,south,north,rise,run,count}=flagCourt,H=rise+.072;
 data.flagCourt=true;
 for(let j=0;j<count;j++){
   const e=run*(count-j-1)/count,v=south+e,y=.072+(j+1)*rise/count;
   F.b(0,y/2,(north+v)/2,(half+e)*2,y,v-north,'#bcafa2');
   F.b(0,y-.038,v,(half+e)*2,.073,.055,'#ebe1d3');
   for(let s of sides)F.b(s*(half+e),y-.039,(north+v)/2,.052,.075,v-north,'#ded3c3');
 }
 F.paving(0,(south+north)/2,2*half-.06,south-north-.064,H+.006,'#f2eeeb','石板',8);
 F.b(0,H-.084,north+.164,half*2,.181,.344,'#615d58');
 F.b(0,H-.298,north+.15,half*2,.256,.347,'#484842');
 F.paving(0,-206.38,7.326,4.523,H+.02,'#c2b4af','石板',3);
 F.b(0,H+.091,-206.38,3.087,.184,2.483,'#683d36');
 F.b(0,H+.201,-206.38,3.091,.055,2.501,'#75473a');
 F.disc(0,H+.31,-206.38,.219,.338,.199,'#b6b5b1',24);
 F.disc(0,H+10.206,-206.38,.069,.124,19.64,'#d3d3d1',20);
 F.disc(0,H+20.123,-206.38,.091,.111,.218,'#c3c0b3',16);
 F.link([.122,H+.255,-206.34],[.092,H+20.14,-206.34],.012,'#797975',5);
 F.block(0,-206.38,3.073,2.464);
 flagFabric(F.sub(0,-206.38,-2.797),H+19.895,2.94);
 texture('旗台东侧宣传栏',1024,576,(g,w,h)=>{
   const gr=g.createLinearGradient(0,0,w,h);
   gr.addColorStop(0,'#a4212a');gr.addColorStop(.58,'#9f1825');gr.addColorStop(1,'#792024');g.fillStyle=gr;g.fillRect(0,0,w,h);
   for(let j=0;j<5;j++){
     g.beginPath();g.moveTo(0,h);
     for(let x=0;x<=w;x+=5)g.lineTo(x,467+27*sin(x/138+j*.28)+14*sin(x/59)+j*16);
     g.lineTo(w,h);g.fillStyle=['#cc7947','#a04d37','#b96a44','#8f392e','#784232'][j];g.fill();
   }
   g.textBaseline='middle';g.textAlign='center';g.fillStyle='#f8deb9';g.font='bold 46px "Microsoft YaHei"';
   g.fillText('社会主义核心价值观',512,94);
   g.fillRect(150,144,724,3);
   g.font='bold 58px "Microsoft YaHei"';g.fillStyle='#fbe8cb';
   ['富强 民主 文明 和谐','自由 平等 公正 法治','爱国 敬业 诚信 友善'].forEach((line,j)=>{
     line.split(' ').forEach((t,k)=>g.fillText(t,205+206*k,212+j*95))
   })
 });
 for(const s of sides){
  const x=s*(s>0?14.832:14.616),D=F.sub(x,-194.156,-s*.28);
  F.b(17.656*s,H+.094,-192.413,16.365,.19,11.047,'#637738');
  F.paving(17.656*s,-192.413,16.365,11.046,H+.192,'#819d52','草甸',3);
  F.b(9.409*s,H+.104,-192.45,.189,.257,11.113,'#d2cec2');
  // The outer flights terminate at stone cheek walls on either side of the central stair.
  F.b(s*17.635,.513,-185.681,16.28,.989,2.549,'#b8ae9f');
  F.paving(s*17.635,-185.681,16.26,2.54,1.014,'#809251','草甸',3);
  F.b(s*9.409,.563,-185.679,.193,1.12,2.553,'#c8bca9');
  F.block(s*17.566,-185.68,16.474,2.587);
  for(let i=0;i<13;i++){
    const x=s*(10.102+i*1.254);
    F.b(x,.531,-184.42,1.237,1.047,.263,i%3===2?'#cabcab':'#b4afaa');
    F.b(x,1.074,-184.42,1.241,.063,.276,'#e0d8ca')
  }
  F.b(17.634*s,H+.104,-197.927,16.394,.269,.165,'#d1c9b9');
  F.instance('proto_greenPom',s*12.03,H+.239,-188.975,1.47,.235,1.587);
  F.block(12.03*s,-188.975,2.463,2.46);
  for(let u of s===-1?[-2.34,2.34]:[0]){
    D.disc(u,H+2.421,0,s<0?.198:.352,s<0?.217:.417,4.782,'#343637',12);
    D.b(u,H+4.184,0,s<0?.615:1.04,.582,.603,'#363b3a');
    D.block(u,0,.689,.718)
  }
  D.b(0,H+6.594,0,8.473,4.914,.374,'#302e2d');
  D.b(0,H+6.594,.204,8.201,4.641,.051,'#575754');
  if(s>0)D.plane(0,H+6.594,.251,8.377,4.834,'旗台东侧宣传栏');
  else for(let k=-6;k<7;k++)D.b(.62*k,H+6.594,.235,.016,4.63,.019,'#484742');
  for(let k=-4;k<=4;k++)D.b(1.006*k,H+6.594,-.238,.068,4.807,.119,'#545457');
  for(let t of sides)D.b(0,H+6.594+1.789*t,-.221,8.206,.091,.147,'#4c4d4f');
  vessel(s*24.081,-204.368,block,H);
  shoreLight(F,s*18.117,-214.079,2.562,H,block);
  shoreLight(F,s*18.215,-242.913,3.349,.058,block);
  F.paving(s*39.16,-201.52,25.36,4.187,.12,'#e4e1d8','石板',5);
  F.b(s*36.74,.141,-214.485,24.969,.226,.393,'#c0c1b0');
  const globe=F.sub(s*12.979,-263.472);
  // On the close crop of the library axis both stone bases stand on
  // a continuous tiled return with a narrow band in the paving behind it.
  globe.paving(s*.384,-3.351,4.034,9.563,.119,'#d9d5cd','石板',5.1);
  globe.paving(s*2.46,-3.269,.138,9.401,.126,'#a3a49e');
  globe.b(0,.138,0,1.512,.178,1.484,'#69665e');
  globe.b(0,.251,0,1.409,.068,1.403,'#a6a299');
  globe.disc(0,.342,0,.511,.502,.128,'#615f5a',36);
  globe.disc(0,.402,0,.519,.56,.066,'#8d897f',36);
  stoneGlobe(...globe.p(0,1.057,0),.799,s>0?'#ffebe3':'#e1ebef','两仪石 · 晶粒');
  F.block(s*12.979,-263.472,1.548,1.557);
  for(let j=0;j<3;j++){
    F.instance('proto_tree'+(9+j),s*(27.053+j*6.369),.039,-267.492-j*.696,1.069-.051*j,j*1.855,1.23-.081*j)
  }
 }
 // Grass between the stone revetment and the line of street trees.
 F.paving(0,-266.875,36.32,.794,.144,'#b6aea7','石板',5.1);
 const border=data.waters.find(t=>t.id===1465498701).p.slice(0,5);
 F.poly([...border, [46.41,-248.297],[-.13,-246.113],[-49.59,-250.77]],.067,'#9aac5d','草甸',6);
 for(let j=1;j<border.length;j++){
   const [a,b]=border[j-1],[c,d]=border[j],w=hypot(a-c,b-d),ang=Math.atan2(b-d,c-a),M=F.sub((a+c)/2,(b+d)/2,ang);
   M.b(0,.137,0,w+.088,.213,.467,'#5d6263');
   M.b(0,.267,0,w+.096,.073,.564,'#c2bdaa');
   for(let k=0;k<w-1;k+=2.02)M.b(k-w/2,.157,.24,.021,.18,.018,'#c9bdab')
 }
 for(let j=-6;j<=6;j++)rect(0,-253+j*1.115,10,.491,.131,'#fbf5e6')
}
// The Moshui runs along the north side of the old teaching district.
// Keep the same centre line for water, stone coping, and collision tests.
export function riverside(data,block){
 group('墨水河／青石护坡、岸边坐凳和两侧平桥');
 const path=data.waterways.find(q=>q.id===510567629).p,F=frame(0,0,0,block);
 const stream=seeded(226335);
 function inset(x){
   const i=path.findIndex(([a])=>a>x);
   const [u,z]=path[i-1],[v,t]=path[i];return [x,z+(t-z)*(x-u)/(v-u)]
 }
 // Reproduce both low straight pond edges and the curve beyond the side bridges.
 for(const k of sides){
   const left=k<0?-188.92:58.217,right=k<0?-59.097:188.241;
   const strip=[inset(left),...path.filter(([x])=>x>left&&x<right),inset(right)];
   function offset(d){
     return strip.map(([x,z],i)=>{
       const [u,v]=strip[Math.max(0,i-1)],[q,t]=strip[Math.min(strip.length-1,i+1)];
       const a=Math.atan2(z-v,x-u),b=Math.atan2(t-z,q-x);
       const m=!i?b:i===strip.length-1?a:(a+b)*.5,scale=!i||i===strip.length-1?d:d/cos((a-b)*.5);
       return [x-sin(m)*scale,z+cos(m)*scale]
     })
   }
   for(const j of sides){
     F.line(offset(j*4.092),.478,.138,'#5c615f');
     F.line(offset(j*4.174),.195,.144,'#b1aea1');
     F.line(offset(j*4.508),.331,.064,'#94995c','草甸',2.9);
   }
   // Slab jointing follows the arc. The cap is almost flush with the grass.
   for(let j=1;j<strip.length;j++){
     const [u,v]=strip[j-1],[x,z]=strip[j],l=hypot(x-u,z-v);
     const T=F.sub(u,v,Math.atan2(v-z,x-u));
     for(let s of sides){
       T.b(l/2,.079,s*4.048,l+.148,.118,.362,'#60625d');
       for(let t=.661;t<l-.141;t+=2.123)T.b(t,.141,s*4.078,.023,.014,.463,'#373d3e')
     }
     if(j===1&&k===1||j===strip.length-1&&k===-1)continue;
     // A low hedge and whitewashed trees as seen in the November walk-through.
     const median=12.691;
     if(l>22.1){
       T.b(l*.5,.321,median,l-4.78,.548,1.151,'#415039');
       for(let t=2.46;t<l-2;t+=1.013){
         T.instance('proto_bush2',t,.041,median+stream()*.23,.731+stream()*.117,stream()*6,.665+stream()*.217)
       }
     }
     for(let i=0;i<Math.floor(l/32);i++){
       const b=T.sub(l*(i+.351)/Math.floor(l/32),10.741,PI);
       b.b(0,.14,0,2.383,.119,.937,'#8e8880');
       for(let s of sides)b.b(s*.825,.317,0,.206,.334,.453,'#807769');
       for(let e=-1;e<=1;e++)b.b(0,.522,e*.17,2.058,.096,.148,'#795440');
       b.block(0,0,2.077,.486)
     }
   }
   // Low parapets hidden behind clipped hedges, leaving the service roads free.
   const x=k>0?53.101:-54.398,z=k>0?-229.126:-228.852,turn=k>0?.0082:-.0137;
   const bridge=F.sub(x,z,turn);
   for(let s of sides){
     const X=s*4.131;
     bridge.b(X,.197,0,1.093,.344,18.478,'#a6a092');
     bridge.b(X,.391,0,1.115,.062,18.519,'#c7c2b1');
     bridge.b(X,.584,0,.912,.379,18.026,'#415635');
     for(let j=-10;j<=10;j++)bridge.instance('proto_greenPom',X,.376,j*.881,.521,.716*j,.561+stream()*.096);
     for(let v of sides)bridge.b(X,.31,v*9.102,1.205,.587,.495,'#c7bda6')
   }
 }
}
// Use the photograph-specific species without changing the placement RNG for
// the rest of the campus. Instances keep their surveyed planting positions.
export function riversideTrees(data){
 const route=data.waterways.find(q=>q.id===510567629).p;
 for(const item of data.instances){
   const [n,x,,z,k,,h]=item,u=Math.abs(x);
   if(!n.startsWith('proto_tree')||u<59.21||u>185.11||z< -326||z>-207)continue;
   const i=route.findIndex(([a])=>a>x),[l,b]=route[i-1],[r,t]=route[i];
   const offset=z-(b+(x-l)*(t-b)/(r-l));
   if(n.startsWith('proto_treePlane')&&offset< -5.2&&offset> -19.83){
      item[0]='proto_treeGinkgo';item[4]=.677*k;item[6]=.739*h;
   }else if(n.startsWith('proto_treePlane')&&offset< -19.83&&offset> -51.673){
      item[0]=u<123&&u>67?'proto_treeGinkgo':n;item[4]=.726*k;item[6]=.761*h;
   }else if(n==='proto_treeWillow'&&offset>2.231&&offset<11.55){
      item[4]=k*.864;item[6]=h*.916;
   }
 }
}
export function southAxis(data,block){
 material();dragon();taishan(data,block)
}

// The two aerials show a dense stand between the eastern gate wall and
// the cross street. Keep the camera approach, paths and roads unobstructed.
export function southGrove(data){
 const R=seeded(393812);
 const clear=new Map();
 const hash=(x,z)=>Math.floor(x/6)*1024+Math.floor(z/6);
 const put=(x,z)=>{
   const k=hash(x,z);
   if(!clear.has(k))clear.set(k,[]);
   clear.get(k).push([x,z])
 };
 const stem=/^proto_(tree|lamp)/;
 for(let [name,x,,z] of data.instances)if(x>-222&&x<234&&z>-120&&z<65&&stem.test(name))put(x,z);
 const ways=[];
 for(let q of [...data.roads,...data.walks,...data.pathLinks]){
   for(let i=1;i<q.p.length;i++){
     const a=q.p[i-1],b=q.p[i];
     if(Math.min(a[1],b[1])>52||Math.max(a[1],b[1])< -112||Math.min(a[0],b[0])>220||Math.max(a[0],b[0])< -220)continue;
     ways.push([a,b,q.w?q.w*.5+1.4:6.22])
   }
 }
 function settings(x,z,spacing){
   if(!inside(x,z,data.boundary)||ways.some(([a,b,t])=>dist(x,z,a,b)<t))return false;
   if(data.boundary.some((a,i)=>dist(x,z,a,data.boundary[(i+1)%data.boundary.length])<1.924))return false;
   const k=hash(x,z);
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
     const points=clear.get(k+u*1024+v);
     if(points&&points.some(([a,b])=>hypot(a-x,b-z)<spacing))return false
   }
   return true
 }
 for(let j=0;j<12;j++)for(let i=0;i<28;i++){
    const x=46.954+i*4.63+(R()-.5)*1.59,z=-26.98+j*4.914+R()*1.751;
    if(!settings(x,z,3.529)||Math.abs(z)<1.489&&x<78)continue;
    put(x,z);
    const name=R()<.103?'proto_tree'+(i%9):'proto_treePoplar';
    instantiate(name,x,.025,z,.906+.409*R(),6.28*R(),1.114+R()*.499)
 }
 for(let i=0;i<195;i++){
   const x=73.464+115*R(),z=-89.781+44.831*R();
   if(!settings(x,z,4.254)||x>136&&x<155)continue;
   put(x,z);
   instantiate(i%6===0?'proto_treeBloom0':'proto_tree'+i%9,x,.016,z,.884+R()*.433,6.28*R(),.982+R()*.488)
 }
 for(let i=0;i<142;i++){
   const x=-94.229+47.471*R(),z=-20.863+37*R();
   if(!settings(x,z,3.816)||Math.abs(z)<1.482&&x>-78||x<-80&&z<-3.26)continue;
   put(x,z);
   instantiate(i%7===0?'proto_tree2':'proto_treePoplar',x,.034,z,.947+.288*R(),6.28*R(),1.226+.339*R())
 }
 // The news photograph shows the white office podium beyond the
 // lower western crowns. Keep the taller poplars next to the east wall.
 for(const t of data.instances){
   const [n,x,,z]=t;
   if(n!=='proto_treePoplar'||x< -119||x> -57||z< -19||z>18)continue;
   const taper=Math.max(0,Math.min(1,(-x-57)/12, (x+119)/19));
   t[6]*=1-.307*taper;
 }
 for(let i=0;i<406;i++){
   const x=49.09+R()*85.315,z=-23.453+R()*26.548;
   if(!settings(x,z,.914))continue;
   put(x,z);
   instantiate('proto_bush'+i%4,x,.024,z,.741+.536*R(),6.28*R(),.399+R()*.68)
 }
}
