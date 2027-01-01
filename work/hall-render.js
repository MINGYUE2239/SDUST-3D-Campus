import * as T from 'three';
import {westWell,westService,eastWell,auditorium,crossover} from './hall-section.js';
// Baked parts are in the campus frame. Use a light field inside the building
// so a shadow map fitted to the mountains cannot turn the lobby pitch black.
const vs=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 color;
varying vec3 P,N,C;
varying vec2 st;
void main(){
  vec4 a=vec4(position,1.);
  vec3 normalW=normal;
  #ifdef USE_INSTANCING
    a=instanceMatrix*a;
    normalW=mat3(instanceMatrix)*normalW;
  #endif
  P=(modelMatrix*a).xyz;
  N=normalize(mat3(modelMatrix)*normalW);
  C=color.rgb;
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  #include <logdepthbuf_vertex>
}
`;
const fs=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 P,N,C;
varying vec2 st;
uniform sampler2D image,ground,mirror,irradiance;
uniform float day,level,mirrorY,kind,reflecting,strength,wallReflection;
uniform vec4 reader;
uniform vec2 taskLamp;
uniform vec4 wallPlane;
uniform mat4 reflectMatrix;
float hash(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711056,.00583715))));}
float grain(vec2 q){
  vec2 u=floor(q),r=fract(q);
  r=r*r*(3.-2.*r);
  return mix(mix(hash(u),hash(u+vec2(1.,0.)),r.x),mix(hash(u+vec2(0.,1.)),hash(u+vec2(1.)),r.x),r.y);
}
float seam(vec2 uv,float w){
  vec2 d=abs(fract(uv+.5)-.5),dx=fwidth(uv)+.00005;
  vec2 val=1.-smoothstep(vec2(w)-dx,vec2(w)+dx,d);
  vec2 fade=clamp(w*2./dx,0.,1.);
  return max(val.x*fade.x,val.y*fade.y);
}
float glint(vec3 r){
  vec2 q=r.xy/max(.24,abs(r.z));
  return pow(abs(r.y),3.)*(.3+.7*smoothstep(.36,.481,abs(fract(dot(q,vec2(.63,.071)))-.5)));
}
void main(){
  #include <logdepthbuf_fragment>
  if(reflecting>.5){
    if(wallReflection>.5){
      if(dot(wallPlane,vec4(P,1.))<.021)discard;
    }else if(P.y<=mirrorY+.045)discard;
  }
  vec3 n=gl_FrontFacing?N:-N;
  vec3 v=normalize(cameraPosition-P);
  vec3 q=P+vec3(0.,0.,433.);
  vec3 local=vec3(q.x,q.y,q.z+1.5);
  vec3 col=C;float alpha=1.;
  #ifdef ATLAS
    col*=texture2D(image,st).rgb;
  #endif
  float y=q.y-((q.y<5.97)?.6:(q.y<11.97)?6.:12.+5.*floor((q.y+.032-12.)/5.));
  bool hall=q.x>41.26&&q.x<68.61&&q.z>${auditorium.entry}&&q.z<36.425&&q.y<11.53;
  if(hall)y=q.y-.60;
  float above=clamp(y*.281,0.,1.);
  float border=max(abs(local.x)/16.45,abs(local.z)/9.10);
  float atrium=q.y<5.99?0.:1.-smoothstep(.42,1.723,border);
  vec3 r=reflect(-v,n);
  float dist=length(cameraPosition-P);
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float nUp=n.y;
  vec2 vert=abs(n.x)>.65?q.zy:q.xy;
  vec2 coord=abs(n.y)>.67?q.xz:vert;
  float lightCell=cos(q.x*1.91)*cos(q.z*1.87);
  float pool=lightCell*smoothstep(.3,1.,above);
  float direct=max(0.,dot(n,normalize(vec3(.37,.85,-.34))));
  float shade=.631+.237*direct+.056*max(.0,nUp)+.117*above;
  shade+=.039*pool+.027*sin(.43*q.z+.16*q.x)+.012*cos(q.x*.717);
  shade+=.122*atrium*(.26+day*.74);
  shade-=.215*(1.-smoothstep(0.,.483,y))*(1.-abs(n.y));
  shade+=.045*smoothstep(.943,1.,abs(nUp));
  vec2 planUV=(q.xz+vec2(76.,42.))/vec2(152.,84.);
  vec3 field=texture2D(irradiance,planUV).rgb;
  float closeLevel=1.-smoothstep(3.75,5.16,abs(q.y-level));
  float spot=field.r*.41+field.g*.25;
  float rim=field.g*field.g;
  float flux=closeLevel*(spot-.255);
  shade+=flux*(.51-.14*nUp+.356*above);
  shade-=.119*max(0.,-n.y);
  float indirect=pow(max(0.,dot(normalize(vec3(.27,.88,.19)),n)),2.);
  shade+=.072*indirect-.037;
  float edgeTint=0.;
  vec3 spec=vec3(.024,.025,.026)*rim*closeLevel;
  vec3 stripe=vec3(.968,.978,1.)*(.058+.086*edge)*glint(r);
  if(q.y<11.9&&abs(q.z)>10.45&&abs(local.x)<9.27){
    float gateZ=q.y<5.98?-13.76:18.81;
    float gateDist=(q.z-gateZ)/1.175;
    float blue=exp(-gateDist*gateDist)*exp(-max(0.,y-.61)*2.03);
    float axis=abs(q.x)-(q.y<5.98?1.373:1.14);
    float bay=axis-(axis>2.51?3.25:0.);
    float feed=exp(-pow(min(8.,abs(bay-clamp(floor(.5+bay/.889),0.,2.)*.889)*2.38),2.));
    spec+=vec3(.002,.046,.499)*blue*feed;
  }
  // Material IDs are shared across all instanced fittings and static floors.
  if(kind==16.){ // sand-etched dividers on the desks
    alpha=.827+.108*edge;
    shade=.873+.108*above+.069*grain(coord*481.);
    spec+=.089*glint(r);
  }else if(kind==17.){ // bronze-tinted panes in the public corridors
    alpha=(q.y<10.24&&abs(q.x)>66.?.603:.445)+.326*edge;
    float a=abs(r.z)>.5?r.x:r.z;
    float xc=vert.x+3.*a,yc=y+r.y*3.;
    float glow=(1.-smoothstep(.028,.096,abs(fract(xc*.409)-.5)))*exp(-8.2*abs(yc-3.53));
    spec+=vec3(.053,.061,.064)*glint(r)+vec3(.492,.522,.561)*glow;
    shade=.724+.093*above;
    if(q.y<10.24&&q.x>67.){
      // Warm foyer glass reflects off-white stone and the recessed lights.
      float t=vert.x+1.921*r.z;
      float rays=exp(-22.*abs(fract(t*.417)-.5))*smoothstep(.04,.64,r.y);
      spec+=vec3(.055,.041,.035)*(.82+.19*cos(t*2.153))+.083*rays;
    }
  }else if(kind==1.){ // clear and blue-tinted safety glass
    alpha=.217+.413*edge;
    if(q.y>12.01&&q.y<15.1&&abs(q.z+26.452)<.084&&abs(q.x)<30.6){
      alpha=.34+.403*edge;
      float reflectedX=q.x+r.x*3.554/max(abs(r.z),.299);
      float reflectedY=y+r.y*3.554/max(abs(r.z),.299);
      float faint=exp(-abs(reflectedY-3.308)*8.7);
      spec+=vec3(.105,.145,.211)*faint*(1.-smoothstep(.08,.138,abs(fract(reflectedX*.335)-.5)));
    }
    float t=clamp(r.y/.492,-1.,1.);
    spec+=.353*glint(r)+.032+.045*t;
    // Interior glazing catches the long white ceiling diffusers. Their
    // specular image shifts with the reflected view direction.
    if(abs(n.y)<.61&&r.y>.005){
      float run=clamp((3.49-y)/max(.005,r.y),0.,24.);
      vec2 g=q.xz+r.xz*run;
      vec2 uv=abs(fract((g+vec2(.211,.49))/vec2(3.081,2.889))-.5);
      float beam=(1.-smoothstep(.014,.043,uv.x))*(1.-smoothstep(.171,.248,uv.y));
      spec+=vec3(.303,.367,.453)*beam*(1.-smoothstep(7.,19.,run));
    }
    col=mix(col,vec3(.385,.507,.543),.152);
    if(abs(P.y-12.345)<.005&&abs(q.x+32.112)<1.081&&abs(q.z+1.03)<1.051){
      alpha=.588;shade=.679;
      if(strength>.01&&abs(mirrorY-12.345)<.001){
        vec4 proj=reflectMatrix*vec4(P,1.);
        vec2 uv=proj.xy/proj.w*.5+.5;
        if(min(uv.x,uv.y)>.001&&max(uv.x,uv.y)<.999){
          vec3 m=texture2D(mirror,uv).rgb;
          col=mix(col,m,.52+.26*edge);alpha=.715;
          spec=vec3(.014)+vec3(.092,.061,.031)*edge;
        }
      }
    }
  }else if(kind==2.){ // ceiling panels and screens
    shade=1.247;spec+=.023;
    #ifndef ATLAS
      shade=1.58;
    #endif
  }else if(kind==3.){ // brushed metal
    shade+=.064*sin(dot(coord,vec2(24.2,.7)))+.06*abs(r.y);
    spec+=(.045+.17*glint(r)+edge*.125)*vec3(.91,.96,1.);
  }else if(kind==4.){ // quarter cut veneer
    vec2 t=abs(n.y)>.67?q.xz:vert;
    float v0=grain(t*vec2(3.2,.392));
    float oak=grain(t*vec2(147.,1.037)+vec2(v0*5.,0.));
    shade+=.083*(v0-.49)+.129*(oak-.51);
    shade+=.046*grain(t*vec2(23.,1.13))-.031;
    shade-=.174*seam(t/vec2(1.184,2.52),.0013);
    spec+=.036*edge+.027*glint(r);
    shade+=.139*(grain(vec2(t.x*3.,t.y*9.))-.46);
    if(n.y<-.65)shade-=.082;
  }else if(kind==5.||kind==6.||kind==14.){ // pale floor tile, rubber, planks
    float fleck=grain(q.xz*232.);
    if(kind==5.){
      bool westFloor=q.x< -53.&&q.y<1.&&q.z<9.2;
      vec2 t=q.xz/(westFloor&&q.z< -7.8?.607:1.2);
      float joint=1.-smoothstep(.002,.003+fwidth(q.x)*.83,abs(q.x));
      shade-=(westFloor?.238:.138)*seam(t,westFloor?.002:.0012)+.012*hash(floor(t));
      if(q.y<11.9&&abs(q.z)>15.25)shade-=.487*joint;
      shade+=.034*(fleck-.45)+.005*sin(q.x*13.+q.z*6.+grain(q.xz*2.));
      shade*=mix(.761,.864,atrium);
    }else if(kind==6.){
      shade=.838*shade+.124*(fleck-.5)+.071*(grain(q.xz*110.)-.5)-.035*seam(q.xz/1.82,.0007);
    }else{
      shade*=.892;
      shade-=.109*seam(q.xz/vec2(.1753,4.207),.0034);
    }
    float weight=strength*(1.-reflecting)*(1.-smoothstep(.02,.15,abs(level-q.y)));
    if(weight>.001){
      vec4 screen=reflectMatrix*vec4(P,1.);
      vec2 a=screen.xy/screen.w*.5+.5;
      if(min(a.x,a.y)>.001&&max(a.x,a.y)<.999){
        vec2 dv=vec2(.0028,.0043)*(1.+.65*edge);
        vec3 core=texture2D(mirror,a).rgb;
        vec3 m=core*.41;
        m+=.148*(texture2D(mirror,a+dv).rgb+texture2D(mirror,a-dv).rgb+
                  texture2D(mirror,a+vec2(dv.x,-dv.y)).rgb+texture2D(mirror,a+vec2(-dv.x,dv.y)).rgb);
        float westShine=(q.x< -52.&&q.y<1.&&q.z<9.2)?.082:0.;
        float lobby=1.-smoothstep(9.62,12.1,q.y);
        float f=weight*(kind==5.?.093+westShine+.054*lobby+.256*atrium*edge:kind==14.?.056:.011);
        col=mix(col,m,f*(.65+edge*.83));
        float gloss=kind==5.?1.06:kind==14.?.145:.009;
        vec3 lum=smoothstep(vec3(.85),vec3(.983),core);
        vec3 glow=max(m-vec3(.723),vec3(0.));
        spec+=(lum*.255+glow*.847)*gloss*weight;
        if(kind==5.)spec+=max(vec3(0.),m-vec3(m.g,m.r,m.r))*.133*weight;
      }
    }
  }else if(kind==7.){ // woven upholstery
    float nap=1.-smoothstep(.0016,.005,length(fwidth(coord)));
    float weft=sin(1267.*coord.y+.127*sin(209.*coord.x))*cos(1493.*coord.x+.079*cos(337.*coord.y));
    shade+=.047*(grain(coord*361.)-.43)+nap*(.041*weft+.028*(grain(coord*611.)-.5));
    spec+=edge*(.035+.105*sqrt(max(col,vec3(0.))));
  }else if(kind==8.){ // roller shade over window
    float fall=smoothstep(-.27,1.,v.y+.223);
    col=mix(vec3(.158,.211,.232),vec3(.874,.926,.968),day)*(.81+.22*above);
    shade=1.039+.109*above+.013*fall;
    spec+=.074*glint(r)+.025*edge;
  }else if(kind==9.){ // perforated acoustic ceiling and panel joints
    vec2 uv=coord/.604;
    float dotpitch=length(abs(fract(coord*36.)-.5));
    float moire=1.-smoothstep(.0015,.0095,max(fwidth(coord.x),fwidth(coord.y)));
    float jointDepth=(q.x< -52.9&&q.z< -7.8&&q.y<5.1)?.066:.219;
    shade-=jointDepth*seam(uv,.0021)+.188*mix(.093,1.-smoothstep(.088,.25,dotpitch),moire);
    shade+=abs(n.y)>.5?.027:.015;
  }else if(kind==10.){ // light limestone
    float a=grain(coord*.82),b=grain(coord*7.1);
    if(q.y>16.935&&abs(local.z)>12.5&&abs(q.x)<3.756){
      shade*=.785-.064*smoothstep(1.97,3.486,y);
      col*=vec3(1.,.971,.907);
      float t=abs(n.x)>.5?abs(r.x):abs(r.z);
      float l=abs(n.x)>.5?r.z:r.x;
      float slot=abs(fract((vert.x+l*(3.525-y)/max(.045,r.y))*.361)-.5);
      spec+=vec3(.473,.502,.672)*smoothstep(.03,.178,r.y)*(1.-smoothstep(.013,.044,slot))*(1.-smoothstep(.01,.164,fwidth(slot)));
    }
    shade+=.031*a+.012*b-.017-.18*seam(coord/vec2(1.12,.706),.00112);
    if(q.x< -41.&&q.z>2.99&&q.z<11.44&&abs(n.z)>.65){
      // Highlights from the four lamps in each transverse coffer.
      vec2 l=q.xz+r.xz*(15.23-q.y)/max(.075,r.y);
      vec2 ds=fract((l-vec2(-68.32,2.028))/vec2(1.276,1.782)+.5)-.5;
      float star=exp(-dot(ds,ds)*136.)*smoothstep(.061,.168,r.y);
      spec+=vec3(.523,.507,.45)*star*(1.-smoothstep(3.54,4.01,abs(l.y-4.7)));
    }
    spec+=stripe;
    spec+=.071*glint(r)+.05*edge;
    float slit=abs(fract(r.x*2.6+r.z*3.4+.043*coord.x)-.5);
    spec+=vec3(.103,.096,.081)*(1.-smoothstep(.017,.063,slit))*smoothstep(.33,.72,r.y)*min(1.,rim+.05);
  }else if(kind==11.){
    shade*=.99;
    spec+=.011*glint(r);
  }
  else if(kind==12.)shade=1.05;
  else if(kind==13.)shade+=.013*grain(coord*51.);
  else if(kind==15.){
    // Venetian blinds behind the glazed partitions. Filter the louvers at
    // grazing angles, then reflect a soft row of corridor luminaires.
    float u=vert.x;
    float slat=1.-smoothstep(.009,.044,fwidth(q.y));
    float highlight=cos(q.y*220.)*slat;
    float bay=sin(floor(u/1.21)*1.84);
    shade+=.067*bay+.045*highlight-.212*exp(-y*1.98);
    float sz=abs(n.x)>.57?abs(r.x):abs(r.z);
    float refl=abs(n.x)>.57?r.z:r.x;
    float fx=u+refl*4.38/max(.41,sz);
    float fy=y+r.y*4.38/max(.41,sz);
    float band=exp(-abs(fy-3.98)*.83)*(.64+.59*abs(bay));
    float pad=abs(fract(fx*.241)-.5);
    float spark=(1.-smoothstep(.169,.198,pad))*(1.-smoothstep(.113,.187,abs(fy-3.964)));
    spec+=vec3(.625,.734,.967)*(.129*band+.549*spark);
  }
  else if(kind==18.){
    // The black stainless returns mirror the long rows of linear fittings.
    // Project the sight ray onto a virtual ceiling at the current level.
    float lateral=abs(n.x)>.65?1.:0.;
    float ry=max(.014,r.y);
    vec2 l=q.xz+r.xz*(3.514-y)/ry;
    float fade=smoothstep(.016,.127,r.y);
    float wobble=.004*cos(14.*vert.y)+.006*cos(19.*vert.x+6.*vert.y);
    float across=mix(l.x,l.y,lateral)+wobble*(2.+dist);
    float along=mix(l.y,l.x,lateral);
    float d=abs(fract(across*.474)-.5);
    float blur=clamp(.56*fwidth(across)*.474,.001,.14);
    float bar=1.-smoothstep(.014-blur,.027+blur,d);
    float segment=1.-smoothstep(.323,.361,abs(fract(along*.33)-.5));
    float mask=fade*(1.-smoothstep(.064,.263,blur));
    float shape=bar*segment*mask;
    float sheen=.026*grain(vec2(.562*coord.x,1.45*coord.y))+.082*edge;
    vec3 reflected=vec3(.492,.54,.615)*(sheen+.055*fade+.007*abs(sin(coord.y*33.)));
    float join=seam(vert/vec2(1.395,1.157),.002);
    spec=(1.-join*.62)*(reflected+vec3(.731,.808,.939)*(.724*shape+.113*exp(-14.*d)*mask));
    shade*=.78;
  }else if(kind==19.){
    // Waxed reddish hardwood. Deeper shadows in recesses, broad white
    // strip highlights running across the smooth boards below the lights.
    float u=vert.x+.016*sin(vert.y*2.3+coord.x);
    float sw=grain(vec2(u*136.,vert.y*1.81))*.235+grain(vec2(u*35.,vert.y*.594))*.162;
    shade+=sw-.217;
    float k=abs(n.x)>.5?r.z:r.x;
    float l=abs(n.x)>.5?r.x:r.z;
    float t=(3.358-y)/max(.079,r.y);
    float line=abs(fract((vert.x+k*t)*.535)-.5);
    float sky=smoothstep(.03,.18,r.y)*(1.-smoothstep(2.,9.,t));
    spec+=vec3(1.,.86,.89)*sky*(.033+.122*exp(-line*9.3))*(.62+.38*cos(l*t*1.81));
    spec+=vec3(.025,.026,.037)*(.48+edge);
  }else if(kind==20.){
    float u=vert.y+.0019*sin(vert.x*7.+vert.y);
    float ring=grain(vec2(vert.x*.92,u*176.));
    float streak=grain(vec2(vert.x*1.622,u*32.));
    shade+=.206*(ring-.46)+.108*(streak-.463);
    shade-=.19*seam(vec2(vert.x*.125,u/.377),.00156);
    spec+=.016*edge;
  }
  if(kind==21.){
    // Dark aggregate surround in the lift recess. Keep the streaks
    // continuous across strips and break them at the stone joints.
    vec2 t=coord*vec2(13.29,23.14);
    float base=grain(t*.163),v=grain(t),speckle=grain(t*5.92);
    float vein=grain(vec2(t.x*.18,t.y*2.3+base*3.6));
    shade*=.681+.505*v+.321*(speckle-.5)+.304*(vein-.46);
    shade-=.21*seam(coord/vec2(.399,.831),.0021);
    spec+=vec3(.07,.066,.048)*(.4+glint(r))*(.47+vein)+.13*pow(speckle,7.);
  }else if(kind==22.){
    // Satin, horizontally brushed leaves, without decorative bars.
    float brushed=grain(vert*vec2(1.39,466.))-.5;
    float sheen=sin(24.*r.y+.047*sin(7.3*vert.y));
    float gradient=smoothstep(-.07,.38,r.y);
    float horizon=pow(.5+.5*sheen,10.)*smoothstep(-.2,.6,r.y);
    shade*=.57+.53*gradient+.132*brushed+.049*cos(47.*r.x);
    spec+=vec3(1.,.91,.85)*(.031+gradient*.128+.109*horizon+.055*brushed+.219*glint(r));
  }
  if(kind==23.){
    shade+=.072+.041*max(n.y,0.);
    spec+=vec3(.854,.925,1.)*(.073*edge+.114*glint(r)+.264*pow(max(0.,dot(r,normalize(vec3(.4,.78,.64)))),32.));
  }else if(kind==24.){
    vec2 joint=vec2(coord.x,y)/vec2(.601,.303);
    float grainy=grain(coord*vec2(18.,46.))-.5;
    shade+=.045+.048*grainy+.034*grain(coord*4.)-.245*seam(joint,.0031);
    spec+=.027*edge+.059*glint(r);
  }else if(kind==25.){
    shade=.624+.173*max(0.,r.y);
    spec+=.108*glint(r)+.091*edge;
  }
  float occlusion=1.;
  float base=level;
  if(hall){
    // Wall washers and pools of warmer light downstage.
    float ax=abs(q.x-54.93);
    float row=clamp((q.z-${auditorium.start}-smoothstep(${(crossover-.958).toFixed(3)},${(crossover+.958).toFixed(3)},q.z)*${auditorium.cross})/${auditorium.pitch},0.,23.);
    base=q.z<${auditorium.apron}&&ax<${auditorium.stairStart}?1.592:.60+floor(row+.5)*.15;
    float depthFromStage=(q.z-${(auditorium.apron-1.5).toFixed(3)})/4.8;
    float key=exp(-depthFromStage*depthFromStage)*exp(-ax*.045);
    float wash=.18*pow(.5+.5*cos(q.z*1.927),7.)*smoothstep(3.,8.,y);
    float scallop=.103*pow(.5+.5*cos(ax*2.911),4.)*smoothstep(3.,9.,y);
    if(kind!=2.){
      shade=.81*shade+.31*key+wash+scallop+.046*smoothstep(12.,29.,q.z);
      float mount=smoothstep(6.8,9.36,y),nz=clamp((q.z-18.)/4.06,.0,3.0);
      float cove=1.-smoothstep(.0,.46,abs(fract(nz-.046*ax*ax/12.)-.5));
      shade+=.112*mount;
      spec+=vec3(.059,.111,.188)*cove*mount*smoothstep(17.,19.,q.z)*(1.-smoothstep(31.,33.,q.z));
      if(q.z>34.)shade+=.237*pow(.5+.5*cos(q.x*1.887),4.)*smoothstep(4.2,8.5,y);
      if(q.z>15.&&abs(n.x)>.891&&ax>12.6)shade+=.108;
      if(kind==6.)shade+=.112+smoothstep(.63,.933,cos(ax*.988))*.452;
      shade-=.167*exp(-max(0.,(13.67-ax))*2.37)*exp(-max(0.,q.y-base)*1.48);
      if(q.z>${(auditorium.start-.66).toFixed(3)}&&q.y<base+1.23){
        float cushioning=clamp(q.y-base,0.,1.);
        shade+=.16*(cushioning-.57);
        spec+=vec3(.074,.032,.012)*max(dot(n,v),.0)*pow(cushioning,6.);
      }
      col*=vec3(1.046,.978,.934);
      col+=vec3(.083,.014,.013)*exp(-length(vec2(.44*ax,.19*(q.z-${auditorium.front}))));
    }
  }
  if(q.y>base-.06&&q.y<base+1.14){
    vec2 g=(q.xz+vec2(76.,42.))/vec2(152.,84.);
    float dark=texture2D(ground,clamp(g,vec2(.001),vec2(.999))).r;
    occlusion=1.-(1.-dark)*(1.-smoothstep(.0,.54,q.y-base))*(.209+.766*max(n.y,0.));
  }
  vec3 rgb=col*shade*vec3(1.,.994,.985);
  rgb=rgb*occlusion+spec;
  if(kind!=2.&&kind!=8.){
    // Each wing receives different amounts of daylight. Keep the two
    // stair wells continuous across levels and don't tint the lamp atlas.
    float ax=abs(q.x);
    float lum=.92+.08*day;
    float first=1.-smoothstep(4.22,6.,q.y);
    float east=smoothstep(39.,43.,q.x)*(1.-smoothstep(10.81,11.29,q.z));
    float west=(1.-smoothstep(-56.,-47.,q.x))*(1.-smoothstep(6.5,11.7,abs(q.z-7.23)));
    float gate=1.-smoothstep(-65.,-61.3,q.x);
    lum*=1.+.182*east*first+(.168-.192*gate)*west*(1.-smoothstep(6.,10.3,q.y));
    lum*=1.-.153*first*(1.-west)*(1.-east)*(1.-smoothstep(-7.,-1.,q.z));
    if(q.y>5.99&&q.y<10.46&&ax<10.14&&q.z< -10.15){
      float bounce=exp(-abs(q.z+14.061)*1.226)*exp(-max(0.,y-.3)*.648);
      rgb+=vec3(.088,.055,.021)*bounce;
    }
    lum*=1.-.075*smoothstep(4.6,6.21,q.y)*(1.-smoothstep(10.4,11.96,q.y))*smoothstep(11.4,20.,q.z)*(1.-smoothstep(7.,12.,ax));
    lum*=1.-.173*smoothstep(11.6,12.,q.y)*(1.-smoothstep(16.3,17.,q.y))*(1.-atrium)*smoothstep(9.,25.,ax);
    float wing=smoothstep(18.4,21.1,ax)*(1.-smoothstep(29.,32.,ax))*(1.-smoothstep(10.,13.,abs(local.z)));
    float upper=smoothstep(36.64,37.,q.y);
    lum*=1.-.134*smoothstep(21.6,22.,q.y)*wing;
    lum*=1.-.315*upper*smoothstep(10.,15.8,q.z);
    lum*=1.-.057*upper*(1.-smoothstep(-14.,-4.,q.z));
    lum*=1.+.084*smoothstep(16.6,17.,q.y)*(1.-upper)*smoothstep(11.64,15.32,abs(local.z))*(1.-smoothstep(9.,17.,ax));
    float media=q.y>5.981&&q.y<10.4&&((q.x< -34.2&&q.x> -42.5&&q.z< -4.66&&q.z> -21.8)||(q.z>16.&&q.x< -59.4)||(q.z>27.&&q.x< -42.21))?1.:0.;
    lum*=1.+media*(.071+.16*smoothstep(1.86,2.941,y));
    if(q.y>11.98&&q.y<15.54){
      // Track lights at the red gallery and warm lightbox at the vessel.
      float x=abs(q.z+1.371);
      if(q.x>34.9&&q.x<58.23&&q.z<2.47&&q.z> -13.82){
        float rim=exp(-abs(3.67-x)*.642);
        float cove=exp(-abs(2.86-y)*2.481);
        lum*=1.+.086+rim*cove*(.258+.163*pow(.5+.5*cos(q.x*2.483),4.));
        rgb+=vec3(.157,.119,.107)*rim*cove;
      }
      if(abs(q.x+32.11)<5.1&&abs(q.z+1.03)<6.18){
        float beam=exp(-abs(q.x+35.494)*1.33)*exp(-abs(y-2.49)*.916);
        lum*=.951+.364*beam;
        rgb+=vec3(.237,.095,.02)*beam;
      }
    }
    if(q.y>=16.98&&q.y<21.86&&abs(local.z)<10.05&&ax>17.){
      // Concentrated linear luminaires above the paired hardwood cabinets.
      float rear=local.z*sign(q.x);
      float beam=exp(-abs(rear-(q.x>0.?6.639:8.077))*1.13);
      float gloss=beam*exp(-abs(y-2.605)*1.794);
      if(kind==19.)rgb+=vec3(.121,.082,.099)*gloss*pow(max(0.,cos(q.x*1.463)),3.);
      if(kind==6.)lum*=.83;
      if(y>3.23&&kind==4.)lum*=.91;
    }
    // Opaque bands on the upper floors are flanked by bright
    // window desks. The blinds admit diffuse light from the sides.
    if(q.y>16.97&&q.y<40.57){
      float northSouth=smoothstep(10.77,18.22,abs(local.z));
      float sideDay=smoothstep(18.42,29.372,ax)*(1.-smoothstep(8.91,13.21,abs(local.z)));
      float skylight=max(northSouth,sideDay);
      float fromWindow=max(0.,max(n.x*sign(q.x)*sideDay,n.z*sign(local.z)*northSouth));
      lum*=1.+(.095+.173*skylight+.065*fromWindow)*(.57+.43*day);
      if(y<3.27&&kind==6.)lum*=1.+.074*skylight;
      if(kind==4.&&y>3.)lum*=1.126;
      if(kind==10.&&ax<1.21)lum*=.856;
      rgb+=vec3(.008,.009,.013)*skylight*above*day;
    }
    if(q.y>36.95){
      float nearWall=smoothstep(10.4,13.86,abs(local.z));
      if(kind==14.){
        rgb=rgb*vec3(.99,1.074,1.188)+vec3(.037,.046,.061);
        float joint=seam(q.xz/vec2(.167,1.674),.002);
        rgb-=.018*joint;
      }
      if(kind==7.&&abs(local.z)<11.&&ax<8.5){
        rgb*=.823+.132*above;
        rgb+=.016*abs(sin(q.x*7.22+q.y*.63));
      }
      if(q.y>40.25){
        if(kind==4.&&abs(n.y)<.5){
          float bar=pow(max(0.,cos(q.x*.571+2.681)),10.);
          float circ=exp(-abs(mod(q.y-2.,5.)-4.78)*1.763);
          rgb+=vec3(.213,.227,.279)*bar*circ;
        }
        rgb*=.83-.153*nearWall;
      }
      if(q.y<40.526&&abs(q.x)<12.&&q.z< -10.)lum*=1.+.217*nearWall;
    }
    rgb*=lum;
  }
  // One strip per reader, carried by an instanced desk. Work in that side's
  // local frame, so the opposite seat and the next bank do not light up.
  if(kind==26.)rgb=vec3(.462,.459,.436);
  if(taskLamp.x>.0&&abs(q.y-level-1.)<.48&&all(lessThan(abs(q.xz-reader.xy),vec2(.94)))){
    vec2 relative=q.xz-reader.xy;
    float lateral=dot(relative,vec2(reader.w,-reader.z));
    float depth=dot(relative,reader.zw);
    float halfwidth=taskLamp.y;
    if(kind==26.&&depth>0.&&abs(lateral)<halfwidth){
      rgb=vec3(.60,.59,.56)+taskLamp.x*vec3(1.31,1.22,1.05);
    }else if(depth>-.012&&depth<.793&&q.y-level<1.327&&kind!=2.){
      float crossFade=1.-smoothstep(halfwidth*.27,halfwidth*1.29,abs(lateral));
      float cone=exp(-pow(abs((depth-.276)*2.74),2.))*smoothstep(-.012,.067,depth);
      vec3 aim=normalize(vec3(-relative.x*.36,1.33-y,-relative.y*.36));
      float incidence=.29+.71*max(dot(n,aim),.0);
      float localPool=taskLamp.x*crossFade*cone*incidence*smoothstep(.554,.751,y);
      vec3 lightGain=localPool*(.493*col+.054)*vec3(1.,.897,.793);
      rgb+=lightGain*max(vec3(.11),1.-rgb*.711);
    }
  }
  rgb=mix(rgb,vec3(.89,.896,.893),smoothstep(20.,138.,dist)*.083);
  if(kind==25.&&reflecting<.5&&wallReflection>.5&&abs(dot(wallPlane,vec4(P,1.)))<.025){
    vec4 t=reflectMatrix*vec4(P,1.);
    vec2 a=t.xy/t.w*.5+.5;
    if(t.w>.0&&min(a.x,a.y)>.0&&max(a.x,a.y)<1.){
      vec3 mirrorLight=texture2D(mirror,a).rgb;
      rgb=mix(rgb,mirrorLight*vec3(.928,.962,.978),.90)+vec3(.008,.016,.016);
    }
  }
  // A gentle shoulder on pale floors preserves the ceiling lights.
  if(kind!=2.){
    rgb=max(vec3(.002),rgb-.014);
    rgb=mix(rgb,.859+vec3(.13)*(vec3(1.)-exp(-max(rgb-.859,vec3(0.))*7.15)),step(.859,rgb));
  }
  // Reserve the top end of the 8-bit reflection buffer for emitting surfaces.
  if(reflecting>.5&&kind!=2.&&kind!=8.)rgb=min(rgb,vec3(.77));
  gl_FragColor=vec4(max(rgb,vec3(0.)),alpha);
  #include <colorspace_fragment>
}
`;
// Per-level irradiance from actual luminaire placements. Broad and narrow
// lobes are separately stored, allowing ceilings and table tops to respond
// differently without hundreds of live point lights.
function pools(plan,f){
  const scale=5,W=152*scale,D=84*scale;
  const pixels=new Uint8Array(W*D*4);
  const add=(x,z,r,strength)=>{
    const u=(x+76)*scale,v=(z+42)*scale,d=Math.ceil(r*scale),loX=Math.max(0,Math.floor(u-d)),hiX=Math.min(W,Math.ceil(u+d));
    for(let j=Math.max(0,Math.floor(v-d));j<Math.min(D,Math.ceil(v+d));j++){
      for(let i=loX;i<hiX;i++){
        const k=(i+j*W)*4,t=((i-u)**2+(j-v)**2)/(d*d);
        if(t>=1)continue;
        pixels[k]=Math.min(255,pixels[k]+strength*(1-t)**2);
        pixels[k+1]=Math.min(255,pixels[k+1]+158*Math.exp(-t*14.9));
        pixels[k+3]=255
      }
    }
  };
  const used=new Set();
  for(const [n,id,x,y,z] of plan.fittings){
    if(n!==f)continue;
    const kind=plan.components[id]?.[1];
    const inset=kind.startsWith('recess'),pin=kind==='downlight';
    if(!inset&&!pin&&!['strip','bar','square'].includes(kind))continue;
    const u=z+433;
    if(!inset&&!pin&&(
      f===1&&x>westService.x+4.93&&x<westService.x+14.7&&u<westService.z-1.2&&u>westService.z-9.96||
      f===1&&Math.abs(x)<16.25&&Math.abs(u+13.76)<8.61||
      f===2&&(Math.abs(x)<18.21&&u>11.64&&u<24.03||Math.abs(x)<10.67&&Math.abs(u+19.604)<4.91)))continue;
    const key=x+','+z;
    if(used.has(key))continue;
    used.add(key);
    add(x,u,pin?1.16:inset?3.18:3.55,pin?105:inset?137:149)
  }
  // Skylight and light well supply the central void.
  if(f===2||f===8)for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)add(i*5.85,j*5.842-1.5,7.86,131);
  if(f===1)for(let j=0;j<5;j++){
    add(-64+j*4.37,westWell.center,6.5,132);
    add(64-j*4.37,eastWell.center,8.77,107)
  }
  if(f===2){
    // Luminous plinth under the desk and the twelve north-wall lightboxes.
    for(let j=0;j<12;j++)add((j-5.5)*1.218,-13.816,2.228,69);
    for(let i=0;i<8;i++)add(-10.7+3.04*i,22.541,3.17,74)
  }
  if(f===3){
    for(const [name,l,t,r,b] of plan.floors[f].zones)if(name.startsWith('研讨室 ')){
      add((l+r)*.5,(t+b)*.5,3.425,127)
    }
    for(let i=0;i<9;i++)add(-13.9+i*3.451,16.66,3.739,96)
  }
  if(f===1){
    const {x,z}=westService;
    for(let j=0;j<11;j++)add(x+5.381+j*.864,z-9.375,1.376,119);
    for(let i=0;i<4;i++)for(let s of [-5.366,-8.36,-2.11,1.272])add(x+6.89+i*2.811,z+s,3.373,146)
  }
  const tex=new T.DataTexture(pixels,W,D,T.RGBAFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex
}
function occlusion(plan,f){
  const c=document.createElement('canvas');c.width=152*16;c.height=84*16;
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  ctx.scale(16,16);ctx.translate(76,42);
  for(let [l,t,r,b] of plan.floors[f].blocks){
    for(const [s,k] of [[.64,.027],[.38,.057],[.23,.079],[.125,.094],[.065,.153],[.026,.204],[.003,.164]]){
      ctx.fillStyle='rgba(0,0,0,'+k+')';ctx.beginPath();ctx.roundRect(l-s,t-s,r-l+2*s,b-t+2*s,s);ctx.fill()
    }
  }
  const rgba=ctx.getImageData(0,0,c.width,c.height).data;
  const red=new Uint8Array(c.width*c.height);
  for(let i=0;i<red.length;i++)red[i]=rgba[i*4];
  const tex=new T.DataTexture(red,c.width,c.height,T.RedFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex
}
const kinds=['内装','清玻璃','照明','拉丝钢','木皮','抛光砖','地胶','织物','窗景','吊顶','米黄石材','书脊','导视','素色','木地板','百叶','磨砂隔板','茶色玻璃','黑镜钢','红木漆','栗木端板','深啡洞石','电梯门钢','卫生陶瓷','墙面瓷砖','银镜玻璃','阅读灯'];
const U=value=>({value});
import {slideOffset} from './hall-actions.js';
import {leafAngle} from './hall-hinges.js';
export function buildHallScene(scene,renderer,camera,gltf,plan){
  const root=new T.Group(),outside=[...scene.children];
  root.name='图书馆室内';scene.add(root);
  const shared={reader:U(new T.Vector4()),taskLamp:U(new T.Vector2()),day:U(1),level:U(6),mirrorY:U(6),wallPlane:U(new T.Vector4()),wallReflection:U(0),reflecting:U(0),ground:U(null),irradiance:U(null),strength:U(0),mirror:U(null),reflectMatrix:U(new T.Matrix4())};
  const materials=new Map(),protos=new Map(),parts=[],meshes=[];
  gltf.scene.traverse(o=>{if(o.isMesh)meshes.push(o)});
  for(const o of meshes){
    const src=o.material,kind=src.userData.inside||plan.components[o.userData.proto]?.[0]||o.userData.kind?.split('／').at(-1);
    if(!materials.has(src)){
      const k=kinds.indexOf(kind);
      if(k<0)throw Error('无法识别室内材质 '+src.name);
      if(src.map)src.map.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());
      const mat=new T.ShaderMaterial({
        name:'馆内 · '+kind,vertexShader:vs,fragmentShader:fs,
        defines:src.map?{ATLAS:1}:{},
        uniforms:{...shared,kind:U(k),image:U(src.map)},
        side:T.DoubleSide,transparent:k===1||k===16||k===17,depthWrite:k!==1&&k!==16&&k!==17,forceSinglePass:true
      });
      materials.set(src,mat)
    }
    o.material=materials.get(src);
    const tag=o.userData.proto;
    if(tag){protos.set(tag,o);continue}
    let [,n,title]=o.userData.kind.split('／');
    const floor=Number(n);
    const gallery=/中庭回廊|中庭悬梯|冥想空间与吊顶|中庭采光顶/.test(title);
    parts.push({floor,o,gallery,title});
    root.add(o)
  }
  const cells=new Map(),m=new T.Object3D(),leaves=[],sliders=[];
  for(const r of plan.fittings){
    const [n,id,x,y,z]=r,desc=plan.components[id][1];
    const detail=/case|seat|table|pushCart|reading|plant|sofa|blueGate|foldDesk/.test(desc);
    const group=n+'-'+id+(detail?'-'+Math.floor(x/25)+'-'+Math.floor((z+433)/25):'');
    if(!cells.has(group))cells.set(group,[]);
    cells.get(group).push(r)
  }
  for(const rows of cells.values()){
    const [floor,id]=rows[0],src=protos.get(id),title=plan.components[id][1];
    if(title.startsWith('slide:')){
      const [,type,sign]=title.split(':');
      for(const [,,x,y,z,s,a,sy] of rows){
        const o=new T.Mesh(src.geometry,src.material);
        o.position.set(x,y,z);o.rotation.y=a;o.scale.set(s,sy,s);o.name=title;
        sliders.push({o,floor,x,z,dx:Math.cos(a),dz:-Math.sin(a),type,dir:+sign});
        parts.push({o,floor,title});root.add(o)
      }
      continue
    }
    if(title.startsWith('swing:')){
      for(const [, ,x,y,z,s,a,sy] of rows){
        const o=new T.Mesh(src.geometry,src.material);
        o.position.set(x,y,z);o.rotation.y=a;o.scale.set(s,sy,s);
        leaves.push({o,title,floor,x,z,a});
        parts.push({o,floor,title});root.add(o)
      }
      continue
    }
    const o=new T.InstancedMesh(src.geometry,src.material,rows.length);
    rows.forEach(([f,k,x,y,z,s,a,sy],i)=>{
      m.position.set(x,y,z);m.rotation.y=a;m.scale.set(s,sy,s);m.updateMatrix();o.setMatrixAt(i,m.matrix)
    });
    o.computeBoundingSphere();o.name=title;
    const detail=/case|seat|table|pushCart|reading|plant|sofa|blueGate|foldDesk/.test(title);
    parts.push({o,floor,detail,gallery:/railing|strip|bar|air|circular|downlight|recess/.test(title),title});
    root.add(o)
  }
  const ground=new Map(),fields=new Map();
  const reflector=new T.PerspectiveCamera();
  let target=null,oldMask=null;
  function exterior(visible){
    if(visible&&oldMask){outside.forEach((o,i)=>o.visible=oldMask[i]);oldMask=null}
    else if(!visible&&!oldMask){oldMask=outside.map(o=>o.visible);outside.forEach(o=>o.visible=false)}
  }
  // The window panels supply their own distant views. Only the six open
  // entrances need the full campus behind them. Bound the entire vestibule
  // at each facade, leaving space on all sides for the threshold and jambs.
  const gate=(x,z,w,d,low,high)=>new T.Box3(
    new T.Vector3(x-w/2,low,z-433-d/2),new T.Vector3(x+w/2,high,z-433+d/2)
  );
  const south=gate(0,32,21,4.9,5.5,11.5);
  const north=gate(0,-36.8,5,10.5,.1,5.4);
  const east=gate(71,-2.956,6.2,5.2,.1,5.4);
  const west=gate(-71,-2.956,6.2,5.2,.1,5.4);
  const view=new T.Frustum(),clip=new T.Matrix4();
  const pos=new T.Vector3(),facing=new T.Vector3(),normal=new T.Vector3(),gaze=new T.Vector3();
  const testSphere=new T.Sphere();
  function closestMirror(f){
    // A bathroom or cab can reuse the floor reflection target. Neighbouring
    // panes on a shared wall sample the same world-space projection.
    let best=null,score=3.37;
    camera.getWorldDirection(facing);
    for(const q of plan.mirrors){
      if(q.f!==f||Math.abs(q.x-camera.position.x)>3.44||Math.abs(q.z-433-camera.position.z)>3.44)continue;
      pos.set(q.x,plan.levels[f]+q.y,q.z-433);
      normal.set(Math.sin(q.a),0,Math.cos(q.a));
      testSphere.center.copy(pos);testSphere.radius=.53*Math.hypot(q.w,q.h);
      if(!view.intersectsSphere(testSphere))continue;
      const h=gaze.subVectors(camera.position,pos).dot(normal),d=gaze.length();
      if(h<.075||d>3.29||gaze.dot(facing)>-.057)continue;
      const k=d+.39*gaze.dot(facing)/d;
      if(k<score){score=k;best=q}
    }
    if(!best)return false;
    pos.set(best.x,plan.levels[f]+best.y,best.z-433);
    normal.set(Math.sin(best.a),0,Math.cos(best.a));
    shared.wallPlane.value.set(normal.x,0,normal.z,-normal.dot(pos));
    reflector.position.addScaledVector(normal,-2*gaze.subVectors(camera.position,pos).dot(normal));
    reflector.lookAt(facing.reflect(normal).add(reflector.position));
    return true
  }
  // One pair of inset readouts follows the occupied car. The GLB keeps
  // the per-floor printed indicators for non-interactive viewers.
  const display=new T.Group(),canvas=document.createElement('canvas');
  canvas.width=256;canvas.height=136;
  const g=canvas.getContext('2d'),led=new T.CanvasTexture(canvas);
  led.colorSpace=T.SRGBColorSpace;
  const displayPaint=new T.MeshBasicMaterial({map:led,toneMapped:false});
  for(const [x,y,z,w,h] of [[0,2.414,-.462,.369,.157],[-.804,1.92,-.519,.184,.165]]){
    const readout=new T.Mesh(new T.PlaneGeometry(w,h),displayPaint);
    readout.position.set(x,y,z);readout.rotation.y=Math.PI;
    display.add(readout)
  }
  const bulb=new T.Mesh(new T.RingGeometry(.032,.037,20),new T.MeshBasicMaterial({color:'#8df3ff',side:T.DoubleSide,toneMapped:false}));
  display.add(bulb);root.add(display);
  let digits='';
  function showFloor(ride,base){
    display.visible=!!ride;if(!ride)return;
    display.position.set(ride.x,base,ride.z-433);display.rotation.y=ride.a;
    const key=(ride.arrived?'':ride.to>ride.from?'▲':'▼')+' '+ride.level+'F';
    bulb.position.set(-.804-((ride.to-1)%2-.5)*.104,.884+.138*Math.ceil(ride.to/2),-.524);
    if(key===digits)return;
    digits=key;
    g.fillStyle='#17212f';g.fillRect(0,0,256,136);
    g.fillStyle='#bbf3ff';g.font='bold 84px Arial';g.textAlign='center';g.textBaseline='middle';
    g.fillText(key,128,69,239);led.needsUpdate=true
  }
  function prepare(state,p,quality,day,ride,desk,setting){
    const z=p.z+433,x=Math.abs(p.x),f=state?.f??(z>29&&x<16?2:1);
    const near=(z>27.8&&z<65&&x<16.3)||(z< -29.1&&z> -62&&x<10.74)||(z<3.653&&z> -10.652&&x>64.8&&x<96);
    const used=!!state||(near&&p.y<16);
    // Keep the exterior present along the sight lines through all four
    // vestibules, including the base of the west stair. A distance-only
    // cutoff left black openings behind the glazed inner gates.
    if(state)view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const outsideView=!state||
      f===2&&x<25&&z>-.5&&view.intersectsBox(south)||
      f===1&&((x<23&&z< -8||near)&&view.intersectsBox(north)||
              (x>37&&z<10&&z> -14||Math.abs(z+2.956)<4.45)&&
              (view.intersectsBox(west)||view.intersectsBox(east)));
    root.visible=used;exterior(outsideView);
    if(!used)return;
    if(!ground.has(f))ground.set(f,occlusion(plan,f));
    showFloor(ride,plan.levels[f]);
    shared.ground.value=ground.get(f);
    if(!fields.has(f))fields.set(f,pools(plan,f));
    shared.irradiance.value=fields.get(f);
    shared.day.value=day;shared.level.value=plan.levels[f];
    if(desk){
      const [x,z,a,half]=desk;
      shared.reader.value.set(x,z,Math.sin(a),Math.cos(a));
      shared.taskLamp.value.set([.93-.36*day,1.19,.377,0][setting],half)
    }else shared.taskLamp.value.set(0,0);
    for(const q of parts){
      const {floor,o,gallery,detail,title}=q;
      const adjacent=Math.abs(floor-f);
      const g=(gallery||/南借阅区|北借阅区|报刊阅览区/.test(title))&&f>1&&(floor>1||floor===f-1);
      let show=adjacent===0||g||adjacent===1&&!detail||f<3&&floor<=3&&x>39&&!detail;
      if(f===1&&x<38&&floor>1&&!(floor===2&&x>12&&z> -11.6&&z<7.7))show=false;
      if((f===1||f===2)&&floor===f+1&&x>31&&z> -16.7&&z<28.4)show=true;
      if(detail&&show){
        const b=o.boundingSphere;
        if(b&&b.center.distanceTo(camera.position)>b.radius+(quality===0?22:quality===1?36:52))show=false
      }
      o.visible=show
    }
    for(const {o,title,floor,x,z,a} of leaves){
      if(o.visible)o.rotation.y=f===floor?leafAngle(title,x,z,a,p.x,p.z):a
    }
    for(const {o,floor,x,z,dx,dz,type,dir} of sliders){
      if(!o.visible)continue;
      const u=p.x-x,v=p.z-z,side=Math.abs(u*dx+v*dz),depth=-u*dz+v*dx;
      const car=type==='lift';
      const riding=car&&ride&&Math.hypot(ride.x-x,ride.z-433-z)<.03;
      const shift=slideOffset(type,dir,side,depth,floor===f,riding?ride.open:null);
      o.position.x=x+dx*shift;o.position.z=z+dz*shift;
    }
    shared.strength.value=0;shared.wallReflection.value=0;
    if(state&&quality>=1&&Math.abs(state.y-plan.levels[f])<.064&&camera.rotation.x<.843){
      if(!target){
        target=new T.WebGLRenderTarget(480,270,{depthBuffer:true,colorSpace:T.SRGBColorSpace});
      }
      const w=quality>=3?896:quality===2?576:352;
      target.setSize(w,Math.min(1080,Math.round(w/camera.aspect)));
      shared.mirrorY.value=(f===3&&Math.hypot(p.x+32.112,z+1.03)<7.8)?12.345:plan.levels[f];
      reflector.copy(camera);
      const wall=closestMirror(f);
      if(!wall){
        reflector.position.y=2*shared.mirrorY.value-camera.position.y;
        reflector.rotation.set(-camera.rotation.x,camera.rotation.y,0,'YXZ')
      }else shared.wallReflection.value=1;
      reflector.updateMatrixWorld(true);
      shared.reflectMatrix.value.multiplyMatrices(reflector.projectionMatrix,reflector.matrixWorldInverse);
      const hide=[];
      for(const q of parts)if(q.o.visible&&(q.floor<f||q.detail&&q.o.boundingSphere?.center.distanceTo(camera.position)>q.o.boundingSphere?.radius+13)){hide.push(q.o);q.o.visible=false}
      const prev=renderer.getRenderTarget(),shadow=renderer.shadowMap.enabled;
      exterior(false);renderer.shadowMap.enabled=false;
      shared.reflecting.value=1;shared.mirror.value=null;
      renderer.setRenderTarget(target);renderer.render(scene,reflector);renderer.setRenderTarget(prev);
      shared.reflecting.value=0;shared.mirror.value=target.texture;shared.strength.value=wall?0:1;
      renderer.shadowMap.enabled=shadow;for(const o of hide)o.visible=true;exterior(outsideView)
    }
  }
  root.visible=false;
  return {prepare,root}
}
