// Envelopes for the podium and the tower, built from the same storey heights
// as library.js. Areas not evidenced above level 8 are return galleries only.
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards} from './hall-kit.mjs';

import {westWell as well} from './hall-section.js';
export const clear=f=>f===1?3.76:f===2?4.32:f===3?3.53:f===4?3.48:f<12?3.56:3.03;
export function beam(x1,z1,x2,z2,height,colour=milk,w=.17,kind=flat,y=0){
  const x=(x1+x2)/2,z=(z1+z2)/2;
  if(Math.abs(x1-x2)>.001&&Math.abs(z1-z2)>.001)throw Error('Only orthogonal walls in plan');
  solid(x,y+height/2,z,Math.abs(x1-x2)||w,height,Math.abs(z1-z2)||w,colour,kind);
  if(height>1.4&&y===0)box(x,.058,z,Math.abs(x1-x2)||w+.032,.116,Math.abs(z1-z2)||w+.032,'#aeaaa2',metal);
}
export function pier(x,z,h,w=1.14,d=w){
  solid(x,h*.5,z,w,h,d,cream,marble);
  box(x,.056,z,w+.016,.106,d+.016,'#b4aea3',metal);
  box(x,h-.046,z,w+.025,.086,d+.025,'#d0c8b9',marble)
}
export function glassWall(x1,z1,x2,z2,h,divs=0,screen=false){
  const w=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z1-z2,x2-x1);
  if(!divs)divs=Math.ceil(w/1.4);
  frame((x1+x2)/2,(z1+z2)/2,a,()=>{
    block(0,0,w,.09);
    for(let i=0;i<=divs;i++)box(-w/2+i*w/divs,h/2,0,.063,h,.093,iron,metal);
    box(0,.069,0,w,.13,.107,iron,metal);box(0,h-.077,0,w,.154,.124,iron,metal);
    quad(0,h/2,0,w,h-.16,screen?'#c9d8df':glass,pane);
    if(screen){
      quad(0,h*.51,-.036,w,h-.21,'#97999a','百叶');
      for(let j=0;j<divs;j++)for(let s of sides)box((j+.5+s*.394)*w/divs-w/2,h*.51,-.009,.008,h-.233,.007,'#787777');
      for(let i=1;i<h/.056;i++)quad(0,i*.056,-.023,w,.006,'#727579')
    }else{
      for(const s of [-1,1])quad(0,1.14,s*.014,w,.062,'#d4e0e4',flat,0);
    }
  })
}
function bay(x,z,w,h,angle,opaque=false){
  frame(x,z,angle,()=>{
    // Tall roller shades and recessed mullions visible from the study carrels.
    const count=Math.ceil(w/1.68),b=w/count;
    box(0,.32,0,w,.64,.21,cream,marble);
    box(0,.655,.049,w,.087,.29,'#bebcb1',metal);
    box(0,h-.21,0,w,.42,.22,milk);
    quad(0,(h+.25)/2,0,w,h-1.02,'#cee1ef',windowMat);
    for(let i=0;i<=count;i++)box(i*b-w*.5,(h+.25)/2,.058,.06,h-.94,.119,'#6f7980',metal);
    for(let i=0;i<count;i++)if((i%3)!==2||opaque){
      const fall=opaque?h-1-.02:(i%5===1?h*.34:h*.62);
      const x=(i+.5)*b-w/2,y=h-.369;
      quad(x,y-fall/2,.132,b-.038,fall,'#e0ded3',textile);
      box(x,y-fall,.138,b-.043,.021,.026,'#8d9293',metal)
    }
  })
}
function slab(x1,z1,x2,z2,mat=tile){
  const w=x2-x1,d=z2-z1,x=(x1+x2)/2,z=(z1+z2)/2;
  if(w<=0||d<=0)throw Error('Negative slab');
  area(x,z,w,d);
  box(x,-.179,z,w,.34,d,'#c5c0b9');
  if(mat===boards)plane(x,0,z,d,w,'#cfa578',mat,false,'馆内浅橡木',4.207,H);
  else plane(x,0,z,w,d,mat===tile?'#ede6d8':'#cfceca',mat)
}
export function ceiling(x1,z1,x2,z2,h,style='white',step=3.48,transverse=false){
  const x=(x1+x2)/2,z=(z1+z2)/2,w=transverse?z2-z1:x2-x1,d=transverse?x2-x1:z2-z1;
  if(w<=0||d<=0)throw Error('Empty ceiling');
  frame(x,z,transverse?H:0,()=>{
    const dark=style==='slats',lounge=style==='louvers';
    box(0,h+.104,0,w,.165,d,dark||lounge?'#29272b':'#e9e8e5',dark||lounge?flat:soffit);
    if(dark||lounge){
      const k=Math.ceil(w/(lounge?.345:.242));
      for(let j=0;j<k;j++)box((j+.5)*w/k-w/2,h-.033,0,lounge?.072:.046,lounge?.078:.101,d,lounge?'#79523c':'#946040',wood);
      // Narrow dark suspension channels are visible between the wood baffles.
      for(let i=0;i<d/1.986;i++)box(0,h+.008,(i+.2)*1.986-d/2,w,.021,.036,'#565257',metal)
    }
    const cols=Math.max(1,Math.round(w/step)),rows=Math.max(1,Math.round(d/(style==='strip'?2.61:step)));
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const dx=(i+.5)*w/cols-w/2,dz=(j+.5)*d/rows-d/2;
      const y=h-(dark||lounge?.112:.02);
      const ac=(i+5*j+1)%11===0&&cols>3&&rows>1;
      if(ac){
        instance('air',dx,y,dz,0,()=>{
          box(0,0,0,.59,.043,.59,'#fbfafa');
          box(0,-.028,0,.5,.018,.5,'#595b5d');
          for(let i=0;i<4;i++){
            let k=.436-.098*i;
            for(const s of sides){
              box(0,-.047, s*k/2,k,.011,.025,alum);
              box(s*k/2,-.047,0,.025,.012,k,alum)
            }
          }
        });continue
      }
      const kind=style==='square'||lounge?'square':style==='strip'||dark?'strip':'bar';
      instance(kind,dx,y,dz,0,()=>{
        const W=kind==='square'?.597:kind==='strip'?.103:.276,L=kind==='square'?.597:kind==='strip'?1.664:1.192;
        box(0,0,0,W+.046,.062,L+.045,'#bdbdbd',metal);
        plane(0,-.032,0,W,L,'#fffff6',lamp,true)
      })
    }
  })
}
export function rail(x1,z1,x2,z2,y=0,cap='#8c6445',protect=true,h=1.15){
  const w=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z1-z2,x2-x1);
  if(w<.01)return;
  frame((x1+x2)/2,(z1+z2)/2,a,()=>{
    if(protect)block(0,0,w,.102);
    box(0,y+.082,0,w,.155,.136,'#b7b6ae',metal);
    box(0,y+h-.028,0,w,.062,.095,cap,wood);
    box(0,y+h-.077,0,w,.029,.058,alum,metal);
    quad(0,y+(h+.095)*.5,0,w,h-.249,'#b0cdd0',pane);
    const num=Math.ceil(w/1.49);
    for(let j=0;j<=num;j++){
      const u=w*j/num-w/2;
      instance('railing'+h,u,y,0,0,()=>{
        box(0,h*.5,0,.038,h-.081,.045,'#939ca1',metal);
        for(const yy of [.23,h-.168])box(0,yy,0,.096,.038,.066,'#bdc5c6',metal)
      })
    }
  });
}
function vent(x,y,z,a){
  instance('circular',x,y,z,a,()=>{
    const n=16;
    for(let i=0;i<n;i++){
      const p=(r,j,depth)=>[r*Math.cos(2*j*PI/n),r*Math.sin(2*j*PI/n),depth];
      face([p(.193,i,.02),p(.193,i+1,.02),p(.104,i+1,.07),p(.104,i,.07)],'#e4e4e1',metal);
      face([p(.104,i,.07),p(.104,i+1,.07),[0,0,0]],'#483e3b')
    }
  });
}
function band(x1,z1,x2,z2,depth,inset,material=wood,vents=false){
  const w=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z1-z2,x2-x1);
  frame((x1+x2)/2,(z1+z2)/2,a,()=>{
    const c=material===wood?'#bd8962':'#e5d8c4';
    box(0,-depth*.5+.06,-.02,w,depth+.12,.27,c,material);
    box(0,-depth+.044,-.02,w,.085,.291,'#d3c3aa',metal);
    box(0,-depth-.03,-.22,w,.108,.535,'#e4e3df');
    box(0,.103,0,w,.042,.27,'#988674',metal);
    if(vents)for(let i=-2;i<=2;i++)vent(i*Math.min(w/6,2.83),-.957,.127,0)
  });
  if(!inset)rail(x1,z1,x2,z2,0,'#9e7754',true,1.21);
}
function arcade(n){
  room(n,'中庭回廊');
  const h=clear(n),depth=levels[n]-levels[n-1]-clear(n-1),bridge=n===8,above=n>8;
  const e=above?21.36:31.04,front=above?14.63:29.43,rear=above?-17.65:-32.43;
  const mat=n===3?vinyl:tile;
  slab(-e,rear,e,N,mat);slab(-e,S,e,front,mat);
  slab(-e,N,-X,S,mat);slab(X,N,e,S,mat);
  const lower=n<=8;
  band(-X,N,X,N,depth,lower||bridge,wood,n===4||n===9);
  band(X,S,-X,S,depth,lower&&n!==8||bridge,wood,n===4||n===9);
  band(-X,S,-X,N,depth,true,wood,n===3||n===9);
  band(X,N,X,S,depth,true,wood,n===3||n===9);
  const right=bridge?8.5:0;
  if(lower){
    // Landings stay open on the west end. No invisible emergency exits.
    rail(n<8?-12.61:-X,S,bridge?-right:X,S);
    rail(n>=3?-11.20:-X,N,bridge?-right:X,N);
    if(bridge){
      rail(right,S,X,S);rail(right,N,X,N);
      slab(-right,N,right,S,boards);
      for(const s of sides)rail(s*right,N,s*right,S);
      zone('冥想空间',0,-1.5,17,20.1)
    }
  }
  for(const s of sides)rail(s*X,N,s*X,S);
  for(const x of [-7.98,7.98])for(const z of [N-1.33,S+1.33])pier(x,z,h,1.03,1.04);
  for(const s of sides)for(const z of [-8.78,5.78])pier(s*16.77,z,h,1.08,1.08);
  if(above){
    for(const s of sides){
      bay(0,s>0?rear:front,42,h,s>0?0:PI,true);
      bay(-s*21.2,-1.5,31.8,h,s*H,true)
    }
  }
  ceiling(-e,rear,e,N,h,'strip',2.88);
  ceiling(-e,S,e,front,h,'strip',2.88);
  for(const s of sides){
    const low=above?e:20.25;
    ceiling(s===1?X:-low,N,s===1?low:-X,S,h,'strip',2.85,true)
  }
  if(!above){
    zone('中庭回廊',0,-1.5,40.5,31.1);
    mark('中庭',0,-1.5,'void')
  }
}
function outer(n){
  room(n,'外围护与幕墙内衬');
  const h=clear(n);
  if(n>=3){
    bay(0,-32.35,61.5,h,0,true);
    bay(0,29.35,61.5,h,PI,true)
  }else{
    if(n===1){
      beam(-30.99,29.35,30.99,29.35,h,cream);
      for(const s of sides)bay(s*16.57,-32.35,28.91,h,0,true)
    }else{
      bay(0,-32.35,61.8,h,0);
      for(const s of sides)bay(s*20.28,29.35,21.2,h,PI);
    }
  }
  for(const s of sides){
    if(n>=4)bay(-s*30.905,-1.5,61.8,h,s*H,true);
    else{
      beam(31*s,-32.43,31*s,-29.59,h);beam(31*s,23.21,31*s,29.48,h);
      beam(31*s,-29.59,41*s,-29.59,h);beam(31*s,23.21,41*s,23.21,h);
      beam(41*s,23.21,41*s,36.78,h);beam(41*s,-36.78,41*s,-29.59,h);
      for(const k of sides)bay(s*54.93,k*36.55,27.81,h,k<0?0:PI,true);
      if(n===1){
        bay(s*68.73,-20.79,31.47,h,-s*H);
        bay(s*68.73,17.93,37.15,h,-s*H)
      }else bay(s*68.73,0,73.08,h,-s*H,true)
    }
  }
}
function wings(n){
  const h=clear(n),mat=n===3?vinyl:tile;
  room(n,'裙楼');
  for(const s of sides){
    const lo=s===1?31.04:-41,hi=s===1?41:-31.04;
    slab(lo,-29.59,hi,23.21,mat);
    ceiling(lo,-29.59,hi,23.21,h,'strip',3.08,true);
    const a=s===1?41:-68.94,b=s===1?68.94:-41;
    slab(a,-36.78,b,-4,mat);
    if(n===2&&s===1){
      // The two-storey lecture hall fills the south-east podium. The only
      // open gallery is on the foyer side. A rail closes its three edges.
      band(41,-2.853,68.94,-2.853,1.528,false,marble);
      band(41,23.21,41,-2.853,1.484,false,marble);
      mark('报告厅上空',54.9,20,'void')
    }else slab(a,4,b,36.78,mat);
    if(s===1){
      slab(a,-4,b,n===2?-2.853:4,mat);
      if(n!==1)ceiling(a,-4,b,4,h,'strip',3.05,true)
    }else{
      if(n===1)slab(a,-4,b,4,mat);
      else{
        slab(a,-4,well.rear,4,mat);slab(well.end,-4,b,4,mat);
        const depth=levels[n]-levels[n-1]-clear(n-1);
        for(const z of [-4,4])band(well.rear,z,well.end,z,depth,false,n===2?marble:wood,n===2);
        band(well.rear,-4,well.rear,4,depth,false,marble);
        band(well.end,4,well.end,-4,depth,n===2,marble)
      }
      ceiling(a,-4,well.rear,4,h,'white',3);
      ceiling(well.end,-4,b,4,h,'white',2.8);
      if(n===3){
        // Dark illuminated coffers spanning the two galleries, looking upward
        // from the wood stair. Their narrow light rows run across the void.
        const len=well.end-well.rear,mid=(well.rear+well.end)/2;
        box(mid,h+.125,0,len,.245,8.12,'#2a2421');
        for(let j=0;j<=13;j++){
          const x=well.rear+len*j/13;
          box(x,h-.104,0,.173,.208,8.063,'#483128',wood);
          box(x,h-.212,0,.185,.016,8.064,'#896148',wood);
          if(j%4===3)continue;
          for(let z of [-2.672,-.901,.901,2.672]){
            cylinder(x,h-.248,z,.118,.062,'#716550',12,metal);
            cylinder(x,h-.281,z,.083,.009,'#fffdf2',12,lamp)
          }
        }
        for(let z of [-3.909,3.909])box(mid,h-.297,z,len,.174,.21,'#704a32',wood)
      }
    }
    for(const z of [-4.79,4.79])for(const x of [43.81,52.78,61.75])if((s<0||z<0||n===3)&&!(s<0&&x===61.75&&n===1))pier(s*x,z,h,1.04);
  }
}
function skylight(){
  room(13,'中庭采光顶');
  const y=4.055;
  box(0,y,-1.5,31.24,.22,S-N+.24,'#d6d8dc',soffit);
  for(let i=-10;i<=10;i++){
    box(i*1.46,y-.31,-1.5,.166,.516,20.1,alum,metal);
    if(i%2===0)plane(i*1.46,y-.586,-1.5,1.14,19.99,'#fdfdff',lamp,true)
  }
  for(let i=-3;i<=3;i++)box(0,y-.669,-1.5,31.29,.22,.123,'#adafb0',metal)
}
export function shell(){
  for(let n=1;n<=13;n++){
    room(n,'主楼');
    if(n<=2){
      slab(-31.04,-32.43,31.04,29.43,tile);
      const h=clear(n);
      if(n===1)ceiling(-31.04,-32.43,31.04,29.43,h,'strip',3.3);
      else{
        ceiling(-31.04,-32.43,31.04,N,h,'white',3.1);
        ceiling(-31.04,S,31.04,29.43,h,'white',3.04);
        ceiling(-31.04,N,-X,S,h,'strip',3.16,true);
        ceiling(X,N,31.04,S,h,'strip',3.16,true)
      }
    }else arcade(n);
    if(n<=3)wings(n);
    if(n<=8)outer(n)
  }
  skylight();
}
