// Two separately shot front elevations. The opening divisions come from
// their own video frames only. Do not merge either into a school street row.
import {PI,face,tone} from './mesh.mjs';
import {print,fill,dash,glyph,disc,lines,title,bowls,skewers} from './market-print.mjs';
import {ac,bottles,alloy,tin,steel,iron,graphite} from './market-props.mjs';
import {begin,shot,section,light,raised,panes,surface,pad,lit,shopFloor,pavement,R,ink,red,gold,ivory} from './study-kit.mjs';
const black='#18161c',lightbox='#fff7de',deep='#253120';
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
export function diningEntry(){
 const F=begin({title:'恰好食光美食城',tag:'入口与灯箱',date:'2026.09.05',night:true,
  area:[-5.24,5.24,.48,11.15],ref:[['抖音 · 约 6.6–8.3 秒','https://www.douyin.com/video/7682049267045636840']],
  seen:'从左向右可以连读五谷渔粉、麦芽烘焙、三色快递牌、鲜花小铺和花溪米线。上面另有大龍燚横牌。',
  gap:'只复原视频扫过的这一段。左边竖幅有遮挡，保留能辨认的图形和残字。未与旧视频的好时光美食广场合并。'});
 pavement(F,16,13);section('入口框架');
 F.b(0,4.12,-3.32,12.624,8.24,.24,ink);
 F.b(0,5.55,-1.522,12.63,5.062,3.218,'#13141a');
 for(let s of [-1,1]){
   F.b(s*5.747,1.546,-1.655,1,3.1,3.431,ink);
   for(let j=0;j<3;j++)F.b(s*(5.65+j*.263),4.077,.126,.043,7.975,.089,graphite)
 }
 F.block(0,-1.5,12.38,3.11);
 F.b(0,7.689,.112,11.623,1.233,.239,black);
 raised(F,'恰好食光美食城',-.09,7.679,.234,8.718,.897,{ratio:.854,depth:.086});
 F.b(0,5.671,.139,11.618,2.694,.235,'#282425');
 section('山野横牌');
 print(F,'山野横牌',0,5.687,.269,11.494,2.549,'#34372a',artLandscape,361,false);
 for(let s of [-1,1]){
   lit(F,0,5.689+1.298*s,.299,11.612,.034,.031,gold);
   lit(F,s*5.765,5.684,.298,.036,2.603,.033,gold)
 }
 F.b(-3.61,5.19,.286,3.597,1.629,.034,'#111114');
 for(let i=0;i<21;i++)F.b(-5.305+i*.167,5.193,.317,.074,1.565,.027,'#191a1c');
 raised(F,'燚',-4.213,5.447,.365,1.572,1.509,{ratio:.964,depth:.081});
 raised(F,'大龍燚',.323,5.346,.399,6.96,.773,{ratio:.47,depth:.116});
 raised(F,'旷野鲜火锅',2.665,4.683,.414,4.099,.272,{ratio:.483});
 // Folded mirror apron under the top fascia, reflecting each lightbox.
 surface('金属',()=>F.b(0,4.062,.091,11.47,.434,.308,'#575457'));
 const tints=['#b91829','#e7d4b1','#bd2928','#92c9de','#71c518'];
 const div=[-4.379,-2.979,-1.645,1.488,2.947,4.326];
 section('灯箱');
 for(let i=0;i<5;i++){
    const u=(div[i]+div[i+1])/2,w=div[i+1]-div[i];
    F.b(u,3.298,.249,w-.015,1.134,.323,black);
    const art=i===2?courier:(g,w,h)=>smallBox(i,g,w,h);
    print(F,'入口灯箱'+i,u,3.282,.427,w-.095,1.008,tints[i],art,312);
    print(F,'反光板'+i,u,4.053,.257,w-.062,.414,ink,(g,w,h)=>{
       for(let j=0;j<21;j++){g.globalAlpha=.016+j*.024;fill(g,tints[i],0,j*10,w,13)}g.globalAlpha=1;
       if(i===2)fill(g,'#f5b74470',0,83,w,78)
    },79,false)
 }
 section('黑框玻璃');
 for(let i=0;i<5;i++){
    const u=(div[i]+div[i+1])/2,w=div[i+1]-div[i],entry=i===2;
    panes(F,u,.071,1.352,w-.035,2.668,entry?4:1,'#171619',entry?.051:.078);
    F.b(u,.056,-2.182,w,.093,4.2,entry?'#b0a592':'#50473f');
    F.b(div[i],1.373,-1.595,.079,2.736,3.489,entry?'#bdac87':ink);
    for(let j=0;j<3;j++){
       const y=.711+j*.487;
       F.b(u,y,-2.65,w-.158,.043,.542,'#926f4e');
       bottles(F,u,y+.019,-2.52,i===2?14:7,.997)
    }
    if(entry){
      for(let s of [-1,1]){
        lit(F,u+s*1.191,2.63,-1.371,.036,.063,2.76,ivory);
        F.b(u+s*.134,1.284,.191,.032,.697,.038,alloy)
      }
      for(let j=0;j<3;j++)lit(F,u,2.645,-.632-j*1.181,2.479,.044,.036);
      for(let s of [-1,1]){
        const C=F.sub(u+1.476*s,-1.491,-s*PI/2);
        print(C,'入口内侧'+s,0,2.174,.041,2.648,.51,s<0?red:'#83c53e',(g,w,h)=>{
          for(let j=0;j<7;j++)fill(g,'#fff5db9c',w*(.11+j*.11),65,.069*w,66)
        },121,false)
      }
      light(u,2.414,-1.173,'#ffdb9a',6.5,5)
    }
    light(u,3.147,.744,tints[i],1.16,2.51)
 }
 section('左侧竖幅');
 F.b(-4.976,1.915,.061,1.135,3.83,.29,ink);
 print(F,'竖幅残字',-4.973,1.91,.213,1.093,3.765,'#e6e2d8',(g,w,h)=>{
   fill(g,'#b7d9ec',0,34,w,37);
   for(let i=0;i<86;i++)disc(g,['#b85e26','#66301b','#ea9d4f'][i%3],R()*w,67+R()*134,5+R()*12);
   lines(['做 好 肉',.54,.059,.75,.071,ink,'KaiTi'],['状元',.63,.146,.56,.075,ink,'KaiTi'],['夫子',.52,.38,.747,.084],['锅味',.524,.596,.87,.111],['牛',.49,.751,.398,.131])(g,w,h)
 },624);
 light(-2.23,6.311,1.58,'#e7f4ff',4.7,6.1);light(2.41,6.264,1.338,'#fff9ee',4.2,5.8);
 shot('正面',.184,1.631,8.833,0,3.845,0,52.1);
 shot('入口灯箱',.173,1.616,4.645,-.029,2.951,.357,61);
 shot('山野横牌',-2.311,1.657,5.54,-.896,6.064,.273,38.97);
 shot('快递与花铺',2.871,1.633,3.515,1.388,2.874,.356,52.3)
}

function decal(F,x,s){
 // Small red-and-gold paper cut-outs on the two moving leaves.
 const D=F.sub(x,.131);
 surface('门贴',()=>{
   const c='#d1ad4b',rose='#b93036',iv='#f6cea1';
   let prev;
   for(let j=0;j<=18;j++){
      const a=PI*(.19+.623*j/18),p=[.321*Math.cos(a),1.653+.349*Math.sin(a),.038];
      if(prev)D.link(prev,p,.033,c,7);
      prev=p
   }
   D.link([.111*s,1.587,0],[.111*s,1.587,.033],.176,'#292323',20);
   D.link([.111*s,1.517,.029],[.111*s,1.517,.06],.144,iv,18);
   D.disc(.111*s,1.304,.021,.192,.104,.244,rose,12);
   D.disc(.111*s,1.223,.019,.194,.182,.025,c,12);
   for(let k of [-1,1]){
     D.link([s*.11+.057*k,1.041,.034],[s*.11+.067*k,1.181,.034],.032,rose);
     D.link([s*.11+.062*k,1.521,.057],[s*.11+.062*k,1.521,.072],.013,ink);
     D.link([s*.11+.033*k,1.468,.053],[s*.11,1.452,.063],.007,'#ac3327');
     D.link([s*.111+.094*k,1.698,.007],[s*.111+.123*k,1.703,.049],.043,ink);
   }
   for(let [i,ch]of Array.from(s<0?'欢迎光临':'生意兴隆').entries())raised(D,ch,-s*.175,1.679-i*.186,.062,.159,.153,{col:'#dbbb5c',ink:true,depth:.007,font:'STKaiti'})
 })
}
function menuTower(F){
 const A=F.sub(-2.321,1.71,-.162);
 A.b(0,.066,0,.711,.105,.673,alloy); A.block(0,0,.693,.679);
 pad(A,0,0,1.628,1.156);
 for(let i=0;i<4;i++){
    const h=.32+i*.392;
    A.b(0,h,0,.62,.393,.599,ink);
    for(let j=-1;j<=1;j++){
       const B=A.sub(0,0,PI*j/2);
       print(B,'小宋菜图'+i,0,h,.315,.603,.373,'#492725',i%2?bowls(1):skewers,141,false);
       for(let s of [-1,1])B.b(s*.31,h,.299,.024,.395,.021,steel);
       B.b(0,h+.196,.29,.636,.016,.054,steel)
    }
 }
 A.b(0,1.74,0,.667,.039,.663,steel);
 const B=F.sub(-1.659,.688,.195);
 pad(B,0,0,1.11,.629);
 B.b(0,.619,0,.663,.981,.083,ink);B.block(0,0,.704,.371);
 for(let s of [-1,1])B.link([s*.295,.031,-.323],[s*.295,1.034,-.039],.015,tin,8);
 print(B,'小宋地牌',0,.61,.053,.61,.909,'#bc2434',(g,w,h)=>{
   disc(g,'#f3d3aa',66,81,21);disc(g,'#aa303d',70,76,15);
   g.lineWidth=5;g.strokeStyle='#f4d9ae';g.beginPath();g.arc(64,146,17,1.6,6.9);g.stroke();
   fill(g,'#e8c4bc',62,102,5,29);fill(g,ivory,35,23,64,3);fill(g,ivory,29,33,79,3)
 },178,false)
}
export function bbq(){
 const F=begin({title:'小宋烧烤',tag:'临街立面',date:'2026.07.10',
  area:[-4.337,4.337,.442,10.73],night:false,
  ref:[['店面转让视频 · 开头与约 28 秒','https://www.bilibili.com/video/BV1jFNn6aEcs/?t=1']],
  seen:'红色横牌、左边两字竖排、白色推拉门、四层菜单灯箱、两面红旗和右手边两台外机在同一画面。上部左侧有四台叠放的外机。',
  gap:'以转让视频里的门面为准。门口旗面、背后的摆设和相邻两侧只作轮廓复原，招牌小字不完整。是否仍营业未核实。'});
 pavement(F,14.31,12);
 section('上层窗带');
 F.block(0,-1.46,14.21,3.029);
 F.b(0,4.788,-3.06,14.29,9.684,.19,graphite);
 F.b(0,6.854,-.479,14.281,4.837,.591,'#7f8582');
 // Dark central fixed windows plus narrow strips and the vent strip on the right.
 for(let [x,w,n] of [[-4.457,3.36,4],[.026,2.856,3],[4.738,3.137,3]]){
   for(let j of [-1,0,1]){
      const y=6.663+1.083*j;
      panes(F,x,0,y,w,1.083,n,'#3b3f46',.054,false);
      for(let i=0;i<n;i++){
         const u=x+w*((i+.5)/n-.5);
         F.g(u,y,-.057,w/n-.06,1.03,.033,tone('#5c6f83',.716+j*.235+R()*.245));
         F.b(u,y-.453,-.019,w/n-.09,.024,.016,'#a9b3ba')
      }
   }
 }
 for(let [x,w] of [[-2.091,1.326],[1.729,.621],[2.692,1.236]]){
    F.b(x,6.73,-.036,w,3.382,.155,'#d0d2d0');
    for(let i=0;i<6;i++)F.b(x,i*.508+5.34,.054,w,.026,.021,'#878b8c')
 }
 for(let j=0;j<8;j++)F.b(1.784,5.165+.399*j,.036,.696,.066,.13,'#898b8d');
 F.b(0,8.481,.146,14.152,.38,.786,steel);
 F.b(0,9.002,-.023,14.214,.743,.196,'#a36249');
 for(let i=-6;i<=6;i++)F.link([i,8.269,.168],[i,8.702,1.117],.029,alloy,7);
 surface('门窗玻璃',()=>F.b(0,8.635,.627,14.08,.064,1.073,'#abbec4'));
 section('室外机');
 for(let i=0;i<4;i++)ac(F,-2.121,5.774+.61*i,.061,.906);
 for(let i=0;i<3;i++)ac(F,3.06,5.825+.714*i,.072,1.013);
 for(let i=0;i<2;i++)ac(F,-3.347,6.547+.784*i,.122,1.034);
 section('红色铝板');
 for(let s of [-1,1]){
    F.b(s*5.14,2.712,-.076,3.892,5.539,.643,'#464444');
    F.b(s*2.905,1.953,-.236,.554,3.846,.791,'#a51625');
    for(let j=0;j<17;j++)F.disc(s*3.075,.25+j*.298,.281,.028,.028,.053,'#f4d996',7);
    for(let t of [-1,1])F.b(s*3.065+t*.074,2.932,.166,.019,5.673,.043,'#ed8891');
    const Q=F.sub(s*3.119,.136,-s*PI/5);
    Q.link([0,3.417,.053],[0,4.32,1.074],.015,alloy,8);
    // Sag between six seams on both cloth flags.
    for(let i=0;i<6;i++){
       const p=(j,t)=>Q.p(s*(j*.094+.043*Math.sin(j*1.117)),4.231-j*.068-t*.476,.984-.031*j+.071*Math.sin(j*.723+t*.511));
       face([p(i,0),p(i+1,0),p(i+1,1),p(i,1)],tone('#b52c35',.836+.128*Math.sin(i*1.7)))
    }
 }
 F.b(0,4.662,.363,6.381,1.532,.876,'#c52638');
 for(let s of [-1,1]){
    F.b(s*3.189,4.686,.436,.081,1.576,.887,red);
    F.b(0,4.667+s*.768,.418,6.426,.065,.877,'#941622');
    for(let j=0;j<43;j++)lit(F,(j-21)*.149,4.664+s*.746,.837,.014,.014,.02,'#ffa952')
 }
 const opts={side:'#4d3334',depth:.084,ink:true};
 for(let [i,ch]of ['小','宋'].entries())raised(F,ch,-2.403,4.929-.493*i,.81,.551,.494,{...opts,font:'KaiTi'});
 raised(F,'海鲜  烧烤  家常菜',.638,4.924,.816,4.415,.405,{...opts,ratio:.958});
 raised(F,'现打小饼免费吃',-.801,4.394,.816,1.997,.214,{...opts,depth:.052,ratio:.932});
 raised(F,'特色小串',1.01,4.394,.816,1.107,.214,{...opts,depth:.052});
 for(let j=0;j<4;j++)F.b(1.728+.257*j,4.391,.841,.162,.129,.056,'#d9ccc6');
 // Adjacent fascia colours remain fragments.
 for(let s of [-1,1]){
    const a=s<0?'#c59e55':'#435c87';
    F.b(s*5.047,4.673,.471,3.662,1.52,.613,a);
    for(let i=0;i<15;i++)F.b(s*(3.318+.238*i),4.662,.789,.021,1.457,.024,tone(a,.733));
    panes(F,s*5.147,.286,1.846,3.852,3.617,4,'#303036',.072,false)
 }
 F.link([3.763,4.818,.848],[3.763,4.818,.983],.371,ivory,29);
 F.link([3.763,4.818,.984],[3.763,4.818,.999],.283,red,29);
 section('门厅');
 const T=F.sub(0,.115);
 T.b(0,3.357,-.072,5.418,1.171,.281,'#8a1021');
 print(T,'小宋横幅',0,3.303,.081,5.205,1.038,'#9a1e2a',(g,w,h)=>{
    fill(g,'#f4e8de',14,17,w*.568,h-34);
    for(let j=0;j<3;j++){
       g.save();g.translate(w*(.657+j*.12),92);g.scale(.211,.749);g.translate(-175,-90);
       bowls(1)(g,350,182);g.restore()
    }
    fill(g,'#631e238e',.6*w,4,.391*w,h-8);
    for(let [i,t]of Array.from('鲜切现烤').entries())glyph(g,t,w*(.092+.139*i),101,w*.139,i===1?93:133,i===1?'#24865f':'#b32b34','KaiTi','bold',2);
    lines(['人间',.788,.32,.127,.223],['烟火味',.787,.661,.206,.236])(g,w,h);
    for(let v of [8,186])for(let j=0;j<52;j++)fill(g,'#e5bbb7',w*(.024+j*.0185),v,w*.0116,4.1)
 },254,false);
 F.b(0,1.365,-2.71,5.628,2.781,.157,'#321d15');
 F.b(0,.044,-1.117,5.547,.082,2.379,'#9b9184');
 for(let s of [-1,1]){
   panes(F,1.85*s,.022,1.407,1.642,2.611,2,'#e8e7df',.096);
   F.b(2.207*s,1.482,.063,.837,.083,.092,'#d8d6c9');
   F.b(1.058*s,1.393,.094,.113,2.729,.13,alloy);
   panes(F,s*.547,.074,1.403,1.04,2.646,1,'#f1ebe3',.092);
   F.b(.109*s,1.367,.186,.032,.719,.056,steel);
   decal(F,.557*s,s);
   F.b(1.53*s,1.178,-2.335,1.848,.151,.507,'#603829');
   bottles(F,1.51*s,1.265,-2.399,14,1)
 }
 light(0,2.331,-1.443,'#ffb770',3,4);
 section('外摆与地毯');
 F.b(0,.021,1.843,2.586,.041,3.27,'#30282d');
 for(let k=-14;k<=14;k++)for(let s of [-1,1]){
    const p=k*.193,l=Math.max(-1.239,-1.568-p),r=Math.min(1.239,1.568-p);
    if(r-l>.046)F.link([l,.044,1.838+s*(l+p)],[r,.044,1.838+s*(r+p)],.0094,s>0?'#ae424e':'#523b40',4)
 }
 for(let i=0;i<2;i++)ac(F,2.288,.496+i*.951,.243,1.137);
 for(let i=0;i<3;i++)F.b(2.293,.083+i*.898,.539,1.109,.051,.649,tin);
 for(let u of [1.749,2.824])for(let v of [.237,.839])F.b(u,.98,v,.037,1.856,.037,alloy);
 F.block(2.293,.534,1.157,.728);
 pad(F,2.293,.534,2.43,1.549);
 ac(F,-2.533,1.045,.299,1.367);
 F.block(-2.533,.576,1.245,.802);
 menuTower(F);
 light(0,3.633,1.219,'#ffe8ce',5.73,6.32);
 shot('整幅门头',-.443,1.669,7.973,0,3.871,.133,56.32);
 shot('推拉门',1.837,1.584,4.506,.016,1.725,.132,44.6);
 shot('红字与外机',-3.578,1.72,5.621,-.936,5.377,.246,43.36);
 shot('门口灯箱',-.733,1.596,3.536,-1.794,1.017,.841,49.58)
}
