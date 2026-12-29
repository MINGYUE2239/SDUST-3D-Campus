// Isolated photographic studies. Coordinates are local to each study.
// A scene origin never supplies a geolocation, storefront number or width.
import {group,texture,face} from './mesh.mjs';
import {seeded,frame} from './site-kit.mjs';
import {relief} from './market-letters.mjs';
import {fill,disc} from './market-print.mjs';
export const R=seeded(83512),ivory='#f6f0dd',ink='#23262b',blue='#426482',gold='#f7bf61',red='#c6242d';
export const stages=[];
let current,part;
export function begin(conf){
 current={...conf,x:stages.length*42,blocks:[],lights:[],shots:[]};
 stages.push(current);section('建筑');
 return frame(current.x,0,0,(x,z,w,d,a)=>current.blocks.push([x-current.x,z,w*.5,d*.5,Math.cos(a),Math.sin(a)]))
}
export function section(name){part=name;group(current.title+'／'+name)}
export function surface(name,fn){const prev=part;section(name);fn();section(prev)}
export function light(x,y,z,color,watts,range){current.lights.push([x,y,z,color,watts,range])}
export function shot(tag,x,y,z,tx,ty,tz,lens){
 current.shots.push({tag,from:[x,y,z],at:[tx,ty,tz],lens})
}
export function lit(F,x,y,z,w,h,d,c=ivory){
 surface('灯带',()=>F.b(x,y,z,w,h,d,c))
}
export function raised(F,s,u,y,v,w,h,opts={}){
 const d=opts.depth||.057,N=Array.from(s).length,spacing=opts.ratio||.86;
 Array.from(s).forEach((ch,i)=>{
    if(ch!==' ')relief(F,ch,u+w*((i+.5)/N-.5),y,v,w*spacing/N,h,d,{color:opts.col||'#fcf8ef',font:opts.font,unlit:opts.ink||false,side:opts.side||'#c0ae95'})
 })
}
export function panes(F,x,z,y,width,h,n,color=ink,bar=.056,glass=true){
 const H=F.sub(x,z);
 for(let i=0;i<=n;i++)H.b(-width/2+width*i/n,y,0,bar,h,.101,color);
 for(let s of [-1,1])H.b(0,y+s*h*.5,0,width+.05,bar,.104,color);
 if(glass)surface('门窗玻璃',()=>{
    for(let j=0;j<n;j++)H.b(width*((j+.5)/n-.5),y,-.012,width/n-bar,h-bar,.008,'#d4e5ee')
 })
}
export function shopFloor(F,x,z,w,d,base,tile,grout,key,h=.001){
 texture(key,768,768,(g,W,H)=>{
    const n=6,v=W/n;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      let l=i*v,t=j*v;
      fill(g,grout,l,t,v,v);
      fill(g,base,l+1.27,t+1.27,v-1.27,v-1.27);
      fill(g,'rgba(44,38,29,'+(.008+R()*.063)+')',l+1.41,t+1.41,v-1.42,v-1.42);
      fill(g,'#ffffff46',l+1.42,t+1.74,v-2,1.33);
      for(let p=0;p<140;p++)disc(g,p%3?'#241b1716':'#fff6e025',l+R()*v,t+R()*v,.31+R()*1.13)
    }
 });
 F.paving(x,z,w,d,h,'#ffffff',key,6*tile)
}
// Feathered occlusion on top of an opaque tile uses a dedicated alpha texture.
export function pad(F,u,v,w,d,y=.009){
 const coords=[[0,1],[1,1],[1,0],[0,0]];
 face(coords.map(([i,j])=>F.p(u+(i-.5)*w,y,v+(j-.5)*d)),'#ffffff','接地阴影',coords);
}
export function prepare(){
 texture('接地阴影',256,256,(g,w,h)=>{
    let G=g.createRadialGradient(128,128,0,128,128,128);
    for(let [p,c] of [[0,'#1e1714a6'],[.43,'#1a120e70'],[.77,'#16110e1a'],[1,'#15100e00']])G.addColorStop(p,c);
    g.fillStyle=G;g.fillRect(0,0,w,h)
 },true)
}
export function pavement(F,w,d){
 section('外铺');
 F.b(0,-.128,d*.5-1.16,w,.252,d+2.39,'#645f5c');
 shopFloor(F,0,d*.5-.01,w,d+.046,'#928e8c',.493,'#656365','沿街铺石'+current.x);
 for(let k=0;k<2;k++)F.b(0,.022,.42+k*.16,w,.027,.04,k?'#534d47':'#aba69e')
}
