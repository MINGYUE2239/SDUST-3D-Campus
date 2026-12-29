// Local campus plan, rotated back to true north for both map views.
import {grade} from './terrain.js';
import {bridges} from './river.js';
import {crossings,crossBar,uRail} from './market-plan.js';
const contours=[];
const N = .1921, C = Math.cos(N), S = Math.sin(N);
export const toNorth = (x, z) => [C*x + S*z, -S*x + C*z];
const toWorld = (x, z) => [C*x - S*z, S*x + C*z];
const tau = 2*Math.PI;
const cache = new WeakMap();
const font = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';
const ink = '#18362f';

function disk(g,x,y,r,fill,edge,w=1) {
  g.beginPath(); g.arc(x,y,r,0,tau); g.fillStyle=fill; g.fill();
  if (edge) { g.lineWidth=w; g.strokeStyle=edge; g.stroke(); }
}

function path(g,p,closed=true) {
  if (!p?.length) return;
  g.moveTo(p[0][0],p[0][1]);
  for (let i=1; i<p.length; i++) g.lineTo(p[i][0],p[i][1]);
  if (closed) g.closePath();
}

function polygon(g,f,fill,stroke,width=1) {
  g.beginPath(); path(g,f.p);
  if (f.holes) for (const p of f.holes) path(g,p);
  if (fill) { g.fillStyle=fill; g.fill('evenodd'); }
  if (stroke) { g.lineWidth=width; g.strokeStyle=stroke; g.stroke(); }
}

function bounds(p) {
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  for (const [x,y] of p) { l=Math.min(l,x); r=Math.max(r,x); t=Math.min(t,y); b=Math.max(b,y); }
  return [l,t,r,b];
}

function stadium(g,track,px) {
  // The three track ovals are oriented along the campus axis.
  let p=track.p;
  if (p.length<8) return;
  if (track.id===510567589) p=p.slice(0,10);
  const [l,t,r,b]=bounds(p), w=r-l,h=b-t;
  if (w<=0||h<=0) return;
  const x=(r+l)/2,y=(t+b)/2;
  g.save(); g.translate(x,y);
  function ring(d,fill,line,lw) {
    const a=w/2-d,c=h/2-d;
    g.beginPath(); g.moveTo(-a,-c+a);
    g.arc(0,-c+a,a,Math.PI,tau);
    g.arc(0,c-a,a,0,Math.PI);
    g.closePath();
    if(fill){g.fillStyle=fill;g.fill();}
    if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke();}
  }
  ring(0,'#cd8772','#f9eee1',1.35*px);
  for(const d of [3.5,7]) ring(d,null,'#edd2ba',.45*px);
  ring(10,'#88b98c','#fff6db',.65*px);
  const ew=w*.32,eh=h*.31;
  g.strokeStyle='#f8f7de';g.lineWidth=.8*px;
  g.strokeRect(-ew,-eh,2*ew,2*eh);
  g.beginPath();g.moveTo(-ew,0);g.lineTo(ew,0);
  g.moveTo(8,0);g.arc(0,0,8,0,tau);g.stroke();
  for (const s of [-1,1]) g.strokeRect(-ew*.53,s*eh,ew*1.06,-s*12);
  g.restore();
}

function drawBase(g,data,x,z,k,w,h,ratio,large) {
  const px=1/k;
  g.setTransform(ratio,0,0,ratio,0,0);
  g.fillStyle='#e6eadf';g.fillRect(0,0,w,h);
  g.translate(w/2,h/2);g.scale(k,k);g.rotate(-N);g.translate(-x,-z);
  g.lineJoin='round'; g.lineCap='round';
  const context=data.context||[];
  const roads=(data.roads||[]).filter(q=>q.id!==1457983417), greens=data.greens||[];
  const campus={p:data.boundary};
  const line=(f,col,lw)=>{
    g.beginPath();path(g,f.p,false);g.strokeStyle=col;g.lineWidth=lw;g.stroke();
  };
  for(const f of context) {
    if(f.group==='buildings') polygon(g,f,'#d9dcd2');
    if(f.group==='greens') polygon(g,f,'#d6e2cd');
    if(f.group==='waters') polygon(g,f,'#b8d9da');
  }
  for(const f of context) if(f.group==='roads') line(f,'#f8f8f0',Math.max(1.8*px,
    /trunk|primary|secondary/.test(f.tags?.highway)?13:6));
  polygon(g,campus,'#dcead1','#f5f5e9',4*px);
  for(const f of greens) polygon(g,f,f.tags?.natural==='wood'?'#a6c8a5':f.tags?.landuse==='grass'?'#b3d2a9':'#c4dfb9');
  for(const f of data.plazas||[]) polygon(g,f,'#f3e5c7','#e8dabe',.7*px);
  for(const f of greens) if(f.tags?.natural==='wood'||f.id===1457983398) {
    const [l,t,r,b]=bounds(f.p);
    g.save();g.beginPath();path(g,f.p);g.clip();
    // Sparse woodland marks, deterministic across minimap cache refreshes.
    let seed=8279;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<(r-l)*(b-t)/530;i++) {
      const u=l+random()*(r-l),v=t+random()*(b-t),a=4+random()*6;
      disk(g,u,v,a,random()>.5?'#85b49170':'#d3e6b477');
    }
    // Contours below use the same graded surface as the walk camera.
    g.restore();
  }
  for(const f of elevationLines())line(f,'#467a5c50',.8*px);
  for(const f of data.waterways||[]) if(f.id!==823060129)
    line(f,'#80c0cf',Math.max(1.1*px,f.tags?.waterway==='stream'?5:8));
  for(const f of data.waters||[]) polygon(g,f,'#8acbd4','#75b7c9',.85*px);
  for(const f of data.sports||[]) {
    const t=f.tags||{};
    if(t.leisure==='track')continue;
    if(f.id===510567580&&data.memorialGarden){
      const m=data.memorialGarden;
      polygon(g,{p:m.edge},'#ebe2d1','#f8f5ea',.7*px);
      for(const p of m.beds)polygon(g,{p},'#79ad84');
      if(px<1.3)for(const {position:[x,z]} of m.records)disk(g,x,z,Math.max(.37,px*.84),'#5a645b');
      continue
    }
    if(t.leisure==='stadium')polygon(g,f,'#ebdfc7','#fcf4e7',px);
    else polygon(g,f,t.sport==='basketball'?'#89b9ab':'#93c29d','#f9f6e9',.95*px);
  }
  for(const f of data.sports||[]) if(f.tags?.leisure==='track') stadium(g,f,px);
  function roadWidth(f) {
    const t=f.tags||{},type=t.highway||'';
    return /path|footway|pedestrian|steps/.test(type)?Math.max(1.25*px,3.5):
      /secondary|primary|trunk/.test(type)?Math.max(3*px,13):
      Math.max(2.1*px,t.name||t['name:zh']?9:6.3);
  }
  for(const v of [...data.walks,...data.pathLinks])line(v,v.kind==='court'?'#d6927a':'#faf9ed',Math.max(v.w,1.21*px));
  for(const [x,z,u,v,,,r] of data.decks){
    if(x===u&&z===v)disk(g,x,z,Math.max(r,px*1.41),'#e9dabe');
    else line({p:[[x,z],[u,v]]},'#fff7e4',Math.max(r*2,1.7*px))
  }
  for(const f of roads) line(f,'#c7d3bc',roadWidth(f)+1.2*px);
  for(const f of roads) line(f,'#fffdf4',roadWidth(f));
  for(const q of bridges){
    const pts=[q.start,q.end].map(u=>[q.x+u*Math.cos(q.a),q.z-u*Math.sin(q.a)]);
    g.save();g.lineCap='butt';
    line({p:pts},'#a1ac9d',q.w+1.18*px);
    line({p:pts},'#fffdf5',q.w);
    line({p:pts},'#e7e8dc',.66*q.w);
    g.restore()
  }
  // The axial promenade traverses Taishan Square.
  for(const f of data.plazas||[]) if(f.id===366619815) {
    const [l,t,r,b]=bounds(f.p);
    g.save();g.beginPath();path(g,f.p);g.clip();
    for (const a of [.09,.5,.91]) {
      const u=l+(r-l)*a;
      line({p:[[u,t],[u,b]]},'#fffaf0',a===.5?11:6);
    }
    g.restore();
  }
  if(data.street){
    const {rings,kiosks,paths,road,subway:S,vendors=[]}=data.street;
    if(k>.36&&road){
      // Use the same roadway, pedestrian crossings and stair mouths as the
      // 3D scene. The thin dashed segment below indicates the lower level.
      g.save();g.lineCap='butt';
      const t=(road.north+road.south)/2;
      line({p:[[-59,t],[245,t]]},'#d7d5cb',road.south-road.north);
      line({p:[[road.branch,road.north+.3],[road.branch,-979]]},'#d7d5cb',29.42);
      line({p:[[90.96,-952],[90.96,-1078]]},'#fbf7ea',15.72);
      line({p:[[38.1,-1045.7],[93,-1045.7]]},'#fbf7ea',25.9);
      if(k>.94){
        line({p:uRail},'#45818d',Math.max(.36,px));
        for(const cross of crossings)for(let i=0;i<cross.n;i++){
           const {x,z,width,t,angle}=crossBar(cross,i),h=width/2;
           const p=[-1,1].map(s=>[x+s*h*Math.sin(angle),z+s*h*Math.cos(angle)]);
           line({p},'#fffef9',t)
        }
        for(const [end,z] of [[S.start,S.south],[S.end,S.north]]){
           line({p:[[end,z],[S.x,z]]},'#75a5a6',S.width+1.12);
           line({p:[[end,z],[S.x,z]]},'#c1d6d2',S.width)
        }
        for(const {xz:[x,z],width} of vendors)disk(g,x,z,Math.max(.77*px,width*.46),'#b15137')
      }
      g.restore()
    }
    for(let p of rings)polygon(g,{p},'#c9a68f','#fff7e9',.71*px);
    if(k>.47)for(let {start:[a,b],a:r,width,depth,style} of kiosks){
       const c=Math.cos(r),s=Math.sin(r);
       const p=[[0,0],[0,-depth],[width,-depth],[width,0]].map(([u,v])=>[a+u*c+v*s,b+v*c-u*s]);
       polygon(g,{p},style===1||style===3?'#608ba2':'#c88744','#fff0d9',.411*px)
    }
    if(k>.39){
      line({p:paths[0]},'#fffaf0',Math.max(1.58,2.85*px));
      g.setLineDash([4.21*px,2.44*px]);
      line({p:paths[0]},'#876043',1.31*px);g.setLineDash([])
    }
  }
  const buildings=data.buildings||[];
  g.save();g.translate(1.8*px,2.5*px);
  for (const f of buildings) polygon(g,f,'#70775d49');
  g.restore();
  for(const f of buildings) {
    const t=f.tags||{};
    const color=t.amenity==='library'||f.id===1458907391||f.id===510567644||f.id===1494852474?
      '#bb775d':t.building==='residential'||/^G[ABC]/.test(t.name||'')?'#dfb39a':'#d59b7e';
    polygon(g,f,color,'#fff5df',.85*px);
  }
  if(large) {
    g.setLineDash([4*px,3*px]);polygon(g,campus,null,'#47785c99',1.1*px);g.setLineDash([]);
  }
}

function compass(g,w,large) {
  const n=large?1:.79;
  g.save();g.translate(w-(large?32:18),large?33:19);g.scale(n,n);
  disk(g,0,0,17,'#fffef4ed','#60786650',1);
  g.fillStyle=ink;g.font='bold 9px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('N',0,-9.3);
  polygon(g,{p:[[0,-4.5],[5.8,10],[0,7]]},'#6b8b76');
  polygon(g,{p:[[0,-4.5],[-5.8,10],[0,7]]},ink);
  g.restore();
}

function scaleBar(g,h,k,large) {
  const meters=(large?[500,250,200,100,50,25]:[100,50,25,10]).find(m=>m*k<=(large?92:43))||10;
  const x=large?20:10,y=h-(large?18:10),len=meters*k;
  g.save();g.textAlign='left';g.textBaseline='bottom';
  g.font='600 '+(large?11:9)+'px '+font;
  g.lineJoin='round';g.lineCap='round';g.strokeStyle='#fffef6';g.lineWidth=3;
  g.strokeText(meters+' m',x,y-3);g.fillStyle=ink;g.fillText(meters+' m',x,y-3);
  g.beginPath();g.moveTo(x,y-3);g.lineTo(x,y);g.lineTo(x+len,y);g.lineTo(x+len,y-3);
  g.lineWidth=3.6;g.stroke();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke();
  g.restore();
}

function playerMark(g,x,y,yaw,large) {
  g.save();g.translate(x,y);g.rotate(yaw-N);
  const r=large?41:38;
  const grad=g.createRadialGradient(0,0,3,0,0,r);
  grad.addColorStop(0,'rgba(20,78,151,.42)');grad.addColorStop(1,'rgba(34,105,180,.015)');
  g.fillStyle=grad;g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-Math.PI/2-.61,-Math.PI/2+.61);g.closePath();g.fill();
  g.shadowColor='#092d564f';g.shadowBlur=4;g.shadowOffsetY=1;
  g.scale(large?1.12:1,large?1.12:1);
  g.lineJoin='round';
  polygon(g,{p:[[0,-11],[8,8],[0,4.9],[-8,8]]},'#174d86','#fff',2.3);
  g.restore();
}

function annotate(g,data,w,h,screen,large,view) {
  const hit=[], occupied=[], compact=w<540;
  const size=large?(compact?11:12.5):10;
  const points=(data.places||[]).filter((p,i)=> (view?.ids?view.ids.has(i):p.type!=='楼号')&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&p.name)
    .map(p=>{const [x,y]=screen(p.x,p.z);return {p,x,y};})
    .filter(o=>o.x>3&&o.y>3&&o.x<w-3&&o.y<h-3);
  if(large&&view?.zoom<1.5&&points.length>20){
    const focus=[];for(let q of points){
      if(!focus.some(p=>Math.hypot(p.x-q.x,p.y-q.y)<(compact?19:24)))focus.push(q)
    }
    points.splice(0,points.length,...focus)
  }
  if (!large) points.sort((a,b)=>Math.hypot(a.x-w/2,a.y-h/2)-Math.hypot(b.x-w/2,b.y-h/2));
  const clips=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
  occupied.push([w-(large?55:35),0,w,large?57:36],[0,h-(large?42:27),large?116:58,h]);
  if(!large)occupied.push([w/2-14,h/2-14,w/2+14,h/2+14]);
  for(const o of points) {
    const {p,x,y}=o;
    occupied.push([x-5,y-5,x+5,y+5]);
    hit.push({p,x,y});
  }
  g.save();g.font='600 '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  let visible=0;
  for(const item of hit) {
    const {x,y,p}=item;
    if(!large&&visible>=2) break;
    const title=String(p.name).replace(/^山东科技大学/,'').replace('图书信息中心','图书馆').replace('公共教学楼','教学楼')+(p.estimated?'*':'');
    const dx=g.measureText(title).width/2+3,dy=size*.63+2;
    let spot=null;
    for(const offset of large?[7,17,29,44]:[6]) {
      const a=dx+offset,b=dy+offset;
      const choices=[[0,-b],[a,0],[-a,0],[0,b],[a*.88,-b],[-a*.88,-b],[a*.88,b],[-a*.88,b]];
      for(const [u,v] of choices) {
        const X=x+u,Y=y+v,box=[X-dx,Y-dy,X+dx,Y+dy];
        if(box[0]<5||box[1]<4||box[2]>w-5||box[3]>h-4||occupied.some(other=>clips(box,other)))continue;
        spot={X,Y,box,offset};break;
      }
      if(spot)break;
    }
    if(!spot)continue;
    const {X,Y,box,offset}=spot;
    occupied.push(box);item.box=box;visible++;
    if(offset>10) {
      const ax=Math.max(box[0],Math.min(x,box[2])),ay=Math.max(box[1],Math.min(y,box[3]));
      g.beginPath();g.moveTo(x,y);g.lineTo(ax,ay);g.lineWidth=2.6;g.strokeStyle='#fffcf0';g.stroke();
      g.strokeStyle='#446456';g.lineWidth=.85;g.stroke();
    }
    g.strokeStyle='#fffef3';g.lineWidth=large?4:3;g.strokeText(title,X,Y);
    g.fillStyle=ink;g.fillText(title,X,Y);
  }
  // At street scale use free space along roads. Place names and map
  // actions always have priority over cartographic labels.
  if(large&&view?.k>.558){
    const used=[];
    g.font='500 '+(compact?10.5:11.5)+'px '+font;
    function roadName(name,x,z,ang){
      let [u,v]=screen(x,z),t=ang-N;
      if(t<-Math.PI/2)t+=Math.PI;
      if(t>Math.PI/2)t-=Math.PI;
      const d=.5*g.measureText(name).width+4,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t));
      const dx=d*c+8*s,dy=d*s+8*c,box=[u-dx,v-dy,u+dx,v+dy];
      if(u<dx+6||v<dy+6||u+dx>w-6||v+dy>h-6||occupied.some(o=>clips(o,box))||
        used.some(q=>q.name===name&&Math.hypot(u-q.u,v-q.v)<208))return;
      used.push({name,u,v});occupied.push(box);
      g.save();g.translate(u,v);g.rotate(t);g.lineWidth=3.34;
      g.strokeStyle='#fcfff2';g.strokeText(name,0,0);
      g.fillStyle='#4b7165';g.fillText(name,0,0);g.restore()
    }
    for(const q of data.roads){
      const n=q.tags.name;
      if(!['海天路','致远路','前湾港路'].includes(n))continue;
      for(let i=1;i<q.p.length;i++){
        const [x,z]=q.p[i-1],[u,v]=q.p[i],dx=u-x,dz=v-z,l=Math.hypot(dx,dz)*view.k;
        if(l<60)continue;
        for(let j of [.5,.25,.75,.1,.9])roadName(n,x+j*dx,z+j*dz,Math.atan2(dz,dx))
      }
    }
    for(let {name,p:[x,z],a} of data.streetLabels||[]){
      if(!/海天|致远/.test(name))roadName(name,x,z,-a)
    }
  }
  for(const {x,y} of hit) {
    if(!large&&Math.hypot(x-w/2,y-h/2)<10)continue;
    disk(g,x,y,large?4.8:3.2,ink,'#fffef3',large?1.7:1.3);
    disk(g,x,y,large?2.15:1.45,'#d7f678');
  }
  g.restore();
  return hit;
}

export function drawMap(canvas,data,player,large=false,view=null) {
  const rect=canvas.getBoundingClientRect();
  const w=canvas.clientWidth||rect.width, h=canvas.clientHeight||rect.height;
  if(!w||!h||!data?.boundary?.length)return ()=>[player.x,player.z];
  const ratio=Math.max(1,Math.min(2.5,globalThis.devicePixelRatio||1));
  const width=Math.round(w*ratio),height=Math.round(h*ratio);
  if(canvas.width!==width)canvas.width=width;
  if(canvas.height!==height)canvas.height=height;
  let state=cache.get(canvas);
  if(!state||state.data!==data||state.large!==large||state.w!==w||state.h!==h||state.ratio!==ratio||state.zoom!==view?.zoom||view?.autoStreet){
    const [l,t,r,b]=bounds((data.street?data.boundary.concat([[61,-1084],[151,-1049]]):data.boundary).map(p=>toNorth(...p)));
    const scale=Math.min((w-Math.min(70,w*.115))/(r-l),(h-Math.min(72,h*.15))/(b-t));
    if(large&&view?.autoStreet){
      const markers=data.places.filter(q=>q.type==='小吃街').map(q=>toNorth(q.x,q.z));
      const [a,c,d,e]=bounds(markers);
      view.zoom=Math.min(12,Math.max(1,Math.min((w-66)/(d-a),(h-70)/(e-c))/scale));
      view.center=[(a+d)*.5,(c+e)*.5];
      view.autoStreet=false
    }
    const k=large?(view?.zoom||1)*scale:w/480;
    const layer=document.createElement('canvas');
    const bw=large?w:Math.ceil(w*2.2),bh=large?h:Math.ceil(h*2.3);
    layer.width=Math.round(bw*ratio);layer.height=Math.round(bh*ratio);
    state={data,w,h,large,ratio,k,layer,bw,bh,zoom:view?.zoom,center:[(l+r)/2,(t+b)/2],anchor:null};
    cache.set(canvas,state);
  }
  const {k,layer,bw,bh}=state;
  const [cx,cy]=large&&view?.center?view.center:large?state.center:toNorth(player.x,player.z);
  if(view){view.center=[cx,cy];view.k=k}
  const screen=(x,z)=>{const [u,v]=toNorth(x,z);return [w/2+(u-cx)*k,h/2+(v-cy)*k];};
  if(!state.anchor||large&&(cx!==state.anchor[0]||cy!==state.anchor[1])||Math.abs(cx-state.anchor[0])*k>(bw-w)/2-2&&!large||
     Math.abs(cy-state.anchor[1])*k>(bh-h)/2-2&&!large){
    const [x,z]=toWorld(cx,cy);
    drawBase(layer.getContext('2d'),data,x,z,k,bw,bh,ratio,large);
    state.anchor=[cx,cy];
  }
  const g=canvas.getContext('2d');
  g.setTransform(width/w,0,0,height/h,0,0);
  g.drawImage(layer,(w-bw)/2+(state.anchor[0]-cx)*k,(h-bh)/2+(state.anchor[1]-cy)*k,bw,bh);
  if(view?.path){
    const pathPoints=view.path.map(point=>screen(...point));
    g.beginPath();path(g,pathPoints,false);g.lineCap='round';g.lineJoin='round';
    g.lineWidth=6;g.strokeStyle='#ffffef';g.stroke();g.lineWidth=3;g.strokeStyle='#c56735';g.stroke();
    disk(g,...pathPoints[0],5.1,'#275b3e','#fff',1.6);disk(g,...pathPoints.at(-1),5.1,'#c56735','#fff',1.6)
  }
  const hit=annotate(g,data,w,h,screen,large,view);
  const [u,v]=screen(player.x,player.z);
  playerMark(g,u,v,player.yaw||0,large);
  compass(g,w,large);scaleBar(g,h,k,large);
  return (clientX,clientY)=>{
    const box=canvas.getBoundingClientRect();
    const x=(clientX-box.left)*w/box.width,y=(clientY-box.top)*h/box.height;
    if(large){
      let closest=null,min=13;
      for(const {p,x:a,y:b,box:t} of hit) {
        if(t&&x>=t[0]&&x<=t[2]&&y>=t[1]&&y<=t[3])return [p.x,p.z];
        const d=Math.hypot(x-a,y-b);
        if(d<min){closest=p;min=d;}
      }
      if(closest)return [closest.x,closest.z];
    }
    return toWorld(cx+(x-w/2)/k,cy+(y-h/2)/k);
  };
}

function elevationLines(){
 if(contours.length)return contours;
 const s=9;
 for(let z=-486;z<64;z+=s)for(let x=-1210;x<-743;x+=s){
   const grid=[[x,z],[x+s,z],[x+s,z+s],[x,z+s]];
   const h=grid.map(p=>grade(...p));
   for(let m=Math.max(30,Math.ceil(Math.min(...h)/10)*10);m<=Math.max(...h);m+=10){
     const hits=[];
     for(let j=0;j<4;j++){
       let k=(j+1)%4;if((h[j]>=m)===(h[k]>=m))continue;
       const t=(m-h[j])/(h[k]-h[j]);
       hits.push(grid[j].map((a,i)=>a+(grid[k][i]-a)*t))
     }
     for(let j=1;j<hits.length;j+=2)contours.push({p:[hits[j-1],hits[j]]})
   }
 }
 return contours
}
