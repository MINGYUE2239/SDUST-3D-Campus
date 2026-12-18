import {box,group,glass,rod,cos,sin,PI,sign,cyl,poly,rect,line,texture,face,circle} from './mesh.mjs';
export function administration(block){
  const brick='#984839',red='#9e4a38',cap='#e7e4da',stone='#d6d4c9',warm='#b5b3a9',frame='#dcd9ce',dark='#344148';
  group('行政楼／南侧办公主楼');
  const cx=-140,cz=-52.6;
  const glazing=['#2b424e','#375467','#526a79','#42606e','#2e4854'];
  let r=2371;const R=()=>((r=(Math.imul(1664525,r)+1013904223)>>>0)/4294967296);
  rect(-132,-38,81,35,.03,'#d5d0c7','石板',11);
  for(let s of [-1,1]){
    for(let j=0;j<8;j++){
      const x=-135+j*4.4;rect(x,-31+6*s,.125,5.15,.075,'#efeee2');
    }
  }
  box(cx,4.72,cz,65,9.45,19.65,stone);
  block(cx,cz,65,19.65);
  for(let s of [-1,1]){
   for(let j=0;j<2;j++){
    glass(cx,2.6+j*4.2,cz+s*9.98,62,3.25,.46,'#354f5e');
    box(cx,4.3+j*4.25,cz+s*10.21,63.8,.59,.78,cap);
    for(let i=-15;i<=15;i++)box(cx+i*2,2.55+j*4.2,cz+s*10.24,.092,3.65,.1,frame)
   }
   for(let j=-7;j<=7;j++)box(cx+j*4.5,4.53,cz+s*10.43,.75,9.06,1.06,cap);
   box(cx,9.11,cz+s*10.12,67,1.31,2.28,cap);
  }
  const X=-139,Z=-52;
  box(X,28.22,Z,47.9,37.05,17.22,brick);
  block(X,Z,48,17.22);
  for(let s of [-1,1]){
    for(let j=0;j<9;j++){
      let y=11.71+j*4.07;
      box(X,y-1.27,Z+8.73*s,48.1,.34,.51,'#753f36');
      box(X,y-1.46,Z+8.98*s,47.99,.13,.23,'#c9c7be');
      for(let i=-6;i<=6;i++){
        let x=X+i*3.54;
        glass(x,y,Z+s*8.72,2.97,2.34,.3,glazing[Math.floor(R()*5)]);
        box(x,y+.59,Z+s*8.91,3,.077,.085,frame);
        for(let k=0;k<3;k++)box(x-1.42+k*1.42,y,Z+s*8.94,.075,2.38,.105,frame);
        if(R()>.63)box(x-.7,y+.21,Z+s*8.89,1.27,1.6,.03,'#839498');
      }
    }
    for(let k=0;k<14;k++){
      let x=X+(k-6.5)*3.54;
      box(x,28.12,Z+s*8.8,.52,37.08,.73,red);
      box(x,28.12,Z+s*9.25,.143,37.1,.17,frame)
    }
    box(X,46.88,Z+s*8.82,49,.41,1.23,stone);
  }
  group('行政楼／弧形玻璃转角与塔冠');
  for(let j=0;j<9;j++){
    let y=11.76+j*4.07;
    for(let k=0;k<9;k++){
      const a=PI*(k+.5)/9;
      let x=-115+5.1*sin(a),z=-49.09+5.1*cos(a);
      glass(x,y,z,1.83,3.59,.3,glazing[Math.floor(R()*4)],a);
      box(x,y-1.71,z,1.94,.48,.82,stone,a);
      box(x,y+.85,z,1.83,.13,.4,'#bcc6c6',a);
      box(x+.9*cos(a),y,z-.9*sin(a),.094,3.68,.37,frame,a);
    }
  }
  for(let x of [-113.6,-109.1]){
    box(x,28.86,-56.2,3.99,38.28,11,red);
    for(let j=0;j<10;j++)box(x,10.22+j*4.06,-56.2,4.14,.21,11.17,cap);
    box(x,47.91,-56.2,4.2,.21,11.15,cap);
  }
  box(-111.46,28.61,-56.3,.66,38.5,10.23,'#34383c');
  // Perforated brick screen. Build the reveals as well as both exterior faces.
  const ring=(s,t,R)=>[-111.36+s*4.28,50.27+R*sin(t),-56.24+R*cos(t)];
  const edge=(s,t)=>ring(s,t,2.3/Math.max(Math.abs(cos(t)),Math.abs(sin(t))));
  for(let i=0;i<48;i++){
    const a=i*PI/24,b=a+PI/24;
    for(const s of [-1,1]){
      face([ring(s,a,1.36),ring(s,b,1.36),edge(s,b),edge(s,a)],red,null,null,s<0);
    }
    face([ring(1,a,1.36),ring(-1,a,1.36),ring(-1,b,1.36),ring(1,b,1.36)],'#773f34')
  }
  for(const s of [-1,1])box(-111.36,50.27,-56.24+s*3.95,8.56,4.6,3.3,red);
  box(-111.36,52.73,-56.24,8.93,.36,11.49,cap);
  box(-140,47.21,-52,48.9,.4,18.6,stone);box(-140,47.49,-52,47.3,.22,17,'#969b99');
  box(-138,48.55,-55,30.5,2,7.6,'#a55440');
  for(let i=0;i<12;i++)box(-153+i*2.7,49.74,-51,.21,.88,9,frame);
  box(-138,50.29,-51,32.7,.31,9.6,stone);
  cyl(-154,51,-51,.042,.13,8.2,'#7c898c',9);
  group('行政楼／西翼与接待厅');
  const pod=(x,z,r,a0,a1)=>{
    let n=20,k=(a1-a0)/n,w=2*r*Math.tan(k*.5),p=[];
    for(let i=0;i<=n;i++){
      let a=a0+i*k;p.push([x+r*sin(a),z+r*cos(a)]);
      if(i===n)break;
      a+=k/2;const u=x+sin(a)*r,v=z+cos(a)*r;
      for(let j=0;j<2;j++)glass(u,2.25+j*4.31,v,w+.1,3.62,.3,'#435d66',a);
      for(let h of [.29,4.37,8.61])box(u,h,v,w+.27,h>8?.91:.73,.91,cap,a);
      box(u+w*.48*cos(a),4.26,v-w*.48*sin(a),.1,8.7,.38,frame,a)
    }
    poly(p,8.97,stone);line(p,.7,9.08,cap)
  };
  pod(-108,-52,10,-.06,PI+.06);pod(-167,-15.5,11.45,-PI*.51,PI*.51);
  block(-167,-14.8,20.5,19.7);block(-105,-52,12,16.8);
  box(-170.46,4.58,-32,13.8,9.16,30,stone);block(-170.46,-32,13.8,30);
  for(let s of [-1,1]){
    glass(-170.46+s*7.0,4.42,-32,.31,7.86,27,'#3c5661');
    for(let j=0;j<12;j++)box(-170.46+s*7.27,4.6,-45+2.51*j,.36,9.1,.33,cap)
  }
  box(-140,6.9,-39,18,.31,7.5,'#657e89');
  for(let i=-4;i<=4;i++)box(-140+i*2,7.15,-39,.18,.18,7.8,frame);
  for(let s of [-1,1]){
    box(-140+s*8.74,3.37,-35.7,.48,6.74,.45,stone);
    block(-140+s*8.74,-35.7,.48,.45);
  }
  for(let i=0;i<5;i++)box(-140,.08*i+.08,-32.55-i*.4,16,.16*(i+1),.6,'#b1b0a9');
  sign('行 政 楼',-140,8.98,-40.9,6.3,1.27,'#784638');
}
