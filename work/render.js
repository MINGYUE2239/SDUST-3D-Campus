import {marketLight,streetContacts} from './market-light.js';
import * as T from 'three';
import {U,skyGLSL} from './atmosphere.js';
import {grade} from './terrain.js';
import {winterTwigs,twigs,winterTint} from './winter-leaf.js';
const groundShade={value:null},heightMap={value:null},precinctOcclusion={value:null};
export function makeGroundShade(data){
 // A low-frequency physical terrain channel keeps contact darkening and
 // tree lighting local to the ground in the hilly western precinct.
 const W=1024,H=1024,field=new Uint8Array(W*H);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const x=-1860+(i+.5)*1.4,z=-1030+(j+.5)*1.4;
   field[i+j*W]=Math.min(255,Math.round(grade(x,z)*2.5))
 }
 const elevation=new T.DataTexture(field,W,H,T.RedFormat);
 elevation.minFilter=elevation.magFilter=T.LinearFilter;elevation.needsUpdate=true;
 heightMap.value=elevation;
 if(data.street){
   const t=new T.CanvasTexture(streetContacts(data));t.flipY=false;t.anisotropy=3;
   precinctOcclusion.value=t
 }
 const c=document.createElement('canvas');c.width=4096;c.height=2048;
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);
 g.setTransform(1.33,0,0,1.33,2460,1420);
 g.lineJoin='round';
 for(let b of data.blocks){
   if(!b.p.length)continue;
   g.beginPath();for(let p of [b.p,...b.holes]){
     g.moveTo(...p[0]);for(let j=1;j<p.length;j++)g.lineTo(...p[j]);g.closePath()
   }
   // Short rails, slender pavilion posts, the bench and table do not
   // cast the same 21 m contact shade as an entire residence block.
   const small=b.personRadius||b.p.every(([x,z])=>x< -188&&x> -213&&z< -722&&z> -744);
   for(let [w,k] of (small?[[2.19,.036],[1.28,.058],[.77,.12]]:[[21,.045],[14,.061],[9,.072],[5.9,.11],[3.6,.115],[1.9,.2]])){
     g.strokeStyle='rgba(12,18,22,'+k+')';g.lineWidth=w;g.stroke()
   }
   g.fillStyle='#b3b3b3';g.fill('evenodd');
 }
 function canopy(radius,density){
   const m=document.createElement('canvas');m.width=m.height=64;const ctx=m.getContext('2d'),f=ctx.createRadialGradient(32,32,0,32,32,32);
   f.addColorStop(0,'rgba(0,0,0,'+density+')');f.addColorStop(.48,'rgba(0,0,0,'+density*.54+')');f.addColorStop(1,'rgba(0,0,0,0)');
   ctx.fillStyle=f;ctx.fillRect(0,0,64,64);return (x,z,s)=>g.drawImage(m,x-radius*s,z-radius*s,2*radius*s,2*radius*s)
 }
 const shade=canopy(6.6,.37),sm=canopy(1.8,.51),herb=canopy(.552,.106);
 for(let [name,x,,z,s] of data.instances){
  if(name.startsWith('proto_yan'))continue;
  if(name.startsWith('proto_tree'))shade(x,z,s);
  if(name.startsWith('proto_flower'))herb(x,z,s);
  else if(!name.startsWith('proto_edge'))sm(x,z,s)
 }
 const m=new T.CanvasTexture(c);m.flipY=false;m.anisotropy=3;groundShade.value=m
}
const head=skyGLSL+`
varying vec3 wP;
uniform sampler2D shadeMap,pools,mirrorTex,heightMap,streetTex;
uniform mat4 streetVP;
uniform vec4 streetWall;
uniform float streetOn,streetClip;
float localY(){
 float base=wP.x>=-445.?0.:102.*texture2D(heightMap,(wP.xz+vec2(1860.,1030.))/1433.6).r;
 return wP.y-base;
}
uniform float mirrorOn,lakeOn,lakeCut,lakeHeight;
uniform sampler2D lakeTex;
uniform mat4 lakeVP;
float h2(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float nn(vec2 uv){
 vec2 p=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
 return mix(mix(h2(p),h2(p+vec2(1.,0.)),f.x),mix(h2(p+vec2(0.,1.)),h2(p+vec2(1.)),f.x),f.y);
}
vec3 outdoor(vec3 R){
 vec3 skyC=firmament(R);
 float a=atan(R.x,R.z)*38.;
 float h=.038+.104*nn(vec2(a,2.))+.016*nn(vec2(a*9.,4.));
 vec3 canopy=mix(vec3(.089,.122,.111),vec3(.165,.18,.166),nn(R.xz*16.74+R.yy*6.));
 canopy*=.888+.186*nn(R.xz*55.+R.yy*61.);
 return mix(canopy*(.065+.85*daylight),skyC,smoothstep(h-.072,h+.124,R.y));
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
 if(wP.x> -365.&&wP.x< -184.&&wP.z> -822.&&wP.z< -638.){
   // Preserve diffuse skylight between the reed clusters and rail feet.
   shadow=.355+.645*shadow;
 }
 outgoingLight*=mix(shadow,1.,smoothstep(.04,3.5,localY()));
 float pool=texture2D(pools,(wP.xz+vec2(1845.,1065.))*.665/vec2(2048.,1024.)).r;
 outgoingLight+=night*pool*diffuseColor.rgb*vec3(1.21,.69,.27);
`;
const reflectedFacade=`
vec3 nearby(vec3 fallback, vec3 n){
 if(streetOn<.5)return fallback;
 float alignWall=abs(dot(streetWall.xyz,n));
 float d=abs(dot(vec4(wP,1.),streetWall));
 if(alignWall<.89||d>3.1)return fallback;
 vec4 screen=streetVP*vec4(wP,1.);
 vec2 uv=screen.xy/max(screen.w,.01)*.5+.5;
 float clip=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 float s=smoothstep(.008,.115,clip)*smoothstep(.892,.999,alignWall)*(1.-smoothstep(.316,3.1,d));
 if(s<.004)return fallback;
 vec3 capture=textureLod(streetTex,uv,1.06).rgb;
 return mix(fallback,capture*.912+.022*daylight,s);
}
`;
const glazing=`
 vec3 rd=normalize(wP-cameraPosition),nw=normalize(inverseTransformDirection(normal,viewMatrix));
 vec2 panel=floor(vec2(dot(wP.xz,abs(nw.zx))*.741,wP.y*.71));
 float jitter=h2(panel)-.5;
 vec3 refl=reflect(rd,normalize(nw+vec3(jitter*.007,.004*(h2(panel.yx)-.5),0.)));
 float fres=pow(1.-abs(dot(nw,rd)),3.);
 vec3 reflectedC=nearby(outdoor(refl),nw);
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
// Retain painted aluminium edges, vary only the dark glazing. Lighting
// uses the actual facade tangents, so it also works around curved wings.
const windowGlass=`
 vec3 eye=normalize(wP-cameraPosition),N=normalize(inverseTransformDirection(normal,viewMatrix));
 float glints=pow(clamp(1.-abs(dot(N,eye)),0.,1.),3.);
 vec2 facade=vec2(dot(wP.xz,abs(N.zx)),localY());
 vec2 bay=floor(facade*vec2(.37,.286));
 float room=h2(bay),j=room-.5;
 vec3 r=reflect(eye,normalize(N+vec3(.004*j,.004*j,.002*j)));
 vec3 shine=nearby(outdoor(r),N);
 float lightness=dot(diffuseColor.rgb,vec3(.25,.58,.17));
 float pane=smoothstep(.018,.046,lightness)*(1.-smoothstep(.22,.43,lightness));
 vec2 edge=abs(fract(vMapUv)-.5);
 pane*=1.-smoothstep(.459,.499,max(edge.x,edge.y));
 vec3 glass=outgoingLight*vec3(.72,.755,.766)*(.93+j*.17)+shine*vec3(.254,.312,.35)*(.72+.82*glints+j*.23);
 float roomLight=.015+.19*step(.774,room)+.114*step(.911,room);
 glass+=vec3(.94,.688,.412)*roomLight*night;
 outgoingLight=mix(outgoingLight,glass,pane);
`;
const lakes=`
 vec3 rd=normalize(wP-cameraPosition);
 vec2 uv=wP.xz;
 float rangeD=length(wP-cameraPosition);
 float W=nn(uv*vec2(.82,4.368)+vec2(.17,-.39)*uTime);
 float A=nn(uv*vec2(3.34,17.414)+vec2(-.43,.73)*uTime);
 float B=nn(uv*vec2(4.331,1.35)+vec2(.33,-.26)*uTime);
 float soften=mix(1.,.39,smoothstep(65.,290.,rangeD));
 vec2 delta=vec2((W-.5)*.037+(B-.5)*.073,(W-.5)*.056+(A-.5)*.124);
 delta*=soften*(.71+rain*.73);
 vec3 N=normalize(vec3(delta.x,1.,delta.y));
 vec3 r=reflect(rd,N);
 float fres=.074+.77*pow(1.-abs(dot(rd,N)),4.4);
 vec3 reflected=firmament(r)*vec3(.57,.722,.76);
 if(lakeOn>.5 && abs(wP.y-lakeHeight)<.138){
   vec4 ndc=lakeVP*vec4(wP,1.);
   vec2 st=.5+.5*ndc.xy/max(ndc.w,.001);
   float edge=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
   vec2 duv=vec2(delta.x*.112,delta.y*.342)*(1.08-.72*smoothstep(.02,.41,-rd.y));
   if(snow>.01)duv*=vec2(.251,.498);
   vec3 real=texture2D(lakeTex,st+duv).rgb;
   reflected=mix(reflected,real*vec3(.83,.883,.885),smoothstep(.0,.041,edge));
 }
 vec3 body=mix(vec3(.053,.112,.101),vec3(.081,.116,.077),.33+.39*nn(uv*.078));
 vec3 scatter=body*(.079+.91*daylight)*(.831+.245*W);
 // The green-blue lake is much darker looking down than it is at
 // grazing incidence. Keep the reflected sky and buildings independent.
 bool yan=wP.x< -187.&&wP.x> -365.&&wP.z< -646.&&wP.z> -824.;
 if(yan){
   vec3 deep=mix(vec3(.005,.021,.027),vec3(.023,.049,.016),.31+.62*nn(uv*.035));
   float warm=pow(max(0.,dot(r,sunDir)),9.)*dusk;
   scatter=deep*(.05+.86*daylight)*(.923+.124*W);
   // Preserve the red columns in the reflection at grazing incidence.
   // Interleaved capillary ripples break glints without replacing the
   // reflected facade, including the winter view from across the lake.
   float micro=nn(uv*vec2(3.6,28.7)+vec2(.491,1.298)*uTime);
   vec3 wave=normalize(vec3(delta.x+.025*(B-micro),1.,delta.y+.038*(micro-A)));
   vec3 bounce=reflect(rd,wave);
   float glint=pow(max(0.,dot(bounce,sunDir)),146.);
   float cool=smoothstep(.08,.21,-rd.y);
   reflected=mix(reflected,reflected*vec3(1.32,.794,.422),.93*dusk);
   reflected+=vec3(.29,.131,.016)*warm;
   reflected+=vec3(1.,.69,.27)*glint*dusk*(.31+1.176*micro);
   reflected*=mix(1.03,.72,cool);
   if(snow>.01)reflected=pow(max(reflected,vec3(.0)),vec3(1.457))*.836;
   fres=clamp(fres+.073*(1.-cool)-.081*cool,.033,.942);
   outgoingLight*=.25;
 }
 outgoingLight=mix(outgoingLight*.225+scatter*.765,reflected,fres);
 outgoingLight+=pow(max(0.,dot(r,sunDir)),530.)*.75*daylight*(1.-clouds);
`;
// A faint oxidised bloom in the hollows of the castings. Preserve the
// sunlight grazing the edges of the coats without turning them into mirrors.
const castMetal=`
 vec3 eye=normalize(wP-cameraPosition);
 vec3 N=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 r=reflect(eye,N);
 float edge=pow(1.-clamp(abs(dot(eye,N)),0.,1.),3.);
 vec2 grain=(wP.xy+vec2(.44,.91)*wP.z);
 float oxide=smoothstep(.39,.69,nn(grain*6.)*.74+nn(grain*23.)*.26);
 outgoingLight*=mix(vec3(1.08,1.02,.97),vec3(.84,1.048,1.052),oxide);
 outgoingLight*=.63+.37*smoothstep(.13,1.32,wP.y);
 outgoingLight+=vec3(.67,.65,.59)*(.025+.074*edge)*outdoor(r);
 outgoingLight+=vec3(1.,.865,.641)*pow(max(dot(r,sunDir),0.),26.)*.077*daylight*(1.-clouds);
`;
const sheen=steel=>`
 vec3 v=normalize(wP-cameraPosition);
 vec3 n=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 refl=reflect(v,n);
 float m=nn((wP.xy+wP.z*vec2(.43,.969))*vec2(76.,6.));
 float glaze=pow(1.-abs(dot(v,n)),4.);
 vec3 r=outdoor(refl);
 float shine=pow(max(dot(refl,sunDir),0.),${steel?'111.':'41.'})*daylight*(1.-clouds);
 ${steel?`
   r=mix(vec3(.104,.122,.099)*(.158+.86*daylight),r,smoothstep(-.21,.215,refl.y));
   float band=smoothstep(.126,.199,abs(refl.y+.041));
   outgoingLight=.397*outgoingLight+(.23+.55*band)*r*(.77+.18*m)+.36*glaze*r;
   outgoingLight+=vec3(1.,.907,.771)*shine*1.25;`:`
   outgoingLight*=.889+.149*m;
   outgoingLight+=r*(.013+.074*glaze)+vec3(1.,.881,.739)*shine*.157;
   outgoingLight+=diffuseColor.rgb*.042*daylight*smoothstep(.37,1.,wP.y);`}
`;
const neutral=`
 vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
 vec2 surface=wP.xz*n.y+vec2(wP.z,wP.y)*n.x+wP.xy*n.z;
 float m=nn(surface*1.3)*.55+nn(surface*5.)*.45;
 outgoingLight*=.92+.14*m;
 outgoingLight*=.78+.22*smoothstep(0.,2.9,localY());
 if(night>0.&&abs(wP.x)<76.&&wP.z<-392.&&wP.z>-407.){
   float uplight=pow(max(0.,1.-fract((wP.y+2.9)/76.)),1.5);
   float reveal=1.-smoothstep(10.,18.,abs(wP.x));
   float shine=(.096+.43*uplight)*(.52+.48*pow(abs(cos(wP.x*.62)),6.));
   outgoingLight+=night*vec3(1.,.64,.34)*diffuseColor.rgb*(shine+.71*reveal*(1.-smoothstep(12.,18.,wP.y)));
 }
`;
const entryLights=`
 // Photographic reference, Facilities Office, 70th anniversary gate lighting.
 if(night>.0&&abs(wP.x)<44.53&&abs(wP.z)<8.557){
   float u=abs(wP.x),v=abs(wP.z),h=wP.y;
   float faceBand=smoothstep(-1.04,-.112,v-(4.08+.00201*u*u));
   float crown=exp(-abs(14.623-h)*1.315)*step(8.79,h);
   float pilaster=u<26.?min(abs(u-13.91),abs(u-15.95)):min(min(abs(u-34.859),abs(u-36.758)),min(abs(u-38.656),abs(u-40.555)));
   float slot=exp(-3.437*pilaster)*smoothstep(1.03,1.64,h)*(1.-smoothstep(9.12,9.49,h));
   float entrance=(1.-smoothstep(8.895,9.284,h))*smoothstep(8.827,8.911,h);
   float plinth=.169*exp(-abs(h-1.32)*.51);
   float lintel=.286*smoothstep(8.69,10.417,h);
   vec3 gold=vec3(1.,.553,.174);
   vec3 whiteGold=vec3(1.,.799,.468);
   outgoingLight+=night*(diffuseColor.rgb*(gold*(.183+faceBand*(lintel+crown*1.93))+whiteGold*(plinth+.839*slot+entrance*.523))+
           faceBand*(gold*(1.378*pow(crown,4.)+.162*crown)+whiteGold*(slot*.586+entrance*.368)));
 }
 if(night>.0&&abs(wP.x-.23)<33.21&&abs(wP.x-.23)>16.75&&abs(wP.z+895.53)<5.644){
   float u=abs(wP.x-.23),v=abs(wP.z+895.53),h=wP.y;
   float edge=u<19.74?3.545:4.042;
   float reveal=exp(-2.924*abs(h-edge))+.761*exp(-6.18*abs(h-3.641));
   float fill=smoothstep(1.879,3.388,v)*(.305+.461*exp(-abs(h-.744)*.46));
   vec3 soft=vec3(1.,.782,.556);
   outgoingLight+=night*soft*(diffuseColor.rgb*(.209+fill+.821*reveal)+1.236*pow(reveal,3.));
 }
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
// Roads and commercial plots share an atlas with the valley's green cover.
// Keep road paint neutral, add local detail only where grass predominates.
const valley=`
 float turf=smoothstep(.018,.057,diffuseColor.g-diffuseColor.r)*(1.-smoothstep(.17,.23,diffuseColor.b));
 vec2 xz=wP.xz;
 float patches=nn(xz*.017)*.42+nn(xz*.137)*.29+nn(xz*.67)*.29;
 float distanceToEye=length(cameraPosition-wP);
 float fibre=(nn(xz*16.)*.41+nn(xz*39.)*.59-.5)*(1.-smoothstep(9.,46.,distanceToEye));
 vec3 tint=vec3(.737,.737,.682)+patches*vec3(.334,.376,.295)+.59*fibre;
 tint*=season<1.5?vec3(1.):season<2.5?vec3(1.18,.925,.807):vec3(1.14,.839,.729);
 outgoingLight*=mix(vec3(1.),tint,turf);
`;
const leaf=`
 float leafPart=smoothstep(.0,.023,diffuseColor.g-diffuseColor.r);
 float broad=step(.5,1.-vMapUv.y)+step(.5,vMapUv.y)*step(.135,vMapUv.x)*step(vMapUv.x,.5);
 vec3 spring=vec3(.877,1.023,.964),summer=vec3(.717,.901,.934);
 float zone=nn(wP.xz*.121);
 vec3 autumn=mix(vec3(2.61,.51,.21),vec3(2.69,1.13,.35),smoothstep(.24,.62,zone));
 vec3 winter=vec3(1.21,.79,.64);
 vec3 leaves=season<.5?spring:season<1.5?summer:season<2.5?autumn:winter;
 outgoingLight=(outgoingLight*.79+diffuseColor.rgb*(daylight*.31+.012))*mix(vec3(1.),leaves,leafPart*clamp(broad,0.,1.));
 float relative=localY();
 if(relative<.93 && abs(wP.z+93.64)<14.31 && abs(wP.x)<14.31){
   float bed=length(wP.xz-vec2(0.,-93.64));
   if(bed<14.) outgoingLight+=daylight*diffuseColor.rgb*(bed<12.06?vec3(1.87,.527,.319):vec3(1.889,1.28,.463));
 }
 float sunPatch=.795+.274*zone+.163*nn(wP.xz*.968+wP.yy*.311);
 outgoingLight*=sunPatch;

 outgoingLight*=.552+.543*smoothstep(.2,7.59,relative);
 if(vMapUv.y>.501 && vMapUv.x<.133){
   float grain=nn(wP.xz*14.+wP.yy*.697);
   outgoingLight*=mix(.61,.995,smoothstep(.02,.34,relative))*(.836+.249*grain);
 }
 outgoingLight+=diffuseColor.rgb*vec3(.334,.229,.092)*daylight*(1.-clouds)*pow(max(0.,dot(normalize(wP-cameraPosition),sunDir)),4.);
`;
// White-washed trunk UVs occupy the bark strip of the third tile. The
// broad-leaf masks in the first two tiles alone change with the season.
const phenology=`
 if(vMapUv.y<.5){
   float colour=dot(outgoingLight,vec3(.498,.408,.094));
   #ifdef SDUST_BLOOM
    vec3 foliage=season<1.5?vec3(.251,.556,.089):season<2.5?vec3(.86,.345,.061):vec3(.367,.263,.157);
    if(season>.5)outgoingLight=colour*foliage;
   #else
    if(season>1.5&&season<2.5)outgoingLight=colour*vec3(1.57,1.05,.099);
   #endif
   if(season>2.5&&diffuseColor.a<.815)discard;
 }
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
   if(wP.x< -187.&&wP.x> -365.&&wP.z< -646.&&wP.z> -824.){
     float rim=smoothstep(.03,.36,nrm.y+.11*nn(wP.xz*5.1));
     float snowline=smoothstep(-.461,.23,wP.y+.31*nn(wP.xz*1.436));
     outgoingLight=mix(outgoingLight,vec3(.906,.941,.98)*(.052+daylight*.83),rim*.89*snowline);
   }
 }
`;
// A continuous snow load across the tiles leaves the ridge animals, tips
// and curled lip exposed, as photographed at Yan Lake after snowfall.
const tileSnow=`
 if(snow>.01){
   vec3 f=inverseTransformDirection(normal,viewMatrix);
   float y=wP.y-.625;
   float a=length(wP.xz-vec2(-203.04,-731.08));
   float ridge=abs(sin(3.*(atan(wP.z+731.08,wP.x+203.04)+.0048)));
   float lip=smoothstep(.0,.086,y-3.694);
   float inside=smoothstep(.032,.116,ridge)*smoothstep(.113,.231,a);
   float frost=smoothstep(-.26,.52,f.y+.215*nn(wP.xz*19.));
   float layer=inside*lip*frost;
   outgoingLight=mix(outgoingLight,vec3(.899,.958,1.)*(.068+daylight*(.725+.134*max(0.,f.y))),.992*layer);
 }
`;
// The dense part of the aerosol layer is over the flat district. Preserve
// depth cues on the ridgeline above it. Overcast, rain or actual fog still
// use the full weather extinction coefficient.
const extinction=`
#ifdef USE_FOG
 #ifdef FOG_EXP2
   float fdist=max(vFogDepth,0.);
   float above=smoothstep(28.,250.,wP.y);
   float clearAir=(1.-smoothstep(.00059,.00119,fogDensity))*daylight*(1.-clouds);
   float layer=1.+fdist*(.000286+.000092*above);
   float optical=fdist*fogDensity*mix(1.,1./layer,clearAir);
   if(snow>.01)optical*=mix(.543,1.,smoothstep(90.,615.,fdist));
   float fogFactor=1.-exp(-optical*optical);
   vec3 aerial=mix(fogColor,fogColor*vec3(.778,.886,.967),
        clearAir*smoothstep(1150.,4780.,fdist)*(.43+.57*above));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,aerial,fogFactor);
 #else
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
 #endif
#endif
`;
export function finishMaterial(original,map,obj){
 const tex=obj.userData.tex||original.name;
 const name=obj.userData.kind||obj.userData.proto||'';
 const market=name.startsWith('北门小吃街／')||name.startsWith('proto_street'),passage=name.endsWith('渭河路过街地道');
 const category=original.name==='点支玻璃雨篷'?'canopy':original.name==='名人园 · 铸铜'?'bronze':original.name==='镀膜玻璃'?'glass':tex==='树叶与树皮'?'leaf':tex==='湖水'?'water':
  /^(J1 铝窗|银边窗|天光窗|砖楼窗|暗铜窗|公寓 · 阳台门窗|庭院窗格|研究院玻璃)/.test(tex)?'window':tex==='草甸'?'grass':tex==='西海岸 · 周边用地'?'valley':['石板','沥青','花岗岩铺面','人行道 · 透水砖','道路 · 侧石','广场拼花','南门混凝土地面','名人园 · 麻石方砖','名人园 · 冰裂纹'].includes(tex)?'paving':
  tex==='庭院灯罩'?'lamp':tex.startsWith('标识_')?'sign':tex==='小叶黄杨'?'shrub':'solid';
 const mat=new T.MeshLambertMaterial({map:map||null,vertexColors:true,side:T.DoubleSide,alphaTest:category==='leaf'?.28:original.alphaTest||0});
 if(category==='canopy'){
   mat.transparent=true;mat.depthWrite=false;mat.opacity=original.opacity;mat.forceSinglePass=true
 }
 mat.userData.window=category==='glass'||category==='window';
 const plant=obj.userData.proto||'',extra=plant.startsWith('proto_treeBloom')?'bloom':plant==='proto_treeGinkgo'?'ginkgo':'';
 const herb=plant.startsWith('proto_flower')?plant:'';
 const phenologyKey=plant.startsWith('proto_lilyBloom')?'waterFlower':plant.startsWith('proto_lilyPads')?'pads':
    tex==='红苋花毯'||plant==='proto_carpet'?'carpet':'';
 const enamel=tex==='砚湖 · 不锈钢'?'steel':tex==='砚湖 · 琉璃瓦'?'roof':tex==='砚湖 · 朱漆'?'glaze':'';
 mat.customProgramCacheKey=()=>category+extra+herb+phenologyKey+enamel+(market?(passage?'passage':'market')+tex:'');
 mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,U,{shadeMap:groundShade,heightMap});
   shader.vertexShader='varying vec3 wP;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',stamp);
   const extraLeaf=extra?(extra==='bloom'?'\n#define SDUST_BLOOM\n':'')+phenology:'';
   shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',extinction);
   if(category==='leaf'){
     shader.uniforms.twigMap={value:winterTwigs()};
     shader.fragmentShader='uniform sampler2D twigMap;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+twigs);
   }
   const bloom=herb.endsWith('Hydrangea')?'season>.5&&season<1.5':herb.endsWith('Iris')?'season<.5':'season<2.5';
   const flowerTint=herb?`
     if(diffuseColor.b>diffuseColor.g*1.075||diffuseColor.r>diffuseColor.g*1.132){
       if(!(${bloom}))outgoingLight=vec3(.143,.332,.083)*dot(outgoingLight,vec3(.41,.37,.37));
       else outgoingLight+=diffuseColor.rgb*daylight*.117;
     }
     if(season>2.5)outgoingLight=outgoingLight.g*vec3(.881,.638,.373);
   `:'';
   const seasonTint=phenologyKey==='waterFlower'?'if(season>1.5)discard;':
     phenologyKey==='pads'?'if(season>2.5)discard;if(season>1.5)outgoingLight*=vec3(.86,.655,.378);':
     phenologyKey==='carpet'?'if(season>1.5&&season<2.5&&abs(wP.x)<13.&&abs(wP.z+93.64)<13.)outgoingLight=dot(outgoingLight,vec3(.4,.53,.07))*vec3(.397,.886,.281);':'';
   const custom=enamel?sheen(enamel==='steel')+(enamel==='roof'?tileSnow:dust):{canopy:`
      vec3 v=normalize(wP-cameraPosition), n=normalize(inverseTransformDirection(normal,viewMatrix));
      float edge=pow(1.-abs(dot(v,n)),3.);
      outgoingLight=outgoingLight*.41+outdoor(reflect(v,n))*vec3(.39,.56,.59)*(.6+edge);
      diffuseColor.a+=.41*edge;`,bronze:castMetal+dust,glass:glazing,window:windowGlass,water:lakes,leaf:leaf+extraLeaf+dust,grass:ground+garden+dust,valley:ground+valley+dust,paving:ground+wet+dust,solid:neutral+entryLights+flowerTint+dust,
     lamp:'outgoingLight+=night*vec3(1.8,1.32,.82);',sign:'outgoingLight+=night*diffuseColor.rgb*.89;',shrub:ground+dust}[category];
   const finish=market?marketLight(tex,passage,category==='glass'):'';
   if(finish.includes('precinctOcclusion')){
      shader.uniforms.precinctOcclusion=precinctOcclusion;
      shader.fragmentShader='uniform sampler2D precinctOcclusion;\n'+shader.fragmentShader
   }
   const base=market&&category==='sign'?'':market&&passage&&category==='solid'?neutral:custom;
   shader.fragmentShader=head+reflectedFacade+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(wP.y<lakeCut || (streetClip>.5 && dot(vec4(wP,1.),streetWall)<.093))discard;').replace('#include <opaque_fragment>',base+finish+seasonTint+(category==='leaf'?winterTint:'')+'\n#include <opaque_fragment>');
 };
 return mat;
}
