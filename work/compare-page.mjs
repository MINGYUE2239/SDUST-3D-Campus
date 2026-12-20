import {readFileSync,writeFileSync} from 'node:fs';
import {lenses} from './survey-lens.js';
const root='../outputs/几何核对/';
const data=JSON.parse(readFileSync(root+'中轴渲染核对.json','utf8'));
for(let row of data){
 const l=lenses[row.key];
 if(l.pose)row.place=l.place;
 else row.flight=l.i
}
for(let row of data)row.rendered='data:image/jpeg;base64,'+readFileSync(root+row.name).toString('base64');
const aerial=data.filter(d=>d.flight!=null).length;
const page=readFileSync('compare-page.html','utf8').replace('__LENS_COUNTS__',aerial+' 组高处视角与 '+(data.length-aerial)+' 组地面实拍').replace('__PLATE_DATA__',()=>JSON.stringify(data).replaceAll('<','\\u003c'));
writeFileSync('../outputs/实拍对照.html',page);
console.log('Local reference viewer generated',Math.round(Buffer.byteLength(page)/1024),'KiB')
