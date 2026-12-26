import {clearLine} from './excursions.js';
// Eight-neighbour A*. Invalid edge crossings (e.g. a thin rail between
// adjacent cells) are excluded before accepting and rounding the result.
function heap(){
 const ids=[],scores=[];
 function push(id,s){
   let i=ids.length;
   while(i>0){
     const j=(i-1)>>1;
     if(scores[j]<=s)break;
     ids[i]=ids[j];scores[i]=scores[j];i=j
   }
   ids[i]=id;scores[i]=s
 }
 function pop(){
   const answer=ids[0],v=ids.pop(),s=scores.pop(),n=ids.length;
   if(!n)return answer;
   let i=0;
   while(2*i+1<n){
     let j=i*2+1;
     if(j+1<n&&scores[j+1]<scores[j])j++;
     if(scores[j]>=s)break;
     scores[i]=scores[j];ids[i]=ids[j];i=j
   }
   ids[i]=v;scores[i]=s;return answer
 }
 return {ids,push,pop}
}
const {abs,min,max,hypot,round}=Math;
export function planner(d,test){
 const {x0,z0,w,h,step,encoded}=d.navigation,n=w*h;
 const cost=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
 const barriers=Uint8Array.from(atob(d.navigation.edges),c=>c.charCodeAt(0));
 const dist=new Float32Array(n),prev=new Int32Array(n),done=new Uint8Array(n);
 const position=k=>[x0+(k%w)*step,z0+Math.floor(k/w)*step];
 const grid=([x,z])=>[round((x-x0)/step),round((z-z0)/step)];
 const near=p=>{
   const [x,z]=grid(p);
   for(let r=0;r<22;r++){
     let best=Infinity,target=-1;
     for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
       if(max(abs(a),abs(b))!==r)continue;
       let u=x+a,v=z+b;
       if(u<1||u>=w-1||v<1||v>=h-1)continue;
       const k=u+w*v;
       if(!cost[k])continue;
       const q=position(k),m=hypot(p[0]-q[0],p[1]-q[1])+.014*cost[k];
       if(m<best&&clearLine(p,q,test,.003,.14)){target=k;best=m}
     }
     if(target>=0)return target;
   }
   return -1
 };
 const neighbors=[1,-1,w,-w,w+1,w-1,1-w,-1-w];
 function search(start,end,excluded){
   const heapQ=heap(),ex=end%w,ez=Math.floor(end/w);
   done.fill(0);dist.fill(Infinity);dist[start]=0;
   prev[start]=-1;heapQ.push(start,0);
   while(heapQ.ids.length){
     const k=heapQ.pop();
     if(k===end){
       const chain=[];
       for(let l=end;l>=0;l=prev[l])chain.push(l);
       return chain.reverse()
     }
     if(done[k])continue;
     done[k]=1;
     const edge=k%w;
     for(let dir=0;dir<8;dir++){
       const next=k+neighbors[dir];
       if(!cost[next]||done[next]||(edge===0||edge===w-1)&&abs(edge-next%w)>1)continue;
       if(barriers[k]&(1<<dir)||excluded.has(k*8+dir))continue;
       if(dir>3){
          const side=dir%2?-1:1;
          if(!cost[k+side]||!cost[next-side])continue
       }
       const c=dist[k]+(cost[k]+cost[next])*(dir>3?.70710678:.5);
       if(c+.005>=dist[next])continue;
       prev[next]=k;dist[next]=c;
       const x=abs(ex-next%w),z=abs(ez-Math.floor(next/w));
       heapQ.push(next,c+11.93*(max(x,z)+.41421356*min(x,z)))
     }
   }
   return null
 }
 function shortcut(a,b){
   const n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/step);
   for(let i=1;i<n;i++){
     const [x,z]=grid([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
     if(cost[x+z*w]>22&&n>6)return false
   }
   return clearLine(a,b,test,.091,.16)
 }
 function approach(p,other){
   // The curved three-row path over the lake is narrower than one cell.
   // Join it from either direction at the actual centre of the treads.
   if(d.yan?.walk&&p[0]< -189&&p[0]> -205&&p[1]< -722&&p[1]> -733){
     const guide=d.yan.walk;
     let j=-1,m=1.116;
     for(let i=0;i<guide.length;i++){
       const dist=hypot(guide[i][0]-p[0],guide[i][1]-p[1]);
       if(dist<m&&clearLine(guide[i],p,test,.004,.046)){m=dist;j=i}
     }
     if(j>0){
       const near=guide.slice(0,j+1);
       if(m<.002)near.pop();
       return [...near,p]
     }
   }
   // The two stage stairs are narrower than a navigation cell. Resolve
   // the end of a trip with the same portals used by geometry tests.
   // Never step through the continuous raised apron on the south side.
   if(d.stagePaths?.length){
     const [west,east]=d.stagePaths,xc=west.at(-1)[0],rear=west[1][1]-2.73;
     const dx=p[0]-xc,v=p[1]-rear,half=east[0][0]-xc;
     if(Math.abs(dx)<half+.69&&v>=0&&v<=10.13){
       const exits=[west,east].sort((a,b)=>{
          const score=q=>hypot(other[0]-q[0][0],other[1]-q[0][1])+.59*hypot(p[0]-q[1][0],p[1]-q[1][1]);
          return score(a)-score(b)
       });
       for(const q of exits){
         const col=q[0][0],outer=[col,q[0][1]+4.82];
         if(Math.abs(p[0]-col)<.69&&v>2.68&&clearLine(outer,p,test,.009,.067))return [outer,p];
         for(let j=1;j<q.length;j++){
           if(clearLine(q[j],p,test,.011,.063))return [outer,...q.slice(1,j+1),p]
         }
       }
     }
   }
   // Pin the last metres of a narrow entrance to its walkable axis. This
   // is symmetric, so a route starting inside can use the same entrance.
   for(const q of d.walks){
     if(!q.guide)continue;
     const t=q.p.at(-1);
     if(hypot(p[0]-t[0],p[1]-t[1])>q.guide)continue;
     for(let i=0;i<q.p.length;i++){
       if(clearLine(p,q.p[i],test,.007,.078))return [...q.p.slice(0,i+1),p]
     }
     for(let j=0;j<18;j++){
       const a=Math.PI*j/9,r=q.guide*.692,v=[t[0]+r*Math.sin(a),t[1]+r*Math.cos(a)];
       if(!test(...v)&&clearLine(t,v,test,.007,.075)&&clearLine(v,p,test,.007,.075))return [...q.p,v,p]
     }
   }
   return [p]
 }
 return function plan(origin,dest){
   const length=hypot(origin[0]-dest[0],origin[1]-dest[1]);
   if(length<1.785)return null;
   if(length<22&&clearLine(origin,dest,test,.013,.13))return [origin,dest];
   const head=approach(origin,dest).reverse(),tail=approach(dest,origin),a=head.at(-1),b=tail[0];
   if(a===b){
     let start=head.length-1,stop=0;
     while(start>0&&stop+1<tail.length&&head[start-1]===tail[stop+1]){start--;stop++}
     return [...head.slice(0,start+1),...tail.slice(stop+1)]
   }
   const first=near(a),last=near(b);
   if(first<0||last<0)return null;

   if(hypot(a[0]-b[0],a[1]-b[1])<22&&clearLine(a,b,test,.013,.13))return [...head,...tail];
   const excluded=new Set();
   for(let attempt=0;attempt<16;attempt++){
     const candidates=search(first,last,excluded);
     if(!candidates)return null;
     let ok=true;const points=candidates.map(position);
     for(let j=1;j<points.length;j++){
        if(clearLine(points[j-1],points[j],test,.018,.12))continue;
        const x=candidates[j-1],y=candidates[j];
        excluded.add(x*8+neighbors.indexOf(y-x));excluded.add(y*8+neighbors.indexOf(x-y));
        ok=false
     }
     if(!ok)continue;
     const full=[a,...points,b],path=[a];
     let i=0;
     while(i<full.length-1){
       let j=min(i+13,full.length-1);
       while(j>i+1&&!shortcut(full[i],full[j]))j--;
       path.push(full[j]);i=j
     }
     return [...head.slice(0,-1),...path,...tail.slice(1)]
   }
   return null
 }
}
