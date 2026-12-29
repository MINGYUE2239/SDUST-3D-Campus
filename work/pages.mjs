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
for(const [source,output] of [['实拍对照.html','compare.html'],['校园图册.html','catalog.html'],['图书馆导览.html','library.html'],['砚湖导览.html','lake.html'],['小吃街导览.html','market.html'],['北门实景补录.html','studies.html']]){
 const file=local('outputs/'+source);
 if(!existsSync(file))continue;
 const html=readFileSync(file,'utf8').replaceAll('打开校园漫游.html','index.html').replaceAll('实拍对照.html','compare.html')
   .replaceAll('校园图册.html','catalog.html').replaceAll('图书馆导览.html','library.html').replaceAll('砚湖导览.html','lake.html')
   .replaceAll('北门小吃街漫游.html','index.html').replaceAll('小吃街导览.html','market.html')
   .replaceAll('北门实景补录.html','studies.html');
 writeFileSync(local('docs/'+output),html);
 console.log('GitHub Pages: docs/'+output)
}
