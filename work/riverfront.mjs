// Foreground context at the south entrance, based on the admissions panorama
// and road geometry. Arch rises, posts and paving are visual estimates.
import {bridges,spanHeight,approach,vergeLevel} from './river.js';
import {group,face,PI,cos,sin,inside,dist,line,hypot,poly} from './mesh.mjs';
import {frame,seeded,sides,keepClear} from './site-kit.mjs';
import {concrete,white,steel} from './streetscape.mjs';
const R=seeded(29223),stone='#bbb5a9',grey='#8e897e',rim='#dbd7c9';
export function downstream(data){
 const q=data.waters.find(q=>q.id===510567744),loc=q.p.findIndex(p=>p[0]===74.17);
 if(loc<0)throw Error('Missing river bank');
 // Continue towards the mapped watercourse (OSM 510552656). Anchor both
 // banks at the bridge and taper the far end into the district terrain.
 const offsets=[53,21,-12,-47,-82,-139,-214,-337,-446,-468,-498,-505];
 const side=s=>offsets.map((a,i)=>[a,70.05+(73.09-a)*.2815+s*(i>7?6.395:9.906+.632*sin(i*3.85))]);
 q.p.splice(loc+1,0,...side(-1),...side(1).reverse(),[83.85,77.03]);
}
export function riverWater(q){
 // Keep the flat lower reach disjoint from all the graded terraces. A
 // diagonal across the full length would raise parts of the river at the gate.
 const main=q.p.filter(([x])=>x>=-446);
 poly(main,.048,'#fff',q.holes,'湖水',21);
 let last;
 for(let x of [-446,-468,-498,-505]){
   const edge=q.p.filter(v=>v[0]===x);
   if(edge.length!==2)throw Error('Expected two river banks at '+x);
   if(last)poly([last[0],...edge,last[1]],.048,'#fff',[],'湖水',21);
   last=edge
 }
}
function deck(data,block,q,major){
 const F=frame(q.x,q.z,q.a,block),hw=q.w/2,Y=u=>spanHeight(q,u),path=(l,r,v,pitch=.914)=>{
   let n=Math.ceil((r-l)/pitch);
   return Array.from({length:n+1},(_,i)=>F.xz(l+(r-l)*i/n,v))
 };
 function strip(l,r,v,t,dy,c,tex=null,scale=4.295){
   const n=Math.max(1,Math.ceil((r-l)/1.024));
   for(let j=0;j<n;j++){
     const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n;
     const make=(u,z)=>F.p(u,Y(u)+dy,z);
     face([make(a,v),make(a,t),make(b,t),make(b,v)],c,tex,tex?[[a/scale,v/scale],[a/scale,t/scale],[b/scale,t/scale],[b/scale,v/scale]]:undefined)
   }
 }
 const {start:l,end:r}=q,verge=major?13.41:5.381;
 strip(l,r,-verge,verge,0,'#636569','沥青');
 for(let s of sides){
   strip(l,r,s*verge,s*hw,.092,'#f1ece3','人行道 · 透水砖');
   strip(l,r,s*(verge-.26),s*(verge-.09),.013,'#f3f0dc');
   strip(l,r,s*.119,s*.263,.013,'#eabb5a');
   for(let u=l+1;u<r-2;u+=6.427)for(let a=1;a<(major?4:1);a++){
     strip(u,Math.min(r,u+3.211),s*(a*3.269-.074),s*(a*3.269+.074),.013,'#f2f2e5')
   }
   const start=major&&s<0?approach.rail-q.x:l+2.176,end=r-2.174,n=Math.ceil((end-start)/2.964);
   const at=(x,y,v=hw-.31)=>F.p(x,Y(x)+y,s*v);
   F.block((start+end)/2,s*(hw-.276),end-start,.313);
   for(let j=0;j<=n;j++){
     let u=start+(end-start)*j/n,k=j%4===0;
     F.b(u,Y(u)+.704,s*(hw-.308),k?.498:.277,1.222,.385,stone);
     F.b(u,Y(u)+1.293,s*(hw-.308),k?.576:.375,.129,.447,rim);
     if(j===n)break;
     let b=u+(end-start)/n;
     for(let y of [.25,1.176])F.link([u,Y(u)+y,s*(hw-.314)],[b,Y(b)+y,s*(hw-.314)],y>.4?.096:.183,y>.4?rim:stone,6);
     for(let j=1;j<7;j++){
       const t=u+(b-u)*j/7;
       F.b(t,Y(t)+.743,s*(hw-.314),.107,.801,.159,'#d5d1c5')
     }
     for(let [v,h,dy,col] of [[hw,.511,.139,'#a6a39a'],[verge,.152,.102,stone]]){
       face([at(u,dy,v),at(b,dy,v),at(b,dy-h,v),at(u,dy-h,v)],col,null,null,s>0)
     }
     // Relief between each abutment and the ground below the approach.
     let mid=.5*(u+b),center=major?-.91*s*hw:0;
     if(Math.abs(mid-center)>(major?21.78:11.63)){
       face([at(u,-.319,hw-.086),at(b,-.319,hw-.086),F.p(b,-.045,s*(hw-.086)),F.p(u,-.045,s*(hw-.086))],grey,null,null,s>0,[1,1,.61,.61])
     }
   }
   let p=path(l,r,s*(major?16.74:6.61),4.16);
   (data.walks??=[]).push({p,w:major?4.71:1.931,kind:major?'前湾港路过桥步道':'南侧过河步道'})
 }
 // Two shallow masonry arches with voussoirs and a recessed concrete soffit.
 const h=q.h+q.offset,w=5.684;
 if(major){
   // Connect the pavement to the campus wall. Slope and landing use
   // the same piecewise height profile as the walking controller.
   const {begin,end,back,curb}=approach;
   const V=(x,z)=>[x,vergeLevel(x,z),z];
   for(let x=begin;x<end;x+=.5)for(let j=0;j<6;j++){
      const a=back+(curb-back)*j/6,b=back+(curb-back)*(j+1)/6;
      face([V(x,a),V(x,b),V(x+.5,b),V(x+.5,a)],'#c2c993','草甸',[[x/5,a/5],[x/5,b/5],[(x+.5)/5,b/5],[(x+.5)/5,a/5]]);
   }
   // The gate panorama, viewed east, shows straight beams. The vaulted
   // bridge is to the west on the perpendicular crossing.
   F.b(0,h-.323,0,82.61,.576,2*hw+.077,stone);
   for(let i of [-1,0,1])for(let j=-4;j<=4;j++){
     const z=j*4.594,x=-.91*z+i*21.96;
     F.b(x,h*.41,z,1.27,h*.81,4.608,grey,-.739);
     F.b(x,h-.668,z,1.847,.346,5.807,stone,-.739)
   }
   return
 }
 for(const k of sides){
   function arch(z,angle,lift=0){
     let x=k*(w+.477)+(w+lift)*cos(angle),y=.135+(h-.974+lift)*sin(angle);
     return F.p(x,y,z)
   }
   for(let i=0;i<32;i++){
     let t=i*PI/32,b=(i+1)*PI/32;
     face([arch(hw,t),arch(-hw,t),arch(-hw,b),arch(hw,b)],'#655f58');
     for(let s of sides){
       let z=s*hw;
       let top=t=>{let p=arch(z,t);p[1]=h-.305;return p};
       face([arch(z,t),arch(z,b),top(b),top(t)],grey,null,null,s>0);
       let mark=z+.083*s;
       face([arch(mark,t),arch(mark,b-.002),arch(mark,b-.002,.325),arch(mark,t,.325)],i%2?stone:rim,null,null,s>0)
     }
   }
 }
 for(let i of [-1,0,1])for(let s of sides){
    F.b(i*2*(w+.485),h*.48,s*(hw-.45),1.11,h,.922,stone)
 }
}
export function riverfront(data,block){
 group('南门水岸／前湾港路东侧平桥与西侧双拱桥');
 const water=data.waters.find(v=>v.id===510567744);
 keepClear(data,[[121.5,36.515,154,47],[-79.4,111,33,57]]);
 for(let q of bridges)deck(data,block,q,q===bridges[0]);
 group('南门水岸／沿河林带与石护坡');
 const F=frame(0,0);
 const plant=(x,z,i)=>{
   if(bridges.some(q=>{
     const a=x-q.x,b=z-q.z,u=a*cos(q.a)-b*sin(q.a),v=b*cos(q.a)+a*sin(q.a);
     return u>=q.start-3&&u<=q.end+3&&Math.abs(v)<q.w*.5+2.96
   }))return;
   if(inside(x,z,water.p)||!data.boundary.every((a,j)=>dist(x,z,a,data.boundary[(j+1)%data.boundary.length])>1.84))return;
   F.instance(i%5===3?'proto_treeWillow':'proto_tree'+i%7,x,.02,z,.7+.32*R(),i*1.47,.863+R()*.29);
   for(let j=-1;j<=1;j++)F.instance('proto_bush'+(i+2*j+4)%4,x+j*1.331,.048,z+.63*R(),.612+R()*.32,R()*4,.668)
 };
 for(let i=0;i<23;i++){
   const x=62-6.81*i,z=70.05+(73.09-x)*.2815;
   plant(x,z+13.48+1.6*R(),i);
   if(i>4)plant(x,z-13.37-R(),i+7);
   for(let s of sides){
     let k=z+s*(10.481+.788*R());
     for(let j=0;j<5;j++){
        const a=x+j*1.283;
        F.disc(a,.085,k-j*.358,.459+R()*.484,.627+R()*.613,.363+R()*.358,j%3?grey:'#8e8171',6)
     }
   }
 }
 for(let j=0;j<25;j++){
   let x=162.31+7.294*j;
   plant(x,14.794-.031*(x-162)+R()*.319,j+2);
   plant(x,-20.61-.025*(x-162)+R()*.239,j);
 }
 // In the panorama looking south from the gate, a narrow garden separates
 // the red high-rise street from the channel. Leave access at the bridge.
 const bank=(x,d)=>[x,70.05+(73.09-x)*.2815+d];
 const walk=Array.from({length:26},(_,i)=>bank(-62.834+i*5.027,18.411+1.82*sin(i*.357)));
 F.line(walk,3.942,.081,'#afa79a','石板',4.011);
 F.line(walk,3.548,.091,'#dfc5ae','人行道 · 透水砖',3.389);
 for(let i=0;i<43;i++){
   let u=-63.138+i*2.987;
   for(let s of sides){
     const [a,b]=bank(u+.246*R(),s*(12.254+.5*R()));
     if(s===1||a< -60||a> -37)F.instance(i%3===1?'proto_winePom':'proto_greenPom',a,.186,b,1.214+R()*.48,R()*5,.763+R()*.716);
   }
   if(i%2===0){
     const [a,b]=bank(u+1.315,23.293+.619*R());
     F.instance(i%4===2?'proto_treePlane0':'proto_treePoplar',a,.059,b,1.033+R()*.19,5*R(),1.211+R()*.269)
   }
   if(i<39||i>40){
     const [a,b]=bank(u+1.568,-16.196-.93*R());
     F.instance('proto_bush2',a,.036,b,1.333,R()*5,.939)
   }
 }
 // Low lanterns at the corners. Keep the clear passage in the middle.
 for(let u of [76.4,157.9])for(let z of [16.875,55.873]){
   F.disc(u,7.216,z,.062,.167,7.07,steel,8);
   F.b(u,10.722,z,.737,.154,.436,steel);F.b(u,10.608,z,.61,.068,.346,white)
 }
}
