import {box,cyl,poly,circle,group,rand,choose,rock,rod,rect,sign,PI,sin,cos,instantiate,face,line,inside,hypot} from './mesh.mjs';
export function details(data,block){
 group('景观／水岸与廊桥');
 const water=data.waters.filter(q=>[510567707,18092783,18581966].includes(q.id));
 for(let q of water){
   for(let i=0;i<q.p.length;i++){
    let [a,b]=q.p[i],[c,d]=q.p[(i+1)%q.p.length],len=hypot(c-a,d-b);
    if(len<9)continue;
    for(let j=0;j<len/14;j++){
      let u=rand(),x=a+u*(c-a),z=b+u*(d-b);
      if(hypot(x+238,z+649)<14||hypot(x-551,z+405)<14||x>532&&x<574)continue;
      if(rand()>.43){
       for(let k=0;k<4;k++)rock(x+rand()*3,.18,z+rand()*1.4,.56+rand()*.55,.32+rand()*.46,.57+rand()*.52,choose(['#a0a596','#b7b4a5','#929682','#cebd9e']),.31);
      }
      for(let k=0;k<11;k++){
       const u=x+rand()*5-2,v=z+rand()*4-2,h=.47+rand()*.74;
       rod([u,.03,v],[u+rand()*.44-.22,h,v+rand()*.3],.052,choose(['#8caa45','#98ae4c','#a8b451','#b5be58']),3,.018)
      }
    }
   }
 }
 for(let s of [-1,1]){
   for(let i=0;i<18;i++){
     let x=-237+s*(11+i*2.05),z=-648+Math.max(0,Math.abs(x+238)-10)*.078;
     if(inside(x,z,water[0].p))continue;
     if(i%2===0)box(x,.52,z,.23,1.01,.23,'#887358');
     for(let y of [.38,.91])box(x,y,z,2.12,.09,.105,'#9e7951',-s*.077)
   }
 }
 for(let i=0;i<38;i++)rect(-237+(i-18.5)*.54,-650.3,.523,5.75,.167,i%3?'#b78e62':'#bd9970');
 for(let s of [-1,1]){
  const x=-237+10.25*s;
  for(let i=0;i<3;i++)box(x,.58,-647.56-i*2.7,.26,1.19,.26,'#7d644a');
  for(let y of [.56,1.09])box(x,y,-650.3,.13,.11,5.56,'#8a6c4c');
 }
 box(-237,1.32,-653,20.78,.12,.19,'#8c7055');
 for(let i=0;i<11;i++)box(-247+i*2, .67,-653,.18,1.33,.18,'#957659');
 for(let i=0;i<40;i++){
   let x=-237+rand()*76-39,z=-654-rand()*24;
   if(!inside(x,z,water[0].p))continue;
   for(let j=0;j<5;j++)poly(circle(x+rand()*2.7,.1+z+rand()*1.95,.19+rand()*.41,8),.07+rand()*.025,choose(['#73a45e','#91b95a','#98b85c']));
 }
 for(let [x,z] of [[-264,-655],[-211,-647],[-301,-699],[459,-433],[586,-391],[635,-403],[-294,-751],[-188,-715]]){
   instantiate('proto_treeWillow',x,0,z,1.02,rand()*2*PI,1+rand()*.17);
 }
 function gardenSign(x,z,name,subtitle,a=0){
  const u=sin(a),v=cos(a);
  box(x,.42,z,4.2,.84,1.04,'#a89f8a',a);
  box(x,1.37,z,3.9,1.34,.72,'#b9ac93',a);
  box(x,2.11,z,4.27,.16,.98,'#cec4ac',a);
  sign(name,x+u*.39,1.55,z+v*.39,3.5,.91,'#7b3026','transparent',a);
  sign(subtitle,x+u*.392,1.03,z+v*.392,2.9,.26,'#3d5346','transparent',a);
  for(let j=0;j<6;j++)instantiate('proto_bush'+(j%4),x+(j-2.5)*.85,.02,z+.8,.44+rand()*.23,rand()*PI);
  block(x,z,4.05,.95,a)
 }
 gardenSign(-250,-645,'砚 湖','YAN LAKE',.22);gardenSign(562,-398,'若 水 园','RUOSHUI GARDEN',-.21);
 gardenSign(28,-201,'泰 山 广 场','TAISHAN SQUARE',-.31);
 for(let q of [-1,1]){
  for(let i=0;i<12;i++){
    let x=q*(10+i*3.6),z=-215;
    if(i%2===0)box(x,.56,z,.34,1.13,.36,'#d1c4ad');
    box(x,.83,z,3.69,.16,.18,'#ddceb7');
    box(x,.36,z,3.69,.13,.18,'#d1c8b3');
  }
 }
 group('景观／若水园廊架');
 for(let [x,z] of [[501,-408],[598,-395]]){
  for(let i=-4;i<=4;i++){
    for(let k of [-1,1])box(x+i*3,1.77,z+k*1.55,.23,3.54,.23,'#8a4a32');
    for(let j=0;j<3;j++)box(x+i*3+j*.85,3.69,z,.16,.27,4.9,'#98563d')
  }
  for(let s of [-1,1]){
    box(x+.8,3.39,z+s*1.6,28,.33,.24,'#733724');
    box(x,.48,z+s*1.27,23.6,.28,.49,'#b89769')
  }
  rect(x,z,27,4.6,.122,'#e6d5b8','石板',6)
 }
 group('校园设施／北门');
 for(let s of [-1,1]){
  box(s*18,4.2,-904,4,8.4,4,'#b96c55');box(s*18,8.43,-904,4.66,.32,4.6,'#ebdfc8');
  block(s*18,-904,4,4);
  box(s*26,1.6,-903,11,3.2,5,'#a65e48');box(s*26,3.28,-903,12,.32,5.8,'#e7d6bd');
  box(s*26,1.65,-900.45,9.9,1.72,.21,'#5b7a88');
  for(let i=0;i<6;i++)box(s*26+(i-2.5)*1.62,1.66,-900.25,.16,1.77,.16,'#ede9de')
 }
 box(0,7.15,-904,33.3,2.21,3.66,'#bf806b');box(0,8.37,-904,34.4,.28,3.94,'#f7ead3');
 sign('山东科技大学',0,7.12,-902.06,12.8,1.94,'#f8db86');sign('山东科技大学',0,7.12,-905.93,12.8,1.94,'#f8db86','transparent',PI);
 group('校园设施／导向牌');
 for(const [x,z,name,alt,a] of [[-13,-29,'泰山广场  ↑','←  行政楼',.18],[13,-180,'图书馆  ↑','教学楼 J3  →',-.23],[-19,-341,'图书信息中心  ↑','←  砚湖',.15],[17,-532,'学苑餐厅  ↑','风雨操场  →',-.21],[-257,-636,'砚湖  ↑','←  学者餐厅',.17],[234,-555,'风雨操场  ↑','若水园  →',-.31]]){
  let u=sin(a),v=cos(a);
  box(x,1.58,z,.18,3.16,.18,'#244c45',a);
  for(let k=0;k<2;k++){
    box(x,2.8-k*.56,z,3.06,.53,.16,'#265750',a);
    sign(k?alt:name,x+.096*u,2.8-k*.56,z+.096*v,2.87,.44,'#fffde4','transparent',a)
  }
  cyl(x,.21,z,.24,.34,.42,'#c8bda8',8)
 }
}
