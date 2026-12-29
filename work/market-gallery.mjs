// A small offline day/night comparison. Only renders of the reconstruction
// are embedded. The full walk and the reference material open on demand.
import assert from 'node:assert/strict';
import {readFileSync as read, writeFileSync as write} from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {storeWalk} from './market-doors.js';
import {booth} from './market-plan.js';
import {views} from './airspace.js';
import {evidence} from './evidence.js';
import {excursions} from './excursions.js';
const dir='../outputs/',folder=dir+'street/';
const data=JSON.parse(read('modeldata.json','utf8'));
const photos=JSON.parse(read(folder+'images.json','utf8'));
const tests=JSON.parse(read(dir+'漫游路线视线检查.json','utf8'));
assert.equal(photos.network.length+photos.errors.length,0);
const order=['232','213','197','221','217','192','195','193','215','194','234','216','233','218','214','228','229','219','220','230','231','206','207','196','200','208','204','199','201','209','212','202','205','198','203','210','235','211','222','223','224','225','226','227','236','237','238','239','f53','f50','f51','f52','f47','f48','f49'];
assert.equal(order.length,photos.shots.length/2);assert.deepEqual(new Set(order),new Set(photos.shots.map(s=>s.i)));
const refs=[],lookup=new Map(),rows=[];
const groupNames={'192':'街口','193':'地道','194':'地道','195':'街口','196':'公寓侧','197':'八号楼','198':'八号楼','199':'主巷','200':'公寓侧','201':'横街','202':'西墙','203':'八号楼','204':'公寓侧','205':'沿路排','206':'转角','207':'西墙','208':'公寓侧','209':'公寓南','210':'后巷','211':'七号楼','212':'超市',
 '213':'校门','214':'校门','215':'地道','216':'地道','217':'地道','218':'街口','219':'路口','220':'路口',
 '221':'九号楼','222':'连棚','223':'内街','224':'九号楼','225':'公寓侧','226':'公寓侧','227':'公寓侧','228':'校门','229':'校门','230':'路口','231':'路口','232':'街角','233':'地道','234':'地道','235':'后巷','236':'美食城','237':'元宝山路','238':'元宝山路','239':'元宝山路'};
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
   seen:aerial&&i<50?'从空中核对公寓转角、地道出入口、巷道与南侧商铺的位置关系。':proof.seen,
   inferred:aerial&&i<50?'拍摄高度、远处厂房和绿化参照不同时点的实景估计。':proof.inferred};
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
// Represent the actual gap beside 地瓜坊 and the two faces of a single booth.
function footprint(x,z,a,w,d,style){
 const c=Math.cos(a),s=Math.sin(a);
 return {style,p:[[-w/2,0],[w/2,0],[w/2,-d],[-w/2,-d]].map(([u,v])=>[x+c*u+s*v,z-s*u+c*v])}
}
const points=data.street.kiosks.filter(q=>!q.checkOnly).flatMap(q=>Array.from({length:q.n},(_,i)=>{
 const b=booth(q,i);
 return q.row==='横街内排'&&i===10?null:footprint(...b.xz,b.a,b.width,q.depth,q.style)
})).filter(Boolean);
for(let b of data.street.extension)points.push(footprint(...b.xz,b.a,b.width,4.71,4));
for(let b of data.street.bays.filter(q=>q.name==='南京灌汤包'))points.push(footprint(...b.xz,b.a,b.width,6.74,4));
for(let b of data.street.bays)if(['八号楼后巷','后巷西口','七号楼对面'].includes(b.row))points.push(footprint(...b.xz,b.a,b.width,b.apron||(b.row==='后巷西口'?6.137:4.51),4));
for(const b of data.street.bays.filter(t=>t.kind==='连棚'))points.push(footprint(...b.xz,b.a,b.width,b.name==='烧烤广场'?23.764:24.706,1));
for(const b of data.street.vendors)points.push(footprint(...b.xz,b.a,b.width,.846,5));
const inventory=JSON.parse(read(dir+'北门小吃街门面核对表.json','utf8'));
const pending=JSON.parse(read(dir+'待补实拍清单.json','utf8'));
const evidenceShots=JSON.parse(read(dir+'逐格视角检查.json','utf8'));
assert.equal(new Set(evidenceShots.checked).size,inventory.length);
assert.equal(evidenceShots.network.length+evidenceShots.errors.length,0);
assert.equal(evidenceShots.shots.length,inventory.filter(u=>u.id===null).length);
for(const shot of evidenceShots.shots){
 const u=inventory[shot.bay];
 assert.equal(u.cam,shot.cam);assert.equal(u.id,null);
 assert.equal(u.row,shot.row);assert.equal(u.slot,shot.slot);
 const img=await loadImage(folder+'bays/'+u.cam+'.jpg');
 u.photo=encode(img,1032,84);u.thumb=encode(img,194,81)
}
assert.equal(inventory.filter(u=>u.photo).length,90);
assert.equal(inventory.filter(u=>u.revisit).length,88);
const shops=[];

const doorShots=JSON.parse(read(dir+'店招视角检查.json','utf8'));
assert.equal(doorShots.network.length+doorShots.errors.length,0);
for(const [i,q] of storeWalk(data.street).entries()){
 assert.equal(doorShots.shots[i].name,q.name);
 const img=await loadImage(folder+'stores/'+i+'.jpg');
 shops.push({id:i,rank:q.rank,name:q.name,group:q.group,thumb:encode(img,194,81),photo:encode(img,1032,84)})
}
shops.sort((a,b)=>a.rank-b.rank);
const object={registration:JSON.parse(read(dir+'北门全景取点.json','utf8')),road:data.street.road,gate:data.street.gate,tunnel:data.street.subway,rows,paths,refs,points,rings:data.street.rings,shops,inventory,pending};
const template=read('market-page.html','utf8');
const html=template.replace('/*__DATA__*/',()=>JSON.stringify(object).replaceAll('<','\\u003C'));
write(dir+'小吃街导览.html',html);
console.log('Street guide',rows.length,paths.length,shops.length,refs.length,Buffer.byteLength(html));
