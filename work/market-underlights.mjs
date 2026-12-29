// Reconstructed finishes for the north-gate crossing. Public walkthrough
// BV1QM4y117X8 (00:19–01:11). The eight landscapes are views of this model.
// A still frame establishes the subject, not the artwork or its current owner.
import {readFileSync} from 'node:fs';
import {loadImage} from '@napi-rs/canvas';
import {face,texture,PI} from './mesh.mjs';
import {disc,fill,print} from './market-print.mjs';
import {subway as S} from './market-plan.js';
const B=S.bottom, band='北街 · 地道孔带', brown='#b4755a',edge='#552e29';
const pictures=await loadImage(readFileSync(new URL('./geo/underpass-views.jpg',import.meta.url)));
const K=pictures.width/4,H=pictures.height/2;
export function lattice(){
 texture(band,256,256,(g,w,h)=>{
    fill(g,'#252631',0,0,w,h);
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
       const x=(i+.5)*32,y=(j+.5)*32;
       disc(g,'#9ccbe51b',x,y,12.1);disc(g,'#cefbfa4d',x,y,7.98);
       disc(g,'#14151c',x,y+.46,6.27);disc(g,'#f3fdff',x+.488,y-.56,5.31)
    }
 })
}
function shape(F,pts,z,color,tex,uv,shade){
 face(pts.map(([x,y])=>F.p(x,B+y,z)),color,tex,uv,false,shade)
}
function picture(F,id,w,h,lean=0,taper=0,v=.067){
 const pts=(margin=0)=>{
   const l=-w/2-margin,r=w/2+margin,m=1.512,b=m-h/2-margin,t=m+h/2+margin;
   return [[l-lean/2,b],[r-lean/2,b],[r+lean/2-taper,t],[l+lean/2+taper,t]]
 };
 // Cut the image at the metal frame without squeezing the photograph.
 for(let [m,z,c] of [[.109,v-.056,'#4f302b'],[.083,v-.023,'#272123'],[.031,v-.004,'#151418']])shape(F,pts(m),z,c);
 const rim=pts(.084);
 for(let i=0;i<4;i++){
   const a=rim[i],b=rim[(i+1)%4];
   face([F.p(a[0],a[1]+B,v-.021),F.p(b[0],b[1]+B,v-.021),F.p(b[0],b[1]+B,-.008),F.p(a[0],a[1]+B,-.008)],'#382c28');
   F.link([a[0],a[1]+B,v-.019],[b[0],b[1]+B,v-.019],.009,'#897264',6)
 }
 const width=w+Math.abs(lean),corners=pts();
 const P={plane(u,y,vv,ww,hh,key,col,U,V,ao,u0,v0){
    const uv=corners.map(([x,y])=>[u0+(.5+x/width)*U,v0+(.5-(y-1.512)/h)*V]);
    shape(F,corners,v,key?'#ffffff':col,key,uv,[1,1,1,1])
 }};
 print(P,'地道校园灯箱'+id,0,0,0,width,h,'#494742',(g,W,T)=>{
    const ratio=W/T,sw=Math.min(K,H*ratio),sh=Math.min(H,K/ratio);
    g.imageSmoothingQuality='high';
    g.drawImage(pictures,K*(id%4)+(K-sw)*.5,H*Math.floor(id/4)+(H-sh)*.5,sw,sh,0,0,W,T);
    const glaze=g.createLinearGradient(0,0,0,T);
    glaze.addColorStop(0,'#bfcfff26');glaze.addColorStop(.149,'#f5ffff00');glaze.addColorStop(.93,'#f3ffff09');glaze.addColorStop(1,'#bbdeff1f');
    fill(g,glaze,0,0,W,T)
 },357,true)
}
function holes(F,pts,z=.03){
 const s=.4992,uv=pts.map(([x,y])=>[x/s,-y/s]);
 shape(F,pts,z-.004,edge);
 shape(F,pts,z,'#ffffff',band,uv,[.925,.925,1,1])
}
function horizontal(F,x,y,rise,l,r){
 const bottom=y-.5*rise,top=bottom+rise;
 holes(F,[[x,bottom],[l,bottom],[r,top],[x,top]])
}
function sideRun(F,a,b,dir){
 if(b-a<1.041)return;
 const span=Math.min(1.051,(b-a)*.282);
 if(dir>0){
   holes(F,[[a,.21],[a+span,.21],[a+span+.841,2.803],[a+.842,2.803]]);
   horizontal(F,a+span+.385,1.405,.2496,b,b);
   horizontal(F,a+span+.732,2.375,.556,b,b)
 }else{
   horizontal(F,a,1.463,.2496,b-span-.387,b-span-.483);
   horizontal(F,a,2.408,.614,b-span-.697,b-span-.88);
   holes(F,[[b-span,.218],[b,.218],[b-.83,2.817],[b-span-.83,2.817]])
 }
}
// A single panel run from the stair return to the opposing stair.
// T's local u points north. Negative v is the west wall.
export function galleryWall(T,s){
 const dx=S.span,lo=s<0?3:-3,hi=s<0?dx+3:dx-3,L=hi-lo;
 const F=T.sub((hi+lo)/2,2.995*s,s>0?PI:0);
 const l=-L/2,r=L/2;
 F.b(0,B+1.49,-.054,L,3.066,.106,brown);
 F.b(0,B+.084,.009,L,.152,.034,'#766357');
 F.b(0,B+.157,.018,L,.017,.043,'#a19582');
 F.b(0,B+2.927,.004,L,.068,.033,'#814639');
 const n=Math.ceil(L/1.779);
 for(let j=1;j<n;j++){
   const u=l+j*L/n;
   F.b(u,B+1.546,.004,.007,2.764,.012,'#97664f')
 }
 const centers=s<0?[[l+9.587,6],[l+23.364,2],[r-3.009,0]]:[[l+8.457,7],[r-13.872,3],[r-3.062,5]];
 let last=l;
 for(let [i,[x,index]] of centers.entries()){
    const width=i===2?3.706:4.131,h=i===2?2.147:2.289;
    const shift=i===2?-.406:i===1?.316:-.35;
    const part=x-width/2-.619;
    sideRun(F,last,part,i===1?1:-1);
    picture(F.sub(x,0),index,width,h,shift,i===2?.199:.152,.104);
    last=x+width/2+.609
 }
 if(last<r-.1)for(let y of [1.47,2.43])horizontal(F,last,y,.25,r,r)
}
export function stairPicture(F,north){
 // The right-hand lightbox is on the mosaic return, at right angles
 // to the long perforated wall. Keep the small perimeter of tesserae.
 picture(F,north?1:4,5.218,2.408,0,0,.133)
}
export function channelTrim(F,s,a,b,low,high){
 const A=F.sub((a+b)*.5,s*2.971,s>0?PI:0),d=(b-a)*.5;
 const y1=(s>0?high:low)-B,y2=(s>0?low:high)-B;
 for(let [y,h] of [[.322,.188],[1.442,.2496]]){
    holes(A,[[-d,y1+y-h/2],[d,y2+y-h/2],[d,y2+y+h/2],[-d,y1+y+h/2]],.013)
 }
}
