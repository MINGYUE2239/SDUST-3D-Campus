// Public faces of the paired lifts. No service rooms are furnished.
// Core corners, the open return beside each block and reading-room glass
// are set out from the floor plans, rather than one generic central shaft.
import {PI,H,sides,room,frame,solid,box,pipe,label,print,mark,zone,instance,block,
  cream,milk,metal,marble,steel,iron,black,lamp,white,wood,tile,plane} from './hall-kit.mjs';
import {innerCore,outerCore,coreN,coreS} from './hall-section.js';
import {clear,beam} from './hall-shell.mjs';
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
function serviceDoor(x,a,f){
  frame(x,-4.58,a,()=>{
    box(0,1.157,.032,1.312,2.32,.092,'#867774',metal);
    box(0,1.119,.084,1.19,2.229,.023,'#acabaa',metal);
    box(.14,1.119,.1,.016,2.229,.009,iron);
    box(.022,1.552,.109,.342,.478,.01,'#646565','百叶');
    pipe([-.181,1.002,.118],[-.181,1.219,.118],.018,steel);
    label('安全出口',0,2.526,.045,.613,.198,0,'#167d68')
  })
}
function bank(f,s,k){
  const h=clear(f),z=k<0?coreN:coreS,depth=k<0?9.09:9.33;
  const sign=-s*k,mid=(innerCore+outerCore)*.5,side=outerCore-innerCore;
  frame(s*mid,z,k<0?0:PI,()=>{
    // Stone facing across both openings and a paler utility return.
    solid(0,h/2,-depth/2,side,h,depth,'#e4dfd8',marble);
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
    // The service-side return through to the rear reading rows.
    if(f>=4){
      serviceDoor(sign*side*.5,sign*H,f);
      beam(sign*7.255,-depth,sign*7.255,.012,h,'#e6e3dc',.136);
      for(let i=0;i<3;i++){
        const v=-depth*(i+.5)/3;
        box(sign*7.157,1.16,v,.091,2.32,1.019,'#897361',wood);
        box(sign*7.1,1.146,v,.031,2.207,.917,'#ac907a',wood);
        box(sign*7.067,1.024,v+.36,.072,.195,.027,steel,metal)
      }
      block(sign*8.491,-depth/2,2.66,depth);
      plane(sign*5.906,.029,-depth/2,2.493,depth,'#e9dfce',tile);
      const id=(s>0)!==(k>0)?'洗手间':'安全出口';
      label(id,sign*5.891,2.743,.026,1.07,.264,0,'#274569',white);
      for(let a of sides)box(sign*5.891+a*.39,(h+2.859)/2,0,.013,h-2.859,.013,steel,metal);
      beam(sign*4.533,-depth,sign*4.533,-depth+.209,h,milk,.127)
    }
    mark('电梯',u,1.131,'lift');
    zone((k<0?'北':'南')+'电梯厅',u,1.33,5.97,2.658);
  })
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
