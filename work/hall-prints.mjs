// Original procedural graphics. No panoramas, book covers, rasterised room
// plans or university photographs are redistributed with the campus.
import {createCanvas} from '@napi-rs/canvas';
import {bytes,texture} from './mesh.mjs';
const size=2048,pad=7,tiles=new Map(),sheets=[];
let page;
function open(){
  const can=createCanvas(size,size);
  page={can,g:can.getContext('2d'),tex:'馆内图文 '+(sheets.length+1),x:pad,y:pad,h:0};sheets.push(page);
}
export function art(id,w,h,draw){
  if(tiles.has(id))return;
  if(w+pad*2>size||h+pad*2>size)throw Error('Print is too large: '+id);
  if(!page)open();
  if(page.x+w+pad>size){page.x=pad;page.y+=page.h+pad*2;page.h=0}
  if(page.y+h+pad>size)open();
  const {g,x,y,tex}=page;page.x+=w+pad*2;page.h=Math.max(page.h,h);
  g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();draw(g,w,h);g.restore();
  const l=(x+.85)/size,r=(x+w-.85)/size,b=(y+h-.85)/size,t=(y+.85)/size;
  tiles.set(id,{tex,uv:[[l,b],[r,b],[r,t],[l,t]]});
}
export function artUV(id){
  const tile=tiles.get(id);if(!tile)throw Error('Missing print '+id);return tile
}
export function finishArt(){
  for(const p of sheets)bytes.set(p.tex,{data:p.can.toBuffer('image/png'),mask:false});
}
function text(g,s,x,y,h,c='#163a78',face='"Microsoft YaHei",sans-serif',weight='bold',align='center',w=2000){
  g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font=weight+' '+h+'px '+face;g.fillText(s,x,y,w)
}
function band(g,c,...pts){
  g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill()
}
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function line(g,c,x,y,u,v,w=1){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function shades(g,a,b,h){const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function vignette(g,x,y,w,h){
  const q=g.createRadialGradient(x+w/2,y+h/2,w*.2,x+w/2,y+h/2,w*.7);q.addColorStop(0,'#00000000');q.addColorStop(1,'#08031030');rect(g,q,x,y,w,h)
}
const navy='#143882',sky='#58b7d8',white='#f9fafc',ink='#22252e';
function library(g,x,y,k,col){
  g.save();g.translate(x,y);g.scale(k,k);
  for(const [cx,cy,w,h] of [[0,0,98,115],[-79,41,58,33],[79,41,58,33]]){
    g.lineWidth=2;g.strokeStyle=col;g.strokeRect(cx-w/2,cy-h/2,w,h);
    for(let j=0;j<w-8;j+=4)line(g,col,cx-w/2+4+j,cy-h/2+4,cx-w/2+4+j,cy+h/2-4,.8);
  }
  rect(g,white,-20,-52,40,98);rect(g,col,-16,-52,32,100);
  for(let j=0;j<14;j++)for(let i=0;i<5;i++)rect(g,white,-14+i*6,-48+6*j,2.4,3);
  rect(g,col,-25,40,50,17);rect(g,white,-19,44,38,13);
  for(let j=0;j<4;j++)line(g,col,-110-3*j,60+j*3,110+3*j,60+j*3,.7);g.restore()
}
function swoosh(g,y,w,c,t){
  g.beginPath();g.moveTo(-1,y);g.bezierCurveTo(w*.19,y+19,w*.42,y-46,w*.72,y-24);g.quadraticCurveTo(w*.9,y-17,w+1,y-9);
  g.lineTo(w+1,y+t);g.bezierCurveTo(w*.52,y+t-40,w*.45,y+t+27,-1,y+t-6);g.closePath();g.fillStyle=c;g.fill()
}
export function rollup(f,name,num,wide=false){
  const key='roll'+f+name+(wide?'wide':'');
  if(wide){
    art(key,438,576,(g,w,h)=>{
      rect(g,shades(g,'#ccd9e8','#ededf2',h),0,0,w,h);
      const wave=g.createLinearGradient(0,0,w,76);
      wave.addColorStop(0,'#545797');wave.addColorStop(.66,'#3c6aba');wave.addColorStop(1,'#65acc8');
      rect(g,wave,0,0,w,103);
      swoosh(g,79,w,'#62b1d5',91);swoosh(g,107,w,'#cfd9e7',93);
      text(g,'山 东 科 技 大 学',109,41,18,white,'KaiTi');
      text(g,f+'楼'+name,w*.5,215,42,'#153c83');
      text(g,'（ '+num+'室 ）',w*.5,278,33,navy);
      library(g,w*.5,430,1.22,'#476caf');swoosh(g,471,w,'#60a5d4',125);swoosh(g,511,w,'#445ea9',92);
      text(g,'图书馆',w*.5,548,17,white)
    });
    return key
  }
  art(key,234,576,(g,w,h)=>{
    rect(g,shades(g,'#b7d3e7','#e3e1e6',h*.81),0,0,w,h);
    const wave=g.createLinearGradient(0,0,w,76);
    wave.addColorStop(0,'#5858a1');wave.addColorStop(.56,'#6899d1');wave.addColorStop(1,'#63acd4');
    rect(g,wave,0,0,w,102);
    band(g,'#5badde',[0,95],[71,58],[164,89],[235,69],[235,123],[0,145]);
    swoosh(g,103,w,'#b7d3e7',99);
    text(g,'山 东 科 技 大 学',83,29,15,white,'KaiTi');
    text(g,f+'楼'+name,w/2,227,29,'#163b83',undefined,'bold','center',w-13);
    if(num)text(g,'（ '+num+'室 ）',w/2,285,27,navy);
    library(g,w/2,448,.82,'#4566a8');swoosh(g,497,w,'#5db9db',99);swoosh(g,516,w,'#3b59a4',90);
    text(g,'图书馆',w/2,549,13,white)
  });return key
}
function smallPlan(g,cy,f){
  const w=f>3?75:174,x=135-w/2;
  g.lineWidth=1;g.strokeStyle='#46536c';g.strokeRect(x,cy-34,w,67);
  for(let i=1;i<7;i++)for(let j of [-1,1])line(g,'#788399',x+w/7*i,cy+j*16,x+w/7*i,cy+j*33,1);
  for(let j=-1;j<=1;j++){
    line(g,'#788399',x+2,cy+j*14,x+w-1,cy+j*14,.85)
  }
  rect(g,'#d6cfcb',117,cy-10,36,20);
  if(f<=3)for(let s of [-1,1]){
    rect(g,'#abc3d4',125+s*63,cy-6,19,12);
    line(g,'#788399',135+s*37,cy-33,135+s*37,cy+32)
  }
  if(f===8)rect(g,white,126,cy-13,18,26);
  for(let j of [-1,1])for(let i of [-1,1])rect(g,navy,131+j*29,cy+i*19-3,8,6);
}
export function directory(f){
  const id='map'+f;
  art(id,252,798,(g,w,h)=>{
    if(f>=5){
      rect(g,white,0,0,w,h);
      band(g,navy,[0,0],[w,0],[w,309],[0,453]);
      band(g,'#264993',[0,2],[w,2],[w,123]);
      band(g,white,[79,0],[w,0],[w,115]);
      text(g,String(f),209,41,69,navy);
      text(g,'山东科技大学图书馆',27,67,17,white,undefined,'normal','left',154);
      g.save();g.translate(-11,205);g.scale(1.086,1.572);
      for(let k=0;k<7;k++){
        for(let s of [-1,1])line(g,white,135-62+k*20.62,13*s,135-62+k*20.62,43*s,1.6)
      }
      for(let y of [-43,-13,13,43])line(g,white,73,y,197,y,1.9);
      for(let x of [73,197])line(g,white,x,-43,x,43,1.6);
      rect(g,'#f9aaa9',95,-13,8,6);g.restore();
      const rows=f===8?['北借阅区','东阅览区','报刊阅览区','西借阅区']:['北借阅区','东借阅区','南借阅区','西借阅区'];
      for(let [i,t] of rows.entries())text(g,t,125,469+55*i,24,navy,undefined,'bold','center',186);
      band(g,navy,[0,795],[w,672],[w,h]);text(g,'SDUST',178,757,22,white);
      return
    }
    rect(g,white,0,0,w,h);band(g,navy,[0,0],[w,0],[w,129]);band(g,'#102757',[0,0],[119,0],[48,23]);
    text(g,String(f),204,60,82,white);text(g,'平面图',52,112,22,ink);text(g,'MAP',54,142,31,navy);
    for(let i=0;i<6;i++){
      let j=[8,7,4,3,2,1][i],y=198+i*88;
      text(g,j===7?'5-7F':j+'F',23,y+20,14,navy);line(g,'#8ca9d2',9,y+36,237,y+36);
      smallPlan(g,y,j);
      if(j===f||j===7&&f>4&&f<8){rect(g,'#e34337',130,y+9,9,9)}
    }
    for(let i=0;i<10;i++)for(let j=0;j<i*2;j++)rect(g,'#486494',w-j*9,h-90+i*9,3,3);
    text(g,'SDUST',126,h-49,25,navy)
  });return id
}
// Preserve a few actual boundaries from each generated row so the shelf
// geometry can vary the depth without splitting a printed spine.
export const bookBreaks=[];
function books(g,w,h,r,q){
  const stops=bookBreaks[q]=[0];
  rect(g,'#45382e',0,0,w,h);let x=0;
  const colors=['#f0ead7','#ddd6cf','#ece9e8','#ae9d81','#ebe5dc','#80a1bd','#43728c','#b24e42','#ecefef','#efdcaa','#b5b8ac','#e2d5cf','#38485f','#fbfcff','#98878a','#d58e42','#efeede','#fafaf4','#32576a','#f5f1de','#828453','#b83331','#245783','#1d8983','#ce8828','#4e3568','#6c86af','#85323a','#cdd4c2'];
  let i=0;
  while(x<w-2){
    const n=Math.min(w-x,9+Math.floor(18*r())),y=10+Math.floor(r()*45),co=colors[(q*3+Math.floor(r()*colors.length))%colors.length];
    if(i&&i%(7+q%3)===0&&w-x>41)stops.push(x/w);
    rect(g,co,x,y,n-1,h-y);rect(g,'#20100543',x,y,1.5,h-y);rect(g,'#ffffff80',x+2,y,1,h-y);
    const fg=['#38485f','#43728c','#b24e42','#32576a','#828453'].includes(co)?'#f9f5e5':'#364152';
    rect(g,fg,x+2,y+5,n-5,1.4);
    if(i%4===2)rect(g,fg,x+1,y+10,n-3,14);
    for(let j=0;j<4+r()*5;j++){
      const k=y+25+j*9;
      rect(g,fg,x+n*.26,k,n*.47,1.3);rect(g,fg,x+n*.35,k+2,n*.38,2);rect(g,fg,x+n*.31,k+5,n*.29,1.1);
    }
    rect(g,'#f6f6ee',x+.8,h-43,n-2,28);rect(g,i%7===0?'#c11929':'#4474a0',x+1,h-41,n-3,4);
    for(let j=0;j<3;j++)rect(g,'#292527',x+n*.16,h-34+j*5,n*.65,1.25);
    x+=n;if(r()>.94)x+=Math.round(8*r());i++;
  }
  stops.push(1);
  const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#07000e9a');s.addColorStop(.3,'#11070a02');s.addColorStop(.89,'#190a1000');s.addColorStop(1,'#21060f52');rect(g,s,0,0,w,h)
}
export function drawPrints(){
  let seed=813126;const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  for(let i=0;i<9;i++)art('book'+i,621,158,(g,w,h)=>books(g,w,h,r,i));
  for(let j=0;j<5;j++)art('stack'+j,236,104,(g,w,h)=>{
    rect(g,white,0,0,w,h);rect(g,navy,0,0,6,h);
    text(g,['社 会 科 学','文 学','工 业 技 术','自 然 科 学','历 史 地 理'][j],w/2,34,22,ink);
    text(g,['C  0  —  C  93','I  2  —  I  28','T  1  —  TP','N  0  —  N  8','K  2  —  K  9'][j],w/2,77,21,ink);
  });
  art('monitor',410,246,(g,w,h)=>{
    rect(g,shades(g,'#112956','#3081a8',h),0,0,w,h);library(g,w/2,85,.72,white);
    swoosh(g,176,w,'#3f95c3',27);swoosh(g,193,w,'#51bddd',33);
    text(g,'山东科技大学图书馆',205,151,18,white);text(g,'SDUST  LIBRARY',205,226,14,white)
  });
  art('display',200,528,(g,w,h)=>{
    rect(g,shades(g,'#0f376f','#1a538b',h),0,0,w,h);
    text(g,'服务导航',100,42,29,white);line(g,sky,16,72,184,72);
    for(let i=0;i<12;i++){
      const x=31+i%3*68,y=116+Math.floor(i/3)*83;
      rect(g,i%2?'#50a0c2':'#6ab8b0',x-22,y-21,44,42);line(g,white,x-12,y-8,x+9,y-8,3);
      line(g,white,x-12,y,x+10,y,2);line(g,white,x-12,y+8,x+5,y+8,2);
      rect(g,white,x-17,y+30,34,3);
    }
    library(g,100,473,.61,white);
  });
  for(let i=0;i<5;i++)art('scroll'+i,202,396,(g,w,h)=>{
    rect(g,['#f1e5ce','#e1d5b0','#dedddd','#f4f0e2','#f2dcbb'][i],0,0,w,h);
    rect(g,'#fbf3df',10,22,w-20,h-44);
    if(i%2===0){
      const s=['博学笃志切问近思','海纳百川有容乃大','惟真求新知行合一'][i/2];
      for(let j=0;j<8;j++)text(g,s[j],145-Math.floor(j/4)*75,77+76*(j%4),65,'#241f1c','"STXingkai","KaiTi","Microsoft YaHei"','normal');
    }else{
      for(let j=0;j<7;j++){
        let p=[];for(let x=12;x<=190;x+=3)p.push([x,151+j*30+32*Math.sin(x*.046+j*7)+r()*14]);
        band(g,'rgba(43,57,51,'+(.09+j*.046)+')',...p,[190,368],[12,368])
      }
      for(let j=0;j<6;j++)text(g,'山光悦鸟性心'[j],i===3?52:154,52+j*23,19,ink,'"KaiTi","Microsoft YaHei"');
    }
    rect(g,'#a02b2d',25,335,17,19);vignette(g,0,0,w,h)
  });
  for(let i=0;i<6;i++)art('poster'+i,304,215,(g,w,h)=>{
    rect(g,shades(g,['#12365c','#206599','#da903b','#676665','#931b26','#346b75'][i],'#e9d5b8',h),0,0,w,h);
    for(let j=0;j<4;j++){
      const p=[[0,h],[0,103]];for(let x=0;x<310;x+=9)p.push([x,116+21*Math.sin(x*.035+i+j)+j*15+r()*5]);
      band(g,'rgba(32,57,85,.32)',...p,[w,h])
    }
    if(i%2===0)library(g,w*.58,h*.61,.78,'#ede5ce');
    text(g,['书香山科','惟真求新','读万卷书','知行合一','红色记忆','学海无涯'][i],w/2,41,28,white,'"STXingkai","KaiTi","Microsoft YaHei"');
    vignette(g,0,0,w,h)
  });
  // One continuous band follows the stepped baseline visible in the study room.
  art('study-wall',1960,219,(g,w,h)=>{
    rect(g,'#dcd7d4',0,0,w,h);
    for(let x=0;x<w;x++)line(g,'rgba(93,71,57,'+(r()*.067)+')',x,0,x,h);
    for(let j=0;j<10;j++)line(g,'#c6beb7',j*196,0,j*196,h,1.1);
    const blue='#2058a1';
    for(const points of [
      [[14,54],[94,23],[411,23],[487,58]],[[537,82],[667,82]],
      [[747,19],[1052,19],[1118,79]],[[1277,71],[1385,44],[1759,44],[1910,89]],
      [[594,109],[673,109],[797,169],[1741,169],[1841,125]]
    ]){
      for(let j=1;j<points.length;j++)line(g,blue,...points[j-1],...points[j],3.3);
      for(let p of [points.at(0),points.at(-1)]){g.beginPath();g.arc(...p,5.3,0,6.284);g.fillStyle=blue;g.fill()}
    }
    for(let [s,x,y] of [['天才就是',321,93],['无止境',848,67],['刻苦勤奋',1292,124],['的能力',1652,98]]){
      for(let i=0;i<s.length;i++){
        const u=x+89*(i-s.length/2+.5);
        text(g,s[i],u+2,y+3,80,'#9f9692');text(g,s[i],u,y,80,'#191619')
      }
    }
    text(g,'SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',1267,194,34,blue,'Arial','bold','center',923);
  });
  art('fire-case',172,269,(g,w,h)=>{
    rect(g,shades(g,'#9e1522','#e62128',h),0,0,w,h);
    text(g,'消火栓',w*.5,34,33,white);
    for(let j=0;j<3;j++)for(let i=0;i<3;i++){
      const x=11+i*52,y=59+j*53;
      rect(g,white,x,y,45,45);
      rect(g,ink,x+13,y+8,20,29);rect(g,'#ae2920',x+17,y+12,12,21);
      line(g,'#182541',x+7,y+8,x+28,y+11,3);
    }
    text(g,'119',86,240,27,white);
  });
  for(let n=0;n<4;n++)art('frame'+n,182,305,(g,w,h)=>{
    rect(g,'#f3ede0',0,0,w,h);
    const u=['#7a8390','#818693','#627782','#233349'][n];
    rect(g,shades(g,u,n===3?'#44596c':'#c5ced3',h),8,12,w-16,n===3?281:187);
    if(n<3){
      for(let i=0;i<7;i++)band(g,'#43534260',[8,198],[8,129+r()*46],[54+i*11,102+r()*66],[174,128+r()*38],[174,198]);
      library(g,89,137,.64,'#e4d2bb');
      for(let i=0;i<4;i++)rect(g,'#7f796e',26,226+i*11,i===3?77:131,2)
    }else{
      for(let i=0;i<14;i++)line(g,'#999c9670',11,41+i*16,173,41+i*16,2);
      library(g,89,169,.658,'#a1adb2')
    }
  });
  art('waves',986,224,(g,w,h)=>{
    rect(g,'#f4f4ee',0,0,w,h);swoosh(g,100,w,'#b2d5ed',71);swoosh(g,132,w,'#6eafd6',35);swoosh(g,159,w,'#2865a5',15);
    text(g,'SHANDONG  UNIVERSITY  OF  SCIENCE  AND  TECHNOLOGY',493,200,16,navy)
  });
  art('scarlet',960,252,(g,w,h)=>{
    rect(g,shades(g,'#941422','#da3138',h),0,0,w,h);
    for(let i=0;i<12;i++)swoosh(g,164+i*6,w,'rgba(255,200,120,.38)',9);
    text(g,'红 色 文 化 讲 习',w*.51,87,78,'#ffefaa','"STXingkai","KaiTi","Microsoft YaHei"');
  });
  for(const [code,title] of [['academy','院書科山'],['painting','院畫科山']]){
    art(code,695,169,(g,w,h)=>{
      rect(g,shades(g,'#a85138','#6b241a',h),0,0,w,h);
      for(let j=0;j<163;j++)line(g,'rgba(59,16,8,'+(.091*r())+')',0,j,w,j+(r()-.5)*4,1.03);
      for(const u of [4,11]){
        g.strokeStyle=u<8?'#592317':'#d4a057';g.lineWidth=u<8?5:1.4;g.strokeRect(u,u,w-u*2,h-u*2)
      }
      for(let j=0;j<4;j++){
        text(g,title[j],143+j*146,89,108,'#6b2e13','"STXingkai","KaiTi","Microsoft YaHei"','normal');
        text(g,title[j],141+j*146,86,108,shades(g,'#ffeaa8','#ecb853',h),'"STXingkai","KaiTi","Microsoft YaHei"','normal')
      }
      for(let j=0;j<4;j++)text(g,'山東科技'[j],52,44+j*23,18,'#f3c573','"KaiTi","Microsoft YaHei"','normal')
    })
  }
  art('pad',96,192,(g,w,h)=>{
    rect(g,'#0b2654',0,0,w,h);rect(g,'#045fa6',3,10,w-6,h-22);
    text(g,'入馆',w/2,45,22,white);text(g,'↓',w/2,98,55,'#29ffb1');
    text(g,'SDUST',w/2,163,14,white)
  });
  texture('馆内浅橡木',512,512,(g,w,h)=>{
    rect(g,'#ebdecf',0,0,w,h);
    for(let j=0;j<24;j++){
      const y=j*h/24;
      rect(g,'rgba(87,40,6,'+(.08*r())+')',0,y,w,h/24);
      line(g,'#83665260',0,y,w,y,.86);const x=r()*w;
      line(g,'#83665259',x,y,x,y+h/24,.8);
      for(let i=0;i<35;i++){
        const t=y+r()*h/24;
        g.strokeStyle=i%2?'#39230d12':'#fffaf52f';g.lineWidth=.18+.9*r();
        g.beginPath();g.moveTo(-2,t);g.bezierCurveTo(130,t-2*r(),230,t+r()*2,514,t);g.stroke();
      }
    }
  })
}
