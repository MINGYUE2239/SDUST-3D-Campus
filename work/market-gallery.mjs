// A small offline day/night comparison. Only renders of the reconstruction
// are embedded. The full walk and the reference material open on demand.
import assert from 'node:assert/strict';
import {readFileSync as read, writeFileSync as write} from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {storeWalk} from './market-doors.js';
import {views} from './airspace.js';
import {evidence} from './evidence.js';
import {excursions} from './excursions.js';
const dir='../outputs/',folder=dir+'street/';
const data=JSON.parse(read('modeldata.json','utf8'));
const photos=JSON.parse(read(folder+'images.json','utf8'));
const tests=JSON.parse(read(dir+'漫游路线视线检查.json','utf8'));
assert.equal(photos.network.length+photos.errors.length,0);
const order=['199','196','197','192','193','194','195','200','204','207','198','203','206','201','202','205','f47','f48','f49'];
assert.equal(order.length,photos.shots.length/2);
const refs=[],lookup=new Map(),rows=[];
const groupNames={'192':'街口','193':'地道','194':'地道','195':'街口','196':'公寓侧','197':'八号楼','198':'八号楼','199':'中排','200':'公寓侧','201':'横街','202':'北段','203':'八号楼','204':'公寓侧','205':'北段','206':'转角','207':'西墙'};
function encode(img,width,quality){
 const c=createCanvas(width,Math.round(width*9/16));
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 g.drawImage(img,0,0,c.width,c.height);
 return 'data:image/webp;base64,'+c.toBuffer('image/webp',quality).toString('base64')
}
for(const key of order){
 const aerial=key.startsWith('f'),i=parseInt(key.replace('f','')),q=aerial?views[i]:data.places[i];
 const source=aerial?views[i].place:i;
 const proof=evidence(data.places[source],source);
 const docs=proof.refs.map(([label,url])=>{
    if(!lookup.has(url)){lookup.set(url,refs.length);refs.push([label,url])}
    return lookup.get(url)
 });
 const row={key,name:q.name,href:(aerial?'flight=':'place=')+i,group:groupNames[key]||'航拍',type:aerial?'航拍':'步行',x:q.x,z:q.z,source,docs,
   seen:aerial?'从空中核对公寓转角、地道出入口、巷道与南侧商铺的位置关系。':proof.seen,
   inferred:aerial?'拍摄高度、远处厂房和绿化参照不同时点的实景估计。':proof.inferred};
 for(let mode of ['day','night']){
   const rec=photos.shots.find(a=>a.label===mode&&a.i===key);assert(rec,key+mode);
   const img=await loadImage(folder+mode+'_'+key+'.jpg');
   assert.equal(img.width*9,img.height*16);
   row[mode]=encode(img,1440,86);
   if(mode==='day')row.thumb=encode(img,232,79)
 }
 rows.push(row)
}
const paths=excursions(data).slice(20).map(t=>{
 const check=tests.paths.find(a=>a.id===t.id);assert(!check.hits.length);
 return {name:t.name,desc:t.desc,href:'walk='+t.id,len:Math.round(check.length),p:t.line}
});
const points=data.street.kiosks.map(({start:[x,z],a,width:w,depth:d,style})=>{
 const c=Math.cos(a),s=Math.sin(a);
 return {style,p:[[0,0],[w,0],[w,-d],[0,-d]].map(([u,v])=>[x+c*u+s*v,z-s*u+c*v])}
});
const shops=[];
const doorShots=JSON.parse(read(dir+'店招视角检查.json','utf8'));
assert.equal(doorShots.network.length+doorShots.errors.length,0);
for(const [i,q] of storeWalk(data.street).entries()){
 assert.equal(doorShots.shots[i].name,q.name);
 const img=await loadImage(folder+'stores/'+i+'.jpg');
 shops.push({name:q.name,group:q.group,thumb:encode(img,194,81)})
}
const object={rows,paths,refs,points,rings:data.street.rings,shops};
const template=read('market-page.html','utf8');
const html=template.replace('/*__DATA__*/',()=>JSON.stringify(object).replaceAll('<','\\u003C'));
write(dir+'小吃街导览.html',html);
console.log('Street guide',rows.length,paths.length,shops.length,refs.length,Buffer.byteLength(html));
