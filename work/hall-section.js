// Section through the lecture hall in the east podium. These fitted values
// are estimates from the foyer, stage and seating photographs, not survey
// coordinates. The mesh, camera ground and walking controller share them.
export const auditorium={x:54.93,w:27.213,back:36.276,front:5.362,apron:11.65,
  rows:24,start:14.064,pitch:.857,cross:1.184,rise:.15,seat:.519,stage:.992,
  stairEnd:9.12,stairStart:7.513,stepDepth:1.247};
const t=auditorium;
export const rowZ=j=>t.start+t.pitch*j+(j>=t.rows/2?t.cross:0);
export const rowBase=j=>t.rise*j;
export const crossover=(rowZ(11)+rowZ(12))/2;
export const edgeAt=j=>j===0?rowZ(0)-t.pitch*.5:j===t.rows?t.back:(rowZ(j)+rowZ(j-1))*.5;
const clamp=n=>Math.max(0,Math.min(1,n));
export function onStage(u,z){
  return z>=t.front&&z<=t.apron&&Math.abs(u)<t.stairEnd+.032
}
export function auditoriumFloor(x,z){
  const u=Math.abs(x-t.x);
  if(u>t.w*.5+.078||z<t.front-.064||z>t.back+.101)return 0;
  if(z<t.apron+.015){
    if(u>=t.stairEnd)return 0;
    if(u<t.stairStart)return t.stage;
    return t.stage*clamp((t.stairEnd-u)/(t.stairEnd-t.stairStart));
  }
  if(z<rowZ(0))return 0;
  // A gently smoothed foot path follows the actual stair nosings. An
  // interpolated cross aisle stays at one height across its clear width.
  if(z>=rowZ(t.rows-1))return rowBase(t.rows-1);
  if(z<crossover-1.003)return (z-t.start)/t.pitch*t.rise;
  if(z>crossover+1.003)return (z-t.start-t.cross)/t.pitch*t.rise;
  return rowBase(11)+t.rise*clamp((z-crossover+.235)/.47);
}

// Recess of the west stair from the gate line. In the west-stair view,
// two directories and a side corridor fit before the first timber tread.
// Keep the cut in the slabs, route endpoints and collision limits together.
// The west door and the stair are parallel, separated by an open pier.
// West entrance facing inwards: service hall on the left, stair on the right.
const center=4.7;
export const westWell=Object.freeze({start:-56.8,end:-42.8,rear:-68.32,
  center,axis:center-1.97,north:center-4,south:center+4});
export const westService=Object.freeze({x:-71.421,z:-11.986,door:-59.197,wall:-7.829});

// Stair attachment points are shared by the rails, cutouts in the floor,
// navigation and the reverse-walk tests. The wide end of the court in the
// award photograph spans six storeys. The flights line its long edge. The
// short upper flight folds back to the north beside the 8F bridge.
// Its turn is occluded in the lower photo. Keep this a fitted estimate.
export const atriumN=-11.55,atriumS=8.55;
export const span=2.584;
export function stairLayout(f){
 if(f===7)return {start:13.476,end:10.687,edge:-4.87};
 const start=13.281,end=f===2?-2.073:-4.613;
 const a=f===2?-7.659:-8.457,b=-10.091,mid=(start+end)/2;
 return {start,end,mid,a,b,run:(start-end-2*span)/2}
}
export function stairPath(f){
 if(f===1)return [[westWell.start-.87,westWell.axis],[westWell.end+.79,westWell.axis]];
 const {start,end,mid,a,b,edge}=stairLayout(f);
 if(f===7)return [[start,atriumN-.854],[start,edge+span/2],[end,edge+span/2],[end,atriumN-.854]];
 return [[start,atriumN-.837],[start,a],[mid,a],[mid,b],[end,b],[end,atriumN-.837]]
}
