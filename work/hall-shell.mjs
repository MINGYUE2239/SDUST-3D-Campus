// Envelopes for the podium and the tower, built from the same storey heights
// as library.js. Areas not evidenced above level 8 are return galleries only.
import {bridgeHalf} from './hall-section.js';
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print} from './hall-kit.mjs';

import {westWell as well,eastWell,auditorium,sideWell,westCourts,southCourtOpening,stairLayout,span,wingAxis,wingWidth,stairX} from './hall-section.js';
export const clear=f=>f===1?3.76:f===2?4.32:f===3?3.53:f===4?3.48:f<12?3.56:3.03;
export function beam(x1,z1,x2,z2,height,colour=milk,w=.17,kind=flat,y=0){
  const x=(x1+x2)/2,z=(z1+z2)/2;
  if(Math.abs(x1-x2)>.001&&Math.abs(z1-z2)>.001)throw Error('Only orthogonal walls in plan');
  // A suspended header has no footprint. Actual headroom is tested
  // separately against the exported web triangles.
  const draw=y>=2.1?box:solid;
  draw(x,y+height/2,z,Math.abs(x1-x2)||w,height,Math.abs(z1-z2)||w,colour,kind);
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
function bay(x,z,w,h,angle,opaque=false,branded=false){
  frame(x,z,angle,()=>{
    // Tall roller shades and recessed mullions visible from the study carrels.
    const count=Math.ceil(w/1.68),b=w/count;
    box(0,.32,0,w,.64,.21,cream,marble);
    box(0,.655,.049,w,.087,.29,'#bebcb1',metal);
    box(0,h-.21,0,w,.42,.22,milk);
    quad(0,(h+.25)/2,0,w,h-1.02,'#cee1ef',windowMat);
    for(let i=0;i<=count;i++)box(i*b-w*.5,(h+.25)/2,.058,.06,h-.94,.119,'#6f7980',metal);
    for(let i=0;i<count;i++)if((i%3)!==2||opaque){
      const fall=branded?h-1.385:opaque?h-1-.02:(i%5===1?h*.34:h*.62);
      const x=(i+.5)*b-w/2,y=h-.369;
      quad(x,y-fall/2,.132,b-.038,fall,'#e0ded3',textile);
      box(x,y-fall,.138,b-.043,.021,.026,'#8d9293',metal);
      if(branded){
        print('blind-emblem',x,2.092,.142,.221,1.607,0,white,textile);
        box(x-b/2+.019,y-fall*.5,.151,.008,fall,.009,'#6d685f');
      }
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
    const c=material===wood?'#b48460':'#e5d8c4';
    // A fascia must terminate flush with a landing. Extending the usual
    // kick-plate across the opening left a second riser over the last step.
    box(0,-depth*.5-.003,-.02,w,depth-.006,.27,c,material);
    box(0,-depth+.044,-.02,w,.085,.291,'#d3c3aa',metal);
    box(0,-depth-.03,-.22,w,.108,.535,'#e4e3df');
    box(0,-.036,0,w,.042,.274,'#988674',metal);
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
  const right=bridge?bridgeHalf:0;
  if(lower){
    // Leave only the landing throats and the centre bridge open.
    for(let s of sides){
      const z=s<0?N:S,holes=[];
      if(bridge)holes.push([-right,right]);
      if(s<0){
        holes.push([stairX-span/2,stairX+span/2]);
        if(n===3)for(let k of sides)holes.push([k*wingAxis-wingWidth/2,k*wingAxis+wingWidth/2])
      }
      let left=-X;
      for(let [x1,x2] of holes.sort((a,b)=>a[0]-b[0])){
        if(x1>left)rail(left,z,x1,z);
        left=Math.max(x2,left)
      }
      rail(left,z,X,z);
    }
    if(bridge){
      const {outer,a}=stairLayout(7),L=outer-span/2,R=stairX+span/2;
      slab(-right,N,L,N+span,boards);slab(R,N,right,N+span,boards);
      slab(-right,N+span,right,S,boards);
      rail(L,N,L,N+span);rail(L,N+span,stairX-span/2,N+span);
      rail(L,N,stairX-span/2,N);
      for(const s of sides)rail(s*right,N,s*right,S);
      zone('冥想空间',0,-1.5,2*right,S-N)
    }
  }
  for(const s of sides)rail(s*X,N,s*X,S);
  if(above)for(const x of [-7.98,7.98])for(const z of [N-1.33,S+1.33])pier(x,z,h,1.03,1.04);
  for(const s of sides)for(const z of [-5.78,2.78])pier(s*(X+.55),z,h,1.04,1.02);
  if(above){
    // On 9F and above only the return galleries are visible from the
    // meditation bridge. Opaque lower timber panels meet a clear glass rail.
    for(const s of sides){
      const z=s<0?N:S;
      box(0,.356,z+.134*(-s),2*X,.714,.075,'#b48258',wood);
      box(0,.728,z+.162*(-s),2*X,.043,.087,'#9c775e',wood);
      box(s*X,.356,-1.5,.152,.714,S-N,'#ad805c',wood);
      for(let i=-6;i<=6;i++){
        const x=i*2.573;
        box(x,1.43,z+s*4.021,2.539,2.81,.077,'#515b65','百叶');
        for(let k of [-1,1])box(x+k*1.268,1.42,z+s*3.959,.048,2.817,.087,iron,metal);
        box(x,2.873,z+s*4.022,2.578,.102,.166,'#cfc8bc');
      }
    }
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
function westWindow(n){
  // Across from the steps the two glazed walls are set back slightly
  // behind the jambs. An opening sash interrupts the regular lower grid.
  frame(-68.682,well.center,H,()=>{
    const w=7.29,b=w/5,h=clear(n),top=h-.196;
    const rows=n===1?[.142,1.064,1.952,2.764,top]:[.195,1.317,2.712,top];
    const frameColor='#322e32';
    block(0,0,8,.272);
    for(const k of sides)box(k*3.865,h/2,0,.449,h,.43,cream,marble);
    box(0,h-.062,0,w,.151,.491,cream,marble);
    box(0,.061,0,w,.122,.521,'#c5b7a3',marble);
    for(const y of rows)box(0,y,0,w,.089,.172,frameColor,metal);
    for(let i=0;i<=5;i++){
      const u=-w/2+i*b;
      box(u,h/2,0,.084,h,.177,frameColor,metal);
      if(i===5)break;
      for(let j=1;j<rows.length;j++){
        const l=rows[j-1]+.038,t=rows[j]-.038,x=u+b/2;
        const p=(s,y)=>[x+s*(b/2-.036),y,n===1&&i===1&&j===2&&y===l?.18:.019];
        face([p(-1,l),p(1,l),p(1,t),p(-1,t)],'#514844','茶色玻璃');
        quad(x,(l+t)/2,-.045,b-.063,t-l,'#475364','百叶');
        if(p(1,l)[2]>.1){
          for(const s of sides)pipe(p(s,l),p(s,t),.026,frameColor,metal,6);
          pipe(p(1,l),p(-1,l),.036,frameColor,metal,6)
        }
      }
    }
    for(const y of [.55,1.294])box(0,y,.134,w,.044,.041,'#4e525a',metal)
  })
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
    if(n>=4){
      // Omit roller shades behind tiled walls in the NE and SW washrooms.
      const [a,b]=s<0?[-22.34,-13.25]:[11.2,20.53];
      for(const [l,r] of [[-32.4,a],[b,29.4]])bay(-s*30.905,(l+r)/2,r-l,h,s*H,true,n===8)
    }
    else{
      beam(31*s,-32.43,31*s,-29.59,h);beam(31*s,23.21,31*s,29.48,h);
      beam(31*s,-29.59,41*s,-29.59,h);beam(31*s,23.21,41*s,23.21,h);
      beam(41*s,23.21,41*s,36.78,h);beam(41*s,-36.78,41*s,-29.59,h);
      for(const k of sides)bay(s*54.93,k*36.55,27.81,h,k<0?0:PI,true);
      if(s<0&&n<3){
        const north=n===1?-5.055:well.north;
        bay(-68.73,(-36.52+north)/2,36.52+north,h,H,true);
        bay(-68.73,(36.52+well.south)/2,36.52-well.south,h,H,true);
        if(n===1)beam(-68.73,-.731,-68.73,well.north,h);
        westWindow(n)
      }else if(n===1){
        // The foyer builds its own double-height mullions and side returns.
        bay(s*68.73,-21.449,30.142,h,-s*H);
        bay(s*68.73,22.245,28.55,h,-s*H)
      }else if(n===2){
        bay(s*68.73,-21.449,30.142,h,-s*H,true);
        bay(s*68.73,22.245,28.55,h,-s*H,true)
      }else bay(s*68.73,0,73.08,h,-s*H,true)
    }
  }
}
// Cut the same horizontal openings in the floor above and the lid below.
// A rectangular decomposition prevents invisible slabs in the walk mesh.
function between(x1,z1,x2,z2,openings,build){
  const zs=[...new Set([z1,z2,...openings.flatMap(q=>[q[1],q[3]]).filter(z=>z>z1&&z<z2)])].sort((a,b)=>a-b);
  for(let i=1;i<zs.length;i++){
    const a=zs[i-1],b=zs[i];
    let l=x1;
    for(const [x,n,u,s] of openings.filter(q=>q[1]<b&&q[3]>a&&q[0]<x2&&q[2]>x1).sort((a,b)=>a[0]-b[0])){
      if(x>l)build(l,a,x,b);
      l=Math.max(l,u)
    }
    if(l<x2)build(l,a,x2,b)
  }
}
// The room and the passage below have different depths. Finish the inside
// of the step between the upper glass and the lower edge of the opening.
// This is a fitted return within the fixed external walls, not a survey.
function southReturn(depth){
  const [l,n,r,s]=westCourts[2],[a,,b,d]=southCourtOpening;
  const amber='#9e6d4e',trim='#b79770',joint='#5c4337';
  // Up from the lower ceiling, two closed cheeks. Carry the horizontal
  // joint across the entire corner so the two ends cannot open into a void.
  const cap=-1.304;
  for(const [x,z,w,k] of [[(l+a)/2,(n+s)/2,a-l,s-n],[(a+r)/2,(d+s)/2,r-a,s-d]]){
    box(x,(cap-depth)/2,z,w,cap+depth,k,amber,wood);
    box(x,cap+.041,z,w,.082,k,'#946448',wood);
    box(x,-depth-.006,z,w,.057,k,'#f5f2ed',soffit);
    for(let i=1;i<Math.round(w/1.284);i++)
      box(x+(i/Math.round(w/1.284)-.5)*w,cap+.084,z,.006,.007,k,'#633f2d',metal)
  }
  for(const [x,z,w,k,angle] of [[a,(n+d)/2,.046,d-n,H],[(a+b)/2,d,b-a,.046,PI]]){
    box(x,cap+.097,z,w,.054,k,trim,metal);
    box(x,cap-.051,z,w,.109,k,amber,wood);
    box(x,-depth+.046,z,w,.075,k,joint,metal);
    frame(x,z,angle,()=>{
      const span=Math.max(w,k);
      for(let j=0;j<3;j++){
        box((j-1)*span*.277,-depth+.19,.032,.733,.139,.043,'#d1c6b6',metal);
        for(let t=-2;t<=2;t++)box((j-1)*span*.277,-depth+.19+t*.019,.055,.661,.012,.01,'#57483f',metal)
      }
    })
  }
}
// The long recessed lights over the two smaller reading courts are
// separate from the timber grid over the stairs. The segmented panels
// and the dark slot along the upper lining are visible from the archive.
function courtRoof(bounds,h){
  const [l,n,r,s]=bounds,w=r-l,d=s-n,x=(r+l)/2,z=(n+s)/2;
  frame(x,z,0,()=>{
    const edge=h+1.012,angle=.219;
    for(const k of sides){
      for(const [a,b,W,turn] of [[0,d*.5*k,w,k>0?PI:0],[w*.5*k,0,d,-H*k]]){
        frame(a,b,turn,()=>{
          box(0,h+.279,-.021,W,.812,.212,'#955f42',wood);
          box(0,h-.113,.088,W,.066,.261,'#f6f0e6',soffit);
          box(0,h-.099,.222,W,.041,.024,'#c9a674',metal);
          box(0,edge-.164,.063,W,.342,.127,'#342f2d',metal);
          const steps=Math.ceil(W/.224);
          for(let j=0;j<steps;j++)box(((j+.5)/steps-.5)*W,edge-.167,.142,.031,.311,.061,'#514947',metal);
          box(0,edge-.338,.113,W,.052,.134,'#392c26',metal)
        })
      }
    }
    const fold=p=>edge+angle*(1-Math.abs(p)/(d/2));
    // A very shallow folded roof, supported on narrow transverse ribs.
    box(0,edge+angle+.077,0,w+.158,.119,d+.185,'#4c4640',soffit);
    const cells=Math.round(w/2.32);
    for(let i=0;i<=cells;i++){
      const u=(i/cells-.5)*w,v=u+w/cells;
      for(let j=-2;j<2;j++){
        const p=j*d/4,q=p+d/4;
        if(i<cells)face([[u,fold(p),p],[v,fold(p),p],[v,fold(q),q],[u,fold(q),q]],'#c8c2ba',soffit);
        pipe([u,fold(p)-.012,p],[u,fold(q)-.012,q],.028,'#48413c',metal,6)
      }
    }
    for(let k=-2;k<=2;k++)box(0,fold(k*d/4)-.009,k*d/4,w,.029,.021,'#665c51',metal)
  })
}
function cutCourts(h){
  const mat=vinyl,depth=levels[3]-levels[2]-clear(2);
  for(const bounds of [[-68.94,-36.78,-41,36.78],[-41,-29.59,-31.04,23.21]]){
    between(...bounds,westCourts,(x,z,u,v)=>slab(x,z,u,v,mat));
    // The middle aperture has its own dark coffer above the broad steps.
    between(...bounds,westCourts,(x,z,u,v)=>ceiling(x,z,u,v,h,'strip',3.085,true))
  }
  for(const [l,n,r,s] of westCourts){
    band(l,n,r,n,depth,false,wood);band(r,n,r,s,depth,false,wood);
    band(r,s,l,s,depth,false,wood);band(l,s,l,n,depth,false,wood);
    mark('挑空',(l+r)/2,(n+s)/2,'void')
  }
  room(3,'西翼南北天井与顶窗');
  for(const b of [westCourts[0],westCourts[2]])courtRoof(b,h);
  southReturn(depth);
  room(3,'西翼阶梯上空');
  const [l,n,r,s]=westCourts[1],wid=r-l,d=s-n,z=(s+n)/2;
  box((l+r)/2,h+.123,z,wid,.245,d,'#302b2b');
  for(let j=0;j<=24;j++){
    const x=l+wid*j/24;
    box(x,h-.104,z,.173,.208,d+.02,'#483128',wood);
    box(x,h-.212,z,.185,.016,d+.02,'#896148',wood);
    if(j%6===5)continue;
    for(let k of [-2.672,-.901,.901,2.672]){
      cylinder(x,h-.248,z+k,.128,.062,'#716550',12,metal);
      cylinder(x,h-.281,z+k,.114,.012,'#fffdf2',16,lamp)
    }
  }
  for(let k of [n,s])box((l+r)/2,h-.297,k,wid,.174,.21,'#704a32',wood)
}
export function westLids(){
  const h=clear(2);
  const lid=(x,z,u,v)=>ceiling(x,z,u,v,h,'white',3.143);
  between(-68.94,-36.78,-41,well.north,[westCourts[0]],lid);
  between(-68.94,well.south,-41,36.78,[southCourtOpening],lid)
}
function wings(n){
  const h=clear(n),mat=n===3?vinyl:tile;
  room(n,'裙楼');
  for(const s of sides){
    const lo=s===1?31.04:-41,hi=s===1?41:-31.04;
    if(n===3&&s<0){cutCourts(h);continue}
    slab(lo,-29.59,hi,23.21,mat);
    if(n===2&&s<0)between(lo,-29.59,hi,23.21,[westCourts[1]],(x,z,u,v)=>ceiling(x,z,u,v,h,'strip',3.08,true));
    else ceiling(lo,-29.59,hi,23.21,h,'strip',3.08,true);
    const a=s===1?41:-68.94,b=s===1?68.94:-41;
    const offset=well.center;
    if(s>0){
      const {north,south,screen,header,end}=eastWell;
      if(n!==2){
        slab(a,-36.78,b,36.78,mat);
        if(n===3)ceiling(a,north,b,south,h,'strip',3.05,true)
      }else{
        // The reception suite supports the upper storey, but the space
        // between it and the two tiers of entry glazing is double height.
        slab(a,-36.78,b,header,mat);
        slab(a,header,screen,north,mat);
        slab(a,north,end,south,mat);
        band(a,23.21,a,south,1.484,false,marble);
        // The last tread leads onto the mezzanine, not a fenced opening.
        band(a,north,a,south,1.484,true,marble);
        rail(a,south,end,south);
        rail(a,south,a,23.21);
        // Deep transverse oak beams and small lamps above the east steps.
        const span=south-north,zc=(north+south)/2;
        box((a+screen)/2,h+.079,zc,screen-a,.174,span,'#302629',soffit);
        for(let i=0;i<8;i++){
          const m=(screen-a)/8,x=a+m*(i+.5);
          box(x,h-.041,zc,m-.091,.07,span-.056,'#4a3431',wood);
          box(x+m/2,h-.201,zc,.197,.425,span,'#49322c',wood);
          box(x+m/2,h-.414,zc,.196,.018,span,'#85604d',wood);
          for(const u of [-1,0,1]){
            const z=zc+u*span*.337;
            box(x,h-.098,z,.162,.068,.161,'#434142',metal);
            plane(x,h-.132,z,.122,.122,'#fff3dc',lamp,true)
          }
        }
        ceiling(screen,north,b,south,h,'strip',1.977,true);
        ceiling(a,south,b,auditorium.entry,h,'strip',2.834);
        mark('报告厅上空',54.9,(auditorium.back+auditorium.front)/2,'void')
      }
    }else frame(0,offset,0,()=>{
      // This frame is centred on the steps. Only the stair cut moves
      // with it; the outside edges stay aligned with the facade.
      slab(a,-36.78-offset,b,-4,mat);slab(a,4,b,36.78-offset,mat);
      if(n===1)slab(a,-4,b,4,mat);
      else{
        slab(a,-4,well.rear,4,mat);slab(well.end,-4,b,4,mat);
        const depth=levels[n]-levels[n-1]-clear(n-1);
        for(const z of [-4,4])band(well.rear,z,well.end,z,depth,false,n===2?marble:wood,n===2);
        band(well.rear,-4,well.rear,4,depth,true,marble);
        block(well.rear,0,.161,8);
        band(well.end,4,well.end,-4,depth,n===2,marble)
      }
      box((a+well.rear)/2,h+.111,0,well.rear-a,.201,8.021,'#e9e8e5',soffit);
      if(n===1)ceiling(well.end,-4,b,4,h,'white',2.8);
      else{
        // The open court above extends past the upper timber landing.
        const [l,n,r,s]=westCourts[1];
        ceiling(well.rear,-4,l,4,h,'white',2.8)
      }
    });
    if(s>0){
      if(n===2)for(const x of [43.81,52.78])pier(x,eastWell.north-.596,h,1.04);
    }else{
      // Stop the piers short of the galleries' centre lines, leaving a
      // continuous route on the far side of each upright.
      for(const x of [-43.81,-52.78,-63.288])for(const k of sides){
        if(n===1&&x===-63.288)continue;
        pier(x,offset+k*4.742,h,1.014,1.014)
      }
    }
  }
}
function skylight(){
  room(13,'中庭采光顶');
  const y=4.055;
  box(0,y,-1.5,2*X+.1,.22,S-N+.24,'#d6d8dc',soffit);
  for(let i=-6;i<=6;i++){
    box(0,y-.31,-1.5+i*1.39,2*X,.516,.166,alum,metal);
    if(i%2===0)plane(0,y-.586,-1.5+i*1.39,2*X,1.388,'#fdfdff',lamp,true)
  }
  for(let i=-3;i<=3;i++)box(i*5.049,y-.669,-1.5,.123,.22,S-N+.044,'#adafb0',metal)
}
export function shell(){
  for(let n=1;n<=13;n++){
    room(n,'主楼');
    if(n<=2){
      const h=clear(n),{inner:l,outer:r,north:a,south:b}=sideWell;
      const cuts=[[-r,a,-l,b],[l,a,r,b]],bounds=[-31.04,-32.43,31.04,29.43];
      if(n===1){
        slab(...bounds,tile);
        between(...bounds,cuts,(x,z,u,v)=>ceiling(x,z,u,v,h,'strip',3.3))
      }else{
        between(...bounds,cuts,(x,z,u,v)=>slab(x,z,u,v,tile));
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
