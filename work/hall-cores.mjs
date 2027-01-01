// Public faces of the paired lifts. No service rooms are furnished.
// Core corners, the open return beside each block and reading-room glass
// are set out from the floor plans, rather than one generic central shaft.
import {PI,H,sides,room,frame,solid,box,pipe,label,print,mark,zone,instance,block,
  cream,milk,metal,marble,steel,iron,black,lamp,white,wood,tile,plane,tally} from './hall-kit.mjs';
import {innerCore,outerCore,coreN,coreS} from './hall-section.js';
import {clear,beam} from './hall-shell.mjs';
import {upperReturn} from './hall-boundary.mjs';
import {mapBoard} from './hall-furniture.mjs';

function leafPair(f,x){
  const surround='深啡洞石';
  instance('elevator:reveal',x,0,0,0,()=>{
    box(0,1.264,.026,1.939,2.525,.102,'#302d30',metal);
    for(const k of sides){
      box(k*.406,1.183,.084,.802,2.356,.071,k===1?'#aaa6a2':'#978f8a','电梯门钢');
      box(k*.012,1.187,.121,.012,2.343,.005,'#484248',metal);
      box(k*.842,1.208,.128,.072,2.412,.154,'#454344',metal);
      box(k*.947,1.236,.136,.152,2.489,.176,'#6b5e5c',surround);
      box(k*1.026,1.252,.216,.013,2.504,.026,'#9f928e',metal);
      for(let i=1;i<=5;i++)box(k*.947,i*.416,.225,.149,.005,.006,'#433b3a',metal)
    }
    box(0,2.411,.132,1.732,.086,.152,'#534f4d',metal);
    box(0,2.561,.151,2.054,.263,.148,'#695c5b',surround);
    box(0,2.552,.226,.584,.147,.021,'#16172c',metal);
    box(0,.027,.15,1.737,.026,.232,steel,metal);
    for(let i=0;i<3;i++)box(0,.042,.085+i*.049,1.647,.008,.011,'#5a5551',metal)
  });
  label(f+' F  ▲',x,2.552,.238,.324,.113,0,'#151824','#c4e4ff')
}
function serviceDoor(x,a,offset){
  frame(x,offset,a,()=>{
    box(0,1.157,.032,1.312,2.32,.092,'#867774',metal);
    box(0,1.119,.084,1.19,2.229,.023,'#acabaa',metal);
    box(.14,1.119,.1,.016,2.229,.009,iron);
    box(.022,1.552,.109,.342,.478,.01,'#646565','百叶');
    pipe([-.181,1.002,.118],[-.181,1.219,.118],.018,steel);
    label('安全出口',0,2.526,.045,.613,.198,0,'#167d68')
  })
}
// Service-lift recesses shown in the separate floor drawings. NW, NE,
// SW, SE. The first coordinate locates the end wall, the second the
// cheek facing the stair. Only open the bays visited by a camera.
const recesses={
  4:[[20.63,-19.47,1],[20.33,-19.47],[20.63,17.61,1],[21,17.61,1]],
  5:[[20.69,-19.61],[20.06,-19.61],[20.04,17.38],[20.94,17.40,1]],
  6:[[19.40,-19.45],[19.95,-19.45],[20.54,17.50],[19.60,17.50]],
  7:[[20.33,-19.14],[20.89,-19.32],[20.33,17.27],[20.51,17.27]],
  8:[[20.31,-19.53],[20.43,-19.53],[20.77,17.46],[20.43,17.46]]
};
function coreShape(f,s,k,sign,z,depth,mid,side,h){
  const section=recesses[f]?.[(k>0?2:0)+(s>0?1:0)]||
    (f===1&&s<0&&k<0?[22.92,-19.392,1]:null);
  const tint='#e4dfd8';
  if(!section){solid(0,h*.5,-depth*.5,side,h,depth,tint,marble);return}
  const [limit,offset,open]=section;
  const reach=Math.abs(offset-z),back=depth-reach;
  const width=outerCore-limit,run=sign*(limit-mid),edge=sign*side/2;
  const v=-(depth+reach)/2,axis=(run+edge)/2;
  solid(0,h/2,-reach/2,side,h,reach,tint,marble);
  solid(-sign*width/2,h/2,v,side-width,h,back,tint,marble);
  beam(run,-depth+.081,edge,-depth+.081,h,tint,.162,marble);
  // The solid core returns to the lift recess along the blind side.
  box(axis,.062,-reach-.015,width,.125,.037,'#b7ad9e',metal);
  box(axis,h-.10,v,width,.087,back,milk);
  plane(axis,h-.147,v,.593,.594,white,lamp,true);
  if(f!==1){
    frame(run,v,sign*H,()=>{
      // Single inset lift on the rear face. No invented destination text.
      box(0,1.238,.046,1.978,2.476,.093,'#554a48',metal);
      for(const a of sides){
        box(a*.423,1.171,.096,.834,2.332,.058,'#a3a09c','电梯门钢');
        box(a*.938,1.232,.123,.151,2.465,.143,'#8d7f73',metal)
      }
      box(0,2.395,.129,1.997,.161,.148,'#897d72',metal);
      box(1.119,1.221,.032,.102,.329,.076,steel,metal);
      box(1.119,1.279,.076,.056,.057,.018,'#62636a',metal);
      block(0,.104,2.023,.191)
    })
  }
  serviceDoor(axis,PI,-reach);
  const margin=open?.187:.383,clearance=open?1.754:1.346,height=2.323;
  const inset=sign*(side/2-.082),mouth=-reach-margin-clearance/2;
  solid(inset,h/2,-reach-margin/2,.164,h,margin,tint,marble);
  const other=back-margin-clearance-.155;
  solid(inset,h/2,-depth+.155+other/2,.164,h,other,tint,marble);
  box(inset,(height+h)/2,mouth,.164,h-height,clearance,tint,marble);
  frame(inset,mouth,sign*H,()=>{
    for(const a of sides)box(a*(clearance/2-.031),height/2,0,.062,height,.207,'#938778',metal);
    box(0,height,0,clearance,.092,.217,'#938778',metal);
    if(!open){
      box(0,1.144,-.093,clearance-.117,2.281,.063,'#c1b6a9',metal);
      box(.308,1.047,-.022,.172,.026,.072,steel,metal);
      box(0,1.546,-.053,.273,.561,.023,'#777470',metal);
      block(0,-.071,clearance,.103)
    }
  });
  if(open){
    zone('侧廊前室',axis,v,width,back);
    tally('可进入侧廊前室')
  }else block(axis,v,width,back);
  tally('核心筒回折')
}
function bank(f,s,k){
  const h=clear(f),z=k<0?coreN:coreS,depth=k<0?9.09:9.33;
  const sign=-s*k,mid=(innerCore+outerCore)*.5,side=outerCore-innerCore;
  frame(s*mid,z,k<0?0:PI,()=>{
    // Stone facing across both openings and a paler utility return.
    coreShape(f,s,k,sign,z,depth,mid,side,h);
    const u=sign*(19.47-mid);
    box(u,1.61,.008,5.961,3.213,.061,'#756663','深啡洞石');
    for(let j=1;j<8;j++)box(u,j*.411,.039,5.956,.006,.004,'#594f4f',metal);
    for(let a of sides)leafPair(f,u+a*1.478);
    box(u,1.216,.091,.184,.492,.122,'#b2afab',metal);
    for(const a of sides){
      pipe([u,1.212+a*.078,.145],[u,1.212+a*.078,.169],.032,'#3f5366',metal,14);
      pipe([u,1.212+a*.078,.17],[u,1.212+a*.078,.174],.019,'#a2c9dc',lamp,14)
    }
    label(f+'F',u,2.949,.044,.42,.241,0,'#61514d','#f1e6d9');
    block(u,.105,5.98,.27);
    mapBoard(f,sign*2.477,.064);
    const x=sign*3.929;
    box(x,1.096,.019,1.017,2.192,.059,'#d1cec8',metal);
    box(x,1.115,.056,.956,2.116,.027,'#dedbd6',metal);
    box(x+sign*.321,1.069,.092,.031,.239,.049,steel,metal);
    mark('电梯',u,1.131,'lift');
    zone((k<0?'北':'南')+'电梯厅',u,1.33,5.97,2.658);
  });
  if(f>=4)upperReturn(f,s,k,z,depth,outerCore)
}
export function cores(){
  for(let f=1;f<=8;f++){
    room(f,'电梯厅');
    for(const s of sides){
      bank(f,s,-1);
      if(f>=3||f===2&&s<0)bank(f,s,1)
    }
  }
}
