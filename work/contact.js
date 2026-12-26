import * as T from 'three';
// Full-resolution contact shadows using the logarithmic view depth. Select
// the nearer of each finite difference pair so a foreground silhouette does
// not inherit a derivative from the sky. No history buffer during walking.
export function contactPass(renderer,camera){
 const size=new T.Vector2();
 const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const u={contactsOn:{value:true},image:{value:null},depth:{value:null},px:{value:new T.Vector2()},span:{value:new T.Vector2()},logFar:{value:Math.log2(camera.far+1)}};
 const mat=new T.ShaderMaterial({
  depthWrite:false,depthTest:false,uniforms:u,
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 st;
   uniform bool contactsOn;
   uniform vec2 px,span;
   uniform float logFar;
   uniform sampler2D image, depth;
   vec3 viewAt(vec2 uv){
     float d=exp2(textureLod(depth,uv,0.).r*logFar)-1.;
     return vec3((uv*2.-1.)*span,-1.)*d;
   }
   vec3 derivative(vec3 P,vec2 axis){
     vec3 f=viewAt(st+axis)-P,b=P-viewAt(st-axis);
     return abs(f.z)<abs(b.z)?f:b;
   }
   float contacts(){
     vec3 P=viewAt(st);
     float d=-P.z;
     if(d>430.||d<.06)return 1.;
     vec3 tx=derivative(P,vec2(px.x,0.)),ty=derivative(P,vec2(0.,px.y));
     vec3 n=cross(tx,ty);
     if(dot(n,n)<1.e-17)return 1.;
     n=normalize(n);
     float r=clamp(d*.032,.57,4.75);
     float width=clamp(r/(d*span.y*px.y*2.),4.,64.);
     float a=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
     vec2 dir=vec2(cos(a),sin(a));
     float occ=0.;
     for(int i=0;i<14;i++){
       float f=(float(i)+.5)/14.;
       vec2 offset=round(dir*(1.5+width*f*f))*px;
       vec3 v=viewAt(st+offset)-P;
       float len2=dot(v,v)+.00000001;
       float fac=max(0.,dot(n,v)*inversesqrt(len2)-.105);
       occ+=fac*max(0.,1.-len2/(r*r));
       dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
     }
     return 1.-min(.53,occ*.133)*(1.-smoothstep(215.,430.,d));
   }
   void main(){
     vec3 c=texture2D(image,st).rgb;
     if(contactsOn){
       float shade=contacts();
       c*=mix(vec3(.956,.972,1.),vec3(1.),shade)*shade;
       c*=1.023-.104*dot(st-.5,st-.5);
     }
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 });
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 let target=null;
 return (world,enable)=>{
   // Keep the same linear-light shader programs on all presets. Rendering
   // directly into the canvas on low settings used to recompile the entire
   // outdoor material set when changing quality in the library atrium.
   u.contactsOn.value=enable;
   renderer.getDrawingBufferSize(size);
   const w=size.x,h=size.y;
   if(!target||target.width!==w||target.height!==h){
     target?.dispose();
     const depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
     target=new T.WebGLRenderTarget(w,h,{samples:Math.min(4,renderer.capabilities.maxSamples),depthTexture,colorSpace:T.SRGBColorSpace});
     u.depth.value=target.depthTexture;u.image.value=target.texture;u.px.value.set(1/w,1/h)
   }
   u.span.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
   renderer.setRenderTarget(target);renderer.render(world,camera);renderer.setRenderTarget(null);renderer.render(scene,ortho)
 }
}
