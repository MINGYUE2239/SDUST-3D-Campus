// Walkable sections. The security gates have permanent openings. Heights of
// stairs are fixed by floor levels; the individual treads are photo estimates.
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,label,print} from './hall-kit.mjs';
import {rail,clear,beam} from './hall-shell.mjs';
import {westWell,stairLayout,span} from './hall-section.js';
import {directory} from './hall-prints.mjs';
import {stairReturn} from './hall-west.mjs';
export const liftX=20.18,liftZ=-1.5;
function guard(x,u,h,k,z,glassSides=true){
  if(glassSides){
    face([[x,h+.04,z],[u,k+.04,z],[u,k+1.02,z],[x,h+1.02,z]],'#a8c7c9',pane);
    const num=Math.ceil((u-x)/1.26);
    for(let i=0;i<=num;i++){
      const s=x+(u-x)*i/num,y=h+(k-h)*i/num;
      box(s,y+.54,z,.044,1.064,.043,steel,metal)
    }
    pipe([x,h+1.018,z],[u,k+1.018,z],.02,alum,metal)
  }
  pipe([x,h+1.067,z],[u,k+1.067,z],.043,'#976342',wood,9)
}
function run(f,tag,x,z,dir,width,h,k,full,n,landStart,landEnd){
  frame(x,z,dir,()=>{
    const w=width/2,rise=k-h,end=full-landEnd,dx=(end-landStart)/n;
    const c='#bd895f';
    for(const [a,b,lo,hi] of [[0,landStart,h,h],[landStart,end,h,k],[end,full,k,k]]){
      if(b-a<.001)continue;
      ramp(tag,[a,0],[b,0],width,f,f+1,lo,hi);
      face([[a,lo-.529,-w],[b,hi-.529,-w],[b,hi-.529,w],[a,lo-.529,w]],'#ac7751',wood);
      for(const s of sides){
        const zz=s*w;
        face([[a,lo-.53,zz],[b,hi-.53,zz],[b,hi+.816,zz],[a,lo+.816,zz]],c,wood);
        face([[a,lo+.816,zz],[b,hi+.816,zz],[b,hi+.816,zz-s*.105],[a,lo+.816,zz-s*.105]],'#dfad80',wood);
        face([[a,lo+.816,zz-s*.105],[b,hi+.816,zz-s*.105],[b,hi-.13,zz-s*.105],[a,lo-.13,zz-s*.105]],c,wood);
        guard(a,b,lo,hi,zz-s*.081);
        for(const d of [.182,.257])pipe([a,lo-.537,zz-s*d],[b,hi-.537,zz-s*d],.012,'#593421',wood,5)
      }
    }
    box(landStart/2,h-.16,0,landStart,.32,width-.19,'#c0936d',wood);
    box(full-landEnd/2,k-.16,0,landEnd,.32,width-.19,'#c0936d',wood);
    for(let i=0;i<n;i++){
      const y=h+rise*(i+1)/n,u=landStart+i*dx;
      box(u+dx*.5,y-.151,0,dx+.008,.302,width-.207,'#bb8052',wood);
      box(u+dx*.5,y-.016,0,dx+.019,.033,width-.21,'#d4a06e',wood);
      box(u+.044,y+.002,0,.029,.004,width-.252,'#89604c',metal)
    }
  })
}
function landing(x1,x2,z1,z2,h,id,f){
  if(z2<=z1||x2<=x1)throw new Error('Empty landing');
  const x=(x1+x2)/2,z=(z1+z2)/2,w=x2-x1,d=z2-z1;
  box(x,h-.262,z,w,.53,d,'#b68158',wood);
  box(x,h-.019,z,w,.042,d,'#cb996c',wood);
  box(x,h-.529,z,w-.031,.033,d-.046,'#a97751',wood);
  for(let k of [.182,.258])for(let s of sides){
    box(x+s*(w/2-k),h-.551,z,.018,.012,d-2*k,'#513522');
    box(x,h-.551,z+s*(d/2-k),w-2*k,.012,.018,'#593223')
  }
  ramp(id,[x,z1],[x,z2],w,f,f+1,h,h)
}
function skirt(x1,z1,x2,z2,h){
  const l=Math.hypot(x2-x1,z2-z1);
  if(l<.03)return;
  frame((x1+x2)*.5,(z1+z2)*.5,Math.atan2(z1-z2,x2-x1),()=>{
    box(0,h+.419,0,l,.852,.126,'#bc8056',wood);
    box(0,h+.848,0,l,.046,.151,'#c49770',wood);
    for(let j=1;j<l/.892;j++)box(-l/2+j*.892,h+.178,0,.006,1.294,.134,'#9a6841');
    quad(0,h+.995,0,l,.289,'#bcdbdd',pane);
    box(0,h+1.14,0,l,.043,.052,'#7f5334',wood);
    for(let j=0;j<=Math.ceil(l/1.21);j++)
      box(l*(j/Math.ceil(l/1.21)-.5),h+.983,0,.026,.287,.031,steel,metal)
  })
}
function zigzag(){
  for(let f=2;f<=7;f++){
    room(f,'中庭悬梯');
    const rise=levels[f+1]-levels[f],midY=rise/2,id='atrium'+f,r=span/2;
    const {start,end,mid,a,b,run:len}=stairLayout(f),n=f===2?18:16;
    if(f===7){
      // The upper return occupies the east bay only. A cross-flight
      // through the clear span would be visible under the ceiling light.
      const {edge}=stairLayout(7),l=edge-N;
      run(f,id,start,N,-H,span,0,midY,l,n,1.027,0);
      run(f,id,end,edge,H,span,midY,rise,l,n,0,1.027);
      landing(end-r,start+r,edge,edge+span,midY,id,f);
      skirt(start+r,edge,start+r,edge+span,midY);skirt(end-r,edge,end-r,edge+span,midY);
      skirt(end-r,edge+span,start+r,edge+span,midY);skirt(end+r,edge,start-r,edge,midY);
      mark('上楼',start,N-.703,'up');
    }else{
      // Each flight turns off the broad corridor. The underside follows
      // the sloping treads across a stepped, offset intermediate landing.
      landing(start-r,start+r,N,a+r,0,id,f);
      landing(end-r,end+r,N,b+r,rise,id,f);
      landing(mid-r,mid+r,b-r,a+r,midY,id,f);
      run(f,id,start-r,a,PI,span,0,midY,len,n,0,0);
      run(f,id,mid-r,b,PI,span,midY,rise,len,n,0,0);
      skirt(start+r,N,start+r,a+r,0);skirt(start-r,N,start-r,a-r,0);
      skirt(start-r,a+r,start+r,a+r,0);
      skirt(end-r,N,end-r,b+r,rise);skirt(end+r,N,end+r,b-r,rise);skirt(end-r,b+r,end+r,b+r,rise);
      skirt(mid-r,b-r,mid+r,b-r,midY);skirt(mid-r,a+r,mid+r,a+r,midY);
      skirt(mid-r,b+r,mid-r,a+r,midY);skirt(mid+r,b-r,mid+r,a-r,midY);
      mark('上楼',start,N-.703,'up');
      if(f===2){
        block(start,-8.743,span+.134,4.981);
        block((mid+start)*.5+.364,a,5.49,span+.131)
      }
    }
    for(const [x,z,s,txt] of [[start,N,1,'↑  '+(f+1)+'F'],[end,N,1,'↓  '+f+'F']]){
      const y=x===start?0:rise;
      const u=x+(x===start?1:-1)*(r-.078);
      box(u,y+.78,z+s*.636,.121,.285,.571,'#203f81');
      box(u,y+.779,z+s*.329,.112,.258,.014,blue);
      // Flat plaque on the landing side of each return.
      label(txt,u+(u<x?.071:-.071),y+.788,z+s*.636,.539,.262,u<x?H:-H)
    }
    room(f+1,'中庭悬梯');mark('下楼',end,N-.684,'down')
  }
}
function west(){
  const {start,end}=westWell,mid=(start+end)*.5;
  room(1,'西厅阶梯');
  for(const s of sides){
    box(mid,1.92,s*4.019,14.08,3.84,.164,'#ebe0cc',marble);
    block(mid,s*4.019,14.08,.164)
  }
  block(mid+.22,0,13.56,8);
  const dz=3.86,runLength=end-start,part=(runLength-2*1.48)/3,dr=5.4/33;
  for(let j=0;j<3;j++){
    const x=start+j*(part+1.48),y=1.8*j;
    for(let i=0;i<11;i++){
      const h=y+dr*(i+1),a=x+i*part/11,b=part/11;
      box(a+b*.5,h*.5,-1.97,b+.001,h,dz,'#a36037',wood);
      box(a+b*.5,h-.023,-1.97,b+.014,.046,dz,'#c48a57',wood);
      box(a+.01,h-.011,-1.97,.017,.02,dz,'#f0c184',metal);
    }
    ramp('west',[x,-1.97],[x+part,-1.97],3.86,1,2,y,y+1.8);
    guard(x,x+part,y,y+1.8,-3.78,false);
    for(let i=0;i<4;i++){
      const h=y+.45*(i+1),a=x+i*part/4,b=part/4;
      box(a+b*.5,h*.5,1.94,b,h,3.96,'#aa693f',wood);
      box(a+b*.5,h-.024,1.94,b+.014,.048,3.96,'#cc8b53',wood);
      box(a,h-.011,1.94,.015,.023,3.96,'#f4cb86',metal);
      const pads=j===0?[[2.904],[.695,1.561],[1.518,2.402],[.721,1.795,2.904]][i]:
                     (i%2===0?[.817,2.679]:[1.722]);
      for(const z of pads){
        const shade=(i+j)%3===2?'#8b6656':'#525e78';
        cylinder(a+.31,h+.025,z,.223,.049,'#474452',24,textile);
        cylinder(a+.31,h+.054,z,.209,.031,shade,24,textile,.223)
      }
    }
    if(j<2){
      box(x+part+.74,(y+1.8)/2,0,1.48,y+1.8,7.84,'#c78d59',wood);
      ramp('west',[x+part,-1.97],[x+part+1.48,-1.97],3.86,1,2,y+1.8,y+1.8);
      guard(x+part,x+part+1.48,y+1.8,y+1.8,-3.78,false)
    }
  }
  for(const z of [.02,3.85])pipe([end,5.4,z],[end,6.31,z],.051,alum);
  box(end,6.19,1.94,.035,.17,3.82,blue);
  // Two directory plinths, a lateral fire-cabinet panel and a return wall.
  stairReturn(start);
  for(const z of [-7.54,-6.491]){
    box(start-.46,1.195,z,.144,2.39,.861,blue);
    print(directory(1,z< -7?'':'plans'),start-.536,1.194,z,.788,2.299,-H);
    block(start-.46,z,.22,.86);
    box(start-.47,.046,z,.367,.089,.912,'#193a83')
  }
  for(const s of sides){
    solid(start+.085,1.881,s*4.438,.457,3.751,.927,'#e7ddca',marble);
    box(start-.153,.046,s*4.438,.043,.092,.934,'#baae99',metal)
  }
  box(start+.294,1.92,5.896,.177,3.84,2.263,milk);
  block(start+.294,5.896,.177,2.263);
  box(start+.189,1.743,5.745,.044,1.082,1.137,'#785341',wood);
  print('poster3',start+.158,1.743,5.745,1.042,.973,-H);
  label('← 西门',start-.155,2.787,-4.457,.468,.124,-H,'#fcfcf5','#283968');
  for(let i=0;i<4;i++)for(let k of sides){
    const xx=start+1.75+i*3.21;
    box(xx,3.694,k*3.794,1.29,.061,.149,'#f5e3d3');
    plane(xx,3.656,k*3.794,1.132,.097,'#fff9e9',lamp,true)
  }
  mark('西厅阶梯',start-.6,-1.97,'up');
  zone('西厅阶梯',(westWell.rear+end)/2,0,end-westWell.rear,8);
  room(2,'西厅阶梯');block(end,2.06,.12,4.01);mark('西厅阶梯',end+.68,-1.97,'down');
}
function threshold(f,x,z,a,width,delta,length,name){
  room(f,'出入口');
  frame(x,z,a,()=>{
    const w=width/2;
    // The sills sit slightly higher than the finished 1F floor.
    ramp(name,[0,0],[length,0],width,f,f,delta,0);
    face([[0,delta+.012,w],[length,.012,w],[length,.012,-w],[0,delta+.012,-w]],'#cec8b9',tile);
    for(const s of sides){
      const k=s*(w+.056);
      face([[0,-.12,k],[length,-.12,k],[length,1+0,k],[0,1+delta,k]],cream,marble);
      box(.489,1.66+delta/2,k,.96,3.32+delta,.171,iron,metal);
      pipe([0,1+delta,k],[length,1,k],.046,alum,metal);
      block(length*.5,k,length,.162)
    }
  })
}
function exits(){
  threshold(1,0,-34.4,-H,3.68,.48,4.67,'north');
  for(const s of sides)threshold(1,s*70.55,-2.956,s===1?PI:0,3.72,.66,5.26,s===1?'east':'westDoor');
  room(1,'一层出入口');
  for(const s of sides){
    area(s*70.87,-2.956,4.48,3.72);
    mark(s<0?'西门':'东门',s*69.2,-2.956,'exit');
    for(const i of sides)box(s*69.45,2.04,-2.956+i*1.95,1.53,4.08,.172,iron,metal);
    box(s*69.46,3.72,-2.956,1.56,.48,4.12,steel,metal);
    box(s*69.46,.598,-2.956,1.56,.111,3.98,stone,marble)
  }
  area(0,-36.73,3.68,8.91);mark('北门',0,-33.1,'exit');
  box(0,3.619,-33.12,4.02,.54,2.72,iron,metal);
  for(const s of sides)box(s*1.92,1.951,-33.18,.183,3.9,2.15,iron,metal);
  room(2,'二层出入口');
  for(const x of [-5.84,0,5.84]){
    area(x,31.46,2.48,4.67);
    box(x,3.41,30.109,2.69,.494,1.53,iron,metal);
    box(x,.003,30.16,2.55,.025,1.67,'#696862',textile)
  }
  for(const [x,w] of [[-8.64,3.06],[-2.92,3.33],[2.92,3.33],[8.64,3.06]]){
    box(x,1.746,30.10,w,3.482,.257,'#476273',metal);
    quad(x,1.69,29.947,w-.09,3.286,'#a9b9c2',windowMat,PI);
    box(x,1.42,29.942,w,.083,.071,'#e1e5e3',metal)
  }
  mark('正门',0,29.61,'exit');
}
function lifts(){
  for(let n=1;n<=8;n++){
    room(n,'电梯厅');
    const h=clear(n);
    frame(liftX,liftZ,-H,()=>{
      solid(0,h/2,-1.218,6.15,h,2.38,'#8d8985',marble);
      for(const s of sides){
        const x=s*1.454;
        box(x,1.265,0,1.958,2.53,.152,'#45494f',metal);
        for(const k of sides){
          box(x+k*.42,1.174,.086,.829,2.34,.076,'#abaeae',metal);
          box(x+k*.941,1.248,.118,.115,2.486,.166,'#bbbaba',metal)
        }
        box(x,2.435,.124,1.94,.17,.172,'#c3c2b9',metal);
        box(x,2.746,.034,.645,.223,.101,black);
        label(n+'   ▲',x,2.745,.091,.6,.204,0,black,'#ffb581')
      }
      box(0,1.25,.024,.191,.591,.123,steel,metal);
      for(const y of [1.15,1.32])box(0,y,.098,.081,.086,.034,'#e9e2c4',lamp);
      label('电  梯',0,3.011,.028,1.08,.284,0,'#505556',white)
    });
    mark('电梯',18.99,-1.5,'lift');
    zone('电梯厅',18.94,-1.5,3.14,7.08)
  }
}
export function links(){exits();frame(0,westWell.center,0,west);zigzag();lifts()}
