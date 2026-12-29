// Portable glTF perspective cameras, +Y up, metre scale, -Z looks north.
// Keep the same entrance and overview poses in the browser and Blender.
import {Euler,Quaternion} from 'three';
import {views,overview} from './airspace.js';
import {levelAt} from './terrain.js';
import {auditoriumFloor} from './hall-section.js';
export function cameraPose(data,aspect,kind,index,label,q,fov,estimated=false){
    const {x,y,z,pitch,yaw}=q,eye=y??levelAt(data,x,z)+1.77;
    const tag=kind==='格位'?'K':kind==='店招'?'S':kind==='馆内'?'I':kind==='航拍'?'F':kind==='楼号'?'D':kind==='近景'?'L':'P';
    const name=tag+String(index).padStart(3,'0')+' · '+label+(estimated?'（估位）':'');
    const rot=new Quaternion().setFromEuler(new Euler(pitch,-yaw,0,'YXZ'));
    return {name,kind,index,estimated,position:[x,eye,z],rotation:rot.toArray(),
      perspective:{aspectRatio:aspect,yfov:fov*Math.PI/180,znear:kind==='馆内'?.041:y===undefined?.12:.21,zfar:9650}}
}
export function viewpoints(data,aspect=16/9,hall=null){
 const out=[];
 const add=(...args)=>out.push(cameraPose(data,aspect,...args));
 views.forEach((q,i)=>{
   if(i===1){
     const {v,lens}=overview(data,aspect);add('航拍',i,q.name,v,lens)
   }else add('航拍',i,q.name,q,q.fov??48)
 });
 data.places.forEach((q,i)=>add(q.type==='楼号'?'楼号':'步行',i,q.name,q,q.fov??67,q.estimated));
 add('近景',1,'图书馆南广场',{x:0,z:-324,pitch:.344,yaw:0},58);
 add('近景',2,'图书馆南台阶',{x:0,z:-370,pitch:.27,yaw:0},56);
 add('近景',3,'图书馆门廊',{x:-2.45,z:-387,pitch:.52,yaw:.167},73);
 if(hall)hall.spots.forEach((q,i)=>{
   add('馆内',i+1,q.f+'F '+q.name,{...q,y:hall.levels[q.f]+1.77+(q.f===1?auditoriumFloor(q.x,q.z):0),z:q.z-433},q.fov);
   // The views correspond to public photographs. Their camera positions
   // were reconstructed, not recorded by the panorama platform.
   Object.assign(out.at(-1),{estimated:true,room:q.id,floor:q.f,reference:q.ref});
 });
 return out
}
export function addViews(gl,cameras){
 gl.cameras=cameras.map(({name,perspective})=>({name,perspective,type:'perspective'}));
 for(const [camera,{name,kind,index,estimated,position,rotation,room,floor,reference}] of cameras.entries()){
   const node={camera,name,rotation,translation:position,extras:{kind,index,estimated,room,floor,reference}};
   gl.scenes[0].nodes.push(gl.nodes.push(node)-1)
 }
}
