// Walkable sections. The security gates have permanent openings. Heights of
// stairs are fixed by floor levels; the individual treads are photo estimates.
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,label,print} from './hall-kit.mjs';
import {rail,clear,beam} from './hall-shell.mjs';
import {westWell} from './hall-section.js';
import {directory} from './hall-prints.mjs';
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
    const c='#b87b52';
    for(const [a,b,lo,hi] of [[0,landStart,h,h],[landStart,end,h,k],[end,full,k,k]]){
      if(b-a<.001)continue;
      ramp(tag,[a,0],[b,0],width,f,f+1,lo,hi);
      face([[a,lo-.33,-w],[b,hi-.33,-w],[b,hi-.33,w],[a,lo-.33,w]],c,wood);
      for(const s of sides){
        const zz=s*w;
        face([[a,lo-.33,zz],[b,hi-.33,zz],[b,hi+.52,zz],[a,lo+.52,zz]],c,wood);
        face([[a,lo+.52,zz],[b,hi+.52,zz],[b,hi+.52,zz-s*.105],[a,lo+.52,zz-s*.105]],'#dfac7b',wood);
        face([[a,lo+.52,zz-s*.105],[b,hi+.52,zz-s*.105],[b,hi-.13,zz-s*.105],[a,lo-.13,zz-s*.105]],c,wood);
        guard(a,b,lo,hi,zz-s*.081);
        for(const d of [.152,.222])pipe([a,lo-.327,zz-s*d],[b,hi-.327,zz-s*d],.011,'#733f2d',wood,4)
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
function zigzag(){
  for(let f=2;f<=7;f++){
    room(f,'中庭悬梯');
    const rise=levels[f+1]-levels[f],mid=rise/2,id='atrium'+f;
    if(f===2)block(-14.1,5.84,2.86,4.66);
    // Two offset flights and a broad intermediate landing, up to the north.
    const n=f===2?18:15;
    run(f,id,-14.10,S,H,2.79,0,mid,8.35,n,1.42,1.18);
    run(f,id,-12.695,-3.2,H,2.79,mid,rise,8.35,n,1.18,1.42);
    box(-13.395,mid-.219,-1.5,4.20,.438,3.40,'#ba835d',wood);
    for(const x of [-15.459,-11.342]){
      box(x,mid+.21,-1.50,.119,.59,3.4,'#bc835c',wood);
      rail(x,.20,x,-3.2,mid,'#825b40',false,1.067);
    }
    rail(-12.705,.2,-11.30,.2,mid,'#986748',false,1.067);
    rail(-15.495,-3.2,-14.09,-3.2,mid,'#986748',false,1.067);
    ramp(id,[-13.395,.2],[-13.395,-3.2],4.20,f,f+1,mid,mid);
    mark('上楼',-14.08,S+.68,'up');
    if(f>2)mark('下楼',-12.66,N-.68,'down');
    for(const [x,z,j,txt] of [[-15.43,7.59,H,'↑   '+(f+1)+'F'],[-11.4,-10.65,-H,'↓   '+f+'F']]){
      const y=z>0?0:rise;
      box(x,y+.831,z,.047,.382,.733,'#20426d');
      label(txt,x+Math.sign(j)*.029,y+.831,z,.70,.342,j)
    }
  }
  room(8,'中庭悬梯');mark('下楼',-12.66,N-.68,'down')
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
      for(let k=0;k<4;k++)if((i*13+j*5+k*3)%7===0){
        cylinder(a+.32,h+.033,.52+k*.83,.205,.066,(i+j)%2?'#455f87':'#23455f',20,textile);
        cylinder(a+.32,h+.07,.52+k*.83,.197,.018,'#6091a9',20,textile)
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
  beam(start,-8.105,start,-6.019,3.75,milk);
  for(const z of [-7.54,-6.491]){
    box(start-.46,1.195,z,.144,2.39,.861,blue);
    print(directory(1),start-.536,1.194,z,.788,2.299,-H);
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
  label('西门  ↗',start-.155,2.901,-4.441,.772,.173,-H,'#fcfcf5','#283968');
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
export function links(){exits();west();zigzag();lifts()}
