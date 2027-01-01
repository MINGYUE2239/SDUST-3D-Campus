// Campus coordinates use a 433 m offset from the library. A seat is a
// temporary pose. Never put the pedestrian controller on the chair's block.
const {sin,cos,hypot,abs,min,max,atan2,PI}=Math;
const angle=(a,b)=>atan2(sin(b-a),cos(b-a));
const clamp=t=>max(0,min(t,1));
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
export function localCar(q,x,z){
  const u=x-q.x,v=z-q.z,c=cos(q.a),s=sin(q.a);
  return {side:c*u-s*v,depth:s*u+c*v}
}
export function carAt(plan,f,x,z){
  for(const q of plan.lifts){
    if(q.f!==f||abs(q.x-x)>1.16||abs(q.z-z)>2.37)continue;
    const {side,depth}=localCar(q,x,z);
    if(abs(side)<.936&&depth<-.807&&depth> -2.213)return q
  }
}
// Exclude walls and neighbouring rows along the reach to a seat. Only
// the destination footprint itself (often a continuous desk row) is exempt.
function reaches(blocks,x,z,a,b){
  const dx=a-x,dz=b-z,lx=min(x,a),rx=max(x,a),nz=min(z,b),sz=max(z,b);
  for(const [l,n,r,s] of blocks){
    if(r<lx||l>rx||s<nz||n>sz)continue;
    if(a>=l-.015&&a<=r+.015&&b>=n-.015&&b<=s+.015)continue;
    const u=dx?(l-x)/dx:-1,v=dx?(r-x)/dx:2,m=dz?(n-z)/dz:-1,q=dz?(s-z)/dz:2;
    if(max(0,min(u,v),min(m,q))<min(1,max(u,v),max(m,q)))return false
  }
  return true
}
export function seatFinder(plan){
  const index=new Map(),cell=(f,x,z)=>f*1e5+Math.floor(x/2)*256+Math.floor(z/2);
  for(const q of plan.seats){
    const i=cell(...q);
    if(!index.has(i))index.set(i,[]);
    index.get(i).push(q)
  }
  return (f,x,z,yaw,y)=>{
    const idx=cell(f,x,z),dx=sin(yaw),dz=-cos(yaw);
    let best=null,d=1.42;
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      const seats=index.get(idx+i*256+j);if(!seats)continue;
      for(const q of seats){
        if(abs(plan.levels[f]+q[4]-y-1.176)>.537)continue;
        const u=q[1]-x,v=q[2]-z,len=hypot(u,v);
        const dir=(dx*u+dz*v)/max(.01,len);
        if(len>1.31||len>.639&&dir<.321)continue;
        const weight=len+.233*(1-dir);
        if(weight<d&&reaches(plan.floors[f].blocks,x,z,q[1],q[2])){best=q;d=weight}
      }
    }
    return best
  }
}
// Only neighbours with aligned backs on the same level belong to a row.
// This never uses a forward seat as a shortcut across a desk or a partition.
export function beside(plan,current,sign){
  const [f,x,z,yaw,h,type]=current;
  const arc=type==='弧形沙发';
  let best=null,radius=arc?.632:type==='报告厅座椅'?.572:type==='研讨椅'?1.09:.956;
  for(const q of plan.seats){
    if(q===current||q[0]!==f||q[5]!==type||abs(q[4]-h)>.054)continue;
    const u=q[1]-x,v=q[2]-z,d=hypot(u,v);
    if(d>radius||d<.356)continue;
    const diff=angle(yaw,q[3]),mid=yaw+diff*.5;
    if(abs(diff)>(arc?.59:.22)||(u*cos(mid)+v*sin(mid))*sign<.32||abs(u*sin(mid)-v*cos(mid))>.181)continue;
    const midX=(x+q[1])*.5,midZ=(z+q[2])*.5;
    if(!arc&&(!reaches(plan.floors[f].blocks,midX,midZ,x,z)||!reaches(plan.floors[f].blocks,midX,midZ,q[1],q[2])))continue;
    best=q;radius=d
  }
  return best
}
export function cabinPoint(q,side,depth){
  return {f:q.f,x:q.x+cos(q.a)*side+sin(q.a)*depth,z:q.z-sin(q.a)*side+cos(q.a)*depth}
}
export function hallActions({library,p,state,setFloor,changed,clearInput}){
  const {plan}=library,findSeat=seatFinder(plan),byId=id=>document.getElementById(id);
  const button=byId('hallInteract'),panel=byId('cabPanel'),screen=byId('cabFloor'),caption=byId('cabNote'),out=byId('cabExit');
  const list=byId('cabKeys'),digits=new Map(),light=byId('readingLight');
  // A visitor's preference follows them between equipped desks in this
  // session. Vacating the seat releases its luminaire, even on a map jump.
  const names=['自动','明亮','柔和','关闭'];
  let intensity=0;
  function cycle(){
    if(!sitting?.[6])return;
    intensity=(intensity+1)%names.length;redraw();changed()
  }
  light.onclick=cycle;
  let option=null,sitting=null,origin=null,tween=null,cab=null,ride=null,departing=null;
  function printFloor(n,dir=''){
    screen.textContent=(dir?dir+' ':'')+n+'F'
  }
  function redraw(){
    const available=cab?plan.lifts.filter(q=>q.id===cab.id).map(q=>q.f):[];
    byId('seatBar').hidden=!sitting&&!option;
    light.hidden=!sitting?.[6];
    if(!light.hidden){
      light.lastElementChild.textContent='阅读灯 · '+names[intensity];
      light.toggleAttribute('data-off',intensity===3);
      light.setAttribute('aria-label','阅读灯'+names[intensity]+'，切换到'+names[(intensity+1)%4])
    }
    for(const s of [-1,1])byId(s<0?'seatLeft':'seatRight').hidden=!sitting||!beside(plan,sitting,s);
    if(sitting||option)button.lastElementChild.textContent=sitting?'起身 · '+sitting[5]:'坐下 · '+option[5];
    panel.hidden=!cab||!!departing;
    if(panel.hidden)return;
    byId('cabName').textContent=cab.name;
    if(!ride)printFloor(cab.f);
    caption.textContent=ride?'前往 '+ride.to+' 层，请稍候':'选楼层或按数字键。'+(available[0]>1?'本梯从 '+available[0]+' 层起。':'');
    out.disabled=!!ride;
    for(const [n,b] of digits){
      b.disabled=!!ride||!available.includes(n)||n===cab.f;
      b.toggleAttribute('data-current',n===cab.f&&!ride);
      b.toggleAttribute('data-target',n===ride?.to);
      b.title=!available.includes(n)?'本梯不停靠该层':n===cab.f?'当前楼层':'前往 '+n+' 层'
    }
  }
  function nearby(){
    const here=state();
    let q=null,a=null;
    if(here&&!ride&&!departing&&!sitting&&!tween){
      q=carAt(plan,here.f,p.x,p.z+433);
      if(!q&&!here.ramp)a=findSeat(here.f,p.x,p.z+433,p.yaw,here.y)
    }
    if(ride)q=cab;
    if(cab!==q||a!==option){cab=q;option=a;redraw()}
  }
  function transition(to,duration=.36){
    tween={duration,time:0,start:{...p},end:to};changed()
  }
  function cancel(restore=false){
    if(restore&&origin)Object.assign(p,origin);
    option=sitting=origin=tween=cab=ride=departing=null;
    redraw();changed()
  }
  function act(){
    if(tween)return;
    if(sitting){
      const saved=origin;
      // Keep the original collision-free standing point even after turning.
      transition(saved,.309);tween.deskExit=!!sitting[6];sitting=null;option=null;redraw();return
    }
    if(!option||!state())return;
    clearInput();origin={...p};
    sitting=option;option=null;
    const [f,x,z,yaw,eye,label]=sitting;
    transition({x,z:z-433,y:plan.levels[f]+eye,yaw,pitch:sitting[6]?-.421:/沙发|长椅|报告厅|脚凳/.test(label)?-.095:-.279},.389);
    redraw()
  }
  function slideTo(s){
    if(!sitting||tween)return;
    const target=beside(plan,sitting,s);if(!target)return;
    const [f,x,z,yaw,h]=target;
    transition({x,z:z-433,y:plan.levels[f]+h,yaw:p.yaw+angle(sitting[3],yaw),pitch:p.pitch},.289);
    sitting=target;redraw()
  }
  function choose(to){
    if(!cab||ride||departing||cab.f===to)return false;
    const next=plan.lifts.find(q=>q.f===to&&q.id===cab.id);
    if(!next||!library.spotAt({...next,x:p.x,z:p.z+433}))return false;
    clearInput();
    const from=cab.f;
    ride={x:cab.x,z:cab.z,a:cab.a,from,to,next,open:1,time:0,travel:1.07+.24*abs(from-to),level:from,arrived:false};
    redraw();changed();return true
  }
  function exitCar(){
    if(!cab||ride||departing)return;
    const stop=cabinPoint(cab,0,1.107);
    if(!library.spotAt(stop))return;
    clearInput();
    const u=localCar(cab,p.x,p.z+433);
    departing={...u,q:cab,time:0,bearing:p.yaw,pitch:p.pitch};
    redraw();changed()
  }
  function tick(dt){
    if(tween){
      const {start,end,duration}=tween;
      const k=ease((tween.time+=dt)/duration);
      for(const v of ['x','y','z','pitch'])p[v]=start[v]+k*(end[v]-start[v]);
      p.yaw=start.yaw+k*angle(start.yaw,end.yaw);
      if(k>=1){tween=null;if(!sitting)origin=null}
      return true
    }
    if(departing){
      const q=departing.q,t=(departing.time+=dt);
      const k=ease(t/.433),a=ease((t-.311)/1.296);
      const v=cabinPoint(q,departing.side*(1-k),departing.depth*(1-a)+1.107*a);
      p.x=v.x;p.z=v.z-433;
      p.yaw=departing.bearing+k*angle(departing.bearing,PI-q.a);
      p.pitch=departing.pitch+k*(-.075-departing.pitch);
      if(a===1){departing=null;cab=null;redraw()}
      return true
    }
    if(!ride)return false;
    const r=ride,t=(r.time+=dt),step=clamp((t-.884)/r.travel),left=t-r.travel-.884;
    const dir=r.to>r.from?'▲':'▼';
    r.open=1-clamp(t/.685)+clamp((left-.171)/.724);
    const floor=Math.round(r.from+(r.to-r.from)*ease(step));
    if(floor!==r.level||t<=dt){r.level=floor;printFloor(floor,dir)}
    if(step===1&&!r.arrived){
      // The same local car is present at both levels. Swap only behind the
      // shut doors. The reached end remains subject to normal walk tests.
      const a=library.spotAt({...r.next,x:p.x,z:p.z+433});
      if(!a){ride=null;redraw();return true}
      cab=r.next;r.arrived=true;
      p.y=a.y+1.77;setFloor(a);printFloor(a.f);
      caption.textContent='已到 '+a.f+' 层，正在开门'
    }
    if(left>=.911){ride=null;redraw()}
    return true
  }
  function pointButton(ray){
    if(!cab||ride||departing)return false;
    // Transform a viewer ray into car coordinates. Buttons are laid out in
    // the same two columns as the stainless panel mounted inside the car.
    const c=cos(cab.a),s=sin(cab.a);
    const {x,y,z}=ray.direction,depth=s*x+c*z;
    if(depth<=.00001)return false;
    const loc=localCar(cab,p.x,p.z+433);
    const d=(-.517-loc.depth)/depth;if(d<=0)return false;
    const u=-.804-(loc.side+d*(c*x-s*z));
    const v=p.y-plan.levels[cab.f]+d*y;
    const j=Math.round((v-.884)/.138),i=u>0?1:0;
    if(j<1||j>4||Math.abs(u-(i-.5)*.104)>.052||Math.abs(v-.884-.138*j)>.061)return false;
    return choose(2*j-1+i)
  }
  function key(code){
    if(sitting&&(code==='BracketLeft'||code==='BracketRight')){slideTo(code==='BracketLeft'?-1:1);return true}
    if(code==='KeyG'&&sitting?.[6]){cycle();return true}
    if(code==='KeyR'&&(sitting||option||tween)){act();return true}
    if(code==='Escape'&&sitting){cancel(true);return true}
    const n=code.match(/^(?:Digit|Numpad)([1-8])$/);
    if(n&&cab){choose(+n[1]);return true}
    return false
  }
  for(let i of [7,8,5,6,3,4,1,2]){
    const b=document.createElement('button');b.type='button';b.textContent=i+'F';b.dataset.ride=i;
    b.onclick=()=>choose(i);digits.set(i,b);list.append(b)
  }
  byId('seatLeft').onclick=()=>slideTo(-1);byId('seatRight').onclick=()=>slideTo(1);
  button.onclick=act;out.onclick=exitCar;
  return {key,nearby,cancel,tick,pointButton,get locked(){return !!(tween||ride||departing)},get seated(){return !!sitting},
    get deskFraming(){
      if(!tween)return sitting?.[6]?1:0;
      const a=!!sitting?.[6],k=ease(tween.time/tween.duration);
      return a?(tween.start.y-tween.end.y>.17?k:1):tween.deskExit?1-k:0
    },
    get desk(){return sitting?.[6]},get lighting(){return intensity},
    get ride(){return ride},get info(){return {lamp:sitting?.[6]?names[intensity]:null,seat:sitting?.[5],near:option?.[5],car:cab?.id,action:ride?'riding':departing?'leaving':tween?'sitting':null,open:ride?.open}}}
}

// Shared geometric travel of one leaf, in metres along a portal's local X.
// The GLB's default pose is open. Beyond the sensor area the leaves meet.
export function slideOffset(type,dir,side,depth,sameFloor,openness=null){
  const car=type==='lift';
  const near=max(car?max(0,depth):abs(depth),abs(side)*1.34);
  const t=openness??(sameFloor&&(!car||depth> -2.66)?clamp((2.21-near)/1.233):0);
  return -(car?.644:.533)*dir*(1-ease(t))
}
