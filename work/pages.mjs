// Keep the public model byte-identical to the single-file edition. Classic
// relative scripts also work on file:// without a local web server.
import {mkdirSync, writeFileSync, readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const local = name => fileURLToPath(new URL('../' + name, import.meta.url));
const digest=s=>createHash('sha256').update(s).digest('hex');
mkdirSync(local('docs/assets/'), {recursive:true});
const full=readFileSync(local('outputs/打开校园漫游.html'),'utf8');
const mark='<script>window.__hall=',start=full.indexOf(mark),end=full.indexOf('</script>',start);
assert(start>0&&end>start);
const prefix=full.slice(0,start),tail=full.slice(end+9);
const payload=full.slice(start+8,end);
const tags=[],parts=[],log=[];
const chunk=24*1024*1024;
let cursor=0;
for(const key of ['hall','hallplan','sky','campus','mapdata']){
 const head='window.__'+key;
 assert(payload.startsWith(head+'="',cursor),key);
 const a=cursor+head.length+2,b=payload.indexOf('";',a);
 assert(b>a&&(b-a)%4===0,key);
 const h=createHash('sha256');
 let count=0;
 for(let i=a;i<b;i+=chunk){
   const path='assets/'+key+(b-a>chunk?'-'+count:'')+'.js';
   const title=head+(count?'+=':'=')+'"';
   const content=title+payload.slice(i,Math.min(b,i+chunk))+'";\n';
   assert(content.length<25*1024*1024);
   const hash=digest(content);
   writeFileSync(local('docs/'+path),content);
   const src=readFileSync(local('docs/'+path),'utf8');
   assert.equal(digest(src),hash);
   h.update(src.slice(title.length,-3));
   tags.push('<script src="'+path+'?v='+hash.slice(0,16)+'"></script>');
   parts.push(path);
   count++;
 }
 assert.equal(h.digest('hex'),digest(payload.slice(a,b)));
 log.push({key,count,length:b-a});
 cursor=b+2;
}
assert.equal(cursor,payload.length);
const index=prefix+tags.join('\n')+tail;
assert(index.length<8*1024*1024);
writeFileSync(local('docs/index.html'),index);
writeFileSync(local('docs/.nojekyll'), '');
writeFileSync(local('outputs/站点分片检查.json'),JSON.stringify({offline:digest(full),index:digest(index),parts,log},null,2));
console.log('GitHub Pages: docs/index.html',log);
// Keep the local filenames in the deliverable. Resolve the equivalent
// relative destinations in the static site without changing the viewer.
for(const [source,output] of [['实拍对照.html','compare.html'],['校园图册.html','catalog.html'],['图书馆导览.html','library.html'],['图书馆墙体对照.html','library-walls.html'],['图书馆设施导览.html','library-facilities.html'],['砚湖导览.html','lake.html'],['小吃街导览.html','market.html'],['北门实景补录.html','studies.html']]){
 const file=local('outputs/'+source);
 if(!existsSync(file))continue;
 let html=readFileSync(file,'utf8').replaceAll('打开校园漫游.html','index.html').replaceAll('实拍对照.html','compare.html')
   .replaceAll('校园图册.html','catalog.html').replaceAll('图书馆导览.html','library.html').replaceAll('砚湖导览.html','lake.html')
   .replaceAll('北门小吃街漫游.html','index.html').replaceAll('小吃街导览.html','market.html')
   .replaceAll('北门实景补录.html','studies.html').replaceAll('图书馆墙体对照.html','library-walls.html').replaceAll('图书馆设施导览.html','library-facilities.html');
 if(output==='library-walls.html'||output==='library-facilities.html'){
   const sub=output==='library-walls.html'?'walls':'facilities';
   // Keep the tiny list thumbnails inline. Load just the selected pair of
   // renders, sections or floor plans. Offline HTML still embeds every image.
   mkdirSync(local('docs/'+sub+'/'),{recursive:true});
   const ids=new Map();
   html=html.replace(/data:image\/(jpeg|png);base64,([a-zA-Z0-9+/=]+)/g,(url,type,data)=>{
     const raw=Buffer.from(data,'base64');
     const width=type==='png'?raw.readUInt32BE(16):0;
     if(type==='jpeg'&&raw.length<18000)return url;
     const hash=digest(raw);
     if(!ids.has(hash)){
       const path=sub+'/'+String(ids.size+1).padStart(3,'0')+(type==='jpeg'?'.jpg':'.png');
       assert(type==='jpeg'||width>=1280);
       writeFileSync(local('docs/'+path),raw);
       assert.equal(digest(readFileSync(local('docs/'+path))),hash);
       ids.set(hash,path+'?v='+hash.slice(0,16));
     }
     return ids.get(hash);
   });
   assert(ids.size>0&&Buffer.byteLength(html)<1024*1024);
   console.log(sub,ids.size,'external images,',Buffer.byteLength(html),'bytes in initial page');
 }
 writeFileSync(local('docs/'+output),html);
 console.log('GitHub Pages: docs/'+output)
}
