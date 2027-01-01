// Plan is projected from finished-floor surfaces and collision rectangles.
// No schematic is presented as an emergency map or as a measured floor plan.
function paint(canvas,plan,pose,here,f,mini,equipment=false){
  const floor=plan.floors[f],points=(equipment?plan.amenities:plan.spots).filter(q=>q.f===f);
  const cx=pose.x,cz=pose.z+433;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(w<2||h<2)return;
  const d=Math.min(2,Math.max(devicePixelRatio,1.5));
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  const ctx=canvas.getContext('2d');ctx.scale(d,d);
  ctx.fillStyle='#dfe8de';ctx.fillRect(0,0,w,h);
  const k=mini?Math.min(w/47,h/33):Math.min((w-35)/(f<=3?148:68),(h-37)/(f<=3?84:66));
  const x=a=>w/2+k*(a-(mini?cx:0)),z=b=>h/2+k*(b-(mini?cz:-1.5));
  function rect(b,pad=0){const [l,t,r,a]=b;ctx.fillRect(x(l)-pad,z(t)-pad,(r-l)*k+2*pad,(a-t)*k+2*pad)}
  function label(t,u,v,col='#315b4f',size=11,bg){
    ctx.font='600 '+size+'px "Microsoft YaHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    if(bg){const ww=ctx.measureText(t).width+9;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(u-ww/2,v-size*.78,ww,size*1.55,4);ctx.fill()}
    ctx.fillStyle=col;ctx.fillText(t,u,v+.5)
  }
  function disc(u,v,r,fill,stroke){
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.43;ctx.stroke()}
  }
  ctx.fillStyle='#bacbbc';for(const r of floor.rects)rect(r,1.05);
  ctx.fillStyle='#fbfaf2';for(const r of floor.rects)rect(r,.25);
  for(const b of floor.blocks){
    const narrow=Math.min(b[2]-b[0],b[3]-b[1])<.39;
    ctx.fillStyle=narrow?'#95a9a0':'#d1d4c9';
    rect(b,narrow?.25:.056)
  }
  for(const t of plan.ramps){
    if(t.from===t.to||t.from!==f&&t.to!==f)continue;
    const v=t.a,u=t.b,dx=u[0]-v[0],dz=u[1]-v[1],l=Math.hypot(dx,dz);
    ctx.save();ctx.translate(x(v[0]),z(v[1]));ctx.rotate(Math.atan2(dz,dx));
    ctx.fillStyle='#d8b78c';ctx.fillRect(0,-t.w*k/2,l*k,t.w*k);
    if(Math.abs(v[2]-u[2])>.09)for(let i=0;i<l;i+=.49){ctx.fillStyle='#af8b68';ctx.fillRect(i*k,-t.w*k/2,.81,t.w*k)}
    ctx.restore()
  }
  if(!equipment)for(const q of plan.amenities){
    if(q.f===f&&q.id.startsWith('wc-'))label('WC',x(q.x),z(q.z),'#fff',mini?9:10,'#6c8188')
  }
  if(!mini)for(const [id,u,v,kind] of floor.marks){
    if(['void','exit','up','down','lift'].includes(kind)){
      const exit=kind==='exit',s=kind==='up'?'↑':kind==='down'?'↓':'';
      if(kind==='void'&&f===8&&id==='中庭')continue;
      label(s+id,x(u),z(v),exit?'#fff':'#507165',w<430?9:10,exit?'#466a5a':'#eef1e4ed')
    }
  }
  const markers=[];
  points.forEach((q,j)=>{
    let a=x(q.x),b=z(q.z),r=mini?3.66:w<410?9:10.6;
    if(!mini){
      // Closely spaced cubicles and adjacent lift cars must keep separate
      // clickable targets in the compressed floor plan.
      const free=(u,v)=>u>r&&v>r&&u<w-r&&v<h-r&&!markers.some(p=>Math.hypot(p.x-u,p.z-v)<r*2+2);
      const u=a,v=b;
      if(!free(a,b)){
        search:for(let ring=1;ring<=6;ring++)for(let m=0;m<8*ring;m++){
          const angle=(m/(8*ring))*Math.PI*2;
          const i=u+Math.cos(angle)*(r*2+3)*ring,j=v+Math.sin(angle)*(r*2+3)*ring;
          if(free(i,j)){a=i;b=j;break search}
        }
        ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(a,b);ctx.lineWidth=1.1;ctx.strokeStyle='#644f3a8c';ctx.stroke()
      }
    }
    if(a<0||a>w||b<0||b>h)return;
    disc(a,b,r,equipment?'#865728':'#275b49','#fff');
    if(!mini)label(String(j+1).padStart(2,'0'),a,b,'#fff',10);
    markers.push({x:a,z:b,id:q.id})
  });
  if(here.f===f){
    let u=x(cx),v=z(cz);
    if(!mini&&markers.some(m=>Math.hypot(m.x-u,m.z-v)<15)){
      ctx.strokeStyle='#cc7933';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(u,v,13,0,Math.PI*2);ctx.stroke()
    }else{
      ctx.save();ctx.translate(u,v);ctx.rotate(pose.yaw);
      const a=mini?1:.83;ctx.scale(a,a);ctx.lineJoin='round';
      ctx.strokeStyle='#fff';ctx.fillStyle='#cc672d';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,-11.6);ctx.lineTo(8.3,8.2);ctx.lineTo(0,5.3);ctx.lineTo(-8.3,8.2);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()
    }
  }
  label(f+'F',mini?18:25,mini?14:21,'white',mini?11:13,'#173e33');
  label('↑ N',w-23,mini?14:21,'#385749',11,'#fbfaf2da');
  if(!mini){
    const len=k*10;ctx.fillStyle='#506d62';ctx.fillRect(15,h-16,len,1.6);ctx.fillRect(15,h-21,1.6,6);ctx.fillRect(15+len,h-21,1.6,6);
    label('10 m',15+len/2,h-27,'#42594d',10);
    label(here.f===f?'橙色为当前位置':'楼层示意',w-61,h-15,'#385749',10,'#f9fbf3df')
  }
  return markers
}
export function hallInterface({library,p,status,visit,exit,map,icon,walk,lift}){
  const $=id=>document.getElementById(id);
  const button=document.querySelector('[data-idx="505"]'),plan=library.plan;
  const mini=()=>{if(status())paint($('mini'),plan,p,status(),status().f,true)};
  let f=2,targets=[],last=-1,equipment=false;
  const entries=()=>equipment?plan.amenities:plan.spots;
  const redraw=()=>{if(status())targets=paint($('hallMap'),plan,p,status(),f,false,equipment)||[]};
  function show(n){
    f=n;
    const here=status();
    const current=library.current(here.f,p.x,p.z+433);
    $('hallHere').textContent='当前在 '+here.f+'F · '+current;
    for(const b of $('hallFloor').children){
      b.setAttribute('aria-pressed',Number(b.dataset.floor)===n);
      b.classList.toggle('current',+b.dataset.floor===here.f)
    }
    $('toLift').textContent='电梯到 '+n+'F';
    $('hallAreas').setAttribute('aria-pressed',!equipment);
    $('hallAmenities').setAttribute('aria-pressed',equipment);
    $('hallList').classList.toggle('equipment',equipment);
    $('hallHint').textContent=equipment?'估位表示该处位置待核实。隔断、洁具与轿厢按空间估配。':'也可点地图上的编号前往';
    $('hallList').replaceChildren();
    for(const [i,q] of entries().filter(q=>q.f===n).entries()){
      const row=document.createElement('div'),a=document.createElement('button'),b=document.createElement('button');
      a.dataset[equipment?'amenity':'stop']=q.id;a.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+q.name;
      a.title=q.note||'直接前往 '+q.name;a.onclick=()=>visit(q);
      if(q.note?.includes('推测')){
        const mark=document.createElement('small');mark.textContent='估位';a.append(mark)
      }
      b.dataset[equipment?'toAmenity':'to']=q.id;b.className='toStop';b.innerHTML=icon('walk')+'步行';b.title='步行前往 '+q.name;b.setAttribute('aria-label',b.title);b.onclick=()=>walk(q);
      row.append(a,b);$('hallList').append(row)
    }
    $('hallList').scrollTop=0;redraw();
  }
  $('hallMap').onclick=e=>{
    const r=$('hallMap').getBoundingClientRect();
    const q=targets.find(m=>Math.hypot(e.clientX-r.left-m.x,e.clientY-r.top-m.z)<14);
    if(q)visit(entries().find(item=>item.id===q.id))
  };
  for(let j=1;j<=8;j++){
    const b=document.createElement('button');b.dataset.floor=j;b.textContent=j+'F';b.onclick=()=>show(j);$('hallFloor').append(b)
  }
  $('hallAreas').onclick=()=>{equipment=false;show(f)};
  $('hallAmenities').onclick=()=>{equipment=true;show(f)};
  $('toLift').onclick=()=>lift(f);$('leaveHall').onclick=exit;$('backToCampus').onclick=map;
  function sync(s){
    const n=s?.f??0;if(n===last)return;
    last=n;
    button.innerHTML=icon('book')+(s?'楼层':'入馆');button.title=s?'馆内导览 · M':'图书馆入馆 · 6';
    $('miniWrap').title=s?'馆内导览 · M':'校园地图 · M';$('miniWrap').setAttribute('aria-label',$('miniWrap').title);
    $('mapTitle').textContent=s?'馆内导览':'校园地图';
    $('tourPick').innerHTML=icon('map')+(s?'选地点':'选路线');
    $('tourPick').setAttribute('aria-label',s?'选择馆内地点':'选择步行路线');
    if(s)mini()
  }
  return {show,redraw,mini,status:sync}
}
