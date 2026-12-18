// Usage: node work/geo/convert.cjs. Input supplied by the OSM map API.
// https://api.openstreetmap.org/api/0.6/map.json?bbox=120.0992,35.9942,120.1320,36.009
// Geodata © OpenStreetMap contributors, ODbL 1.0 https://www.openstreetmap.org/copyright
const fs=require('node:fs'), path=require('node:path');
const {elements}=require('./osm.json');
const nodes=new Map(),ways=new Map(),relations=[];
for(const e of elements) {
  if(e.type==='node') nodes.set(e.id,e);
  if(e.type==='way') ways.set(e.id,e);
  if(e.type==='relation'&&e.tags?.type==='multipolygon') relations.push(e);
}
const origin=[120.1163655,36.0014644], phi=origin[1]*Math.PI/180;
const rad=Math.PI/180, a=6378137, e2=0.00669437999014, u=1-e2*Math.sin(phi)**2;
const mLon=rad*a*Math.cos(phi)/Math.sqrt(u), mLat=rad*a*(1-e2)/(u**1.5);
const round=v=>Math.round(v*100)/100;
const project=({lon,lat})=>[round((lon-origin[0])*mLon),round((origin[1]-lat)*mLat)];
const ring=(ids,close=false)=>ids.slice(0,!close&&ids.at(-1)===ids[0]?-1:ids.length).map(id=>project(nodes.get(id)));
const boundary=ring(ways.get(510567748).nodes);
function inside([x,y],p=boundary){
  let test=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [ax,ay]=p[i], [bx,by]=p[j];
    if((ay>y)!=(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)test=!test;
  }
  return test;
}
function center(p){
  const x=p.map(p=>p[0]), z=p.map(p=>p[1]);
  return [round((Math.min(...x)+Math.max(...x))/2),round((Math.min(...z)+Math.max(...z))/2)];
}
function dLine([x,y],[a,b],[c,d]){
  const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));
  return Math.hypot(x-a-u*t,y-b-v*t);
}
function near(v){return Math.min(...boundary.map((b,i)=>dLine(v,b,boundary[(i+1)%boundary.length])))<2}
const out={origin,metersPerDegree:[mLon,mLat],source:'© OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright',boundary,buildings:[],roads:[],waters:[],greens:[],sports:[],plazas:[],waterways:[],pois:[],context:[],parts:[],bridges:[]};
function add(id,tags,p,holes=[]){
  if(!tags||!p.length||id===510567748)return;
  const c=center(p),item={id,tags,p,holes,c},inCampus=inside(c)||p.some(v=>inside(v)||near(v));
  let g;
  if(tags.building)g='buildings';
  else if(tags['building:part']) g='parts';
  else if(tags.natural==='water')g='waters';
  else if(tags.waterway)g='waterways';
  else if(tags.place==='square'||tags.area==='yes'&&tags.highway||tags.amenity==='parking')g='plazas';
  else if(tags.man_made==='bridge')g='bridges';
  else if(tags.highway&&tags.highway!=='construction')g='roads';
  else if(['pitch','track','stadium','playground'].includes(tags.leisure))g='sports';
  else if(tags.natural==='wood'||tags.leisure==='park'||['forest','grass'].includes(tags.landuse))g='greens';
  if(!g)return;
  if(inCampus)out[g].push(item);
  else out.context.push({...item,group:g});
}
for(const w of ways.values()){
  if(!w.tags||w.nodes.some(id=>!nodes.has(id)))continue;
  const keep=!!w.tags.highway&&w.tags.area!=='yes'||!!w.tags.waterway;
  add(w.id,w.tags,ring(w.nodes,keep));
}
function joinSegments(List){
  const pool=List.map(w=>[...w.nodes]), result=[];
  while(pool.length){
    let poly=pool.shift();
    while(poly.at(-1)!==poly[0]){
      const k=pool.findIndex(w=>w[0]===poly.at(-1)||w.at(-1)===poly.at(-1));
      if(k<0)break;
      const seg=pool.splice(k,1)[0];
      if(seg[0]!==poly.at(-1))seg.reverse();
      poly.push(...seg.slice(1));
    }
    if(poly[0]===poly.at(-1)&&poly.every(id=>nodes.has(id)))result.push(ring(poly));
  }
  return result;
}
for(const r of relations){
  const rings=role=>joinSegments(r.members.filter(m=>m.role===role).map(m=>ways.get(m.ref)).filter(Boolean));
  const outers=rings('outer'),inners=rings('inner');
  for(const p of outers)add(r.id,r.tags,p,inners.filter(h=>inside(h[0],p)));
}
for(const n of nodes.values()){
  if(!n.tags)continue;
  const p=project(n);
  if((n.tags.name||n.tags.barrier||n.tags.natural||n.tags.amenity)&&(inside(p)||near(p)||n.tags.name?.startsWith('山东科技大学')))out.pois.push({id:n.id,tags:n.tags,p});
}
fs.writeFileSync(path.join(__dirname,'campus.json'),JSON.stringify(out));
for(const [key,val]of Object.entries(out))if(Array.isArray(val))console.log(key,val.length);
let lines=[];
for(const key of ['buildings','sports','waters','greens','plazas','pois','waterways','parts','bridges']){
  lines.push('\n'+key.toUpperCase());
  for(const {id,tags:t,p,c}of out[key]){
    const name=t['name:zh']||t.name||t.amenity||t.sport||t.natural||t.highway||t.leisure||t.building||t.landuse||t.barrier||t.waterway;
    const size=c?[0,1].map(k=>Math.round(Math.max(...p.map(v=>v[k]))-Math.min(...p.map(v=>v[k])))).join('x'):'';
    lines.push([id,name,(c||p).map(Math.round).join(','),size,t['building:levels']||'',t.height||''].join('\t'));
  }
}
fs.writeFileSync(path.join(__dirname,'features.txt'),lines.join('\n'));
