// Optional regeneration after rendering sites and atlas. Keep the small
// JPEG under geo/ so a clean build does not depend on prior screenshots.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {readdirSync as ls,writeFileSync as write} from 'node:fs';
const views=['00','F36','07_太和','42','05','F00','F27','F13','117','F21','F02','14','F04','F25','F32','28'];
const w=384,h=216,sheet=createCanvas(4*w,4*h),g=sheet.getContext('2d');
for(const [i,p] of views.entries()){
  const dir='../outputs/'+(p.startsWith('F')?'atlas':'sites')+'/';
  const file=ls(dir).find(n=>n.startsWith(p.includes('_')?p:p+'_')&&n.endsWith('.jpg'));
  if(!file)throw Error('Render missing: '+p);
  const img=await loadImage(dir+file);
  g.imageSmoothingQuality='high';
  g.drawImage(img,i%4*w,Math.floor(i/4)*h,w,h)
}
write('geo/exhibit-views.jpg',sheet.toBuffer('image/jpeg',91));
