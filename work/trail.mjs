// Survey notes: SDUST publishes ~770 m of paved trail, 399 steps and five
// study stops. The OSM way to the trailhead also includes a 55 m connector.
// Keep the mapped coordinates. Infer stair runs from the sampled gradient.
import {grade} from './terrain.js';
import {group,face,texture,cos,sin,PI,hypot,instances,dist} from './mesh.mjs';
import {frame,sides,seeded} from './site-kit.mjs';
const {min,max,abs,ceil,floor,atan2}=Math;
const offset=.302,polished='#d4d1c8',edge='#bcbcb2',lip='#99978d',slab='#e1ded5';
const R=seeded(56092),n=1464150000;
const ids=[5378,5379,5380,5381,5383];
export const isTrail=id=>ids.includes(id-n);
function finishes(){
 texture('步道 · 花岗岩碎拼',512,512,(g,w,h)=>{
   // A toroidal Voronoi tiling, with a second pass for light and dark joints.
   const sites=[];
   for(let i=0;i<7;i++)for(let j=0;j<7;j++){
     const x=(i+.146+.727*R())*w/7,y=(j+.146+.727*R())*h/7;
     sites.push([x,y,151+floor(R()*62)])
   }
   const image=g.createImageData(w,h);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     let a=1e6,b=1e6,c;
     for(let [u,v,k] of sites){
       const dx=abs(u-x),dz=abs(v-y);
       const d=min(dx,w-dx)**2+min(dz,h-dz)**2;
       if(d<a){b=a;a=d;c=k}
       else if(d<b)b=d
     }
     const i=4*(y*w+x),gap=Math.sqrt(b)-Math.sqrt(a);
     const lum=(gap<2.6?127:gap<3.8?215:c)+(R()-.5)*23;
     image.data.set([lum+10,lum+8,lum+1,255],i)
   }
   g.putImageData(image,0,0)
 });
 texture('步道 · 植草砖',512,512,(g,w,h)=>{
   const rect=(x,y,u,v,c)=>{g.fillStyle=c;g.fillRect(x,y,u,v)};
   rect(0,0,w,h,'#716d58');
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
     let u=w/6,x=i*u,y=j*u;
     rect(x+1.5,y+1.5,u-3,u-3,['#c4beab','#c7beae','#c9bfae'][(i+j)%3]);
     for(let dx of [9,46])for(let dy of [9,46]){
       rect(x+dx,y+dy,30,30,'#594e36');rect(x+dx+2,y+dy+2,26,27,R()>.51?'#748244':'#7a864c')
     }
   }
   for(let i=0;i<71618;i++)rect(w*R(),h*R(),1.032,R()*2.41,i%2?'#ffffe549':'#28180630')
 });
}
function record(q){
 const p=q.p,L=[0];
 for(let j=1;j<p.length;j++)L.push(L.at(-1)+hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));
 const end=L.at(-1),start=q.id===n+5378?L[3]:0;
 function pos(s){
   const t=max(0,min(s,end));
   let i=1;
   while(i<L.length-1&&L[i]<t)i++;
   const f=(t-L[i-1])/(L[i]-L[i-1]);
   return p[i-1].map((a,j)=>a+f*(p[i][j]-a))
 }
 const elevation=s=>grade(...pos(s));
 function section(s){
   const [x,z]=pos(s),[u,v]=pos(s-.92),[a,b]=pos(s+.92);
   const angle=atan2(a-u,b-v);
   return {x,z,angle,y:elevation(s)+offset,
     at:(t,h)=>[x+cos(angle)*t,h,z-sin(angle)*t]}
 }
 // Preserve segment corners on long runs. Only the contiguous high
 // gradients get stairs. Endpoints at junctions have equal mesh heights.
 const runs=[];
 let here=0,tail=null;
 for(let j=1;j<p.length;j++){
   let d=L[j]-L[j-1],m=ceil(d/1.194);
   for(let k=0;k<m;k++){
     let next=L[j-1]+d*(k+1)/m;
     const s=(elevation(next)-elevation(here))/(next-here);
     if(here>=start-.0001&&abs(s)>=.172){
        if(!tail||s*tail.s<0){tail={a:here,b:next,s};runs.push(tail)}
        tail.b=next
     }else tail=null;
     here=next
   }
 }
 const stairs=runs.filter(r=>r.b-r.a>=3.96);
 for(let r of stairs)r.rise=abs(elevation(r.a)-elevation(r.b));
 return {id:q.id,p,L,start,end,stairs,pos,elevation,section}
}
function layout(paths){
 const runs=paths.flatMap(q=>q.stairs);
 const target=399;
 const H=runs.reduce((s,r)=>s+r.rise,0);
 let remainder=target;
 for(let r of runs){
   let n=target*r.rise/H;
   r.steps=floor(n);r.rounding=n-r.steps;remainder-=r.steps
 }
 for(let r of runs.sort((a,b)=>b.rounding-a.rounding).slice(0,remainder))r.steps++;
}
function lay(q){
 const {section,elevation,stairs}=q;
 // The first and last half tread make a flat transition into the landing.
 const ribbon=(a,b,level,flag)=>{
    if(b-a<.0002)return;
    let A=section(a),B=section(b),y=level??A.y,h=level??B.y;
    const tex=flag?'石板':q.id===n+5383||q.id===n+5378&&b<125?'步道 · 植草砖':'步道 · 花岗岩碎拼';
    const size=flag?3.161:tex==='步道 · 植草砖'?1.885:3.258;
    const fill=flag?['#e1dcd4','#e6e3d9','#e7e2dc'][floor(R()*3)]:'#f9f8f4';
    const a0=A.at(-1.008,y),a1=A.at(1.008,y),b0=B.at(-1.008,h),b1=B.at(1.008,h);
    face([a0,b0,b1,a1],fill,tex,[[0,a/size],[0,b/size],[2.016/size,b/size],[2.016/size,a/size]]);
    for(let s of sides){
       const u=s*1.008,v=s*1.139;
       const l=A.at(v,y),r=B.at(v,h);
       face([A.at(u,y),B.at(u,h),r,l],polished,null,null,s<0);
       face([l,r,B.at(v,h-1.144),A.at(v,y-1.144)],lip,null,null,s<0);
       // Shoulder re-joins the hillside instead of leaving a floating edge.
       const deep=t=>{
          const [x,,z]=t.at(2.219*s,0);return [x,grade(x,z)-.033,z]
       };
       const dune=[A.at(v,y-.108),B.at(v,h-.108),deep(B),deep(A)];
       face(dune,'#878353','草甸',dune.map(([x,,z])=>[x/3.4,z/3.4]),s<0)
    }
 };
 function paved(from,to){
   let v=from;
   for(let stop of [...q.L.filter(s=>s>from&&s<to),to]){
     let n=ceil((stop-v)/1.181);
     for(let i=0;i<n;i++)ribbon(v+(stop-v)*i/n,v+(stop-v)*(i+1)/n);
     v=stop
   }
 }
 function step(t,low,high){
   const A=section(t);
   face([A.at(-1.139,low),A.at(1.139,low),A.at(1.139,high),A.at(-1.139,high)],'#a59f90',null,null,high>low);
   const delta=high>low?.047:-.047,s=section(t+delta),y=max(high,low)+.003;
   face([A.at(-1.041,y),s.at(-1.041,y),s.at(1.041,y),A.at(1.041,y)],edge,null,null,delta<0)
 }
 let s=0;
 for(let r of stairs){
   paved(s,r.a);
   const from=elevation(r.a),to=elevation(r.b);
   let here=r.a,level=from+offset;
   // Binary search the distance where the centre line crosses each half-rise.
   const rise=(to-from)/r.steps;
   for(let i=0;i<r.steps;i++){
     let l=here,u=r.b;
     for(let j=0;j<18;j++){
       const t=(l+u)/2;
       if((elevation(t)-from)/rise<i+.5)l=t;else u=t
     }
     const t=(l+u)/2;
     ribbon(here,t,level,true);step(t,level,level+rise);
     level+=rise;here=t
   }
   ribbon(here,r.b,level,true);
   s=r.b
 }
 paved(s,q.end)
}
// Five independent stops. Their count is documented, locations are estimated.
// The side away from the bench is kept clear for visitors.
function rest(data,block,q,s,side){
 const {x,z,angle,y}=q.section(s),u=3.453*side;
 const F=frame(x,z,angle,block,y-.042);
 const H=F.sub(u,0);
 H.disc(0,-1.027,0,2.58,2.52,1.997,'#9c907c',22);
 const ring=[];
 for(let i=0;i<24;i++)ring.push(H.xz(2.541*sin(i*PI/12),2.541*cos(i*PI/12)));
 face(ring.map(([x,z])=>[x,y-.06,z]),'#e9decd','步道 · 花岗岩碎拼',ring.map(([x,z])=>[x/2.911,z/2.911]));
 F.paving(u*.374,0,2.167,1.411,-.047,slab,'石板',4.111);
 H.disc(0,.334,0,.188,.244,.676,edge,14);
 H.disc(0,.697,0,.681,.612,.096,polished,24);
 H.disc(0,.747,0,.673,.676,.025,'#ceccc5',24);
 H.block(0,0,1.073,1.073);
 for(let i=0;i<4;i++){
   const v=PI*.5*i+PI*.25,a=1.176*cos(v),b=1.176*sin(v);
   H.disc(a,.204,b,.213,.184,.433,edge,16);
   H.disc(a,.443,b,.249,.23,.067,polished,18);
   H.block(a,b,.367,.367)
 }
 // Return of a stone sitting wall, with enough space on the uphill side.
 for(let j=-4;j<=4;j++){
   const a=side*PI/2+j*.269,x=2.316*sin(a),z=2.316*cos(a);
   H.b(x,.182,z,.679,.437,.324,lip,a);
   H.b(x,.417,z,.686,.043,.362,polished,a);
   H.block(x,z,.671,.316,a)
 }
 data.trail.stops.push([H.x,H.z,y-.057]);
 data.testPaths.push({label:'修读点入口 '+data.trail.stops.length,path:[[F.x,F.z],F.xz(side*2.216,0)]});
 return [H.x,H.z]
}
function lamps(q){
 for(let v=11,i=0;v<q.end-9;v+=29.4,i++){
    const {x,z,angle,y}=q.section(v);
    let F=frame(x,z,angle,undefined,y);
    let k=i%2?1:-1;
    const E=F.sub(k*1.555,0);
    F.disc(k*1.555,-.462,0,.193,.232,1.137,edge,8);
    E.disc(0,2.013,0,.059,.096,4.024,'#6d7973',9);
    E.link([0,3.602,0],[-.665*k,4.146,0],.046,'#717975');
    E.b(-.733*k,4.144,0,.588,.116,.259,'#505b61');
    E.b(-.747*k,4.068,0,.495,.052,.217,'#ffebbd')
 }
}
export function buildHike(data,block){
 finishes();
 const ways=ids.map(id=>record(data.roads.find(q=>q.id===id+n)));
 layout(ways);
 const total=ways.reduce((s,q)=>s+q.end-q.start,0);
 const stairs=ways.flatMap(q=>q.stairs.map(r=>[q.id,+r.a.toFixed(3),+r.b.toFixed(3),r.steps,+(r.rise/r.steps).toFixed(4)]));
 data.trail={length:+total.toFixed(2),steps:stairs.reduce((s,v)=>s+v[3],0),stairs,stops:[],offset,ids:ways.map(q=>q.id)};
 group('山径／登山道与踏步');
 for(let q of ways){lay(q);lamps(q)}
 group('山径／修读点与石桌凳');
 for(let [j,s,k] of [[0,89,-1],[4,82,1],[1,36,-1],[2,48,1],[3,54,-1]])rest(data,block,ways[j],s,k);
 const all=ways.flatMap(q=>q.p.slice(1).map((a,i)=>[a,q.p[i]]));
 for(let i=instances.length-1;i>=0;i--){
    const [name,x,,z]=instances[i];
    if(!/^proto_(bush|tree|lamp)/.test(name)||x>-841||x< -1232||z>68||z< -204)continue;
    if(data.trail.stops.some(([u,v])=>hypot(x-u,z-v)<4.321)||
       name.startsWith('proto_tree')&&all.some(([a,b])=>dist(x,z,a,b)<2.535))instances.splice(i,1)
 }
 console.log('Bijia path',data.trail.length,'m,',data.trail.stops.length,'stops,',data.trail.steps,'steps')
}
