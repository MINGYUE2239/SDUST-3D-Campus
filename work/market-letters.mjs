// Raised lettering on the two facing concession fascias and the pickup
// window. The same local font used for the printed plates supplies the
// profiles. Skia resolves overlapping strokes before triangulation.
import {Path2D,createCanvas,SvgExportFlag} from '@napi-rs/canvas';
import {Path,ShapeUtils,Vector2} from 'three';
import {face} from './mesh.mjs';
import {letterTile} from './market-print.mjs';

function inside(point,ps){
 let hit=false;
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
    const a=ps[i],b=ps[j];
    if((a.y>point.y)!==(b.y>point.y)&&point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x)hit=!hit
 }
 return hit
}
function paths(text,font){
 const canvas=createCanvas(220*text.length+72,270,SvgExportFlag.ConvertTextToPaths);
 const ctx=canvas.getContext('2d');
 ctx.font=font?'176px "'+font+'","KaiTi","Microsoft YaHei",sans-serif':'bold 176px "SimHei","Microsoft YaHei",sans-serif';
 ctx.fillText(text,20,202);
 const rings=[];
 for(const match of canvas.getContent().toString().matchAll(/<path [^>]*\bd="([^"]+)"/g)){
    const d=new Path2D(match[1]).simplify().toSVGString();
    const ts=d.match(/[MLHVCQZ]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
    let path,n=0,cmd;
    const num=()=>Number(ts[n++]);
    function flush(){
       if(!path)return;
       const ps=path.getPoints(3);
       if(ps.length>2&&ps[0].distanceTo(ps.at(-1))<.002)ps.pop();
       // Short synthetic-bold segments occasionally survive at a corner.
       const pts=ps.filter((v,i)=>i===0||v.distanceTo(ps[i-1])>.028);
       const a=ShapeUtils.area(pts);
       if(pts.length>2&&Math.abs(a)>.15)rings.push({pts,area:Math.abs(a),holes:[]});
       path=null
    }
    while(n<ts.length){
       if(/^[A-Z]$/.test(ts[n]))cmd=ts[n++];
       if(cmd==='M'){flush();path=new Path();path.moveTo(num(),-num());cmd='L'}
       else if(cmd==='L')path.lineTo(num(),-num());
       else if(cmd==='H')path.lineTo(num(),path.currentPoint.y);
       else if(cmd==='V')path.lineTo(path.currentPoint.x,-num());
       else if(cmd==='Q')path.quadraticCurveTo(num(),-num(),num(),-num());
       else if(cmd==='C')path.bezierCurveTo(num(),-num(),num(),-num(),num(),-num());
       else if(cmd==='Z'){flush();cmd=''}
       else throw Error('Unexpected path in '+text)
    }
    flush()
 }
 if(!rings.length)throw Error('Unable to outline street sign '+text);
 rings.sort((a,b)=>b.area-a.area);
 for(const [i,r] of rings.entries()){
    let parent;
    for(let j=i-1;j>=0;j--)if(inside(r.pts[0],rings[j].pts)){parent=rings[j];break}
    r.hole=parent?!parent.hole:false;
    if(r.hole)parent.holes.push(r.pts);
    if(ShapeUtils.isClockWise(r.pts)!==r.hole)r.pts.reverse()
 }
 return rings
}
export function relief(F,text,u,y,v,w,h,depth,style={}){
 const rings=paths(text,style.font);
 const tile=letterTile(),uv=[tile.u+tile.w*.5,tile.v+tile.h*.5];
 let low=new Vector2(Infinity,Infinity),high=new Vector2(-Infinity,-Infinity);
 for(const {pts} of rings)for(const p of pts){low.min(p);high.max(p)}
 const point=(p,t)=>F.p(u+w*((p.x-low.x)/(high.x-low.x)-.5),y+h*((p.y-low.y)/(high.y-low.y)-.5),v+t*depth);
 for(const {pts,holes,hole} of rings){
    if(!hole){
       const triangles=ShapeUtils.triangulateShape(pts,holes);
       const all=pts.concat(...holes);
       for(const ids of triangles){
          const tri=ids.map(i=>all[i]),area=ShapeUtils.area(tri);
          if(Math.abs(area)<.0001)continue;
          face(tri.map(q=>point(q,1)),style.color||'#fff6e5',style.unlit?null:tile.tex,style.unlit?null:[uv,uv,uv],area<0)
       }
    }
    for(let i=0;i<pts.length;i++){
       const a=pts[i],b=pts[(i+1)%pts.length];
       if(a.distanceTo(b)<.015)continue;
       face([point(a,0),point(b,0),point(b,1),point(a,1)],style.side||'#bca991',null,null,false,[.62,.62,.973,1])
    }
 }
}
