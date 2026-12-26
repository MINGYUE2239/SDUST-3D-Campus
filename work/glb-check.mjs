// Validate fresh bytes in place. A hash ties the report to this exact export.
import validator from 'gltf-validator';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
const targets=[['山东科技大学青岛校区','glTF检查'],['图书馆室内外','图书馆glTF检查']];
for(const [stem,label] of targets){
 if(process.argv.includes('--campus')&&stem!==targets[0][0])continue;
 if(process.argv.includes('--library')&&stem!==targets[1][0])continue;
 const file=stem+'.glb',bytes=readFileSync('../outputs/'+file);
 const g=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)));
 assert.equal(g.buffers.length,1);assert.equal(bytes.length,bytes.readUInt32LE(8));
 assert(!g.buffers.some(v=>v.uri)&&g.images.every(v=>v.bufferView!==undefined));
 const result=await validator.validateBytes(bytes,{uri:file,format:'glb',maxIssues:0});
 result.file=file;result.bytes=bytes.length;result.sha256=createHash('sha256').update(bytes).digest('hex');
 result.scene={meshes:g.meshes.length,cameras:g.cameras.length,fittings:g.nodes.filter(n=>n.extras?.floor&&n.mesh!=null).length};
 writeFileSync('../outputs/'+label+'.json',JSON.stringify(result,null,2)+'\n');
 const {numErrors,numWarnings,numInfos,numHints,messages}=result.issues;
 console.log(file,result.scene,{numErrors,numWarnings,numInfos,numHints},messages.filter(m=>m.severity<2).slice(0,5));
 assert.equal(numErrors,0,file)
}
