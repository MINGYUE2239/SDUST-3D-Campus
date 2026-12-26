// Sports infrastructure. The west stand at the east field combines the
// 134 m x 16 m design with the 2026 spring athletic meet photographs.
import {PI,group,face,texture,cos,sin,tone} from './mesh.mjs';
import {frame,seeded,sides,glazing,doors,clad,marble,redBrick,rectangle,footprint,keepClear} from './site-kit.mjs';
import {white,ash,steel,concrete,bed,arc,parapet} from './streetscape.mjs';
const R=seeded(35271),rails='#285b77',al='#b5bfc1',green='#285c52',riser='#b3b1a8',red='#9e5944',iron='#67747a';
export function sportMaterials(){
 const jitter=seeded(85771);
 texture('高地木纹',384,384,(g,w,h)=>{
   g.fillStyle='#f5ece4';g.fillRect(0,0,w,h);
   for(let i=0;i<w;i++){
     g.fillStyle='rgba(62,24,13,'+(jitter()*.131)+')';
     g.fillRect(i,0,.251+jitter(),h)
   }
   for(let i=0;i<w;i+=32){g.fillStyle='#4b210e2e';g.fillRect(i,0,1,h)}
 });
 texture('高地风挡',384,256,(g,w,h)=>{
   g.fillStyle='#f3f4e8';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x++){
     let a=.029+.113*Math.sin(x/38)**2+.038*jitter();
     g.fillStyle='rgba(12,15,17,'+a+')';g.fillRect(x,0,1,h)
   }
   for(let y=0;y<h;y+=2){g.fillStyle='#202e2533';g.fillRect(0,y,w,1)}
 });
 for(const [n,turf] of [['塑胶颗粒',false],['运动草坪',true]]){
   texture(n,512,512,(g,w,h)=>{
     g.fillStyle='#ededed';g.fillRect(0,0,w,h);
     for(let i=0;i<125000;i++){
       const x=R()*w,y=R()*h;
       g.fillStyle=i%2?'#352a253f':'#ffffffa9';
       if(turf)g.fillRect(x,y,.31+R()*.684,1.53+R()*2.774);
       else g.fillRect(x,y,.39+R()*1.273,.44+R()*1.053)
     }
     if(turf){
       for(let y=0;y<h;y+=8){g.fillStyle='#2a302a24';g.fillRect(0,y,w,.943)}
     }
   })
 }
 for(const [t,n,r,col] of [['网球场围网',24,2.297,'#164940'],['足球网',12,2.779,'#f1eee3']]){
    texture(t,512,512,(g,w,h)=>{
      const step=w/n;g.lineWidth=r;g.strokeStyle=col;
      for(let i=-n;i<=n*2;i++){
       g.beginPath();g.moveTo(i*step,0);g.lineTo(i*step+w,h);g.moveTo(i*step,0);g.lineTo(i*step-w,h);g.stroke()
      }
    },true)
 }
 for(let i=1;i<=8;i++){
    texture('标识_道次'+i,96,160,(g,w,h)=>{
       g.fillStyle='#fff9eb';g.font='bold 128px "Arial"';g.textBaseline='middle';g.textAlign='center';g.fillText(''+i,w/2,h/2)
    },true)
 }
 texture('灰石砌体',512,512,(g,w,h)=>{
   g.fillStyle='#6a6157';g.fillRect(0,0,w,h);
   for(let j=0;j<7;j++)for(let i=-1;i<6;i++){
     let x=(i+(j%2)*.48)*w/5,y=j*h/7;
     g.fillStyle=['#ab9380','#a48975','#b39683','#987d6b','#b49d90'][(R()*5)|0];
     g.beginPath();g.moveTo(x+3,y+3);g.lineTo(x+w/5-4,y+2);g.lineTo(x+w/5-2,y+h/7-3);g.lineTo(x+4,y+h/7-2);g.fill();
     for(let k=0;k<300;k++){g.fillStyle=R()>.37?'#27201422':'#fff8d534';g.fillRect(x+3+R()*95,y+R()*66,1+R()*2,1+R()*2.6)}
   }
 })
}
function railing(F,x,z,l,y,H=1.09,c=rails,cols=0){
 const n=cols||Math.ceil(l/2.521);
 for(let j=0;j<=n;j++)F.b(x+l*(j/n-.5),y+H*.5,z,.063,H,.065,c);
 for(let i of [0.193,.586,1])F.b(x,y+H*i,z,l+.068,.057,.061,c);
}
function back(F,len,depth,east){
 const A=F.sub(0,-depth,PI);
 const bays=east?16:14,w=(len-.846)/bays;
 for(let i=0;i<bays;i++){
   const x=(i+.5-bays*.5)*w,S=A.sub(x,.062);
   clad(S,0,4.059,-1.632,w-.09,7.946,3.263,redBrick);
   S.b(-w/2,4.179,.201,.721,8.267,.757,white);
   S.b(0,8.116,.201,w,.541,.741,white);
   S.b(0,.487,.171,w,.759,.38,'#9c9183');
   for(let k=0;k<2;k++){
      glazing(S,0,k*3.609+2.133,.074,w-.911,1.972,3,iron,'银边窗');
      S.b(0,k*3.61+1.108,.197,w-.74,.122,.405,white)
   }
   if(i%4===2)S.g(0,1.722,.257,2.327,3.226,.141,'#314753');
   if(i%3===1)bed(S,1.564,3.134,3.074,2.373,'proto_treePlane'+i%2,.603)
 }
 A.b((len-.846)*.5,4.115,.269,.71,8.419,.867,white);
 railing(A,0,0,len,8.436,1.048,steel);
}
function truss(F,x,base,z0,z1,sag=.568){
  const n=9,p=(i,dy)=>[x,base+sag*sin(PI*i/n)+dy,z0+(z1-z0)*i/n];
  for(let i=0;i<n;i++){
   for(let h of [0,-.633])F.link(p(i,h),p(i+1,h),.075,concrete,6);
   F.link(p(i,i%2?0:-.624),p(i+1,i%2?-.624:0),.047,white,5)
  }
}
function canopy(F,w,d){
 // Four tensioned bays over the central rostrum. The top view shows
 // scallops at both edges, and the panorama resolves the four peaks.
 const base=11.402,span=w/4,n=8,m=12,z0=1.952,depth=d+3.039;
 const colour='#fffefa',vertices=[];
 for(let i=0;i<=4*n;i++){
   let u=i/n,S=sin(PI*(u%1));
   vertices[i]=[];
   for(let j=0;j<=m;j++){
     const t=j/m,delta=sin(PI*t);
     const a=.748*S*cos(PI*t),height=base+.437*delta+.321*S+2.412*(1-Math.sqrt((u%1-.5)**2*4+(t-.574)**2*2.39))**3;
     const x=span*(u-2)+(i===0?-1:i===4*n?1:0)*.808*delta;
     const v=[x,height,z0-depth*t-a];
     vertices[i].push(v);
     if(i&&j){
       const points=[vertices[i-1][j-1],vertices[i][j-1],v,vertices[i-1][j]].map(q=>F.p(...q));
       const colors=i%n===1?'#f3eee2':colour;
       face(points,colors);face(points,'#ece9e1',null,null,true)
     }
     if(i&&(j===0||j===m))F.link(vertices[i-1][j],v,.082,white,6);
     if(j&&i%n===0)F.link(vertices[i][j-1],v,.079,white,6)
   }
 }
 for(let i=-2;i<=2;i++){
   const x=i*span;
   F.b(x,base*.474,-d+.727,.38,base-.606,.631,white);
   truss(F,x,base-.445,-d-.664,1.967,.598)
 }
 for(let j=0;j<5;j++)F.b(0,base-.554+.183*sin(PI*j/4),1.716-j*(d+2.041)/4,w,.141,.145,white);
 for(let i=0;i<4;i++){
   const x=(i-1.5)*span,tip=[x,base+4.632,-d+4.407];
   F.link([x,base-.606,-d+1.223],tip,.132,white,6);
   F.link(vertices[i*n+4][7],tip,.093,white,6);
   for(let s of sides){
     F.link(tip,vertices[i*n+(s<0?0:n)][0],.068,white,6);
     F.link(tip,vertices[i*n+(s<0?0:n)][m],.081,white,6)
   }
 }
}
// The three sports polygons north of the open courts share a long covered hall.
// The rhythm of the two window bands, ridge and poplars follows the south view
// in the university panorama. Internal partitions and stands are omitted.
export function trainingHall(data,block){
 const ids=new Set([1005579008,1329291640,1329291641]);
 const F=frame(254.14,-853.11,.006,block);
 const w=133.6,d=33.1,eave=10.32,peak=12.74;
 const seed=seeded(102451),cladding='训练馆金属板';
 texture(cladding,256,256,(g,W,H)=>{
   g.fillStyle='#e7e9e6';g.fillRect(0,0,W,H);
   for(let x=0;x<W;x+=16){
     g.fillStyle='#fdfdfa';g.fillRect(x,0,2.1,H);
     g.fillStyle='#747e87';g.fillRect(x+2,0,1.5,H);
     g.fillStyle=x%64?'#949da437':'#5e6c7a56';g.fillRect(x+3,0,2,H)
   }
   g.fillStyle='#535d7043';g.fillRect(0,0,W,1.84)
 });
 group('风雨操场／乒羽馆与篮球训练馆');
 footprint(data,'乒羽馆与篮球训练馆',rectangle(F,0,0,w,d),[],1,'panorama');
 F.block(0,0,w,d);
 keepClear(data,[[254,-850,137,44]]);
 F.b(0,eave/2,0,w,eave,d,'#bbc4c9');
 F.b(0,.793,0,w+.18,1.63,d+.18,'#8a8983');
 F.paving(0,3.4,w+5.8,d+11.56,.083,'#c3c2b9','石板',4.8);
 for(let s of sides){
   const A=F.sub(0,s*d*.5,s>0?0:PI);
   const B=F.sub(s*w*.5,0,s*PI/2);
   const q=d/2+.58,r=w/2+.41;
   const P=[F.p(-r,eave+.12,s*q),F.p(r,eave+.12,s*q),F.p(r,peak,0),F.p(-r,peak,0)];
   face(P,'#b3c9d2',cladding,[[0,3],[w/3.8,3],[w/3.8,0],[0,0]],s<0);
   face([B.p(-d/2,eave,0),B.p(d/2,eave,0),B.p(0,peak,0)],'#d8e2e4',cladding,[[0,.6],[9,.6],[4.5,0]]);
   B.plane(0,5.97,.028,d,8.76,cladding,'#edf2f3',9,2);
   glazing(B,0,7.25,.11,d-2.31,1.453,12,steel,'暗铜窗',.073);
   for(let k=-3;k<=3;k++)B.b(k*5.25,5.41,.19,.25,9.97,.3,'#bbc4c3');
   for(let k of sides)B.link([0,peak,.36],[k*q,eave+.07,.36],.146,'#a9b4b9');
   A.plane(0,5.94,.016,w,8.8,cladding,'#f0f3f5',36,2);
   A.b(0,10.18,.448,w+.56,.348,.64,'#819098');
   A.b(0,9.81,.029,w,.49,.074,'#aeb7be');
   const n=24,step=w/n;
   for(let j=0;j<=n;j++){
     const u=(j-n/2)*step;
     if(j%4===0){
        A.link([u,9.83,.36],[u,9.54,.23],.082,'#818c92');
        A.disc(u,4.932,.23,.074,.074,9.44,'#a9b4b7',7);
        A.b(u,.62,.25,.26,1.18,.27,'#777975')
     }
     if(j===n)continue;
     const x=u+step*.5;
     A.plane(x,7.25,.071,step-.17,1.529,'天光窗','#b7cbd6',2);
     A.b(x,6.454,.132,step,.109,.241,'#939ca1');
     if(s>0&&[3,8,15,20].includes(j)){
        A.b(x,2.01,.128,4.63,3.92,.184,'#606a71');
        doors(A,x,.269,4.245,3.24,4,.123,'#909994');
        A.b(x,4.129,.79,5.12,.218,1.834,'#a1abb1');
        for(let t of sides)A.link([x+t*2.07,4.87,.067],[x+t*2.07,4.246,1.512],.029,steel);
     }else if(!(j%6===0||j===n-1)){
        A.plane(x,2.672,.137,step-1.149,2.74,'暗铜窗','#cedadd',2);
        A.b(x,1.276,.162,step-1.055,.11,.244,'#a8a7a2')
     }
   }
 }
 F.b(0,peak+.025,0,w+.931,.147,.6,'#99aebb');
 for(let j=0;j<23;j++){
   const u=(j-11)*5.722;
   if([3,8,14,19].includes(j))continue;
   F.paving(u,20.307,1.924,2.07,.099,'#574d38');
   F.instance('proto_treePoplar',u,.082,20.307,.824+seed()*.184,seed()*6,1.057+seed()*.199);
   if(j%4===1)F.instance('proto_bench',u,.11,21.982,1,0)
 }
 return ids
}
// The athletic meet of the automation college supplies two as-built
// angles. The blue roundel is a schematic painting on the concrete,
// projected separately onto each horizontal tread and vertical riser.
function terracePainting(){
 return texture('科创园操场 · 看台彩绘',512,512,(g,w,h)=>{
   g.translate(w/2,h/2);
   g.fillStyle='#edae2c';g.fillRect(-256,-256,512,512);
   g.fillStyle='#428bcc';g.beginPath();g.arc(0,0,244,0,2*PI);g.fill();
   g.strokeStyle='#dfedf1';g.fillStyle='#f3f6f7';
   for(let [t,n,top] of [['山东科技大学',56,true],['SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',20,false]]){
     g.font=n+'px "'+(top?'STXingkai':'Arial')+'"';g.textAlign='center';g.textBaseline='middle';
     for(let i=0;i<t.length;i++){
       let v=(i/(t.length-1)-.5)*(top?2.764:-3.517);
       g.save();g.rotate(v);g.fillText(t[i],0,top?-199:211);g.restore()
     }
   }
   // The bird and flower motifs are redrawn as broad strokes because
   // they are only visible across a few concrete steps in the reference.
   for(let sign of sides){
     g.save();g.scale(sign,1);
     g.beginPath();g.moveTo(0,13);g.bezierCurveTo(15,-9,41,-51,142,-67);
     g.quadraticCurveTo(104,-16,74,3);g.quadraticCurveTo(14,27,0,54);g.fill();
     g.beginPath();g.moveTo(-4,60);g.quadraticCurveTo(87,22,148,6);
     g.quadraticCurveTo(112,71,56,81);g.lineTo(0,113);g.fill();g.restore()
   }
   g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(-58,-85,0,-146);g.quadraticCurveTo(54,-93,0,-10);g.fill()
 })
}
function paintedStep(A,x,z,y,j,n,material){
 const r=5.623,l=x-r,h=x+r,b=z+.524,a=z-.506,v=(n-j)/n,t=(n-j-1)/n;
 const mid=v-.352/n;
 face([A.p(l,y-.45,b),A.p(h,y-.45,b),A.p(h,y,b),A.p(l,y,b)],'#fff',material,[[0,v],[1,v],[1,mid],[0,mid]]);
 face([A.p(l,y,b),A.p(h,y,b),A.p(h,y,a),A.p(l,y,a)],'#fff',material,[[0,mid],[1,mid],[1,t],[0,t]])
}
function athleticFront(F,w,d){
 F.b(0,.562,.084,w,.906,.192,'#9f5348');
 for(let j=0;j<4;j++)F.b(0,1.032+j*.48,.074,w,.035,.052,'#a8a299');
 for(let i=-21;i<=21;i++){
   const x=i*3.097,opaque=i%3===0&&Math.abs(i)>5;
   if(opaque)F.g(x,1.557,.148,1.739,2.738,.13,'#30404c');
   else if(Math.abs(i)<5){
      F.g(x,1.541,.169,3.004,2.709,.154,'#36414a');
      F.b(x,1.544,.253,.077,2.681,.092,'#788084')
   }else F.plane(x,2.033,.146,1.843,1.561,'银边窗','#d7dfe8',1);
   F.b(x-1.545,1.597,.175,.173,2.982,.365,'#d4d0c4');
   F.b(x-1.545,.527,.211,.178,.932,.327,'#a45e4e')
 }
 F.b(0,3.046,.138,w+.289,.502,.872,'#e6e3d8');
 for(let s of sides)for(let j=0;j<2;j++){
   const x=s*(4.971+9.82*j);
   F.b(x,1.696,.052,.622,3.092,.615,white)
 }
}
function pressBox(F,center,d){
 const wall=-7.698,w=center,top=8.062;
 F.b(0,5.604,wall-4.006,w,4.916,8.023,'#d6d0c4');
 for(let j=1;j<10;j++)F.b(0,3.344+j*.445,wall+.024,w,.027,.039,'#bcb7ad');
 for(let s of sides){
   const x=s*14.242;
   F.g(x,4.835,wall+.042,1.927,2.852,.147,'#303a44');
   F.b(x+.327,4.692,wall+.137,.591,1.179,.08,'#202c36');
   F.plane(s*9.487,5.282,wall+.091,1.46,1.952,'银边窗','#fbfbf9');
   F.b(s*9.487,4.258,wall+.156,1.602,.119,.312,white)
 }
 railing(F,0,.282,w,3.297,1.154,'#68797f',20);
 F.b(0,top-.129,wall+.066,w,.23,.251,white);
 for(let i=-2;i<=2;i++)F.b(i*(w-.606)/4,8.914,wall-.251,.638,2.273,.732,concrete);
 railing(F,0,wall+.009,w,7.867,1.32,'#505761');
 F.b(0,9.851,wall-.217,w,.557,.933,concrete);
 // Broad flat soffit and narrow white fascia, no aerial truss projections.
 const wide=34.836,outer=2.226,inner=-16.269;
 F.b(0,11.05,(outer+inner)*.5,wide,.708,outer-inner,'#cdd0c9');
 F.b(0,11.058,outer,wide,.752,.17,'#ebebdf');
 F.paving(0,(outer+inner)*.5,wide-.121,outer-inner-.115,11.415,'#dddbd6','屋面 · 防水层',6.717);
 for(let i=-2;i<=2;i++){
   F.b(i*7.985,9.096,-d+.448,.421,3.72,.463,'#c7c3b7');
   F.b(i*7.985,10.461,wall-.462,.559,.578,15.052,white)
 }
 for(let s of sides){
   F.b(s*14.507,10.206,.833,.171,.569,.153,steel);
   F.b(s*14.507,9.97,.824,.297,.224,.317,iron)
 }
}
function stand(data,F,east,name){
 const w=east?134:125.34,d=east?16:14.86,center=east?32.41:30.52;
 const side=(w-center)*.5;
 const blue=east?'#81d5ed':'#368abe',gold=east?'#edae2c':'#eab12d',lime=east?'#abe5c9':'#449467';
 const motif=east?terracePainting():null;
 const body=east?'#c8c7c3':'#d1d2cb',edge=east?'#d4d2c5':'#dfded7';
 const b=footprint(data,(east?'科创园区':'风雨操场')+'西看台',rectangle(F,0,-d*.5,w,d),[],2,east?'plan+2026-photo':'panorama');
 b.tags.building='grandstand';
 F.block(0,-d*.5,w,d);
 F.b(0,1.539,-d*.5,w,3.078,d,body);
 F.b(0,3.104,-d*.5,w+.299,.317,d+.463,edge);
 F.b(0,.398,-.066,w,.617,.241,ash);
 if(east){
   athleticFront(F,w,d);
 }else{
   F.b(0,.334,.097,w,.476,.247,rails);
   for(let i=-10;i<=10;i++)F.b(i*5.738,1.796,.061,.092,2.438,.178,al);
   F.g(0,1.56,.212,8.444,2.667,.138,'#344352');
 }
 back(F,w,d,east);
 for(let s of sides){
   let S=F.sub(s*(w+center)*.25,0),n=east?11:10;
   for(let j=0;j<n;j++){
     const height=3.167+(j+1)*.449,z=-2.422-j*1.022;
     S.b(0,(height+3.062)*.5-(east?.051:0),z,side-.25,height-3.062,east?.998:1.043,body);
     const dims=east?[.252,.486,.262]:[.392,.376,.232];
     let x=-side/2+.774;
     for(let i=0;i<3;i++){
       let L=(side-1.547)*dims[i]-.944;
       const col=(east?[blue,gold,lime]:[lime,gold,blue])[i];
       if(east){
         S.b(s*(x+L/2),height-.227,z,L,.454,1.028,col);
         S.b(s*(x+L/2),height-.039,z+.51,L,.075,.012,tone(col,.956));
         if(i===1)paintedStep(S,s*(x+L/2),z,height+.004,j,n,motif);
         S.b(s*(x+L+.475),height-.228,z,.95,.45,1.036,'#835449')
       }else{
       S.b(s*(x+L/2),height+.059,z-.081,L,.171,.799,col);
       S.b(s*(x+L/2),height+.174,z-.464,L,.274,.115,tone(col,.927));
       }
       S.b(s*(x+L+.355),height-.102,z+.251,.852,.218,.547,east?'#946354':ash);
       x+=L+.944;
     }
     S.b(s*(side*.5-.288),height+.328,z,.523,.784,1.073,white);
   }
   railing(S,0,-.124,side-.321,3.28,.944,east?steel:rails);
   S.b(0,5.379,-d+1.773,side,4.675,3.347,body);
   S.b(0,8.211,-d+.764,side,.872,.464,white);
   const T=F.sub(s*w*.5,-d/2,s*PI/2);
   T.b(0,1.747,.166,d,3.143,.571,'#cacdc5');
   // Keep the access stairs and both handrails wholly outside lane eight.
   const u=s*(center/2+(east?12.724:1.417));
   const stairs=F.sub(u,.23);
   F.b(u,1.623,.226,2.951,3.212,.491,concrete);
   (data.platforms??=[]).push([stairs.x,stairs.z,2.93,.465,3.218,4.686,F.a,1]);
   for(let j=0;j<18;j++){
     const v=.469+(j+.5)*.26,h=.122+(18-j)*.172;
     F.b(u,h*.5,v,2.918,h,.268,concrete)
   }
   for(let dir of sides){
     F.link([u+1.461*dir,4.277,.392],[u+1.461*dir,1.144,5.167],.055,rails,5);
     F.block(u+1.461*dir,2.641,.115,5.184);
     for(let k=0;k<5;k++)F.b(u+1.461*dir,3.716-k*.759,.519+k*1.139,.065,1.17,.078,rails)
   }
 }
 if(east){pressBox(F,center,d);return}
 const wallHeight=8.039;
 F.b(0,wallHeight*.5,-d+4.1,center,wallHeight,8.115,body);
 F.b(0,6.471,-d+8.221,center,6.489,.172,'#babfbf');
 for(let i=-7;i<=7;i++)F.b(i*center/15,6.496,-d+8.316,.049,6.492,.043,steel);
 for(let j=0;j<5;j++)F.b(0,3.676+j*1.342,-d+8.291,center,.049,.061,steel);

 for(let s of sides)F.g(s*center*.377,4.52,-d+8.399,1.893,2.458,.083,'#41515a');
 canopy(F,center+1.41,d);
}
function fence(F,x,v,l,h,base=0,rot=0,c=green){
 const A=F.sub(x,v,rot),n=Math.ceil(l/3.56);
 A.plane(0,base+h/2,0,l,h,'网球场围网','#fff',l/1.98,h/1.94);
 for(let k=0;k<=n;k++)A.b(l*(k/n-.5),base+h*.5,0,.089,h+.077,.098,c);
 for(let k=0;k<=2;k++)A.b(0,base+k*h/2,0,l,.074,.066,c);
 A.block(0,0,l,.116)
}
export function grandstand(data,block,x,z,west,east,name){
  group(name+'／西看台');
  const dx=east?54.86:west?49.493:52.427;
  const F=frame(x-dx,z,PI/2,block);
  if(!west){
     stand(data,F,east,name);
     if(east)keepClear(data,[[x-63,z,34,139]]);
     else keepClear(data,[[x-59,z,25,129]]);
     return
  }
  highTerrace(data,F)
}
// The west edge is the low terrace visible behind the 2026 autumn games,
// with dark mesh behind the rostrum. Temporary banners are omitted.
function highTerrace(data,F){
  const front=.483,depth=5.338,back=front-depth,top=1.659,half=7.309,end=9.391;
  const span=64.659,run=3.25,steps=9,base=.132;
  const walnut='#a66043',deck='#ac7656',sil='#c5c9c6';
  data.highStand={center:F.xz(0,0),front,back,top,half,end,run,steps,base};
  const width=half*2;
  // Stainless tubing including the intermediate return beside both stairs.
  function tube(x1,x2,z,y,H,n){
    for(let j=0;j<=n;j++){
      const x=x1+(x2-x1)*j/n;
      F.disc(x,y+H*.5,z,.028,.031,H,sil,8);
      F.disc(x,y+.023,z,.061,.061,.047,steel,10)
    }
    for(let h of [.192,H*.601,H])F.link([x1,y+h,z],[x2,y+h,z],h===H?.037:.021,sil,9)
  }
  function screens(A,w,cloth=true){
    const z=back+.246,green='#385548';
    const count=Math.ceil(w/3.102);
    fence(A,0,z,w,3.956,top+.026,0,'#213d36');
    for(let i=0;i<count;i++){
      const x=w*((i+.5)/count-.5),m=w/count;
      if(cloth){
        A.plane(x,top+1.023,z+.053,m-.057,1.897,'高地风挡',i%2?'#456757':'#3b5b52',1.3,.813);
        A.b(x,top+1.957,z+.064,m-.023,.043,.043,green)
      }
      for(let k of sides)A.b(x+k*(m/2-.087),top+1.982,z+.017,.024,3.955,.041,green)
    }
  }
  // Timber-clad centre. One low rail across the front and taller handrails
  // to either side. The top surface is a real walking terrace.
  F.b(0,(top+.079)*.5,(front+back)*.5,width,top-.079,depth,walnut);
  F.paving(0,(front+back)*.5,width,depth,top+.011,deck,'高地木纹',3.164);
  F.plane(0,(top+.104)*.5,front+.013,width,top-.109,'高地木纹','#b06d50',5.87,.67);
  for(let h of [.186,top-.02])F.b(0,h,front+.019,width+.044,.057,.069,h<.3?'#704735':sil);
  for(let j=-7;j<=7;j++)F.b(j*.979,.906,front+.021,.007,1.407,.013,'#89533c');
  tube(-half+.038,half-.038,front-.087,top,.708,12);
  F.block(0,front-.079,width,.129);
  for(let s of sides){
    const x=s*(half+end)*.5,w=end-half;
    // Two flights parallel to the sightline from the playing field.
    let nose=front-run;
    for(let i=0;i<steps;i++){
      let y=base+(top-base)*(i+1)/steps,d=run/steps,z=front-d*(i+.5);
      F.b(x,y*.5,z,w,y,d+.004,walnut);
      F.paving(x,z,w,d+.006,y+.008,'#ba7352','高地木纹',2.53);
      F.b(x,y-.009,z+d*.5-.006,w+.017,.033,.032,sil)
    }
    F.b(x,top*.5,(back+nose)*.5,w,top,nose-back,deck);
    F.paving(x,(back+nose)*.5,w,nose-back,top+.011,deck,'高地木纹',3.164);
    for(let m of [half+.021,end-.042]){
      const u=s*m;
      for(let j=0;j<=3;j++){
        const z=front-(j+.05)*run/3.08,y=base+(top-base)*j/3;
        F.disc(u,y+.519,z,.029,.033,1.044,sil,10);
      }
      for(let dy of [.234,.632,1.033])F.link([u,base+dy,front],[u,top+dy,nose],dy>.99?.037:.021,sil,9);
      F.block(u,front-run*.5,.096,run+.103)
    }
    const side=s*(end-.039);
    F.link([side,top+1.026,nose],[side,top+1.026,back+.146],.036,sil,9);
    F.disc(side,top+.526,back+.187,.031,.035,1.067,sil,9);
    F.block(side,(back+nose)*.5,.119,nose-back+.13);
    const A=F.sub(s*(span+end)*.5,0),l=span-end;
    // Stone risers with capped treads, visible mortar and vertical joints.
    for(let j=0;j<4;j++){
      const rise=(top-base)/4,tread=.927,y=base+rise*(j+1),edge=front-.621-j*tread;
      const z=(edge+back)*.5;
      A.b(0,y*.5,z,l,y,edge-back,'#8c8176');
      A.plane(0,y-rise*.5,edge+.012,l,rise-.008,'灰石砌体',j%2?'#c1b39e':'#b4afa6',l/1.837,.263);
      A.b(0,y-.029,edge-.451,l+.016,.089,1.042,'#afa89a');
      A.paving(0,edge-.456,l,tread,y+.022,'#beb7a8','青白石',2.274);
      for(let k=-16;k<=16;k++)A.b(k*1.63,y+.024,edge-.45,.013,.008,.923,'#877c6f');
    }
    A.block(0,(back+front-.566)*.5,l,depth-.549);
    screens(A,l);
    // Thin field-side lights with lower reverse-facing fixtures.
    for(let j=0;j<2;j++)highLight(F,s*(24.669+j*28.86),back+1.11,top,9.13,s*.16);
    screens(F.sub(s*(end+1.273)*.5,0),end-1.273);
  }
  // A visibly framed swing gate on the tennis court side, kept closed.
  const v=back+.253;
  screens(F,2.544,false);
  for(let k of sides){
    const x=k*.607;
    F.plane(x,top+1.003,v+.106,1.094,1.798,'高地风挡','#304942');
    for(let j of sides){
      F.b(x+j*.573,top+1.031,v+.111,.052,1.987,.063,'#1c3d34');
      F.b(x,top+1.039+j*.965,v+.111,1.163,.051,.056,'#1c3d34')
    }
    F.b(k*.125,top+1.102,v+.163,.048,.284,.046,al)
  }
  highLight(F,3.665,back+.746,top,10.845,0);
  F.block(3.665,back+.746,.45,.455);
}
function highLight(F,x,z,base,h,a){
 const B=F.sub(x,z,a);
 B.disc(0,base+h*.5,0,.077,.156,h,'#d8d6ce',11);
 B.disc(0,base+.101,0,.211,.238,.206,steel,11);
 for(let [y,s] of [[h-.713,-1],[h-.162,1]]){
   B.link([0,base+y-.136,0],[0,base+y,.246*s],.041,al,7);
   B.b(0,base+y,s*.238,.34,.327,.103,'#8b9495');
   B.b(0,base+y,s*.297,.278,.284,.031,'#edeede')
 }
}
// Long oblique view from the west stand. Two rows of four, a narrower
// pair above them, open frame and a maintenance platform behind the bank.
function innovationLights(F,x,z,dir){
 const T=F.sub(x,z,dir),steel='#7f898c',galv='#b3babb';
 T.disc(0,10.632,0,.114,.267,21.126,'#a1acac',12);
 T.disc(0,.388,0,.323,.379,.747,steel,12);
 T.block(0,0,.524,.524);
 const s=20.41;
 T.b(0,s,0,3.853,.096,1.024,steel);
 T.b(0,s+.119,.442,3.9,.077,.133,galv);
 for(let j=0;j<3;j++)T.b(0,s+.332+j*.658,.195,3.982,.074,.13,galv);
 for(let j=-2;j<=2;j++){
   T.b(j*.98,s+.802,.212,.057,1.736,.107,steel);
   T.b(j*.98,s+.56,-.485,.05,1.08,.05,galv)
 }
 for(let k=0;k<2;k++)T.b(0,s+.528+k*.544,-.485,3.941,.05,.048,galv);
 for(let j=0;j<3;j++)for(let k=0;k<(j===2?2:4);k++){
   const u=(k-(j===2?.5:1.5))*.983,v=s+.425+.695*j;
   T.b(u,v,.219,.474,.39,.261,steel);T.b(u,v,.364,.473,.392,.077,'#404b51');
   T.b(u,v,.409,.399,.309,.022,'#f9f5eb')
 }
}
function lighting(F,x,z,dir,tall){
 const T=F.sub(x,z,dir),h=tall?20.417:14.712,c=tall?3:2;
 T.disc(0,h/2,0,.116,.284,h,'#a9b2ab',10);
 T.disc(0,.415,0,.299,.354,.822,steel,10);
 T.block(0,0,.46,.46);
 T.b(0,h-.21,0,c*.59,.127,.147,al);
 for(let i=0;i<c;i++)for(let j=0;j<2;j++){
   let u=(i-(c-1)*.5)*.657,y=h+j*.735+.411;
   T.b(u,h+.403,0,.087,1.449,.085,'#8b938b');
   T.b(u,y,.195,.557,.619,.347,iron);
   T.b(u,y,.378,.49,.527,.065,'#ebe7d8');
   T.b(u,y+.312,.383,.548,.044,.225,steel)
 }
}
function eastTraining(A){
 for(let s of sides){
   const f=A.sub(s*12.629,56.49,s*.386);
   const p=[[0,0],...arc(0,0,16.262,-.305,.305,21)];
   f.poly(p,.183,'#c3a582','塑胶颗粒',4.188);
   f.line(p.concat([[0,0]]),.102,.195,white);
   f.disc(0,.193,0,1.121,1.123,.038,white,28);
   f.disc(0,.216,0,1.021,1.025,.027,riser,28)
 }
 A.paving(50.628,-4.884,2.076,78.816,.144,'#b25541','塑胶颗粒',3.23);
 for(let i of sides){
   A.paving(50.624+i*1.017,-4.891,.091,78.973,.163,white);
   A.paving(50.628,-4.884+i*44.97,3.083,10.474,.164,'#e3d2a1','塑胶颗粒',3.713);
   A.paving(50.628,-4.87+i*38.11,2.219,.324,.174,white)
 }
 A.paving(-35.021,-.941,1.333,73.697,.185,'#a15641','塑胶颗粒');
 for(let s of sides)A.paving(-35.021+s*.638,-.941,.087,73.71,.197,white)
}
function practiceCourt(F,side){
  const A=F.sub(-59.117,side*78.08,PI/2),g='#288363';
  A.paving(0,0,28.779,14.138,.13,g,'塑胶颗粒');
  // Faint pairs of training rectangles beside the ends of the stand.
  for(let s of sides){
    const u=s*4.136,w=6.115,d=12.581;
    A.line([[u-w*.5,-d*.5],[u+w*.5,-d*.5],[u+w*.5,d*.5],[u-w*.5,d*.5],[u-w*.5,-d*.5]],.061,.147,'#aaca9a');
    for(let z of [-1.92,0,1.92])A.line([[u-w*.5,z],[u+w*.5,z]],.071,.147,'#aaca9a')
  }
  if(side>0){
    const B=A.sub(14.553,3.989,PI/2);
    // Two little moveable bleachers at the southwest corner.
    for(let j of sides){
      for(let row=0;row<6;row++){
        const u=j*1.823,z=-row*.878,h=.486+row*.422;
        B.b(u,h,z,3.286,.128,.827,'#dee0d9');
        for(let k of sides)B.b(u+1.424*k,h*.46,z,.119,h,.102,'#70767b');
        for(let i=0;i<6;i++){
          const x=u+(i-2.5)*.519;
          B.b(x,h+.16,z,.469,.181,.497,'#db7667');
          B.b(x,h+.337,z-.226,.469,.39,.077,'#ede9db')
        }
      }
      B.block(j*1.823,-2.215,3.292,5.283)
    }
  }
}
function fengyuExtras(F){
 const faded='#c4c05c',frame='#f4f3ed';
 for(let s of sides){
   practiceCourt(F,s);
   // The four small goals face across, rather than along, the main field.
   for(let t of sides){
     const z=t===1?20.937:-22.853;
     const A=F.sub(s*33.77,z,s===1?-PI/2:PI/2);
     A.line([[-6.047,0],[-6.047,7.973],[6.047,7.973],[6.047,0]],.104,.213,faded);
     const u=(s===1&&t===-1?-8.013:t===1?1.032:-2.634)*s;
     const B=A.sub(u,0);
     for(let k of sides){
       B.b(k*2.415,1.189,-.137,.103,2.032,.107,frame);
       B.b(k*2.415,.921,-1.731,.089,1.529,.087,white);
       B.link([k*2.415,2.185,-.137],[k*2.415,1.681,-1.741],.054,white,5);
       B.sub(k*2.415,-.919,k*PI*.5).plane(0,.938,0,1.555,1.502,'足球网','#fff',1.182,1.192)
     }
     B.b(0,2.184,-.137,4.928,.095,.105,white);
     B.b(0,1.673,-1.742,4.91,.09,.098,white);
     B.plane(0,.939,-1.752,4.836,1.502,'足球网','#fff',3.611,1.192);
     face([B.p(-2.411,2.174,-.142),B.p(2.411,2.174,-.142),B.p(2.411,1.675,-1.741),B.p(-2.411,1.675,-1.741)],'#fff','足球网',[[0,0],[3.611,0],[3.611,1.177],[0,1.177]]);
     B.block(0,-.941,4.877,1.737)
   }
   // Staggered, parallel long jump runways and sandpits on the east side.
   const x=51.554+s*1.717,z=s<0?.108:-8.151;
   F.paving(x,z,1.46,91.73,.134,'#c57056','塑胶颗粒',4.519);
   for(let k of sides){
     F.paving(x+k*.658,z,.074,91.71,.142,'#f6d3b0');
     F.paving(x,z+50.201*k,3.173,8.96,.143,'#f2d7a3','塑胶颗粒',2.122);
     F.paving(x,z+50.226*k,2.924,8.661,.151,'#e4c087','塑胶颗粒',3.317);
     F.paving(x,z+43.149*k,1.292,.216,.152,white)
   }
 }
 // Blue equipment covers visible beyond the north penalty box in the
 // university's 360° view. These are moveable, not permanent buildings.
 for(let i of [-1,0,1]){
    const B=F.sub(-4.822+4.051*i,-58.478),w=i?2.492:4.385,h=i?1.439:.878,d=i?3.277:2.582;
    B.b(0,.153+h*.5,0,w,h,d,'#2267b3');
    B.b(0,h+.167,0,w+.044,.075,d+.052,'#438bd4');
    for(let s of sides)B.b(w*.317*s,h+.21,0,.063,.04,d+.091,'#9bc5e2');
    B.block(0,0,w,d)
 }
 for(let s of sides){
   const u=s*19.156,z=s*71.76;
   const ring=Array.from({length:31},(_,i)=>[u+1.262*cos(i*PI/15),z+1.262*sin(i*PI/15)]);
   F.line(ring,.107,.164,'#9a5040')
 }
}
export function fieldExtras(data,block,cx,cz,west,east,name,R0,lane,straight){
 group(name+'／分道、围网与运动器材');
 const F=frame(cx,cz,0,block);
 if(east)eastTraining(F);
 if(!east&&!west)fengyuExtras(F);
 for(let s of sides){
   let G=F.sub(0,s*50,s===1?0:PI);
   G.plane(0,1.317,1.796,7.291,2.324,'足球网','#fbf9eb',5.582,1.798);
   for(let k of sides)G.sub(k*3.655,.889,k*PI*.5).plane(0,1.32,0,1.79,2.338,'足球网','#fff',1.367,1.792);
   face([G.p(-3.653,2.633,0),G.p(3.653,2.633,0),G.p(3.653,2.505,1.809),G.p(-3.653,2.505,1.809)],'#fff','足球网',[[0,0],[5.56,0],[5.56,1.386],[0,1.386]],true);
   for(let k of sides){
      const x=k*(west?41.364:east?47.575:47.804),z=s*(west?64.613:east?79.725:70.836);
      if(east)innovationLights(F,x,z,Math.atan2(-x,-z));
      else lighting(F,x,z,Math.atan2(-x,-z),!west)
   }
   if(west)fence(F,50.824,s*37.213,59.933,3.636,.096,PI/2);
   else if(!east)fence(F,59.371,s*48.046,73.796,3.999,.101,PI/2);
   else fence(F,57.271,s*38.267,63.322,4.117,.096,PI/2);
   // Small forward gates either side of the curved ends leave the central axis free.
   if(!west)for(let k of sides)fence(F,k*28.962,s*(east?92.697:89.583),43.077,3.182,.147);
   for(let i=0;i<8;i++){
     const x=s*(R0+lane*(i+.5)),z=s*(straight-1.554),w=.376,h=.589;
     const pts=[[-w,h],[w,h],[w,-h],[-w,-h]].map(([u,v])=>F.p(x+s*u,.19,z+s*v));
     face(pts,white,'标识_道次'+(i+1),[[0,1],[1,1],[1,0],[0,0]]);
     const rad=R0+lane*(i+.5),stagger=i===0?0:2*PI*(lane*i-.1)/rad;
     let M=F.sub(rad*cos(stagger)*s,s*(straight+rad*sin(stagger)),-stagger+(s===1?0:PI));
     M.paving(0,0,1.194,.117,.192,'#fff9ec');
     M.paving(0,.949,.837,.088,.194,'#edd55d');
   }
   // Small practice goals by the ends of the hillside pitch.
   if(west){
     for(let j of sides){
       const G=F.sub(19.427*j,58.643*s);
       for(let k of sides)G.b(k*2.361,1.189,0,.091,2.036,.099,white);
       G.b(0,2.184,0,4.809,.091,.106,white);
       G.plane(0,1.207,.082,4.644,1.951,'足球网','#fff',3.54,1.578);
       G.block(0,.051,4.836,.116)
     }
   }
 }

}
export function courtSurrounds(data,block){
 group('体育场地／球场边界与出入口');
 // A single perimeter for adjacent pitches. Break each long run at gates,
 // leaving space for entering on foot and crossing the courts at mid-line.
 const groups=[[-319.18,-639.62,-193.058,-570.009],[-710.03,-488.991,-671.912,-359.219],[-709.595,-555.642,-638.415,-493.34],[191,-810.294,321.769,-751.987],[-267.763,-815.619,-190.611,-785.89]];
 for(let [x0,z0,x1,z1] of groups){
   let F=frame((x0+x1)/2,(z0+z1)/2,0,block),w=x1-x0,d=z1-z0,h=d>95?4.61:3.329;
   for(let s of sides){
     for(let k of sides){
       fence(F,(w*.25+1.721)*s,d*.5*k,w*.5-3.443,h,.145);
       fence(F,w*.5*k,(d*.25+1.714)*s,d*.5-3.433,h,.145,PI/2);
     }
     const count=Math.max(2,Math.round(Math.max(w,d)/30));
     for(let i=0;i<count;i++){
       let a=(i/(count-1)-.5)*.879;
       if(w>d)lighting(F,a*w,d*.5*s,-PI*(s>0?1:0),false);
       else lighting(F,w*.5*s,a*d,-PI*.5*s,false)
     }
   }
 }
}
