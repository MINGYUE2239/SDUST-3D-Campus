// Published design intervals. The axes, slab thicknesses, parapets, amount of
// the depression and landscape dimensions are estimates, independent of them.
// Qingdao, 2024-11-25: https://ggzy.qingdao.gov.cn/c/TradeDetals-ZtbShow/164152-5021-0-0-0/bdba84e1-ece3-46bc-927e-a135c010eebe-B03CE5B6FC1D2D3C2D5FCEBC39AA2406.html
export const b1Height=3.3;
export const b5={x:721.38,z:-587.812,a:.006,w:86.172,d:69.341,t:18.045,base:.297,first:4.2,typical:3.7,
  courtWidth:36.1,courtDepth:19.68,patio:.153,drop:3.65};
export const b5Level=i=>b5.base+(i?b5.first+(i-1)*b5.typical:0);
export function inCourt(x,z){
 const u=x-b5.x,v=z-b5.z,c=Math.cos(b5.a),s=Math.sin(b5.a);
 return [c*u-s*v,s*u+c*v]
}
export function excavation(){
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
   const x=i*b5.courtWidth/2,z=j*b5.courtDepth/2,c=Math.cos(b5.a),s=Math.sin(b5.a);
   return [b5.x+c*x+s*z,b5.z-s*x+c*z]
 })
}
