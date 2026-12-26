// Project the walk mesh and its collision envelopes in the same local frame.
// On small screens separate adjacent labels. Leader lines always terminate
// at the true projected camera centres, even when labels have moved.
function roomIndex(){
 const plot=$('locPlot'),canvas=$('locCanvas'),pins=$('locPins'),select=$('locList');
 const wrap=$('locator');
 let stops=[],active,geometry;
 function paint(){
   if(!active||!wrap.open||!plot.clientWidth)return;
   const w=plot.clientWidth,h=plot.clientHeight,s=Math.min(3,Math.max(1.6,devicePixelRatio||1));
   const ctx=canvas.getContext('2d');canvas.width=w*s;canvas.height=h*s;ctx.scale(s,s);
   const lower=active.f<4,pad=w<460?14:22;
   const k=Math.min((w-2*pad)/(lower?145:68),(h-pad*2)/(lower?79:66));
   const x=u=>w/2+k*u,y=v=>h/2+k*(v+1.5);
   ctx.fillStyle='#e2e9e0';ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#c9d5cd';
   for(let i=0;i<w;i+=15)for(let j=0;j<h;j+=15)ctx.fillRect(i,j,1.1,1.1);
   const rect=([l,t,r,b],g=0)=>ctx.fillRect(x(l)-g,y(t)-g,Math.max(.75,k*(r-l)+2*g),Math.max(.75,k*(b-t)+2*g));
   ctx.fillStyle='#9aafa1';geometry.rects.forEach(b=>rect(b,1.15));
   ctx.fillStyle='#fffdf6';geometry.rects.forEach(b=>rect(b,0));
   // The auditorium spans two levels. The eighth-floor reading bridge
   // crosses the middle of the atrium, leaving a void on each side.
   function voidBay(left,top,right,bottom,text){
     const L=x(left)+1,T=y(top)+1,R=x(right)-1,B=y(bottom)-1,W=R-L,H=B-T;
     ctx.save();ctx.setLineDash([3,3]);ctx.lineWidth=.79;ctx.strokeStyle='#7e9688';
     ctx.strokeRect(L,T,W,H);ctx.setLineDash([]);ctx.beginPath();ctx.rect(L,T,W,H);ctx.clip();
     ctx.strokeStyle='#b7c8bc';ctx.lineWidth=.66;
     for(let i=-H;i<W;i+=8){ctx.beginPath();ctx.moveTo(L+i,B);ctx.lineTo(L+i+H,T);ctx.stroke()}
     ctx.translate(L+W/2,T+H/2);if(W<36)ctx.rotate(-Math.PI*.5);
     ctx.font='500 '+(w<435?10:12)+'px "Microsoft YaHei", sans-serif';
     ctx.textAlign='center';ctx.textBaseline='middle';
     const cw=ctx.measureText(text).width+6;
     ctx.fillStyle='#e2e9e0';ctx.fillRect(-cw*.5,-9,cw,18);
     ctx.fillStyle='#465f53';ctx.fillText(text,0,0);
     ctx.restore()
   }
   if(active.f===2)voidBay(41,5.36,68.94,36.78,'报告厅上空');
   if(active.f>=3&&active.f<=7)voidBay(-15.6,-11.55,15.6,8.55,'中庭挑空');
   if(active.f===8){voidBay(-15.6,-11.55,-8.5,8.55,'中庭');voidBay(8.5,-11.55,15.6,8.55,'中庭')}
   for(const b of geometry.blocks){
     const [l,t,r,d]=b;
     ctx.fillStyle=Math.min(d-t,r-l)<.31?'#546e65':'#beccc1';
     rect(b,0)
   }
   for(const [ax,az,bx,bz,a] of geometry.stairs){
     const len=Math.hypot(ax-bx,az-bz)*k;
     ctx.save();ctx.translate(x(ax),y(az));ctx.rotate(Math.atan2(bz-az,bx-ax));
     ctx.fillStyle='#e9d0a5';ctx.fillRect(0,-a*k*.5,len,a*k);
     ctx.fillStyle='#9f7341';for(let j=0;j<len;j+=Math.max(2,k*.34))ctx.fillRect(j,-a*k*.5,.82,a*k);
     ctx.restore()
   }
   ctx.save();ctx.translate(w<440?w-10:w-19,16);ctx.fillStyle='#466356';ctx.textAlign='center';
   ctx.font='600 11px Arial';ctx.fillText('N',0,0);
   ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(-4.7,20);ctx.lineTo(0,17);ctx.lineTo(4.7,20);ctx.closePath();ctx.fill();ctx.restore();
   const u=12,v=h-13,m=k*(lower?20:10);
   ctx.fillStyle='#406053';ctx.fillRect(u,v,m,1.1);ctx.fillRect(u,v-4,1.1,5);ctx.fillRect(u+m,v-4,1.1,5);
   ctx.font='11px Arial';ctx.fillText(lower?'20 m':'10 m',u+m+5,v+3);
   const n=stops.findIndex(q=>q===active);
   const camX=x(active.x),camY=y(active.z),ang=active.yaw-Math.PI/2;
   const cone=Math.min(67,Math.max(k*9,31)),theta=Math.atan(Math.tan((active.fov||68)*Math.PI/360)*1.6);
   const g=ctx.createRadialGradient(camX,camY,2,camX,camY,cone);
   g.addColorStop(0,'rgba(197,100,36,.76)');g.addColorStop(1,'rgba(220,146,53,.06)');
   ctx.beginPath();ctx.moveTo(camX,camY);ctx.arc(camX,camY,cone,ang-theta,ang+theta);ctx.closePath();ctx.fillStyle=g;ctx.fill();
   const used=[],size=w<380?22:26;
   for(const [j,q] of stops.entries()){
     const ox=x(q.x),oy=y(q.z),button=pins.children[j];
     let X=ox,Y=oy;
     search:for(let r=0;r<89;r+=3.3)for(let i=0;i<24;i++){
       const trialX=ox+Math.cos(i*Math.PI/12)*r,trialY=oy+Math.sin(i*Math.PI/12)*r;
       if(trialX<size*.57||trialX>w-size*.57||trialY<size*.57||trialY>h-size*.57)continue;
       if(used.every(([a,b])=>Math.hypot(a-trialX,b-trialY)>size+3)){
         X=trialX;Y=trialY;break search
       }
     }
     used.push([X,Y]);button.style.left=X+'px';button.style.top=Y+'px';
     button.style.width=button.style.height=size+'px';
     if(Math.hypot(X-ox,Y-oy)>size*.5){
       ctx.strokeStyle=j===n?'#955025':'#183f35';ctx.lineWidth=1.28;
       ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(X,Y);ctx.stroke();
       ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(ox,oy,2.35,0,Math.PI*2);ctx.fill()
     }
   }
 }
 function highlight(q){
   active=q;
   for(let i=0;i<stops.length;i++){
     const on=String(stops[i]===q);
     pins.children[i].setAttribute('aria-pressed',on);
     select.children[i].setAttribute('aria-pressed',on)
   }
   $('locImg').src=q.img;
   $('locNumber').textContent=q.number+'   /   '+q.f+'F';
   $('locName').textContent=q.name;
   $('locWalk').href=url(q);
   $('locWalk').setAttribute('aria-label','从'+q.name+'开始漫游');
   $('locCompare').onclick=()=>show(q);
   paint()
 }
 function set(f,data){
   stops=f?data.filter(q=>!q.el.hidden):[];
   wrap.hidden=!stops.length;active=null;
   if(wrap.hidden)return;
   geometry=layouts[f-1];plot.classList.toggle('tower',f>=4);
   pins.replaceChildren();select.replaceChildren();
   for(const q of stops){
     const n=pad(q.index);
     const dot=document.createElement('button');
     dot.type='button';dot.textContent=n;dot.dataset.pin=q.id;
     dot.title=q.name;dot.setAttribute('aria-label',q.number+' '+q.name);
     const row=document.createElement('button');
     row.type='button';row.innerHTML='<i>'+n+'</i>'+q.name;
     row.dataset.loc=q.id;
     dot.onclick=row.onclick=()=>highlight(q);
     pins.append(dot);select.append(row)
   }
   $('locTitle').textContent=f+'F · 楼层位置图';
   highlight(stops.find(q=>q.id==='atrium')||stops[0])
 }
 const ro=new ResizeObserver(paint);ro.observe(plot);
 wrap.addEventListener('toggle',paint);
 return set
}
