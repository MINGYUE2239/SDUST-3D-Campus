// Packed with the full campus. Default entry can travel as one offline
// file. Its ordinary ?place, ?walk, ?flight, ?shop, ?bay and ?room links take priority.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import assert from 'node:assert/strict';
const dir='../outputs/';
const source=read(dir+'打开校园漫游.html','utf8');
assert(source.includes('sdust-start'),'Run node pack.mjs first');
const entry=source.replace('<head>','<head><meta name="sdust-start" content="street">')
  .replace(/<title>[^<]*<\/title>/,'<title>山科大北门小吃街 · 山东科技大学青岛校区漫游</title>')
  .replace('从图书信息中心出发','从北门小吃街出发');
assert(entry.includes('name="sdust-start" content="street"'));
write(dir+'北门小吃街漫游.html',entry);
console.log('Street entry',Buffer.byteLength(entry));
