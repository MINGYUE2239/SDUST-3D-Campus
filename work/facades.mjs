/**
 * Campus infill, dorms and dining halls, built in metres.
 * References: SDUST campus aerial, https://jijian.sdust.edu.cn/info/1167/2362.htm
 * and cafeteria front elevations at https://news.sdust.edu.cn/info/1137/57676.htm
 * The materials are drawn from scratch. Vary opening patterns by building type.
 */
import * as m from './mesh.mjs';
const {texture,box,cyl,face,group,inside,PI,poly,rect,sign,rod,sin,cos,hypot,clamp}=m;
const glass=(...p)=>(m.glass||box)(...p);
const red='#995847',stone='#c5bfb5',cap='#e1ded6',anodized='#6e777b',dark='#293940';
const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
let initialized=false;
const clay='教学楼 · 陶砖',sand='教学楼 · 砂灰窗带',dormTex='公寓 · 阳台门窗',endTex='公寓 · 侧墙',metal='实验楼 · 铝板',membrane='屋面 · 防水层',rail='阳台 · 护栏',ac='空调 · 风机',bare='实心砖墙',court='庭院窗格';
function materials(){
 if(initialized)return;
 initialized=true;
 const rand=rng(665354),pick=a=>a[Math.floor(rand()*a.length)];
 const pane=(g,x,y,w,h,kind)=>{
   const residential=kind===dormTex,light=kind===sand||kind===court,grey=kind===metal;
   const stroke=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
   const grad=(x,y,w,h,a,b)=>{let v=g.createLinearGradient(0,y,0,y+h);v.addColorStop(0,a);v.addColorStop(1,b);stroke(x,y,w,h,v)};
   const gap=light?2.6:2.05;
   // Splayed reveals, stone cills and inner shadow.
   stroke(x-5,y-5,w+10,h+10,'#3e221f48');
   stroke(x-3,y-3,w+6,h+6,grey?'#768085':residential?'#a99c8e':'#d5cebe');
   stroke(x-1,y-1,w+2,h+2,'#555851');
   stroke(x,y,w,h,'#bbb9b1');
   let panes=grey?4:light?4:residential?3:kind===endTex?2:3;
   let unit=w/panes;
   const curtain=rand()<.65;
   for(let i=0;i<panes;i++){
     const a=x+unit*i+gap*.46,W=unit-gap*.92;
     const darkShade=pick(['#27343b','#27343d','#434849','#1d292d','#4a5357']);
     const sky=pick(['#718693','#87969e','#5b6e7a','#94a0a5','#718496']);
     const reflection=g.createLinearGradient(a,y,a+W*.25,y+h);
     reflection.addColorStop(0,darkShade);reflection.addColorStop(.19,sky);reflection.addColorStop(.24,sky);
     reflection.addColorStop(.28,grey?'#657d8f':pick(['#53646c','#536068','#455661','#68787e']));
     reflection.addColorStop(.73,darkShade);reflection.addColorStop(1,'#354049');
     stroke(a,y,W,h,reflection);
     stroke(a+1,y+h*.24,1,h*.75,'#1c2123aa');
     if(curtain&&(i===0||i===panes-1||rand()<.27)){
       let cw=W*(.21+rand()*.77),u=i===0?a:a+W-cw;
       stroke(u,y+h*.28,cw,h*.71,pick(['#cbcab954','#a8a69a4d','#c6c3b15d','#8c9da263','#b3ac995a','#e8ddbf77']));
       for(let j=0;j<cw-1;j+=3.5)stroke(u+j,y+h*.28,1.9,h*.7,'#332d251b')
     }
     if(rand()<.28)stroke(a+1,y+2,W-1,h*.24,'#14212b74');
     // Reflected light and irregular catches in the opening lights.
     if(rand()<.27){
       const col=pick(['#b1b5b7aa','#a0a4a6a5','#e2cfb592']);
       stroke(a+W*.28,y+h*.54,W*.47,1.15,col);
     }
     if(rand()<.15&&i!==1){
       stroke(a,y+h*.27,W,h*.71,'#09192277');
       stroke(a+(i===0?3:W-4),y+h*.28,1.6,h*.69,'#a1a7a7');
     }
   }
   stroke(x,y+h*.255,w,3.1,'#4a5050');stroke(x,y+h*.255+1.2,w,1.65,grey?'#778284':'#aaaead');
   grad(x,y,w,11,'#11171ecc','#27344100');stroke(x,y,3.15,h,'#1c212449');
   grad(x-4,y+h+4,w+10,6,'#1f181760','#2e1f1b00');stroke(x-5,y+h+1,w+10,3.25,'#ccc9be');
 };
 for(const kind of [clay,sand,dormTex,endTex,metal,bare,court]){
   const residential=kind===dormTex,light=kind===sand||kind===court,grey=kind===metal;
   let color=light?'#c9bca8':residential?'#915447':grey?'#b7b9b6':kind===endTex?'#8a4d40':'#965244';
   const sz=kind===bare?1:4,rows=kind===bare?1:3,dim=200;
   texture(kind,sz*dim,rows*dim,(g,W,H)=>{
     const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
     fill(0,0,W,H,color);
     const dx=dim/(grey?4:light?7:13),dz=dim/(grey?4:light?11:29);
     for(let j=0;j<Math.round(H/dz);j++)for(let i=-1;i<Math.round(W/dx);i++){
       const x=i*dx+(j%2&&!(grey||light)?dx*.5:0),y=j*dz;
       fill(x,y,dx-.48,dz-.57,rand()<.56?'rgba(32,16,10,'+(.04+rand()*.085)+')':'rgba(253,235,211,'+(rand()*.067)+')');
       fill(x,y,dx,.39,grey?'#34363845':'#e3d1b133');
       if(grey)fill(x,y,.5,dz,'#3e444644')
     }
     if(kind===bare)return;
     for(let i=0;i<sz;i++)for(let j=0;j<rows;j++){
       g.save();g.translate(i*dim,j*dim);
       if(residential){
         // Recessed loggias use a sliding glazed door, a separate vent and an enclosed service panel.
         fill(3,3,194,188,'#4e342d49');
         pane(g,15,22,120,156,kind);pane(g,143,22,43,89,endTex);
         fill(141,122,47,50,'#aba294');fill(143,123,44,45,'#6a665c');
         for(let y=126;y<168;y+=4)fill(143,y,44,1.3,'#b9b7ac');
         fill(0,182,200,18,'#b5b2a8');
         fill(0,0,200,8,'#d3cfc4');
       }else if(kind===endTex){
         pane(g,68,39,64,101,kind);
       }else if(light){
         pane(g,15,29,170,105,kind);
         fill(0,151,200,8,'#9e5746');fill(0,159,200,10,'#784437');fill(0,169,200,5,'#b66c56');
         fill(0,175,200,2,'#766f6655')
       }else if(grey) {
         pane(g,7,20,186,139,kind);fill(0,163,200,17,'#64727d');
       }else{
         pane(g,39,30,122,106,kind);
         fill(0,0,200,4,'#d0c8bb');fill(0,4,200,1.6,'#3e2b2565');
       }
       let v=g.createLinearGradient(0,0,0,200);
       v.addColorStop(0,residential?'#0d141798':'#1a181538');v.addColorStop(.31,'#18181600');v.addColorStop(.83,'#1b191700');v.addColorStop(1,'#1317192c');
       fill(0,0,200,200,v);
       g.restore()
     }
   });
 }
 texture(rail,512,128,(g,w,h)=>{
    g.fillStyle='#55595a';g.fillRect(0,1,w,6);g.fillRect(0,103,w,4);
    g.fillStyle='#c0c0bb';g.fillRect(0,0,w,2.6);g.fillRect(0,102,w,2);
    for(let i=0;i<=32;i++){
      g.fillStyle='#52595d';g.fillRect(i*16-1.2,6,2.5,100);
      g.fillStyle='#9da4a4';g.fillRect(i*16-1,7,1,98);
    }
    g.fillStyle='#a6a59c';g.fillRect(0,108,w,17);
    g.fillStyle='#dcdad2';g.fillRect(0,108,w,4);
    for(let i=0;i<=4;i++){g.fillStyle='#5b6160';g.fillRect(i*128-2,0,4,127)}
 },true);
 texture(ac,160,100,(g,w,h)=>{
   g.fillStyle='#d0cfc5';g.fillRect(0,0,w,h);
   g.fillStyle='#899393';g.fillRect(5,3,99,94);
   g.fillStyle='#c6c7c0';g.fillRect(6,4,97,92);
   let ring=(r,col)=>{g.beginPath();g.arc(55,50,r,0,PI*2);g.fillStyle=col;g.fill()};
   ring(44,'#8b918c');ring(42,'#424b4b');ring(13,'#88928e');
   for(let i=0;i<18;i++){g.strokeStyle='#b8bab5';g.lineWidth=.95;g.beginPath();g.arc(55,50,5+i*2.1,0,PI*2);g.stroke()}
   for(let i=0;i<14;i++){let a=PI*i/7;g.strokeStyle='#90958e';g.beginPath();g.moveTo(55,50);g.lineTo(55+42*cos(a),50+42*sin(a));g.stroke()}
   g.fillStyle='#b0b2ae';g.fillRect(110,3,1,94);g.fillStyle='#568499';g.fillRect(118,11,29,6);
   for(let i=0;i<6;i++){g.fillStyle='#888f8c';g.fillRect(125,65+i*3,22,1)}
 });
 texture(membrane,512,512,(g,w,h)=>{
   g.fillStyle='#e2e0da';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=64){
     g.fillStyle='rgba(39,38,31,'+(.012+rand()*.058)+')';g.fillRect(x,y,31.7,63.6);
     g.fillStyle='#3a3b390e';g.fillRect(x,y,1.1,64);g.fillRect(x,y,32,1)
   }
   for(let j=0;j<95;j++){
     let x=rand()*w,y=rand()*h,r=3+rand()*15;let s=g.createRadialGradient(x,y,0,x,y,r);s.addColorStop(0,'#72695911');s.addColorStop(1,'#72695900');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)
   }
 });
}
// A wall coordinate system: along the facade, height and outward distance.
function facade(x,z,a,L){
 const c=cos(a),s=sin(a);
 const pt=(u,y,v)=>[x+u*c+v*s,y,z-u*s+v*c];
 const part=(u,y,v,w,h,d,color,glazed=false)=>(glazed?glass:box)(...pt(u,y,v),w,h,d,color,a);
 const panel=(u,y,v,w,h,tex,U=1,V=1,offsetU=0,offsetV=0,col='#ffffff',shade=[.91,.91,1,1])=>{
   face([pt(u-w/2,y,v),pt(u+w/2,y,v),pt(u+w/2,y+h,v),pt(u-w/2,y+h,v)],col,tex,[[offsetU,V+offsetV],[U+offsetU,V+offsetV],[U+offsetU,offsetV],[offsetU,offsetV]],false,shade)
 };
 // Shallow projecting courses have an open rear where they abut the building.
 const course=(u,y,v,w,h,d,color)=>{
   let r=u+w*.5,l=u-w*.5,f=v+d,b=v,t=y+h;
   const A=pt(l,y,f),B=pt(r,y,f),C=pt(r,t,f),D=pt(l,t,f);
   face([A,B,C,D],color,null,null,false,[.79,.79,1,1]);
   if(d>.045){face([D,C,pt(r,t,b),pt(l,t,b)],color);face([pt(l,y,b),pt(r,y,b),B,A],color,null,null,false,[.57,.57,.85,.85])}
 };
 const acUnit=(u,y,v=0)=>{
   part(u,y,v+.19,.91,.54,.4,'#bfbbb2');
   panel(u,y-.27,v+.405,.92,.54,ac);
 };
 const label=(str,u,y,v,w,h,col,bg='transparent')=>sign(str,...pt(u,y,v),w,h,col,bg,a);
 return {L,pt,part,panel,course,acUnit,label}
}
function portal(F,h,name,dorm,modern){
 const {part,label}=F;
 const w=Math.min(F.L*.54,dorm?5.25:8.6),H=dorm?3.24:3.88;
 part(0,H/2+.1,.12,w+.98,H,.45,'#716b62');
 part(0,H*.49+.23,.38,w-.35,H-.31,.16,'#344652',true);
 for(let i=-2;i<=2;i++)part(w*.225*i,H*.5+.21,.49,.09,H-.33,.11,'#a3a199');
 part(0,H*.76,.51,w-.11,.088,.1,'#c8c8c1');
 for(let k of [-1,1]){
   part(k*(w*.5+.16),H/2+.11,.56,.54,H,1.28,stone);
   part(k*(w*.5+.18),.53,.56,.68,.84,1.41,'#726e68');
   part(k*.21,1.6,.57,.05,1.08,.09,cap);
 }
 for(let j=0;j<3;j++)part(0,.08+.112*j,1.4-j*.185,w+1.86,.16+.224*j,2.76-.37*j,j===0?'#817b72':j===1?'#99928a':'#b2aba0');
 part(0,H+.18,1.3,w+1.72,.42,2.82,cap);part(0,H-.056,1.29,w+1.4,.11,2.66,'#847e74');
 for(let k of [-1,1])part(k*(w*.5+.13),H*.51,2.3,.18,H,.18,anodized);
 if(name&&name.length<13&&(!dorm||/^G/.test(name))){
   part(0,H+.86,.23,Math.min(name.length*.91+1,w+1),.96,.51,dorm?'#315557':'#66372e');
   label(name,0,H+.86,.5,Math.min(name.length*.9+.75,w+.82),.92,'#f9eccf')
 }
}


function dining(item,blocks,roofTone){
 const east=item.id===1005579016;
 const name=east?'学海餐厅':'学者餐厅';
 const x=east?509:-461.8,z=east?-585:-588.7,R=east?26.4:29.75;
 const angle=PI/2,mainH=east?14.23:11.52,n=32;
 const pos=(t,r,y)=>[x+r*sin(t),y,z+r*cos(t)];
 const arc=(r,i0=-16,i1=16)=>Array.from({length:i1-i0+1},(_,i)=>{let [X,y,Z]=pos((i0+i)*PI/n,r,0);return [X,Z]});
 const rear=east?[[463,-585],[463,-616],[479,-618],[479,-626],[535,-626],[535,-617],[551,-616],[551,-585]]:[[-491.55,-606],[-484,-611],[-484,-618],[-476,-618],[-477,-628],[-403,-626],[-402,-606],[-432.05,-606]];
 const shape=[...arc(R),...rear.slice().reverse()];
 item.p=shape;item.holes=[];blocks.push({p:shape,holes:[]});
 group('餐厅／'+name);
 // A fan-shaped paved apron, joining the stair edges to the pedestrian path.
 const depth=east?13.4:17.46,cz=z+R;
 const apron=[[x-21,cz-9],[x+21,cz-9],[x+17,cz+depth],[x-17,cz+depth]];
 poly(apron,.078,'#e1ded9',[],'石板',7.7);
 for (const s of [-1,1]){
   for(const u of [10.48,10.87,16.48])rect(x+s*u,cz+depth/2-.7,.16,depth+1.35,.082,'#988e83');
   for(let i=0;i<2;i++){
     const a=s*(.273+i*.115),r=R+2.53;
     cyl(...pos(a,r,.42),.41,.28,.68,'#8a7360',16);
     cyl(...pos(a,r,.735),.439,.436,.105,'#ad8e72',16);
     const [X,,Z]=pos(a,r,0);
     m.instantiate('proto_bush'+(i+1),X,.766,Z,.48,a, .68)
   }
 }
 const piece=(theta,r,y,w,h,d,c,g=false)=>(g?glass:box)(...pos(theta,r,y),w,h,d,c,theta);
 function band(r,lo,hi,c,start=-16,stop=16,depth=0){
   for(let i=start;i<stop;i++){
     let a=i*PI/n,b=(i+1)*PI/n;
     let A=pos(a,r,lo),B=pos(b,r,lo),C=pos(b,r,hi),D=pos(a,r,hi);
     face([A,B,C,D],c,null,null,false,[.87,.87,1,1]);
     if(depth){
       face([D,C,pos(b,r-depth,hi),pos(a,r-depth,hi)],c);
       face([pos(a,r-depth,lo),pos(b,r-depth,lo),B,A],c,null,null,false,[.68,.68,.85,.85])
     }
   }
 }
 // Behind the curved hall is a rectangular catering block with smaller service windows.
 const footprint=[...rear,[x+R,z],[x-R,z]];
 for(let i=0;i<footprint.length;i++){
   const [x1,z1]=footprint[i],[x2,z2]=footprint[(i+1)%footprint.length],dx=x2-x1,dz=z2-z1,len=hypot(dx,dz);
   if(len<.08)continue;
   const a=-Math.atan2(-dz,-dx),F=facade((x1+x2)/2,(z1+z2)/2,a,len);
   const sameLine=Math.abs(z1-z)<.05&&Math.abs(z2-z)<.05&&len>R*1.85;
   if(!sameLine){
     F.panel(0,0,0,len,mainH,clay,Math.max(1,Math.round(len/4))/4,1);
     F.part(0,mainH+.08,0,len+.06,.54,.67,cap);
     for(let j=1;j<3;j++)F.course(0,mainH*j/3,0,len,.21,.36,stone);
   }else{
     F.part(0,mainH*.5,0,len,mainH,.13,'#514844')
   }
 }
 poly(footprint,mainH,roofTone,[],membrane,13);
 poly(arc(R-.27),mainH,roofTone,[],membrane,13);
 // Terrace, broad continuous flight of steps and a semicircular entrance awning.
 const doors=east?3:2;
 for(let k=0;k<4;k++){
   const r=R+3.52-k*.37;
   band(r,k*.164,.164*(k+1),k%2?'#99958d':'#898681',-doors-1,doors+1,4.1);
 }
 band(R+.36,0,.87,'#b6b0a5',-16,16,.45);
 const glassRows=east?[[.62,4.65],[5.52,8.69],[9.56,12.75]]:[[.63,4.53],[5.48,8.69]];
 for(const [j,[lo,hi]] of glassRows.entries()){
   const H=hi-lo,Y=(lo+hi)*.5;
   for(let i=-16;i<16;i++){
     const a=(i+.5)*PI/n,w=2*(R-.09)*Math.tan(PI/(2*n));
     const entrance=j===0&&i>=-doors&&i<doors;
     const c=entrance?'#27363f':['#435461','#5b6c77','#657485','#445769','#556572'][(i+16+j*2)%5];
     piece(a,R-.185,Y,w+.039,H,.237,c,true);
     piece(a,R+.039,hi-H*.279,w+.05,.08,.136,anodized);
     if(!entrance)piece(a,R+.014,Y,.065,H,.141,j===1&&east?'#c4c8ca':anodized);
     if(east&&j===1)for(let b of [-1,1])piece(a+b*.023,R+.048,Y,.047,H,.117,'#b9bbbc');
     if(entrance){
       piece(a,R+.024,3.12,w,.105,.17,'#959da0');
       for(const s of [-1,1]){
         const t=a+s*.024;
         piece(t,R+.108,2.29,.59,.32,.037,'#356181');
         piece(t,R+.132,2.29,.41,.071,.023,'#d1e4e9');
         piece(t,R+.107,1.12,.67,.64,.034,'#3e5056');
       }
       piece(a,R+.019,1.93,.06,2.6,.089,cap);
       piece(a,R+.093,2.18,w-.16,.098,.08,'#bbbdbb');
       for(let s of [-1,1]){
         const nudge=s*.178/R;
         piece(a+nudge,R+.097,1.99,.05,.98,.12,'#b4b7b7');
       }
     }
   }
   for(let i=-16;i<=16;i++){
     const t=i*PI/n;
     piece(t,R-.02,Y,.098,H,.245,anodized);
   }
   band(R+.159,hi-.02,hi+.135,cap,-16,16,.31);
   if(j===0||j===1||east){
     const last=j===glassRows.length-1;
     let high=last?(east?14.18:10.19):glassRows[j+1][0];
     band(R+.038,hi+.135,high,east?'#dbd7cd':'#96553e',-16,16,.34);
     band(R+.137,high-.116,high+.048,east?'#bbb7ae':cap,-16,16,.22);
     if(!east)for(let y=hi+.22;y<high-.12;y+=.099)band(R+.047,y,y+.012,'#ab7259')
   }
 }
 if(!east){
   band(R-3.26,10.19,11.73,'#4d565a',-16,16,.52);
   band(R-2.99,11.73,12.4,'#e1ded5',-16,16,.65);
   for(let i=-16;i<=16;i++)piece(i*PI/n,R-3,11,.13,1.6,.13,'#d1cdc3');
   band(R-.18,10.19,10.28,'#b6b1a7',-16,16,3.3);
 }
 for(let i=-16;i<=16;i+=2){
   const t=i*PI/n,hh=east?15.5:12.15;
   if(east)cyl(...pos(t,R+.04,hh*.5),.25,.285,hh,cap,12);
   else piece(t,R+.11,hh*.5,.46,hh,.87,'#e5e0d5');
 }
 if(east){
   for(let s of [-1,1])for(let j=0;j<3;j++){
     const t=s*(.856+j*.096);
     piece(t,R+.45,5.29,2.57,9.1,.88,'#99543d');
     if(j!==1)continue;
     piece(t,R+.91,5.46,1.87,7.53,.16,'#475b66',true);
     for(let k=0;k<3;k++)piece(t+(k-1)*.027,R+1,5.46,.11,7.53,.11,cap);
     piece(t,R+1.016,5.13,2.33,.57,.21,cap)
   }
   band(R+3.1,4.23,4.91,'#dedbd5',-5,5,3.8);
   band(R+3.13,4.21,4.29,'#979591',-5,5,.3);
   for(const k of [-1,1])piece(.097*k,R+.14,3.69,4.92,.51,.14,'#792f2c');
   for(const i of [-5,-2,2,5])cyl(...pos(i*PI/n,R+2.63,2.34),.23,.26,4.32,cap,16);
   band(R+2.65,15.4,15.86,'#dedbd6',-16,16,2.3);
   band(R-3.28,15.4,15.86,'#dedbd6',-16,16,1.19);
   for(let j=-16;j<=16;j++)piece(j*PI/n,R-.97,15.62,.34,.41,7.04,'#dedbd6');
   for(let i=-16;i<16;i++)for(let y of [14.45,14.82,15.17])piece((i+.5)*PI/n,R-.13,y,2.64,.054,.06,'#858787')
 }else{
   // Open concentric steel halo of the western dining hall.
   for(let j=0;j<5;j++)band(R-3.83+j*1.46,12.76,12.94,'#e4e0d5',-16,16,.17);
   for(let i=-16;i<=16;i+=2){
     let a=i*PI/n;piece(a,R-1.06,12.76,.161,.16,6.65,'#e3ded3');
     piece(a,R+.01,12.38,.25,.8,.42,'#ded7c9')
   }
   for(let y of [10.6,10.94])band(R+.09,y,y+.056,anodized,-16,16,.056)
 }
 [...name].forEach((ch,j)=>{
   const a=(j-1.5)*(east?.088:.08);
   const r=east?R+3.12:R+.67,H=east?5.37:9.54;
   for(const s of [-1,1])piece(a+s*.01,r-.12,H-.29,.041,.65,.095,'#5b4e39');
   sign(ch,...pos(a,r,H),1.54,east?1.43:1.31,east?'#8f7142':'#c0a169','transparent',a)
 });
 for(let s of [-1,1]){
   box(x+s*15,mainH+1.12,z-19,7.2,2.25,5.47,red);box(x+s*15,mainH+2.31,z-19,7.75,.21,5.86,cap);
   for(let i=0;i<4;i++)box(x+s*(9.75+i*3),mainH+.72,z-8,2.4,1.4,1.91,'#a5aaa7');
 }
}


/** Primary entrance and edge-led massing, with detailed public fronts and quieter side/rear walls. */
export function drawBuilding(item,approx,name,blocks,bounds){
 materials();
 const {id,p,tags:t,c:[X,Z]}=item;
 const rand=rng(id+301),pick=list=>list[Math.floor(rand()*list.length)];
 const [l,f,r,b]=bounds(p),w=r-l,d=b-f,holes=item.holes;
 let roofTone=pick(['#dddcd9','#eeeae5','#d5d4d0','#dedad5','#ebe9e5']);
 if(id===1005579016||id===1330813497){dining(item,blocks,roofTone);return}
 const canteen=/餐厅/.test(name),modern=id===1561659451||X<-1300&&!approx&&t.building!=='residential';
 const dorm=!!(t.building==='residential'||/^G[ABC]/.test(name)||Z<-545&&!/餐厅|中心|后勤|商场|菜鸟驿站/.test(name)&&X<457||approx);
 const teach=/^J\d+/.test(name),primary=teach||canteen||id===510567637;
 const levels=Number(t['building:levels'])||(canteen?3:dorm?6:id===510567637?5:5+Number(id%3===0));
 const h=Number(t.height)||levels*(dorm?3.22:4.06),short=h<10.4;
 if(!holes.length&&p.length===4&&w>45&&d>42&&X>-500&&Z>-360){
   holes.push([[l+15,f+16],[r-15,f+16],[r-15,b-16],[l+15,b-16]]);
 }
 blocks.push({p,holes});
 const kind=approx?'山海花园示意':dorm?'学生生活区':canteen?'餐厅':'教学与服务建筑';
 group(kind+'／'+(name||id));
 const lintel=pick(['#d6d2c9','#d2cabe','#d0c4b4','#dbd4c8']),brick=pick(['#864638','#904f40','#924c37','#81453c','#975842']);
 const tint=pick(['#e1e3df','#f4e8df','#f3f1ee','#eee7dd','#edf1ee','#f8f2ed']);
 poly(p,h+.11,roofTone,holes,membrane,14);
 poly(p,.015,'#afa596',holes);
 const sane=(x,z)=>inside(x,z,p)&&!holes.some(q=>inside(x,z,q));
 const canFit=(x,z,rx,rz)=>[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]].every(([s,t])=>sane(x+s*rx,z+t*rz));
 const walls=[];
 const addWalls=(ring,hole)=>{
   let area=0;for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length];area+=x*v-z*u}
   if((area>0)!==hole)ring=[...ring].reverse();
   for(let i=0;i<ring.length;i++){
     const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],dx=u-x,dz=v-z,L=hypot(dx,dz);
     if(L<.04)continue;
     const a=-Math.atan2(dz,dx),mx=(x+u)/2,mz=(z+v)/2;
     let score=hole||dx/L<.72?0:L*(.25+.75*(mz-f)/Math.max(1,d));
     if(canteen)score=hole||dx/L<.72?0:60-Math.abs(mx-X);
     walls.push({...facade(mx,mz,a,L),a,hole,score,dx,dz,mx,mz})
   }
 };
 addWalls(p,false);holes.forEach(q=>addWalls(q,true));
 let first=walls.reduce((a,b)=>a.score>b.score?a:b);
 if(canteen)first=null;
 let countAC=0;
 for(const F of walls){
   const {L,dx,dz,a,mx,mz,hole,part,panel,course,acUnit}=F;
   const outer=!hole&&!approx,front=dx/L>.65,across=Math.abs(dx)/L>.73;
   const main=front&&outer&&L>13;
   const balcony=main&&dorm&&L>15;
   const trim=outer&&L>12;
   const prominent=outer&&L>15&&!short&&(primary||main||modern);
   const bays=Math.max(1,Math.round(L/(dorm?3.86:modern?4.37:3.94)));
   const width=L/bays;
   const deck=.38,fh=(h-deck)/levels;
   const material=L<3.05?bare:modern?metal:hole?court:dorm?across?(dx>0?dormTex:clay):endTex:canteen?sand:clay;
   panel(0,deck,0,L,h+.12-deck,material,material===bare?L/3.8:bays/4,material===bare?levels:levels/3,Math.floor(rand()*4)/4,Math.floor(rand()*3)/3,tint,[.73,.73,1,1]);
   // Stone plinth and stepped, weathered concrete roof rim.
   course(0,.03,-.02,L+.03,.4,.17,'#908d84');
   course(0,h-.27,-.02,L+.07,.76,.34,lintel);
   if(L>7){
    course(0,h+.47,-.16,L+.12,.14,.59,cap);
    if(outer)course(0,h-.58,-.01,L,.22,.26,modern?anodized:brick);
   }
   if(!trim||short)continue;
   if(!balcony){
     if(prominent||dorm&&across){
       for(let j=1;j<levels;j++)course(0,deck+j*fh-.07,-.008,L+.05,.121,.197,modern?anodized:lintel);
     }
     // Vertical brick piers and secondary pilasters grouped in two- to four-bay ranges.
     let every=primary?3:dorm?5:4;
     for(let k=0;k<=bays;k+=every){
       let u=-L/2+width*k;
       if(k===0)u+=.21;else if(k===bays)u-=.21;
       const c=primary&&k%6===0?brick:dorm?brick:lintel;
       part(u,h*.5,.12,primary?.54:.41,h,.45,c);
       if(primary&&L>26&&k%6===0)part(u+.31,h*.5,.15,.12,h,.23,lintel)
     }
     if(primary&&L>19){
      for(let k=1;k<bays;k+=2){
       const u=-L/2+k*width;
       if(k%3===0)continue;
       part(u,h*.5,.09,.124,h-.5,.2,'#a2978a');
      }
     }
   }else{
     // Continuous balcony slabs, realistic rail silhouettes and projecting stair divisions.
     for(let j=1;j<levels;j++){
       const y=deck+j*fh-.18;
       course(0,y,-.018,L+.08,.17,.995,lintel);
       panel(0,y+.17,.938,L,.984,rail,bays,1);
       if(j===levels-1)course(0,h-.24,-.04,L+.1,.22,1.19,cap);
     }
     for(let j=0;j<=bays;j+=2){
       let u=-L/2+j*width;
       part(u,(h+fh*.54)*.5,.416,j%6===0?.55:.13,h-fh*.54,1.17,j%6===0?brick:lintel);
     }
     if(bays%2)part(L/2,h/2,.44,.39,h,1.12,brick);
   }
   if((main||primary)&&L>23&&!modern){
     const v=balcony?1.02:.09;
     for(let s of [-1,1]){
       let u=s*(L/2-.48);
       part(u,h/2,v+.11,.109,h,.13,'#847c71');
       if(countAC<(primary?20:8))for(let j=1;j<levels;j++){
         if(rand()<.31)continue;
         acUnit(s*(L/2-.68),deck+fh*j+1.03,v-.067);countAC++;
       }
     }
   }
   if(teach&&L>24){
     // Dark glazed stairwells with stone sidewalls and roof-heads.
     const u=(F===first||L<46)?Math.min(L/2-3.37,3.5*width):(-L/2+(2.5+(bays%2))*width);
     if(Math.abs(u)<L/2-1.75){
       part(u,h*.5+.51,.32,3.36,h+1,.79,brick);
       part(u,h*.5+.72,.752,2.35,h-.28,.17,'#415562',true);
       for(let j=0;j<levels;j++)part(u,deck+j*fh+.79,.86,2.46,.46,.125,anodized);
       for(let q of [-1,1])part(u+q*.48,h*.5+.68,.856,.06,h-.32,.07,'#d4cec4');
       part(u,h+1.2,.32,3.88,.24,1.52,cap)
     }
   }
 }
 if(!short&&!approx&&first&&first.score>0&&first.L>10)portal(first,h,name,dorm,modern);
 if(canteen){
   const F=facade(-1,-566.5,0,25.1);
   F.part(0,5.23,-4.93,28,10.44,11.4,stone);
   F.part(0,5.73,.92,26.58,9.83,.95,'#4d6672',true);
   for(let i=-8;i<=8;i++)F.part(i*1.58,5.82,1.43,.114,9.45,.21,cap);
   for(let i=0;i<3;i++)F.part(0,2.83+i*3.37,1.47,26.68,.124,.16,cap);
   F.part(0,10.86,.97,28.46,.64,2.67,cap);
   F.part(0,4.78,3.06,20,.72,5.61,cap);
   F.label('学 苑 餐 厅',0,5.71,5.79,9.67,1.32,'#b99661');
   for(let i=-3;i<=3;i+=2)cyl(...F.pt(i*3.1,2.31,4.96),.31,.35,4.56,'#d2cec3',12);
   for(let j=0;j<4;j++)F.part(0,.08+j*.095,4.58-.55*j,21.9,.16+j*.19,6.73-j*1.1,'#aea99f');
   blocks.push({p:[[-15,-572],[13,-572],[13,-564.9],[-15,-564.9]],holes:[]});
 }
 if(short||w<=12||d<=10)return;
 // Roof stairs, intake grilles and groups of rooftop fans.
 const maxRooms=approx?1:w>62&&d>27?2:1;
 const rooms=[];
 for(let j=0;j<28&&rooms.length<maxRooms;j++){
   const x=l+4.7+rand()*(w-9.4),z=f+4+rand()*(d-8);
   if(!canFit(x,z,3.95,3.11)||rooms.some(([u,v])=>hypot(x-u,z-v)<w*.37))continue;
   rooms.push([x,z]);
   const H=approx?1.4:dorm?2.08:2.58;
   box(x,h+H*.5,z,6.72,H,5.32,brick);
   box(x,h+H+.108,z,7.21,.22,5.77,'#d7d4cd');
   if(!approx){
     box(x,h+H+.246,z,6.64,.085,5.31,'#bdbab4');
     box(x-1.37,h+H*.51,z+2.69,1.05,H*.94,.11,'#585b5b');
     box(x+1.32,h+H*.61,z+2.69,1.59,.75,.067,'#383f43');
     for(let k=0;k<4;k++)box(x+1.32,h+H*.61-.27+k*.17,z+2.79,1.64,.064,.18,'#afb4b1');
   }
 }
 if(approx)return;
 let placed=0;
 for(let j=0;j<24&&placed<(teach?2:1);j++){
   const x=l+5+rand()*(w-10),z=f+3+rand()*(d-6);
   if(!canFit(x,z,4.64,1.69)||rooms.some(([u,v])=>hypot(x-u,z-v)<9))continue;
   placed++;rooms.push([x,z]);
   box(x,h+.23,z,8.6,.31,2.5,'#88847b');
   if(dorm){
     for(let i=-1;i<=1;i++){
       let c=x+i*2.7;
       box(c,h+.76,z,2.54,.82,1.74,'#c7c8c3');
       box(c,h+1.21,z,2.33,.104,1.4,'#66737c');
     }
   }else{
     for(let i=-1;i<=1;i++){
       let c=x+i*2.75;
       box(c,h+.98,z,2.42,1.23,1.95,'#c2c3c0');
       box(c,h+1.03,z+1.015,2.17,.89,.09,'#586368');
       cyl(c,h+1.625,z,.73,.73,.09,anodized,8);
     }
   }
 }
}
