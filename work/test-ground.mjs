// North of the eastern approach. The campus works reports establish the
// slab, the luminaires and the wall. The enclosure is an area-based estimate.
import {PI,group,texture,instances} from './mesh.mjs';
import {frame,sides,seeded} from './site-kit.mjs';
import cmab from './geo/cmab.json' with {type:'json'};
const post='#a5aeb2',hot='#fff0c7';
function slabFinish(){
 const R=seeded(18917);
 return texture('试验场 · 素混凝土',1024,1024,(g,w,h)=>{
   function fill(x,y,d,b,c){g.fillStyle=c;g.fillRect(x,y,d,b)}
   fill(0,0,w,h,'#c3beba');
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
     let x=i*256,y=j*256;
     fill(x,y,256,256,R()<.5?'#7a614b12':'#fffcf312');
     for(let m=0;m<199;m++)fill(x,y+R()*256,256,1+R()*1.31,m%2?'#1e120506':'#fff8e90b');
     fill(x,y,1.2,256,'#574c4683');fill(x+1,y,1.4,256,'#f4f4ee99');
     fill(x,y,256,1.4,'#796e63a8')
   }
   for(let j=0;j<191;j++){
     const x=R()*w,y=R()*h,r=4+R()*61;
     let grad=g.createRadialGradient(x,y,0,x,y,r);
     grad.addColorStop(0,j%3===0?'#ae693830':j%3===1?'#978d772c':'#f7f7e740');
     grad.addColorStop(1,'#77725900');fill(x-r,y-r,r*2,r*2,grad);
   }
   for(let j=0;j<135000;j++)fill(R()*w,R()*h,R()+.4,R()+.4,j%3?'#ffffff34':'#2c231c33')
 })
}
function lights(F){
 F.disc(0,.44,0,.41,.526,.789,'#908e86',12);
 F.disc(0,8.46,0,.092,.197,15.916,post,10);
 F.disc(0,.924,0,.328,.37,.218,'#7d8586',10);
 for(let i=-1;i<=1;i++){
   F.b(0,16.661+i*.632,0,2.413,.106,.127,'#546165');
   for(let j=-1;j<=1;j++){
     const u=j*.873,v=16.716+i*.632;
     F.b(u,v,.158,.427,.352,.359,'#42505b');
     F.b(u,v,.358,.478,.412,.089,'#748182');
     F.b(u,v,.415,.404,.339,.067,hot)
   }
 }
 F.block(0,0,.753,.753)
}
function wall(F,d){
 const n=Math.ceil(d/3.28);
 F.block(0,0,d,.205);
 F.b(0,.224,0,d,.412,.291,'#888377');
 F.b(0,1.214,0,d,1.816,.158,'#d1cac0');
 F.b(0,2.134,0,d+.008,.142,.227,'#dcd7cf');
 for(let i=0;i<=n;i++){
   const u=(i/n-.5)*d;
   F.b(u,1.211,0,.187,2.084,.251,'#e0ded4');
   if(i===n)break;
   F.b(u+.5*d/n,1.289,0,d/n-.394,1.196,.174,'#b2aba1')
 }
}
function factory(blocks){
 group('试验场／北侧厂房沿街面');
 // CMAB 2844 overlaps a mapped service lane. Retain only the near strip
 // facing the pad and end the roof before the lane. Do not add the whole
 // detection again if a subsequent district import resolves the conflict.
 const q=cmab.records.find(v=>v.id===2844);
 const [x,z]=q.p[3],[x2,z2]=q.p[5],w=Math.hypot(x2-x,z2-z),d=13.48,h=10.342;
 if(blocks.some(v=>v.p.some(([u,v])=>Math.abs(u-x)<.21&&Math.abs(v-z)<.21)))return;
 const G=frame((x+x2)*.5,(z+z2)*.5,Math.atan2(z-z2,x2-x));
 const blue='#448bc2',deep='#2161a4',cap='#8bb2c6',red='#763039';
 G.b(0,h*.5,-d/2,w,h,d,blue);
 G.b(0,.469,-d/2,w+.17,.954,d+.17,'#807774');
 G.b(0,h+.13,-d/2,w+.663,.312,d+.674,deep);
 G.b(0,h+.312,-d/2,w+.432,.163,d+.436,cap);
 for(let j=-10;j<=10;j++){
    let u=j*(w/21);
    if(j>=-2&&j<=5)continue;
    if(Math.abs(j)%4===0){
       for(let i of sides)G.b(u+i*1.217,h*.53,.094,2.467,h*.936,.17,i>0?'#e2e6e1':deep)
    }else{
       G.plane(u,1.839,.114,4.064,1.946,'银边窗','#fff',3);
       if(j%2===1||j%2===-1)G.plane(u,7.693,.112,3.616,1.539,'银边窗','#cce3ea',3)
    }
    G.b(u-2.653,h*.512,.147,.121,h-.268,.195,'#3975a0')
 }
 for(let k=0;k<3;k++){
   const x=2.167+k*9.559;
   G.b(x,4.739,1.116,9.571,9.492,2.113,red);
   for(let r=0;r<2;r++){
     G.plane(x,2.168+r*4.079,2.244,5.334,r?1.417:2.139,'银边窗','#fdf3ea',3);
     G.b(x,1.021+r*4.42,2.321,5.478,.13,.352,'#cdc7bd')
   }
 }
 G.b(11.739,9.496,1.117,28.917,.169,2.308,'#5d3135');
 G.b(-8.237,4.421,.283,10.85,8.276,.194,'#212933');
 G.b(-8.237,8.748,1.097,11.691,.267,2.127,'#405264');
 for(let k of sides)G.b(-8.237+k*5.508,4.309,2.053,.127,8.652,.166,post)
}
export function testGround(data,block,blocks){
 const F=frame(0,0,0,block);
 const a=815,b=994,m=-615,n=-502;
 group('试验场／混凝土分仓与围墙');
 const tex=slabFinish();
 F.paving((a+b)/2,(n+m)/2,b-a,n-m,.118,'#fff',tex,22.37);
 for(let i of sides){
   F.paving((a+b)/2,(m+n+i*(n-m-2.22))/2,b-a,2.231,.127,'#dfd9d2','人行道 · 透水砖',4.872);
   F.paving((a+b+i*(b-a-2.184))/2,(m+n)/2,2.194,n-m-4.46,.128,'#dfd9d2','人行道 · 透水砖',4.872);
 }
 wall(F.sub((a+b)/2,m),b-a);
 wall(F.sub(a,(m+n)/2,PI/2),n-m);
 for(const [l,r] of [[a,889.9],[902.1,b]])wall(F.sub((l+r)/2,n),r-l);
 for(const [l,r] of [[m,-546],[-536,n]])wall(F.sub(b,(l+r)/2,PI/2),r-l);
 for(const x of [832,907,984])for(const s of sides)lights(F.sub(x,s>0?m+1.112:n-1.112,s>0?0:PI));
 // Retain a wide pedestrian connection to the two existing exterior roads.
 for(const [p,w] of [[[[896,-487],[896,-541],[896,-598]],9.8],[[[1006,-541],[896,-541],[837,-541]],7.93]]){
   data.walks.push({kind:'试车场通道',p,w,estimated:true});
 }
 F.paving(896,-495.732,10.365,17.518,.139,'#f5f1ef',tex,22.37);
 F.paving(999.741,-541,16.586,8.512,.14,'#f5f1ef',tex,22.37);
 for(let i=instances.length-1;i>=0;i--){
   const [name,x,,z]=instances[i];
   if(!/^proto_(tree|bush|lamp)/.test(name))continue;
   if(x>a-4&&x<b+4&&z>m-5&&z<n+4||x>902&&x<1024&&z>-636&&z<-611||
      Math.abs(x-896)<7.5&&z>-502&&z<-485||
      Math.abs(z+541)<6.44&&x>b&&x<1007)instances.splice(i,1)
 }
 factory(blocks)
}
