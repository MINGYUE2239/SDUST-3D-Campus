// Build the portable equipment guide strictly from the finished viewer.
// Source panoramas never enter this file. Camera IDs follow the GLB / Blender book.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {facilityCameras} from './hall-cameras.mjs';
const folder=process.env.EQUIPMENT_DIR||'../outputs/hall-facilities';
const plan=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const views=JSON.parse(read(resolve(folder,'views.json')));
const poses=facilityCameras(plan);
assert.deepEqual(views.errors,[]);
assert.deepEqual(poses,JSON.parse(read('../outputs/设施视角.json')));
assert.equal(poses.length,views.cameras.length);
const entries=[];
const scale=Math.min(1,1184/views.width);
const canvas=createCanvas(Math.round(views.width*scale),Math.round(views.height*scale)),ctx=canvas.getContext('2d');
ctx.imageSmoothingQuality='high';
for(const [i,q] of plan.amenities.entries()){
  const {name,id,f,type,note}=q,frame=views.cameras[i],pose=poses[i];
  assert.equal(id,frame.id);
  assert.equal(f,frame.f);
  assert.equal(frame.quality,3);
  assert.equal(id,pose.facility);
  assert(pose.position.every((v,j)=>Math.abs(v-frame.position[j])<.01),id);
  const src=await loadImage(resolve(folder,id+'.jpg'));
  assert(src.width===views.width&&src.height===views.height,id);
  ctx.drawImage(src,0,0,canvas.width,canvas.height);
  const img='data:image/jpeg;base64,'+canvas.toBuffer('image/jpeg',89).toString('base64');
  entries.push({id,f,name,type,note,cam:pose.name.split(' ')[0],img});
}
const html=read('hall-facilities.html','utf8').replace('__ENTRIES__',()=>JSON.stringify(entries).replace(/</g,'\\u003c'));
write('../outputs/图书馆设施导览.html',html);
console.log({views:entries.length,width:canvas.width,height:canvas.height,bytes:Buffer.byteLength(html)});
