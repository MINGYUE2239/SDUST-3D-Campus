// Visible face of a ceiling is below its structural slab. The cutouts and
// luminaires follow each photographed area, all in local metres.
import {westWell,westService} from './hall-section.js';
import {texture,bytes} from './mesh.mjs';
import {box,instance,plane,cylinder,metal,soffit,lamp,flat,alum,marble,white,PI,H,sides} from './hall-kit.mjs';
const pattern='图书馆 · 弧纹穿孔铝板';
function holes(){
 if(bytes.has(pattern))return;
 texture(pattern,768,768,(g,w,h)=>{
   g.fillStyle='#f5f4f2';g.fillRect(0,0,w,h);
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
     const x=i*w/4,z=j*h/4;
     g.strokeStyle='#b7b4b3';g.lineWidth=1.13;g.strokeRect(x,z,w/4,h/4);
     g.fillStyle='#383b41';
     for(let row=0;row<20;row++)for(let col=0;col<20;col++){
       let u=(col+.5)*9.6,v=(row+.5)*9.6;
       const d=Math.hypot(u-(i%2?192:0),v-(j%2?192:0));
       const r=1.31+1.632*(.5+.5*Math.cos(d*.07855))+.419*Math.cos((u-v)*.0327249);
       g.beginPath();g.arc(x+u,z+v,Math.max(.69,r),0,2*PI);g.fill()
     }
   }
 })
}
export function ripple(x,z,y,w,d){
 holes();box(x,y+.044,z,w,.076,d,'#dedcd9',soffit);
 plane(x,y,z,w,d,white,flat,true,pattern,3.2)
}
export function linear(x,z,y,length=1.22,width=.09,turn=0){
 const tag='recess'+length+'x'+width;
 instance(tag,x,y,z,turn,()=>{
   box(0,.019,0,width+.032,.048,length+.032,'#a7a9a6',metal);
   plane(0,-.007,0,width,length,'#fffffd',lamp,true);
   for(let k of sides)box(k*(width*.5+.008),-.005,0,.009,.008,length+.026,'#e6e4de',metal)
 })
}
export function airslot(x,z,y,turn=0,width=.229,len=.946){
 instance('slot'+width+'x'+len,x,y,z,turn,()=>{
    box(0,.01,0,width+.035,.031,len+.028,'#f3eee9');
    plane(0,-.008,0,width,len,'#414044',flat,true);
    for(let i=0;i<7;i++){
      const u=(i-3)*width/7;
      box(u,-.013,0,.007,.011,len-.013,'#93928f',metal)
    }
    for(let v of sides)for(let i=0;i<3;i++)box(0,-.015,v*len*(.27+i*.087),width,.016,.012,'#797778',metal);
    box(0,-.019,0,width,.013,.009,alum,metal)
 })
}
export function pin(x,z,y,k=1){
 instance('downlight',x,y,z,0,()=>{
   cylinder(0,.006,0,.063,.022,'#c3bfb7',16,metal);
   cylinder(0,-.008,0,.052,.011,'#797575',14,metal);
   cylinder(0,-.014,0,.043,.005,'#ffffef',14,lamp)
 },k)
}
export function disc(x,z,y,turn=0){
 instance('smoke',x,y,z,turn,()=>{
   cylinder(0,-.012,0,.064,.026,'#d7d6d1',12);
   cylinder(0,-.028,0,.055,.013,'#ebeae5',12,flat,.048);
   cylinder(0,-.043,0,.032,.014,'#e1ded7',10);
   box(0,-.042,.033,.006,.006,.004,'#9c322e')
 })
}
export function grille(x,z,y,angle=0){
 instance('centralAir',x,y,z,angle,()=>{
   box(0,.013,0,.414,.05,.626,'#cecdc8',metal);
   plane(0,-.014,0,.347,.54,'#3b3f41',flat,true);
   for(let i=0;i<5;i++)for(let s of sides){
     box(s*(.177-.031*i),-.016-.006*i,0,.012,.027,.541-.062*i,'#e0dfdb');
     box(0,-.017-.006*i,s*(.269-.031*i),.352-.062*i,.027,.012,'#e2e0db')
   }
   box(0,-.018,0,.066,.023,.264,'#d1d0cd')
 })
}
export function westLid(){
 // Low ceiling over the readers and the door to the service lobby.
 // The full-height opening is alongside it, south of the line of lights.
 box(-62.87,3.861,-3.565,12.14,.211,8.53,'#f1eee9',flat);
 // Close both returns against the service wall and the timber stair.
 for(const [a,b] of [[westService.wall,-7.83],[.7,westWell.north]]){
   const z=(a+b)/2;
   box((westWell.start-68.94)/2,3.861,z,westWell.start+68.94,.211,b-a,'#f1eee9',flat);
   for(let x of [-66.825,-63.812,-60.838])disc(x,z,3.747)
 }
 for(let z of [-5.607,-1.73])for(let x of [-64.482,-62.655])linear(x,z,3.748,1.812,.177,H);
 airslot(-61.253,-4.922,3.734,H,.434,1.614);
 for(let z of [-7.248,-.068])for(let x of [-63.812,-60.838,-57.824])disc(x,z,3.747);
 for(let z of [-3.258,-.646])airslot(-62.104,z,3.741,0,.131,.236);
}
export function southLid(){
 const y=3.504;
 ripple(0,-2.67,y,36.478,6.491);
 for(const s of sides){
   const x=s*9.39;
   box(x,(y+4.32)/2,.566,17.696,4.32-y,.182,'#e6dfd1','米黄石材');
   box(x,y-.023,.544,17.718,.052,.164,'#acaba4',metal);
   box(x,y-.049,.511,17.716,.012,.093,'#615f5b',metal);
   box(x,y+.058,.687,17.736,.081,.116,'#d7d3cd');
   for(let i=0;i<9;i++){
     const u=s*(1.813+i*1.932);
     if(i%3===0){
       box(u,4.09,.665,.433,.236,.035,'#9a9b99',metal);
       for(let k=-7;k<=7;k++)box(u+.025*k,4.09,.691,.009,.203,.018,'#c9c9c6',metal)
     }
   }
   for(let i=0;i<8;i++){
     const u=s*(1.747+i*2.141);
     if(i%2===0){linear(u,-.86,y-.014,1.07,.293);linear(u,-3.14,y-.016,1.354,.219,H)}
     else{linear(u,-3.14,y-.016,1.354,.219,H);airslot(u,-1.637,y-.005)}
     if(i%3===0)disc(u+.442,-1.177,y);
     linear(u,-5.216,y-.018,1.336,.131,H);
   }
   for(let z of [-7.782,-10.11]){
     for(let i=0;i<5;i++)linear(s*(1.158+i*2.353),z,3.401,1.08,.152,H)
   }
 }
 box(0,3.838,-8.828,36.478,.826,5.978,'#ecebe7');
 for(let x=-17;x<=17;x+=2.43)disc(x,-10.424,3.426);
 for(let x=-16;x<=16;x+=3.2)airslot(x,-8.867,3.419);
}
export function northLid(){
 const y=3.571;
 box(0,y+.121,0,15.862,.235,16.393,'#f1eeea');
 for(let s of sides){
   for(let k=0;k<3;k++){
     const x=s*(1.483+k*2.854);
     for(let j=-2;j<=2;j++)linear(x,j*3.47+.485,y-.006,1.931,.079);
     for(let z of [-5.399,2.549])grille(x+.39*s,z,y-.023);
     for(let z of [-3.231,4.304])disc(x-.839*s,z,y-.027);
   }
 }
 for(let z of [-.883,1.484])box(0,y-.005,z,15.836,.012,.017,'#a7a4a1',metal);
 cylinder(0,3.514,.854,.078,.103,'#44464b',16,metal,.051)
}
