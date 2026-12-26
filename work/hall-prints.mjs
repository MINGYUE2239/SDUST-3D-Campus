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
  art(key,wide?438:246,576,(g,w,h)=>{
    const scale=w/246;
    const core=g.createLinearGradient(0,92,w,441);
    core.addColorStop(0,'#d4d8e7');core.addColorStop(.46,'#f0eff6');core.addColorStop(1,'#d5dae9');
    rect(g,core,0,0,w,h);
    function swatch(grad,x0,y0,x1,y1,x2,y2,x3,y3,up){
      g.fillStyle=grad;g.beginPath();g.moveTo(0,up?0:576);
      g.lineTo(x0*scale,y0);g.bezierCurveTo(x1*scale,y1,x2*scale,y2,x3*scale,y3);
      g.lineTo(w,up?0:576);g.closePath();g.fill()
    }
    let wave=g.createLinearGradient(0,11,w,98);
    wave.addColorStop(0,'#485298');wave.addColorStop(.55,'#6292ce');wave.addColorStop(1,'#437bbb');
    swatch('#99d5eb',0,124,91,127,95,24,246,94,true);
    swatch(wave,0,104,68,123,52,25,246,93,true);
    const brandX=wide?48:21;
    g.strokeStyle='#eef5f9';g.lineWidth=1.5;
    for(let r of [12,9]){g.beginPath();g.arc(brandX,24,r,0,Math.PI*2);g.stroke()}
    text(g,'山',brandX,24,13,white,'KaiTi');
    text(g,'山 东 科 技 大 学',brandX+66,19,14,white,'KaiTi','normal');
    text(g,'SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',brandX+67,34,4,white,'Arial','normal','center',101);
    text(g,f+'楼'+name,w*.5,213,wide?42:30,'#1a3987',undefined,'bold','center',w-19);
    if(num)text(g,'（ '+num+'室 ）',w*.5,278,wide?36:28,'#173982');
    // A line elevation, on the banner alone. The low podium extends in front
    // of the patterned screen and a second pair of wings wraps at both ends.
    const dark='#445996',pal='#6576b1';
    library(g,w*.5,wide?396:419,wide?1.11:.762,dark);
    for(let s of [-1,1])for(let j=0;j<14;j++){
      let x=w*.5+s*w*(.045+j*.031),y=(wide?450:468)-j*1.62;
      rect(g,pal,x-4*scale,y-23,7.95*scale,25);
      for(let i=0;i<5;i++){
        rect(g,'#c5cde3',x-3*scale,y-i*5,5.58*scale,1.74);
        rect(g,'#e4e8f9',x-3*scale,y-i*5,.71*scale,2.03)
      }
    }
    swatch('#4c5a9f',0,444,138,549,158,410,246,447,false);
    swatch('#92cfea',0,450,137,559,159,414,246,453,false);
    swatch('#4e76bd',0,504,91,523,114,408,246,461,false);
    swatch(shades(g,'#41529b','#293682',h),0,510,100,443,194,557,246,457,false);
    swatch('#35479a',0,521,66,478,162,585,246,496,false);
    text(g,'图 书 馆',w*.5,542,wide?16:11,'#e9f2ff','KaiTi');
    if(!wide)for(let s of [-1,1])for(let v of [-1,1]){
      g.beginPath();g.arc(w*.5+s*(w*.5-9),288+v*279,2.3,0,Math.PI*2);g.fillStyle='#ebedf4';g.fill()
    }
  });return key
}
// Six bands read off the freestanding directory (8, 5–7, 4, 3, 2, 1).
// The grey fields convey the silhouette of the printed diagram, not surveyed
// walls. Keep the interactive plan generated separately from walkable areas.
function smallPlan(g,cy,f){
  g.save();g.translate(181,cy);
  const wing=f<=3,span=wing?114:54,top=wing?50:42,stroke='#72737a';
  const panel=(x,y,w,h,c)=>{
    if(c)rect(g,c,x,y,w,h);
    g.lineWidth=1.03;g.strokeStyle=stroke;g.strokeRect(x,y,w,h)
  };
  for(let j of [-1,1]){
    if(wing){
      const bx=j===1?69:-114;
      panel(bx,-top,45,2*top);
      for(let y of [-39,-17,-9,8,18,38])line(g,stroke,bx,y,bx+45,y,.64);
      for(let i=0;i<4;i++){
        const y=-32+i*20.5;
        if((i+j)%3===0)rect(g,'#c6c1bf',bx+3,y,39,9.8);
        else for(let k=0;k<4;k++)rect(g,'#868690',bx+3+k*10.1,y,6,2);
      }
      panel(j>0?54:-69,-32,15,66);
      for(let k of [-22,16])panel(j*61-4.5,k,9,9,'#888795');
      if(j===1&&f===3)panel(56,1,58,49,'#847881');
      if(j===1&&f===2)panel(76,-6,38,51,'#b4abae')
    }
    panel(-54,j===1?15:-top,108,top-15);
    for(let k=0;k<7;k++){
      const x=k*15.42-54;
      if(k%3===0)line(g,stroke,x,j*15,x,j*top,.92);
      if((k+f)%4)rect(g,'#96949f',x+3,j*(top-7),8,1.92)
    }
    panel(j>0?29:-54,-15,25,30);
    for(let i of [-1,1]){panel(j*38-4,i*16-6,8,12,'#979197');panel(j*48-2.5,i*17-3,5,6)}
  }
  if(f===8)for(let s of [-1,1])panel(18*s-6,-15,12,30,'#857a84');
  else if(f>=3)panel(-28,-15,56,30,'#8f838b');
  if(f===1||f===2)panel(-10,-5,20,10,'#acaab1');
  if(f===2){
    band(g,'#3650a1',[0,17],[-7,3],[0,-1],[7,3]);rect(g,'#305098',-1.5,0,3,12)
  }
  g.restore()
}
function gateDirectory(g,w,h,f,withPlans=false){
  rect(g,shades(g,'#eeeef1','#e9e9ed',h),0,0,w,h);
  if(f===1&&!withPlans){
    // The left totem lists departments. The adjacent one has diagrams.
    band(g,'#ada799',[0,0],[w,0],[w,162],[0,27]);
    band(g,'#15337a',[0,0],[w,0],[w,127],[0,19]);
    text(g,'1',w-51,56,85,white,'Arial','normal');
    text(g,'楼层索引',86,111,26,ink);
    text(g,'DIRECTORY',87,138,13,navy,'Arial','normal');
    for(let [j,list] of [
      ['冥想空间','报刊阅览区','东阅览区','西借阅区'],['北借阅区','南借阅区','东借阅区','西借阅区'],
      ['山科书院','山科画院','北借阅区','南借阅区'],['新书借阅区','艺术大厅','红色文化讲习','研讨学习空间','档案馆'],
      ['服务台','头脑风暴室','视听空间','虚拟演播厅','悦享空间','微课堂'],
      ['西侧门厅','24小时书屋','24小时自习室','千人报告厅']].entries()){
      const y=[175,271,370,466,579,701][j];
      text(g,['8','5–7','4','3','2','1'][j],41,y+5,j===1?17:24,navy,'Arial','normal');
      for(let [k,name] of list.entries()){
        const l=67+k%2*118,t=y+Math.floor(k/2)*34;
        text(g,name,l,t,13,ink,undefined,'normal','left',111);
        rect(g,'#929298',l,t+12,13*name.length,2)
      }
      line(g,'#bbbcc4',13,y+(j>2?93:72),w-17,y+(j>2?93:72),1.12)
    }
    band(g,'#c3b298',[0,h],[0,h-66],[w,h]);
    band(g,'#183b81',[0,h],[0,h-21],[w,h-115],[w,h]);
    for(let i=0;i<14;i++)for(let j=0;j<i*2;j++)rect(g,'#5074a8',w-j*9,h-143+9*i,2,2);
    g.beginPath();g.arc(w*.5,h-124,31,0,2*Math.PI);g.fillStyle=navy;g.fill();
    text(g,'山',w*.5,h-125,28,white,'KaiTi');
    return
  }
  band(g,'#b1ac9d',[0,0],[w,0],[w,167],[0,10]);
  band(g,'#132c68',[0,0],[w,0],[w,131],[w-42,147],[31,30],[83,0]);
  band(g,navy,[0,0],[w,0],[w,18],[0,18]);
  text(g,String(f),w-58,73,88,white,'Arial','normal');
  text(g,'平面图',63,126,20,ink);text(g,'MAP',64,156,29,navy,'Arial');
  for(let [i,j] of [8,7,4,3,2,1].entries()){
    const y=[180,284,385,491,608,728][i];
    text(g,j===7?'5–7F':j+'F',28,y+32,14,navy);
    line(g,'#a6b1ce',13,y+(i<3?47:54),w-17,y+(i<3?47:54),.82);
    smallPlan(g,y,j)
  }
  for(let i=0;i<4;i++){rect(g,i===3?'#bd4040':navy,w-51,227+i*17,8,8);rect(g,'#656f83',w-40,228+i*17,21,2)}
  for(let i=0;i<18;i++)for(let j=0;j<i*2;j++){
    const r=.68+i*.123;
    g.fillStyle='#31558d';g.beginPath();g.arc(w-j*8.39,h-145+i*8.51+Math.sin(j*.143)*8.1,r,0,Math.PI*2);g.fill()
  }
  const x=w/2,y=h-116;
  for(let r of [33,27]){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=r===33?navy:'#275292';g.fill()}
  for(let j=0;j<24;j++){const a=j*.261799;rect(g,'#dedeea',x+Math.sin(a)*26,y+Math.cos(a)*26,1.69,1.69)}
  text(g,'山',x,y-3,28,white,'KaiTi');text(g,'1951',x,y+13,8,white)
}
function highDirectory(g,w,h,f){
  const top='#183c81',ink='#26304a',paper='#ebebf4',frame='#344d94',muted='#c2c8dd';
  rect(g,paper,0,0,w,h);
  band(g,top,[0,6],[w,92],[w,344],[0,444]);
  band(g,frame,[0,66],[0,6],[w,92],[w,123]);
  band(g,'#9e947d',[0,0],[156,0],[43,22],[0,7]);
  text(g,String(f),w-39,43,59,top,'Arial');
  text(g,'MAP',51,112,23,white,'Arial','normal');
  text(g,f+'层平面图',132,108,14,white);
  g.lineWidth=2;g.strokeStyle=muted;g.strokeRect(43,132,166,132);
  rect(g,'#ced8eb',59,153,132,4);rect(g,'#ced8eb',59,235,132,4);
  for(let s of [-1,1]){
    for(let k of [-1,1]){
      const x=126+s*63,y=197+k*41;
      rect(g,muted,x-10,y-11,20,22);rect(g,frame,x-9,y,13,8);
      rect(g,frame,x+3,y-6,6,3)
    }
    rect(g,muted,119+s*52,172,14,51);
    if(f===8)rect(g,'#9daece',117+s*32,172,18,51)
  }
  if(f!==8)rect(g,'#94a3ba',80,171,92,53);
  text(g,f===8?'冥想空间':'中庭',126,198,10,white);
  text(g,'北借阅区',126,146,9,paper);text(g,f===8?'阅览区':'南借阅区',126,254,9,paper);
  rect(g,'#d95357',122,162,9,6);
  for(let j=0;j<5;j++){
    const x=25+(j%2)*97,y=282+17*Math.floor(j/2);
    rect(g,white,x,y,9,9);rect(g,muted,x+15,y+2,37+j*4,3);
    rect(g,muted,x+15,y+7,29+j*3,2)
  }
  const rows=f===8?[['北借阅区','报刊阅览区'],['西借阅区'],['东阅览区']]:[['北借阅区'],['西借阅区','南借阅区'],['东借阅区','南借阅区']];
  for(let [i,texts] of rows.entries()){
    const y=464+99*i;
    text(g,['↑','←','→'][i],42,y,33,ink,'Arial');
    for(let [k,cap] of texts.entries()){
      text(g,cap,76,y-3+k*29,17,ink,undefined,'bold','left',157);
      rect(g,'#85868e',76,y+10+k*29,cap.length*10,2)
    }
    if(i)for(let j=0;j<3;j++){
      rect(g,top,77+j*25,y+49,21,19);text(g,['Ⅱ','↕','▣'][j],87+j*25,y+59,15,white)
    }
  }
  band(g,'#aaa48c',[0,h],[140,h-33],[w,h]);
  band(g,top,[77,h-14],[w,h-61],[w,h]);
}
function blindEmblem(){
  art('blind-emblem',86,638,(g,w,h)=>{
    const fg='#7881a0';
    rect(g,'#e0ded3',0,0,w,h);
    for(let [i,letter] of [...'山东科技大学'].entries())text(g,letter,w/2,23+i*38,34,fg,'KaiTi','normal');
    for(let r of [39,34,25]){
      g.strokeStyle=fg;g.lineWidth=r===34?5:2;
      g.beginPath();g.arc(43,269,r,0,Math.PI*2);g.stroke()
    }
    text(g,'山',43,268,37,fg,'KaiTi');text(g,'1951',43,301,8,white);
    g.save();g.translate(43,469);g.rotate(Math.PI/2);
    text(g,'SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',0,0,12,fg,'Arial','normal','center',294);
    g.restore()
  })
}
export function directory(f,style=''){
  const id='map'+f+style;
  if(f===1&&style==='wall'){
    art(id,323,684,(g,w,h)=>{
      rect(g,'#ebedf5',0,0,w,h);
      band(g,'#b1a99a',[0,0],[w*.71,0],[0,42]);
      band(g,navy,[0,32],[w,92],[w,269],[0,357]);
      text(g,'1',w-32,44,56,navy,'Arial');
      text(g,'MAP',52,88,26,white,'Arial','normal');text(g,'一层平面图',148,88,15,white);
      g.save();g.translate(-14,0);smallPlan(g,183,1);g.restore();
      rect(g,'#e1534e',51,176,9,8);
      for(let [j,n] of ['出入口','楼梯','你的位置','电梯'].entries()){
        const x=44+j%2*93,y=253+(j>>1)*21;
        rect(g,j===2?'#ee7773':white,x,y,9,9);
        text(g,n,x+17,y+4,11,white,undefined,'normal','left')
      }
      text(g,'↑',51,383,41,'#222538');
      for(let [i,n] of ['24小时自习室','24小时书屋','北侧门厅','千人报告厅','西侧门厅','自助服务区'].entries()){
        const y=367+42*i;
        text(g,n,91,y,19,ink,undefined,'normal','left');
        rect(g,'#aaa8af',91,y+16,n.length*15,2.2)
      }
      band(g,'#a89e8e',[0,h],[w,h-77],[w,h]);band(g,navy,[22,h],[w,h-49],[w,h]);
    });return id
  }
  art(id,f>=5?252:323,f>=5?798:969,(g,w,h)=>{
    if(f>=5)return highDirectory(g,w,h,f);
    gateDirectory(g,w,h,f,style==='plans')
  });return id
}
// Preserve a few actual boundaries from each generated row so the shelf
// geometry can vary the depth without splitting a printed spine.
export const bookBreaks=[];
function books(g,w,h,r,q){
  const stops=bookBreaks[q]=[0];
  rect(g,'#45382e',0,0,w,h);let x=0;
  const colors=['#f0ead7','#ddd6cf','#ece9e8','#ae9d81','#ebe5dc','#80a1bd','#43728c','#b24e42','#ecefef','#efdcaa','#b5b8ac','#e2d5cf','#38485f','#fbfcff','#98878a','#d58e42','#efeede','#fafaf4','#32576a','#f5f1de','#828453','#b83331','#245783','#1d8983','#ce8828','#4e3568','#6c86af','#85323a','#cdd4c2'];
  // Colour families at the two ends of the 5th, 6th and 7th floors.
  // Only use spine proportions and colours, not titles or copied images.
  const editions=[
    ['#f2e3ca','#efe1bc','#deb884','#e3ccac','#f5efe3','#dfbc93','#dbc7a8'],
    ['#ba2520','#ab181b','#d7362e','#aa2925','#b62324','#d13935','#d6b08e'],
    ['#a3caeb','#2c679e','#d5e4ef','#467fae','#e7f1f1','#4091b1','#395b95','#f2e9da'],
    ['#fffdf0','#dcd3bb','#ebe3d8','#efeadd','#cebeb5','#fbf9ed','#dfdee0','#e7c997'],
    ['#86ceb1','#9bbe75','#dfe5ca','#eadf87','#afd3cb','#509c9c','#f3ded8']
  ][q-9];
  let i=0;
  while(x<w-2){
    const n=Math.min(w-x,9+Math.floor(18*r())),y=10+Math.floor(r()*(editions?16:45)),co=editions?editions[Math.floor(r()*editions.length)]:colors[(q*3+Math.floor(r()*colors.length))%colors.length];
    if(i&&i%(7+q%3)===0&&w-x>41)stops.push(x/w);
    rect(g,co,x,y,n-1,h-y);rect(g,'#20100543',x,y,1.5,h-y);rect(g,'#ffffff80',x+2,y,1,h-y);
    const fg=q===10||['#38485f','#43728c','#b24e42','#32576a','#828453'].includes(co)?'#f9f5e5':'#364152';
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
  blindEmblem();
  let seed=813126;const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  for(let i=0;i<14;i++)art('book'+i,621,158,(g,w,h)=>books(g,w,h,r,i));
  for(let j=0;j<5;j++)art('stack'+j,244,144,(g,w,h)=>{
    const blue='#668ac5',grey='#68656e',k=['C','I','T','N','K'][j];
    rect(g,'#f1efeb',0,0,w,h);for(let u of [0,w-10])rect(g,'#65b6dd',u,0,10,h);
    g.beginPath();g.arc(122,29,15,0,Math.PI*2);g.fillStyle=blue;g.fill();
    text(g,String(1+j).padStart(2,'0'),122,30,15,white,'Arial');
    for(let s of [-1,1]){
      const x=122+s*65;
      text(g,k+(s<0?' 0':' 59'),x,25,12,grey);
      text(g,k+(s<0?' 58':' 99'),x,89,12,grey);
      line(g,'#b3b3b4',x,42,x,65,2);line(g,'#acaaad',x,68,x-4,61,2);line(g,'#acaaad',x,68,x+4,61,2)
    }
    text(g,['社会科学','文学','工业技术','自然科学','历史地理'][j],122,61,11,grey);
    rect(g,blue,100,82,44,14);text(g,'索书号',122,89,9,white);
    line(g,'#d2c6b3',17,108,w-17,108,1);
    text(g,'山 东 科 技 大 学',122,121,12,navy,'KaiTi');
    text(g,'L I B R A R Y',122,134,6,grey,'Arial');
  });
  art('direction',448,244,(g,w,h)=>{
    rect(g,shades(g,'#dccfd5','#eddbd7',h),0,0,w,h);
    const ink='#6e97b8';
    for(let s of [-1,1]){
      rect(g,ink,0,h/2+s*114,w,3);
      const x=224+199*s;
      band(g,ink,[x,121],[x-s*16,114],[x-s*16,128]);rect(g,ink,224+s*169-18,118,36,7);
      const y=121+92*s;
      band(g,ink,[224,y],[217,y-s*14],[231,y-s*14]);rect(g,ink,221,121+s*71-8,6,16);
      text(g,'借阅区',224+s*124,122,16,ink);
      text(g,'阅读空间',224,121+s*51,15,ink);
      line(g,ink,224+s*24,121,224-s*24,121,1);
      line(g,ink,224,121+s*24,224,121-s*24,1)
    }
    for(let i=0;i<16;i++){
      let a=i*Math.PI/8;
      line(g,'#80777a',224,121,224+Math.cos(a)*(i%2?13:23),121+Math.sin(a)*(i%2?13:23),.68)
    }
    for(let i=0;i<11;i++)rect(g,'#96919b',14+i*5,14,4,4)
  });
  art('yellowIndex',294,450,(g,w,h)=>{
    rect(g,shades(g,'#ebcd43','#ebc546',h),0,0,w,h);
    for(let i=0;i<3;i++){
      let x=9+93*i;
      text(g,'QRS'[i],x+43,67,82,white,'Arial');
      text(g,['生物科学','医药、卫生','农业科学'][i],x+44,132,16,'#fff6b8',undefined,'bold','center',87);
      for(let j=0;j<[19,23,16][i];j++){
        rect(g,'#fff0a3',x+3,153+j*10,16,3);rect(g,'#fff3b8',x+21,153+j*10,23+(i*2+j*41)%42,3)
      }
    }
    rect(g,'#fff5db',61,388,178,62);text(g,'消防栓 119',150,407,22,'#c35748');
    for(let j=0;j<11;j++)rect(g,'#938384',80+j*13,424,8,9)
  });
  art('dial',156,156,(g,w,h)=>{
    rect(g,'#fdfdfd',0,0,w,h);
    for(let i=1;i<13;i++)text(g,''+i,78+67*Math.sin(i*Math.PI/6),78-67*Math.cos(i*Math.PI/6),18,ink,'Arial')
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
