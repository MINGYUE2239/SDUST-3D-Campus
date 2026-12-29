// Cross-check the *assembled* school scene and the stand-alone precinct.
// Include the two sides of each stair and both storeys of the crossing.
// This is a visibility/consistency test, not an as-built survey.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {Vector3} from 'three';
import {geometryIndex} from './optical.mjs';
import {createCollision} from './collision.js';
import {levelAt} from './terrain.js';
import {boreUnder,upperWalk,subway as S,road as R,stairGrade} from './market-plan.js';
import {excursions,walkCurve} from './excursions.js';

const base='../outputs/',d=JSON.parse(read('modeldata.json','utf8'));
assert.deepEqual(d.street.subway,S);
const {test}=createCollision(d),round=v=>+v.toFixed(3),up=new Vector3(0,1,0),down=new Vector3(0,-1,0);
const did=[];
function run({objects,cast},name){
 const near=objects.filter(({box:b})=>b.min.x<76&&b.max.x> -26&&b.min.z< -892&&b.max.z> -961);
 const report={name,overRoad:0,underRoad:0,slopes:0,footways:0,courtyard:0,maxCourtError:0,low:0,high:0,maxVerticalError:0,failures:[]};
 const p=new Vector3();
 function sample(path,x,z,floor,deck=false){
   const eye=floor+1.77,above=upperWalk(x,z,eye);
   const blocked=test(x,z,.023,above),level=levelAt(d,x,z,above);
   const overhead=cast(p.set(x,floor+.218,z),up,1.834,near);
   const base=cast(p.set(x,floor+.208,z),down,.535,near);
   const e=base?Math.abs(base[1]-.208):999;
   const mismatch=Math.abs(level-floor)>.185||Math.abs(level-floor)>.02&&path==='underRoad';
   const bad=overhead||e>.188||blocked||mismatch;
   report.maxVerticalError=Math.max(report.maxVerticalError,round(e));
   if(bad)report.failures.push({path,x:round(x),z:round(z),floor:round(floor),level:round(level),above,blocked,overhead:overhead?.[0],under:base?.[0],e:round(e)});
   report[path]++;
   if(path==='underRoad'||path==='overRoad'){
      if(boreUnder(x,z))assert.equal(above,deck,path);
      if(deck)report.high++;else report.low++
   }
 }
 for(let side of [-1,1]){
   for(let i=0;i<118;i++){
     const u=-.332+(S.flight+.889)*i/117;
     for(let j=-6;j<=6;j++){
       const x=S.x+side*(S.arm-u),z=(side>0?S.north:S.south)+j*.395;
       sample('slopes',x,z,stairGrade(u))
     }
   }
 }
 for(let x=-6;x<=6;x++){
   for(let j=0;j<=327;j++)sample('underRoad',S.x+x*.384,S.north+.02+j*(S.span-.04)/327,S.bottom);
 }
 for(let i=0;i<=7;i++){
   const z=R.south-.899-i*((R.south-R.north-1.8)/7);
   for(let k=-77;k<=77;k++)sample('overRoad',S.x+k*.107,z,.124,true)
 }
 for(let i=0;i<118;i++){
   const z=R.south-.21+(R.north-R.south+.45)*i/117;
   for(let x of [R.eastCross,R.westCross])for(let u of [-1.31,0,1.31])sample('footways',x+u,z,.124);
 }
 // Check the extended north pavement on *both* GLBs, including the
 // roadside strips and the apron below each of the two B facades.
 const court=objects.filter(({box:b})=>b.min.x<98&&b.max.x>45&&b.min.z< -1032&&b.max.z> -1078);
 function north(x,z){
    const y=levelAt(d,x,z);
    const surface=cast(p.set(x,y+.184,z),down,.498,court);
    const error=surface?Math.abs(surface[1]-.184):999;
    report.courtyard++;
    report.maxCourtError=Math.max(report.maxCourtError,round(error));
    if(error>.029)report.failures.push({path:'courtyard',x:round(x),z:round(z),floor:round(y),surface:surface?.[0],e:round(error)})
 }
 for(let j=0;j<=162;j++){
    const z=-1076.81+j*.181;
    for(let x of [90.31,91.45,92.96,94.863])north(x,z);
 }
 for(let j=0;j<=141;j++){
    const z=-1075.79+j*.116;
    for(let x of [81.474,81.761])north(x,z);
 }
 for(let j=0;j<150;j++)north(55+j*.16,-1058.54);
 for(const q of d.places.slice(225,228))north(q.x,q.z);
 did.push(report);
 console.log(name,report.slopes,report.underRoad,report.overRoad,report.footways,report.maxVerticalError,'miss',report.failures.length,report.failures.slice(0,2))
}
run(geometryIndex(false),'校园整体');
run(geometryIndex(false,read(base+'北门小吃街.glb')),'独立街区');

// A pupil cannot see through the asphalt, but walking over the buried
// crossing must not snap them down into it. Follow the previous eye height.
const trails=[];
for(let [label,path,declared] of [
 ['东向跨越地道顶板',[[25,-934],[66,-934]],false],
 ['西向跨越地道顶板',[[66,-927],[26,-927]],false],
 ['出校地下路线',d.street.paths[0],true],
 ['入校地下路线',d.street.paths[0].slice().reverse(),true]
]){
 let eye=1.926,low=eye,high=eye,max=0,failures=[];
 for(let i=1;i<path.length;i++){
   let [x,z]=path[i-1],[u,v]=path[i],n=Math.ceil(Math.hypot(u-x,v-z)/.072);
   for(let j=0;j<=n;j++){
     const a=x+(u-x)*j/n,b=z+(v-z)*j/n,deck=upperWalk(a,b,eye),h=levelAt(d,a,b,deck)+1.77,obstacle=test(a,b,.038,deck);
     if(obstacle||Math.abs(h-eye)>.171)failures.push({a,b,h,eye,deck,obstacle});
     low=Math.min(low,h);high=Math.max(high,h);max=Math.max(max,Math.abs(h-eye));eye=h
   }
 }
 trails.push({label,low:round(low),high:round(high),max:round(max),miss:failures.length,first:failures[0]});
 assert(declared?Math.abs(low-S.bottom-1.77)<.033:low>1.715,label)
}
const routes=[];
for(let e of excursions(d).slice(20)){
 const c=walkCurve(e.line,d,test);let failure=0,step=0,m=0,first;
 for(let k=0,n=Math.ceil(c.length/.083);k<=n;k++){
   const q=c.pose(c.length*k/n),b=test(q.x,q.z,.074,upperWalk(q.x,q.z,q.y));
   if(b){failure++;first??=[b,q.x,q.z]}
   if(k)step=Math.max(step,Math.abs(m-q.y));m=q.y
 }
 routes.push({name:e.name,len:round(c.length),failure,step:round(step),first})
}
console.log('Deck walking',trails,'Walk issues',routes.filter(q=>q.failure||q.step>.18));
const filename=base+'北门上下层检查.json';
write(filename,JSON.stringify({did,trails,routes},null,2)+'\n');
assert.equal(did.reduce((a,b)=>a+b.failures.length,0),0,'Unwalkable mesh');
assert(trails.every(q=>q.miss===0)&&routes.every(q=>!q.failure&&q.step<.18),'Grade transition or route issue');
