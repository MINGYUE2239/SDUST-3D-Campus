import {Euler,Quaternion} from 'three';
import {walkHall} from './hall-walk.js';
// The campus keeps its numbered room set intact. The independent library
// adds inspection cameras from the same stops as the interactive guide.
export function facilityCameras(plan){
  const walker=walkHall(plan);
  return plan.amenities.map((q,i)=>{
    const pose=walker.spotAt(q);
    if(!pose)throw Error('Blocked facility camera '+q.id);
    const name='A'+String(i+1).padStart(3,'0')+' · '+q.f+'F '+q.name;
    if(Buffer.byteLength(name)>61)throw Error('Camera name too long '+name);
    const rot=new Quaternion().setFromEuler(new Euler(q.pitch,-q.yaw,0,'YXZ'));
    return {name,index:i+1,floor:q.f,facility:q.id,kind:q.type,estimated:true,
      note:q.note,position:[q.x,pose.y+1.77,q.z-433],rotation:rot.toArray(),
      perspective:{aspectRatio:16/9,yfov:q.fov*Math.PI/180,znear:.041,zfar:9650}}
  })
}
