// Re-drawn signs, menus, masonry and metal. No scraped photo, map tile,
// watermark, telephone number, QR code or photographed person is shipped.
import {texture,face,PI} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
const paper='#fff5dd',black='#191a1c',orange='#cd4a1c',chalk='#fffef7';
const R=seeded(842695);
export function fill(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
export function disc(g,c,x,y,r,a=r){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,a,0,0,PI*2);g.fill()
}
export function dash(g,c,w,...p){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath();
 for(let [x,y] of p)g.lineTo(x,y);
 g.stroke()
}
export function glyph(g,s,x,y,w,h,c=chalk,f='Microsoft YaHei',weight='bold',depth=0){
 // Scale to the ink box, including mixed Latin and Chinese runs. Keep the
 // physical letters in their intended proportions even on a narrow fascia.
 g.save();g.translate(x,y);g.font=weight+' 100px "'+f+'","Microsoft YaHei",sans-serif';
 g.textAlign='center';g.textBaseline='alphabetic';
 const m=g.measureText(s),a=m.actualBoundingBoxAscent||86,b=m.actualBoundingBoxDescent||8;
 g.scale(w/Math.max(1,m.width),h/(a+b));
 const baseline=(a-b)*.5;
 if(depth){
   g.lineJoin='round';g.strokeStyle='#1b0e0c7d';g.lineWidth=3.5;
   g.strokeText(s,2.7,baseline+depth);g.fillStyle='#3a2727a9';g.fillText(s,2.7,baseline+depth);
   g.lineWidth=1.5;g.strokeStyle=c;g.strokeText(s,0,baseline)
 }
 g.fillStyle=c;g.fillText(s,0,baseline);g.restore()
}
export const title=(s,col=chalk,font,scale=.67,max=1.18)=> (g,w,h)=>
 glyph(g,s,w/2,h/2,Math.min(w*.936,h*scale*s.length*max),h*scale,col,font,'bold',5);
export function lines(...rows){
 return (g,w,h)=>rows.forEach(([s,x,y,a,b,c,f,depth],i)=>glyph(g,s,w*x,h*y,w*a,h*b,c,f,'bold',depth??(b>.24?4:0)))
}
const atlas=2048,pad=6,cache=new Map(),sheets=[];
export function resetPrint(){cache.clear();sheets.length=0}
function allocate(key,bg,art,w,h,res,lit){
 if(cache.has(key))return cache.get(key);
 let W=Math.min(1536,Math.max(64,Math.round(res*w/h))),H=Math.min(res,Math.round(W*h/w),1190);
 H=Math.max(48,H);
 let sheet=sheets.find(s=>s.lit===lit&&s.rows.some(row=>row.H>=H&&row.H<1.71*H&&row.x+W+pad*2<=atlas));
 if(!sheet)sheet=sheets.find(s=>s.lit===lit&&s.y+H+pad*2<=atlas);
 if(!sheet){
   sheet={lit,rows:[],y:0,items:[],id:(lit?'标识_北街灯箱':'北街 · 陈设')+(sheets.length+1)};
   sheets.push(sheet)
 }
 let row=sheet.rows.find(r=>r.H>=H&&r.H<1.71*H&&r.x+W+pad*2<=atlas);
 if(!row){row={x:0,y:sheet.y,H};sheet.rows.push(row);sheet.y+=H+pad*2}
 const x=row.x+pad,y=row.y+pad;
 row.x+=W+pad*2;
 sheet.items.push({bg,x,y,W,H,art,ratio:w/h});
 const part={tex:sheet.id,u:(x+.55)/atlas,v:(y+.55)/atlas,w:(W-1.1)/atlas,h:(H-1.1)/atlas};
 cache.set(key,part);return part
}
export function letterTile(){return allocate('北门小吃街／立体字面','#fffdf8',()=>{},.18,.18,72,true)}
export function print(F,key,u,y,v,w,h,bg,art,res=164,lit=true){
 const p=allocate(key,bg,art,w,h,res,lit);
 F.plane(u,y,v,w,h,p.tex,'#ffffff',p.w,p.h,[.94,.94,1,1],p.u,p.v)
}
export function setType(F,text,u,y,v,w,h,bg,col=chalk,font,size=150,lit=true){
 print(F,[text,bg,col,font].join('/'),u,y,v,w,h,bg,title(text,col,font),size,lit)
}
export function expose(){
 for(let {id,items,y} of sheets)texture(id,atlas,atlas,(g)=>{
   fill(g,'#756457',0,0,atlas,atlas);
   for(let {bg,x,y,W,H,art,ratio} of items){
    fill(g,bg,x-pad,y-pad,W+2*pad,H+2*pad);
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,W,H);g.clip();
    const h=200,w=ratio*h;
    g.scale(W/w,H/h);
    art(g,w,h);
    const grad=g.createLinearGradient(0,0,0,h);
    for(let [k,c] of [[0,'#0c080e56'],[.023,'#0c080e11'],[.17,'#fffaf609'],[.56,'#fffaf600'],[.99,'#24181217'],[1,'#160f0d55']])grad.addColorStop(k,c);
    fill(g,grad,0,0,w,h);
    g.restore()
   }
 })
}
export function fan(g,w,h){
 for(let y=5;y<h;y+=3)fill(g,'#aaa39646',1,y,w-2,1);
 const x=.408*w,y=h*.5;
 disc(g,'#685f57',x,y,88);disc(g,'#303238',x,y,84);
 for(let i=0;i<4;i++){
   g.save();g.translate(x,y);g.rotate(i*PI/2);
   g.fillStyle='#55565b';g.beginPath();g.moveTo(0,2);g.bezierCurveTo(-30,-53,-34,-70,-4,-79);
   g.quadraticCurveTo(61,-76,0,2);g.fill();g.restore()
 }
 g.strokeStyle='#a7a4a0';g.lineWidth=1.4;
 for(let i=12;i<85;i+=4.1){g.beginPath();g.arc(x,y,i,0,PI*2);g.stroke()}
 for(let i=0;i<18;i++)dash(g,'#8d8b86',1.6,[x,y],[x+84*Math.sin(i*PI/9),y+84*Math.cos(i*PI/9)]);
 disc(g,'#9b9894',x,y,15);
 fill(g,'#adaaa4',w*.768,0,1.9,h);
 fill(g,'#1a5376',w*.79,28,.18*w,17);fill(g,'#82b5c3',w*.81,34,.111*w,3.9);
 for(let i=0;i<16;i++)fill(g,'#bcb8b2',w*.792,83+i*5,w*.162,1.9)
}
// Painted food vignettes for menu photography at street scale.
function bowl(g,x,y,d,i=0){
 g.save();g.translate(x,y);g.scale(d/100,d/100);
 disc(g,'#100d1185',3,8,51,42);disc(g,paper,0,0,51,43);disc(g,'#c19a78',0,0,46,38);
 disc(g,['#95331d','#e4a138','#bc4c21','#633128'][i%4],0,-1,42,35);
 for(let m=0;m<21;m++){
   let a=(R()-.5)*45,b=(R()-.5)*34;
   g.beginPath();g.strokeStyle=m%3?'#f7ca6a':'#ffeec1';g.lineWidth=2;g.arc(a,b,6+R()*6,0,4.3);g.stroke()
 }
 for(let m=0;m<53;m++){
   let a=R()*6.29,l=Math.sqrt(R());
   disc(g,['#ce3d0b','#9d3318','#773a19','#3e751f','#9ab11c','#f69616','#9c4e20'][m%7],35*Math.cos(a)*l,29*Math.sin(a)*l,1.64+R()*5,2+R()*3)
 }
 if(i%3===1){disc(g,paper,-15,-12,16,12);disc(g,'#ffad11',-15,-13,8,7)}
 g.restore()
}
export function bowls(count=3,labels=[],two=false){
 return (g,w,h)=>{
  const Y=two?2:1;
  for(let i=0;i<count*Y;i++){
   const y=Math.floor(i/count)*h/Y,q=w/count,x=(i%count+.5)*q;
   if(i%count)fill(g,'#b8af973b',x-q/2,2,2,h-4);
   bowl(g,x,y+h/Y*.452,Math.min(.87*q,h/Y*.83),i);
   const l=labels[i];
   if(l)glyph(g,l,x,y+h/Y*.864,Math.min(.896*q,l.length*h/Y*.118),h/Y*.1,two?paper:'#7c311c');
   else for(let j=0;j<3;j++)fill(g,'#eee6c692',x-q*.31,y+h/Y*(.862+.043*j),q*(.41+R()*.3),2)
  }
 }
}
export function skewers(g,w,h){
 fill(g,'#f2be57',0,0,w,11);fill(g,'#b22e1e',0,h-8,w,8);
 for(let i=0;i<12;i++){
   let x=(.5+i%6)*w/6, y=i<6?25:116;
   for(let j=-2;j<=2;j++){
    g.save();g.translate(x,y+54);g.rotate(j*.134);dash(g,'#a87347',1.7,[j*4,-46],[j*4,14]);
    for(let k=0;k<6;k++){
     disc(g,k%2?'#e9982f':'#b74511',j*4,-41+6.3*k,4.85,5);
     disc(g,k%2?'#ffcd65':'#912e13',j*4-2,-43+6.3*k,1.62)
    }
    g.restore()
   }
   fill(g,i%3?'#cf381b':'#991e19',x-11,y+26,22,25);
   glyph(g,'正新',x,y+38,18,9);
   let captions=['大鸡排','鸡柳','鱿鱼串','骨肉相连','烤肉串','脆皮肠','炸串','香辣鸡翅','鸡排','鸡米花','鸡肉串','烤串'];
   glyph(g,captions[i],x,y-6,Math.min(w*.13,7*captions[i].length),7.4,black)
 }
}
// Two rows of separate sticks on the cream counter, as distinct from
// the red paper cups on the free-standing sign. Dish drawings are generic.
export function counterList(g,w,h){
  const r=seeded(422726),mix=['#9a3e21','#c88546','#aa4d24','#71281f','#9b5c40','#754535'];
  fill(g,'#956536',0,0,w,h);
  fill(g,'#fbf2db',4,5,w-8,h-10);
  for(let i=0;i<12;i++){
    const x=w*((i%6)+.5)/6,y=i<6?20:109,n=i<6?5:i===10?2:3;
    for(let k=-2;k<=2;k++)fill(g,'#60311d',x-2+k*5.1,y-5,4,3.7);
    for(let j=0;j<n;j++){
      g.save();g.translate(x,y+67);g.rotate((j-(n-1)*.5)*.145);
      const dx=(j-(n-1)*.5)*5;
      dash(g,'#a16b42',1.4,[dx,-58],[dx,.2]);
      for(let k=0;k<6;k++){
        const t=-51+6.8*k,x0=dx+r()*1.5;
        disc(g,mix[(i+Math.floor(r()*2))%6],x0,t,n<=3?5.9:4.25,5.57);
        for(let l=0;l<9;l++)disc(g,l%3?'#ffe6a056':'#44131884',x0+r()*7-3.7,t+r()*7-3.5,r()*1.5+.38)
      }
      g.restore()
    }
  }
}
export function orderScreen(g,w){
  fill(g,'#8e9caa',0,0,w,200);fill(g,'#e3eaf5',6,7,w*.479,186);
  for(let col=0;col<2;col++)for(let i=0;i<11;i++){
    const a=(.02+col*.232)*w;
    for(let j=0;j<5+(i%3);j++)fill(g,i%3?'#444854':'#333a6e',a+j*.016*w,16+i*15.4,.012*w,7);
    fill(g,'#60301e',a+.166*w,16+i*15.4,.019*w,6)
  }
  g.save();g.translate(w*.497,0);g.scale(.128,.965);
  counterList(g,3.89*w,200);g.restore()
}
export function menu(g,w,h){
 fill(g,'#f6e4bf',3,4,w-6,h-8);fill(g,'#bb3122',5,6,w-10,25);
 glyph(g,'人 气 推 荐',w/2,18,w*.742,14);
 for(let i=0;i<8;i++){
   let x=w*(.25+.5*(i%2)),y=53+40*Math.floor(i/2);bowl(g,x,y,Math.min(.416*w,36),i);
   fill(g,'#71301d',x-w*.125,y+16,w*.25,2.15)
 }
}
export function comic(g,w,h){
 const C=['#edc83d','#f4dfbe','#eb7954','#6594ab','#ecd3da','#96b1ad','#ffb83a'];
 for(let i=0;i<14;i++){
   g.save();g.translate(w*(i-.3)/12, i%2?130:75);g.rotate((R()-.55)*1.32);
   g.fillStyle=C[i%7];g.beginPath();g.roundRect(-57,-97,132,203,30);g.fill();
   g.strokeStyle='#352531';g.lineWidth=6;g.stroke();
   for(let a of [-1,1]){disc(g,black,20*a,-24,7,12);disc(g,paper,20*a-2,-27,3)}
   dash(g,'#49242d',6,[-15,0],[0,8],[15,-2]);disc(g,'#e66b51',-31,-3,9,5);
   g.restore()
 }
}
export function fire(g,w,h){
 fill(g,'#ffe19b',0,5,w,6);fill(g,'#ffc750',0,184,w,5);
 glyph(g,'脆皮烤肠',w/2,49,w*.84,54,paper,'SimHei','bold',3);
 for(let i=0;i<4;i++){
   let x=w*(i+.5)/4; disc(g,'#f3dcac',x,128,41,37);
   for(let j=-2;j<=2;j++)dash(g,j%2?'#9a2015':orange,10,[x-24+j*8,140],[x+5+j*8,115])
 }
}
