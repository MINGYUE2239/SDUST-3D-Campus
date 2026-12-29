// Hand-redrawn sign art shared by the street and the close-up study.
// The sole source for these five panels is the September entrance video.
import {fill,dash,glyph,disc,lines} from './market-print.mjs';
import {seeded} from './site-kit.mjs';
const ivory='#f6f0dd',ink='#23262b',red='#c6242d';
export function diningSigns(R=seeded(83512)){
function artLandscape(g,w,h){
 const grad=g.createLinearGradient(0,0,0,h);
 for(let [x,c] of [[0,'#6799be'],[.21,'#8399a0'],[.49,'#3c641d'],[.62,'#203810'],[1,'#0d1016']])grad.addColorStop(x,c);
 g.fillStyle=grad;g.fillRect(0,0,w,h);
 for(let j=0;j<110;j++){
    const x=R()*w,n=12+R()*30,y=67+R()*40;
    dash(g,'#251a11',1.42,[x,y],[x+1,y-n*1.77]);
    for(let t=0;t<38;t++)disc(g,['#182b0d','#20421e','#163115','#36502e'][j%4],x+n*(R()-.5),y-n*(.65+1.31*R()),1+R()*6,1.42+R()*3.91)
 }
 for(let i=0;i<320;i++)fill(g,R()<.51?'#94a44467':'#324e1c9c',w*R(),97+28*R(),R()*12+7,.59+R()*2);
 for(let y of [117,129,147])fill(g,'#0b1311',0,y,w,4);
 for(let x=0;x<w;x+=10)fill(g,'#0f130eaf',x,121,3,79);
 for(let x=0;x<w;x+=5)fill(g,'#0c0d10b0',x,130+R()*9,5,70);
 const white='#edf1ef',ochre='#e5b760';
 glyph(g,'向山      野    生      自然',w*.514,51,w*.38,17,white);
 fill(g,white,w*.388,52,w*.068,1.29);fill(g,white,w*.541,52,w*.069,1.3);
 glyph(g,'城市返璞',w*.36,68,w*.07,9,white);
 glyph(g,'DALONGYI',w*.569,64,w*.079,8.5,white,'Arial');
 glyph(g,'去繁留真',w*.579,78,w*.068,9,ochre);
 glyph(g,'来自四川',w*.824,59,w*.076,11,white);
 glyph(g,'DALONGYI',w*.826,73,w*.078,7,ochre,'Arial');
 glyph(g,'大龍燚火锅',w*.187,49,w*.085,9,white)
}
function courier(g,w,h){
 const bands=[red,'#ffc514','#c82029'];
 for(let i=0;i<3;i++)fill(g,bands[i],0,h*i/3,w,h/3+1);
 glyph(g,'J&T',w*.183,33,w*.223,36,'white','Arial','bold',2);
 glyph(g,'极 兔 速 递',w*.663,33,w*.59,38,'white','SimHei','bold',2);
 glyph(g,'韵达',w*.163,98,w*.162,30,'#33342d');glyph(g,'★',w*.28,96,21,21,'#39343a');
 g.lineWidth=3.22;g.strokeStyle='#26232a';g.beginPath();g.arc(w*.273,98,21,.32,2.277);g.stroke();
 glyph(g,'韵 达 快 递',w*.671,99,w*.568,41,'#27252a');
 disc(g,ivory,w*.091,164,20);
 for(let i=0;i<3;i++)disc(g,red,w*.09+(i-1)*6,i===1?169:162,6,7);
 glyph(g,'拼多多驿站 退换货平台',w*.552,163,w*.794,31,'#fff4f3','SimHei','bold',2)
}
function smallBox(id,g,w,h){
 if(id===0){
    disc(g,ivory,w*.34,51,w*.224,37);
    disc(g,'#d4a13d',w*.34,66,w*.179,6);
    for(let i=-1;i<=1;i++)dash(g,'#62909f',1.2,[w*.34+i*6,28],[w*.3+i*6,44],[w*.38+i*6,53]);
    lines(['新',.746,.192,.16,.131],['源',.746,.36,.16,.131],['五谷渔粉',.5,.589,.841,.162],['手工水饺 馄饨',.5,.82,.84,.112])(g,w,h)
 }else if(id===1){
    for(let j=0;j<6;j++){
      let x=j%2?12:w*.822,y=38+R()*137;
      disc(g,'#e3ab50a9',x,y,24,13);disc(g,'#edc271',x+6,y-5,21,11)
    }
    lines(['麦芽',.48,.29,.589,.249,'#544233'],['烘焙',.48,.623,.589,.24,'#544233'])(g,w,h);
    fill(g,'#b48b4b',0,167,w,34);
    glyph(g,'Freshly baked everyday',w*.5,183,w*.939,11,ivory,'Georgia','normal')
 }else if(id===3){
    fill(g,'#e9e2d4',0,0,w*.33,h);
    for(let i=0;i<24;i++)disc(g,['#ffeef0','#e8b8aa','#71814f','#ded4bf'][i%4],R()*w*.33,79+R()*76,6+R()*5);
    g.lineWidth=2;g.strokeStyle='#d5f1f2';g.strokeRect(w*.38,12,w*.566,174);
    lines(['鲜',.789,.218,.243,.206],['花',.52,.4,.246,.235],['小',.758,.605,.226,.231],['铺',.519,.791,.246,.201])(g,w,h)
 }else{
    for(let i of [-1,1])disc(g,ink,w*.5+i*21,26,10);
    disc(g,ink,w*.5,37,23);disc(g,ivory,w*.5,41,19,15);disc(g,red,w*.5,59,16,9);
    for(let s of [-1,1])disc(g,ink,w*.5+s*7,39,1.6,2.6);
    fill(g,'#d24735',w*.109,75,w*.363,46);fill(g,'#edb837',w*.501,75,w*.365,46);
    lines(['花',.294,.489,.309,.177],['溪',.682,.489,.309,.177],['米 线',.503,.778,.724,.206])(g,w,h)
 }
}
return {artLandscape,courier,smallBox}
}
