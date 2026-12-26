// Section through the lecture hall in the east podium. These fitted values
// are estimates from the foyer, stage and seating photographs, not survey
// coordinates. The mesh, camera ground and walking controller share them.
export const auditorium={x:54.93,w:27.213,back:36.276,front:5.362,apron:11.65,
  rows:24,start:14.064,pitch:.857,cross:1.184,rise:.172,seat:.519,stage:.992,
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
export const westWell=Object.freeze({start:-56.8,end:-42.8,rear:-65.28,axis:-1.97});
