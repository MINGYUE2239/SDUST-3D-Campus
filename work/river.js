// The city's through-road crosses the channel obliquely. One height profile
// drives the tessellated roadway, its edge rails, and the walk controller.
export const bridges=[
 {x:118,z:36.39,a:0,start:-71,left:-42,right:42,end:78,w:39.8,h:1.76,offset:.203},
 {x:-78.641,z:110.91,a:1.8376,start:-30,left:-15,right:15,end:30,w:17.171,h:2.853,offset:.111}
];
export function spanHeight(q,u){
 const k=Math.max(0,Math.min(1,(u-q.start)/(q.left-q.start),(q.end-u)/(q.end-q.right)));
 return q.offset+q.h*(.58*k+.42*k*k*(3-2*k))
}
// The planted sidewalk on the campus side widens into a bus stop
// before it passes over water. The northern rail begins at the abutment.
export const approach={begin:47,end:117,rail:113,back:8.69,curb:16.49};
export function footway(x){
 const q=bridges[0];
 return spanHeight(q,x-q.x)+.092
}
export function vergeLevel(x,z){
 const {begin,end,rail,back,curb}=approach;
 const k=Math.min(1,Math.max(0,(z-back)/(curb-back)));
 const edge=Math.min(1,Math.max(0,Math.min((end-x)/(end-rail),(x-begin)/1.5)));
 return .129+(footway(x)-.129)*edge*k;
}
export function bridgeLevel(x,z,margin){
 const {begin,end,rail,back,curb}=approach;
 if(x>=begin&&x<=end&&z>=back&&z<curb)return vergeLevel(x,z);
 if(x>=begin&&x<=rail&&z>=curb&&z<curb+1.173)return vergeLevel(x,curb);
 for(const q of bridges){
   let X=x-q.x,Z=z-q.z;
   if(Math.abs(X)>90||Math.abs(Z)>90)continue;
   let a=Math.cos(q.a),b=Math.sin(q.a),u=a*X-b*Z,v=b*X+a*Z;
   if(u<q.start||u>q.end||Math.abs(v)>q.w*.5-margin)continue;
   const k=Math.min(1,(u-q.start)/2.24,(q.end-u)/2.24,(q.w*.5-Math.abs(v))/.926);
   return Math.min(1,.361+k)*(spanHeight(q,u)+(Math.abs(v)>(q===bridges[0]?13.41:5.381)?.092:0))
 }
 return -1
}
