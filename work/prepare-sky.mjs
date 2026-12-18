// Optional rebuild from Poly Haven, CC0, Greg Zaal and Jarod Guest.
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {FloatType} from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {readFileSync, writeFileSync} from 'node:fs';
const buf=readFileSync(process.argv[2]);
const {data,width,height}=new HDRLoader().setDataType(FloatType).parse(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength));
const canvas=createCanvas(width,height/2),ctx=canvas.getContext('2d'),im=ctx.createImageData(width,height/2);
let peak=0;
for(let i=0;i<im.data.length;i+=4)if(data[i]>data[peak])peak=i;
const offset=(Math.floor(peak/4)%width)-width/2;
for(let y=0;y<height/2;y++)for(let x=0;x<width;x++){
 const j=(y*width+(x+offset+width)%width)*4, i=(y*width+x)*4;
 for(let k=0;k<3;k++){
   const f=data[j+k]*1.32;
   im.data[i+k]=255*Math.pow(Math.min(1,(f*(1+f*.31))/(1+.96*f)),1/2.2);
 }
 im.data[i+3]=255;
}
ctx.putImageData(im,0,0);writeFileSync('skylight.jpg',canvas.toBuffer('image/jpeg',95));
console.log('Sky',width,height/2,offset);
