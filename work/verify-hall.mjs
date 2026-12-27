import {registeredViews} from './hall-register.mjs';
import {landingFor} from './hall-section.js';
import {makeHall} from './hall.mjs';
import {walkHall} from './hall-walk.js';
import {pathfinder} from './hall-path.js';
import {walkTests} from './hall-check.mjs';
import assert from 'node:assert/strict';
const plan=makeHall(),walker=walkHall(plan),nav=pathfinder(walker);
assert.deepEqual(walkTests(plan,true),[]);
const anchors=registeredViews(plan);
assert.equal(anchors.length,44);
assert.equal(anchors.filter(q=>q.delta===null).length,4);
assert.deepEqual([...new Set(anchors.map(q=>q.f))],[1,2,3,4,5,6,7,8]);
console.log('Registered tour stations',anchors.length,'matched by adjacent rooms',anchors.filter(q=>q.delta===null).length);
// The north threshold must not lift the floor in either study wing.
for(const x of [-61,-48,48,61])for(let z=-36.6;z<-34;z+=.084)
  assert.equal(walker.elevation(1,x,z),plan.levels[1]);
let failures=[],total=0,samples=0;
const lift=f=>({...landingFor(f),id:'lift'+f});
const origin=plan.spots.find(q=>q.id==='main');
for(const to of [...plan.spots,...Array.from({length:8},(_,j)=>lift(j+1))]){
  for(const [a,b] of [[origin,to],[to,origin]]){
    const route=nav.connect(a,b);
    if(!route){
      const other=a===origin?b:a;
      failures.push(a.id+'->'+b.id);
      console.log('FAIL',a.id,b.id,other.f,other.x,other.z);
      continue
    }
    total+=route.length;samples+=route.points.length;
  }
}
console.log('Checked',samples,'walking samples and',Math.round(total),'route metres.');
assert.deepEqual(failures,[]);
