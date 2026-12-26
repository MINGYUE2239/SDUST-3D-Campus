import assert from 'node:assert/strict';
import {walkHall,hallDoors} from './hall-walk.js';
import {levels} from './hall-kit.mjs';
import {auditorium as hall,crossover,westWell} from './hall-section.js';
export function walkTests(plan,verbose=false){
  const walker=walkHall(plan);let total=0;
  function track(state,path){
    let [x,z]=path[0];
    for(const [u,v] of path.slice(1)){
      let n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/.069));
      for(let j=1;j<=n;j++){
        const a=x+(u-x)*j/n,b=z+(v-z)*j/n;
        const next=walker.move(state,a,b);
        assert.notEqual(next,null,JSON.stringify({state,x,z,u,v,a,b},null,0));
        if(state&&next)assert(Math.abs(state.y-next.y)<.08,'height continuity '+[a,b,state.y,next.y]);
        state=next;total++
      }
      x=u;z=v
    }return state
  }
  for(const q of hallDoors){
    const point=t=>[q.x+t*q.dx,q.z+t*q.dz],path=[point(.64),point(q.f===2?-4.6:-9.5)];
    const s=track(null,path);assert.equal(s?.f,q.f);assert.equal(track(s,path.reverse()),undefined)
  }
  function both(n,points){
    const s=track({f:n,y:levels[n]},points);
    assert.equal(s?.f,n+1);assert.equal(s?.y,levels[n+1]);
    const r=track(s,points.reverse());assert.equal(r?.f,n);assert.equal(r?.y,levels[n])
  }
  both(1,[[westWell.start-.8,westWell.axis],[westWell.end+.8,westWell.axis]]);
  for(let n=2;n<=7;n++)both(n,[[-14.1,9.5],[-14.1,-1.5],[-12.695,-1.5],[-12.695,-12.5]]);
  // Verify the lecture hall by walking each side from the glass foyer,
  // then climb the stage, transverse aisle, and top landing in both directions.
  for(const s of [-1,1]){
    const x=hall.x,door=x+s*11.737;
    const paths=[
      [[door,.492],[door,12.724],[x+s*9.459,12.724],[x+s*9.459,11.151],[x+s*6.32,11.151],[x+s*6.32,10.32],[x,10.32]],
      [[door,.492],[door,12.726],[x+s*6.362,12.726],[x+s*6.362,35.714],[x+s*12.785,35.714],
       [x+s*12.785,crossover+.28],[x,crossover+.28]]
    ];
    for(const path of paths){
      const t=track(walker.spotAt({f:1,x:door,z:.492}),path);
      assert.equal(t?.f,1);
      const returned=track(t,path.reverse());assert.equal(returned?.y,levels[1])
    }
  }
  assert.equal(plan.stats['报告厅座席'],1000);
  const failed=[];
  for(const q of plan.spots)if(!walker.spotAt(q))failed.push(q.id+' '+q.f+'F '+q.name+' '+q.x+','+q.z);
  if(verbose)console.log({doors:hallDoors.length,stairPairs:7,placements:plan.fittings.length,samples:total,spots:plan.spots.length,failed});
  return failed
}
