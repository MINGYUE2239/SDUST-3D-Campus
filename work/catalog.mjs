// Build a portable photographic index from the actual offline WebGL tests.
// The only pictures in this page come from the model. No source photos,
// personal paths, network dependencies or account identifiers are copied.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {views} from './airspace.js';
import {evidence} from './evidence.js';

const {places}=JSON.parse(readFileSync('modeldata.json'));
const dir=process.env.SHOT_DIR||'../outputs/sites',air=process.env.ATLAS_PATH||'../outputs/atlas';
const ground=JSON.parse(readFileSync(join(dir,'pose-check.json')));
const sky=JSON.parse(readFileSync(join(air,'checks.json')));
assert.equal(ground.seen.length,places.length,'Run the complete test:sites first');
assert(!ground.errors.length&&!sky.errors.length&&!sky.network.length);
const rows=[];
async function cover(path,size=576) {
 assert(existsSync(path),path);
 const im=await loadImage(path);
 const c=createCanvas(size,Math.round(size*im.height/im.width));
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 g.drawImage(im,0,0,c.width,c.height);
 return 'data:image/webp;base64,'+c.toBuffer('image/webp',81).toString('base64')
}
for(let [i,q] of places.entries()){
 const found=ground.seen.find(s=>s.id===i);assert(found&&found.name===q.name,q.name);
 assert(Math.hypot(found.position[0]-q.x,found.position[2]-q.z)<.05,'Rebuild walk screenshot '+i);
 let {seen,inferred,refs}=evidence(q,i);
 rows.push({name:q.name,alias:q.alias||'',kind:q.type,guess:!!q.estimated,key:'place='+i,seen,inferred,refs,
   image:await cover(join(dir,found.file))})
}
for(let [i,q] of views.entries()){
 const a=sky.shots.find(name=>name.startsWith('F'+String(i).padStart(2,'0')+'_'));
 assert(a&&a.includes(q.name),'Missing aerial capture '+i);
 const spot=places[q.place],{seen,inferred,refs}=evidence(spot,q.place);
 rows.push({name:q.name,alias:spot.name+' '+(spot.alias||''),kind:'航拍',key:'flight='+i,land:spot.name,
   seen,inferred,refs,image:await cover(join(air,a+'.jpg'))})
}
const spec={
 head:await cover(join(air,sky.shots.find(k=>k.startsWith('F03_'))+'.jpg'),1416),
 viewer:'打开校园漫游.html',compare:'实拍对照.html',library:'图书馆导览.html',data:rows
};
const html=readFileSync('catalog.html','utf8').replace('__CAMPUS_INDEX__',()=>JSON.stringify(spec).replaceAll('<','\\u003c'));
writeFileSync('../outputs/校园图册.html',html);
console.log('Index built from '+places.length+' walk views and '+views.length+' aerial views, '+Math.round(Buffer.byteLength(html)/1024)+' KiB')
