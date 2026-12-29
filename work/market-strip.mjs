// The two cross-street facades and the gable in the March walk. Sign
// order and shutter layout are per elevation. Draw the artwork afresh,
// including the food linework and coloured base, without copying posters.
import {field,fieldKey} from './market-field.js';
import {PI,face,tone} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
import {fill,disc,dash,glyph,print,lines,title} from './market-print.mjs';
import {relief} from './market-letters.mjs';
import {iron,graphite,steel,tin,alloy,shutter,cable} from './market-props.mjs';
const saffron='#e69a2e',cream='#fff8e9',ink='#252932';
const p=(g,c,points)=>{
  g.fillStyle=c;g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();g.fill()
};
function ring(g,x,y,w,h,c,b=3){
 g.strokeStyle=c;g.lineWidth=b;
 g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.stroke()
}
export function frieze(k){
 return (g,W,H)=>{
  const R=seeded(443+k),colors=['#e3424a','#ebbf21','#229bb7','#fff3d8','#214f89','#ee7355','#3fada4','#95b75d'];
  const c=i=>colors[(Math.abs(i)+k)%colors.length];
  fill(g,c(3),0,0,W,H);g.lineJoin='round';g.lineCap='round';
  for(let i=-1;i<W/160+1;i++){
    const x=i*160+R()*25;
    p(g,c(i+7),[[x-60,0],[x+110,0],[x+7,195],[x-144,195]]);
    dash(g,ink,5,[x-54,2],[x-141,195]);
    for(let j=0;j<15;j++)disc(g,'#21233063',x+(j%5)*11,22+Math.floor(j/5)*13,2);
  }
  for(let i=0;i<=Math.ceil(W/227);i++){
    g.save();g.translate(i*(W/Math.ceil(W/227))+R()*52,85+R()*36);
    g.rotate((R()-.49)*1.26);
    const col=c(i+1);
    g.beginPath();g.roundRect(-86,-95,168,304,63);g.fillStyle=col;g.fill();
    g.strokeStyle=ink;g.lineWidth=5;g.stroke();
    for(let j=0;j<5;j++)fill(g,j%2?'#f1e6cb':ink,-83,47+23*j,162,21);
    if((k+i)%4===2){
       g.fillStyle=cream;g.beginPath();g.roundRect(-64,-66,128,90,31);g.fill();g.stroke();
       for(let j=-1;j<=1;j++)dash(g,ink,5,[-35,j*19-26],[35,j*19-26]);
    }else{
       for(let s of [-1,1]){
          disc(g,cream,29*s,-39,23,31);ring(g,29*s,-39,23,31,ink);
          disc(g,ink,29*s+k%7-5,-38,9,12);disc(g,'white',29*s-6,-45,3.5);
          disc(g,'#d74a42',s*55,-1,13,7)
       }
       g.beginPath();g.moveTo(-28,-4);g.quadraticCurveTo(4,34,36,-5);g.stroke();
       if(i%2)dash(g,ink,6,[-56,-81],[-17,-76])
    }
    g.restore()
  }
  for(let i=0;i<2300;i++)fill(g,i%2?'#fff2c826':'#312e321f',R()*W,R()*200,R()*3,.9)
 }
}
// Faded monochrome drawings underneath the removable smoked weather
// covers. The same motif also appears on the end walls.
export function hatchInk(seed,smoked=true){
 return (g,W,H)=>{
  const R=seeded(951+seed),pen=smoked?'#353134':'#45474a';
  fill(g,smoked?'#786d62':'#c6c5bd',0,0,W,H);
  g.save();g.translate(W*.48,110);g.rotate(.09*(seed%5-2));g.lineCap='round';
  if(seed%3===0){
    for(let i=0;i<3;i++)ring(g,-27,22,126-i*11,95-i*7,pen,2.7);
    for(let i=0;i<13;i++){
      const x=R()*143-96,y=R()*81-38;
      ring(g,x,y,17,12,pen,2.7);ring(g,x+2,y-2,12,8,pen,1.6)
    }
    for(let j=0;j<2;j++)dash(g,pen,4,[5,18+j*7],[226,-87+j*18]);
  }else if(seed%3===1){
    ring(g,4,-8,135,32,pen,5);
    g.beginPath();g.moveTo(-129,-2);g.quadraticCurveTo(-15,188,131,-2);g.stroke();
    for(let i=0;i<16;i++){
      g.lineWidth=2.7;g.beginPath();g.moveTo(-50+i*4,5);g.bezierCurveTo(8*i-30,-31,-9+i*5,-85,54+i*5,-134);g.stroke()
    }
    for(let j=0;j<2;j++)dash(g,pen,4,[-77,-67+j*8],[212,-132+j*16]);
  }else{
    for(let i=-3;i<4;i++){
      g.save();g.translate(i*66,i%2?25:-16);g.rotate(-.43);
      dash(g,pen,3,[0,-89],[0,95]);
      for(let j=0;j<4;j++){
        g.fillStyle=smoked?'#807366':'#cbc8bc';g.beginPath();g.roundRect(-21,-75+j*30,47,29,8);
        g.fill();g.lineWidth=3;g.strokeStyle=pen;g.stroke();
        dash(g,pen,2,[-8,-67+j*30],[6,-57+j*30])
      }g.restore()
    }
  }
  g.restore();
  for(let i=0;i<240;i++){let a=R()*W,b=R()*H; if(Math.abs(a-W*.5)>155)disc(g,pen,a,b,R()*1.1)}
  if(smoked){
    const v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'#120e0bb5');v.addColorStop(.59,'#50453837');v.addColorStop(.97,'#bfb4a62a');v.addColorStop(1,'#0a0909a1');
    fill(g,v,0,0,W,H);for(let i=0;i<9;i++){
       let x=R()*W;fill(g,'#ffffff0c',x,0,R()*18,H)
    }
  }
 }
}
export function newYear(F,u,y,v,size=.494){
 print(F,'年节菱花',u,y,v,size,size,'#b52c21',(g,w,h)=>{
   for(let j of [8,14,182,189]){fill(g,'#e9b34c',8,j,184,2);fill(g,'#e9b34c',j,8,2,184)}
   glyph(g,'福',w/2,98,131,127,'#ffe070','STXingkai','bold',1)
 },149,false)
}
export function diamond(F,u,y,v,r=.341){
 // Square UV on a real rhombus. The brush glyph stays upright.
 const B={plane(x,m,z,w,h,tex,col,U,V,shade,x0,y0){
   const corners=[[0,-1],[1,0],[0,1],[-1,0]];
   face(corners.map(([i,j])=>F.p(u+i*r,y+j*r,v)),col,tex,[[x0,y0+V],[x0+U,y0+V],[x0+U,y0],[x0,y0]],false,shade)
 }};
 print(B,'福菱形转纸',0,0,0,1,1,'#c4211d',(g,W,H)=>{
   for(let j of [6,13,185,192]){fill(g,'#ecb247',6,j,188,1.6);fill(g,'#ecb247',j,6,1.6,188)}
   g.translate(100,100);g.rotate(PI/4);glyph(g,'福',0,0,131,122,'#ffd471','STXingkai')
 },149,false)
}
const inner=['K063','K064','K065','K066','K067','K068','K069','K070','K071','K072','S036','S035','S034'];
const wall=['S029','S030','S031','S032','K084','S017','S018','S019'];
export const codeAt=(row,i)=>row==='横街内排'?inner[i]:row==='横街东段'?fieldKey('S',61+i):row==='横街临路排'?fieldKey('K',49+i):row.startsWith('八号楼西墙')?wall[i]:null;
function fascia(F,w,code,base){
 const sign=field[code].sign.split(' / '),word=sign[0],low=code==='K065'||code==='K062',small=code==='S019'||code==='K060'||code==='S018';
 F.b(0,2.859,.034,w-.004,.617,.17,base);
 for(let y of [2.552,3.165])F.b(0,y,.051,w,.021,.173,y>3?'#857e72':'#875328');
 if(!word){
    for(let i=0;i<12;i++)F.disc(((i*37)%23-11)*w*.034,3.177,0,.007,.008,.018,iron,4);
    for(let j=0;j<6;j++)F.b((j-2.5)*w*.099,2.862,.127,.018,.016,.011,'#997a4d');
    return
 }
 const h=low?.206:word.length>8?.239:word.length>=7?.275:.324;
 const wid=Math.min(w*(small?.72:.893),word.length*h*1.4);
 if(low&&code==='K065'){
   relief(F,word,0,2.997,.124,w*.52,.204,.046);
   relief(F,sign[1],0,2.734,.124,w*.724,.206,.043);
 }else{
   relief(F,word,small?w*.073:0,2.858,.123,wid,code==='K062'?.311:h,.041);
 }
 if(code==='S019')print(F,'杂粮附字',-.367*w,2.869,.131,.415,.36,base,lines(['山东',.5,.25,.83,.382],['杂粮',.5,.75,.83,.382]),92);
 if(code==='K060'||code==='S018')print(F,'旧牌圆徽'+code,-w*.357,2.862,.13,.397,.414,base,(g,W)=>{
   disc(g,cream,W*.5,100,89);disc(g,'#41382a',W*.5,98,68);disc(g,'#ffc471',W*.52,120,39);
   for(let a of [-1,1])disc(g,'#181413',W*.5+14*a,105,7)
 },100,false);
}
function paper(F,x,y,red=false){
 F.b(x,y,.245,.302,.179,.014,red?'#b13626':'#e6ddce');
 for(let i=0;i<4;i++)F.b(x-.018*(i%2),y+.055-i*.037,.257,.26-i*.024,.0095,.012,red?'#eee2c6':'#584a3f')
}
export function coveredCabin(F,w,d,code,i,cloth){
 const road=/^K0(49|5.|6[012])$/.test(code),gable=wall.includes(code),n=Number(code.slice(1)),k=(n*7+i*3)%17;
 const colors=['#e89727','#e69827','#e89828','#dc8c21','#ed9a25'];
 const paint=colors[k%5],dw=road?Math.min(1.006,w*.315):0,hw=w-dw,x=-dw/2,W=hw-.139;
 F.b(0,1.418,-d*.5,w-.023,2.517,d,'#494a48');
 F.b(0,2.527,-d*.5,w+.009,.135,d+.015,'#605e58');
 for(let j=0;j<4;j++)F.b(w*(j-1.5)*.242,2.612,-d*.5,.031,.069,d-.029,'#817f78');
 for(let a of [-1,1])F.b(a*(w*.5-.042),1.399,.036,.081,2.469,.114,graphite);
 fascia(F,w,code,paint);
 const art=F.sub(x,.012);
 print(art,'棚下画'+k,0,.608,.079,hw-.042,.867,ink,frieze(k),131,false);
 print(art,'下描边'+k%6,0,1.147,.074,hw-.053,.267,'#c6b9a2',hatchInk(k%6,false),71,false);
 print(art,'檐下绘'+k%5,0,2.39,.055,hw-.048,.281,'#9c968e',hatchInk(k%5,false),68,false);
 const open=['K065','K069','K071','S018','S030','S019'].includes(code);
 const top=2.303,h=open?1.324:1.116,Y=top-h/2;
 art.b(0,Y,.099,W+.054,h+.05,.105,iron);
 print(art,'窗盖墨绘'+(k%9)+'-'+open,0,Y,.163,W-.018,h-.014,'#68605b',hatchInk(k%9,!open),140,false);
 for(let side of [-1,1]){
    art.b((W*.5+.011)*side,Y,.171,.035,h+.046,.041,graphite);
    art.b(0,Y+side*(h*.5+.005),.175,W+.083,.044,.052,'#292a2c');
    art.link([side*W*.466,top+.023,.129],[side*(W*.466-.084),top+.023,.129],.019,tin,8);
    art.b(side*W*.387,top-h-.042,.162,.086,.075,.084,'#292828')
 }
 art.b(0,.181,.104,hw-.01,.041,.041,tin);
 art.b(0,1.032,.123,hw-.059,.043,.12,steel);
 if(road){
    const D=F.sub(hw*.5,0);
    shutter(D,0,.111,1.256,dw-.068,2.129);
    D.b(0,2.374,.208,dw+.045,.304,.391,'#b4afa5');
    D.b(0,2.233,.257,dw+.019,.036,.349,'#6e6d67');
    for(const s of [-1,1])D.b(s*(dw*.5-.021),1.214,.157,.051,2.184,.087,tin);
    if(code==='K062'){
      print(D,'臭豆腐副牌',0,2.381,.414,dw,.272,'#ae1f1c',title('长沙臭豆腐','#fdd64c','SimHei',.548),106,false);
    }
    if([49,50,59,61,62].includes(n))diamond(D,0,1.588,.185,n===59?.119:.374);
    if([51,53].includes(n))diamond(art,-.072,1.702,.185,.297);
    if(code==='K058'){
       print(art,'迁址横幅',0,1.627,.224,W-.047,.354,'#ae251e',title('吉铺搬迁  悦强超市旁  原如意饼店',cream,'SimHei',.575),111,false);
       paper(art,0,1.3)
    }else if([50,59].includes(n))paper(art,-.191,1.654);
    if(n===59)paper(art,-.174,1.401,true);
    if([55,61,62].includes(n))cloth(art,hw-.034,.529);
    if([54,57].includes(n))art.b(0,2.3,.227,W-.12,.051,.121,'#e6e2d6');
 }else{
    if(!['S029','S030','S031','S032','K084','K065','K069','S063'].includes(code))cloth(F,w-.06,.472+(k%3)*.034);
    if(['K063','S034','S061','S063','S018','S029'].includes(code))diamond(F,0,1.718,.183,.401);
    if(code==='S018')for(let a of [-1,1])F.b(a*.54,1.762,.194,.11,.721,.022,'#9f2223');
    if(['K066','K067','K071'].includes(code))paper(F,-w*.431,1.734,k%2);
    if(code==='K063'||code==='S019'){
       const side=code==='K063'?-1:1;
       const A=F.sub(w*side/2,-d/2,side*PI/2);
       fascia(A,d,code,paint);
       print(A,'端面线绘'+k,0,1.724,.058,d-.023,1.618,ink,hatchInk(k,false),203,false);
       print(A,'端部彩绘'+k,0,.538,.058,d-.023,.744,ink,frieze(k),129,false);
       if(side<0){diamond(A,0,1.81,.068,.396);cloth(A,d,.451)}
       else print(A,'早餐短字',0,2.319,.072,d-.274,.308,'#d3cbc1',title('中国传统美食',ink,'KaiTi',.643),82,false)
    }
 }
}
export function rearSkin(F,w,d,i){
 // The only evidence for the reverse is a continuous drab rear plane
 // and the top trim. Do not model eleven unrelated serving shutters.
 F.b(0,1.371,-d/2,w,2.443,d,'#5b5852');
 F.b(0,2.576,-d/2,w,.114,d+.041,'#7c776a');
 F.b(0,2.489,.054,w,.091,.112,'#444342');
 F.b(0,.196,.036,w,.051,.073,'#4b4540');
 for(let k=0;k<5;k++){
    F.b((k-2)*w*.2,1.346,.013,w*.2-.01,2.239,.033,['#888783','#838483','#777777','#858784'][(i+k)%4]);
    F.b((k-2.5)*w*.2,1.346,.039,.023,2.227,.052,'#606363')
 }
 if(!(i%3))cable(F,[-w*.493,2.453,.069],[w*.495,2.472,.103],.13,.014,graphite,7)
}
