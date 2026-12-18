import * as T from 'three';
import {U,skyGLSL} from './atmosphere.js';
const groundShade={value:null};
export function makeGroundShade(data){
 const c=document.createElement('canvas');c.width=4096;c.height=2048;
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);
 g.setTransform(1.33,0,0,1.33,2460,1420);
 g.lineJoin='round';
 for(let b of data.blocks){
   if(!b.p.length)continue;
   g.beginPath();for(let p of [b.p,...b.holes]){
     g.moveTo(...p[0]);for(let j=1;j<p.length;j++)g.lineTo(...p[j]);g.closePath()
   }
   for(let [w,k] of [[21,.045],[14,.061],[9,.072],[5.9,.11],[3.6,.115],[1.9,.2]]){
     g.strokeStyle='rgba(12,18,22,'+k+')';g.lineWidth=w;g.stroke()
   }
   g.fillStyle='#b3b3b3';g.fill('evenodd');
 }
 function canopy(radius,density){
   const m=document.createElement('canvas');m.width=m.height=64;const ctx=m.getContext('2d'),f=ctx.createRadialGradient(32,32,0,32,32,32);
   f.addColorStop(0,'rgba(0,0,0,'+density+')');f.addColorStop(.48,'rgba(0,0,0,'+density*.54+')');f.addColorStop(1,'rgba(0,0,0,0)');
   ctx.fillStyle=f;ctx.fillRect(0,0,64,64);return (x,z,s)=>g.drawImage(m,x-radius*s,z-radius*s,2*radius*s,2*radius*s)
 }
 const shade=canopy(6.6,.37),sm=canopy(1.8,.51);
 for(let [name,x,,z,s] of data.instances){
  if(name.startsWith('proto_tree'))shade(x,z,s);
  sm(x,z,s)
 }
 const m=new T.CanvasTexture(c);m.flipY=false;m.anisotropy=3;groundShade.value=m
}
const head=skyGLSL+`
varying vec3 wP;
uniform sampler2D shadeMap,pools,mirrorTex;
uniform float mirrorOn;
float h2(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float nn(vec2 uv){
 vec2 p=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
 return mix(mix(h2(p),h2(p+vec2(1.,0.)),f.x),mix(h2(p+vec2(0.,1.)),h2(p+vec2(1.)),f.x),f.y);
}
vec3 outdoor(vec3 R){
 vec3 skyC=firmament(R);
 float a=atan(R.x,R.z)*38.;
 float h=.038+.104*nn(vec2(a,2.))+.016*nn(vec2(a*9.,4.));
 vec3 canopy=vec3(.025,.068,.028)*(.36+1.43*h2(floor(R.xy*360.)));
 return mix(canopy*(.065+.85*daylight),skyC,smoothstep(h-.012,h+.006,R.y));
}
`;
const stamp=`
 #include <worldpos_vertex>
 vec4 absolutePos=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  absolutePos=instanceMatrix*absolutePos;
 #endif
 wP=(modelMatrix*absolutePos).xyz;
`;
const ground=`
 vec2 shadeUV=(wP.xz*1.33+vec2(2460.,1420.))/vec2(4096.,2048.);
 float shadow=texture2D(shadeMap,shadeUV).r;
 outgoingLight*=mix(shadow,1.,smoothstep(0.,3.5,wP.y));
 float pool=texture2D(pools,(wP.xz+vec2(1845.,1065.))*.665/vec2(2048.,1024.)).r;
 outgoingLight+=night*pool*diffuseColor.rgb*vec3(1.21,.69,.27);
`;
const glazing=`
 vec3 rd=normalize(wP-cameraPosition),nw=normalize(inverseTransformDirection(normal,viewMatrix));
 vec2 panel=floor(vec2(dot(wP.xz,abs(nw.zx))*.741,wP.y*.71));
 float jitter=h2(panel)-.5;
 vec3 refl=reflect(rd,normalize(nw+vec3(jitter*.007,.004*(h2(panel.yx)-.5),0.)));
 float fres=pow(1.-abs(dot(nw,rd)),3.);
 vec3 reflectedC=outdoor(refl);
 if(mirrorOn>.5&&abs(wP.x)<76.&&wP.z<-392.&&wP.z>-405.&&nw.z>.96&&refl.z>.01){
   vec2 probe=wP.xy+refl.xy*(95./refl.z)-vec2(0.,9.);
   vec2 uv=.5+probe*vec2(-.5/229.64,.5/143.52);
   float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
   reflectedC=mix(reflectedC,texture2D(mirrorTex,uv).rgb,smoothstep(.003,.06,edge));
 }
 outgoingLight=outgoingLight*(.51+.16*jitter)+reflectedC*vec3(.34,.425,.49)*(.65+.45*fres+jitter*.17);
 vec2 bay=vec2(floor((wP.x+.6)/2.4),floor((wP.y-2.14)/5.09));
 float lit=step(.37,h2(bay));
 float nearDoor=step(abs(wP.x),12.7)*step(wP.y,12.9)*step(-404.,wP.z)*step(wP.z,-400.);
 outgoingLight+=night*vec3(.98,.63,.29)*max((.075+.35*lit)*(.79+.26*jitter),nearDoor*(.51+.31*lit));
`;
const lakes=`
 vec2 uv=wP.xz;
 vec3 rd=normalize(wP-cameraPosition);
 float A=nn(uv*vec2(2.,19.)+uTime*.35),B=nn(uv*vec2(1.1,4.3)-uTime*.26),C=nn(uv*vec2(5.,1.7));
 vec3 N=normalize(vec3((C-.5)*.07,1.,(A+B-1.)*.12));
 vec3 r=reflect(rd,N);
 float fres=.11+.65*pow(1.-abs(dot(rd,N)),3.);
 outgoingLight=mix(outgoingLight*vec3(.65,.78,.81),outdoor(r)*vec3(.68,.84,.87),fres);
 outgoingLight+=pow(max(0.,dot(r,sunDir)),160.)*.54*daylight*(1.-clouds);
`;
const neutral=`
 vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
 vec2 surface=wP.xz*n.y+vec2(wP.z,wP.y)*n.x+wP.xy*n.z;
 float m=nn(surface*1.3)*.55+nn(surface*5.)*.45;
 outgoingLight*=.92+.14*m;
 outgoingLight*=.78+.22*smoothstep(0.,2.9,wP.y);
 if(night>0.&&abs(wP.x)<76.&&wP.z<-392.&&wP.z>-407.){
   float uplight=pow(max(0.,1.-fract((wP.y+2.9)/76.)),1.5);
   float reveal=1.-smoothstep(10.,18.,abs(wP.x));
   float shine=(.096+.43*uplight)*(.52+.48*pow(abs(cos(wP.x*.62)),6.));
   outgoingLight+=night*vec3(1.,.64,.34)*diffuseColor.rgb*(shine+.71*reveal*(1.-smoothstep(12.,18.,wP.y)));
 }
`;
const entryLights=`
 if(night>.0&&wP.z<-375.&&wP.z>-400.&&abs(wP.x)<34.&&wP.y<5.5){
   float a=texture2D(pools,(wP.xz+vec2(1845.,1065.))*.665/vec2(2048.,1024.)).r;
   outgoingLight+=night*vec3(1.,.65,.34)*diffuseColor.rgb*(.5*a+.24*smoothstep(378.,396.,-wP.z));
 }
`;
const garden=`
 float s=nn(wP.xz*.196)*.32+nn(wP.xz*.052)*.48+.2*nn(wP.xz*.7);
 outgoingLight*=vec3(.76+s*.41,.74+s*.46,.63+s*.47);
 if(season>1.5)outgoingLight*=season<2.5?vec3(1.19,.86,.72):vec3(1.10,.72,.65);
`;
const leaf=`
 float leafPart=smoothstep(.0,.023,diffuseColor.g-diffuseColor.r);
 float broad=step(vMapUv.x,.5)+step(vMapUv.y,.5);
 vec3 spring=vec3(1.13,1.2,.9),summer=vec3(.89,1.04,1.05);
 float zone=nn(wP.xz*.121);
 vec3 autumn=mix(vec3(2.61,.51,.21),vec3(2.69,1.13,.35),smoothstep(.24,.62,zone));
 vec3 winter=vec3(1.21,.79,.64);
 vec3 leaves=season<.5?spring:season<1.5?summer:season<2.5?autumn:winter;
 outgoingLight=(outgoingLight*.79+diffuseColor.rgb*(daylight*.31+.012))*mix(vec3(1.),leaves,leafPart*clamp(broad,0.,1.));
 outgoingLight*=.62+.50*smoothstep(.2,7.2,wP.y);
 outgoingLight+=diffuseColor.rgb*vec3(.49,.28,.08)*daylight*pow(max(0.,dot(normalize(wP-cameraPosition),sunDir)),4.);
`;
const wet=`
 if(rain>.0){
  float rainMix=nn(wP.xz*1.1)*.23+nn(wP.xz*.15)*.77;
  vec3 r=reflect(normalize(wP-cameraPosition),vec3(0.,1.,0.));
  outgoingLight=mix(outgoingLight*.62,outdoor(r)*.77,(.13+.52*smoothstep(.52,.64,rainMix))*(1.-abs(r.y)));
 }
`;
const dust=`
 if(snow>.01){
   vec3 nrm=inverseTransformDirection(normal,viewMatrix);
   float cap=smoothstep(.44,.9,nrm.y)*(.73+.27*nn(wP.xz*.59));
   outgoingLight=mix(outgoingLight,vec3(.8,.88,.99)*(.064+.8*daylight)*(.77+min(outgoingLight.g,.44)),cap*.83);
 }
`;
export function finishMaterial(original,map,obj){
 const tex=obj.userData.tex||original.name;
 const category=original.name==='镀膜玻璃'?'glass':tex==='树叶与树皮'?'leaf':tex==='湖水'?'water':
  tex==='草甸'?'grass':['石板','沥青','花岗岩铺面'].includes(tex)?'paving':
  tex==='庭院灯罩'?'lamp':tex.startsWith('标识_')?'sign':tex==='小叶黄杨'?'shrub':'solid';
 const mat=new T.MeshLambertMaterial({map:map||null,vertexColors:true,side:T.DoubleSide,alphaTest:category==='leaf'?.28:original.alphaTest||0});
 mat.customProgramCacheKey=()=>category;
 mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,U,{shadeMap:groundShade});
   shader.vertexShader='varying vec3 wP;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',stamp);
   const custom={glass:glazing,water:lakes,leaf:leaf+dust,grass:ground+garden+dust,paving:ground+wet+dust,solid:neutral+entryLights+dust,
     lamp:'outgoingLight+=night*vec3(1.8,1.32,.82);',sign:'outgoingLight+=night*diffuseColor.rgb*.89;',shrub:ground+dust}[category];
   shader.fragmentShader=head+shader.fragmentShader.replace('#include <opaque_fragment>',custom+'\n#include <opaque_fragment>');
 };
 return mat;
}
