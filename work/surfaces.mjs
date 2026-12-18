import {texture} from './mesh.mjs';
let s=3951;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
function grain(g,w,h,amount,freckles=0){
 const im=g.getImageData(0,0,w,h),p=im.data;
 for(let i=0;i<p.length;i+=4){
  let n=amount*(rand()-.5)+(rand()<freckles?(.5-rand())*84:0);
  p[i]+=n;p[i+1]+=n;p[i+2]+=n
 }
 g.putImageData(im,0,0)
}
export function finishing(){
 texture('石板',1024,1024,(g,w,h)=>{
   g.fillStyle='#96938d';g.fillRect(0,0,w,h);
   for(let j=0;j<12;j++)for(let i=0;i<8;i++){
    let l=Math.round(187+rand()*19)+(j===0?-13:0),x=i*128,y=j*1024/12;
    g.fillStyle='rgb('+l+','+(l-1)+','+(l-4)+')';g.fillRect(x+1,y+1,126.7,84.3);
    g.fillStyle='#ffffff33';g.fillRect(x+1,y+1,127,1);g.fillRect(x+1,y+1,1,84);
    for(let k=0;k<130;k++){
     g.fillStyle=rand()>.5?'#161b2321':'#fff3e930';g.fillRect(x+rand()*126,y+rand()*84,1+rand()*2.7,1+rand())
    }
   }
   grain(g,w,h,18,.04)
 });
 texture('草甸',768,768,(g,w,h)=>{
   g.fillStyle='#e3e3dc';g.fillRect(0,0,w,h);
   for(let i=0;i<2300;i++){
     let x=rand()*w,y=rand()*h;
     g.fillStyle=rand()>.47?'#fff6bc12':'#4e613b0c';g.beginPath();g.arc(x,y,rand()*31+4,0,6.29);g.fill()
   }
   for(let i=0;i<96000;i++){
    let x=rand()*w,y=rand()*h,m=rand();
    g.strokeStyle=m>.58?'#fff8c657':m>.23?'#2f493859':'#a4924b66';g.lineWidth=rand()*1.5+.38;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+(rand()-.5)*7,y+rand()*7);g.stroke()
   }grain(g,w,h,27,.03)
 });
 texture('沥青',512,512,(g,w,h)=>{
  g.fillStyle='#edecee';g.fillRect(0,0,w,h);grain(g,w,h,43,.21);
  for(let i=0;i<1800;i++){g.fillStyle='#534d5442';g.fillRect(rand()*512,rand()*512,rand()*3,1+rand())}
 });
 texture('湖水',512,512,(g,w,h)=>{
   g.fillStyle='#428182';g.fillRect(0,0,w,h);
   for(let i=0;i<4160;i++){
     let x=rand()*512,y=rand()*512;g.lineWidth=.4+rand()*1.3;g.strokeStyle=rand()>.63?'#e7ffff4a':'#19475145';
     g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+rand()*14,y+rand()*3,x+rand()*27,y);g.stroke()
   }
 })
}
