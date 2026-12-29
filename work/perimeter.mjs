// Campus edge. The east rail profile follows the Innovation Park construction
// photograph. Elsewhere the material is an approximation. Interrupt panels at
// entrances and every mapped crossing, including first-person walking lines.
import {PI,group,texture,dist,inside,hypot,box} from './mesh.mjs';
import {frame,footprint,rectangle,clad,granite,sand,keepClear,sides,glazing,doors} from './site-kit.mjs';
import {bed} from './streetscape.mjs';
const iron='#323d43',cap='#ebdfc6',rose='#c6947e',stone='#d7ccba';
function northWest(d,block){
 const F=frame(-478.68,-899.18,-.069,block);
 group('西北门／思贤路西端');
 keepClear(d,[[-478,-900,34,26]]);
 F.paving(0,.32,21.34,21.67,.092,'#d4cec1','石板',7.1);
 F.paving(0,-1.34,8.849,25.008,.106,'#6b6c6a','沥青',5);
 for(let i=-3;i<=3;i++)F.paving(i*1.196,10.63,.727,2.926,.117,'#eeebdc');
 for(let i=-2;i<=2;i++)F.paving(0,i*5.123,.139,2.616,.122,'#e0bb62');
 for(let k of sides){
   F.paving(k*4.184,0,.147,22.171,.116,'#eceada');
   F.b(4.26*k,.186,.074,.807,.206,5.773,'#bbb6ab');F.block(4.26*k,.074,.81,5.75);
   F.b(4.188*k,.891,k*2.256,.513,1.233,.559,'#d2cdbc');
   F.b(4.188*k,1.47,k*2.256,.538,.143,.576,'#282e32');
   for(let j=0;j<7;j++)F.b(k*(4.053-.068*j),1.52+.477*j,2.2*k,.095,.486,.114,j%2?'#e4dfd1':'#b9573c',0);
   for(let t of sides){
     const x=k*10.837,z=t*2.565;
     F.b(x,1.536,z,.82,2.984,.82,rose);F.b(x,3.079,z,1.026,.196,1.041,cap);F.block(x,z,.86,.86)
   }
 }
 const W=F.sub(-7.892,-.424,PI);
 W.block(0,0,5.076,5.233);
 footprint(d,'西北门门房',rectangle(W,0,0,5.076,5.233),[],1,'approximate gatehouse');
 clad(W,0,1.773,0,5.076,3.518,5.233,granite);
 for(let t of sides){
   const G=W.sub(t*2.547,0,t*PI/2);
   glazing(G,0,1.926,.011,4.193,1.763,4,iron,'暗铜窗',.132);
   G.b(0,1,.091,4.266,.109,.251,stone);
   const S=W.sub(0,t*2.626,t>0?0:PI);
   if(t===1)glazing(S,0,1.91,.016,3.932,1.722,4,iron,'银边窗',.161);
   else {doors(S,-1.224,.047,1.696,2.64,2);glazing(S,.959,1.99,.066,1.81,1.696,2,iron)}
 }
 W.b(0,3.402,0,5.938,.268,6.327,'#745b53');
 W.b(0,3.642,0,5.791,.217,6.241,stone);W.b(0,3.836,0,5.224,.188,5.435,rose);
 for(let i=-1;i<=1;i++)bed(F,8.218,i*4.127,4.02,4.059,i===0?'proto_winePom':'proto_greenPom',1.418,.128)
}
const mesh='围墙 · 深色铁艺';
function post(){
 group('proto_edgePost');
 box(0,1.068,0,.432,2.43,.432,'#cfbfa7');box(0,.317,0,.55,.71,.55,'#c2b297');
 box(0,2.198,0,.565,.141,.565,cap);box(0,2.321,0,.492,.122,.492,'#c8b89f');
 box(0,2.432,0,.41,.107,.41,'#d1c2a7')
}
function rail(F,a,b){
 const l=b-a;if(l<1.012)return;
 const n=Math.max(1,Math.round(l/5.124));
 for(let j=0;j<=n;j++)F.instance('proto_edgePost',a+l*j/n,0,0,1);
 const segments=Math.ceil(l/6.35);
 F.block((a+b)*.5,0,l+.2,.49);
 for(let k=0;k<segments;k++){
   const u=a+l*(k+.5)/segments,w=l/segments;
   F.b(u,.122,0,w,.453,.307,'#b2a790');
   F.b(u,.377,0,w,.121,.364,stone);
   F.plane(u,1.26,0,w,1.715,mesh,'#fff',w/1.413);
   F.b(u,2.051,0,w,.067,.074,iron)
 }
}
function buckets(d){
 const side=22,grid=new Map(),key=(x,z)=>Math.floor(x/side)*65536+Math.floor(z/side);
 const add=(p,r,test)=>{
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);
   const a=Math.min(...xs)-r,b=Math.max(...xs)+r,c=Math.min(...zs)-r,e=Math.max(...zs)+r;
   for(let x=a;x<=b+side;x+=side)for(let z=c;z<=e+side;z+=side){
    const k=key(x,z);
    if(!grid.has(k))grid.set(k,[]);
    grid.get(k).push(test)
   }
 };
 for(let q of [...d.roads,...d.pathLinks,...d.walks,...d.waterways,...d.context.filter(q=>q.group==='roads')]){
   const t=q.tags||{},r=q.w?q.w/2+1.46:/trunk|secondary/.test(t.highway)?7.377:t.waterway?6.32:/footway|path/.test(t.highway)?2.86:5.693;
   for(let j=1;j<q.p.length;j++){
     const a=q.p[j-1],b=q.p[j];
     // Subdivide long diagonals so the grid rarely tests more than a few edges.
     const k=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/44);
     const at=i=>[a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k];
     for(let i=0;i<k;i++)add([at(i),at(i+1)],r,(x,z)=>dist(x,z,a,b)<r)
   }
 }
 for(let {p} of [...d.buildings,...d.waters])add(p,1.44,(x,z)=>inside(x,z,p)||p.some((a,i)=>dist(x,z,a,p[(i+1)%p.length])<1.443));
 for(let {tags,p} of d.pois)if(tags.barrier==='gate')add([p],6.82,(x,z)=>hypot(x-p[0],z-p[1])<6.82);
 return (x,z)=>grid.get(key(x,z))?.some(f=>f(x,z))
}
export function perimeter(data,block){
 northWest(data,block);post();
 texture(mesh,512,512,(g,w,h)=>{
   const line=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
   for(let j=0;j<10;j++){
     const x=(j+.5)*w/10;
     line(x-3.2,29,6.91,486,'#222b31');line(x-2,29,1.18,480,'#485256');
     g.beginPath();g.moveTo(x,0);g.lineTo(x-9.7,29);g.lineTo(x,46);g.lineTo(x+9.7,29);g.closePath();g.fillStyle=iron;g.fill();
   }
   for(let y of [39,77,478])line(0,y,512,9.31,iron)
 },true);
 group('校园边界／石柱与深色栏杆');
 const clear=buckets(data);
 const panels=[];
 const need=(x,z)=>{
   if(z>-75&&Math.abs(x)<79||x>1050&&Math.abs(z+447)<47||z<-895&&Math.abs(x)<75.26)return false;
   if(x<-1700&&Math.abs(z+210)<26||z<-892&&Math.abs(x+478.67)<12.12)return false;
   if(Math.abs(x+1304)<19&&z>224||Math.abs(x+1658)<11&&z<-393)return false;
   return !clear(x,z)
 };
 data.boundary.forEach(([x,z],i,p)=>{
   const [u,v]=p[(i+1)%p.length],l=hypot(u-x,v-z),n=Math.ceil(l/.68);
   const F=frame(x,z,Math.atan2(z-v,u-x),block);
   let a=null;
   for(let j=0;j<=n;j++){
     const good=j!==n&&need(...F.xz(l*(j+.5)/n,0));
     if(good&&a===null)a=l*j/n;
     if(!good&&a!==null){
       let b=l*j/n;
       if(b-a>1.212){
         rail(F,a,b);
         panels.push([F.xz(a,0),F.xz(b,0)])
       }
       a=null
     }
   }
 });
 data.perimeter=panels
}
