import {cos,sin,PI,hypot,box,cyl,rock,face,poly,line,rect,circle,group,rand,choose,rod,sign,inside} from './mesh.mjs';
import {buildLibrary} from './library.js';
import {buildGateAndJ1} from './gate.mjs';
import {glass as libraryGlass} from './mesh.mjs';
import {texture,instantiate} from './mesh.mjs';
export const blocks=[],stairs=[];
export function block(x,z,w,d,a=0){
 const c=cos(a),s=sin(a);
 blocks.push({p:[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c]),holes:[]});
}
export function wall(a,b,y,h,tex,floors,W=3.9){
  const [x,z]=a,[X,Z]=b,w=hypot(x-X,z-Z);if(w<.08)return;
  const u=Math.max(1,Math.round(w/W));
  face([[x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z]],'#ffffff',tex,[[0,floors],[u,floors],[u,0],[0,0]],false,[.72,.72,1,1]);
}
export function landmarks(){
  group('图书信息中心／主楼与裙楼');
  buildLibrary({
    glass:(x,y,z,...p)=>libraryGlass(x,y,z-433,...p),
    rod:(a,b,...p)=>rod([a[0],a[1],a[2]-433],[b[0],b[1],b[2]-433],...p),
    box:(x,y,z,...p)=>box(x,y,z-433,...p),
    cyl:(x,y,z,...p)=>cyl(x,y,z-433,...p),
    sign:(text,x,y,z,...p)=>sign(text,x,y,z-433,...p)
  });
  block(-58,-433,34,77);block(58,-433,34,77);block(0,-436.75,82,72.5);
  block(-25.5,-390,19,13);block(25.5,-390,19,13);
  for(const s of [-1,1])block(14.76*s,-399.8,4.48,5.4);
  for(const s of [-1,1])block(s*15.73,-389.65,.095,14);
  stairs.push([-16,16,-401,-383,4.2,12]);
  group('图书信息中心／前庭');
  rect(0,-431,189,145,.033,'#efeee6','石板',14);
  for(const s of [-1,1]){
    rect(s*50,-486,75,11,.076,'#8caf5f','草甸',12);
  }
  buildGateAndJ1(block);
  group('泰山广场／仪门与花坛');
  for(const s of [-1,1]){
    const x=s*13.5,z=-57;
    for(let i=0;i<3;i++)box(x,.21+i*.37,z,4.6-i*.71,.42,4.6-i*.71,'#d8cebc');
    cyl(x,5.35,z,.76,1.04,8.79,'#e9deca',16);
    for(let i=0;i<11;i++)cyl(x,1.3+i*.79,z,1.065-i*.023,1.08-i*.023,.16,'#cbbda7',16);
    cyl(x,9.9,z,1.42,.92,.61,'#eee5d6');box(x,10.32,z,2.52,.27,2.52,'#e3d9c6');
    rock(x,11.26,z,1.05,1.05,1.05,'#e2d8c6',.02,1);block(x,z,2.8,2.8);
  }
  for(const z of [-98,-168]){
    for(let i=0;i<3;i++)line(circle(0,z,20+i*1.8,72).concat([[20+i*1.8,z]]),.51,.082,'#c8b69e');
  }
  cyl(0,.165,-96,12,12,.32,'#c4b9a2',48);cyl(0,.33,-96,11.45,11.45,.16,'#84a95b',48);
  cyl(0,.45,-96,8,8,.38,'#6e9a4a',48);cyl(0,.63,-96,6.6,6.6,.21,'#be8361',48);
  for(let i=0;i<60;i++){
    const t=PI*i/30;
    instantiate('proto_bush'+(i%3),9.65*cos(t),.35,-96+9.65*sin(t),.926,t,.51);
  }
  for(let i=0;i<480;i++){
    const a=i*2.39996,r=8.94+(i%12)*.127,h=1.05+.088*sin(i*17);
    const u=r*cos(a),v=-96+r*sin(a),c=['#ca5c42','#eba345','#c33241','#dc7464'][Math.floor(a*2)%4];
    for(let j=0;j<4;j++){
      const b=a+j*PI/2;
      face([[u,h-.04,v],[u+.115*cos(b),h+.097,v+.115*sin(b)],[u+.115*cos(b+PI/2),h+.097,v+.115*sin(b+PI/2)]],c);
    }
  }
  cyl(0,.89,-96,2.6,3.2,.66,'#e6dfca',12);cyl(0,10.47,-96,.085,.21,18.95,'#e8e4d8',12);
  block(0,-96,5.4,5.4);
  group('泰山广场／水景与步桥');
  rect(0,-226,13,28,.19,'#d4cdbd','石板',7);
  for(const s of [-1,1]){box(s*6.45,.7,-226,.22,.85,24,'#e4d9c5');for(let j=0;j<=8;j++)box(s*6.45,.8,-238+j*3,.43,1.36,.45,'#eae1d1')}
  for(let j=-4;j<=4;j++)rect(0,-254+j*1.55,9,.71,.117,'#f8f4df');
  group('钟楼广场／钟楼');
  const x=-379,z=-589;
  rect(x,z,28,27,.083,'#ded8cf','石板',8);
  rect(x,z+20,8,17,.0835,'#e3e0d9','石板',7);
  for(let s of [-1,1])rect(x+s*3.78,z+21,.13,15,.084,'#aaa293');
  for(let r of [7.86,8.33,10.94])line(circle(x,z,r,80).concat([[x+r,z]]),.15,.087,'#aaa293');
  for(let i=0;i<3;i++)box(x,.23+i*.4,z,10-i*1.6,.46,10-i*1.6,'#cdbca3');
  box(x,9.58,z,5.5,17.4,5.5,'#b45e49');box(x,18.88,z,6.6,1.28,6.6,'#eedfcb');box(x,21.95,z,6.1,5.09,6.1,'#b8654b');
  for(let s of [-1,1])for(let j of [-1,1])box(x+s*2.65,10,z+j*2.65,.52,18,.52,'#eae0c9');
  texture('钟楼表盘',512,512,g=>{
    g.translate(256,256);
    for(const [r,c] of [[253,'#53433b'],[241,'#c0a265'],[232,'#373534'],[224,'#f4efdf']]){
      g.beginPath();g.fillStyle=c;g.arc(0,0,r,0,PI*2);g.fill();
    }
    g.fillStyle='#2f3331';g.textAlign='center';g.textBaseline='middle';g.font='bold 41px Georgia';
    for(let i=0;i<60;i++){
      g.save();g.rotate(i*PI/30);g.fillRect(i%5?-1.7:-3.5,-216,i%5?3.4:7,i%5?10:19);g.restore();
      if(!(i%5))g.fillText(String(i/5||12),161*sin(i*PI/30),-161*cos(i*PI/30));
    }
    for(const [a,l,w] of [[-PI*.306,121,14],[PI/3,172,9]]){
      g.save();g.rotate(a);g.fillRect(-w*.5,-l,w,l+24);g.restore()
    }
    g.fillStyle='#995232';g.beginPath();g.arc(0,0,12,0,2*PI);g.fill();
  },true);
  for(let k=0;k<4;k++){
    const a=k*PI/2,pt=(u,y,d)=>[x+d*sin(a)+u*cos(a),y,z+d*cos(a)-u*sin(a)];
    face([pt(-2.25,19.73,3.13),pt(2.25,19.73,3.13),pt(2.25,24.23,3.13),pt(-2.25,24.23,3.13)],'#ffffff','钟楼表盘',[[0,1],[1,1],[1,0],[0,0]]);
    box(...pt(0,10.45,2.78),2.22,12.77,.19,'#844136',a);
    for(const s of [-1,1])box(...pt(1.16*s,10.43,2.89),.21,13.36,.37,'#d6ccba',a);
    for(let j=0;j<4;j++){
      box(...pt(0,5.48+j*3.14,2.95),1.44,2.32,.16,'#35424a',a);
      for(let w=0;w<12;w++)box(...pt(0,4.45+j*3.14+w*.186,3.072),1.49,.07,.149,'#7e8384',a)
    }
  }
  box(x,24.62,z,7.1,.51,7.1,'#f1e2ca');cyl(x,26.3,z,.17,5.25,3.2,'#536f71',4);block(x,z,6.1,6.1);
}
