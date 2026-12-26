// Shared index for optical checks on exported triangles. It only reads the GLB.
import {Vector3,Quaternion,BufferGeometry,BufferAttribute,Mesh,MeshBasicMaterial,DoubleSide,Raycaster,Matrix4,Box3} from 'three';
import {readFileSync} from 'node:fs';
export function geometryIndex(scanAll=false,bin=readFileSync('../outputs/山东科技大学青岛校区.glb'),fittings=null){
  const start=bin.readUInt32LE(12)+20,gl=JSON.parse(bin.toString('utf8',20,start));
  const material=new MeshBasicMaterial({side:DoubleSide});
  function attribute(id,n){
   const a=gl.accessors[id],v=gl.bufferViews[a.bufferView],size=a.componentType===5126?Float32Array:a.componentType===5123?Uint16Array:Uint32Array;
   return new BufferAttribute(new size(bin.buffer,bin.byteOffset+start+8+v.byteOffset,a.count*n),n);
  }
  const parts=gl.meshes.map(({name,primitives:[p]})=>{
   const g=new BufferGeometry();
   g.setAttribute('position',attribute(p.attributes.POSITION,3));
   g.setIndex(attribute(p.indices,1));g.computeBoundingBox();g.computeBoundingSphere();
   const m=new Mesh(g,material);m.name=name;return m;
  });
  const objects=[],v=new Vector3();
  if(fittings){
    // The browser GLB carries one copy of each prototype. Expand only the
    // transforms from the same plan the viewer is about to draw.
    const protos=new Map(gl.nodes.filter(q=>q.extras?.proto).map(q=>[q.extras.proto,q.mesh]));
    gl.nodes=gl.nodes.filter(q=>!q.extras?.proto);
    for(let [,id,x,y,z,s,a,sy] of fittings){
      if(!protos.has(id))throw new Error('Missing interior mesh '+id);
      gl.nodes.push({mesh:protos.get(id),proto:id,translation:[x,y,z],rotation:[0,Math.sin(a/2),0,Math.cos(a/2)],scale:[s,sy,s]});
    }
  }
  for(let n of gl.nodes){
   if(n.mesh===undefined)continue;
   const model=parts[n.mesh],mat=new Matrix4();
   if(n.translation)mat.compose(new Vector3().fromArray(n.translation),new Quaternion().fromArray(n.rotation),new Vector3().fromArray(n.scale));
   const box=model.geometry.boundingBox.clone().applyMatrix4(mat);
   const geo=model.geometry,indices=geo.index,positions=geo.attributes.position;
   // Consecutive triangles typically belong to the same wall or road.
   // Splitting only static batches keeps the repeated plant meshes shared.
   if(!scanAll&&!n.translation&&indices.count>768){
     for(let start=0;start<indices.count;start+=384){
       const size=Math.min(384,indices.count-start),part=new Box3();
       for(let j=start;j<start+size;j++)part.expandByPoint(v.fromBufferAttribute(positions,indices.getX(j)));
       objects.push({model,box:part,mat,start,size})
     }
   }else objects.push({model,box,mat,start:0,size:indices.count,proto:n.proto})
  }

  const ray=new Raycaster(),hits=[],range=new Box3(),p=new Vector3();
  function cast(from,dir,len,candidates=objects,placement=false){
   let nearest=len,occluder,transform;
   ray.set(from,dir);ray.near=.065;
   range.setFromPoints([from,p.copy(dir).multiplyScalar(len).add(from)]);
   for(const {model,box,mat,start,size} of candidates){
     if(!range.intersectsBox(box)||!ray.ray.intersectsBox(box))continue;
     model.geometry.setDrawRange(start,size);
     model.matrixWorld.copy(mat);ray.far=nearest;
     hits.length=0;model.raycast(ray,hits);
     for(const hit of hits)if(hit.distance<nearest){occluder=model.name;transform=mat;nearest=hit.distance}
   }
   if(!occluder)return;
   const info=[occluder,+nearest.toFixed(3)];
   if(placement)info.push(transform.elements.slice(12,15));return info
  }
  return {cast,objects};
}
