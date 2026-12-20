// Local construction frames. +u is the front elevation's right, +v points out of it.
// Lengths in metres. Keep all survey-specific randomness separate from tree placement.
import {PI,cos,sin,box,glass,sign,cyl,rod,rect,face,texture,bytes,poly,line,instantiate,tone} from './mesh.mjs';
export const sides=[-1,1];
export function seeded(n=10568){return ()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296)}
export const rnd=seeded();
export function frame(x,z,a=0,block=()=>{},altitude=0){
 const c=cos(a),s=sin(a),p=(u,y,v)=>[x+c*u+s*v,y+altitude,z-s*u+c*v],xz=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
 const draw=(fn)=>(u,y,v,w,h,d,color,turn=0)=>fn(...p(u,y,v),w,h,d,color,a+turn);
 return {x,z,a,p,xz,b:draw(box),g:draw(glass),
  sub:(u,v,turn=0)=>frame(...xz(u,v),a+turn,block,altitude),
  block:(u,v,w,d,turn=0)=>block(...xz(u,v),w,d,a+turn),
  disc:(u,y,v,r,t,h,col,n=16)=>cyl(...p(u,y,v),r,t,h,col,n),
  link:(v1,v2,...k)=>rod(p(...v1),p(...v2),...k),
  sign:(t,u,y,v,w,h,col,bg='transparent',turn=0)=>sign(t,...p(u,y,v),w,h,col,bg,a+turn),
  paving:(u,v,w,d,y,col,tex,scale=6,turn=0)=>rect(...xz(u,v),w,d,y+altitude,col,tex,scale,a+turn),
  line:(pairs,w,y,...k)=>line(pairs.map(uv=>xz(...uv)),w,y+altitude,...k),
  poly:(pairs,y,col,tex,sc=6)=>poly(pairs.map(uv=>xz(...uv)),y+altitude,col,[],tex,sc),
  instance:(n,u,y,v,k=1,turn=0,sy=k)=>instantiate(n,...p(u,y,v),k,a+turn,sy),
  plane:(u,y,v,w,h,tex,col='#ffffff',U=1,V=1,shade=[.88,.88,1,1],u0=0,v0=0)=>{
    const l=u-w/2,r=u+w/2,b=y-h/2,t=y+h/2;
    face([p(l,b,v),p(r,b,v),p(r,t,v),p(l,t,v)],col,tex,[[u0,v0+V],[u0+U,v0+V],[u0+U,v0],[u0,v0]],false,shade);
  }
 };
}
export const granite='樱花红石岛板',sand='浅金麻石板',marble='青白石',redBrick='J1 烧结砖';
export function localFinishes(){
 const random=seeded(904851);
 for(const [key,base,seam,rows,cols] of [[granite,'#c59c88','#926957',5,4],[sand,'#e3d4b9','#9c8a72',5,4],[marble,'#d4d2ca','#958f84',6,3]]){
  texture(key,512,512,(g,w,h)=>{
   g.fillStyle=seam;g.fillRect(0,0,w,h);
   let u=w/cols,v=h/rows;
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    g.fillStyle=base;g.fillRect(i*u+.7,j*v+.7,u-1.1,v-1.1);
    g.fillStyle=random()>.43?'#4629170a':'#fff4da10';g.fillRect(i*u+1,j*v+1,u-2,v-2);
    g.fillStyle='#ffffee72';g.fillRect(i*u+.7,j*v+.75,u-1.3,1);
    g.fillStyle='#2d201b39';g.fillRect(i*u+.8,(j+1)*v-1.6,u-2,.8);
   }
   for(let i=0;i<56800;i++){
    g.fillStyle=['#190e0822','#270a0012','#fff8e637','#63413718'][i%4];g.fillRect(random()*w,random()*h,.4+random()*1.7,.3+random()*1.5);
   }
  });
 }
 for(const [k,col] of [['天光窗','#546777'],['暗铜窗','#4c504d'],['银边窗','#557080'],['砖楼窗','#596470']]){
  texture(k,512,384,(g,w,h)=>{
   const fill=(x,y,b,d,c)=>{g.fillStyle=c;g.fillRect(x,y,b,d)};
   const warm=k==='暗铜窗',light=k==='银边窗',bronze=warm?'#433c34':light?'#c2c9c9':'#313a42',n=k==='天光窗'?3:k==='砖楼窗'?4:2;
   fill(0,0,w,h,bronze);
   for(let i=0;i<n;i++){
    let x=i*(w-7)/n+7,d=(w-7)/n-7,grad=g.createLinearGradient(0,0,18,h);
    for(const [y,c] of [[0,'#202930'],[.14,col],[.43,warm?'#676659':'#768793'],[.75,warm?'#3a3c35':'#3c4c58'],[1,'#263133']])grad.addColorStop(y,c);
    fill(x,6,d,h-13,grad);
    if(i%2)fill(x,6,d,h-13,'#1a334034');
    if(k==='砖楼窗'&&i===1)for(let j=0;j<d;j+=7)fill(x+j,97,6.8,279,j%2?'#c4bfb977':'#918b8173');
    fill(x,6,4,h-12,'#eeffff48');fill(x,6,d,14,'#0f202043');fill(x+1,88,d,9,bronze);
    fill(x+1,95,d,1.5,'#bdd7de76');
    if(light||warm){fill(x+1,298,d,8,bronze);fill(x+1,305,d,1,'#c7d6d990')}
   }
   fill(0,0,w,5,'#131b21');fill(0,h-5,w,4,'#bac2bd');
  })
 }
}
// Give a simple volume a continuous, metrically tiled stone or brick skin.
export function clad(F,x,y,z,w,h,d,tex=granite,col='#fff',tile=3.6,ends=true){
 const tint=tex===sand?'#d9c9b0':tex===granite?'#b38d79':tex===redBrick?'#984f40':'#c4c3bb';
 F.b(x,y,z,w,h,d,tint);
 for(const j of sides){
  F.sub(x,z+j*d*.5,j===1?0:PI).plane(0,y,.008,w,h,tex,col,w/tile,h/tile);
  if(ends)F.sub(x+j*w*.5,z,j*PI/2).plane(0,y,.008,d,h,tex,col,d/tile,h/tile);
 }
}
export function glazing(F,x,y,z,w,h,n,metal='#455058',tex='银边窗',depth=.18){
 const m=w/n;
 F.plane(x,y,z,w,h,tex,'#ffffff',n);
 for(let i=0;i<=n;i++)F.b(x-w/2+i*m,y,z+.014,.069,h,depth,metal);
 for(let j of sides)F.b(x,y+j*h*.5,z+.021,w+.078,.084,depth+.021,metal);
}
export function doors(F,u,v,w,h,n,y=.18,metal='#687374'){
 const st=w/n;
 F.g(u,y+h*.5,v,w,h,.11,'#243843');
 for(let j=0;j<=n;j++)F.b(u-w*.5+st*j,y+h*.5,v+.09,.096,h,.146,metal);
 for(let j of [0,.15,h*.77,h])F.b(u,y+j,v+.09,w,.081,.137,metal);
 for(let i=1;i<n;i+=2)for(let j of sides){
  let x=u-w/2+st*i+j*.13;
  F.link([x,y+.79,v+.253],[x,y+1.56,v+.253],.021,'#bdbfb8');
  for(const h of [.85,1.5])F.link([x,y+h,v+.18],[x,y+h,v+.253],.017,'#a6a597')
 }
}
// A raised plaque with brush lettering, reusable irrespective of the facade's direction.
export function inscription(F,t,u,y,v,w,h,c='#ad2b24',vertical=false,font='STXingkai'){
 const key='标识_刻字_'+t+c+font;
 if(!bytes.has(key)){
  const s=168,sz=Math.min(2048,s*t.length);
  texture(key,vertical?s:sz,vertical?sz:s,(g,W,H)=>{
    g.textAlign='center';g.textBaseline='middle';g.font='143px "'+font+'","STKaiti","KaiTi"';
    let d=(vertical?H:W)/t.length;
    for(let i=0;i<t.length;i++){
      let x=vertical?W/2:(i+.5)*d,b=vertical?(i+.5)*d:H/2;
      g.fillStyle='#522516';g.fillText(t[i],x+1.8,b+2.1,d*.98);g.fillStyle=c;g.fillText(t[i],x,b,d*.98)
    }
  },true)
 }
 F.plane(u,y,v,w,h,key,'#ffffff',1,1,[1,1,1,1])
}
export function footprint(data,name,p,holes=[],levels=1,source='photo'){
 let c=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0]);
 const b={id:'sdust-'+data.buildings.length,p,c,holes,tags:{name,building:'university','building:levels':String(levels)},source,approx:true,manual:true};
 data.buildings.push(b);return b
}
export function rectangle(F,u,v,w,d){
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>F.xz(u+i*w/2,v+j*d/2))
}
export function keepClear(data,pairs,margin=0){
 (data.noTrees??=[]).push(...pairs.map(([x,z,w,d])=>[x,z,w*.5+margin,d*.5+margin]));
}
export function reservePlants(data){
 const patches=data.noTrees||[];
 for(let i=data.instances.length-1;i>=0;i--){
  const [n,x,,z]=data.instances[i];
  if((n.startsWith('proto_tree')||n.startsWith('proto_bush')||n==='proto_lamp')&&patches.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d))data.instances.splice(i,1)
 }
 delete data.noTrees;
}
