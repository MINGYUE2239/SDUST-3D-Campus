// Local x east, z south, values in metres. The two open stairs face in
// opposite directions in the university panorama. Keep the return corners
// inside the portal boxes. A shared profile drives geometry and walking.
// Scale is constrained by the public section and by matching the north-gate
// panorama to the two fixed shop corners. The arm, landing breaks and the
// finished cladding are a reconstruction. Do not treat this as an as-built plan.
// The two eaves at x ≈ 29.3 and 60.0 give about 18.3 m each from
// the lip to the far return wall. The treads follow 1:2. Count, depth
// and lengths of the level sections are estimates.
export const subway={x:44.66,south:-906.395,north:-950.425,width:6,clear:3,deck:.156,drop:4.35,
  count:10,run:2.9,landing:1.113,apron:.134,overhang:1.246};
const S=subway;
S.flight=S.run*3+S.landing*2;
S.arm=S.flight+S.apron+S.width/2;
S.bottom=S.deck-S.drop;
S.span=S.south-S.north;
S.bore=S.span-S.width;
S.core=35;
S.shoulder=(S.bore-S.core)/2;
export const lane={back:-955.071,south:-957.523,north:-961.674,inner:-965.092,axis:-959.591};
export const road={south:-920.94,north:-942.43,eastCross:29.12,westCross:-11.473,
  eastStop:33.38,westStop:-15.882,westDivider:-932.82,eastDivider:-929.84,branch:10.148};
export const gate={x:.23,face:-899,railEnd:-920.634};
// Centres of the first and last painted stripe. The last east bar
// and both branch flanks are clipped against the corner returns.
export const crossings=[
  {name:'西',a:[road.westCross-.175,-921.887],b:[road.westCross+.161,-942.203],n:23,w:4.549,t:.38,wear:.166},
  {name:'东',a:[road.eastCross-.173,-921.726],b:[road.eastCross+.154,-942.804],n:24,w:4.602,t:.411,wear:.119,trim:{23:[0,3.231]}},
  {name:'支路',a:[-5.016,-948.743],b:[23.531,-948.668],n:33,w:4.711,t:.392,wear:.341,
    trim:{0:[3.265,0],1:[1.591,0],30:[.459,0],31:[1.71,0],32:[2.689,0]}}
];
export function crossBar({a,b,n,w,t,trim},i){
 const f=i/(n-1),[left,right]=trim?.[i]||[0,0],v=(left-right)*.5,angle=-Math.atan2(b[1]-a[1],b[0]-a[0]);
 const x=a[0]+f*(b[0]-a[0])+v*Math.sin(angle),z=a[1]+f*(b[1]-a[1])+v*Math.cos(angle);
 return {x,z,angle,width:w-left-right,t}
}
export const uRail=[[5.981,-903.12],[6.05,-916.51],[5.83,-918.31],[5.531,-919.06],[5.14,-919.96],[3.94,-920.63],[1.34,-920.634],[-.32,-920.61],[-1.81,-919.96],[-2.89,-918.8],[-3.653,-917.63],[-4.25,-916.07],[-4.667,-913.921],[-5.311,-903.12]];
export const poleFeet=[[-19.254,-943.854],[-5.632,-949.535],[21.459,-961.975],[32.127,-944.153],[64.694,-942.763],[51.12,-942.791],[78.763,-942.851]];

export const passageLights=[
  ...Array.from({length:8},(_,i)=>[S.x,S.bottom+S.clear-.28,S.south-1.65-i*(S.span-3.3)/7]),
  ...[-1,1].flatMap(s=>[1.776,5.881,9.778].map(u=>[S.x+s*(S.arm-u),stairGrade(u)+2.75,s<0?S.south:S.north]))
];
S.start=S.x-S.arm;S.end=S.x+S.arm;
export const stairHoles=[-1,1].map(side=>{
  const z=side<0?S.south:S.north, h=S.width/2, x=S.x+side*(h+S.apron+S.flight/2);
  const w=S.flight/2+.01,d=h+.019;
  return {x,z,w,d,p:[[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]]}
});
export function stairGrade(t){
 let sum=0;
 for(let i=0;i<3;i++)sum+=Math.min(1,Math.max(0,(t-i*(S.run+S.landing))/S.run));
 return S.deck-S.drop*sum/3
}
export const marketLimit=(x,z)=>x>24.95&&x<241&&z>=(x<98?-1078:-1035.5);
export function inMarket(x,z){return (marketLimit(x,z)||z>=-1035.5)&&(x>-38&&x<64&&z<=-887&&z>=-969||x>12&&x<241&&z<=-904)}
// Building 8. The shorter west elevation is the paired-window kiosk wall.
// This heading also ties the street cameras and floor sampler to its steps.
export const frontage={x:100.06,z:-963.25,a:-Math.atan2(.45,47.38),w:Math.hypot(.45,47.38),d:Math.hypot(.18,23.38)};
const F8=frontage,C=Math.cos(F8.a),D=Math.sin(F8.a);
export function fromFront(u,v){return [F8.x+C*u+D*v,F8.z-D*u+C*v]}
// Only the open stairs and tunnel axis have two stacked walking levels.
// Static pathfinding keeps the tunnel reserved. The viewer may cross over it.
export function boreUnder(x,z){
 return Math.abs(x-S.x)<S.width/2+1.142&&z<S.south+3.76&&z>S.north-3.76
}
export function upperWalk(x,z,eyeY){
 return eyeY>.38&&Math.abs(x-S.x)<6.34&&z<S.south+4.1&&z>S.north-4.1
}
// The surface of the small drain by the vacant return is above the
// adjacent slabs. Average over the narrow bars for a shoe-width sample.
export const bGrate={along:4.855,out:1.418,width:.673,depth:.435,base:.292,lip:.304};
const bWing=Math.hypot(35.27,.24);
export function marketFloor(x,z,above=false){
 if(x>24.95&&x<35.7&&z>=-1078.14&&z<=-974)return .147;
 if(x>34&&x<98&&z<=-1030.2&&z>=-1078.5){
    const u=(x-45.07)*.999977-(z+1059.74)*.006805,v=(x-45.07)*.006805+(z+1059.74)*.999977;
    if(u>0&&u<37.194&&v>-.02&&v<=2.037||u>=35.221&&u<37.25&&v<=.03&&v>-18.71){
       const d=Math.max(Math.abs(v+bGrate.along)-bGrate.width/2,Math.abs(u-bWing-bGrate.out)-bGrate.depth/2);
       const h=.283,r=Math.max(0,Math.min(1,.5-d/.156));
       return h+(bGrate.lip+.004-h)*r*r*(3-2*r)
    }
    return .145
  }
  if(x>=98&&x<100.806&&z<=-1030.482&&z>=-1035.56)return x>=99.153?.282:.145;
  if(above&&boreUnder(x,z))return z<=road.south&&z>=road.north?.124:S.deck;
 const h=S.width/2;
 if(Math.abs(z-S.south)<h+.08&&x>S.start-.014&&x<S.x+h)return stairGrade(x-S.start);
 if(Math.abs(z-S.north)<h+.08&&x<S.end+.014&&x>S.x-h)return stairGrade(S.end-x);
 if(Math.abs(x-S.x)<h+.04&&z<=S.south&&z>=S.north)return S.bottom;
 if(x>100&&x<148&&z<=-960.84&&z>=-963.42){
   const u=(x-F8.x)*C-(z-F8.z)*D,v=(x-F8.x)*D+(z-F8.z)*C;
   if(u>=0&&u<F8.w&&v>.01&&v<1.837)return .15+.39*Math.max(0,Math.min(1,(1.83-v)/.879))
 }
}
// A centreline is also used to paint the underpass on the map. It avoids
// the glass porches and the landing outside each stair.
export const underWay=[[15.412,-896],[15.781,-901.27],[15.953,-902.997],[17.94,-904.6],[22.66,S.south],[S.start,S.south],
 [S.x-1.5,S.south],[S.x,S.south-1.5],[S.x,S.north+1.5],[S.x+1.5,S.north],
 [S.end,S.north],[64.132,S.north],[74.732,-950.84],[81.55,-950.75],[86.26,-949.61],[89.2,-950.46],[89.2,-955.5],[89.2,-960.7]];
// The view from the Youke end shows both the shop signs and the top
// and bottom of the orange kiosks. Their separation is an estimate.
// Reserve the counter depth on both sides and the alley below no. 8.
// A blind blue return and the open apron in front of the stair are visible
// in the walk (37–41 s). Only the side facing the apartments shows counters.
export const island={west:92.24,east:94.352,north:-983.42,south:-967.107,alley:95.88};
export const rearLane={x:93.42,z:-995.18,turn:-.0095,depth:4.51};
export const gableRow='八号楼西墙蓝黄亭', returnRow='渭河路北侧摊';
export const wallSigns={0:'旭日小香锅',1:'许师傅熏肉大饼',2:'粥、馅饼、酸辣粉',3:'特色炒米粉（西墙）',
  5:'凉皮卷饼',6:'上海特色鸡柳',7:'煎饼果子'};
export const laneSigns={12:'潍坊炸串',11:'临沂菜煎饼',10:'小海鲜'};
export const southSigns={6:'地瓜坊',7:'一品串串香',8:'驴肉火烧'};
// The kiosk on the corner of the cross street has a sign facing BOTH approaches.
export const inscription=name=>name.replace(/（(?:西墙|残字)）$/,'');
export function pitch(q,i){
 const w=q.width/q.n;
 if(!q.spans)return [w*(i+.5),w];
 return q.spans[i]
}
export function booth(q,i){
 const [u,width]=pitch(q,i),{start:[x,z],a}=q;
 return {row:q.row,name:q.titles[i]||'',width,a,xz:[x+Math.cos(a)*u,z-Math.sin(a)*u]}
}
const EI=island.alley;
export const marketWays=[
 underWay,
 [[89.2,-960.7],[89.15,-964.95],[88.64,-968.4],[88.64,-994],[88,-998.8],[88,-1015.75],[89,-1027]],
 [[89.15,-964.95],[91.185,-964.319],[94.735,-964.356],[EI,-967.2],[EI,-987.35],[EI,-990.24],[92.06,-990.94],[89.11,-994.2],[88,-998.8]],
 // Follow the apron around the temporary scooter rail, past the food court door.
 [[88,-998.8],[88.61,-1008.5],[93.18,-1016.44],[98.91,-1017.79],[111.2,-1017.8],[139,-1017.42],[143,-1023.4],[143,-1026.52],[121.1,-1026.83],[119.28,-1019.97],[110.161,-1019.91],[108.197,-1021.23],[108.92,-1023.778],[108.4,-1026.6],[107.78,-1026.65],[107.55,-1023.61],[103.65,-1023.77],[101.26,-1024.48],[101.3,-1027.165],[99.13,-1027.23],[89,-1027]],
 [[86.7,-968.4],[81.8,-966.64],[56,-966.688],[43,-966.61],[35.2,-971]],
 [[89.2,-960.7],[88.15,lane.axis],[79,lane.axis],[39.45,lane.axis],[38.68,-960.38],[34.4,-961.3],[31.896,-961.487],[29.573,-961.592],[27.853,-961.223],[26.047,-959.923],[24.145,-957.206],[24.934,-954.816],[25.876,-952.922],[26.373,-950.266],[22.6,-945.46]],
 [[89.15,-964.95],[92.76,-964.22],[95.664,-964.37],[96.554,-963.219],[97.076,-959.735],[103.35,-959.016],[112.04,-958.83],[117.591,-958.713],[124.271,-958.735],[136.271,-958.526],[145.472,-958.488]],
 [[88.64,-990.86],[95.88,-990.24],[103.45,-991.23],[122.81,-991.13],[142.76,-991.13],[159.235,-990.342],[170.642,-991.799],[204.224,-991.281],[233.38,-990.93]],
 [[145.472,-958.488],[161.698,-958.22],[161.698,-963.108],[161.698,-979.265],[161.698,-986.781],[157.78,-990.538],[142.76,-991.13]],
 [[161.698,-958.22],[169.844,-958.165],[177.124,-958.056],[186.497,-957.762],[203.46,-957.66],[219.24,-957.428],[234.659,-957.282]],
 [[89,-1027],[90.386,-1035.887],[88.36,-1045.341],[83.264,-1055.728],[80.253,-1057.079],[77.498,-1056.6],[69.433,-1055.093],[64.446,-1054.981]],
 [[83.264,-1055.728],[87.784,-1056.411],[90.898,-1059.146],[91.66,-1064.308],[91.663,-1070.713]],
 [[81.598,-1057.451],[81.622,-1062.45],[81.695,-1075.173]]
];

// Shared bay construction marks measured in the façade's local coordinates.
// The second tier projects left of the upper sign at the black internet
// café column and again at the red/green boundary. Doorway jambs differ
// from the sign joints where an air conditioning stack takes up the return.
// South wall control heights. The upper piers were fitted separately from
// the offset shop dividers. The envelope comes from the footprint, not
// from the nominal floor area of any one real-estate listing.
export const upperGrid=[0,6.156,11.903,17.60,23.231,29.137,35.11,40.936,F8.w];
export const shopDatum=[5.984,3.977,2.832,.54];
export function fasciaHeight(y){
  const [cap,bar,head,base]=shopDatum;
  if(y<=base)return y;
  if(y<3.07)return base+(y-base)*(head-base)/(3.07-base);
  if(y<4.102)return head+(y-3.07)*(bar-head)/1.032;
  if(y<5.90)return bar+(y-4.102)*(cap-bar)/1.798;
  if(y<9.245)return cap+(y-5.9)*(9.245-cap)/3.345;
  return y
}
export const lowerJoint=[0,0,-.398,0,-.221,0,0,0,0,0];
export const sillJoint=[0,0,-.39,0,.442,0,0,0,-.219,0];
export const tierDepth=.167;
export const sillDepth=.128;
export function openingFit(w,i,joints){
  const l=joints[i]||0,r=joints[i+1]||0;
  return {shift:(l+r)*.5,width:w+r-l}
}
