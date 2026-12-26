// Visibility-smoothed A* on walkable surfaces. Stairs are explicit edges, not
// graph shortcuts: an entire requested trip is replayed against the pedestrian
// controller at <= 7.5 cm spacing before it is offered in the viewer.
const {abs,min,max,ceil,round,hypot}=Math;
const step=.2,W=748,D=428,X=74.8,Z=42.8,count=W*D;
const point=i=>[(i%W)*step-X,Math.floor(i/W)*step-Z];
const key=([x,z])=>round((x+X)/step)+round((z+Z)/step)*W;
const delta=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
const R=.235;
import {westWell} from './hall-section.js';
const flights=f=>f===1?[[westWell.start-.87,westWell.axis],[westWell.end+.79,westWell.axis]]:[[-14.10,9.48],[-14.10,-1.50],[-12.695,-1.50],[-12.695,-12.43]];
export function pathfinder(walker){
  const {plan,test}=walker,levels=plan.levels;
  const maps=[],memo=new Map();
  function ground(f,x,z){
    let y=walker.elevation(f,x,z);
    if(f===1){
      if(x>=-2&&x<=2&&z< -29.73&&z>=-34.4)y=.6+.48*(-29.73-z)/4.67;
      if(abs(x)>65.29&&abs(x)<70.55&&abs(z+2.956)<1.866)y=.6+.66*(abs(x)-65.29)/5.26
    }
    return y
  }
  function open(f,x,z,r=R){
    const y=ground(f,x,z),a=test(f,x,z,y,r);
    return a&&a.f===f&&abs(a.y-y)<.025
  }
  function line(f,a,b,r=R){
    const n=ceil(delta(a,b)/.071);
    for(let i=1;i<n;i++)if(!open(f,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,r))return false;
    return true
  }
  function flat(f,a,b){
    const signature=[f,...a,...b].join(':');
    if(memo.has(signature))return memo.get(signature);
    if(line(f,a,b,R+.049))return [a,b];
    const seen=maps[f]??(maps[f]=new Uint8Array(count));
    const cost=new Float32Array(count),parents=new Int32Array(count);
    const queue=[],done=new Uint8Array(count);
    function free(i){
      if(i<0||i>=count)return false;
      if(!seen[i]){
        const [x,z]=point(i);
        seen[i]=open(f,x,z,R+.023)?open(f,x,z,.43)?3:2:1;
      }
      return seen[i]>1
    }
    function nearest(a){
      const i=key(a);let d=99,k=-1;
      for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){
        const v=i+x+z*W,l=delta(point(v),a);
        if(l<d&&free(v)&&line(f,a,point(v))){d=l;k=v}
      }
      return k
    }
    const start=nearest(a),end=nearest(b);if(start<0||end<0)return null;
    function push(i,value){
      let n=queue.length;
      while(n>0){
        const j=(n-1)>>1;
        if(queue[j].v<=value)break;
        queue[n]=queue[j];n=j
      }
      queue[n]={i,v:value}
    }
    function pop(){
      const p=queue[0].i,last=queue.pop();
      if(queue.length){
        let n=0;
        while(n*2+1<queue.length){
          let j=n*2+1;
          if(j+1<queue.length&&queue[j+1].v<queue[j].v)j++;
          if(queue[j].v>=last.v)break;
          queue[n]=queue[j];n=j
        }
        queue[n]=last
      }
      return p
    }
    cost[start]=1;push(start,0);
    while(queue.length){
      const k=pop();if(done[k])continue;
      done[k]=1;
      if(k===end)break;
      for(const d of [-1,1,W,-W,W+1,W-1,-W-1,-W+1]){
        const j=k+d,diag=abs(d)!==1&&abs(d)!==W;
        if(done[j]||!free(j))continue;
        if(diag){
          const dz=d>0?W:-W;
          if(!free(k+dz)||!free(k+d-dz))continue
        }
        const w=cost[k]+(diag?1.414213:1)*(seen[j]===3?1:1.42);
        if(!cost[j]||cost[j]>w+.0001){
          parents[j]=k;cost[j]=w;push(j,w+delta(point(j),b)/step)
        }
      }
    }
    if(!done[end])return null;
    const raw=[b];
    for(let k=end;k!==start;k=parents[k])raw.push(point(k));
    raw.push(point(start),a);raw.reverse();
    const path=[a];
    for(let i=0;i<raw.length-1;){
      let next=i+1;
      for(let j=raw.length-1;j>i+1;j--){
        if(line(f,raw[i],raw[j],R+.056)){next=j;break}
      }
      if(next===i+1){
        for(let j=min(raw.length-1,i+24);j>i+1;j--)if(line(f,raw[i],raw[j],R+.004)){next=j;break}
      }
      path.push(raw[next]);i=next
    }
    if(memo.size>150)memo.clear();memo.set(signature,path);
    return path
  }
  function connect(start,goal){
    let f=start.f,pos=[start.x,start.z];
    const way=[pos];
    while(f!==goal.f){
      const dir=f<goal.f?1:-1;
      const stair=dir>0?flights(f):flights(f-1).reverse();
      const leg=flat(f,pos,stair[0]);if(!leg)return null;
      way.push(...leg.slice(1),...stair.slice(1));pos=stair.at(-1);f+=dir
    }
    const leg=flat(f,pos,[goal.x,goal.z]);if(!leg)return null;
    way.push(...leg.slice(1));
    let state=walker.spotAt(start),length=0;
    if(!state)return null;
    const points=[{x:start.x,z:start.z,y:state.y,d:0,state}];
    for(let j=1;j<way.length;j++){
      const a=way[j-1],b=way[j],l=delta(a,b);
      const n=ceil(l/.074);
      for(let i=1;i<=n;i++){
        const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;
        const next=walker.move(state,x,z);if(!next)return null;
        length+=hypot(l/n,next.y-state.y);state=next;
        points.push({x,z,y:state.y,d:length,state})
      }
    }
    if(state.f!==goal.f)return null;
    function at(d){
      if(d<=0)return points[0];
      if(d>=length)return points.at(-1);
      let lo=0,hi=points.length-1;
      while(hi-lo>1){const j=(hi+lo)>>1;if(points[j].d<d)lo=j;else hi=j}
      const a=points[lo],b=points[hi],s=(d-a.d)/(b.d-a.d);
      return {x:a.x+s*(b.x-a.x),z:a.z+s*(b.z-a.z),y:a.y+s*(b.y-a.y),state:a.state}
    }
    return {points,way,at,length,goal}
  }
  return {connect,flat}
}
