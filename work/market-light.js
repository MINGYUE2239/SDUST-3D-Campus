import {island} from './market-plan.js';
// Local response to skylights, warm serving counters and covered walkways.
// Only the precinct materials compile this additional shader code.
export function marketLight(tex,tunnel,glass){
 const sign=tex.startsWith('标识_'),ground=['沥青','石板','北街 · 灰麻踏面','人行道 · 透水砖'].includes(tex);
 if(tex==='北街 · 顶灯')return 'outgoingLight=vec3(2.8,2.45,1.91);';
 if(tunnel)return `
 {
   float arm=min(abs(wP.z+910.94),abs(wP.z+946.4));
   float crossway=abs(wP.x-64.4);
   float center=min(arm,crossway);
   float line=exp(-12.*abs(2.67-center))+.382*exp(-center*.99);
   float casing=1.-smoothstep(.0,.29,wP.y);
   float enclosure=max(casing,step(arm,3.04)*step(42.,wP.x)*step(wP.x,85.));
   float wear=nn(wP.xz*75.+wP.yy*168.);
   vec3 local=diffuseColor.rgb*vec3(1.06,.985,.92)*(.772+.3*line+.08*wear);
   outgoingLight=mix(outgoingLight,local+.22*outgoingLight,.867*enclosure);
   outgoingLight+=diffuseColor.rgb*enclosure*vec3(.094,.099,.103);
   ${sign?'outgoingLight+=diffuseColor.rgb*.617;':''}
 }
 `;
 if(sign)return `
 {
   float exposure=.167+night*1.167;
   outgoingLight+=diffuseColor.rgb*vec3(1.,.977,.939)*exposure;
 }
 `;
 if(glass)return `
 {
    // Thin street-level shop glass catches the opposing lights; planting
    // and the high bands keep the outdoor curtain-wall response.
    float shop=1.-smoothstep(2.99,3.6,wP.y);
    float index=floor(dot(wP.xz,abs(nw.zx))*.37+.091);
    float room=h2(vec2(index,3.));
    float sideShop=step(80.1,wP.x)*step(wP.x,82.41)*step(-1026.,wP.z)*step(wP.z,-969.3);
    float retail=sideShop*max(step(-976.31,wP.z),step(wP.z,-1020.1));
    vec2 pane=vec2(dot(wP.xz,abs(nw.zx)),wP.y);
    vec2 uv=pane+vec2(dot(rd.xz,abs(nw.zx)),rd.y)*(-.84/max(.25,abs(dot(rd,nw))));
    float b=nn(floor(uv*vec2(9.,4.9)));
    float band=smoothstep(.74,.83,pane.y)*(1.-smoothstep(1.96,2.17,pane.y));
    float rack=fract(uv.y*(3.125+.292*room)+room);
    float bottle=smoothstep(.096,.196,fract(uv.x*(8.61+2.7*room)));
    float shelf=smoothstep(.12,.23,rack)*bottle*band;
    // Mask the mirrors and the chilled display cases out of the shop shelf response.
    float shortGlazing=step(82.12,wP.x)*step(wP.x,82.63)*step(-1007.6,wP.z)*step(wP.z,-999.25);
    float coldCase=step(66.75,wP.x)*step(wP.x,84.87)*step(-962.41,wP.z)*step(wP.z,-958.03);
    float serviceWindow=step(-1000.13,wP.z)*step(wP.z,-994.38)*step(93.,wP.x)*step(wP.x,102.91);
    retail=max(retail,serviceWindow);
    float cabinet=max(shortGlazing,coldCase);
    shelf*=mix(.085,1.,retail)*(1.-cabinet);
    shelf*=smoothstep(.228,.53,room);
    vec3 shopC=mix(vec3(.199,.17,.138),vec3(.119,.113,.091),room);
    shopC*=.138+.51*shelf*b+.2*nn(uv*1.9);
    shopC+=shelf*b*vec3(.052,.032,.029)*vec3(nn(uv*14.),b,1.-b);
    float headLight=pow(max(0.,1.-abs(uv.y-2.73)*6.5),3.);
    vec3 light=vec3(1.,.82,.55)*(.241+.269*night)*headLight;
    vec3 paper=mix(vec3(.631,.095,.035),vec3(.857,.458,.063),b);
    paper=mix(paper,vec3(.028,.332,.257),step(.638,nn(floor(uv*vec2(4.,3.3)))));
    shopC+=retail*band*mix(vec3(.016),paper*.278,shelf*b);
    float ceiling=smoothstep(2.276,2.682,uv.y)*smoothstep(.967,.985,sin(uv.x*3.72+.08*uv.y));
    vec3 dim=shopC*(.596+.39*daylight+night*1.4)+light+ceiling*.36*retail;
    float apron=max(step(-970.07,wP.z)*step(wP.z,-969.38)*step(45.,wP.x)*step(wP.x,81.),sideShop);
    float northDoors=max(step(-1008.44,wP.z)*step(wP.z,-994.23)*step(92.86,wP.x)*step(wP.x,131.),step(-1030.77,wP.z)*step(wP.z,-1028.)*step(99.8,wP.x)*step(wP.x,148.));
    float wallLight=.325+.675*step(.1,band);
    vec3 wash=mix(vec3(.27,.237,.193),vec3(.334,.272,.177),room);
    dim+=max(apron,northDoors)*(.087+night*.39)*(wash*wallLight+vec3(.65,.54,.31)*ceiling);
    dim+=cabinet*vec3(.104,.094,.067)*(.586+1.33*night);
    dim*=1.-.367*step(104.9,wP.x)*step(wP.x,107.23);
    vec3 outer=reflectedC*vec3(.17,.211,.242)*(.211+1.24*fres)*(.54+.32*room);
    float residential=smoothstep(4.1,4.8,wP.y);
    outgoingLight*=1.-night*.51*residential;
    outgoingLight=mix(outgoingLight,dim+outer,shop*.77);
 }
 `;
 return `
 {
   vec3 mcN=normalize(inverseTransformDirection(normal,viewMatrix));
   vec2 flatUV=abs(mcN.y)>.7?wP.xz:vec2(dot(wP.xz,abs(mcN.zx)),wP.y);
   float fine=nn(flatUV*84.1),soft=nn(flatUV*3.31);
   float patina=.948+.09*(fine-.5)+.107*soft;
   float streak=nn(flatUV*vec2(11.7,.754));
   float skirt=1.-smoothstep(.0,1.27,wP.y);
   patina*=.968+.075*streak-skirt*(1.-abs(mcN.y))*(.084+.18*streak);
   outgoingLight*=patina;
   float zone=step(-1023.,wP.z)*step(wP.z,-951.)*step(79.,wP.x)*step(wP.x,100.);
   float nx=step(wP.z,-966.85);
   float wK=mix(84.58,${(island.west-.27).toFixed(3)},nx);
   float eK=mix(93.23,${(island.east+.25).toFixed(3)},nx);
   float shop=min(min(abs(wP.x-97.17),abs(wP.x-82.64)),min(abs(wP.x-wK),abs(wP.x-eK)));
   float aisle=exp(-.61*shop)*zone;
   float marketLane=exp(-.37*abs(wP.z+956.632))*step(wP.x,81.);
   float northern=exp(-.42*abs(wP.z+1028.6))*step(100.,wP.x)*step(wP.x,148.);
   northern+=exp(-.47*abs(wP.z+994.28))*step(93.,wP.x)*step(wP.x,130.);
   northern+=exp(-.53*abs(wP.z+969.1))*step(46.,wP.x)*step(wP.x,82.);
   northern+=exp(-.52*abs(wP.z+1008.94))*step(99.13,wP.x)*step(wP.x,109.41);
   northern+=.613*exp(-.77*abs(wP.z+1013.41))*step(104.,wP.x)*step(wP.x,127.49);
   float moon=exp(-.33*min(abs(wP.z+966.2),abs(wP.z+950.7)))*step(49.,wP.x)*step(wP.x,101.);
   float southRow=exp(-.4*abs(wP.z+961.89))*step(99.81,wP.x)*step(wP.x,148.);
   float returnLane=exp(-.52*abs(wP.z+956.33))*step(99.,wP.x)*step(wP.x,125.4);
   float pool=aisle+marketLane+northern+.56*moon+southRow+.78*returnLane;
   float sides=step(-986.9,wP.z)*step(wP.z,-963.2)*step(97.12,wP.x)*step(wP.x,99.62);
   float southFood=step(-956.35,wP.z)*step(wP.z,-952.0)*step(100.,wP.x)*step(wP.x,125.71);
   float snacks=step(-962.,wP.z)*step(wP.z,-952.)*step(39.,wP.x)*step(wP.x,84.7);
   float taskLight=smoothstep(.74,1.213,wP.y)*(1.-smoothstep(2.08,2.41,wP.y))*max(sides,max(southFood,snacks));
   outgoingLight+=taskLight*diffuseColor.rgb*vec3(1.,.804,.515)*(.226+.61*night);
   pool+=1.13*exp(-.45*distance(wP.xz,vec2(38.6,-973.54)));
   float pergola=1.-smoothstep(2.3,6.12,wP.y);
   outgoingLight+=diffuseColor.rgb*vec3(1.,.736,.467)*pool*pergola*(.107+.86*night);
   float lamp=exp(-.38*distance(wP.xz,vec2(90.706,-975.672)))+exp(-.41*distance(wP.xz,vec2(96.41,-986.44)))+exp(-.39*distance(wP.xz,vec2(95.484,-958.741)));
   outgoingLight+=diffuseColor.rgb*night*lamp*vec3(.665,.634,.58);
   ${ground?`
   float alley=step(81.65,wP.x)*step(wP.x,100.61)*step(-1031.,wP.z)*step(wP.z,-952.);
   alley=max(alley,step(100.61,wP.x)*step(wP.x,150.)*step(-962.,wP.z)*step(wP.z,-952.));
   vec2 m=mix(wP.xz,wP.zx,step(100.,wP.x))*vec2(2.06,.079);
   float scuff=nn(m+.24*soft);
   float seal=nn(flatUV*4.6+nn(flatUV*.512)*2.54);
   float resurface=smoothstep(.68,.731,nn(flatUV*.268+.06*seal));
   float runoff=exp(-5.*abs(wP.x-97.63));
   float crack=pow(clamp(1.-abs(nn(flatUV*.713+nn(flatUV*6.1)*.19)-.5)*48.,0.,1.),3.);
   outgoingLight*=1.+alley*(.218*(scuff-.5)+.21*(soft-.5)-.14*runoff-crack*.19);
   outgoingLight+=vec3(.034,.015,.007)*night*pool*(scuff+.17);
   float curb=exp(-2.35*abs(wP.z+961.408-.00949*(wP.x-100.1)))*step(99.87,wP.x)*step(wP.x,147.45);
   float surf=(1.-smoothstep(.24,.45,wP.y))*smoothstep(.8,.99,abs(mcN.y));
   vec2 tuv=(wP.xz+vec2(-10.,1044.))/vec2(240.,144.);
   float occlusion=texture2D(precinctOcclusion,clamp(tuv,vec2(.001),vec2(.999))).r;
   float marks=1.-.102*resurface+.098*(seal-.5)-.211*curb*(.487+.946*scuff);
   outgoingLight*=mix(1.,(.151+.849*occlusion)*mix(1.,marks,alley),surf);
   `:''}
 }
 `
}

// The all-campus shade is a coarse texture. Contact shadows in the narrow
// aisles need to resolve a 5 cm wheel and a long counter independently.
// Only the street paving samples this detail channel; it is built once.
export function streetContacts(data){
 const c=document.createElement('canvas');c.width=2880;c.height=1728;
 const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
 g.setTransform(12,0,0,12,-120,12528);
 g.lineJoin='round';g.lineCap='round';
 for(const item of data.blocks){
   const {p}=item;
   if(!p?.length||p.some(([x,z])=>x<10||x>250||z> -900||z< -1055))continue;
   if(Math.min(...p.map(q=>q[1]))< -917&&Math.max(...p.map(q=>q[1]))> -941)continue;
   const w=Math.max(...p.map(q=>q[0]))-Math.min(...p.map(q=>q[0]));
   const d=Math.max(...p.map(q=>q[1]))-Math.min(...p.map(q=>q[1]));
   const s=w*d>6?1.18:w*d>2?.72:.369;
   g.beginPath();
   for(let [x,z] of p)g.lineTo(x,z);
   g.closePath();
   for(let [a,r] of [[.067,1.96],[.095,1.124],[.11,.634],[.134,.366],[.206,.154],[.248,.094]]){
      g.lineWidth=Math.max(.082,s*r);
      g.strokeStyle='rgba(23,19,14,'+a+')';g.stroke()
   }
   g.fillStyle='rgba(16,16,20,.134)';g.fill()
 }
 for(let [name,x,,z,s,a] of data.instances){
   if(!name.startsWith('proto_street'))continue;
   g.save();g.translate(x,z);g.rotate(-a);g.scale(s,s);
   for(let u of [-.581,.581]){
      const gradient=g.createRadialGradient(u,0,0,u,0,.311);
      gradient.addColorStop(0,'rgba(14,12,10,.844)');gradient.addColorStop(1,'rgba(20,10,10,0)');
      g.fillStyle=gradient;g.fillRect(u-.331,-.331,.662,.662)
   }
   g.restore()
 }
 return c
}