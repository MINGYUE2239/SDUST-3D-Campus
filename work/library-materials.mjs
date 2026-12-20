// The library is centred 433 m north of the gate, as in landmarks.mjs.
// UVs use material units, so grain stays at the same scale across panels.
import {texture,face} from './mesh.mjs';
const at=points=>points.map(([x,y,z])=>[x,y,z-433]);
const slab='图书信息中心 · 火烧花岗岩';
const ashlar='图书信息中心 · 砂岩';
const title='标识_图书馆_铜';
const ticker='标识_书香弥漫四周_灯箱';
const unit=[[0,1],[1,1],[1,0],[0,0]];
export function libraryFinishes(){
  let seed=250421;
  const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  for(const kind of [slab,ashlar]){
    texture(kind,384,384,(ctx,w,h)=>{
      const im=ctx.createImageData(w,h),p=im.data;
      const stone=kind===slab;
      const wave=2*Math.PI/w;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++) {
        const i=4*(y*w+x),a=x*wave,b=y*wave;
        const striation=Math.sin(4*b+.67*Math.sin(2*a)+.18*Math.sin(7*a));
        const band=2.5*striation+1.3*Math.sin(21*b+.65*Math.cos(a*3));
        const fleck=r();
        const value=stone ? 221+23*(r()+r()-1)+(fleck<.065?-55:fleck>.87?24:0) :
             242+12*(r()+r()-1)+band-(fleck<.013?33:0);
        p[i]=p[i+1]=p[i+2]=Math.min(255,value);
        p[i+3]=255;
      }
      ctx.putImageData(im,0,0);
    });
  }
  texture(title,2048,456,(g,w,h)=>{
    g.textAlign='center';g.textBaseline='middle';g.font='bold 380px "STXingkai","STKaiti","KaiTi","Microsoft YaHei"';
    const brush=g.createLinearGradient(0,40,50,410);
    for(const [q,c] of [[0,'#dc926d'],[.26,'#fff2de'],[.45,'#d98663'],[.52,'#ffd7af'],[.74,'#eda783'],[1,'#c46d48']])brush.addColorStop(q,c);
    for(let i=0;i<3;i++){
      const x=w*(.5+(i-1)*.327),s='图书馆'[i];
      for(let k=12;k>=0;k--){
        g.fillStyle=k>4?'#7e412d':k?'#ffc2a6':brush;
        g.fillText(s,x+k*.55,h*.494+k,392);
      }
    }
  },true);
  texture(ticker,2016,148,(g,w,h)=>{
    g.fillStyle='#25292f';g.fillRect(0,0,w,h);
    g.textAlign='center';g.textBaseline='middle';g.font='bold 100px "Microsoft YaHei","SimHei"';
    g.fillStyle='#ff6254';
    const copy='书香弥漫四周，静候你来遨游';
    [...copy].forEach((s,i)=>g.fillText(s,w/2+(i-6)*133,h*.48));
    g.fillStyle='rgba(14,20,25,.34)';
    for(let i=0;i<h;i+=6)g.fillRect(0,i,w,1.35);
    for(let i=0;i<w;i+=6)g.fillRect(i,0,1.35,h);
  });
  function print(tex,x,y,z,w,h,col='#ffffff',uv=unit,shades=null){
    face(at([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]]),col,tex,uv,false,shades);
  }
  function wall(x,y,z,w,h,c,stone=false){
    const a=stone?.64:.86;
    print(stone?slab:ashlar,x,y,z,w,h,c,[
      [x*a,y*a],[x*a+w*a,y*a],[x*a+w*a,y*a+h*a],[x*a,y*a+h*a]
    ],stone?[1,1,.84,.84]:[.97,.97,1,1]);
  }
  function tread(x,z,y,w,d,c){
    const p=at([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]]);
    face(p,c,slab,p.map(([u,,v])=>[u*.64,v*.64]),false,[1,1,.88,.88]);
  }
  return {wall,tread,
    rooflight(x,z){
      const y=17.52,r=19.14,w=5.04,d=3.53,j=1.09;
      const a=[x-w,y,z+d],b=[x+w,y,z+d],c=[x+w,y,z-d],e=[x-w,y,z-d];
      const u=[x-w+j,r,z+d],v=[x+w-j,r,z+d],m=[x+w-j,r,z-d],n=[x-w+j,r,z-d];
      face(at([a,b,v,u]),'#809ca6');face(at([b,c,m,v]),'#88aab6');
      face(at([c,e,n,m]),'#698795');face(at([e,a,u,n]),'#88aab6');
      face(at([u,v,m,n]),'#9cbac5');
    },
    signs(){
       print(title,0,17.32,35.612,11.39,2.36);
       print(ticker,0,10.913,31.708,11.18,.815);
    }
  };
}
