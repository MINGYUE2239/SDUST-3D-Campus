// Weihe Road in front of SDUST. The asymmetric lanes, bike separators,
// town-side median and three zebra crossings follow the public gate view.
import {group,PI,poly,texture,tone} from './mesh.mjs';
import {seeded,sides} from './site-kit.mjs';
import {subway as S,road as r,stairHoles,crossings,crossBar,poleFeet} from './market-plan.js';
import {manhole} from './market-gate.mjs';
import {lampLine,graphite,alloy,tin,foam,steel,iron} from './market-props.mjs';
import {print,dash,fill,glyph,disc} from './market-print.mjs';
const R=seeded(735149),asphalt='北街 · 渭河路面',white='#eae7df',sand='#b4a999';
const base=.124,paint=.14,curb='#bbb8ad',yellow='#e2af37',blue='#2b64a4';
function pavement(){
 texture(asphalt,768,768,(g,w,h)=>{
    fill(g,'#e1dfdc',0,0,w,h);
    for(let i=0;i<130000;i++)fill(g,i%4?'#211e2121':'#f4f1eb90',R()*w,R()*h,R()*1.65+.33,R()*1.77+.34);
    for(let i=0;i<45;i++){
       const x=R()*w,y=R()*h;
       disc(g,'#2b211b09',x,y,R()*12,R()*3);
       dash(g,'#eff1ec0c',.54,[x,y],[x+R()*22,y+R()*3])
    }
 });
}
function zebra(G,b){
 for(let i=0;i<b.n;i++){
   const {x,z,angle,width:w,t}=crossBar(b,i),F=G.sub(x,z,angle);
   F.paving(0,0,t,w,paint,tone(white,1-R()*b.wear));
   // Small breaks in the paint become more conspicuous at the two
   // tyre tracks. Stay within the clipped edges of the last stripes.
   for(let j=0;j<4;j++){
     const u=(R()-.5)*.875*w;
     F.paving((R()-.5)*.083,u,.056+.178*R(),.014+.044*R(),paint+.002,tone('#aca69f',.88+.2*R()))
   }
 }
}
function arrow(G,x,z,rotation,kind){
 const F=G.sub(x,z,rotation),tint=tone(white,.893+.109*R());
 if(!kind.includes('only')){
    F.paving(-.521,0,3.466,.214,paint,tint);
    F.poly([[.683,-.445],[2.491,0],[.683,.445],[.927,0]],paint+.001,tint);
 }
 let s=kind.includes('L')?-1:1;
 if(kind!=='ahead'){
   if(kind.includes('only'))F.paving(-1.123,0,2.477,.234,paint,tint);
   F.poly([[-.199,-.11*s],[.273,-.11*s],[.835,.986*s],[.442,.986*s]],paint+.001,tint);
   F.poly([[.083,.874*s],[1.435,1.512*s],[1.159,.466*s],[.899,.824*s]],paint+.002,tint)
 }
}
function bike(F,x,z,turn){
 let H=F.sub(x,z,turn),col='#dad7ce';
 for(let t of sides){
    const arc=[];
    for(let i=0;i<=17;i++)arc.push([.371*t+.224*Math.cos(i*2*PI/17),.104+.224*Math.sin(i*2*PI/17)]);
    H.line(arc,.044,paint,col)
 }
 for(let seg of [[[-.365,.104],[-.124,-.147],[.276,-.15],[0,.131],[-.365,.104]],[[-.195,-.331],[0,.13]],[[.359,.099],[.21,-.366],[.365,-.366]],[[-.313,-.335],[-.064,-.335]]])H.line(seg,.045,paint+.001,col)
}
function cage(F,x,z,length){
 // Slender wheel separators only on the west arm.
 const n=Math.ceil(length/3.006),w=length/n,A=F.sub(x,z);
 A.block(length/2,0,length,.164);
 for(let i=0;i<=n;i++){
   let p=i*w;
   A.b(p,.199,0,.311,.166,.421,'#373f40');
   A.b(p,.574,0,.066,.899,.081,blue);
   A.b(p,.903,0,.07,.132,.086,'#eff3e6');
   A.b(p,1.049,0,.093,.062,.11,'#9ba9ac');
   if(i===n)break;
   for(let y of [.372,.914])A.b(p+w*.5,y,0,w+.016,.049,.043,'#acb7ba');
   for(let j=0;j<11;j++)A.b(p+w*(j+.5)/11,.644,0,.024,.541,.02,'#d7d9d6')
 }
}
function traffic(G){
 group('北门小吃街／渭河路标线及隔离栏');
 for(const b of crossings)zebra(G,b);
 for(let [x,a,b] of [[r.eastStop,-930.948,r.north+.572],[r.westStop,r.south-.366,-932.849]])
    G.paving(x,(a+b)/2,.373,Math.abs(a-b),paint,white);
 G.paving(5.245,-951.94,14.945,.249,paint,white);
 const stripe=(a,b,z,w=.123,col=white,y=paint)=>G.paving((a+b)/2,z,b-a,w,y,col);
 function long(a,b,z,len,gap,delta){
    for(let x=a;x<b-.55;x+=len+gap){
      let r=Math.min(b,x+len);stripe(x,r,z,.126,delta||white)
    }
 }
 for(let d of [-.541,.541])stripe(r.eastStop,242,r.eastDivider+d,.141,yellow);
 for(let z of [-926.468,-924.04,-933.673,-936.689,-939.661]){
    if(z<-930)stripe(r.eastStop,64.117,z);
    long(z<-930?64.195:r.eastStop,242,z,4.328,5.229)
 }
 for(let z of [-921.343,-941.949])stripe(r.eastStop,242,z,.131,'#ded9d2');
 for(let z of [-926.883,-929.714]){
    stripe(-43.41,r.westStop,z);
    long(-78.54,-43.483,z,3.972,5.831)
 }
 long(-78.21,r.westStop,-937.102,4.464,5.173);
 for(let z of [r.westDivider-.612,r.westDivider+.612])stripe(-78.765,r.westStop,z,.122,'#d7b67b');
 for(let z of [-923.421,-940.338,r.westDivider])cage(G,-78.157,z,z===r.westDivider?62.78:62.107);
 for(let j=0;j<3;j++){
    const u=j*25.86;
    arrow(G,38.277+u,-931.96,PI,'Lonly');arrow(G,38.277+u,-935.178,PI,'ahead');arrow(G,38.277+u,-938.23,PI,'R');
    arrow(G,39.04+u,-927.947,0,'ahead');arrow(G,39.04+u,-925.178,0,'ahead');
    bike(G,36.477+u,-941.035,PI);bike(G,36.477+u,-922.378,0);
    arrow(G,-20.442-u,-931.124,0,'Lonly');
    for(let z of [-928.266,-925.436])arrow(G,-20.442-u,z,0,'ahead');
    for(let z of [-935.29,-938.802])arrow(G,-21.617-u,z,PI,'ahead');
    bike(G,-19.247-u,-922.286,0);bike(G,-19.247-u,-941.431,PI)
 }
 // Narrow crash barrel and facing arrows on the median nose.
 const M=G.sub(-15.171,r.westDivider,PI/2);
 M.disc(0,.593,0,.321,.36,.886,'#d5a629',14);
 for(let y of [.39,.759])M.disc(0,y,0,.356,.359,.082,graphite,14);
 M.disc(0,1.039,0,.303,.308,.037,steel,15);
 M.b(0,1.18,-.568,.071,2.084,.078,alloy);
 for(let s of sides){
    M.b(.294*s,1.831,-.519,.579,.599,.058,'#39598b');
    print(M,'隔离栏'+s,.294*s,1.831,-.481,.532,.554,'#1e579c',(g,w,h)=>{
       glyph(g,s<0?'↙':'↘',w/2,101,118,118,'#e8f5ff')
    },122,false)
 }
 M.block(0,.017,.697,.716);
}
function patches(G){
 // Thin, differently aged repair courses. Keep the faded stop bars and
 // longitudinal tar joints unobstructed by drawing them below the paint.
 for(let z of [-931.581,-934.543,-937.72,-939.462]){
   let x=10.55+R()*7.61;
   G.paving(x,z,9.142,1.016,.129,'#524f4d');
   G.paving(x,z,9.06,.933,.13,'#8a8783',asphalt,4.22);
 }
 for(let [x,z,x2] of [[-16.677,-935.76,29.588],[-30.056,-933.961,20.504],[6.143,-929.595,54.323],[-14.516,-929.317,-6.516],[30.234,-940.675,75]]){
   let p=[];
   for(let i=x;i<=x2;i+=.457+R()*1.475){z+=R()*.211-.093;p.push([i,z])}
   G.line(p,.029,.136,'#343334');
   if(p.length>12)G.line([p[9],[p[9][0]+.452,z+.928],[p[9][0]+1.415,z+1.654],[p[9][0]+1.567,z+3.212]],.021,.135,'#393937')
 }
 for(let [x,z] of [[-.83,-950.953],[1.037,-946.584],[7.046,-949.018],[9.265,-949.036],[12.38,-947.406]])manhole(G,x,z,.149);
 for(let x of [-73.185,-45.462,-23.732,22.417,39.388,55.457,86.15,120.642,153.576,187.559,224.34]){
    for(let z of [r.north+.284,r.south-.275]){
       G.b(x,.129,z,.75,.025,.376,'#414241');
       for(let j=-6;j<=6;j++)G.b(x+j*.054,.144,z,.021,.008,.328,'#70716c')
    }
 }
}
function mast(G,x,z,a,type){
 // Perpendicular white steel frames with blue end caps. No inferred
 // legal speed or weight limits are encoded in the reconstructed signs.
 const A=G.sub(x,z,a);
 const H=type==='mast'?6.986:6.423;
 A.block(0,0,.535,.51);
 A.b(0,.27,0,.589,.297,.583,'#79736b');
 A.b(0,H*.5+.152,0,.37,H,.275,foam);
 A.b(0,H*.5+.159,.149,.258,H-.268,.026,'#adaca7');
 A.b(0,H+.077,0,.476,.428,.372,blue);
 A.b(5.371,H,0,10.997,.261,.223,foam);
 A.b(5.219,H+.122,0,10.51,.038,.241,'#e8e8e0');
 for(let j=0;j<3;j++)A.b(.187,H-1.519-j*1.186,0,.376,.137,.288,'#d2d3ce');
 if(type==='mast'){
    for(let u of [3.755,8.784]){
       A.b(u,H-.324,.083,2.11,.574,.176,graphite);
       A.b(u,H-.323,-.045,2.069,.561,.123,'#a9b1b4');
       for(let i=-1;i<=1;i++){
          let k=u+.604*i;
          A.b(k,H-.069,.255,.468,.057,.274,iron);
          A.link([k,H-.352,.172],[k,H-.352,.243],.202,'#171e1d',14);
          A.link([k,H-.352,.244],[k,H-.352,.261],.166,i===1?'#48af70':i===0?'#60472c':'#642822',16)
       }
    }
    A.b(0,H-2.029,.241,.682,2.746,.059,white);
    print(A,'路口圆牌竖列',0,H-2.029,.28,.673,2.739,'#eeeae1',(g,w,h)=>{
       for(let i=0;i<3;i++){
          const a=w*.5,b=40+i*60;
          disc(g,'#ac2b2b',a,b,22);disc(g,i?'#fcf8f1':'#39498d',a,b,18);
          if(!i)for(let t of sides)dash(g,'#d0333b',3.2,[a-12,b+13*t],[a+12,b-13*t]);
          if(i===1){
            fill(g,'#333335',a-13,b-3,26,8);
            disc(g,'#393a3a',a-8,b+7,2.44);disc(g,'#393a3a',a+8,b+7,2.44);
            dash(g,'#ae3232',3,[a-15,b-15],[a+15,b+15])
          }
          if(i===2)for(let t of sides)dash(g,'#353536',2,[a+8*t,b-9],[a+8*t,b+9],[a+4*t,b+5])
       }
    },349,false)
 }else{
   A.b(0,1.035,0,.383,1.882,.288,blue);
   for(let t of [4.234,7.476,9.84]){
     A.b(t,H-.22,.031,.071,.416,.07,steel);
     A.b(t,H-.431,.061,.382,.296,.518,'#dedbcf');
     A.b(t,H-.436,.334,.221,.198,.056,'#3c474d')
   }
 }
}
// Looking west from the entrance to the stalls. Both reverse faces and
// their cantilever brackets can be seen in the university panorama.
function westboundBoards(G){
 const pale='#f0f4ed';
 function post(x,z,W,H,y,offset,label,art){
   const F=G.sub(x,z,PI/2),u=-W*.5-offset;
   F.block(0,0,.465,.462);
   F.disc(0,.246,0,.271,.239,.204,tin,9);
   F.disc(0,(y+H/2)*.5+.156,0,.116,.155,y+H/2-.11,'#bbc1c3',10);
   for(let h of [.415,.562,y-H*.289,y+H*.289,y+.523*H])F.disc(0,h,0,.176,.177,.072,alloy,9);
   F.b(u,y,.176,W,H,.15,'#c9c7be');
   F.b(u,y,.263,W-.076,H-.077,.047,'#17477f');
   print(F,label,u,y,.302,W-.089,H-.087,'#1c5287',(g,w,h)=>{
     g.lineWidth=1.88;g.strokeStyle='#edf4e5';g.strokeRect(4,4,w-8,h-8);
     art(g,w,h)
   },292,false);
   for(let s of [-1,1]){
      const h=y+s*.29*H;
      F.b(-W/2-offset*.41,h,.022,W+offset,.082,.091,iron);
      F.b(u,h,.037,W,.061,.088,tin);
      F.b(u+s*.42*W,y,.066,.052,H-.029,.073,alloy)
   }
 }
 post(...poleFeet[6],3.49,1.994,6.608,.819,'渭河路／鞍山路黄河路',(g,w,h)=>{
   fill(g,pale,5,98,w-10,2.1);fill(g,pale,7,8,29,39);
   glyph(g,'西',21,21,20,18,'#1b4b86');glyph(g,'WEST',21,37,24,6,'#1b4b86','Arial');
   glyph(g,'↑',w*.247,47,54,39,pale);glyph(g,'→',w*.741,144,57,28,pale);
   for(let [t,c,l,y] of [['鞍山路','AN SHAN ROAD',.574,39],['黄河路','HUANG HE ROAD',.384,136]]){
     glyph(g,t,w*l,y,w*.377,42,pale,'SimHei');
     glyph(g,c,w*l,y+35,w*.342,14,pale,'Arial','normal')
   }
 });
 post(...poleFeet[4],3.716,2.084,6.352,.721,'渭河路／进口车道',(g,w,h)=>{
   const path=(...p)=>dash(g,pale,9,...p);
   for(let i=0;i<4;i++)for(let j=0;j<6;j++)fill(g,pale,12+i*w*.236,13+j*29,5,18);
   for(let i=0;i<3;i++){
     let cx=w*(.187+.21*i);
     path([cx,164],[cx,i===0?56:37]);
     if(i)path([cx-15,55],[cx,32],[cx+16,55]);
     else{path([cx+3,55],[cx-29,55]);path([cx-16,40],[cx-34,55],[cx-16,71])}
     if(i===2){path([cx,98],[cx+30,98]);path([cx+17,81],[cx+35,98],[cx+17,111])}
   }
   const x=w*.853;path([x,91],[x,143]);path([x-14,129],[x,151],[x+14,129]);
   for(let s of [-1,1]){
     disc(g,pale,x+21*s,64,15);disc(g,'#1c5287',x+21*s,64,11)
   }
   dash(g,pale,4,[x-21,64],[x-8,39],[x+7,65],[x-21,64],[x-12,48],[x+12,47],[x+21,65]);
   fill(g,pale,x-18,33,17,5);fill(g,pale,x+5,35,19,4)
 });
 const P=G.sub(61.505,-944.374,PI/2);
 P.disc(0,1.846,0,.037,.041,3.411,tin,8);P.block(0,0,.118,.121);
 P.b(0,3.058,.064,.907,1.227,.079,pale);
 print(P,'过街阶梯指引',0,3.068,.116,.788,1.129,'#22629c',(g,w,h)=>{
   for(let j=0;j<5;j++)fill(g,pale,10+23*j,143-j*21,24,27+j*21);
   disc(g,pale,57,33,11);
   for(let arm of [[[54,47],[43,74],[30,93]],[[46,66],[68,103]],[[42,73],[69,73],[76,55]]])dash(g,pale,8,...arm);
   fill(g,pale,0,174,w,26)
 },170,false)
}
function lamps(G){
 westboundBoards(G);
 for(let [x,z,a] of [[30.66,-917.493,PI/2],[...poleFeet[0],-PI/2],[...poleFeet[1],0]])
    mast(G,x,z,a,'mast');
 for(let [x,z,a] of [[...poleFeet[2],PI],[...poleFeet[5],-PI/2]])mast(G,x,z,a,'beam');
 for(let [i,x] of [-68.684,-38.61,poleFeet[3][0],65.842,91.367,116.95,147.894,177.525,207.18,237.608].entries()){
   const z=i===2?poleFeet[3][1]:r.north-.874;
   const A=G.sub(x,z);
   A.disc(0,5.372,0,.081,.147,10.536,'#a8afb2',12);A.block(0,0,.297,.3);
   A.disc(0,.864,0,.174,.201,1.457,blue,10);
   A.link([0,10.498,0],[.051,10.828,1.877],.046,'#477ca4',7);
   A.link([.051,10.828,1.877],[.056,10.923,3.11],.052,blue,7);
   A.link([0,10.263,0],[.059,10.83,1.95],.024,blue,5);
   A.disc(.059,10.921,3.324,.167,.234,.151,'#a2adb3',12);
   lampLine(A,.059,10.824,3.312,.276,.635)
 }
 const F=G.sub(r.branch+.311,-960.859,.066);
 F.disc(0,4.737,0,.067,.122,9.226,steel,10);F.block(0,0,.232,.227);
 F.disc(0,.941,0,.145,.16,1.558,blue,9);
 for(let d of sides){
    F.link([0,9.188,0],[d*2.478,9.563,0],.051,'#e5e6db');
    lampLine(F,d*2.619,9.472,0,.654,.239)
 }
}
function branch(G){
 const x=r.branch,z=-960.486;
 G.poly([[-12,r.north+.024],[-6.72,-948.461],[-1.631,-954.352],[-1.271,-1020],[21.624,-1020],[21.631,-959.223],[24.966,-948.207],[31.32,r.north+.024]],.126,'#6c6d6b',asphalt,7.834);
 G.poly([[21.69,-992],[32.88,-989.699],[34.815,-976.133],[31.286,-964.37],[24.068,-959.887],[21.61,-957.521]],.142,'#a7a5a1',asphalt,6);
 for(let t of [1.491,5.14,8.117])G.paving(t,-982.49,.09,60.69,.14,'#babab1');
 for(let i=0;i<14;i++)G.paving(26.846,-962.489-i*3.546,5.738,.068,.154,'#f1e7db',null,6,-.291);
 G.b(x,.21,z-27.567,1.947,.229,55.469,'#adad9f');
 G.disc(x,.213,z+.127,.97,.98,.223,curb,19);
 G.block(x,z-27.354,1.947,55.85);
 G.paving(x,z-27.503,1.676,55.28,.327,'#78854a','草甸',4.668);
 for(let i=0;i<43;i++){
   let v=z-i*1.274;
   G.instance('proto_'+(i%4===3?'winePom':'greenPom'),x,.327,v,.754+R()*.144,R()*PI,.584+R()*.183)
 }
 // Two battered warning posts and a small collection bin mark the footway.
 let B=G.sub(22.807,-957.963,-.235);
 B.b(0,.65,0,1.073,.981,.963,'#287689');B.b(0,1.153,0,1.1,.077,1.026,'#3695a1');
 B.b(0,.702,.488,.755,.129,.022,'#faf7eb');B.block(0,0,1.117,1.044);
 for(let u of sides)B.disc(u*.489,.239,0,.083,.082,.218,graphite,8);
 for(let [x,z] of [[22.989,-950.512],[29.783,-949.644]]){
    G.disc(x,.491,z,.065,.089,.71,'#8a805f',10);
    G.disc(x,.72,z,.069,.075,.131,'#ecb741',10);G.block(x,z,.165,.165)
 }
}
function footwalks(G){
 // The two aprons are cut from the same stair coordinates as the terrain.
 const south=[[16.781,-899.063],[46.048,-899.063],[46.048,r.south],[16.781,r.south]];
 const north=[[31.941,r.north],[101.785,r.north],[101.785,-952.035],[85.129,-952.035],[84.138,-955.069],[28.233,-955.069],[25.864,-948.177]];
 const color=['#f4efe9','#e9e0d1'];
 for(let [i,pts] of [south,north].entries()){
   poly(pts,S.deck,color[i],[stairHoles[i].p],i?'人行道 · 透水砖':'北街 · 门前灰麻',i?4.376:4.749)
 }
 G.paving(-42.511,-956.342,58.35,27.82,.127,'#978570','人行道 · 透水砖',4.092);
 G.poly([[-28,-942.438],[-11.717,-942.438],[-1.537,-954.568],[-1.537,-1012],[-28,-1012]],.137,'#bdaca0','人行道 · 透水砖',5.248);
 G.poly([[31.869,-943.13],[24.768,-948.322],[21.673,-959.283],[35.107,-969.649],[39.342,-965.488],[39.934,-952.031],[31.87,-952.01]],.153,'#e1d5c7','石板',5.56);
 G.paving(64.32,-919.49,66.057,2.838,S.deck,'#e3c9b8','人行道 · 透水砖',4.72);
 G.paving(169.684,-919.49,144.644,2.838,S.deck,'#ddc2b1','人行道 · 透水砖',4.72);
 G.paving(-54.36,-919.48,47.137,2.847,.148,'#c4a697','人行道 · 透水砖',4.597);
 for(let [x,X,z] of [[16.84,242,r.south+.091],[-78.921,-30.232,r.south+.091],[-78.33,-11.818,r.north-.088],[31.85,242,r.north-.088]]){
   for(let u=x;u<X;u+=1.623){
      let w=Math.min(X-u,1.598);
      G.b(u+w/2,.161,z,w,.153,.167,tone(curb,.94+.096*R()))
   }
 }
 for(let [x,X,z,Z] of [[-11.883,-1.647,r.north,-954.583],[31.89,24.89,r.north,-948.23],[24.89,21.74,-948.23,-959.211]]){
    let d=Math.hypot(x-X,z-Z),a=-Math.atan2(Z-z,X-x);
    G.b((x+X)/2,.163,(z+Z)/2,d,.114,.166,sand,a)
 }
}
// Only the campus includes the continuations to the outer district roads.
// Taper to both centre lines instead of ending the new paving at a hard cut.
function tieIn(G){
 for(const [a,b,outerS,outerN] of [[-78.88,-108,-922.915,-935.327],[241.932,271,-920.283,-931.207]]){
    const z=(outerS+outerN)/2;
    for(let [p,q,u,v] of [[r.south,(r.south+r.north)/2,outerS+5.25,z],[(r.south+r.north)/2,r.north,z,outerN-5.25]]){
      G.poly([[a,p],[a,q],[b,v],[b,u]],base-.008,'#666563',asphalt,6.337)
    }
    for(let [p,q,c] of [[r.south-.457,outerS+4.93,white],[r.north+.444,outerN-4.98,white],
      [a<0?r.westDivider:r.eastDivider,z,yellow]])
      G.line([[a,p],[b,q]],.117,.139,c);
    for(let i=0;i<3;i++)for(let s of sides){
       let x=(u)=>a+(b-a)*u,v=(u)=>((r.south+r.north)/2+3.561*s)*(1-u)+(z+4.953*s)*u;
       let f=i/3+.11,g=i/3+.27;
       G.line([[x(f),v(f)],[x(g),v(g)]],.13,.14,white)
    }
 }
}
export function junction(G,district){
 group('北门小吃街／渭河路及地道外沿');
 pavement();
 G.paving(81.55,(r.south+r.north)/2,320.901,r.south-r.north,base,'#686766',asphalt,7.041);
 footwalks(G);branch(G);patches(G);traffic(G);if(district)tieIn(G);
 group('北门小吃街／路口灯架');lamps(G)
}
