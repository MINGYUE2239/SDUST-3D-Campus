// Storefront viewpoints are derived from the same shop planes as the model.
// A reference point identifies a group of photographs, not a surveyed address.
// ?shop indices stay independent of the original campus viewpoints.
export function storeWalk(street){
 const shops=[];
 function facing(group,name,place,x,z,a,dist,pitch,fov,lateral=0){
   const cs=Math.cos(a),sn=Math.sin(a);
   shops.push({group,name,place,x:x+sn*dist+cs*lateral,z:z+cs*dist-sn*lateral,
     yaw:-a+Math.atan2(-lateral,dist),pitch,fov});
 }
 for(const b of street.bays){
   if(!b.name)continue;
   if(b.row==='八号楼南面'){
     const place=b.xz[0]<112?198:b.xz[0]<118?197:203;
     facing('八号楼南面',b.name,place,...b.xz,b.a,b.name==='古茗'?4.28:4.88,.292,68,b.name==='古茗'?2.02:0)
   }else{
     const place=b.xz[1]>-982?196:b.xz[1]>-1006?200:204;
     facing('天和公寓沿街',b.name,place,...b.xz,b.a,5.05,.161,61)
   }
 }
 for(const q of street.kiosks){
   for(const [i,name] of Object.entries(q.titles)){
     const u=(+i+.5)*q.width/q.n,x=q.start[0]+Math.cos(q.a)*u,z=q.start[1]-Math.sin(q.a)*u;
     if(q.row==='巷中西窗')facing('巷中摊亭',name,199,x,z,q.a,3.43,.015,57);
     else if(q.row==='北段条纹棚')facing(q.row,name,+i<6?202:205,x,z,q.a,4.02,.023,53);
     else if(q.row==='冰糖葫芦转角')shops.push({group:'街口转角',name,place:206,x:103.14,z:-960.765,yaw:-2.331,pitch:-.043,fov:53})
   }
 }
 return shops;
}
