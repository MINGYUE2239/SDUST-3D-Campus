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
      g.fillStyle=pick(['#c59a87','#c39a88','#c09687','#c1917e','#bd927f','#c09987','#c49580']);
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
function wing(block,k,l,f,r,t,edge,part){
 const x=k*(l+r)/2,z=(f+t)/2,w=hypot(r-l,t-f),a=k*Math.atan2(f-t,r-l),d=part===4?13:21.7;
 let top=edge?24.65:23.44;
 box(x,top/2,z,w+.27,top,d,clay,a);block(x,z,w+.27,d,a);
 for(let s of S){
   let rr=wall(x+s*sin(a)*d/2,z+s*cos(a)*d/2,a+(s<0?PI:0)),{b,g,rail}=rr;
   layer(rr,-w/2,w/2,.23,top,.018,brick,[.63,.63,1,1]);
   b(0,.29,.09,w,.58,.24,'#827d75');
   if(edge){
     let bw=w*.45;
     layer(rr,-w/2,w/2,.52,4.16,.045,limestone);
     for(let j=0;j<6;j++){
       let y=2.55+3.72*j;
       b(0,y,.062,bw+.29,2.42,.13,'#362c28');
       layer(rr,-bw/2,bw/2,y-1.07,y+1.04,.14,'J1 铝窗3');
       b(0,y-1.15,.145,bw+.36,.115,.33,ivory);
       if(j>0)b(0,y+1.6,.09,w,.165,.19,ivory)
     }
     for(let side of S)b(side*(w/2-.18),top/2,.22,.36,top,.46,clay)
   }else{
     const n=Math.round(w/6.8),dw=w/n;
     // Red upper storey and limestone infill between continuous brick pilasters.
     layer(rr,-w/2,w/2,.68,19.34,.05,limestone,[.76,.76,1,1]);
     for(let j=0;j<6;j++){
       const y=2.38+3.72*j,ww=dw-1.04;
       b(0,y,.095,w-.21,2.23,.16,'#312e2b');
       for(let i=0;i<n;i++){
         const u=(i+.5)*dw-w/2;
         let style=(i+3*j+part+(s===1?0:1))%3;
         layer(rr,u-ww/2,u+ww/2,y-1.035,y+1.05,.206,'J1 铝窗'+style,[.95,.95,.75,.75]);
         b(u,y,.235,.069,2.15,.1,'#3e464c');
         if(j===5||i===1||i===n-2)b(u,y+1.096,.32,ww+.12,.08,.21,'#51423c');
       }
       b(0,y-1.16,.196,w,.14,.49,j===5?'#d5c8b3':'#cecac0');
       b(0,y-1.29,.195,w,.105,.25,j===5?'#714336':'#a09a90')
     }
     for(let i=0;i<=n;i++){
       let u=i*dw-w/2,red=(i===2||i===n-2||i===0||i===n);
       const width=red?1.12:.89;
       b(u,11.75,.193,width,23.32,.42,red?clay:'#d8d4ca');
       layer(rr,u-width*.5,u+width*.5,.41,red?23.36:19.42,.41,red?brick:limestone);
       if(!red)b(u,21.43,.4,width,3.94,.12,'#994936');
       b(u,21.45,.51,.17,4.9,.34,ivory);
       if(red)for(let j=1;j<=5;j++)b(u,3.75*j+.47,.44,width+.05,.173,.09,ivory);
       if(i===1||i===n-1){
         const du=u+.24;
         rail(du,.28,.55,du,22.8,.55,.062,'#ada89f');
         for(let j=0;j<6;j++)b(du,1+3.72*j,.48,.17,.09,.25,'#6b6865')
       }
     }
     b(0,19.45,.37,w,.27,.53,'#a14935');b(0,19.28,.36,w,.13,.65,ivory);
     b(0,22.76,.25,w,.82,.42,'#a85340');b(0,23.33,.22,w+.5,.22,.62,'#d4cabd');
     // Elevated light roof with cross members and rear fascia.
     const nBeam=Math.round(w/3.3);
     for(let j=0;j<=nBeam;j++){
       let u=w*(j/nBeam-.5);
       b(u,24.39,-1.42,.139,2.27,.21,steel);
       b(u,25.56,-1.69,.139,.17,6.03,alum);
       rail(u,24.17,-1.41,u,25.5,.89,.058,alum)
     }
     for(let j=0;j<4;j++)b(0,25.685,.98-j*1.73,w+.35,.14,.13,'#acb1ae');
     b(0,25.76,-1.52,w+.31,.096,5.56,'#afbbb9');
     b(0,25.81,1.21,w+.5,.115,.19,ivory);
     b(0,24,-1.3,w,.12,.12,'#8a8b84')
   }
 }
 box(x,top+.06,z,w+.64,.16,d+.47,'#d4cfc4',a);
 const roof=wall(x,z,a);
 roof.b(0,top+.19,0,w-.46,.11,d-.94,'#a9aaa5');
 for(let s of S)roof.b(0,top+.35,s*(d/2-.41),w,.48,.29,'#cdc5b6');
 if(!edge){
  for(let i=-1;i<=1;i++){
    roof.b(i*12,top+.68,-1.95,4.7,.92,2.1,'#b4b2a9');
    for(let j of S)roof.b(i*12+j*1.1,top+1.17,-1.95,1.58,.06,1.55,'#737e80')
  }
  for(let s of S)roof.b(0,top+.54,s*2.36,w,.27,.36,'#798482')
 }
}
function j1(block){
 group('J1 公共教学楼／弧形楼与金属挑檐');
 const segs=[[15,-287.3],[21,-287.5],[69,-295.1],[77,-297.1],[119,-314.5],[126,-318]];
 for(let k of S){
   for(let j=0;j<segs.length-1;j++)wing(block,k,...segs[j],...segs[j+1],j%2===0,j);
   const end=wall(k*125.94,-318,k*PI/2+k*.46);
   layer(end,-6.34,6.34,.5,24.39,.25,brick);
   for(let j=0;j<6;j++)end.b(0,1.08+3.75*j,.29,12.75,.18,.15,ivory);
 }
 group('J1 公共教学楼／双塔与连廊');
 for(let k of S){
   const x=k*13.78,z=-286.74,tw=6.57,d=24.45;
   box(x,14.79,z,tw,29.58,d,clay);block(x,z,tw,d);
   box(x,29.69,z,tw+.19,.26,d+.25,'#b7a490');
   box(x,29.91,z,tw-.21,.22,d-.47,'#a69987');
   for(let s of S){
     const r=wall(x,z+s*d/2,s<0?PI:0),{b,g}=r;
     layer(r,-tw/2,tw/2,5.86,29.58,.025,brick);
     layer(r,-tw/2,tw/2,.03,5.86,.04,limestone,[.73,.73,1,1]);
     b(0,5.95,.092,tw,.15,.28,'#d2bba2');
     b(0,.43,.1,tw,.87,.24,'#8d877d');
     const bottom=6.2,h=19.89,w=2.92;
     b(0,bottom+h/2,.066,w+.28,h+.27,.106,'#493933');
     for(let j=0;j<13;j++){
       g(0,bottom+(j+.5)*h/13,.13,w,h/13-.055,.095,pick(['#4b6068','#405361','#506570','#42545b','#49606c']));
       b(0,bottom+j*h/13,.21,w+.06,.068,.106,'#3b4143')
     }
     for(let i=-1.5;i<=1.5;i++)b(i*w/3,bottom+h/2,.22,.068,h,.1,'#353c3e');
     for(let j=0;j<6;j++)for(const m of S)b(m*(tw+w+.18)/4,7.59+j*3.66,.106,(tw-w-.18)/2,.21,.145,ivory);
     b(0,23.48,.31,3.74,.23,.6,'#e0d6c3');
     const side=wall(x+s*tw/2,z,s*PI/2);
     layer(side,-d/2,d/2,.45,5.95,.03,limestone);
     layer(side,-d/2,d/2,5.95,29.58,.035,brick);
     for(let j=0;j<6;j++)side.b(0,7.59+j*3.66,.12,d,.21,.2,ivory);
     for(let j of S){
       side.b(j*9.5,5.15,.33,1.52,10.33,.73,'#d4cdbf');
       side.b(j*9.5,.47,.52,1.67,.95,.5,'#938e82');
     }
   }
 }
 sign('J1',16.03,28.48,-274.43,1.02,.78,'#332c25','#ebe3d1');
 box(0,17.61,-286.67,21.04,8.74,18.56,clay);
 box(0,11.92,-286.67,21.08,2.76,14.85,'#263239');
 box(0,10.25,-286.67,21.1,.91,15.46,'#aaa8a0');
 for(let s of S){
   const rr=wall(0,-286.67+s*9.28,s<0?PI:0),{b,g,rail}=rr;
   layer(rr,-10.52,10.52,13.25,21.98,.033,brick);
   for(let j=0;j<2;j++){
     const y=15.68+j*3.63;
     for(let i=-3;i<=3;i++){
       b(i*3,y,.064,2.56,1.88,.091,'#492d28');
       layer(rr,i*3-1.21,i*3+1.21,y-.81,y+.84,.115,'J1 铝窗3');
       b(i*3,y-.87,.119,2.63,.083,.168,'#b67d65')
     }
   }
   for(let j=0;j<=2;j++)b(0,13.77+j*3.65,.11,21.1,.18,.17,ivory);
   b(0,13.29,.08,21.1,.11,.45,'#a69b8e');
   g(0,11.91,-1.779,20.86,2.39,.09,'#2c393e');
   for(let j=-7;j<=7;j++)b(j*1.39,11.93,-1.68,.065,2.43,.13,'#242526');
   layer(rr,-10.53,10.53,9.78,10.73,-1.49,limestone,[.67,.67,.74,.74]);
   b(0,21.98,.08,21.4,.18,.39,ivory);
   for(let i=-7;i<=7;i++){
     b(i*1.42,22.58,-.02,.055,1.16,.076,'#687778');
     b(i*1.42,23.77,-1.14,.12,.12,4.25,alum)
   }
   for(let h of [22.39,22.98,23.15])b(0,h,0,21.15,.07,.07,'#637175');
   b(0,23.88,-1.14,21.07,.09,4.31,'#b2bfbe')
 }
 rect(0,-299,21,98,.102,'#cccac3','石板',9);
 for(const s of S){
   box(s*9.36,.16,-286.57,.91,.32,24.76,'#8a8986');
   for(let i=0;i<7;i++)cyl(s*9.37,.73,-275.47-i*3.47,.034,.039,.9,'#8c9595',8);
   rod([s*9.37,1.18,-275.47],[s*9.37,1.18,-296.29],.042,'#929896',8);
   for(let i=0;i<3;i++)box(s*6.2,9.69,-280-i*6.3,1.3,.097,.24,'#f4e7cc')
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
 const w=44.12;
 for(let s of S){
   arch(s,-w,w,9.19,14.64,1.31,'#ffffff',stone);
   arch(s,-w-.07,w+.07,14.62,15.18,1.54,'#dad6cd',null,.12);
   arch(s,-w-.09,w+.09,15.18,15.26,1.65,'#bcb7b0',null,.16);
   for(let y of [10.06,13.73]){
     arch(s,-43.42,43.42,y-.12,y+.14,.2,'#a77b68',null,.093);
     arch(s,-43.42,43.42,y+.12,y+.18,.185,'#bf9681',null,.13);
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
   let x=k*34.93;
   block(k*60.06,0,32.1,.37);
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
   for(let j=0;j<12;j++)box(k*(44.27+j*2.91),1.17,0,.24,2.39,.37,'#8f8174');
   for(let j=0;j<156;j++)box(k*(44.2+j*.205),1.13,0,.052,2.25,.063,'#414744');
   for(let y of [.31,1.78,2.09])box(k*60.06,y,0,32.1,.089,.081,'#505350');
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
   for(const x of [5.11,7.14,21.4,26.6]){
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
