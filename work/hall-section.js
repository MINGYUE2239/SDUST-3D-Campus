// Section through the lecture hall in the east podium. These fitted values
// are estimates from the foyer, stage and seating photographs, not survey
// coordinates. The mesh, camera ground and walking controller share them.
// Hold the rear wall and the gallery doors fixed. Fit the unmeasured
// stage and seating between them without scaling a seat or the risers.
export const auditorium={x:54.93,w:27.213,back:36.276,entry:11.183,east:8.829,west:13.358,front:11.484,apron:15.488,
  rows:24,start:17.58,pitch:.705,cross:1.18,rise:.15,seat:.519,stage:.992,
  stairEnd:9.12,stairStart:7.513,stepDepth:1.247};
const t=auditorium;
export const rowZ=j=>t.start+t.pitch*j+(j>=t.rows/2?t.cross:0);
export const rowBase=j=>t.rise*j;
export const crossover=(rowZ(11)+rowZ(12))/2;
export const edgeAt=j=>j===0?rowZ(0)-t.pitch*.5:j===t.rows?t.back:(rowZ(j)+rowZ(j-1))*.5;
const clamp=n=>Math.max(0,Math.min(1,n));
export function onStage(u,z){
  return z>=t.front&&z<=t.apron&&(Math.abs(u)<t.stairStart||z>=t.apron-t.stepDepth&&Math.abs(u)<t.stairEnd+.032)
}
export function auditoriumFloor(x,z){
  const u=Math.abs(x-t.x);
  if(u>t.w*.5+.078||z<t.front-.064||z>t.back+.101)return 0;
  if(z<t.apron+.015){
    if(u>=t.stairEnd)return 0;
    if(u<t.stairStart)return t.stage;
    // The stair is only as deep as the downstage landing. Behind it
    // the east entrance passage must remain at the level of the foyer.
    if(z<t.apron-t.stepDepth)return 0;
    // A tread rises at its leading edge. Centre the walking plane on
    // the six tread tops, feathering the first nosing into the apron.
    const q=(t.stairEnd-u)/(t.stairEnd-t.stairStart);
    return t.stage*clamp(q+clamp(6*q)/12);
  }
  if(z<rowZ(0))return 0;
  // A gently smoothed foot path follows the actual stair nosings. An
  // interpolated cross aisle stays at one height across its clear width.
  if(z>=rowZ(t.rows-1))return rowBase(t.rows-1);
  if(z<crossover-(t.pitch+t.cross)/2)return (z-t.start)/t.pitch*t.rise;
  if(z>crossover+(t.pitch+t.cross)/2)return (z-t.start-t.cross)/t.pitch*t.rise;
  return rowBase(11)+t.rise*clamp((z-crossover+.235)/.47);
}

// Recess of the west stair from the gate line. In the west-stair view,
// two directories and a side corridor fit before the first timber tread.
// Keep the cut in the slabs, route endpoints and collision limits together.
// The west door and the stair are parallel, separated by an open pier.
// West entrance facing inwards: service hall on the left, stair on the right.
const center=7.23;
export const westWell=Object.freeze({start:-59.54,end:-42.36,rear:-68.32,
  center,axis:center-1.97,north:center-4,south:center+4});
export const westService=Object.freeze({x:-72.619,z:-15.018,door:-60.395,wall:-10.861});

// Both glazed side entrances open on level hall floors. Resolve the
// existing exterior height difference within the vestibules. The hidden
// steps are an estimate, not measured from the public photos.
export const sideSill=Object.freeze({inside:68.758,outside:70.55,z:-2.956,width:3.72,rise:.66,count:4});

// East stair between the three reception rooms and the auditorium.
// Photos 138–143 and the view looking west put the pedestrian side north.
const en=3.618,es=10.945;
export const eastWell=Object.freeze({start:59.54,end:42.36,center:(en+es)/2,axis:5.479,
  north:en,south:es,half:(es-en)/2,screen:59.568,reception:-5.716,header:-11.042});
export const eastPath=()=>[[eastWell.start+.87,eastWell.axis],[eastWell.end-.79,eastWell.axis],[39.426,eastWell.axis]];

// The atrium flights alternate about a central landing on the north side.
// Lower side runs and the over-bridge return are registered separately.
// Register the galleries against the inner rails, independent of the outer
// cladding. Median dimensions of the public 3–8F tour, rounded to 5 cm.
// All positions are in the library's metre frame, +x east and +z south.
export const atriumX=16.45,atriumN=-10.6,atriumS=7.6,bridgeHalf=8.6;
export const coreN=-13.25,coreS=11.2,innerCore=16.5,outerCore=25.65;
export const landingFor=f=>({f,x:19.38,z:-11.85,yaw:Math.PI,pitch:0,fov:73});
export const portalFor=s=>s<0?-14.24:12.43;

// Fitted from the five side-aisle banners and the 702 end panels.
// [eye distance from axis, north/south position, stand centre, depth, spin].
// All six bays share the same end panel. Keep the features used by the
// projection checker tied to the physical face of the sign.
export const aisleStops={
  w5:[18.48,-2.23,.605,8.663,.009], e5:[18.57,-2.25,-.739,8.606,-.042],
  w6:[18.64,-9.73,-.695,8.571,.014],e6:[18.76,-3.97,.754,8.739,-.084],
  w7:[18.62,-5.4,.743,8.576,.023],e7:[18.56,-2.46,0,0,0]
};
export const aisleBanner={w:.79,h:1.75,foot:.126};
export const topBays={
  w8:{first:-7.138,inside:-.928,table:26.076,edge:-8.109},
  e8:{first:7.079,inside:-1.015,table:26.31,edge:-9.346}
};
// The two stair courts inside the tower are below the east and west
// galleries. Three runs in each, distinct from the wide timber stairs.
export const sideWell={inner:17.57,outer:25.18,north:-5.04,south:2.83,width:2.28,foot:19.41};
export function sidePath(s){
  const {inner,outer,north,south,width,foot}=sideWell;
  return [[s*18.82,north-1.032],[s*18.82,north+width/2],
    [s*(outer-width/2),north+width/2],[s*(outer-width/2),south-width/2],
    [s*(inner-.97),south-width/2]]
}
// Keep the 209 / 210 front, the south passage and the end window on
// one line after fitting the two classrooms to the existing west facade.
export const westTeaching=Object.freeze({front:-61.416,door:23.665,depth:7.125,
  south:30.378,wall:-58.751,end:36.425});
export const westCourts=[
  [-63.796,-13.454,-45.254,-5.687],[-63.796,3.305,-34.259,11.063],[-63.796,20.45,-45.567,27.784]
];
// Lower opening inside the measured rail axes. The local returns provide
// a ceiling above both classroom fronts without altering the upper aisle.
export const southCourtOpening=Object.freeze([westTeaching.front+1.288,westCourts[2][1],westCourts[2][2],26.067]);
export const span=2.456;
export const stairX=.997,wingAxis=15.206,wingWidth=2.036,wingFront=-3.467;
export function stairLayout(f){
  const r=span/2,center=stairX,s=f===3||f===8?1:-1;
  const a=atriumN+r,b=a+span;
  const outer=center+s*(f===3?6.557:6.325);
  return {center,s,a,b,outer,len:Math.abs(outer-center)-span}
}
export function wingPath(s){
  const x=s*wingAxis,u=s*(wingAxis-wingWidth),a=atriumN+wingWidth*.5,b=wingFront-wingWidth*.5;
  return [[x,wingFront+.848],[x,a],[u,a],[u,b],[x,b],[x,atriumN-.872]]
}
export function stairPath(f){
  if(f===1)return [[westWell.start-.87,westWell.axis],[westWell.end+.79,westWell.axis]];
  if(f===2)return wingPath(1);
  const {center:x,a,b,outer:u}=stairLayout(f),z=atriumN-.839;
  return [[x,z],[x,b],[u,b],[u,a],[x,a],[x,z]]
}
