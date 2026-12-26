import * as T from 'three';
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
uniform float day,level,kind,reflecting,strength;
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
  if(reflecting>.5&&P.y<=level+.045)discard;
  vec3 n=gl_FrontFacing?N:-N;
  vec3 v=normalize(cameraPosition-P);
  vec3 q=P+vec3(0.,0.,433.);
  vec3 local=vec3(q.x,q.y,q.z+1.5);
  vec3 col=C;float alpha=1.;
  #ifdef ATLAS
    col*=texture2D(image,st).rgb;
  #endif
  float y=q.y-((q.y<5.97)?.6:(q.y<11.97)?6.:12.+5.*floor((q.y+.032-12.)/5.));
  bool hall=q.x>41.26&&q.x<68.61&&q.z>5.31&&q.z<36.425&&q.y<11.53;
  if(hall)y=q.y-.60;
  float above=clamp(y*.281,0.,1.);
  float border=max(abs(local.x)/16.,abs(local.z)/10.);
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
  shade+=.059*pool+.055*sin(.43*q.z+.16*q.x)+.021*cos(q.x*.717);
  shade+=.122*atrium*(.26+day*.74);
  shade-=.215*(1.-smoothstep(0.,.483,y))*(1.-abs(n.y));
  shade+=.045*smoothstep(.943,1.,abs(nUp));
  vec2 planUV=(q.xz+vec2(76.,42.))/vec2(152.,84.);
  vec3 field=texture2D(irradiance,planUV).rgb;
  float closeLevel=1.-smoothstep(3.75,5.16,abs(q.y-level));
  float spot=field.r*.41+field.g*.25;
  float rim=field.g*field.g;
  float flux=closeLevel*(spot-.248);
  shade+=flux*(.67+.26*nUp+.314*above);
  shade-=.119*max(0.,-n.y);
  float indirect=pow(max(0.,dot(normalize(vec3(.27,.88,.19)),n)),2.);
  shade+=.072*indirect-.037;
  float edgeTint=0.;
  vec3 spec=vec3(.024,.025,.026)*rim*closeLevel;
  vec3 stripe=vec3(.968,.978,1.)*(.058+.086*edge)*glint(r);
  if(q.y<12.&&abs(local.z)>16.&&abs(local.x)<10.){
    float gateZ=q.y<5.98?-22.421:23.45;
    float gateDist=(q.z-gateZ)/1.085;
    float blue=exp(-gateDist*gateDist)*exp(-max(0.,y-.62)*1.84);
    spec+=vec3(.008,.071,.24)*blue;
  }
  // Material IDs are shared across all instanced fittings and static floors.
  if(kind==1.){ // clear and blue-tinted safety glass
    alpha=.168+.387*edge;
    spec+=.331*glint(r)+.038;
    col=mix(col,vec3(.46,.632,.657),.19);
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
      vec2 t=q.xz/.9;
      shade-=.47*seam(t,.00233)+.045*hash(floor(t));
      shade+=.022*(fleck-.45)+.011*sin(q.x*13.+q.z*6.+grain(q.xz*2.));
      shade*=mix(.717,.846,atrium);
    }else if(kind==6.){
      shade=.853*shade+.093*(fleck-.5)-.077*seam(q.xz/1.2,.0009);
    }else{
      shade*=.892;
      shade-=.109*seam(q.xz/vec2(.1753,4.207),.0034);
    }
    float weight=strength*(1.-reflecting)*(1.-smoothstep(.02,.15,abs(level-q.y)));
    if(weight>.001){
      vec4 screen=reflectMatrix*vec4(P,1.);
      vec2 a=screen.xy/screen.w*.5+.5;
      if(min(a.x,a.y)>.001&&max(a.x,a.y)<.999){
        vec2 dv=vec2(.0018,.0039)*(1.+.73*edge);
        vec3 core=texture2D(mirror,a).rgb;
        vec3 m=core*.41;
        m+=.148*(texture2D(mirror,a+dv).rgb+texture2D(mirror,a-dv).rgb+
                  texture2D(mirror,a+vec2(dv.x,-dv.y)).rgb+texture2D(mirror,a+vec2(-dv.x,dv.y)).rgb);
        float f=weight*(kind==5.?.176:kind==14.?.070:.046);
        col=mix(col,m,f*(.73+edge*.71));
        float gloss=kind==5.?.814:kind==14.?.235:.115;
        spec+=max(mix(m,core,.68)-vec3(.762),vec3(0.))*gloss;
      }
    }
  }else if(kind==7.){ // woven upholstery
    shade+=.078*(grain(coord*361.)-.43);
    spec+=.037*edge;
  }else if(kind==8.){ // roller shade over window
    float fall=smoothstep(-.27,1.,v.y+.223);
    col=mix(vec3(.158,.211,.232),vec3(.874,.926,.968),day)*(.81+.22*above);
    shade=1.039+.109*above+.013*fall;
    spec+=.074*glint(r)+.025*edge;
  }else if(kind==9.){ // perforated acoustic ceiling and panel joints
    vec2 uv=coord/.604;
    float dotpitch=length(abs(fract(coord*36.)-.5));
    float moire=1.-smoothstep(.0015,.0095,max(fwidth(coord.x),fwidth(coord.y)));
    shade-=.219*seam(uv,.0021)+.188*mix(.093,1.-smoothstep(.088,.25,dotpitch),moire);
    shade+=abs(n.y)>.5?.027:.015;
  }else if(kind==10.){ // light limestone
    float a=grain(coord*.82),b=grain(coord*7.1);
    shade+=.066*a+.024*b-.051-.294*seam(coord/vec2(1.062,.694),.00151);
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
  float occlusion=1.;
  float base=level;
  if(hall){
    // Wall washers and pools of warmer light downstage.
    float ax=abs(q.x-54.93);
    float row=clamp((q.z-14.064-smoothstep(23.49,25.54,q.z)*1.184)/.857,0.,23.);
    base=q.z<11.65&&ax<7.51?1.592:.60+floor(row+.5)*.172;
    float depthFromStage=(q.z-10.15)/5.8;
    float key=exp(-depthFromStage*depthFromStage)*exp(-ax*.045);
    float wash=.18*pow(.5+.5*cos(q.z*1.927),7.)*smoothstep(3.,8.,y);
    float scallop=.103*pow(.5+.5*cos(ax*2.911),4.)*smoothstep(3.,9.,y);
    if(kind!=2.){
      shade=.84*shade+.33*key+wash+scallop-.061*smoothstep(14.,34.,q.z);
      shade-=.167*exp(-max(0.,(13.67-ax))*2.37)*exp(-max(0.,q.y-base)*1.48);
      if(q.z>13.4&&q.y<base+1.23){
        float cushioning=clamp(q.y-base,0.,1.);
        shade+=.16*(cushioning-.57);
        spec+=vec3(.074,.032,.012)*max(dot(n,v),.0)*pow(cushioning,6.);
      }
      col*=vec3(1.069,.969,.869);
      col+=vec3(.083,.014,.013)*exp(-length(vec2(.44*ax,.19*(q.z-5.36))));
    }
  }
  if(q.y>base-.06&&q.y<base+1.14){
    vec2 g=(q.xz+vec2(76.,42.))/vec2(152.,84.);
    float dark=texture2D(ground,clamp(g,vec2(.001),vec2(.999))).r;
    occlusion=1.-(1.-dark)*(1.-smoothstep(.0,.85,q.y-base))*(.36+.61*max(n.y,0.));
  }
  vec3 rgb=col*shade*vec3(1.,.994,.985);
  rgb=rgb*occlusion+spec;
  if(kind!=2.&&kind!=8.){
    // Each wing receives different amounts of daylight. Keep the two
    // stair wells continuous across levels and don't tint the lamp atlas.
    float ax=abs(q.x);
    float lum=.92+.08*day;
    float first=1.-smoothstep(4.22,6.,q.y);
    float east=smoothstep(39.,43.,q.x)*(1.-smoothstep(3.9,5.24,q.z));
    float west=(1.-smoothstep(-56.,-47.,q.x))*(1.-smoothstep(3.,11.,abs(q.z+1.45)));
    lum*=1.+.295*east*first+.205*west*(1.-smoothstep(6.,10.3,q.y));
    lum*=1.-.153*first*(1.-west)*(1.-east)*(1.-smoothstep(-7.,-1.,q.z));
    lum*=1.-.151*smoothstep(4.6,6.21,q.y)*(1.-smoothstep(10.4,11.96,q.y))*smoothstep(11.4,20.,q.z)*(1.-smoothstep(7.,12.,ax));
    lum*=1.-.173*smoothstep(11.6,12.,q.y)*(1.-smoothstep(16.3,17.,q.y))*(1.-atrium)*smoothstep(9.,25.,ax);
    float wing=smoothstep(18.4,21.1,ax)*(1.-smoothstep(29.,32.,ax))*(1.-smoothstep(10.,13.,abs(local.z)));
    float upper=smoothstep(36.64,37.,q.y);
    lum*=1.-.134*smoothstep(21.6,22.,q.y)*wing;
    lum*=1.-.315*upper*smoothstep(10.,15.8,q.z);
    lum*=1.-.057*upper*(1.-smoothstep(-14.,-4.,q.z));
    lum*=1.+.084*smoothstep(16.6,17.,q.y)*(1.-upper)*smoothstep(11.64,15.32,abs(local.z))*(1.-smoothstep(9.,17.,ax));
    rgb*=lum;
  }
  rgb=mix(rgb,vec3(.89,.896,.893),smoothstep(20.,138.,dist)*.083);
  // A gentle shoulder on pale floors preserves the ceiling lights.
  if(kind!=2.){
    rgb=max(vec3(.002),rgb-.014);
    rgb=mix(rgb,.859+vec3(.13)*(vec3(1.)-exp(-max(rgb-.859,vec3(0.))*7.15)),step(.859,rgb));
  }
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
    if(!['strip','bar','square'].includes(kind))continue;
    const key=x+','+z;
    if(used.has(key))continue;
    used.add(key);
    add(x,z+433,3.55,149)
  }
  // Skylight and light well supply the central void.
  if(f===2||f===8)for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)add(i*5.85,j*5.842-1.5,7.86,131);
  if(f===1)for(let j=0;j<4;j++)add(-62+j*4.37,0,6.5,132);
  const tex=new T.DataTexture(pixels,W,D,T.RGBAFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex
}
function occlusion(plan,f){
  const c=document.createElement('canvas');c.width=152*10;c.height=84*10;
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  ctx.scale(10,10);ctx.translate(76,42);
  for(let [l,t,r,b] of plan.floors[f].blocks){
    for(const [s,k] of [[.54,.04],[.32,.064],[.19,.087],[.116,.112],[.052,.153],[.006,.154]]){
      ctx.fillStyle='rgba(0,0,0,'+k+')';ctx.beginPath();ctx.roundRect(l-s,t-s,r-l+2*s,b-t+2*s,s);ctx.fill()
    }
  }
  const tex=new T.CanvasTexture(c);tex.flipY=false;return tex
}
const kinds=['内装','清玻璃','照明','拉丝钢','木皮','抛光砖','地胶','织物','窗景','吊顶','米黄石材','书脊','导视','素色','木地板','百叶'];
const U=value=>({value});
export function buildHallScene(scene,renderer,camera,gltf,plan){
  const root=new T.Group(),outside=[...scene.children];
  root.name='图书馆室内';scene.add(root);
  const shared={day:U(1),level:U(6),reflecting:U(0),ground:U(null),irradiance:U(null),strength:U(0),mirror:U(null),reflectMatrix:U(new T.Matrix4())};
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
        side:T.DoubleSide,transparent:k===1,depthWrite:k!==1,forceSinglePass:true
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
  const cells=new Map(),m=new T.Object3D();
  for(const r of plan.fittings){
    const [n,id,x,y,z]=r,desc=plan.components[id][1];
    const detail=/case|seat|table|pushCart|reading|plant|sofa|blueGate|foldDesk/.test(desc);
    const group=n+'-'+id+(detail?'-'+Math.floor(x/25)+'-'+Math.floor((z+433)/25):'');
    if(!cells.has(group))cells.set(group,[]);
    cells.get(group).push(r)
  }
  for(const rows of cells.values()){
    const [floor,id]=rows[0],src=protos.get(id),title=plan.components[id][1];
    const o=new T.InstancedMesh(src.geometry,src.material,rows.length);
    rows.forEach(([f,k,x,y,z,s,a,sy],i)=>{
      m.position.set(x,y,z);m.rotation.y=a;m.scale.set(s,sy,s);m.updateMatrix();o.setMatrixAt(i,m.matrix)
    });
    o.computeBoundingSphere();o.name=title;
    const detail=/case|seat|table|pushCart|reading|plant|sofa|blueGate|foldDesk/.test(title);
    parts.push({o,floor,detail,gallery:/railing|strip|bar|air|circular/.test(title),title});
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
  function prepare(state,p,quality,day){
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
    shared.ground.value=ground.get(f);
    if(!fields.has(f))fields.set(f,pools(plan,f));
    shared.irradiance.value=fields.get(f);
    shared.day.value=day;shared.level.value=plan.levels[f];
    for(const q of parts){
      const {floor,o,gallery,detail,title}=q;
      const adjacent=Math.abs(floor-f);
      const g=(gallery||/南借阅区|北借阅区|报刊阅览区/.test(title))&&f>1&&(floor>1||floor===f-1);
      let show=adjacent===0||g||adjacent===1&&!detail||f<3&&floor<=3&&x>39&&!detail;
      if(f===1&&x<38&&floor>1)show=false;
      if(detail&&show){
        const b=o.boundingSphere;
        if(b&&b.center.distanceTo(camera.position)>b.radius+(quality===0?22:quality===1?36:52))show=false
      }
      o.visible=show
    }
    shared.strength.value=0;
    if(state&&quality>=1&&Math.abs(state.y-plan.levels[f])<.064&&camera.rotation.x<.636){
      if(!target){
        target=new T.WebGLRenderTarget(480,270,{depthBuffer:true,colorSpace:T.SRGBColorSpace});
      }
      const w=quality>=3?896:quality===2?576:352;
      target.setSize(w,Math.min(1080,Math.round(w/camera.aspect)));
      reflector.copy(camera);reflector.position.y=2*plan.levels[f]-camera.position.y;
      reflector.rotation.set(-camera.rotation.x,camera.rotation.y,0,'YXZ');
      reflector.updateMatrixWorld(true);
      shared.reflectMatrix.value.multiplyMatrices(reflector.projectionMatrix,reflector.matrixWorldInverse);
      const hide=[];
      for(const q of parts)if(q.o.visible&&(q.floor<f||q.detail&&q.o.boundingSphere?.center.distanceTo(camera.position)>q.o.boundingSphere?.radius+13)){hide.push(q.o);q.o.visible=false}
      const prev=renderer.getRenderTarget(),shadow=renderer.shadowMap.enabled;
      exterior(false);renderer.shadowMap.enabled=false;
      shared.reflecting.value=1;shared.mirror.value=null;
      renderer.setRenderTarget(target);renderer.render(scene,reflector);renderer.setRenderTarget(prev);
      shared.reflecting.value=0;shared.mirror.value=target.texture;shared.strength.value=1;
      renderer.shadowMap.enabled=shadow;for(const o of hide)o.visible=true;exterior(outsideView)
    }
  }
  root.visible=false;
  return {prepare,root}
}
