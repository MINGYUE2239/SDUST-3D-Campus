// Each still must be taken at the actual named indoor pose in the offline
// viewer. Only include the model; the photo overlay accepts a local File.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {existsSync,readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {entryFor,observations} from './hall-records.mjs';
import {studyViews} from './hall-study-views.js';
const dir=process.env.HALL_DIR||'../outputs/hall-shots';
const poses=JSON.parse(read('../outputs/视角.json'));
const {spots,levels,floors,ramps}=JSON.parse(gunzipSync(read('.cache/plan.gz')));
const {cameras,errors}=JSON.parse(read(resolve(dir,'views.json')));
assert.equal(cameras.length,spots.length);assert.deepEqual(errors,[]);
const frames=JSON.parse(read('.cache/plates.json'));
const plateDir=process.env.PLATE_DIR||'../outputs/hall-aligned';
const trace=JSON.parse(read(resolve(plateDir,'views.json')));
assert.equal(trace.cameras.length,44);assert.deepEqual(trace.errors,[]);
assert.equal(frames.length,44);
async function thumbnail(path,w,aspect){
  const src=await loadImage(path),h=Math.round(w*src.height/src.width);
  assert(Math.abs(src.width/src.height-aspect)<.002,path);
  const canvas=createCanvas(w,h),g=canvas.getContext('2d');
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);
  return 'data:image/webp;base64,'+canvas.toBuffer('image/webp',86).toString('base64')
}
const features=['atrium','woodstair','academy','auditorium','e6','quiet'];
const data=[];
assert.equal(spots.length,Object.keys(observations).length);
for(const [i,q] of spots.entries()){
  const actual=cameras.find(a=>a.id===q.id);
  const cam=poses.find(v=>v.room===q.id);
  assert(actual&&cam&&actual.f===q.f&&cam.reference===q.ref);
  assert(cam.position.every((v,j)=>Math.abs(actual.position[j]-v)<.016),'Outdated capture '+q.id);
  const img=await thumbnail(resolve(dir,q.id+'.jpg'),features.includes(q.id)?1440:1008,1.6);
  let check;
  if(q.ref){
    const lens=frames.find(m=>m.id===q.id),shot=trace.cameras.find(m=>m.id===q.id);
    assert(lens&&shot,q.id);
    assert.deepEqual(shot.fit,lens.pose,'Old plate: '+q.id);
    assert.equal(shot.test.length,lens.marks.length);
    assert(shot.test.every(v=>v<.09),'Projection mismatch '+q.id);
    const errors=lens.marks.map(m=>m.after).sort((a,b)=>a-b),n=errors.length;
    const median=(errors[Math.floor((n-1)/2)]+errors[Math.floor(n/2)])/2;
    check={title:lens.title,median:+median.toFixed(1),dots:lens.marks.map(m=>[...m.photo,...m.pixel,m.hold?1:0]),img:await thumbnail(resolve(plateDir,q.id+'.jpg'),1120,4/3)}
  }
  const extra=studyViews[q.id];
  const study=extra&&{ratio:extra.w/extra.h,img:await thumbnail(resolve(process.env.STRUCTURE_DIR||'../outputs/hall-structure',q.id+'.jpg'),extra.w,extra.w/extra.h)};
  data.push({...q,check,study,facts:entryFor(q,spots),number:cam.name.split(' ')[0],index:i+1,eye:actual.position[1],img});
}
assert.equal(new Set(data.filter(q=>q.ref).map(q=>q.ref)).size,44);
const layouts=Array.from({length:8},(_,i)=>{
  const {rects,blocks}=floors[i+1];
  return {rects,blocks,stairs:ramps.filter(r=>r.to!==r.from&&(r.from===i+1||r.to===i+1)).map(({a,b,w})=>[a[0],a[1],b[0],b[1],w])}
});
const wallLink=existsSync('../outputs/图书馆墙体对照.html')?'<a href="图书馆墙体对照.html" style="font-weight:600;color:#005953">墙体前后对照 ↗</a>':'';
const facilities=existsSync('../outputs/图书馆设施导览.html')?'<a href="图书馆设施导览.html" style="font-weight:600;color:#005953">家具与设施 ↗</a>':'';
const html=read('hall-gallery.html','utf8').replace('<!--WALLBOOK-->',facilities+wallLink).replace('__SPOTCOUNT__',String(spots.length)).replace('__ROOM_INDEX__',()=>read('hall-index.js','utf8')).replace('__HALL__',()=>JSON.stringify({data,features,levels,layouts}).replaceAll('<','\\u003c'));
write('../outputs/图书馆导览.html',html);
console.log(data.length,'stops,',data.filter(q=>q.ref).length,'cloud references,',Math.round(Buffer.byteLength(html)/1024),'KiB');
