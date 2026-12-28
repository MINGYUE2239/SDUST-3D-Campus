// Local x east, z south, values in metres. The two open stairs face in
// opposite directions in the university panorama. Keep the return corners
// inside the portal boxes. A shared profile drives geometry and walking.
export const subway={x:64.4,south:-910.94,north:-946.4,width:6,deck:.156,drop:5.28,
  run:11*.32,landing:1.62,apron:1.58};
const S=subway;
S.flight=S.run*3+S.landing*2;
S.arm=S.flight+S.apron+S.width/2;
S.bottom=S.deck-S.drop;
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
export const marketLimit=(x,z)=>x>32&&x<153&&z>=-1035.5;
export function inMarket(x,z){return x>12&&x<156&&z<=-904&&z>=-1035.5}
// South wall of building 8. The court-facing short end is plain render.
// This heading also ties the street cameras and floor sampler to its steps.
export const frontage={x:100.06,z:-963.25,a:-Math.atan2(.45,47.38),w:Math.hypot(.45,47.38),d:Math.hypot(.18,23.38)};
const F8=frontage,C=Math.cos(F8.a),D=Math.sin(F8.a);
export function fromFront(u,v){return [F8.x+C*u+D*v,F8.z-D*u+C*v]}
export function marketFloor(x,z){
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
export const underWay=[[16,-903],[22,-904.3],[24,-909.8],[31,S.south],[S.start,S.south],
 [S.x-1.5,S.south],[S.x,S.south-1.5],[S.x,S.north+1.5],[S.x+1.5,S.north],
 [S.end,S.north],[86.2,S.north],[89.2,-948.45],[89.2,-953.5],[89.2,-960.7]];
// The view from the Youke end shows both the shop signs and the top
// and bottom of the orange kiosks. Their separation is an estimate.
// Reserve the counter depth on both sides and the alley below no. 8.
export const island={west:92.24,east:95.142,north:-993.65,south:-967.107,alley:96.27};
const EI=island.alley;
export const marketWays=[
 underWay,
 [[89.2,-960.7],[89.15,-964.95],[88.64,-968.4],[88.64,-994],[88,-998.8],[88,-1015.75],[89,-1027]],
 [[89.15,-964.95],[94.735,-965.25],[EI,-967.2],[EI,-987.35],[EI,-992.4],[95.215,-994.89],[91.41,-996.724],[88,-998.8]],
 [[88,-998.8],[98,-1003.3],[110,-1006],[132,-1006],[138,-1013],[138,-1022.9],[98,-1022.9],[89,-1027]],
 [[86.7,-968.4],[81.8,-966.64],[56,-966.64],[43,-967.25],[35.2,-971]],
 [[89.2,-960.7],[84.6,-964.5],[82,-965.5],[79.9,-965],[79,-960],[79,-956.57],[39.45,-956.57],[38.68,-960.38],[34.4,-961.3],[28.56,-953.1],[22.6,-945.46]],
 [[89.15,-964.95],[92.76,-965.18],[95.664,-964.93],[96.554,-963.219],[97.076,-960.456],[103.35,-959.016],[112.04,-958.83],[117.591,-958.713],[124.271,-958.735],[136.271,-958.526],[145.472,-958.488]]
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
