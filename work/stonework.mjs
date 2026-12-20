// Original architectural geometry for the stone memorial gate and Bijia Pavilion.
// The sweep of each corner is a surface (not a planar texture). Tile ribs sit
// on the surface, so they remain legible from the flight camera as well.
import {PI,sin,cos,group,face,texture,tone,rock,hypot} from './mesh.mjs';
import {frame,seeded,sides,keepClear,marble,clad,inscription} from './site-kit.mjs';
import {bed,shrubs,concrete,white,ash,solid,arc} from './streetscape.mjs';
import {qianti} from './qianti.mjs';
import {summit} from './terrain.js';
const R=seeded(50316),ivory='#dfded4',shale='#64696a',tile='#777a78',limestone='#c4c4bb',shadow='#969892',warm='#aba48d';
export function carving(){
 texture('云雷镂空',1024,256,(c,w,h)=>{
   const loop=(off,col,width)=>{
    c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';
    for(let i=0;i<8;i++){
     c.save();c.translate(64+128*i,127+off);if(i%2)c.scale(-1,-1);
     c.beginPath();c.moveTo(-75,111);c.bezierCurveTo(-58,30,33,27,34,-34);c.bezierCurveTo(34,-115,-60,-96,-57,-36);c.bezierCurveTo(-56,12,16,-3,-14,-44);c.stroke();
     c.beginPath();c.moveTo(-5,33);c.bezierCurveTo(39,-5,71,89,24,95);c.bezierCurveTo(-18,97,-7,38,19,66);c.stroke();
     c.beginPath();c.moveTo(-7,-92);c.lineTo(32,-124);c.stroke();c.restore()
    }
   };
   loop(5,'#696961',27);loop(0,'#b9b8ae',23);loop(-4,'#e2ddcc',5);
   for(let y of [3,244]){c.fillStyle='#b3b4ad';c.fillRect(0,y,1024,11)}
 },true);
 texture('浮雕回纹',768,128,(c,w,h)=>{
   c.fillStyle='#b9b8ae';c.fillRect(0,0,w,h);
   for(let i=0;i<6;i++)for(let [off,col] of [[3,'#8e8b83'],[-3,'#e8e6dd'],[0,'#c4c2b5']]){
     c.lineWidth=8;c.strokeStyle=col;c.beginPath();
     for(let [x,z] of [[0,107],[111,107],[111,18],[18,18],[18,80],[77,80],[77,45],[51,45],[51,54]])c.lineTo(x+i*128,z+off);
     c.stroke()
   }
 });
 group('proto_stoneLion');
 const F=frame(0,0);
 F.b(0,.12,0,.784,.24,.91,limestone);
 rock(0,.57,-.049,.276,.474,.298,limestone,.096,1);
 rock(0,.953,.09,.319,.349,.323,ivory,.127,1);
 rock(0,.916,.312,.204,.147,.154,ivory,.115);
 rock(0,.984,.439,.089,.066,.061,shadow);
 for(let i=0;i<14;i++){
   let a=i*PI/7;
   rock(.308*cos(a),.965+.329*sin(a),.013,.103,.1,.104,limestone,.086)
 }
 for(let j of sides){
  rock(j*.216,.372,-.067,.159,.202,.204,limestone,.155);
  rock(j*.112,1.066,.366,.053,.046,.051,shadow,.024);
  F.link([j*.179,.736,.15],[j*.179,.298,.256],.098,ivory,8);
  rock(j*.178,.295,.317,.104,.067,.132,ivory,.036);
  F.link([j*.285,1.138,.128],[j*.271,1.247,.087],.093,ivory,7,.047)
 }
}
export function roof(F,y,w,d,h,k=.34,pagoda=false){
 // hipped cap, shallow beam ends and upturned ridge finials
 const ridge=pagoda?.078:Math.max(.38,(w-d)*.418);
 const half=w*.5,deep=d*.5;
 function point(i,u,t){
  let e=i%2===0?half:deep,n=i%2===0?deep:half;
  let x=u*((1-t)*e+(i%2===0?ridge:.006)*t),v=n*(1-t)+(i%2?ridge:0)*t;
  let Y=y+h*(.49*t+.51*t*t)+k*Math.pow(Math.abs(u),3.92)*(1-.813*t);
  return [i===0?x:i===2?-x:i===1?v:-v,Y,i===0?v:i===2?-v:i===1?-x:x]
 }
 F.b(0,y-.13,0,w*.793,.256,d*.781,limestone);
 for(let i=0;i<4;i++){
   let n=Math.max(6,Math.round((i%2?d:w)/.221)),m=4;
   for(let a=0;a<n;a++){
    let u=a*2/n-1,v=(a+1)*2/n-1;
    for(let j=0;j<m;j++){
      let t=j/m,T=(j+1)/m,A=point(i,u,t),B=point(i,v,t),C=point(i,v,T),D=point(i,u,T);
      face([A,B,C,D].map(p=>F.p(...p)),(a+j)%4?tile:shale,null,null,false,[.79,.81,.97,1]);
      if(a%2===0||!pagoda)F.link(A,D,.042,'#93928b',5,.034);
      if(!j){
        const lo=A=>[A[0],A[1]-.148,A[2]];
        face([lo(A),lo(B),B,A].map(p=>F.p(...p)),limestone);
        F.link(lo(A),lo(B),.051,shadow,5);
      }
    }
   }
   for(let j=0;j<m;j++)F.link(point(i,1,j/m),point(i,1,(j+1)/m),.083,concrete,8);
   let p=point(i,1,0),q=[p[0]*1.033,p[1]+.146,p[2]*1.08],v=[p[0]*1.055,p[1]+.357,p[2]*1.15];
   F.link(p,q,.11,limestone,8,.082);F.link(q,v,.082,concrete,7,.029);
   rock(...F.p(...q),.086,.117,.083,ivory,.09);
 }
 if(!pagoda){
  F.b(0,y+h+.045,0,ridge*2+.081,.192,.199,limestone);
  for(let i of sides){
   F.link([i*ridge,y+h+.047,0],[i*(ridge+.262),y+h+.402,0],.103,concrete,8,.067);
   F.disc(i*(ridge+.17),y+h+.382,0,.057,.163,.255,limestone,8)
  }
 }
}
function beams(F,y,w,d,n){
 F.b(0,y-.266,0,w*.795,.259,d*.623,ivory);
 for(let j=0;j<n;j++){
   let x=(j/(n-1)-.5)*w*.68;
   F.b(x,y-.183,0,.198,.198,d*.991,limestone);
   F.b(x,y-.425,0,.29,.192,d*.738,shadow);
   for(let s of sides){
    F.b(x,y-.365,s*d*.377,.302,.129,.213,ivory);
    F.link([x,y-.635,s*d*.21],[x,y-.221,s*d*.423],.106,concrete,5,.072)
   }
 }
}
export function lizhi(data,block){
 group('励志坊／石阶与三门五楼');
 const A=frame(262.096,-424.21,.0288,block);
 keepClear(data,[[262,-424,38.41,42.65],[262,-416,7,108]]);
 A.paving(1.79,.021,33.28,33.46,.104,'#e3e0d4','石板',6);
 A.paving(0,.021,5.63,79.18,.093,'#d6cdbe','石板',4);
 const h=.995;
 for(let i=0;i<6;i++){
   let d=11.173-i*.829,w=18.47-i*.043,y=.245+i*.15;
   A.b(0,y-.078,0,w,.156,d,'#bab8ad');
   A.paving(0,0,w,d,y+.005,'#ece6dc','石板',4.865)
 }
 (data.platforms??=[]).push([A.x,A.z,18.375,6.989,h,2.329,A.a]);
 for(let x of [-7.327,-3.463,3.463,7.327]){
    const F=A.sub(x,0),mid=Math.abs(x)<5,h2=mid?8.965:7.431;
    F.block(0,0,1.18,3.715);
    for(let [y,w,t,d,c] of [[1.16,1.36,.334,4.023,limestone],[1.411,1.136,.18,3.796,ivory],[1.529,.997,.171,1.385,shadow],[1.696,.917,.218,1.226,concrete]]){
      F.b(0,y,0,w,t,d,c)
    }
    clad(F,0,(1.751+h2)/2,0,.778,h2-1.751,.786,marble,'#f2efe7',2.48);
    for(let k of sides){
      const M=F.sub(0,0,k<0?PI:0);
      M.b(0,3.901,.425,.561,4.159,.064,'#b9b9b0');
      M.b(0,3.901,.47,.436,4.03,.048,ivory);
      M.plane(0,3.974,.501,.273,3.822,'浮雕回纹','#ebe7d6',.167,11);
      M.b(0,1.761,1.326,.896,.533,1.025,limestone);
      M.b(0,2.071,1.326,1.049,.164,1.162,ivory);
      M.instance('proto_stoneLion',0,2.158,1.325,.814);
      for(let i=0;i<4;i++)M.b(0,2.264+i*.32,.946-.116*i,.636,.302,.481,limestone);
      for(let i of sides)M.link([0,5.13,.27],[i*.811,6.234,.234],.151,limestone,6,.089)
    }
    for(let y of [6.26,h2-.127])F.b(0,y,0,1.015,.206,1.197,ivory)
 }
 for(let s of sides){
   const F=A.sub(5.399*s,0);
   F.b(0,6.173,0,3.916,.306,.671,concrete);F.b(0,7.515,0,4.025,.386,.792,ivory);
   F.b(0,6.79,0,3.39,.721,.29,shadow);
   for(let k of sides){
      let V=F.sub(0,0,k<0?PI:0);
      V.plane(0,6.787,.247,3.224,.623,'云雷镂空','#ffffff',1.013);
      V.plane(0,6.173,.346,3.376,.218,'浮雕回纹');
      V.plane(0,5.832,.237,3.319,.487,'云雷镂空');
      V.b(0,6.809,.285,.86,.759,.134,concrete);
      for(let j=0;j<12;j++){
       let a=j*PI/6;
       V.link([.165*cos(a),6.809+.165*sin(a),.374],[.307*cos(a+.14),6.809+.307*sin(a+.14),.395],.059,ivory,6,.036)
      }
   }
   beams(F,7.951,4.613,1.933,5);roof(F,7.958,4.713,2.196,.689,.267);
   let G=A.sub(7.328*s,0);G.b(0,7.842,0,.974,1.243,.948,limestone);
   beams(G,8.729,1.813,1.838,3);roof(G,8.728,1.902,1.944,.51,.176)
 }
 A.b(0,6.978,0,6.931,.331,.764,ivory);
 A.b(0,7.997,0,6.782,1.567,.71,limestone);
 A.b(0,8.981,0,7.874,.309,.961,ivory);
 for(let s of sides){
   let C=A.sub(0,0,s>0?0:PI);
   C.plane(0,6.503,.227,6.292,.679,'云雷镂空','#fff',2);
   C.plane(0,6.986,.39,6.263,.264,'浮雕回纹','#fff',2);
   C.b(0,8.018,.401,5.02,1.413,.132,ivory);
   C.b(0,8.019,.482,4.772,1.161,.083,'#929287');
   inscription(C,s>0?'文于学博':'道于行笃',0,8.023,.553,4.37,.998,'#f6cb68',false,'STKaiti');
   for(let i of sides){
     C.plane(2.84*i,8.015,.411,.567,1.21,'云雷镂空','#fff',.25);
     C.link([i*2.047,6.883,.193],[i*3.379,5.332,.193],.184,limestone,7,.127)
   }
 }
 beams(A,9.581,8.784,2.556,9);roof(A,9.563,8.976,2.666,1.068,.432);
 group('励志坊／树荫和沿阶花境');
 for(let i of sides){
   for(let j of sides){
    A.instance('proto_treeWillow',i*(12.808+R()*1.746),.06,9.57*j,1.128,R()*6.2,1.148);
    A.instance('proto_treePlane0',i*10.863,.06,18.41*j,.904,R()*6.2);
    A.instance('proto_bench',i*11.13,.106,j*5.797,1,-i*PI/2);
    let p=arc(i*5.119,j*12.437,3.156,0,PI*2,29);
    solid(A,p,.105,.229,'#7b9452','#c3beae','草甸',2.251);
    shrubs(A,arc(i*5.119,j*12.437,2.683,0,PI*2,24),.614,'proto_bush2',.238);
    for(let n=0;n<12;n++){
     let r=R()*2.012,a=n*2.392;
     A.instance('proto_bush'+n%3,i*5.119+r*sin(a),.228,j*12.437+r*cos(a),.968+R()*.344,a,1.025+R()*.32)
    }
   }
   bed(A,10.641*i,0,2.662,6.316,null);
   for(let k=-2;k<=2;k++)A.instance('proto_greenPom',10.683*i,.248,k*1.204,.96,R()*6,.725);
   A.instance('proto_lamp',8.071*i,.12,17.523,.889);
   for(let j=0;j<6;j++)A.instance('proto_tree'+(j%3+3),16.47*i,.043,j*6.864-17.453,.91+R()*.273,R()*5)
 }
}
export function flagFabric(F,top,width){
 texture('五星红旗',768,512,(g,w,h)=>{
   g.scale(w/30,h/20);g.fillStyle='#d82018';g.fillRect(0,0,30,20);g.fillStyle='#ffdb31';
   for(let [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    const a=r>1?-PI/2:Math.atan2(5-y,5-x);g.beginPath();
    for(let k=0;k<=10;k++){
     const t=a+k*PI/5,s=k%2?.381966:1;g.lineTo(x+s*r*cos(t),y+s*r*sin(t))
    }
    g.closePath();g.fill()
   }
 });
 const P=(u,v)=>F.p(.005+u*width,top-width*(v*2/3+.081*u-.043*sin(u*7.41-.7*v)*u),width*.1*sin(u*8.86-v)*u);
 for(let i=0;i<32;i++)for(let j=0;j<8;j++){
  let a=i/32,b=j/8,c=(i+1)/32,d=(j+1)/8,uv=[[a,d],[c,d],[c,b],[a,b]];
  face(uv.map(el=>P(...el)),'#fff','五星红旗',uv)
 }
}
function hillFlag(F){
 F.disc(0,3.371,0,.043,.065,6.742,'#a8aaab',12);
 F.disc(0,.395,0,.181,.219,.721,concrete,12);
 rock(...F.p(0,6.754,0),.091,.091,.091,'#b8aea2',.015);
 flagFabric(F,6.62,2.672)
}
export function summitPavilion(data,block){
 group('笔架山／乾惕亭西侧接道');
 const A=frame(summit.x,summit.z,.0473,block);
 keepClear(data,[[A.x,A.z,48,40],[-886,-189,50,34],[-899,-207,22,21],[-841,-203,44,23]]);
 A.line([[-11.79,-1.538],[-8.516,-1.331],[-4.766,-.769],[0,0]],3.428,.217,'#d3c7b1','石板',4.621);
 qianti(data,A.sub(0,0,-.162));
 group('笔架山／峰顶旗台');
 hillFlag(A.sub(-1.25,-7.492,2.84));
 group('笔架山／花岗岩出露与林缘');
 for(let i=0;i<82;i++){
   let t=i*2.391,a=6.416+R()*13.084,x=a*cos(t),z=a*sin(t),r=.687+R()*1.648;
   if(a-r*1.26<5.48||x<0&&Math.abs(z)<3.86||x<4.87&&x>-4.87&&Math.abs(z)<5.26)continue;
   rock(...A.p(x,-.131+R()*.257,z),r*1.28,r*.721,r*.83,['#bb9981','#ae9277','#c4a68c','#997f6e'][i%4],.313,1);
   if(r>1.56)A.block(x,z,r*1.87,r*1.266);
   if(i%3===0)A.instance('proto_bush'+i%4,x+1.54,0,z-.66,1.046,R()*6)
 }
 for(let i=0;i<32;i++){
   let a=i*.77,r=19+R()*9;
   let x=r*cos(a),z=r*sin(a);
   if(x<-8&&Math.abs(z)<10||x>4&&Math.abs(z)<12)continue;
   A.instance('proto_tree'+(9+i%3),x,.03,z,.658+R()*.422,R()*3)
 }
}

// Vegetation flanking the two higher paths. Trail geometry is laid in trail.mjs.
export function mountainPath([x,z],[a,b],idx){
 const length=hypot(a-x,b-z);if(length<.006)return;
 const A=frame(x,z,Math.atan2(a-x,b-z));
 if(idx%2===0){
   for(let s of sides){
     A.instance('proto_bush'+(idx%3),s*(1.813+R()*.693),.013,length*.5,.541+R()*.352,R()*3);
     if(idx%4===0&&R()>.32)rock(...A.p(s*(2.456+R()*.575),.012,.2),.451+R()*.677,.146+R()*.496,.601+R()*.807,'#9c8874',.312,1);
     if(idx%5===0){
       const n=9+Math.floor(R()*3),u=s*(3.05+R()*1.329),k=.618+R()*.361,a=R()*5;
       const [tx,tz]=A.xz(u,.566);
       if(tx<-868||tx>-848||Math.abs(tz+180)>6.2)A.instance('proto_tree'+n,u,-.136,.566,k,a)
     }
   }
 }
}
