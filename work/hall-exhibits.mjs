// The pictures inside frames are crops of this project's own campus.
// The real people, slides, films and protected posters are not reproduced.
import {loadImage} from '@napi-rs/canvas';
import {readFileSync as read} from 'node:fs';
import {art} from './hall-prints.mjs';
import {box,quad,print,wood,metal,frame,white,lamp,pane,flat,sides} from './hall-kit.mjs';
const views=await loadImage(read(new URL('./geo/exhibit-views.jpg',import.meta.url)));
function photo(g,i,x,y,w,h,c=.5){
  const k=i%16,r=Math.min(384/w,216/h);
  g.drawImage(views,k%4*384+(384-w*r)*c,Math.floor(k/4)*216+(216-h*r)/2,w*r,h*r,x,y,w,h)
}
function wash(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
export function galleryArt(){
  // A changing exhibition sheet seen from the service counter. Original
  // geometric lettering replaces the event-specific artwork and captions.
  art('court-poster',616,484,(g,w,h)=>{
    wash(g,'#f3eeee',0,0,w,h);
    g.save();g.beginPath();g.rect(15,41,w-30,h-79);g.clip();
    for(let i=18;i>=0;i--){
      g.save();g.translate(284-i*1.36,232-i*1.13);
      g.transform(1+i*.012,.09-i*.004,-.028,1,0,0);
      g.font='1000 152px Arial';g.textAlign='center';
      for(let [j,s] of ['DES','IGN','ART'].entries()){
        g.fillStyle=['#f1944f','#b24267','#cf7dab','#c894cd','#f3ab6a','#f4bc79'][Math.floor((i+2*j)/2)%6];
        g.globalAlpha=.52;
        g.fillText(s,15+18*j,(j-1)*131+63,521);
        g.globalAlpha=.71;
        g.lineWidth=1.18;g.strokeStyle=['#b63168','#a94894','#f5a44d'][(i+j)%3];
        g.strokeText(s,15+18*j,(j-1)*131+63,521)
      }
      g.restore()
    }
    g.restore();
    g.fillStyle='#48343f';g.font='bold 17px Arial';g.fillText('SDUST',19,28);
    g.font='13px Arial';g.fillText('ART  /  DESIGN',w-128,h-15);
  });
  // Two sizes of LCD and a row of narrower, printed exhibition pieces.
  for(let i=0;i<16;i++){
    art('campus'+i,273,154,(g,w,h)=>{
      photo(g,i,0,0,w,h);
      if(i===6){
        // Red pennant at the flag plaza. Tie the fabric to the pole.
        wash(g,'#b8b4b0',80,8,2,146);
        g.beginPath();g.moveTo(82,12);g.bezierCurveTo(145,12,137,34,188,24);
        g.lineTo(187,85);g.bezierCurveTo(147,92,141,74,82,76);g.closePath();
        g.fillStyle='#ab1c2e';g.fill()
      }
      if([1,2,3,4,5,7].includes(i)){
        wash(g,'#24283e99',0,0,w,h);
        const v=g.createLinearGradient(0,0,w,0);
        for(let [x,s] of [[0,'90'],[.5,'3f'],[1,'80']])v.addColorStop(x,'#a29faa'+s);
        wash(g,v,0,0,w,h);wash(g,'#dfdbdacc',61,3,151,148);
        photo(g,i,68,12,137,125);wash(g,i===5?'#9488a055':'#47446063',68,12,137,125);
      }
      wash(g,i===7?'#52405255':'#10133339',0,0,w,h);
      const r=g.createLinearGradient(w,0,0,h);
      for(const [a,b] of [[0,0],[.42,.02],[.48,.18],[.59,.03],[1,.08]])r.addColorStop(a,'rgba(223,231,246,'+b+')');
      wash(g,r,0,0,w,h)
    });
    art('album'+i,173,251,(g,w,h)=>{
      const lighten=i%3===0;
      wash(g,'#eee9e4',0,0,w,h);
      if(i>=12)photo(g,i,6,7,w-12,h-14);
      else if(i>=6)photo(g,i,4,5,w-8,218,.266+.118*(i%4));
      else{
        photo(g,i,5,12,w-10,h-32);wash(g,'#c2bfc678',4,12,w-8,h-32);
        photo(g,i,5,65,w-10,109);
        for(let j=0;j<4;j++)wash(g,'#42303188',25,199+j*5,j===3?95:122,1)
      }
      if(i>5&&i<12){
        wash(g,lighten?'#d0b09655':'#52687b38',0,0,w,h);
        g.font='bold 12px Arial';g.fillStyle='#333540';g.textAlign='center';g.fillText('S D U S T     /     '+String(i-5).padStart(2,'0'),w/2,h-9)
      }
    })
  }
  art('projector',448,252,(g,w,h)=>{
    photo(g,5,0,0,w,h);wash(g,'#24394c88',0,0,w,h);
    g.textAlign='center';g.fillStyle='#f8f3eb';g.font='bold 36px KaiTi, "Microsoft YaHei"';g.fillText('山 东 科 技 大 学',w/2,h/2);
    g.font='9px Arial';g.fillText('SHANDONG UNIVERSITY OF SCIENCE AND TECHNOLOGY',w/2,h/2+22)
  });
  art('media-card',198,306,(g,w,h)=>{
    wash(g,'#1c3758',0,0,w,h);
    photo(g,10,0,0,w,h);
    wash(g,'#193054b3',0,0,w,h);
    g.strokeStyle='#bbc5cb';g.lineWidth=1.5;g.textAlign='center';
    g.font='bold 38px Arial';['S D U S T','CINEMA'].forEach((t,i)=>g.strokeText(t,w/2,95+i*38,w-20));
    g.fillStyle='#d5e7f3';g.font='bold 25px "Microsoft YaHei"';g.fillText('视听空间',w/2,179);
    for(let i=0;i<12;i++)for(let j of [0,1])wash(g,'#ece3c5',23+i*13,24+j*250,7,8)
  });
  art('school-band',1896,313,(g,w,h)=>{
    const base='#f4f2ee';
    wash(g,base,0,0,w,h);
    const wave=u=>179-47*Math.sin((u-.499)*Math.PI*2.18)+5*Math.cos(u*Math.PI*8);
    for(let i=0;i<167;i++){
      const x=i*11.5,u=i/167,v=wave(u);
      const top=9+Math.floor(11.6*(.5+.5*Math.cos(i*.41)))+Math.floor(7*Math.sin(i*.18));
      for(let j=0;j<top;j++)wash(g,'#aebed34b',x,v-4-j*5,5,2.4)
    }
    for(const [d,hue] of [[0,'#acc4dd'],[7,'#5c8bc9'],[21,'#245baa'],[34,'#547bc2'],[38,'#d0d9eb'],[42,'#6286bf'],[55,'#2857a7'],[76,'#456db3'],[83,'#b7cbe3'],[93,base]]){
      g.beginPath();g.moveTo(0,h);
      for(let i=0;i<=w;i+=3)g.lineTo(i,Math.min(255,wave(i/w)+d*.75));
      g.lineTo(w,h);g.closePath();g.fillStyle=hue;g.fill()
    }
  })
}
// Small display chassis with a turned front edge, a real gap behind
// the brushed surround, shadow line, picture matte and corner LED.
export function panelPhoto(x,y,z,w,h,id,a=0,lit=false){
  frame(x,z,a,()=>{
    box(0,y,-.061,w-.081,h-.076,.089,'#332a29',metal);
    box(0,y,-.029,w,h,.067,'#744731',wood);
    box(0,y,.008,w-.032,h-.034,.013,'#cbb5a1',metal);
    box(0,y,.017,w-.062,h-.06,.011,'#35323a');
    print(id,0,y,.024,w-.079,h-.077,0,white,lit?lamp:'导视');
    for(let i of sides)box(w*.35*i,y-h*.5-.001,-.003,.016,.007,.026,'#383333');
    if(lit)box(-w*.43,y-h*.5+.013,.015,.019,.004,.005,'#75f5ae',lamp)
  })
}
