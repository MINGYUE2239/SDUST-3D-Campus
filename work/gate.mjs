// South portal and the J1 complex, modelled with campus-aligned metric axes.
// References https://news.sdust.edu.cn/info/1132/78446.htm
// https://www.guanhai.com.cn/p/97057.html and the J1 forecourt photos.
import {box,glass,rod,cyl,face,rect,line,sign,texture,group,PI,sin,cos,hypot} from './mesh.mjs';
const S=[-1,1],ivory='#ddd9ce',alum='#788084',steel='#343b40',clay='#984b3b';
let state=941679;
const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
const pick=a=>a[Math.floor(random()*a.length)];
function makeMaterials(){
  texture('南门花岗石',512,512,(g,w,h)=>{
    g.fillStyle='#876655';g.fillRect(0,0,w,h);
    for(let i=0;i<4;i++)for(let j=0;j<6;j++){
      const x=i*128,y=j*h/6;
      g.fillStyle=pick(['#d1a390','#cb9f90','#cc9e90','#cb9889','#c79b8c','#cda192','#ce9d8b']);
      g.fillRect(x+.8,y+.64,126.8,h/6-1.15);
      g.fillStyle='#f1dace88';g.fillRect(x+1.2,y+1,125,.67);
      g.fillStyle='#61463247';g.fillRect(x+1.2,y+h/6-1.6,125,.78)
    }
    for(let i=0;i<28500;i++){
      g.fillStyle=pick(['#5a38271c','#38201818','#58301f17','#fff6e626']);
      g.fillRect(w*random(),h*random(),random()*2+.52,random()*1.6+.57)
    }
    for(let i=0;i<42;i++){
      let x=w*random(),y=h*random();
      let l=g.createLinearGradient(x,y,x+24,y);l.addColorStop(0,'#49192000');l.addColorStop(.46,'#5833190f');l.addColorStop(1,'#3b232300');
      g.fillStyle=l;g.fillRect(x,y,24,7+random()*150)
    }
  });
  texture('J1 烧结砖',512,512,(g,w,h)=>{
    g.fillStyle='#b88271';g.fillRect(0,0,w,h);
    for(let j=0;j<40;j++)for(let i=-1;i<12;i++){
      const x=(i+.5*(j%2))*w/12,y=j*h/40;
      g.fillStyle=pick(['#974d3d','#9d5041','#a55342','#a45643','#a65745','#9f523f','#97493a']);
      g.fillRect(x,y,w/12-1.1,h/40-1.1);g.fillStyle='#53291d4f';g.fillRect(x,y,w/12-1.1,1)
    }
    for(let i=0;i<18600;i++){
      g.fillStyle=pick(['#42281a22','#edd5b21f']);
      g.fillRect(random()*w,random()*h,random()*2+.5,.9)
    }
  });
  texture('J1 花岗岩基座',256,256,(g,w,h)=>{
    g.fillStyle='#938d84';g.fillRect(0,0,w,h);
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      g.fillStyle=pick(['#dcd9cf','#d7d2c5','#d2cec3','#d7d3cb']);
      g.fillRect(i*w/3+.62,j*h/4+.57,w/3-1.17,h/4-1);
    }
    for(let i=0;i<8500;i++){
      g.fillStyle=pick(['#0000000f','#ffffff19']);g.fillRect(random()*w,random()*h,random()*1.53+.7,random()*1.3+.7)
    }
  });
  texture('南门混凝土地面',512,512,(g,w,h)=>{
    g.fillStyle='#92908c';g.fillRect(0,0,w,h);
    for(let i=0;i<42000;i++){
      g.fillStyle=pick(['#17171820','#17182012','#eee7d21e','#ffffff26']);
      g.fillRect(w*random(),h*random(),random()*2.3+.62,random()*2+.65)
    }
    for(let i=0;i<15;i++){
      const x=w*random(),y=h*random(),r=20+random()*91;
      const grad=g.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,'#4c453c1a');grad.addColorStop(1,'#4c453c00');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
    }
  });
  texture('标识_南门铜字',2048,352,(g,w,h)=>{
    g.textAlign='center';g.textBaseline='middle';g.font='294px "STXingkai","STKaiti","KaiTi"';
    const grad=g.createLinearGradient(0,34,0,309);
    for(const [h,col] of [[0,'#f9d98a'],[.29,'#ffe7a4'],[.39,'#be8635'],[.58,'#deb45f'],[.80,'#ffdc85'],[1,'#996225']])grad.addColorStop(h,col);
    const names='山东科技大学';
    for(let i=0;i<6;i++){
      let x=(i+.5)*w/6,y=175+[2,2,12,-2,5,0][i];
      g.shadowColor='#362416b5';g.shadowOffsetX=7;g.shadowOffsetY=11;g.shadowBlur=4;
      g.strokeStyle='#543112';g.lineWidth=5.5;g.strokeText(names[i],x,y+2);
      g.shadowBlur=0;g.shadowColor='#0000';
      g.lineWidth=2.4;g.strokeStyle='#ffedb9';g.strokeText(names[i],x-1,y-1);
      g.fillStyle=grad;g.fillText(names[i],x,y)
    }
  },true);
  // A detailed pane with mullions, individual blinds and deep shadow at the lintel.
  for(let variant=0;variant<4;variant++){
    texture('J1 铝窗'+variant,512,256,(g,w,h)=>{
      let fill=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)};
      fill(0,0,w,h,'#302e2e');
      let n=variant===3?4:6,step=(w-12)/n;
      for(let i=0;i<n;i++){
        let x=6+step*i,grad=g.createLinearGradient(x,5,x+step*.25,250);
        let curtain=variant!==3&&random()<.36;
        grad.addColorStop(0,'#21313e');grad.addColorStop(.19,curtain?'#9d9c90':'#627078');grad.addColorStop(.51,curtain?'#858781':'#475762');grad.addColorStop(1,curtain?'#9b998f':'#314145');
        fill(x,5,step-3,h-10,grad);
        if(curtain)for(let k=0;k<step;k+=6){fill(x+k,7,2,h-18,'#18222830');fill(x+k+3,7,2,h-18,'#fff6cd36')}
        if(random()<.52)fill(x,6,step-2,h-12,'#10141c32');
        if(i%3===0)fill(x,5,step-3,h-10,'#adc0c41a');
        fill(x,6,1.8,h-10,'#aaaba088');fill(x,6,step-3,12,'#17171646');
        for(let j=0;j<8;j++)fill(x+random()*(step-6),201+random()*33,2+random()*6,11,'#3044384a')
      }
      for(const y of [59,186]){
        fill(4,y,w-8,6,'#262b2f');fill(3,y,w-6,1.38,'#8f918f');fill(3,y+6,w-6,4,'#0002')
      }
      fill(0,0,w,15,'#19192755');fill(0,0,12,h,'#30262655');
      fill(0,h-6,w,6,'#7e827d');
    })
  }
}
const scale={ 'J1 烧结砖':[3.1,3.1], '南门花岗石':[7.2,5.48], 'J1 花岗岩基座':[3.75,3.36] };
function layer(r,x1,x2,y1,y2,d,tex,shade=[.95,.95,.96,.96]){
  let [sx,sy]=scale[tex]||[x2-x1,y2-y1];
  const x=scale[tex]?x1/sx:0,y=scale[tex]?-y1/sy:1;
  let du=(x2-x1)/sx,dv=(y2-y1)/sy;
  face([r.pt(x1,y1,d),r.pt(x2,y1,d),r.pt(x2,y2,d),r.pt(x1,y2,d)],'#ffffff',tex,[[x,y],[x+du,y],[x+du,y-dv],[x,y-dv]],false,shade)
}
function wall(x,z,a){
  const c=cos(a),s=sin(a),pt=(u,y,v)=>[x+c*u+s*v,y,z-s*u+c*v];
  return {pt,b:(u,y,v,w,h,d,col)=>box(...pt(u,y,v),w,h,d,col,a),
    g:(u,y,v,w,h,d,col)=>glass(...pt(u,y,v),w,h,d,col,a),
    rail:(u,y,d,U,Y,D,r,col)=>rod(pt(u,y,d),pt(U,Y,D),r,col,5)};
}
const brick='J1 烧结砖',limestone='J1 花岗岩基座';
// On the south elevation, three sets of four wide bays alternate with
// narrower recessed red bays. Front and back mitres share the same corners.
function wing(block,k,lo,hi,part){
 const [l,f]=lo.mid,[r,t]=hi.mid,x=k*(l+r)/2,z=(f+t)/2,w=hypot(r-l,t-f),a=k*Math.atan2(f-t,r-l);
 const top=23.44,high=26.31,edge=part%2===0,n=edge?part===6?2:1:4;
 // The reported six storeys only apply to the three bays at the root of each
 // wing. Split the roof and its return on the actual mitred bay boundaries.
 const split={};
 for(const s of S)split[s]=lo[s].map((v,i)=>(v+hi[s][i])/2);
 const P=(q,s,y)=>[k*q[s][0],y,q[s][1]];
 const deck=(q,Q,y)=>[P(q,1,y),P(Q,1,y),P(Q,-1,y),P(q,-1,y)];
 if(part)face(deck(part===1?split:lo,hi,top),'#adaba3',null,null,k<0);
 if(part<2){
   face(deck(lo,part===1?split:hi,high),'#aca99f',null,null,k<0);
   const e=part===1?split:lo;
   face([P(e,1,top),P(e,-1,top),P(e,-1,high),P(e,1,high)],clay,brick,[[0,1],[6,1],[6,0],[0,0]],(part?1:-1)*k<0)
 }
 face(deck(lo,hi,0),clay,null,null,k>0);
 if(part===6||!part){
    const q=part===6?hi:lo;
    face([P(q,1,0),P(q,-1,0),P(q,-1,top),P(q,1,top)],clay,brick,[[0,6],[5,6],[5,0],[0,0]],(part===6?1:-1)*k<0)
 }
 block(x,z,w+.097,21.7,a);
 for(let s of S){
   const [X,Z]=lo[s],[U,V]=hi[s],L=hypot(U-X,V-Z);
   const angle=k*Math.atan2(Z-V,U-X)+(s===1?0:PI),rr=wall(k*(X+U)/2,(Z+V)/2,angle),{b,rail}=rr;
   layer(rr,-L/2,L/2,.01,top,.018,brick,[.68,.68,1,1]);
   b(0,.29,.09,L,.58,.24,'#827d75');
   layer(rr,-L/2,L/2,.51,4.046,.054,limestone);
   const pitch=L/n,wide=!edge,dd=4.35;
   const inner=part===1&&s*k>0,outer=part===1&&s*k<0;
   if(part<2){
     const a=outer?0:-L/2,c=inner?0:L/2;
     layer(rr,a,c,top,high,.018,brick,[1,1,1,1]);
     b((a+c)/2,high-.016,.073,c-a,.243,.491,'#d5cbc1');
     b((a+c)/2,25.427,.094,c-a,.132,.224,ivory);
     b((a+c)/2,21.575,.143,c-a,.193,.264,ivory)
   }
   // Three rows of four openings, not four rows up to the lower canopy.
   // The continuous fifth-floor ribbon projects beyond the stone panels.
   if(wide){
     for(let i=0;i<=n;i++){
       const u=i*pitch-L/2,dp=i===0||i===n?.49:.998;
       const v=i===0?dp/2:i===n?-dp/2:0;
       b(u+v,10.671,.322,dp,13.367,.684,'#c9c6bc');
       layer(rr,u+v-dp/2,u+v+dp/2,4.021,17.354,.677,limestone);
       b(u+v,2.137,.217,dp,3.791,.451,'#b6b1a6')
     }
     for(let j=0;j<=3;j++){
       const h=4.144+dd*j,hh=j===3?1.394:1.256;
       b(0,h,.302,L,hh,.692,'#d9d5ca');
       layer(rr,-L/2,L/2,h-hh/2,h+hh/2,.661,limestone,[.94,.94,1,1]);
       b(0,h-hh/2,.579,L,.066,.243,'#a9a397')
     }
   }else{
     for(let j=0;j<5;j++)b(0,dd*j+4.11,.11,L,.182,.258,ivory)
   }
   for(let i=0;i<n;i++){
     const u=(i+.5)*pitch-L/2,step=!part||(part===1&&u*k*s<0);
     for(let j=0;j<(step?6:5);j++){
       const y=2.498+dd*j,ww=pitch-(wide&&j<4?1.342:.884),hh=j>=4?2.048:2.014;
       b(u,y,.109,ww+.216,hh+.197,.143,'#3f302b');
       layer(rr,u-ww/2,u+ww/2,y-hh/2,y+hh/2,.194,'J1 铝窗'+((i+3*j+part+(s===1?0:1))%3),[1,1,.81,.81]);
       b(u,y,.217,.057,hh,.099,'#4a5557');
       b(u,y-hh*.5-.066,.179,ww+.142,.105,.346,j>=4||edge?'#c4bdb1':'#8c7262');
       if(wide&&j>0&&j<4){
         layer(rr,u-ww/2,u+ww/2,y-1.84,y-1.134,.164,brick);
         b(u,y-1.144,.216,ww,.054,.143,'#6d3d31')
       }
     }
     for(let t=0;t<=2;t++){
       if(t===2&&i<n-1)continue;
       const dx=u+(t-1)*pitch/2,H=(step?26.59:23.79)-17.71;
       b(dx,17.71+H/2,.331,t===1?.117:.209,H,.51,t===1?'#d7ccbf':'#c5bbb0');
       if(t!==1)b(dx,17.71+H/2,.313,.469,H-.196,.197,'#9c5041')
     }
   }
   b(0,18.237,.159,L,.123,.232,ivory);
   if(edge){
     rail(0,.25,.562,0,23.54,.562,.056,'#a29385');
     for(let j=0;j<5;j++)b(0,j*dd+4.102,.344,.166,.104,.528,steel)
   }
   if(!part)continue;
   // Exposed slats stop at the step. Leave open slots, supports and braces.
   const u0=inner?0:-L/2,u1=outer?0:L/2,hmid=(u0+u1)/2,len=u1-u0,N=part===1?2:n;
   b(hmid,22.961,.181,len,.183,.322,'#d4c7b9');
   b(hmid,23.649,-.109,len,.534,.271,'#b2a097');
   layer(rr,u0,u1,23.411,23.956,.066,brick);
   for(let i=0;i<=N;i++){
     const u=u0+len*i/N;
     b(u,24.42,-1.42,.168,2.37,.234,steel);
     b(u,25.56,-1.716,.236,.173,6.04,alum);
     rail(u,24.19,-1.417,u,25.51,1.119,.083,alum);
     b(u,24.181,.545,.205,2.768,.37,'#c4c6c1')
   }
   for(let j=0;j<5;j++)b(hmid,25.725,1.196-j*1.454,len+.253,.19,j===0?.531:.249,'#cfd1cd');
   b(hmid,25.734,-2.871,len+.195,.108,2.486,'#b5c1c0');
   b(hmid,25.911,1.368,len+.183,.091,.252,ivory)
 }
 // The 2020 overhead photo resolves the white roof members between
 // the two eaves. Sample the same mitres as the masonry below, so the
 // glazed and opaque strips turn together at the breaks in the arc.
 if(part){
   const start=part===1?.5:0,end=part===6?.902:1,span=end-start;
   function lattice(t,v){
      const at=q=>[0,1].map(i=>q[-1][i]*(1-v)+q[1][i]*v);
      const l=at(lo),r=at(hi);
      return [k*(l[0]*(1-t)+r[0]*t),l[1]*(1-t)+r[1]*t]
   }
   function brace(p0,p1,height,b,d,tone){
     const [X,Z]=p0,[u,v]=p1;
     box((X+u)*.5,height,(Z+v)*.5,hypot(u-X,v-Z)+.036,d,b,tone,Math.atan2(Z-v,u-X))
   }
   const cols=Math.max(1,Math.round(w*span/5.895));
   const pale='#eeeade';
   const mid=part===3||part===5;
   // Under the framing the dark strips reflect the sky. Leave the
   // service decks at both ends of the roof uncovered.
   if(part>=2&&part<=5){
     const point=(u,v)=>{const [X,Z]=lattice(u,v);return [X,25.641,Z]};
     for(let i=0;i<cols;i++)for(let j=0;j<3;j++){
       let a=start+i*span/cols+.003,b=start+(i+1)*span/cols-.003;
       const c=.219+j*.187,d=c+.183;
       face([point(a,d),point(b,d),point(b,c),point(a,c)],
        j===0&&part===3?'#aeb4af':mid?'#586778':'#7c8282',null,null,k<0)
     }
   }
   for(let i=0;i<=cols;i++){
     const u=start+i*span/cols;
     brace(lattice(u,-.065),lattice(u,1.059),25.868,.303,.203,pale);
     for(let v of [.271,.724]){
       const [X,Z]=lattice(u,v);box(X,24.576,Z,.196,2.399,.238,alum,a)
     }
   }
   for(let v of [.01,.215,.414,.692,.789,.987]){
     brace(lattice(start,v),lattice(end,v),25.851,v<.1||v>.90?.341:.214,.202,pale)
   }
   for(let i=1;i<cols*6;i++){
     if(i%6===0)continue;
     const u=start+i*span/(cols*6);
     for(let v of [-.061,.853])brace(lattice(u,v),lattice(u,v+.208),25.863,.137,.112,pale)
   }
 }
 if(!edge){
   const r=wall(x,z,a);
   for(let i=-1;i<=1;i++){
     if(part===1&&i*k!==1)continue;
     r.b(i*7,top+.68,-1.95,4.7,.92,2.1,'#b4b2a9');
     for(let j of S)r.b(i*7+j*1.1,top+1.17,-1.95,1.58,.06,1.55,'#737e80')
   }
   for(let s of S)r.b(0,top+.54,s*2.36,w,.27,.36,'#798482')
 }
}
// The stair towers have two distinct heads. The library-facing rectangles
// are narrower on the overhead photograph and the tall slot is set between
// two different pairs of brick piers. Dimensions inferred, not surveyed.
// https://huagong.sdust.edu.cn/info/1037/6840.htm
// https://huagong.sdust.edu.cn/info/1066/6641.htm
// https://news.sdust.edu.cn/info/1166/84495.htm
const northFace=-302.157,backW=7.91,backX=19.104,courseY=j=>9.144+j*4.209;
function stairHead(block,k,s){
 const rear=s<0,w=rear?backW:9.28,x=k*(rear?backX:18.94),edge=rear?northFace:-274.515;
 const inner=rear?-290.165:-287.011,d=Math.abs(edge-inner),z=(edge+inner)/2;
 const r=wall(x,edge,rear?PI:0),{b,g,rail}=r;
 box(x,17.34,z,w,34.68,d,clay);
 block(x,z,w,d);
 box(x,34.765,z,w+.2,.194,d+.191,'#c4b6a7');
 box(x,34.909,z,w-.565,.111,d-.548,rear&&k>0?'#434f59':'#afa69b');
 for(const i of S){
   box(x+i*(w/2-.13),35.071,z,.287,.581,d,'#92513c');
   box(x,35.037,z+i*(d*.5-.161),w-.376,.243,.173,'#a27966');
   const side=wall(x+i*w/2,z,i*PI/2);
   layer(side,-d/2,d/2,.01,7.52,.022,limestone);
   layer(side,-d/2,d/2,7.52,34.68,.021,brick);
   for(let j=0;j<6;j++)side.b(0,courseY(j),.122,d,.221,.202,ivory);
   side.b(-i*s*(d/2-2.722),6.425,.328,1.51,12.852,.724,'#d4cdbf');
   side.b(-i*s*(d/2-2.722),.485,.51,1.682,.969,.49,'#b1a895');
   // Narrow sets of windows look down into the opening from the north.
   if(rear&&i===-k)for(let j=0;j<5;j++){
     const u=i*(d/2-4.035),y=11.19+j*4.207;
     side.g(u,y,.123,4.277,2.218,.117,'#283d49');
     for(let m=-2;m<=2;m++)side.b(u+m*.842,y,.189,.06,2.213,.092,steel);
     side.b(u,y+.39,.209,4.31,.054,.087,steel);
     side.b(u,y-1.164,.135,4.416,.117,.372,alum)
   }
 }
 const returnWall=wall(x,inner,rear?0:PI);
 layer(returnWall,-w/2,w/2,7.52,34.68,.016,brick);
 for(let i=0;i<2;i++){
   box(x+i*1.204-.634,35.021,z+.498,.847,.135,1.334,'#9d9e97');
   box(x+i*1.204-.634,35.109,z+.498,.651,.052,1.136,'#72787c')
 }
 layer(r,-w/2,w/2,7.52,34.68,.025,brick);
 layer(r,-w/2,w/2,.02,7.52,.043,limestone,[.72,.72,.92,.92]);
 b(0,7.613,.075,w,.195,.323,'#dfc9b3');
 b(0,.43,.112,w,.851,.54,'#8c8378');
 const bottom=7.83,h=23.344,W=rear?3.684:4.12;
 b(0,bottom+h/2,.074,W+.281,h+.273,.287,'#593736');
 for(let j=0;j<13;j++){
   g(0,bottom+(j+.5)*h/13,.214,W,h/13-.054,.132,
       rear?['#384750','#334554','#43535a'][j%3]:['#405a6e','#30475c','#405569','#445e73'][(j+(k===1?2:0))%4]);
   b(0,bottom+j*h/13,.258,W+.057,.068,.093,'#536174');
   if(!rear&&(j===3||j===8))for(let i=-1;i<=1;i++){
      b(i*W/3,bottom+(j+.629)*h/13,.415,W/3-.054,.072,.32,steel);
      rail(i*W/3-.502,bottom+j*h/13,.279,i*W/3-.502,bottom+(j+.629)*h/13,.516,.038,steel)
   }
 }
 if(rear)for(let j=0;j<5;j++){
   const y=10.108+j*4.209;
   b(0,y,.318,W,.592,.076,'#8d9795');
   b(0,y+.298,.373,W,.053,.067,'#bfc6c3');
   b(0,y+1.144,.374,W,.041,.072,'#505858');
   for(let m=-10;m<=10;m++)b(m*.173,y+.721,.379,.023,.851,.033,steel);
   if(j<2)rail(0,y+1.707,.38,0,y+1.707,.42,.188,'#dedcd2')
 }
 for(let i=-1.5;i<=1.5;i++)b(i*W/3,bottom+h*.5,.321,.072,h,.074,'#697b87');
 for(let j=0;j<6;j++)for(const m of S)b(m*(w+W+.18)/4,courseY(j),.149,(w-W-.18)/2,.215,.271,ivory);
 b(0,27.754,.436,rear?4.31:5.316,.278,.846,'#d1c4b7');
 b(0,35.07,.018,w+.072,.568,.283,clay)
}
function linkHeads(k){
 const x=k*18.94,z=-288.588,gap=3.154;
 box(x,15.534,z,9.262,31.068,gap,clay);
 box(x,31.116,z,9.26,.104,gap,'#908880');
 for(const s of S){
   box(x+4.438*s,31.397,z,.135,.652,gap,'#867764');
   const R=wall(x+4.631*s,z,s*PI/2);
   layer(R,-gap/2,gap/2,.02,7.52,.021,limestone);
   layer(R,-gap/2,gap/2,7.52,31.068,.021,brick);
   for(let j=0;j<6;j++)R.b(0,courseY(j),.122,gap,.221,.202,ivory);
   box(x,31.561,z+s*1.476,9.21,.123,.154,alum)
 }
}
function rooftopFittings(){
 // Only the equipment visible above the parapets is represented.
 const pole=(x,z,h,s)=>{
   box(x,35.182,z,.453,.358,.432,'#817e76');
   rod([x,35.229,z],[x,35.171+h,z],.045,'#555b5d',7);
   for(let j=0;j<2;j++){
     const y=35.137+h-.325-j*.731;
     rod([x,y,z],[x+s*.316,y,z-.152],.032,'#8d9592',6)
   }
   box(x+s*.316,35.192+h-.655,z-.152,.188,1.161,.231,'#bdbebd',s*.256)
 };
 for(let j=0;j<4;j++)for(const s of S){
    const x=19.104+2.920*s,z=-300.851+j*2.963;
    pole(x,z,2.79+.329*((j+(s>0?1:0))%3),s);
    if(j<3)rod([x,35.796,z],[x,35.796,z+2.96],.022,steel,5)
 }
 for(let j=0;j<3;j++)pole(16.722+j*2.195,-300.514,3.925-.44*j,-1);
 for(let j=0;j<4;j++){
    const x=-20.905-.396*j,z=-276.041-1.708*j;
    box(x,35.153,z,.379,.315,.388,'#7f8179');
    rod([x,35.171,z],[x+.068,39.053-j*.271,z],.039,'#7f8183',6)
 }
}
function northBridge(){
 const half=backX-backW/2,L=half*2;
 const R=wall(0,-295.95,PI);
 // The northern face shows three unbroken rows, with the bottom glazing
 // slightly set back. It differs from the seven brick-framed bays in front.
 for(const s of S){
    R.b(s*(14.3+half)*.5,21.431,-2.893,half-14.249,9.854,5.77,clay);
    R.b(s*(14.3+half)*.5,12.718,-2.837,half-14.249,1.084,5.248,'#c3b5a7');
    R.b(s*(14.3+half)*.5,14.781,-2.837,half-14.249,3.303,5.248,'#182432')
 }
 layer(R,-half,half,16.51,26.36,.033,brick);
 for(let j=0;j<3;j++){
   const y=j?18.879+(j-1)*4.084:14.797,h=j?2.089:3.114,v=j?.165:-.031;
   R.b(0,y,v-.08,L-.038,h+.166,.108,'#281f1c');
   for(let i=0;i<8;i++){
     const pitch=L/8,x=-half+pitch*(i+.5);
     R.g(x,y,v,pitch-.035,h,.105,['#283f4c','#3f5565','#304452','#314b5f'][i%4]);
     for(let k=-1;k<=1;k++)R.b(x+k*pitch/3,y,v+.116,.041,h,.079,steel);
     R.b(x-pitch/2,y,v+.116,.065,h+.027,.112,steel)
   }
   for(const dy of [-.113,.603])R.b(0,y+dy,v+.119,L,.063,.086,steel);
   R.b(0,y-h/2-.061,v+.101,L,.095,.267,'#716762')
 }
 for(let j=0;j<=2;j++)R.b(0,16.693+j*4.22,.11,L,.206,.17,ivory);
 R.b(0,16.427,.08,L,.122,.462,'#a69b8e');
 R.b(0,12.687,-.38,L,1.078,.571,'#bcb7af');
 layer(R,-half,half,12.145,13.273,-.078,limestone,[.58,.58,.75,.75]);
 R.b(0,26.388,.08,L,.176,.39,ivory);
 R.b(0,26.707,-.187,L,.52,.389,clay);
 R.b(0,27.031,-.174,L,.139,.503,ivory);
 // Open lattice projects towards the new library.
 for(const x of [-14.91,-10.98,-6.134,6.165,10.98,14.91]){
   R.b(x,28.424,.182,.191,2.728,.246,ivory);
   R.b(x,29.935,.181,.215,.179,5.417,'#e4ddd0')
 }
 for(let i=0;i<4;i++)R.b(0,30.083,-2.464+i*1.78,L,.175,i===3?.45:.229,ivory);
 for(let i=-25;i<=25;i++)R.b(i*.598,29.962,2.009,.064,.071,1.224,alum);
 for(let i=-33;i<=33;i++)R.b(i*.448,27.542,.286,.037,.935,.052,alum);
 R.b(0,27.996,.286,L,.046,.06,'#9a9f9d');
 R.b(0,30.248,1.47,L,.111,.109,'#f1ece6')
}
function j1(block){
 group('J1 公共教学楼／弧形楼与金属挑檐');
 const segs=[[23.525,-287.3],[28.799,-287.946],[52.171,-291.82],[57.039,-292.759],[80.892,-297.816],[85.667,-299.572],[108.138,-309.218],[118.567,-314.52]];
 const joints=segs.map(([x,z],i)=>{
    const [l,f]=segs[Math.max(0,i-1)],[r,t]=segs[Math.min(i+1,segs.length-1)],a=i?Math.atan2(f-t,r-l):0;
    const q={mid:[x,z]};
    for(let s of S)q[s]=[x+s*10.85*sin(a),z+s*10.85*cos(a)];
    return q
 });
 for(let k of S){
   for(let j=0;j<joints.length-1;j++)wing(block,k,joints[j],joints[j+1],j);
   const end=wall(k*117.64,-320.113,k*.464);
   box(k*117.64,14.96,-320.113,18.38,29.92,6.033,clay,k*.464);
   block(k*117.64,-320.113,18.38,6.033,k*.464);
   for(let s of S){
     const side=wall(k*117.64+sin(k*.464)*s*3.017,-320.113+cos(k*.464)*s*3.017,k*.464+(s<0?PI:0));
     layer(side,-9.19,9.19,.15,29.92,.031,brick);
     for(let y of [26.68,27.46,28.24])side.b(0,y,.205,18.544,.291,.455,ivory);
     side.b(-k*s*3.952,27.448,.21,.446,5.287,.462,ivory);
     end.b(s*9.151,14.986,0,.203,30.042,6.173,clay);
     for(let y of [26.68,27.46,28.24])end.b(s*9.187,y,0,.451,.291,6.447,ivory)
   }
   // Narrow stair glazing on the outer cheek. In the river-side
   // photograph the light floor bands turn around the brick return.
   // The east end uses the same grid where the panoramic view is oblique.
   const [xg,,zg]=end.pt(k*9.276,0,0),E=wall(xg,zg,k*(.464+PI/2));
   const H=26.372,lower=3.829;
   layer(E,-3.011,3.011,0,lower,.097,limestone);
   E.b(0,(H+lower)/2,.096,5.756,H-lower,.149,'#36302c');
   for(let j=0;j<5;j++){
     const y=lower+(H-lower)*(j+.5)/5;
     E.g(0,y,.213,5.482,4.414,.124,j%3===0?'#425357':'#3c4b50');
     E.b(0,y+.245,.291,5.484,.567,.044,'#9da8a7');
     E.b(0,y+.553,.319,5.621,.069,.069,steel);
     E.b(0,y-.043,.317,5.615,.061,.11,steel);
     E.b(0,y-2.253,.328,5.729,.129,.158,'#2e3032');
   }
   for(let j=-2;j<=2;j++)E.b(j*1.397,(H+lower)/2,.346,j%2?.072:.113,H-lower,.153,steel);
   for(let s of S)E.b(s*2.913,15.015,.186,.164,29.913,.326,'#603f37');
   for(let y of [4.012,8.392,12.772,17.152,21.532]){
     end.b(0,y,3.105,18.51,.231,.229,ivory);
     end.b(-k*3.951,y,3.236,.056,.182,.031,'#8a7563')
   }
   layer(end,-9.176,9.176,.035,3.891,3.05,limestone);
   end.b(-k*3.952,15.231,3.097,.2,22.561,.174,'#cdbba8');
   // The return on the adjacent window bay is aligned with the mitred
   // roof instead of leaving a rectangular, untextured strip at the end.
   const [au,av]=joints[7][1],[bu,bv]=joints[7][-1],len=hypot(au-bu,av-bv);
   const Q=wall(k*(au+bu)/2,(av+bv)/2,k*Math.atan2(bv-av,au-bu));
   for(const y of [4.012,8.392,12.772,17.152,21.532]){
     Q.b(0,y,.077,len+.034,.181,.206,ivory)
   }
   layer(Q,-len/2,len/2,.04,3.878,.041,limestone);
   Q.b(len*k/2,11.784,.081,.187,23.367,.194,'#e3d5c4');
   Q.b(0,23.43,.082,len+.036,.224,.265,'#beb5a3');
   end.b(0,29.996,0,18.556,.173,6.26,'#cccac3');
   end.b(0,30.147,0,17.634,.155,5.636,'#979695')
 }
 // Tower centres and bridge width were inferred from two frontal aerials.
 // The 7 bays and the recessed, darker third band are also visible at grade.
 group('J1 公共教学楼／双塔与连廊');
 const half=14.30,span=half*2+.055;
 for(const k of S){
   for(const s of S)stairHead(block,k,s);
   linkHeads(k);block(18.94*k,-288.588,9.262,3.154)
 }
 rooftopFittings();
 sign('J1',22.088,33.702,-274.436,1.181,.918,'#293636','#e4e0d0');
 sign('J1',-backX,33.709,northFace-.076,1.326,1.045,'#293636','#e4e0d0',PI);
 const step=span/7;
 box(0,21.43,-286.67,span,9.86,18.56,clay);
 box(0,14.769,-286.67,span,3.463,14.853,'#212a34');
 box(0,12.701,-286.67,span,1.113,15.46,'#c3b5a7');
 northBridge();
 {
   const rr=wall(0,-277.39,0),{b,g}=rr;
   layer(rr,-half,half,16.52,26.36,.033,brick);
   for(let j=0;j<2;j++){
     const y=18.88+j*4.084;
     for(let i=-3;i<=3;i++){
       b(i*step,y,.064,3.413,2.196,.091,'#562b28');
       layer(rr,i*step-1.605,i*step+1.605,y-.97,y+.99,.118,'J1 铝窗3');
       b(i*step,y-.978,.139,3.462,.093,.184,'#b67d65')
     }
   }
   for(let j=0;j<=2;j++)b(0,16.693+j*4.22,.11,span,.206,.17,ivory);
   b(0,16.525,.08,span,.118,.45,'#a69b8e');
   g(0,14.793,-1.771,span-.15,3.187,.114,'#283442');
   for(let j=-9;j<=9;j++)b(j*1.534,14.768,-1.69,.062,3.211,.113,'#22272d');
   layer(rr,-half,half,12.145,13.273,-1.49,limestone,[.67,.67,.74,.74]);
   b(0,26.388,.08,span+.163,.176,.39,ivory);
   // Dark recessed rooftop screen below the pale projecting lattice.
   g(0,27.917,-2.742,span-.19,3.013,.152,'#586974');
   for(let i=-13;i<=13;i++){
     b(i*1.074,27.336,-.02,.056,1.908,.076,'#9ea49f');
     b(i*1.074,28.897,-1.14,.13,.118,4.254,alum);
     b(i*1.074,27.915,-2.605,.093,3.034,.12,'#b3b4ac')
   }
   for(let h of [27.013,27.665,28.281])b(0,h,0,span,.067,.069,'#6f7874');
   for(let j=0;j<4;j++)b(0,29.013,.783-j*1.378,span,.15,.164,'#dcd9ce')
 }
 box(0,28.927,-286.67,span,.234,12.624,'#9ba2a4');
 for(let i=-2;i<=2;i++)box(i*5.217,29.193,-286.67,.227,.198,19.881,'#f3ede5');
 for(let s of S){
   box(0,29.203,-286.67+s*1.738,span,.201,.147,'#e6e2da');
   box(0,29.203,-286.67+s*6.377,span,.201,.212,'#e6e2da')
 }
 for(let k of S){
   box(k*33.218,28.294,-287.366,19.273,.325,14.93,'#9d9995');
   for(let j=-3;j<=3;j++)box(k*33.218,28.575,-287.366+j*2.382,19.277,.173,.201,'#edeae3');
   for(let j=0;j<=16;j++){
     for(let t of S)box(k*(24.381+j*1.117),28.731,-287.366+t*5.769,.138,.144,3.157,'#e3e1db')
   }
   box(k*36.057,28.811,-287.4,4.329,.33,5.911,'#b5ada3');
   for(let i=0;i<4;i++){
     const x=k*(24.812+i*5.518);
     for(const z of [-281.308,-293.711])box(x,27.25,z,.24,2.049,.27,'#c0bfb5');
     box(x,28.548,-287.35,.163,.223,15.156,'#e7e4d9');
   }
 }
 // The stone pavement continues to the library road between two red bands.
 rect(0,-280.59,28.472,60.91,.098,'#cccac3','石板',9);
 for(const s of S){
   box(s*13.366,.16,-286.57,.91,.32,24.76,'#8a8986');
   for(let i=0;i<7;i++)cyl(s*13.378,.73,-275.47-i*3.47,.034,.039,.9,'#8c9595',8);
   rod([s*13.378,1.18,-275.47],[s*13.378,1.18,-296.29],.042,'#929896',8);
   for(let i=0;i<3;i++)box(s*8.277,12.077,-280-i*6.3,1.48,.137,.36,'#f4e7cc')
 }
}
const stone='南门花岗石';
const zFront=x=>4.08+.00201*x*x;
function arch(s,x1,x2,lo,hi,thick,col,tex=null,offset=0){
  const L=Math.min(x1,x2),R=Math.max(x1,x2),n=Math.max(1,Math.ceil((R-L)/1.74));
  const f=(x,y,d)=>[x,y,s*(zFront(x)+offset+d)];
  for(let i=0;i<n;i++){
    let l=L+(R-L)*i/n,r=L+(R-L)*(i+1)/n;
    const a=f(l,lo,0),b=f(r,lo,0),c=f(r,hi,0),d=f(l,hi,0);
    let A=f(l,lo,-thick),B=f(r,lo,-thick),C=f(r,hi,-thick),D=f(l,hi,-thick);
    const uv=tex?[[l/7.2,-lo/5.48],[r/7.2,-lo/5.48],[r/7.2,-hi/5.48],[l/7.2,-hi/5.48]]:null;
    face([a,b,c,d],col,tex,uv,s<0,[.965,.965,1,1]);
    face([A,B,C,D],tex?'#aa806f':col,null,null,s>0);
    face([d,c,C,D],tex?'#c59f8a':col,null,null,s<0);
    face([a,b,B,A],tex?'#a57d6a':col,null,null,s>0);
    if(i===0)face([a,d,D,A],tex?'#986f60':col,null,null,s<0);
    if(i===n-1)face([b,c,C,B],tex?'#a77b67':col,null,null,s>0)
  }
}
function southGate(block){
 group('南大门／双弧门楼');
 const w=42.454;
 for(let s of S){
   arch(s,-w,w,9.19,14.64,1.31,'#ffffff',stone);
   arch(s,-w-.07,w+.07,14.62,15.18,1.54,'#dad6cd',null,.12);
   arch(s,-w-.09,w+.09,15.18,15.26,1.65,'#bcb7b0',null,.16);
   for(let y of [10.06,13.73]){
     arch(s,-42.27,42.27,y-.12,y+.14,.2,'#a77b68',null,.093);
     arch(s,-42.27,42.27,y+.12,y+.18,.185,'#bf9681',null,.13);
     for(let m=-18;m<=18;m++){
       const x=m*2.3;
       if(Math.abs(x)<9&&y<12)continue;
       face([[x,y-.16,s*(zFront(x)+.111)],[x+.31,y-.16,s*(zFront(x+.31)+.11)],[x,y+.17,s*(zFront(x)+.11)]],'#805d51',null,null,s<0)
     }
   }
   for(let k of S){
     for(let [l,r,n] of [[11.87,17.99,2],[32.96,w,4]]){
       const m=(r+l)/2;
       arch(s,l*k,r*k,1.11,9.19,1.43,'#ffffff',stone);
       arch(s,(l-.16)*k,(r+.16)*k,.09,1.21,1.66,'#bcb7ae',null,.14);
       arch(s,(l-.26)*k,(r+.26)*k,1.18,1.4,1.82,'#a49e95',null,.23);
       arch(s,(l-.21)*k,(r+.21)*k,1.35,1.45,1.83,'#e7e4da',null,.26);
       // The narrow limestone reveals are flush with the backing wall. Brick-coloured fins project forward.
       const step=(r-l)/(n+1),slot=step*.27;
       for(let j=0;j<n;j++){
         const u=l+(j+1)*step;
         arch(s,(u-slot/2-.07)*k,(u+slot/2+.07)*k,1.46,9.19,.11,'#926f60',null,.059);
         arch(s,(u-slot/2)*k,(u+slot/2)*k,1.46,9.13,.12,'#e5e2d9',null,.103);
         for(let y=2.27;y<9.03;y+=.9133)arch(s,(u-slot/2)*k,(u+slot/2)*k,y,y+.022,.06,'#b4b0a9',null,.124);
       }
       for(let j=0;j<=n;j++){
         const a=l+j*step+(j?slot*.5+.01:0),b=l+(j+1)*step-(j<n?slot*.5+.01:0);
         arch(s,a*k,b*k,1.45,9.4,.48,'#ffffff',stone,.29);
       }
       if(s>0){
         const X=m*k,Z=zFront(X);
         block(X,0,r-l,2*Z+.22);
         box(X,.7,0,r-l+.22,1.27,2*Z-.94,'#bdb6a9');
         box(X,5.13,0,r-l,7.69,2*Z-1.43,'#a78071');
         for(let side of S){
           let X2=k*m+side*(r-l)/2;
           const fr=wall(X2,0,side*PI/2),v=Z-.79;
           layer(fr,-v,v,1.31,8.96,.013,stone,[.65,.65,.84,.84]);
         }
       }
     }
     arch(s,k*(w-.52),k*(w+.07),.05,14.79,1.57,'#e1ddd4',null,.37);
   }
   for(const [l,r] of [[-11.87,11.87],[17.99,32.96],[-32.96,-17.99]]){
     arch(s,l,r,8.92,9.19,1.35,'#d1cfc7',null,-.17);
     arch(s,l,r,8.89,8.96,1.21,'#726d64',null,-.29)
   }
 }
 // Thin stone coping closes the gap visible between the two curved screens.
 for(let j=-25;j<25;j++){
   const l=w*j/25,r=w*(j+1)/25,L=zFront(l)-1.047,T=zFront(r)-1.047;
   face([[l,14.093,L],[r,14.093,T],[r,14.093,-T],[l,14.093,-L]],j%6===0?'#b4a299':'#baa9a1');
 }
 for(let j=-20;j<=20;j++){
   let x=j*2.04,d=2*(zFront(x)-.43);
   box(x,9.58,0,.25,1.06,d,'#c4c1b8');
   box(x,9.04,0,.36,.145,d,'#e2e1d8');
   box(x,13.64,0,.24,.47,d,'#c3bcb0');
 }
 // Individual raised script glyphs follow the arc, with a dark bevel below the gilding.
 for(let i=0;i<6;i++){
   let a=(i-3)*2.73,b=a+2.73;
   const v=(x,y,d)=>[x,y,zFront(x)+d];
   let uv=[[i/6,.999],[(i+1)/6,.999],[(i+1)/6,.001],[i/6,.001]];
   for(const [dy,depth,color] of [[-.041,.101,'#513822'],[0,.187,'#ffffff']]){
     face([v(a,10.48+dy,depth),v(b,10.48+dy,depth),v(b,13.24+dy,depth),v(a,13.24+dy,depth)],color,'标识_南门铜字',uv);
   }
 }
 sign('579',12.7,2.36,zFront(12.7)+.33,1.08,.674,'#f2f4f5','#153875',-.049);
 group('南大门／值班室与门区');
 for(let k of S){
   // Satellite piers sit behind the two bows. They can be seen as two
   // short returns outside the portal on the low, centred campus photograph.
   const sideX=43.747*k;
   box(sideX,6.142,0,8.573,12.253,.747,'#c09988');
   for(let s of S)layer(wall(sideX,s*.372,s===1?0:PI),-4.288,4.288,.179,12.171,.025,stone);
   box(sideX,12.276,0,8.614,.166,.834,'#dccac1');
   box(sideX,.378,0,8.636,.597,.901,'#b4a697');
   block(45.27*k,0,5.614,.894);
   let x=k*34.93;
   block(k*59.24,0,33.74,.37);
   box(x,4.17,0,8.41,8.27,10.75,'#cecac2');block(x,0,8.41,10.75);
   for(let y of [2.07,6.11]){
     glass(x,y,0,8.79,1.83,11.12,'#33444a');
     for(let j=-4;j<=4;j++)box(k*30.506,y,j*1.32,.09,1.93,.071,'#232526');
     for(let s of S)for(let j=-3;j<=3;j++)box(x+j*1.34,y,5.596*s,.066,1.85,.093,'#35393a');
     box(x,y+1.06,0,9.12,.21,11.23,'#d9d6cd');box(x,y-1.04,0,8.97,.17,11.24,'#b6b0aa');
     box(k*30.48,y+.43,0,.13,.062,11.23,'#202227');
   }
   box(x,8.43,0,9.07,.37,11.52,'#d4d0c5');
   box(k*30.56,1.41,-.58,.19,2.76,1.19,'#383f41');
   sign('校园服务',k*30.42,3.89,-.55,3.46,.69,'#efece4','#244767',-k*PI/2);
   for(let j=0;j<12;j++)box(k*(42.52+j*3.047),1.17,0,.24,2.39,.37,'#8f8174');
   for(let j=0;j<164;j++)box(k*(42.55+j*.205),1.13,0,.052,2.25,.063,'#414744');
   for(let y of [.31,1.78,2.09])box(k*59.24,y,0,33.74,.089,.081,'#505350');
   // Folded stainless-steel scissor gates parked at the side, with the main route kept clear.
   const len=4.15,cX=k*(11.8-len/2);
   for(let j=0;j<=10;j++){
     const xx=cX+k*len*(.5-j/10);
     box(xx,.93,1,.07,1.48,.33,'#acb2af');
     if(j%2===0)cyl(xx,.165,1,.105,.105,.19,'#363739',8);
     if(j===10)continue;
     for(let s of S)rod([xx,.92+s*.605,1.192],[xx-k*len/10,.92-s*.605,1.192],.032,'#afb3b2',5)
   }
   box(k*7.64,.91,1,.36,1.61,.54,'#85888a');
   glass(k*7.64,1.11,1.29,.29,.62,.04,'#252d31');block(k*9.57,1,4.22,.4);
   for(const x of [5.13,21.5,26.6]){
     const X=x*k;
     block(X,1,.46,.81);
     box(X,.183,.54,.62,.24,4.71,'#b3b0a4');
     box(X,.828,.87,.46,1.14,.56,'#c6933c');
     box(X,1.41,.87,.41,.13,.51,'#262d30');
     for(let j=0;j<3;j++)box(X,.54+j*.26,1.161,.41,.086,.033,'#242525');
     rod([X,1.33,1.06],[X,2.31,1.22],.065,'#59676b');
     box(X,2.29,1.22,.35,.38,.13,'#2b3e4c');
     box(X,2.34,1.313,.17,.074,.045,'#b3ceb4');
   }
   for(let x of [11.19,18.65,31.55]){
     const X=x*k,z=zFront(X)+1.05;
     box(X,.22,z,.71,.23,.62,'#aba8a0');box(X,1.12,z,.076,1.82,.076,'#acb1ac');
     box(X,1.58,z,.91,1.48,.08,'#494e50');
     const tx=x<12?'步 行':x<27?'车 行':'通 道';
     sign(tx,X,1.66,z+.048,.9,1.27,'#f4f4ec','#1e5482');
     sign('↑',X,1.16,z+.05,.8,.39,'#ffffff','#1e5482')
   }
 }
 group('南大门／前场道路标线');
 rect(0,8.31,91.7,46.6,.104,'#e1dfd7','南门混凝土地面',9.8);
 for(const s of S){
   for(const x of [21.4,26.6]){
      line([[x*s,-7],[x*s,3],[x*s,9],[(x+.45)*s,11.1],[(x+3.45)*s,14.7]],.135,.119,'#deddd5')
   }
   for(let i=0;i<20;i++){
     const x=s*(.325+i*.565);
     box(x,.127,6.42,.566,.047,.35,i%2?'#e1dfcb':'#353636');
   }
   for(let j=0;j<6;j++)rect(s*23.95,-8.2-j*.84,4.17,.42,.117,'#e4e3dc');
   for(let j=0;j<5;j++){
     let x=s*13.67,z=8.54+2.09*j;
     box(x,.173,z,.54,.127,.54,'#48494c');
     cyl(x,.55,z,.072,.24,.66,'#b5492d',12);
     cyl(x,.586,z,.13,.169,.136,'#ece8d9',12)
   }
 }
}
export function buildGateAndJ1(block){
  state=941679;makeMaterials();j1(block);southGate(block)
}
