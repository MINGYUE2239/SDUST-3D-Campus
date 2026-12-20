import {texture,rand,choose,PI} from './mesh.mjs';
export function paints(){
  function window(name,clay,trim,style){
    texture(name,512,512,(g,w,h)=>{
      function fill(x,y,W,H,c){g.fillStyle=c;g.fillRect(x,y,W,H)}
      fill(0,0,w,h,clay);for(let j=0;j<32;j++)for(let i=-1;i<10;i++){
        fill(i*60+(j%2)*30,j*16,59,15,'rgba(57,26,19,'+(rand()*.075)+')')
      }
      fill(0,0,w,12,trim);fill(0,12,w,8,'#0002');
      if(style===2){fill(0,0,53,h,trim);fill(455,0,57,h,trim);fill(52,0,8,h,'#3322213a')}
      const x=style===1?54:82, y=74,W=w-2*x,H=style===3?335:273;
      fill(x-14,y-14,W+28,H+33,'#582f2840'); fill(x-8,y-8,W+16,H+16,trim);
      let gr=g.createLinearGradient(x,y,x,y+H);gr.addColorStop(0,'#37515c');gr.addColorStop(.27,'#7995a0');gr.addColorStop(.84,'#446272');gr.addColorStop(1,'#344d5b');
      fill(x,y,W,H,gr);fill(x,y,W,23,'#10253150');fill(x,y,12,H,'#17243040');
      fill(x+W*.63,y,W*.37,H,'#e0efef22');fill(x+W*.05,y+H*.28,W*.13,H*.7,'#dee5d930');
      for(let i=1;i<3;i++)fill(x+W*i/3-4,y,8,H,'#d2d5cc');fill(x,y+H*.29,W,8,'#e8e8dc');
      fill(x-17,y+H+8,W+34,12,'#e7dfcc');fill(x-17,y+H+20,W+34,8,'#45241952');
      if(style===3){
        fill(22,359,468,110,'#777e7f59');fill(0,459,w,36,trim);fill(0,351,w,11,'#384b50');
        for(let i=0;i<=16;i++)fill(i*32,356,5,107,'#516065');
      }else if(style===1){fill(0,443,w,36,trim);fill(0,479,w,12,'#41291840')}
    })
  }
  window('红砖窗格','#b76951','#f1e7d3',0);window('浅色横窗','#e3d7bd','#faf3de',1);
  window('砖红竖窗','#b45545','#f3e5d2',2);window('宿舍阳台','#d28868','#f9ecda',3);
  window('银灰窗格','#c4c9c4','#e9eae2',2);
  texture('石板',512,512,(g,w,h)=>{
    g.fillStyle='#b9b5aa';g.fillRect(0,0,w,h);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      g.fillStyle=choose(['#eae6dc','#e6e1d8','#e3ddd3','#eee9dd','#e6e3da']);
      g.fillRect(i*64+1,j*64+1,62.4,62.4);
    }
  });
  texture('草甸',256,256,(g,w,h)=>{
    g.fillStyle='#f0f3e5';g.fillRect(0,0,w,h);
    for(let i=0;i<14000;i++){
      g.fillStyle=choose(['#8b935928','#6576382b','#f6f1bd65','#cad58f47','#aebe8036']);
      g.fillRect(rand()*w,rand()*h,rand()*3+.7,rand()*5+.8)
    }
  });
  texture('湖水',512,512,(g,w,h)=>{
    let grd=g.createLinearGradient(0,0,w,0);grd.addColorStop(0,'#476c68');grd.addColorStop(.5,'#486766');grd.addColorStop(1,'#476c68');
    g.fillStyle=grd;g.fillRect(0,0,w,h);
    for(let i=0;i<1150;i++){g.fillStyle=choose(['#fffedb10','#203b420c','#d6e6e912','#49636012']);g.fillRect(rand()*w,rand()*h,rand()*25+3,rand()*2+.6)}
  })
}
