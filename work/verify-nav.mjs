// Validate the paths used by the offline browser, including the last
// centimetres between the grid and each selected approach.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createCollision} from './collision.js';
import {planner} from './route.js';
import {levelAt} from './terrain.js';
import {walkCurve} from './excursions.js';
const data=JSON.parse(readFileSync('modeldata.json'));
const {test}=createCollision(data),plan=planner(data,test);
let total=0,worst=0,step=0,checks=0,start=performance.now(),report=[];
for(const {name,x,z} of data.places){
 const line=plan([0,-324],[x,z]);
 assert(line,'No path to '+name);
 const {path,length}=walkCurve(line,data,test);
 let rise=0,old=0;
 for(let i=0;i<path.length;i++){
   const [a,b]=path[Math.max(0,i-1)],[c,d]=path[i],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/.13));
   for(let j=1;j<=n;j++){
     const u=a+(c-a)*j/n,v=b+(d-b)*j/n,why=test(u,v),h=levelAt(data,u,v);
     if(why)throw new Error(name+' blocked by '+why+' at '+[u,v]);
     if(i)rise=Math.max(rise,Math.abs(old-h));
     old=h;checks++
   }
 }
 assert(rise<.5,name+' vertical discontinuity '+rise);
 worst=Math.max(length,worst);step=Math.max(rise,step);total+=length;
 report.push({name,metres:+length.toFixed(1),step:+rise.toFixed(3)})
}
const returns=[];
const {x:peakX,z:peakZ}=data.summitDeck;
for(let p of [[peakX,peakZ],[peakX+3,peakZ-1]]){
 const line=plan(p,[0,-324]);
 assert(line,'No way back from pavilion');
 const trip=walkCurve(line,data,test);
 let y=levelAt(data,...p),jump=0;
 for(let i=0;i<=trip.length;i+=.12){
   let at=trip.at(i),h=levelAt(data,...at);
   assert(!test(...at),'Blocked descent at '+at);
   jump=Math.max(jump,Math.abs(y-h));y=h
 }
 assert(jump<.25,'Steep descent '+jump);
 returns.push({metres:+trip.length.toFixed(1),step:+jump.toFixed(3)})
}
const stage=data.places.find(q=>q.name==='繁星广场舞台'),stageRuns=[];
if(stage){
 const dest=[stage.x,stage.z];
 for(const p of [[0,52],[-30,-665],[31,-665],[0,-867]]){
   for(const [a,b] of [[p,dest],[dest,p]]){
     const line=plan(a,b);assert(line,'Stage route missing: '+a+' -> '+b);
     const run=walkCurve(line,data,test);let old=levelAt(data,...a),rise=0;
     for(let m=0;m<run.length;m+=.07){
       const v=run.at(m),y=levelAt(data,...v);
       assert(!test(...v),'Blocked stage path '+v);
       rise=Math.max(rise,Math.abs(y-old));old=y
     }
     assert(rise<.222,'Stage step too steep');
     stageRuns.push({a,b,metres:+run.length.toFixed(1),step:+rise.toFixed(3)})
   }
 }
}
const result={returns,stageTrips:stageRuns.length,origin:[0,-324],destinations:report.length,checks,worstStep:+step.toFixed(3),longest:+worst.toFixed(2),seconds:+((performance.now()-start)/1000).toFixed(2)};
console.log(result);
writeFileSync('../outputs/paths.json',JSON.stringify({...result,report,stageRuns},null,2));
