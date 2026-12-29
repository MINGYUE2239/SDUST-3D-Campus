// Three non-georeferenced records. Build independently from world.mjs so
// a readable but unplaced sign cannot leak into the campus or shop index.
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {build} from 'esbuild';
import {validateBytes} from 'gltf-validator';
import {Quaternion,Matrix4,Vector3} from 'three';
import {prepare,stages} from './study-kit.mjs';
import {diningEntry,bbq} from './study-fronts.mjs';
import {kitchenScene} from './study-kitchen.mjs';
import {meals} from './study-court.mjs';
import {resetPrint,expose} from './market-print.mjs';
import {encode} from './glb.mjs';

const target='../outputs/',file='北门实景补录';
mkdirSync(target,{recursive:true});
prepare();resetPrint();diningEntry();meals();bbq();kitchenScene();expose();
const poses=[];
for(const [i,t] of stages.entries())for(const b of t.shots){
 const pos=new Vector3(...b.from),to=new Vector3(...b.at),j=poses.length+1;
 const rot=new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(pos,to,new Vector3(0,1,0)));
 pos.x+=t.x;
 poses.push({kind:'影像补录',index:j,name:'R'+String(j).padStart(3,'0')+' · '+t.title+' · '+b.tag,reference:t.ref[0][1],estimated:true,
  position:pos.toArray(),rotation:rot.toArray(),perspective:{aspectRatio:16/9,yfov:b.lens*Math.PI/180,znear:.025,zfar:27.61}})
}
function finalize(g){
 g.scenes[0].name=file;
 g.asset.generator='SDUST · 影像补录';
 delete g.asset.copyright;
 g.asset.extras={notice:'四个独立取景片段，模型之间的排列没有地理意义。',sources:stages.map(({title,ref})=>({title,ref}))};
 const objects=g.nodes.filter(n=>n.mesh!=null),matId=new Map();
 for(const n of objects){
    const {kind,tex}=n.extras,tag=kind.split('／').at(-1);
    n.extras.study=stages.findIndex(t=>kind.startsWith(t.title+'／'));
    assert(n.extras.study>=0);
    const p=g.meshes[n.mesh].primitives[0],key=['金属','灯带','门窗玻璃','铜灯'].includes(tag)?tag:null;
    if(!key||tex)continue;
    if(!matId.has(key)){
      const m=structuredClone(g.materials[p.material]);m.name=key;
      const mat=m.pbrMetallicRoughness;
      if(key==='门窗玻璃'){
         m.alphaMode='BLEND';Object.assign(mat,{baseColorFactor:[1,1,1,.129],roughnessFactor:.14,metallicFactor:.22})
      }else if(key==='灯带'){
         m.emissiveFactor=[.738,.552,.298];mat.roughnessFactor=.384
      }else Object.assign(mat,{roughnessFactor:key==='铜灯'?.243:.382,metallicFactor:.698});
      matId.set(key,g.materials.push(m)-1)
    }
    p.material=matId.get(key)
 }
 for(const m of g.materials){
    if(m.name.startsWith('标识_北街')){
       m.emissiveTexture=m.pbrMetallicRoughness.baseColorTexture;
       m.emissiveFactor=[.471,.457,.411]
    }
    if(m.name==='北街 · 顶灯')m.emissiveFactor=[1,.94,.828];
    if(m.name==='北街 · 取餐间旧地砖')Object.assign(m.pbrMetallicRoughness,{roughnessFactor:.29,metallicFactor:.085});
    if(m.name==='接地阴影'){m.alphaMode='BLEND';delete m.alphaCutoff}
 }
 // Only named study collections and the 16 cameras are exported.
 g.scenes[0].nodes=g.scenes[0].nodes.filter(i=>g.nodes[i].name!=='绿化与设施');
 assert.equal(g.nodes.at(-1).name,'绿化与设施');g.nodes.pop()
}
const bytes=encode(false,poses,null,finalize);
const v=await validateBytes(new Uint8Array(bytes),{uri:'studies.glb',maxIssues:80});
const stats={studies:stages.length,poses:poses.length,triangles:v.info.totalTriangleCount,errors:v.issues.numErrors,warnings:v.issues.numWarnings};
console.log('Studies',stats,v.issues.messages.filter(x=>x.severity<2).slice(0,2));
assert.equal(stats.errors+stats.warnings,0);
assert.equal(poses.length,16);
write(target+file+'.glb',bytes);
const source={...stats,name:file,poses,stages,note:'美食城入口对应 B 座转角 S073，正新鸡排对应 S006。其余两处未确认街区位置。四个局部模型的坐标互相独立，横向间距没有地理意义。'};
write(target+file+'.json',JSON.stringify(source,null,2)+'\n');
if(!process.argv.includes('--model')){
 const result=await build({entryPoints:['study-walk.js'],bundle:true,format:'iife',minify:true,legalComments:'inline',target:'es2021',write:false});
 const html=read('study.html','utf8')
 .replace('/*__STUDIES__*/',()=>JSON.stringify(source).replaceAll('<','\\u003c'))
 .replace('/*__MODEL__*/',()=>bytes.toString('base64'))
 .replace('/*__BOOT__*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'));
 write(target+file+'.html',html);
 console.log(file,'offline',Buffer.byteLength(html))
}
