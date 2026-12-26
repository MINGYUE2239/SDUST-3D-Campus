import {build} from 'esbuild';
import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
const res=await build({entryPoints:['viewer.js'],minify:true,bundle:true,write:false,format:'iife',target:['chrome105','edge105','safari16.4'],legalComments:'inline'});
const html=fs.readFileSync('page.html','utf8').replace('__HALL_PAYLOAD__',()=>fs.readFileSync('.cache/hall.gz').toString('base64')).replace('__HALL_PLAN__',()=>fs.readFileSync('.cache/plan.gz').toString('base64')).replace('__MODEL_PAYLOAD__',()=>fs.readFileSync('view.gz').toString('base64')).replace('__DATA_PAYLOAD__',()=>gzipSync(fs.readFileSync('modeldata.json')).toString('base64')).replace('__VIEWER_BUNDLE__',()=>res.outputFiles[0].text.replaceAll('</script','<\\/script'));
const license=fs.readFileSync('Three-LICENSE.txt','utf8');
const codeLicense=fs.readFileSync('../LICENSE','utf8');
fs.writeFileSync('../outputs/打开校园漫游.html',html.replace('__SKY_PAYLOAD__',()=>fs.readFileSync('skylight.jpg').toString('base64'))+'\n<!--\nSDUST-3D-Campus (code only)\n'+codeLicense+'\nThree.js\n'+license+'\n-->\n');
console.log('Offline viewer',Math.round(html.length/1024)+' KiB');
