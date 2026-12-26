// A sparse, metre-scaled height field for hard surfaces between the special
// stairs, terraces and bridge decks. Decoding is lazy to keep initial load low.
export const unit=.4,width=48;
export const tileId=(x,z)=>(z+128)*512+(x+192);
const cache=new WeakMap();
function tile(m,bag,a,b){
 const k=tileId(a,b);
 if(bag.has(k))return bag.get(k);
 const encoded=m[k];
 if(!encoded){bag.set(k,null);return null}
 const s=atob(encoded),values=new Uint8Array(width*width);
 let p=0;
 for(let i=0;i<s.length;i+=2){
   const n=s.charCodeAt(i),h=s.charCodeAt(i+1);
   if(h)values.fill(h,p,p+n);p+=n
 }
 if(p!==values.length)throw Error('铺装高度数据损坏');
 bag.set(k,values);return values
}
// Tensor-product cubic B-splines damp small kerb and paint ridges at the
// scale of a human stride. Each sample is in units of 1.5 millimetres.
const weights=t=>[(1-t)**3/6,(4-6*t*t+3*t*t*t)/6,(1+3*t+3*t*t-3*t*t*t)/6,t*t*t/6];
export function pavingHeight(data,x,z){
 const m=data.paving;
 if(!m||x< -1850||x>1240||z< -1050||z>425)return 0;
 let bag=cache.get(m);
 if(!bag)cache.set(m,bag=new Map());
 const u=x/unit,v=z/unit,l=Math.floor(u),t=Math.floor(v);
 const bx=Math.floor((l-1)/width),bz=Math.floor((t-1)/width);
 const i=l-1-bx*width,j=t-1-bz*width;
 let first=tile(m,bag,bx,bz);
 if(!first&&i<=width-4&&j<=width-4)return 0;
 const a=weights(u-l),b=weights(v-t);
 let sum=0;
 for(let k=0;k<4;k++){
   let y=j+k,off=y%width*width,row=0;
   let src=y<width?first:tile(m,bag,bx,bz+1);
   for(let s=0;s<4;s++){
     if(s+i===width)src=tile(m,bag,bx+1,bz+(y>=width?1:0));
     if(src)row+=src[off+(i+s)%width]*a[s]
   }
   sum+=row*b[k]
 }
 return sum*.0015
}
