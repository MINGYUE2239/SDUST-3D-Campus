// Weihe Road pedestrian underpass. Profile shared with walking, export,
// terrain cuts and tests. School panoramas locate the mouths. The 2023
// stair photographs constrain the finishes and the campus-facing inscription.
import {PI,face,texture,group,tone} from './mesh.mjs';
import {frame,seeded,sides} from './site-kit.mjs';
import {subway as S,stairGrade} from './market-plan.js';
import {glyph,dash,print,fill,disc} from './market-print.mjs';
import {relief} from './market-letters.mjs';
const R=seeded(7228),D=S.deck,B=S.bottom,N=S.arm-3,L=S.flight,soffit=B+S.clear,cap=D+3.54;
const cream='#fff9f5',strip='#a35132',clay='#b66a4d',brass='#ac805a',slate='#313738',light='#fffbee';
const tile='北街 · 陶棕碎拼',wall='北街 · 地道卡扣板',tread='北街 · 灰麻踏面',lampTile='北街 · 顶灯';
const nosing='北街 · 止滑踏石',stud='北街 · 触感点阵',skin='北街 · 赤陶拼缝';
function finishes(){
 texture(tile,768,768,(g,w,h)=>{
   fill(g,'#e4ccb1',0,0,w,h);
   // Square tesserae on sheets. Group joints stay visible at a distance.
   const c=['#753627','#562629','#281f20','#ad6744','#c57957','#d69669','#ebb68e','#ebc1a5','#e8b996','#f9dfca','#f9e0c7','#fbe4ce','#fce5cd','#fff3db','#f7d8b4'];
   for(let j=0;j<64;j++)for(let i=0;i<64;i++){
     const x=i*12,y=j*12;
     fill(g,c[Math.floor(R()*c.length)],x+.54,y+.54,10.98,10.98);
     fill(g,'#ffe2c442',x+.55,y+.5,10.4,1.07);
     fill(g,'#4b271629',x+11,y+.51,.85,11)
   }
   for(let i=0;i<4;i++){fill(g,'#7c563037',i*192,0,1.5,h);fill(g,'#69473334',0,i*192,w,1.5)}
 });
 texture(wall,256,256,(g,w,h)=>{
   fill(g,'#faf8f1',0,0,w,h);
   for(let j=0;j<4;j++){
     fill(g,'#6554491a',j*64,0,.86,h);fill(g,'#fffbf8',j*64+1,0,.6,h)
   }
   fill(g,'#5543371f',0,0,w,.75)
 });
 for(const name of [tread,nosing,stud])texture(name,512,512,(g,w,h)=>{
   fill(g,name===stud?'#d8c9b8':'#dfd7cb',0,0,w,h);
   for(let i=0;i<43000;i++)fill(g,i%4?'#392f2b2e':'#fff9dc9a',R()*w,R()*h,R()*2.6,R()*2.4);
   for(let i=0;i<(name===tread?4:1);i++)fill(g,'#66544994',0,i*128,w,1.86);
   for(let i=0;i<2;i++)fill(g,'#68584b83',i*256,0,1.39,h);
   if(name===stud)for(let i=16;i<512;i+=32)for(let j=16;j<512;j+=32){
      disc(g,'#736555',i,j+1.1,9.1);disc(g,'#f8e9d3',i,j-.6,8.36);disc(g,'#c8b5a0',i,j+.59,7.59)
   }
 });
 texture(skin,384,384,(g,w,h)=>{
   fill(g,'#fbe8de',0,0,w,h);
   for(let i=0;i<6;i++){
     fill(g,'#3b241c35',i*64-.25,0,1.3,h);
     fill(g,'#ffefda9c',i*64+1,0,1.1,h)
   }
   for(let i=0;i<11600;i++)fill(g,i%2?'#3b201114':'#fffff924',R()*w,R()*h,1,1);
 });
 texture(lampTile,16,16,(g)=>fill(g,'#fff4e3',0,0,16,16))
}
function panel(F,l,r,b,c,t,d,v,col,tex,scale=2.4,back=false){
 const q=[[l,b],[r,c],[r,d],[l,t]];
 face(q.map(([x,y])=>F.p(x,y,v)),col,tex,tex?q.map(([x,y])=>[x/scale,-y/scale]):null,(v>0)!==back,[.86,.86,1,1])
}
function ribbon(F,s,l,r,a,b,h,col=strip,z=.013){
 panel(F,l,r,a-h/2,b-h/2,a+h/2,b+h/2,(3-z)*s,col)
}
function reveal(F,l,r,y0,y1,v,w,color,tex){
 const z=v-w/2;
 const q=[[l,y0,z],[r,y1,z],[r,y1,z+w],[l,y0,z+w]];
 face(q.map(a=>F.p(...a)),color,tex,tex?q.map(([x,,z])=>[x/2.45,z/2.45]):null)
}
function ceiling(F,l,r,y0,y1,porch=false){
 reveal(F,l,r,y0,y1,0,6.048,'#faf6f0',wall);
 // Two pairs of dark slots with a recessed lighting channel on each edge.
 for(let s of sides){
   if(!porch)for(let d of [.388,.854])
     reveal(F,l,r,y0-.027,y1-.027,d*s,.115,'#211e1c');
   reveal(F,l,r,y0-.018,y1-.018,s*2.473,.173,'#948778');
   reveal(F,l,r,y0-.038,y1-.038,s*2.452,.056,light,lampTile);
   reveal(F,l,r,y0-.067,y1-.067,s*2.733,.512,'#f9f5ee');
   reveal(F,l,r,y0-.069,y1-.069,s*2.971,.052,'#754937')
 }
 const n=Math.max(1,Math.round((r-l)/3.21));
 for(let j=0;j<n;j++){
    let p=(j+.49)/n,q=(j+.548)/n;
    const x=l+(r-l)*p,M=l+(r-l)*q,y=y0+(y1-y0)*p,H=y0+(y1-y0)*q;
    if(!porch){
      reveal(F,x-.034,M+.034,y-.032,H-.032,0,.675,'#99918a');
      reveal(F,x,M,y-.052,H-.052,0,.615,light,lampTile)
    }
    for(let s of sides){
      F.disc(x,y-.081,2.704*s,.061,.066,.03,'#968576',10);
      F.disc(x,y-.099,2.704*s,.048,.048,.016,'#fff8dd',10)
    }
 }
}
function railing(F,s,l,r,a,b){
 const v=s*2.88;
 F.link([l,a,v],[r,b,v],.033,'#999590',10);
 F.link([l,a+.016,v-s*.026],[r,b+.016,v-s*.026],.009,'#f6f4e8',6);
 F.link([l,a-.013,v-s*.025],[r,b-.013,v-s*.025],.008,'#4f4541',5);
 for(let i=0,n=Math.max(1,Math.round((r-l)/1.54));i<n;i++){
   const t=(i+.46)/n,x=l+t*(r-l),y=a+t*(b-a);
   F.link([x,y-.114,s*2.98],[x,y-.114,v],.023,'#7d7771');
   F.link([x,y-.114,v],[x,y,v],.015,'#c2c0bb');
   F.link([x,y-.114,s*2.993],[x,y-.114,s*2.953],.053,'#8a7f77',8)
 }
}
function exit(F,u,y,s,direction){
 const A=F.sub(u,2.955*s,s<0?0:PI);
 A.b(0,y,0,.393,.148,.065,slate);
 print(A,'紧急出口'+direction,0,y,.036,.376,.129,'#163d32',(g,w,h)=>{
   const c='#65fcad';
   glyph(g,direction,w*.235,100,w*.281,86,c);
   fill(g,c,w*.491,43,13,117);fill(g,c,w*.491,43,74,13);
   disc(g,c,w*.722,54,19);
   dash(g,c,17,[w*.569,105],[w*.63,72],[w*.724,95],[w*.864,84]);
   dash(g,c,20,[w*.725,75],[w*.641,122],[w*.748,129],[w*.775,171]);
   dash(g,c,17,[w*.648,117],[w*.572,165]);
 },90)
}
// Photographs show a cool landscape lightbox across the return. The
// illustration is newly drawn. The actual publicity artwork changes.
function mural(F,w,y,v,id){
 F.b(0,y,v,w+.09,1.693,.083,'#463d35');
 print(F,'归途灯箱'+id,0,y,v+.047,w,1.604,'#214267',(g,W,h)=>{
   const grad=g.createLinearGradient(0,0,0,h);
   for(let [k,c] of [[0,'#217dae'],[.48,'#70caee'],[.68,'#deedf2'],[.82,'#83b6d6'],[1,'#16517c']])grad.addColorStop(k,c);
   fill(g,grad,0,0,W,h);
   const sky=R()*.13+.22;
   for(let i=0;i<620;i++){
     let x=R()*W;
     disc(g,'#fffbf418',x,42+Math.sin(x*.029)*17+R()*32,5+R()*49,.7+R()*3)
   }
   for(let j=0;j<6;j++){
     g.fillStyle=['#acd2e8','#8cc4e1','#6aaacb','#4287b8','#286899','#134a6b'][j];
     g.beginPath();g.moveTo(0,h);
     for(let x=0;x<=W+3;x+=1.7){
        let t=x/W,shore=1-Math.exp(-4*Math.abs(t-sky));
        g.lineTo(x,h*(.65+j*.069)-shore*(45+R()*5+Math.sin(t*23+j)*15+Math.sin(t*64+3*j)*3))
     }
     g.lineTo(W,h);g.closePath();g.fill()
   }
   for(let j=0;j<110;j++)fill(g,'#d9f5ff66',(sky+(R()-.5)*.48)*W,146+R()*51,R()*31,.74)
 },286)
}

// Model the eave as a continuous folded skin. The inner face of the
// flared cut-out is visible at eye level, particularly from the forecourt.
const lip=-S.overhang,edge=3.318,top=cap+.472;
function hood(F,north){
 const c=clay;
 // Split the shoulder at each change of curvature, including the returned
 // south wing towards the road. Preserve the unbroken straight fascia.
 const crown=[ [lip,top],[.416,top],[2.096,top],[3.762,top],[5.439,top] ];
 for(let i=1;i<=8;i++){
   const a=.824*i/8;crown.push([5.439+2.711*Math.sin(a),top-2.711*(1-Math.cos(a))])
 }
 crown.push([8.013,2.421],[8.867,1.513],[9.811,.731],[10.379,.392],[10.731,D+.041]);
 const front=[[-.057,D-.019],[-.047,1.36],[-.058,1.825],[-.103,2.026],[-.171,2.17],[-.712,3.24],[-.827,3.446],[-.936,cap-.065],[-1.086,cap],[lip,cap],[lip,top]];
 for(let s of sides){
   // Link inner/outer skins along the curved opening. No opaque front jamb.
   for(let i=1;i<front.length;i++){
     const [a,b]=front[i-1],[x,y]=front[i];
     const q=[[a,b,3*s],[a,b,edge*s],[x,y,edge*s],[x,y,3*s]];
     face(q.map(p=>F.p(...p)),i===10?'#985235':'#a9684c',null,null,s<0);
     if(i<9){
       for(let o=0;o<2;o++){
         const v=(o?edge:3)*s;
         const q=[[a,b],[.027,b],[.027,y],[x,y]];
         face(q.map(([u,h])=>F.p(u,h,v)),o?clay:cream,o?skin:tile,
          q.map(([u,h])=>[u/(o?2.7:1.67),-h/(o?2.7:1.67)]),o?s<0:s>0)
       }
     }
     F.link([a,b,s*edge],[x,y,s*edge],.037,'#d6946b',7);
     F.link([a,b,s*3],[x,y,s*3],.019,'#80432f',6)
   }
   panel(F,lip,.027,cap,cap,top,top,edge*s,clay,skin,2.7,true);
   F.b(5.329,D+.039,3.255*s,10.808,.177,.24,'#88533b');
   F.b(5.324,D+.151,3.31*s,10.782,.054,.115,'#d49369');
   F.block((N-.047)/2,s*3.154,N+.047,.309);
 }
 F.b(lip-.012,cap+.229,0,.129,.452,6.642,'#b56946');
 F.b(lip-.083,cap+.034,0,.042,.064,6.629,'#834328');
 F.b(lip-.08,top-.019,0,.035,.044,6.629,'#d48c63');
 for(let s of sides)F.b(lip+.034,cap-.064,s*2.744,.147,.124,.464,'#be8159');
 for(let j=1;j<crown.length;j++){
   const [a,b]=crown[j-1],[x,y]=crown[j],v0=-edge,v1=edge;
   const surface=(s,t,v,w,h,col)=>{
     const P=(m,k)=>F.p(a+(x-a)*m,b+(y-b)*m+h,k);
     face([P(s,v+w),P(t,v+w),P(t,v),P(s,v)],col)
   };
   surface(0,1,v0,v1-v0,0,tone(c,.951+R()*.076));
   for(let side of sides){
     if(x>.027){
       const start=Math.max(.027,a);
       panel(F,start,x,D-.081,D-.081,b,y,side*edge,tone(c,.96+R()*.07),skin,2.7,true)
     }
     F.link([a,b,side*edge],[x,y,side*edge],.036,'#e19e71',6)
   }
   // Pale inset roof cassettes, 4 by 4 over the upper landing.
   if(j<=4)for(let i=0;i<4;i++){
     const v=v0+.144+i*1.594;
     surface(.031,.965,v,1.484,.014,'#9b573d');
     surface(.044,.952,v+.03,1.423,.022,'#cd8d66');
     surface(.075,.927,v+.115,1.25,.035,tone('#e4b891',.96+R()*.082))
   }
   F.link([a,b+.023,v0],[a,b+.023,v1],j<5?.018:.009,'#87462e',5)
 }
 if(north)return;
 // The campus mouth has a second return perpendicular to the stair.
 // A curved leading edge wraps down into the planting strip.
 const e=F.sub(6.994,-3.32,PI/2);
 // Local x points out toward the street; local z runs along the stair.
 const q=[[0,top],[1.249,top],[2.478,top],[3.716,top]];
 for(let i=1;i<=10;i++){
    const a=i*PI/20;
    q.push([3.716+1.707*Math.sin(a),top-1.707*(1-Math.cos(a))])
 }
 q.push([5.423,1.574],[5.423,.819],[5.423,D]);
 for(let j=1;j<q.length;j++){
    const [a,b]=q[j-1],[x,y]=q[j];
    const left=-3.132,right=3.135;
    const surface=(s,t,l,r,h,color)=>{
      const P=(m,v)=>e.p(a+(x-a)*m,b+(y-b)*m+h,v);
      face([P(s,r),P(t,r),P(t,l),P(s,l)],color)
    };
    surface(0,1,left,right,0,tone(clay,.928+R()*.068));
    for(let v of [left,right]){
      if(x>a+.001)panel(e,a,x,D-.026,D-.026,b,y,v,clay,skin,2.7,true);
      e.link([a,b,v],[x,y,v],.043,'#dda17e',5)
    }
    if(j<=3)for(let i=0;i<5;i++){
      const v=left+.102+1.213*i;
      surface(.071,.93,v,v+1.132,.011,'#d59c77');
      surface(.138,.862,v+.083,v+1.049,.023,'#edbc95')
    }
    if(j<=3||j>=13)e.link([a,b,left],[a,b,right],.019,'#85482e')
 }
 e.block(2.685,.002,5.389,6.282);
 for(let v of [-3.137,3.139])for(let h of [1.26,2.42])e.b(2.53,h,v,5.012,.023,.048,'#6c3528')
}
function stairFinish(F,north){
 const roof=x=>x<1.12?cap:x>=L?soffit:cap+(soffit-cap)*(x-1.12)/(L-1.12);
 const grade=[0,S.run,S.run+S.landing,2*S.run+S.landing,2*S.run+2*S.landing,L,N];
 const breaks=[...new Set([.026,1.12,...grade.slice(1)])].sort((a,b)=>a-b);
 for(let s of sides){
   for(let i=1;i<breaks.length;i++){
     const a=breaks[i-1],b=breaks[i];
     panel(F,a,b,stairGrade(a)-.235,stairGrade(b)-.235,roof(a)+.024,roof(b)+.024,s*3,cream,tile,1.67)
   }
   // Lower skirting and steel rail follow the three independent flights.
   for(let j=1;j<grade.length;j++){
     const l=grade[j-1],r=grade[j],a=stairGrade(l),b=stairGrade(r);
     ribbon(F,s,l,r,a-.024,b-.024,.329,'#573326',.022);
     railing(F,s,l,r,a+.94,b+.94);
     const v=s*2.868;
     F.link([l,a+.027,v],[r,b+.027,v],.03,'#513b32',6);
     F.link([l,a+.046,v+s*.026],[r,b+.046,v+s*.026],.018,'#bda88f',6)
   }
   // The upper stripe and the ascending branch are independent of the
   // sawtooth. Both continue through the return without following each step.
   ribbon(F,s,-.074,1.856,D+1.822,D+1.822,.519);
   ribbon(F,s,1.856,L,D+1.822,B+1.824,.519);
   ribbon(F,s,L,N+(s>0?6:0),B+1.824,B+1.824,.519);
   ribbon(F,s,-.046,0,D+.078,D+.078,.149,'#573326',.023);
   ribbon(F,s,-.037,3.353,D+.226,D+.926,.305,strip,.017);
   ribbon(F,s,4.765,6.021,stairGrade(4.765)+.254,stairGrade(6.021)+1.869,.289,strip,.016);
   ribbon(F,s,7.341,9.531,stairGrade(7.341)+.209,stairGrade(9.531)+2.024,.286,strip,.017);
   for(const [l,r] of [[.026,1.12],[1.12,L],[L,N]])ribbon(F,s,l,r,roof(l)-.116,roof(r)-.116,.097,'#8c4c37',.018);
   exit(F,4.782,stairGrade(4.782)+.578,s,s>0?'←':'→');
   exit(F,8.471,roof(8.471)-.364,s,s>0?'→':'←');
 }
 // The range between the canopy toe and the buried slab is above the
 // ceiling but still inside the cut in the terrain.
 F.paving((L+10.681)/2,0,L-10.656,6.164,D+.004,'#c0b2a0',tread,2.43);
 for(let [a,b] of [[lip,1.12],[1.12,L],[L,N]])ceiling(F,a,b,roof(a),roof(b),a<0);
 // The campus arrow and inscription are legible only on the left side
 // of the north entrance. Leave the opposite location free of invented text.
 if(north){
   const W=F.sub(.591,-2.983);
   relief(W,'山科大北门',.312,D+1.917,.006,1.552,.24,.032);
   print(W,'校名英译',.451,D+1.694,.023,1.894,.172,strip,(g,w,h)=>{
      glyph(g,'North Entrance Of SDUST',w*.5,100,w*.973,133,light,'Arial','normal',3)
   },88,false);
   for(let [a,b] of [[[-.913,2.03],[-.762,1.877]],[[-.918,1.877],[-.762,1.877]],[[-.762,2.022],[-.762,1.877]]])
     W.link([a[0]+.161,D+a[1],.039],[b[0]+.161,D+b[1],.039],.016,'#fff8e8',7);
   const E=F.sub(-1.61,-3.039);
   E.b(0,D+.458,0,.973,.918,.479,'#a6afaa');E.b(0,D+.955,0,1.065,.079,.544,'#56716c');
   for(let s of sides){
     E.b(.246*s,D+.776,.247,.389,.147,.015,'#263333');
     E.b(.246*s,D+.366,.256,.442,.589,.031,s<0?'#86acba':'#91a19a');
     E.b(.246*s,D+.781,.267,.428,.034,.117,'#b4c0ba')
   }
   E.block(0,0,1.035,.512)
 }
}
function steps(F){
 const step=S.drop/(3*S.count),w=S.run/S.count;
 function tactile(x,y,depth,across=5.41){
    F.paving(x,0,depth,across,y+.009,'#fff7ee',stud,.839)
 }
 for(let j=0;j<3;j++){
    const start=j*(S.run+S.landing);
    for(let k=0;k<S.count;k++){
      const x=start+(k+.5)*w,y=D-step*(S.count*j+k+1);
      F.b(x,y-.092,0,w,.184,6.014,k%3?'#bdb3a0':'#c2b69f');
      F.paving(x,0,w,5.996,y+.002,'#fbf4ea',nosing,2.532);
      F.b(x+w/2-.01,y-.019,0,.042,.038,5.663,'#d6c8ad');
      for(let i=0;i<3;i++)F.b(x+.122-i*.027,y+.005,0,.009,.007,5.665,'#897c70');
      for(let s of sides){
        F.b(x,y+.012,2.936*s,w,.037,.116,'#846e5b');
        F.b(x,y+.013,2.853*s,w,.023,.027,'#51382d')
      }
    }
    if(j<2){
      const x=start+S.run+S.landing/2,y=D-step*S.count*(j+1);
      F.paving(x,0,S.landing,6,y,'#fcf4e9',tread,2.46);
      for(let s of sides){
        tactile(x+(S.landing/2-.176)*s,y,.274);
        F.paving(x,2.557*s,S.landing-.273,.308,y+.013,'#fff9f0',stud,.839)
      }
    }
 }
 // Edge covers bridge the small tolerance built into the terrain cut.
 F.b(-.021,D-.085,0,.086,.17,6.031,'#aa9a89');
 F.b(L-.005,B-.067,0,.076,.133,6.034,'#af9b80');
 F.paving(N-S.apron/2+.012,0,S.apron+.024,6,B,'#f1ece2',tread,2.51);
 for(let [x,y] of [[-.31,D],[L+.36,B]])tactile(x,y,.366,5.61);
 for(let base of [-.64,-1.204,-2.869]){
    F.paving(base,0,.143,5.886,D+.015,'#615648');
    for(let i=0;i<6;i++)F.b(base+i*.023-.055,D+.017,0,.012,.011,5.921,'#ccc4b9')
 }
}
function portal(side,z,block){
 const north=side>0,F=frame(S.x+side*S.arm,z,north?PI:0,block);
 hood(F,north);stairFinish(F,north);steps(F);
 const End=F.sub(N+6,0,-PI/2);
 End.block(0,-.142,6.48,.294);
 panel(End,-3,3,B-.054,B-.054,soffit+.046,soffit+.046,0,cream,tile,1.67);
 End.b(0,B+.067,.024,6.016,.137,.063,'#684232');
 End.b(0,B+1.813,.019,6.012,.523,.026,strip);
 mural(End,4.267,B+1.566,.081,north?0:1);
 F.block(N+3,3.138,6.175,.288);
 panel(F,N,N+6,B-.021,B-.021,soffit+.041,soffit+.041,3,cream,tile,1.67);
 ribbon(F,1,N,N+6,B+.069,B+.069,.143,'#654135');
 ceiling(F,N,N+6,soffit,soffit)
}
export function buildSubway(block){
 group('北门小吃街／渭河路过街地道');finishes();
 const T=frame(S.x,S.south,PI/2,block),u=S.span;
 T.paving(u/2,0,u+6,6,B,'#eee8e3',tread,2.499);
 ceiling(T,3,u-3,soffit,soffit);
 for(let s of sides){
   const a=3,b=u-3;
   panel(T,a,b,B-.028,B-.028,soffit+.023,soffit+.023,s*3,cream,tile,1.67);
   T.block(u/2,3.136*s,u-6+.05,.274);
   T.b(u/2,B+.072,2.963*s,u-6,.143,.078,'#613928');
   T.b(u/2,soffit-.139,2.979*s,u-6,.093,.051,'#86513a');
   ribbon(T,s,a,b,B+1.824,B+1.824,.519);
   for(let t of [6.54,16.15,u-16.15,u-6.54])exit(T,t,B+.672,s,(t<u/2)===(s>0)?'→':'←');
   for(let i=1;i<6;i++){
     const x=3+i*S.bore/6;
     T.b(x,B+1.518,2.99*s,.022,2.956,.025,'#926c55');
     T.b(x,B+1.516,2.94*s,.011,2.924,.012,'#e3d5c3')
   }
   for(let [j,t] of [11.15,u-11.15].entries())mural(T.sub(t,2.916*s,s>0?PI:0),4.299,B+1.557,0,(s>0?j:1-j));
   T.paving(u/2,s*2.883,u-6,.104,B+.01,'#7b7163');
   for(let k of [-1,1])T.paving(u/2,s*2.883+k*.028,u-6,.018,B+.016,'#b7aaa0')
 }
 for(let [s,z] of [[-1,S.south],[1,S.north]])portal(s,z,block)
}
