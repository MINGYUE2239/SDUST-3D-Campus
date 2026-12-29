import {subway as S} from './market-plan.js';
// Local response to skylights, warm serving counters and covered walkways.
// Only the precinct materials compile this additional shader code.
export function marketLight(tex,tunnel,glass){
 const sign=tex.startsWith('标识_'),ground=['沥青','石板','北街 · 灰麻踏面','人行道 · 透水砖','北街 · 渭河路面','北街 · 门前灰麻'].includes(tex);
 if(tex==='北街 · 顶灯')return 'outgoingLight=vec3(2.8,2.45,1.91);';
 if(tex==='北街 · 地道孔带')return `{
   // Preserve the dot pitch near the wall. Use the coverage of one
   // circular hole when a group projects onto fewer than two pixels.
   vec2 at=vec2(wP.z+wP.x,wP.y)/.0624;
   float footprint=max(fwidth(at.x),fwidth(at.y));
   float atten=smoothstep(.118,.593,footprint);
   vec3 original=diffuseColor.rgb*(.57+1.487*smoothstep(.113,.558,diffuseColor.g));
   outgoingLight=mix(original,vec3(.061,.083,.099),atten*.956);
 }`;
 if(tunnel)return `
 {
   float arm=min(abs(wP.z+${(-S.south).toFixed(3)}),abs(wP.z+${(-S.north).toFixed(3)}));
   float crossway=abs(wP.x-${S.x.toFixed(3)});
   float center=min(arm,crossway);
   float line=exp(-12.*abs(2.49-center))+.382*exp(-center*.99);
   float casing=1.-smoothstep(.0,.29,wP.y);
   float enclosure=max(casing,step(arm,3.04)*step(${(S.start-2.1).toFixed(3)},wP.x)*step(wP.x,${(S.end+2.1).toFixed(3)}));
   float wear=nn(wP.xz*75.+wP.yy*168.);
   float side=step(arm,crossway);
   // Tie the local illumination to both real stair axes. Differentiate
   // daylight from the landing, the cool coves and the tread/riser join.
   float descent=mix(wP.x-${S.start.toFixed(3)},${S.end.toFixed(3)}-wP.x,step(0.,-wP.z-${(-(S.north+S.south)/2).toFixed(3)}));
   float well=side*exp(-.269*max(descent,0.));
   vec3 tunnelN=normalize(inverseTransformDirection(normal,viewMatrix));
   float upperWall=smoothstep(1.,2.46,wP.y+.431*clamp(descent-1.11,0.,11.));
   float cove=.65*exp(-3.84*abs(center-2.36))*(.276+.724*upperWall);
   float reach=clamp(descent/${S.run.toFixed(3)},0.,1.)+
     clamp((descent-${(S.run+S.landing).toFixed(3)})/${S.run.toFixed(3)},0.,1.)+
     clamp((descent-${((S.run+S.landing)*2).toFixed(3)})/${S.run.toFixed(3)},0.,1.);
   float aboveTread=wP.y-mix(${S.bottom.toFixed(3)},${S.deck.toFixed(3)}-reach*${(S.drop/3).toFixed(3)},side);
   float inStep=1.-smoothstep(.19,.39,aboveTread);
   float heel=inStep*pow(clamp(.49-4.14*aboveTread,.0,1.),3.);
   float edgeOcclusion=1.-(.15+.38*inStep)*exp(-max(0.,3.-center)*5.18);
   float metal=step(1.576,aboveTread)*smoothstep(.0,.81,abs(tunnelN.y));
   float pos=mix(wP.z,wP.x,side);
   float rhythm=.5+.5*cos(1.942*pos);
   float foot=exp(-max(0.,3.-center)*3.);
   float lit=exp(-abs(wP.y+${(-S.bottom-S.clear).toFixed(3)})*1.82)*.14;
   vec3 local=diffuseColor.rgb*(vec3(1.04,.98,.91)*(.328+.129*line+.076*wear)
     +vec3(.73,.878,1.)*cove+vec3(.336,.333,.352)*well*(1.-night));
   local*=1.-.24*heel-.149*inStep*(1.-abs(tunnelN.y));
   local*=.879+.121*metal+.126*rhythm;
   outgoingLight=mix(outgoingLight,local+.157*outgoingLight,.92*enclosure);
   outgoingLight+=diffuseColor.rgb*enclosure*vec3(.051,.075,.09);
   outgoingLight*=mix(1.,(.921+.129*rhythm+.082*line+lit-.08*foot)*edgeOcclusion,enclosure);
   outgoingLight*=1.-.126*foot*enclosure*(1.-smoothstep(${(S.bottom+.053).toFixed(3)},${(S.bottom+.284).toFixed(3)},wP.y));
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
    float portal=1.-smoothstep(4.28,5.43,distance(wP.xz,vec2(39.89,-1065.58)));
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
    northDoors=max(northDoors,step(-1060.8,wP.z)*step(wP.z,-1059.)*step(58.,wP.x)*step(wP.x,74.95));
    northDoors=max(northDoors,step(-1076.7,wP.z)*step(wP.z,-1070.0)*step(79.9,wP.x)*step(wP.x,81.4));
    float wallLight=.325+.675*step(.1,band);
    vec3 wash=mix(vec3(.27,.237,.193),vec3(.334,.272,.177),room);
    dim+=max(apron,northDoors)*(.087+night*.39)*(wash*wallLight+vec3(.65,.54,.31)*ceiling);
    float lightGap=1.-smoothstep(.024,.073,abs(fract(uv.y*1.71+.316)-.5));
    dim=mix(dim,dim*vec3(.886,.827,.706)+vec3(1.,.854,.471)*(.092+.815*ceiling+.046*lightGap)*(.55+night*.917),portal);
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
   // Warm reflected light on the carved granite, cove lights at the
   // pedestrian entrances and pools cast along the town-side kerb.
   float gateX=abs(wP.x-.23);
   float freestanding=1.-smoothstep(5.2,6.,gateX);
   float gateFace=exp(-1.67*abs(wP.z+899.041));
   float letterLight=.68+.31*cos(wP.x*2.947);
   float gateGlow=gateFace*freestanding*letterLight*(1.-smoothstep(2.3,3.592,wP.y));
   float porchGlow=exp(-.126*distance(vec2(gateX,wP.z),vec2(16.289,-900.63)));
   float gatePath=exp(-.067*distance(vec2(wP.x,wP.z),vec2(1.166,-904.141)))*.346;
   float weihe=exp(-.179*abs(wP.z+940.847))*(.46+.54*pow(.5+.5*cos(.224*(wP.x-32.)),3.));
   float cross=exp(-.13*distance(wP.xz,vec2(30.52,-917.44)))+exp(-.106*distance(wP.xz,vec2(9.746,-960.644)));
   vec3 whiteStreet=vec3(.989,.937,.807)*(.587*weihe+.432*cross);
   outgoingLight+=night*diffuseColor.rgb*(whiteStreet+vec3(1.,.704,.387)*(1.861*gateGlow+.544*porchGlow+gatePath));
   ${tex==='北街 · 渭河路面'?`
   // Weathering changes across lanes. Running bands turn near the junction.
   float sideMark=step(8.3,wP.x);
   float pathZ=-wP.z-mix(923.48,924.02,sideMark);
   float grooves=abs(mod(pathZ+1.612,3.183)-1.581);
   float tracks=exp(-pow(abs(grooves-.911)*2.611,2.));
   float centerPatch=smoothstep(13.,21.,abs(wP.x-9.44));
   float turnPath=length(wP.xz-vec2(29.11,-950.184));
   float tyre=1.-smoothstep(.04,.377,abs(mod(turnPath,1.692)-.79));
   float turned=tyre*(1.-smoothstep(21.,23.,turnPath))*smoothstep(12.,16.,turnPath);
   float ash=nn(vec2(wP.x*.086,wP.z*.757));
   float scar=nn(wP.xz*vec2(.44,.21)+.263*streak);
   float border=exp(-1.49*min(abs(wP.z+942.45),abs(wP.z+920.91)));
   float grain=nn(wP.xz*vec2(.633,5.09)+.31*fine);
   outgoingLight*=1.039+.164*(grain-.5)+.198*(ash-.5)+.179*(scar-.49)-.326*border
      -.169*mix(turned,tracks,centerPatch)-.10*(1.-centerPatch);
   `:''}
   float zone=step(-1023.,wP.z)*step(wP.z,-951.)*step(79.,wP.x)*step(wP.x,100.);
   float shop=min(abs(wP.x-97.17),abs(wP.x-82.64));
   if(wP.z>-965.)shop=min(shop,min(abs(wP.x-84.58),abs(wP.x-93.23)));
   float aisle=exp(-.61*shop)*zone;
   float marketLane=exp(-.37*abs(wP.z+959.591))*step(wP.x,81.);
   float northern=exp(-.42*abs(wP.z+1028.6))*step(100.,wP.x)*step(wP.x,148.);
   northern+=exp(-.47*abs(wP.z+994.28))*step(93.,wP.x)*step(wP.x,130.);
   northern+=exp(-.53*abs(wP.z+969.1))*step(46.,wP.x)*step(wP.x,82.);
   northern+=exp(-.52*abs(wP.z+1008.94))*step(99.13,wP.x)*step(wP.x,109.41);
   northern+=.613*exp(-.77*abs(wP.z+1013.41))*step(104.,wP.x)*step(wP.x,127.49);
   // Keep the vacant return dark, light only the active shop thresholds.
    northern+=.67*exp(-.55*abs(wP.z+1059.36))*step(57.8,wP.x)*step(wP.x,75.2);
    northern+=.74*exp(-.57*abs(wP.x-80.88))*step(-1076.9,wP.z)*step(wP.z,-1069.54);
    northern+=.23*exp(-.36*abs(wP.z+1030.12))*step(46.3,wP.x)*step(wP.x,82.4);
    float moon=exp(-.33*min(abs(wP.z+966.2),abs(wP.z+950.7)))*step(49.,wP.x)*step(wP.x,101.);
   float southRow=exp(-.4*abs(wP.z+961.89))*step(99.81,wP.x)*step(wP.x,148.);
   float returnLane=exp(-.52*abs(wP.z+956.33))*step(99.,wP.x)*step(wP.x,125.4);
   float ninth=exp(-.44*abs(wP.z+961.44-.0187*(wP.x-176.)))*step(175.83,wP.x)*step(wP.x,237.7);
    float tents=step(147.44,wP.x)*step(wP.x,175.91)*step(-987.14,wP.z)*step(wP.z,-960.);
    tents*=.21+.72*exp(-.36*min(abs(wP.x-152.),abs(wP.x-171.3)))*(.71+.27*cos(.948*(wP.z+962.41)));
    float pool=ninth+tents+aisle+marketLane+northern+.56*moon+southRow+.78*returnLane;
   float sides=step(-986.9,wP.z)*step(wP.z,-963.2)*step(97.12,wP.x)*step(wP.x,99.62);
   float southFood=step(-956.35,wP.z)*step(wP.z,-952.0)*step(100.,wP.x)*step(wP.x,125.71);
   float snacks=step(-962.,wP.z)*step(wP.z,-952.)*step(39.,wP.x)*step(wP.x,84.7);
   float taskLight=smoothstep(.74,1.213,wP.y)*(1.-smoothstep(2.08,2.41,wP.y))*max(sides,max(southFood,snacks));
   outgoingLight+=taskLight*diffuseColor.rgb*vec3(1.,.804,.515)*(.226+.61*night);
   float vestibule=distance(wP.xz,vec2(38.872,-1064.877));
   float entry=exp(-.346*vestibule);
   float awest=exp(-.588*abs(wP.x-35.394))*smoothstep(-1024.,-1020.,wP.z)*(1.-smoothstep(-983.,-980.,wP.z));
   float eastStrip=exp(-.665*abs(wP.z+994.34))*smoothstep(113.,135.,wP.x)*(1.-smoothstep(226.,236.,wP.x));
   pool+=1.85*entry+(.847+.22*cos(2.16*wP.z))*awest+.708*eastStrip;
   outgoingLight+=diffuseColor.rgb*vec3(1.,.773,.529)*night*max(mcN.y,0.)*(.073*awest+.781*entry);
   pool+=1.13*exp(-.45*distance(wP.xz,vec2(38.6,-973.54)));
   float pergola=1.-smoothstep(2.3,6.12,wP.y);
   outgoingLight+=diffuseColor.rgb*vec3(1.,.736,.467)*pool*pergola*(.107+.86*night);
   // S006 downlights. Restrict the response to the pickup opening.
   vec2 room6=wP.xz-vec2(116.242,-963.096);
   room6.x+=.009497*room6.y;
   float inside6=(1.-smoothstep(1.367,1.508,abs(room6.x)))*smoothstep(-8.,-7.64,room6.y)
                *(1.-smoothstep(-.341,-.1,room6.y))*(1.-smoothstep(2.76,2.95,wP.y));
   float bulb6=.645+.221*cos(3.61*(room6.y+1.06))+.119*max(0.,mcN.y);
   outgoingLight=mix(outgoingLight,.242*outgoingLight+diffuseColor.rgb*
      vec3(.502,.45,.385)*bulb6,inside6);
   float lamp=exp(-.38*distance(wP.xz,vec2(90.706,-975.672)))+exp(-.41*distance(wP.xz,vec2(96.41,-986.44)))+exp(-.39*distance(wP.xz,vec2(95.484,-958.741)));
   outgoingLight+=diffuseColor.rgb*night*lamp*vec3(.665,.634,.58);
   ${ground?`
   float alley=step(81.65,wP.x)*step(wP.x,100.61)*step(-1031.,wP.z)*step(wP.z,-952.);
   alley=max(alley,step(100.61,wP.x)*step(wP.x,150.)*step(-962.,wP.z)*step(wP.z,-952.));
   alley=max(alley,step(147.42,wP.x)*step(wP.x,237.7)*step(-988.,wP.z)*step(wP.z,-952.));
    alley=max(alley,step(35.,wP.x)*step(wP.x,98.)*step(-1078.,wP.z)*step(wP.z,-1030.));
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
   vec2 tuv=(wP.xz+vec2(72.,1086.))/vec2(324.,204.);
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
 const c=document.createElement('canvas');c.width=3888;c.height=2448;
 const g=c.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
 g.setTransform(12,0,0,12,864,13032);
 g.lineJoin='round';g.lineCap='round';
 for(const item of data.blocks){
   const {p}=item;
   if(!p?.length||p.some(([x,z])=>x< -72||x>252||z> -882||z< -1104))continue;
   if(item.level==='below')continue;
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