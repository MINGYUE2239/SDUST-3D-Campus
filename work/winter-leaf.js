// Auxiliary winter masks for the existing two deciduous crowns and
// hanging willow sprays. Coordinates share the bark and conifer atlas.
// Branch strokes remain transparent between limbs. No photo textures.
import * as T from 'three';
let atlas;
export function winterTwigs(){
 if(atlas)return atlas;
 const c=document.createElement('canvas');c.width=c.height=1024;
 const ctx=c.getContext('2d');
 let n=391936832;
 function rnd(){n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
 const {sin,cos}=Math;
 function limb(x,z,u,v,w){
   const r=rnd(),ox=(rnd()-.5)*(10.4+w),oz=(rnd()-.5)*8;
   ctx.lineCap='round';
   for(const [offset,d,b] of [[0,1,.28+.18*r],[-Math.min(1.4,w*.63),.59,.74+r*.26]]){
     const color=Math.round(255*b);
     ctx.strokeStyle='rgb('+color+','+color+','+color+')';ctx.lineWidth=w*d;
     ctx.beginPath();ctx.moveTo(x,z+offset);ctx.quadraticCurveTo((x+u)/2+ox,(z+v)/2+offset+oz,u,v+offset);ctx.stroke()
   }
 }
 for(let i=0;i<2;i++){
   ctx.save();ctx.translate(i*512,0);ctx.beginPath();ctx.rect(27,30,458,449);ctx.clip();
   function fork(x,z,r,t,j){
      let a=t+(rnd()-.5)*.37,u=x+r*cos(a),v=z+r*sin(a);
      limb(x,z,u,v,j*.86+.887);
      if(j>0){
        fork(u,v,r*(.72+.134*rnd()),a+.16-rnd()*.69,j-1);
        fork(u,v,r*(.54+.32*rnd()),a+.24+rnd()*.53,j-1);
        if(rnd()>.55)fork(x+(u-x)*.63,z+(v-z)*.63,r*.752,a-.558-rnd()*.434,j-1)
      }
   }
   for(let k=0;k<13;k++)fork(252,295,58+29*rnd(),k*2.399+1.8+rnd()*.4,4);
   ctx.restore()
 }
 ctx.save();
 ctx.translate(0,512);ctx.beginPath();ctx.rect(150,23,328,465);ctx.clip();
 // Secondary shoots drape beside each fine stem, rather than forming
 // one solid curtain. The very top of each card meets the parent branch.
 for(let i=0;i<19;i++){
    const s=(i-9)/9;
    let x=313+s*32+rnd()*22,y=21+rnd()*6,dx=18*s+4*rnd()-2,jmax=9+Math.floor(7*rnd());
    for(let j=0;j<jmax;j++){
      const a=x+dx+(rnd()-.5)*11,b=y+29.6;
      limb(x,y,a,b,2.97-.108*j);
      if(j>1&&rnd()<.56){
         const k=rnd()<.5?-1:1;
         let u=a+k*(15+rnd()*26),v=b+11+rnd()*28;
         limb(x,y,u,v,1.66);limb(u,v,u+k*7+6*rnd(),v+28+42*rnd(),1.315)
      }
      x=a;y=b;dx*=.91
    }
 }
 ctx.restore();
 atlas=new T.CanvasTexture(c);atlas.flipY=false;atlas.anisotropy=4;
 return atlas
}
// The alpha test is still done by the standard material. Never apply this
// to the trunk (bottom left margin) or evergreen leaves (bottom right).
export const twigs=`
 bool deciduous=(vMapUv.y<.5 || (vMapUv.x>.135 && vMapUv.x<.5));
 bool winterBranch=deciduous && (season>2.5 || snow>.03);
 if(winterBranch){
   vec4 stem=texture2D(twigMap,vMapUv);
   float base=dot(diffuseColor.rgb,vec3(.27,.62,.11));
   float dusting=snow*smoothstep(.083,.491,stem.g+.094*nn(wP.yx*7.4));
   diffuseColor.rgb=mix(vec3(.089,.064,.048)*(.53+stem.g+.53*base),vec3(.96,.963,.968),dusting);
   diffuseColor.a=clamp(stem.a*1.34,0.,1.);
 }
`;
export const winterTint=`
 if(winterBranch){
   float d=clamp(.721+normal.y*.082+nn(.371*wP.xz+.283*wP.y)*.361,0.,1.);
   outgoingLight=diffuseColor.rgb*d*(.093+daylight*(.864+.355*snow));
 }else if(snow>.01&&vMapUv.x>=.5){
   outgoingLight=mix(outgoingLight,vec3(.83,.88,.97)*(.052+.619*daylight),
       .626*smoothstep(.27,.81,nn(wP.xz*.94+wP.yy*5.52)));
 }
`;
