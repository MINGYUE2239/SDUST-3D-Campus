// Nadir plate O, Houqin 2450 / frame six. Curbs are sampled in metres
// from a back-projection. Keep the continuous east-west route open.
import {PI,group,sin,cos,face} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
export function squareBeds(data){
 const edge=(u,v,r,start,end,n=5)=>Array.from({length:n+1},(_,j)=>{
   const a=start+(end-start)*j/n;
   return [u+r*cos(a),v+r*sin(a)].map(x=>+x.toFixed(3))
 });
 for(let g of data.greens){
   const west=g.c[0]<0,side=west?-1:1;
   let p;
   if([1318451163,1318451164].includes(g.id)){
     p=[[54.43,-104.28],[34.14,-104.28],[34.14,-117.65],
        ...edge(25.11,-117.65,9.03,0,-PI/2),
        [10.448,-126.68],[10.448,-139.041],
        ...edge(8.869,-148.357,9.466,1.403,0),
        [18.335,-154.39],[36.354,-154.39],
        ...edge(41.371,-149.582,6.609,3.884,PI/2,6),
        [54.43,-142.973]]
   }else if([1318451156,1318451162].includes(g.id)){
     p=[[18.311,-170.443],[18.311,-174.912],
        ...edge(10.531,-174.912,7.78,0,-PI/2),
        [10.531,-184.235],[26.027,-184.235],[28.573,-187.175],
        [28.573,-196.988],[39.162,-196.988],[39.162,-197.197],[51.412,-197.197],
        [51.412,-179.251],[43.044,-179.251],
        ...edge(43.044,-172.277,6.974,-PI/2,-PI,6),
        [36.07,-170.443]]
   }else if([1463010694,1463010695].includes(g.id)){
     p=[[7.356,-119.176],[25.016,-119.176],[25.016,-100.944],
        ...edge(0,-93.64,19.282,-.389,-1.176,8)]
   }else if([1463010696,1463010697].includes(g.id)){
     p=[[7.356,-68.127],[25.016,-68.127],[25.016,-86.338],
        ...edge(0,-93.64,19.282,.389,1.176,8)]
   }
   if(p){
     g.p=p.map(([x,z])=>[side*x,z]);
     g.c=[0,1].map(j=>+(g.p.reduce((m,v)=>m+v[j],0)/p.length).toFixed(2))
   }
 }
}
export function centralIslands(F){
 // Two opposing garden vestibules at the ends of the path.
 for(let s of [-1,1]){
   const p=[[49.745,-153.344],[49.745,-165.786]];
   for(let i=0;i<=10;i++)p.push([46.348-3.338*sin(PI*i/10),-159.565-6.221*cos(PI*i/10)]);
   const pts=p.map(([x,z])=>[s*x,z]);
   F.poly(pts,.089,'#859848','草甸',4.083);
   F.line([...pts,pts[0]],.213,.102,'#d8cfba');
   for(let j=-3;j<=3;j++){
     F.instance('proto_bush1',s*(46.352+.073*j*j),.073,-159.514+j*1.519,1.164,j*.941,1.236);
     F.instance('proto_greenPom',s*(44.655+.178*j*j),.075,-159.419+j*1.51,.9,j*.893,.9)
   }
   // Widen the screen-side bed around the bases. Leave the transverse
   // walk to the bronze vessels clear on both sides.
   for(let j=0;j<8;j++){
     const x=s*(11.781+j*1.758),z=-175.91-(j>4?2.613:0);
     if(j>=4)F.instance('proto_bush2',x,.067,z,1.313,j*.769);
     F.instance('proto_winePom',x,.066,-183.307,.831,j*.956,.79)
   }
 }
}
export function pondFlowers(data){
 // The floating leaves and three flower colours correspond to the close-ups
 // in 墨水荷香 (Houqin 2446), not the upright lotus used in other water bodies.
 const R=seeded(2446250),F=frame(0,0),tones=[['#69883a','#749847','#557330'],['#7a3e37','#683b34','#6b5530']];
 for(let k=0;k<2;k++){
   group('proto_lilyPads'+k);
   for(let t=0;t<8;t++){
     const l=t*2.397,r=.193*Math.sqrt(t),x=r*cos(l),z=r*sin(l),h=R()*.016,off=PI*R()*2;
     const a=(.112+R()*.074),bright=tones[k][t%3];
     let prev;
     for(let i=0;i<=14;i++){
       const u=i/14*5.975+off,scale=a*(.963+R()*.097);
       const p=[x+scale*cos(u),h+R()*.012+.009,z+scale*.898*sin(u)];
       if(i)face([[x,h,z],p,prev],bright,null,null,false,[.79,1.186,1.134]);
       prev=p
     }
   }
 }
 for(let c=0;c<3;c++){
   group('proto_lilyBloom'+c);
   const colors=[['#fff7fb','#d6d6f8'],['#ef6ca3','#ffb9d7'],['#ba1744','#f14771']][c];
   F.disc(0,.037,0,.014,.008,.078,'#927045',5);
   for(let i=0;i<21;i++){
      const u=i*2.399963,v=F.sub(0,0,u),s=i/21,h=.067+s*.036;
      const w=.031-s*.012,r=.115-s*.077;
      const a=v.p(0,.039,.008),b=v.p(-w,h,r*.582),d=v.p(w,h,r*.582),e=v.p(0,h+.055+s*.022,r);
      face([a,b,e,d],colors[i%2],null,null,false,[.51,.828,1.18,.899]);
   }
   F.disc(0,.118,0,.025,.023,.048,'#f7c73d',8)
 }
 group('墨水河／双排睡莲');
 const rear=[[-36.457,-230.309],[-11.948,-229.142],[11.574,-229.375],[36.882,-230.071]];
 const front=[-43.304,-30.814,-18.328,-6.327,6.133,18.114,30.073,42.942].map(x=>[x,-220.021-.182*cos(x*.195)]);
 data.lilyBeds=[...front,...rear];
 for(const [i,[x,z]] of data.lilyBeds.entries()){
   const G=F.sub(x,z,i*.798);
   for(let k=0;k<23;k++){
      const r=k===0?0:Math.sqrt(k/22)*2.055,a=k*2.399963;
      const u=r*cos(a),v=r*sin(a),scale=.654+.389*R();
      G.instance('proto_lilyPads'+(i%4===1||R()>.712?1:0),u,.076+.018*R(),v,scale,R()*6.281);
      if(k===0||R()>.738)G.instance('proto_lilyBloom'+((k+i)%3),u+.054,.083,v+.093,.927+R()*.372,R()*6.283)
   }
 }
}
