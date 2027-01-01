// Walkable sections. The security gates have permanent openings. Heights of
// stairs are fixed by floor levels; the individual treads are photo estimates.
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,label,print,loc} from './hall-kit.mjs';
import {rail,clear,beam} from './hall-shell.mjs';
import {westWell,eastWell,sideSill,sideWell,stairLayout,span,wingAxis,wingFront,wingWidth} from './hall-section.js';
import {directory} from './hall-prints.mjs';
import {stairReturn} from './hall-west.mjs';
import {cores} from './hall-cores.mjs';
function guard(x,u,h,k,z,glassSides=true){
  if(glassSides){
    face([[x,h+.04,z],[u,k+.04,z],[u,k+1.02,z],[x,h+1.02,z]],'#a8c7c9',pane);
    const num=Math.ceil((u-x)/1.26);
    for(let i=0;i<=num;i++){
      const s=x+(u-x)*i/num,y=h+(k-h)*i/num;
      box(s,y+.54,z,.044,1.064,.043,steel,metal)
    }
    pipe([x,h+1.018,z],[u,k+1.018,z],.02,alum,metal)
  }
  pipe([x,h+1.067,z],[u,k+1.067,z],.043,'#976342',wood,9)
}
function run(f,tag,x,z,dir,width,h,k,full,n,landStart,landEnd){
  frame(x,z,dir,()=>{
    const w=width/2,rise=k-h,end=full-landEnd,dx=(end-landStart)/n;
    const c='#bd895f';
    for(const [a,b,lo,hi] of [[0,landStart,h,h],[landStart,end,h,k],[end,full,k,k]]){
      if(b-a<.001)continue;
      ramp(tag,[a,0],[b,0],width,f,f+1,lo,hi);
      face([[a,lo-.529,-w],[b,hi-.529,-w],[b,hi-.529,w],[a,lo-.529,w]],'#ac7751',wood);
      for(const s of sides){
        const zz=s*w;
        face([[a,lo-.53,zz],[b,hi-.53,zz],[b,hi+.816,zz],[a,lo+.816,zz]],c,wood);
        face([[a,lo+.816,zz],[b,hi+.816,zz],[b,hi+.816,zz-s*.105],[a,lo+.816,zz-s*.105]],'#dfad80',wood);
        face([[a,lo+.816,zz-s*.105],[b,hi+.816,zz-s*.105],[b,hi-.13,zz-s*.105],[a,lo-.13,zz-s*.105]],c,wood);
        guard(a,b,lo,hi,zz-s*.081);
        for(const d of [.182,.257])pipe([a,lo-.537,zz-s*d],[b,hi-.537,zz-s*d],.012,'#593421',wood,5)
      }
    }
    if(landStart)box(landStart/2,h-.16,0,landStart,.32,width-.19,'#9a8e80',marble);
    if(landEnd)box(full-landEnd/2,k-.16,0,landEnd,.32,width-.19,'#9a8e80',marble);
    for(let i=0;i<n;i++){
      const y=h+rise*(i+1)/n,u=landStart+i*dx;
      box(u+dx*.5,y-.151,0,dx+.008,.302,width-.207,'#77716f',marble);
      box(u+dx*.5,y-.016,0,dx+.019,.033,width-.21,'#9b9590',marble);
      box(u+.044,y+.002,0,.029,.004,width-.252,'#89604c',metal)
    }
  })
}
function landing(x1,x2,z1,z2,h,id,f){
  if(z2<=z1||x2<=x1)throw new Error('Empty landing');
  const x=(x1+x2)/2,z=(z1+z2)/2,w=x2-x1,d=z2-z1;
  box(x,h-.262,z,w,.53,d,'#b68158',wood);
  box(x,h-.019,z,w,.042,d,'#a39a90',marble);
  box(x,h-.529,z,w-.031,.033,d-.046,'#a97751',wood);
  for(let k of [.182,.258])for(let s of sides){
    box(x+s*(w/2-k),h-.551,z,.018,.012,d-2*k,'#513522');
    box(x,h-.551,z+s*(d/2-k),w-2*k,.012,.018,'#593223')
  }
  ramp(id,[x,z1],[x,z2],w,f,f+1,h,h)
}
function skirt(x1,z1,x2,z2,h){
  const l=Math.hypot(x2-x1,z2-z1);
  if(l<.03)return;
  frame((x1+x2)*.5,(z1+z2)*.5,Math.atan2(z1-z2,x2-x1),()=>{
    box(0,h+.419,0,l,.852,.126,'#bc8056',wood);
    box(0,h+.848,0,l,.046,.151,'#c49770',wood);
    for(let j=1;j<l/.892;j++)box(-l/2+j*.892,h+.178,0,.006,1.294,.134,'#9a6841');
    quad(0,h+.995,0,l,.289,'#bcdbdd',pane);
    box(0,h+1.14,0,l,.043,.052,'#7f5334',wood);
    for(let j=0;j<=Math.ceil(l/1.21);j++)
      box(l*(j/Math.ceil(l/1.21)-.5),h+.983,0,.026,.287,.031,steel,metal)
  })
}
// The 2F stair is entered from beside each glass stairwell and emerges
// at the two ends of the 3F north gallery. The middle turn is occluded in
// the public views; its three runs share the observed six-metre rise.
function podiumFlight(s){
  room(2,'中庭悬梯');
  const id='podium'+s,x=s*wingAxis,w=wingWidth,r=w/2,u=x-s*w,z=wingFront;
  const a=N+r,b=z-r,d=(levels[3]-levels[2])/3;
  const left=Math.min(x,u)-r,right=Math.max(x,u)+r;
  run(2,id,x,z,H,w,0,d,z-N-w,12,w,0);
  landing(left,right,N,N+w,d,id,2);
  run(2,id,u,N+w,-H,w,d,2*d,z-N-2*w,12,0,0);
  landing(left,right,z-w,z,d*2,id,2);
  run(2,id,x,z-w,H,w,2*d,3*d,z-N-2*w,12,0,0);
  landing(x-r,x+r,N,N+w,3*d,id,2);
  skirt(left,N,right,N,d);
  skirt(left,z,right,z,2*d);
  for(let k of [left,right]){
    skirt(k,N,k,N+w,d);
    skirt(k,z-w,k,z,2*d)
  }
  for(const k of [x-r,x+r])skirt(k,N,k,N+w,3*d);
  block((left+right)/2,(z+N-w)/2,2*w,z-N-w);
  for(let k of [x-r,x+r])block(k,b,.157,w);
  mark('上楼',x,z+.521,'up');
  room(3,'中庭悬梯');mark('下楼',x,N-.535,'down')
}
function zigzag(){
  const r=span/2;
  for(let f=3;f<=7;f++){
    room(f,'中庭悬梯');
    const {center:x,s,a,b,outer:u,len}=stairLayout(f);
    const rise=levels[f+1]-levels[f],m=rise/2,id='atrium'+f;
    const far=b+r,toward=s>0?0:PI;
    // Short return inside the north face, with both flights grouped about
    // one landing. Upper flights overlap in plan but not in height.
    landing(x-r,x+r,N,far,0,id,f);
    run(f,id,x+s*r,b,toward,span,0,m,len,15,0,0);
    landing(u-r,u+r,N,far,m,id,f);
    run(f,id,u-s*r,a,PI-toward,span,m,rise,len,15,0,0);
    skirt(u+s*r,N,u+s*r,far,m);skirt(u-r,N,u+r,N,m);skirt(u-r,far,u+r,far,m);
    skirt(x-r,far,x+r,far,0);
    // On intermediate storeys the incoming flight occupies the rail-side
    // half of the central platform, the outgoing one its far half.
    const prev=f>3?stairLayout(f-1).s:0;
    for(const k of sides){
      if(k!==s)skirt(x+k*r,a+r,x+k*r,far,0);
      if(k!==prev)skirt(x+k*r,N,x+k*r,a+r,0)
    }
    if(f===7)landing(x-r,x+r,N,a+r,rise,id,f);
    else ramp(id,[x,N],[x,far],span,f,f+1,rise,rise);
    mark('上楼',x+.664,N-.56,'up');
    room(f+1,'中庭悬梯');mark('下楼',x-.659,N-.56,'down')
  }
  // A further flight is visible at the edge of the meditation bridge.
  // Its solid balustrade closes the beyond-tour floors to pedestrians.
  room(8,'中庭可见上行梯');
  const {center:x,a,b,outer:u,len}=stairLayout(8);
  const start=x+r,end=u-r;
  function visible(x1,x2,z,h,y){
    const n=15,w=x2-x1,d=w/n;
    for(let i=0;i<n;i++){
      const top=h+(y-h)*(i+1)/n;
      box(x1+(i+.5)*d,top-.178,z,Math.abs(d)+.01,.353,span-.11,'#88817d',marble)
    }
    face([[x1,h-.398,z-r],[x2,y-.398,z-r],[x2,y-.398,z+r],[x1,h-.398,z+r]],'#af805b',wood);
    for(let s of sides){
      const v=z+s*r;
      face([[x1,h-.399,v],[x2,y-.399,v],[x2,y+1.112,v],[x1,h+1.112,v]],'#bc8659',wood);
      pipe([x1,h+1.112,v],[x2,y+1.112,v],.032,'#dbac73',wood);
      pipe([x1,h-.41,v-s*.254],[x2,y-.41,v-s*.254],.013,'#5b3727',wood,5)
    }
  }
  visible(start,end,a,0,2.5);visible(end,start,b,2.5,5);
  box(u,2.282,(a+b)/2,span,.431,2*span,'#b58260',wood);
  skirt(u+r,N,u+r,b+r,2.5);skirt(u-r,b+r,u+r,b+r,2.5);skirt(u-r,N,u+r,N,2.5);
  box(x,4.758,(a+b)/2,span,.485,2*span,'#aa7751',wood);
  skirt(x-r,N,x-r,b+r,5);skirt(x-r,b+r,x+r,b+r,5);
  block((start+u+r)*.5,a,u+r-start,span);
  box(start,1.067,a,.058,.104,span,alum,metal);
  for(let s of sides)cylinder(start,.552,a+s*(r-.142),.038,1.104,steel,10,metal);
}
function wingStairs(east=false){
  const {start,end}=westWell,mid=(start+end)*.5;
  room(1,east?'东厅阶梯':'西厅阶梯');
  const length=end-start,id=east?'eastFlight':'west';
  // Seen from the lower hall the narrow treads are on the RIGHT in the
  // east bay and on the LEFT in the west. Model the two sets independently.
  const half=east?eastWell.half:4,flip=east?-1:1,scale=half/4;
  const aisle=east?eastWell.center-eastWell.axis:-1.97,seat=flip*1.94*scale;
  const hand=-flip*(half-.22),dz=east?2*(half-aisle-.115):3.86;
  for(const s of sides){
    if(!east){
      box(mid,1.92,s*4.019,length+.08,3.84,.164,'#ebe0cc',marble);
      block(mid,s*4.019,length+.08,.164)
    }
  }
  block(mid+.221,0,length-.442,half*2);
  const runLength=end-start,part=(runLength-2*1.48)/3,dr=5.4/33;
  for(let j=0;j<3;j++){
    const x=start+j*(part+1.48),y=1.8*j;
    for(let i=0;i<11;i++){
      const h=y+dr*(i+1),a=x+i*part/11,b=part/11;
      box(a+b*.5,h*.5,aisle,b+.001,h,dz,'#a36037',wood);
      box(a+b*.5,h-.023,aisle,b+.014,.046,dz,'#c48a57',wood);
      box(a+.01,h-.011,aisle,.017,.02,dz,'#f0c184',metal);
    }
    ramp(id,[x,aisle],[x+part,aisle],dz,1,2,y,y+1.8);
    guard(x,x+part,y,y+1.8,hand,false);
    if(east){
      // The central handrail continues across both landings.
      guard(x,x+part,y,y+1.8,.046,false);
      if(j<2)guard(x+part,x+part+1.48,y+1.8,y+1.8,.046,false);
      for(let i=0;i<=2;i++){
        const px=x+part*i/2,base=y+.9*i;
        pipe([px,base+.021,.046],[px,base+1.061,.046],.022,steel,metal)
      }
    }
    for(let i=0;i<4;i++){
      const h=y+.45*(i+1),a=x+i*part/4,b=part/4;
      box(a+b*.5,h*.5,seat,b,h,3.96*scale,'#aa693f',wood);
      box(a+b*.5,h-.024,seat,b+.014,.048,3.96*scale,'#cc8b53',wood);
      box(a,h-.011,seat,.015,.023,3.96*scale,'#f4cb86',metal);
      const pads=j===0?[[2.904],[.695,1.561],[1.518,2.402],[.721,1.795,2.904]][i]:
                     (i%2===0?[.817,2.679]:[1.722]);
      if(!east)for(const z of pads){
        const shade=(i+j)%3===2?'#8b6656':'#525e78';
        cylinder(a+.31,h+.025,z,.223,.049,'#474452',24,textile);
        cylinder(a+.31,h+.054,z,.209,.031,shade,24,textile,.223)
      }
    }
    if(j<2){
      box(x+part+.74,(y+1.8)/2,0,1.48,y+1.8,7.84*scale,'#c78d59',wood);
      ramp(id,[x+part,aisle],[x+part+1.48,aisle],dz,1,2,y+1.8,y+1.8);
      guard(x+part,x+part+1.48,y+1.8,y+1.8,hand,false)
    }
  }
  for(const z of [flip*.02,flip*(half-.15)])pipe([end,5.4,z],[end,6.31,z],.051,alum);
  box(end,6.19,seat,.035,.17,3.82*scale,east?alum:blue);
  // Two directory plinths, a lateral fire-cabinet panel and a return wall.
  if(!east){
  stairReturn(start);
  for(const z of [-7.54,-6.491]){
    box(start-.46,1.195,z,.144,2.39,.861,blue);
    print(directory(1,z< -7?'':'plans',loc(start-.536,z)),start-.536,1.194,z,.788,2.299,-H);
    block(start-.46,z,.22,.86);
    box(start-.47,.046,z,.367,.089,.912,'#193a83')
  }
  for(const s of sides){
    solid(start+.085,1.881,s*4.438,.457,3.751,.927,'#e7ddca',marble);
    box(start-.153,.046,s*4.438,.043,.092,.934,'#baae99',metal)
  }
  box(start+.294,1.92,5.896,.177,3.84,2.263,milk);
  block(start+.294,5.896,.177,2.263);
  box(start+.189,1.743,5.745,.044,1.082,1.137,'#785341',wood);
  print('poster3',start+.158,1.743,5.745,1.042,.973,-H);
  label('← 西门',start-.155,2.787,-4.457,.468,.124,-H,'#fcfcf5','#283968');
  }
  if(!east)for(let i=0;i<5;i++)for(let k of sides){
    const xx=start+1.75+i*3.312;
    box(xx,3.694,k*3.794,1.29,.061,.149,'#f5e3d3');
    plane(xx,3.656,k*3.794,1.132,.097,'#fff9e9',lamp,true)
  }
  const title=east?'东厅阶梯':'西厅阶梯';
  mark(title,start-.6,aisle,'up');
  zone(title,(westWell.rear+end)/2,0,end-westWell.rear,half*2);
  room(2,title);block(end,flip*2.06*scale,.12,4.01*scale);mark(title,end+.68,aisle,'down');
}
function threshold(f,x,z,a,width,delta,length,name){
  room(f,'出入口');
  frame(x,z,a,()=>{
    const w=width/2;
    // The sills sit slightly higher than the finished 1F floor.
    ramp(name,[0,0],[length,0],width,f,f,delta,0);
    face([[0,delta+.012,w],[length,.012,w],[length,.012,-w],[0,delta+.012,-w]],'#cec8b9',tile);
    for(const s of sides){
      const k=s*(w+.056);
      const rise=1;
      face([[0,-.12,k],[length,-.12,k],[length,rise,k],[0,rise+delta,k]],cream,marble);
      box(.489,1.66+delta/2,k,.96,3.32+delta,.171,iron,metal);
      pipe([0,rise+delta,k],[length,rise,k],.046,alum,metal);
      block(length*.5,k,length,.162)
    }
  })
}
function exits(){
  threshold(1,0,-34.4,-H,3.68,.48,4.67,'north');
  const {inside,outside,width,rise,count,z}=sideSill;
  const tread=(outside-inside)/count;
  room(1,'一层出入口');
  for(const s of sides){
    area(s*70.87,-2.956,4.48,3.72);
    mark(s<0?'西门':'东门',s*69.2,-2.956,'exit');
    for(const i of sides)box(s*69.45,2.04,-2.956+i*1.95,1.53,4.08,.172,iron,metal);
    box(s*69.46,3.72,-2.956,1.56,.48,4.12,steel,metal);
    // The vestibule is flush outside the slope. A level sill spanning
    // the sloped part would project 23 cm above it at its inside edge.
    box(s*71.602,.601,-2.956,2.106,.113,3.724,stone,marble);
    // A projecting approach used to split both interior floors in two.
    // Keep its grade behind the glass, between the two side returns.
    ramp(s===1?'east':'westDoor',[s*outside,z],[s*inside,z],width,1,1,rise,0);
    for(const k of sides)block(s*(inside+outside)/2,z+k*(width*.5+.06),outside-inside,.165);
    for(let i=0;i<count;i++){
      const h=(i+1)*rise/count,x=s*(inside+(i+.5)*tread);
      box(x,h*.5-.034,z,tread+.001,h+.068,width-.021,stone,marble);
      box(x,h-.012,z,tread+.007,.027,width-.017,'#d5cbb9',marble);
      for(let j=0;j<2;j++)box(x-s*(tread*.5-.043-j*.028),h+.002,z,.012,.003,width-.079,'#817b70',metal)
    }
  }
  area(0,-36.73,3.68,8.91);mark('北门',0,-33.1,'exit');
  box(0,3.619,-33.12,4.02,.54,2.72,iron,metal);
  for(const s of sides)box(s*1.92,1.951,-33.18,.183,3.9,2.15,iron,metal);
  room(2,'二层出入口');
  for(const x of [-5.84,0,5.84]){
    area(x,31.46,2.48,4.67);
    box(x,3.41,30.109,2.69,.494,1.53,iron,metal);
    box(x,.003,30.16,2.55,.025,1.67,'#696862',textile)
  }
  for(const [x,w] of [[-8.64,3.06],[-2.92,3.33],[2.92,3.33],[8.64,3.06]]){
    box(x,1.746,30.10,w,3.482,.257,'#476273',metal);
    quad(x,1.69,29.947,w-.09,3.286,'#a9b9c2',windowMat,PI);
    box(x,1.42,29.942,w,.083,.071,'#e1e5e3',metal)
  }
  mark('正门',0,29.61,'exit');
}
// The panoramas on the lower landings give a rise of approximately 1.8 m
// per flight. Start next to 103, turn along the outer wall and then back
// onto the 2F gallery. The inner guardrail is brushed metal below the glass.
function sideStair(s){
  const {inner:l,outer:r,north:n,south:b,width:w,foot:a}=sideWell;
  const id='side'+s,title=(s<0?'西':'东')+'侧折梯',t=(levels[2]-levels[1])/3;
  const u=r-w,v=n+w,k=b-w,x=r-w*.5,z=n+w*.5,g=b-w*.5;
  room(1,title);
  function hand(x1,z1,x2,z2,h,y){
    const p=[s*x1,h+.956,z1],q=[s*x2,y+.956,z2];
    const l=Math.hypot(x2-x1,z2-z1),num=Math.ceil(l/.163);
    pipe(p,q,.029,'#a5a3a0',metal,10);
    pipe([p[0],h+.136,z1],[q[0],y+.136,z2],.016,steel,metal);
    for(let j=0;j<=num;j++){
      const u=j/num;
      cylinder(p[0]+(q[0]-p[0])*u,h+.485+(y-h)*u,z1+u*(z2-z1),j%6===0?.022:.011,.947,alum,7,metal)
    }
  }
  function steps(x1,z1,x2,z2,h,inside){
    const len=Math.hypot(x2-x1,z2-z1),m=11,d=len/m;
    frame(s*x1,z1,Math.atan2(z1-z2,s*(x2-x1)),()=>{
      ramp(id,[0,0],[len,0],w,1,2,h,h+t);
      for(let j=0;j<m;j++){
        const y=h+(j+1)*t/m;
        box((j+.5)*d,y-.167,0,d+.009,.33,w,'#d5cebc',marble);
        box((j+.5)*d-.009,y-.014,0,d+.023,.028,w,'#e5dfce',marble);
        for(let i=0;i<2;i++)box(j*d+.021+.028*i,y+.001,0,.012,.004,w-.042,'#978d7e',metal)
      }
      for(let j of sides)face([[0,h-.324,j*w/2],[len,h+t-.324,j*w/2],[len,h+t,j*w/2],[0,h,j*w/2]],'#ded6c3',marble);
      face([[0,h-.324,w/2],[len,h+t-.324,w/2],[len,h+t-.324,-w/2],[0,h-.324,-w/2]],cream,marble)
    });
    hand(x1+inside[0],z1+inside[1],x2+inside[0],z2+inside[1],h,h+t)
  }
  function platform(z,h){
    ramp(id,[s*u,z],[s*r,z],w,1,2,h,h);
    box(s*x,h-.164,z,w,.312,w,milk);
    box(s*x,h-.01,z,w,.021,w,'#e8dfcc',marble)
  }
  mark(title,s*18.923,-4.127,'up');
  steps(a,z,u,z,0,[0,w*.5-.043]);platform(z,t);
  steps(x,v,x,k,t,[-w*.5+.043,0]);platform(g,t*2);
  steps(u,g,l,g,t*2,[0,-w*.5+.043]);
  for(let j=0;j<2;j++){
    const z=j?b:n;
    const y=j?0:3.751;
    box(s*(l+r)/2,(5.4+y)/2,z,r-l,5.4-y,.121,'#e8e1d4',marble);
    for(let h=y+.592;h<5.38;h+=.596)box(s*(l+r)/2,h,z+(j?-.062:.062),r-l,.006,.004,'#c4b9a6');
    if(!j)box(s*r,2.7,(n+b)/2,.126,5.4,b-n,'#e9e1d3',marble);
  }
  box(s*l,4.576,(n+k)/2,.127,1.65,k-n,'#e9e1d3',marble);
  // The footprint of the three runs is a C, not a solid rectangle.
  // The lower lobby has a short recess between the first and last
  // flights. Close only the underside of the steps, including the
  // sloping cheeks visible from the foot of the stair.
  block(s*(u+r)/2,(n+b)/2,w,b-n);
  block(s*(a+u+.32)/2,z,u-a-.32,w);
  block(s*(a+u)/2,g,u-a,w);
  block(s*(r+u)/2,n,w,.13);
  box(s*x,1.887,n,w,3.774,.145,'#e8e1d4',marble);
  const stone='#ded7cc';
  for(let i=0;i<11;i++){
    const h=t*(i+1)/11;
    box(s*(a+(i+.5)*(u-a)/11),h/2,z,(u-a)/11,h-.03,w-.04,stone,marble);
    box(s*x,(h+t)/2,v+(i+.5)*(k-v)/11,w-.04,h+t-.03,(k-v)/11,stone,marble)
  }
  for(const [z,h] of [[n,t],[k,2*t]])box(s*x,h/2,z+w/2,w-.04,h-.04,w,stone,marble);
  // Face below the upper return. A cap conceals the small joint
  // against the underside of the stair and does not cross the route.
  const m=(a+u)*.5;
  box(s*m,1.598,g,u-a,3.196,w-.034,milk);
  box(s*a,1.598,g,.082,3.196,w-.034,stone,marble);
  box(s*m,3.168,k+.009,u-a,.087,.079,'#c4bcae',metal);
  box(s*m,.061,k+.009,u-a,.122,.071,'#a19c94',metal);
  for(let i=1;i<6;i++)box(s*m,.516*i,k+.014,u-a,.005,.01,'#d0cbbe');
  for(let i=0;i<4;i++)box(s*(a+i*(u-a)/3),1.56,k+.014,.004,3.115,.013,'#c7c2be');
  // Fill between the low dado and the slope, never past the riser.
  face([[s*a,3.17,k+.017],[s*u,3.17,k+.017],[s*u,2*t-.297,k+.017],
    [s*a,2*t+t*(u-a)/(u-l)-.297,k+.017]],stone,marble);
  const top=2*t+t*(u-a)/(u-l)-.299;
  face([[s*a,3.163,k+.017],[s*a,top,k+.017],[s*a,top,b-.017],[s*a,3.163,b-.017]],stone,marble);
  box(s*m,2.874,g,u-a,.076,w-.009,stone,marble);
  block(s*a,g,.082,w);
  room(2,title);
  rail(s*l,n,s*r,n);rail(s*r,n,s*r,b);rail(s*r,b,s*l,b);rail(s*l,n,s*l,k);
  mark(title,s*(l-.52),g,'down');
  zone(title,s*(l+r)/2,(n+b)/2,r-l,b-n)
}
export function links(){exits();for(const s of sides){sideStair(s);podiumFlight(s)}frame(0,westWell.center,0,wingStairs);frame(0,eastWell.center,PI,()=>wingStairs(true));zigzag();cores()}
