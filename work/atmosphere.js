import * as T from 'three';
const {sin,cos,PI}=Math, radians=PI/180, color=s=>new T.Color(s);
const S=T.MathUtils.smoothstep;
const uni=value=>({value});
export const env={
  minutes: 9*60+15, season:0, weather:0, quality:innerWidth<800?1:2, run:false
};
export const U={
  pano:uni(null),sunDir:uni(new T.Vector3()),skySpin:uni(0),hazeColor:uni(color('#bccfe0')),
  daylight:uni(1),dusk:uni(0),clouds:uni(0),night:uni(0),snow:uni(0),rain:uni(0),season:uni(0),
  uTime:uni(0), mirrorTex:uni(null),mirrorOn:uni(0), pools:uni(null),
  streetVP:uni(new T.Matrix4()),streetWall:uni(new T.Vector4()),streetTex:uni(null),streetOn:uni(0),streetClip:uni(0),
  lakeTex:uni(null),lakeVP:uni(new T.Matrix4()),lakeOn:uni(0),lakeHeight:uni(.048),lakeCut:uni(-1000)
};
export const skyGLSL=`
uniform sampler2D pano;
uniform float skySpin, daylight, dusk, clouds, night, snow, rain, season, uTime;
uniform vec3 sunDir,hazeColor;
// A second level of small, wind-stretched cloud detail on the existing
// photographic hemisphere. Restrict warm highlights to the solar azimuth.
float vapourHash(vec2 uv){
 vec3 u=fract(uv.xyx*vec3(.1031,.103,.0973));
 u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);
}
float vapour(vec2 st){
 vec2 f=fract(st),j=floor(st);
 f=f*f*(3.-2.*f);
 return mix(mix(vapourHash(j),vapourHash(j+vec2(1.,0.)),f.x),
            mix(vapourHash(j+vec2(0.,1.)),vapourHash(j+vec2(1.)),f.x),f.y);
}
vec3 firmament(vec3 d){
 float alt=max(.0,d.y);
 vec2 st=vec2(.5+(atan(d.x,d.z)-skySpin)*.15915494,asin(clamp(alt,0.,1.))*.63661977);
 vec3 raw=textureLod(pano,vec2(st.x,1.-st.y),0.).rgb;
 float lum=dot(raw,vec3(.25,.58,.17));
 float br=smoothstep(.13,.67,raw.r);
 vec3 day=raw*vec3(.77,1.09,1.22)+vec3(.01,.022,.021);
 day=mix(day,vec3(.63,.7,.78)*(.52+.55*lum),clouds*.989);
 vec3 low=mix(vec3(.96,.43,.17),vec3(.21,.29,.50),smoothstep(.0,.48,alt));
 vec3 sunset=mix(low,vec3(.99,.56,.32),br*.74);
 vec3 lightBlue=mix(day,sunset,dusk*.86);
 vec3 deepBlue=mix(vec3(.031,.053,.10),vec3(.002,.005,.021),smoothstep(.0,.74,alt))*(.84+lum*.48);
 vec3 c=mix(deepBlue,lightBlue,daylight);
 c=mix(hazeColor,c,smoothstep(.0,.205,alt)*.88+smoothstep(.01,.5,alt)*.12);
 float a=max(dot(sunDir,d),0.);
 if(dusk>.03 && daylight>.025 && alt>.001){
   vec2 at=d.xz*vec2(3.9,5.7)/(alt+.108);
   at+=vec2(-.012,.003)*uTime;
   mat2 bend=mat2(1.76,1.07,-1.07,1.76);
   float g=.423*vapour(at)+.264*vapour(bend*at)+.188*vapour(bend*bend*at)
          +.125*vapour(bend*bend*bend*at);
   float layer=smoothstep(.29,.63,g+.128*br);
   float gold=pow(a,6.)*(1.-smoothstep(.11,.47,alt));
   float rim=smoothstep(.26,.498,g)*(1.-smoothstep(.498,.642,g));
   vec3 skyTop=mix(vec3(.073,.119,.21),vec3(.193,.231,.344),1.-alt);
   vec3 veil=mix(skyTop,vec3(.297,.294,.329)*(lum+.486),layer);
   veil+=gold*(vec3(1.132,.549,.167)*(1.-.63*layer)+vec3(.629,.517,.328)*rim);
   float t=smoothstep(.004,.18,alt)*.69+.282*gold;
   c=mix(c,veil,t*dusk*daylight*(1.-clouds));
 }
 c+=vec3(1.,.79,.47)*(pow(a,11.)*.17+pow(a,330.)*.82+smoothstep(.9999,.99998,a)*1.8)*daylight*(1.-clouds);
 return c;
}
`;
export async function skyDome(scene){
 const map=await new T.TextureLoader().loadAsync('data:image/jpeg;base64,'+window.__sky);
 window.__sky=null;
 map.wrapS=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.flipY=false;
 U.pano.value=map;
 const sky=new T.Mesh(new T.SphereGeometry(8420,44,26),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,depthTest:true,fog:false,uniforms:U,
   vertexShader:`varying vec3 direction;
   #include <common>
   #include <logdepthbuf_pars_vertex>
   void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    #include <logdepthbuf_vertex>
   }`,
   fragmentShader:skyGLSL+`
   #include <common>
   #include <logdepthbuf_pars_fragment>
   varying vec3 direction;
   void main(){
    #include <logdepthbuf_fragment>
    vec3 dir=normalize(direction);
    vec3 c=firmament(dir);
    vec2 starUV=dir.xz/(max(.02,dir.y)+.55)*400.;
    float rnd=fract(sin(dot(floor(starUV),vec2(12.9898,78.233)))*5214.377);
    c+=night*(1.-clouds)*step(.996,rnd)*.27*(1.-smoothstep(.03,.36,length(fract(starUV)-.5)))*smoothstep(.15,.6,dir.y);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }));
 sky.renderOrder=990;sky.frustumCulled=false;scene.add(sky);return sky
}
// Model axes differ from geographical east/south by 0.1921 rad. The four
// representative dates use local standard time, UTC+8, longitude 120.12 E.
export function setDaylight(scene,sun,hemi){
 const lat=36.003*radians,n=[103,188,287,15][env.season];
 const b=2*PI*(n-81)/364,correction=9.87*sin(2*b)-7.53*cos(b)-1.5*sin(b)+.48;
 const h=(env.minutes+correction-720)*PI/720,decl=23.44*radians*sin(2*PI*(n-81)/365);
 const east=-cos(decl)*sin(h),up=sin(lat)*sin(decl)+cos(lat)*cos(decl)*cos(h);
 const south=sin(lat)*cos(decl)*cos(h)-cos(lat)*sin(decl),axis=.1921;
 const solar=U.sunDir.value.set(east*cos(axis)-south*sin(axis),up,south*cos(axis)+east*sin(axis)).normalize();
 U.skySpin.value=Math.atan2(solar.x,solar.z);
 const cover=U.clouds.value=[0,.86,.97,1,.93][env.weather];
 const light=U.daylight.value=S(up,-.165,.115);
 const gold=U.dusk.value=(1-S(up,.0,.38))*(1-cover*.83);
 const lamps=U.night.value=1-S(up,-.108,.088);
 U.snow.value=env.weather===4?1:0;U.rain.value=env.weather===2?1:0;
 U.season.value=env.season;
 sun.intensity=(2.29+1.38*S(up,0,.41))*S(up,-.018,.19)*(1.-cover*.97);
 sun.color.set('#fff4e4').lerp(color('#ffa152'),gold);
 hemi.color.set('#e2efff').lerp(color('#ffd7bf'),.29*gold).lerp(color('#accaff'),lamps);
 hemi.groundColor.set('#d9c9b6').lerp(color('#e2a57d'),gold).lerp(color('#8796c4'),lamps);
 hemi.intensity=.27+light*(.92+cover*1.28+.23*gold);
 U.hazeColor.value.set('#cfdce6').lerp(color('#ffca99'),gold).lerp(color('#b0c1d4'),cover).lerp(color('#263953'),1-light);
 if(!scene.fog)scene.fog=new T.FogExp2();
 scene.fog.color.copy(U.hazeColor.value);
 scene.userData.haze=scene.fog.density=[.00052,.00119,.0024,.0063,.00275][env.weather]+.00031*gold+.00036*lamps;
}
// Two layers of world-space rain / snow centred on the moving camera.
export function precipitation(scene){
 const n=4600,positions=new Float32Array(n*3);
 let seed=12438;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<positions.length;i++)positions[i]=rnd();
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.BufferAttribute(positions,3));
 const particles=new T.Points(geometry,new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:U,
   vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   uniform float uTime,rain;
   varying float strength;
   void main(){
     vec3 box=vec3(34.,19.,34.);
     vec3 move=vec3(.5*uTime+.69*sin(1.27*uTime+position.z*12.)*(1.-rain),-mix(1.67,15.,rain)*uTime,.22*uTime);
     vec3 world=mod(position*box+move-cameraPosition+box*.5,box)-box*.5+cameraPosition;
     vec4 v=viewMatrix*vec4(world,1.);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp((72.+rain*46.)/max(-v.z,.2),2.,mix(10.,27.,rain));
     strength=smoothstep(.5,3.,-v.z)*(1.-smoothstep(11.,18.,-v.z))*smoothstep(.1,.4,world.y);
     #include <logdepthbuf_vertex>
   }`,
   fragmentShader:`
   #include <common>
   #include <logdepthbuf_pars_fragment>
   varying float strength;
   uniform float rain,daylight;
   void main(){
    #include <logdepthbuf_fragment>
    vec2 q=gl_PointCoord-.5;
    q.x=(q.x+.12*q.y*rain)*(1.+rain*7.);
    float a=1.-smoothstep(.03,.46,length(q));
    gl_FragColor=vec4(vec3(.78,.87,.96)*(.55+.45*daylight),a*strength*(.8-rain*.36));
    #include <colorspace_fragment>
   }`
 }));
 particles.frustumCulled=false;particles.renderOrder=1200;scene.add(particles);return particles;
}
