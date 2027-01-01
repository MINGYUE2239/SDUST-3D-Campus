// Reading-floor rhythm traced from the overhead views. Long window tables
// occupy eight bays. Each return aisle passes the service doors, not a stack.
import {frame,room,PI,H,sides,zone,mark,spot,plane,box,solid,block,label,pipe,
  vinyl,metal,white,ash,cream,milk,steel,wood,flat,lamp} from './hall-kit.mjs';
import {pier,ceiling,beam,clear} from './hall-shell.mjs';
import {standing,stack,table,shrub,deskScreen} from './hall-furniture.mjs';
import {portalFor,aisleStops,aisleBanner,topBays} from './hall-section.js';
import {stackPier} from './hall-periodicals.mjs';

// Portal-to-camera setbacks are fitted against the printed columns. The
// plan outline is the outside of the recess, not the face of the column.
export function readingField(f,s,h,trolley){
  const north=s<0,press=f===8&&north;
  const type=f>=7?'green':'study',zEnd=north?16.17:15.632;
  const rear=north?22.34+portalFor(s):20.53-portalFor(s);
  const c=north?13.64:13.604;
  const libraryBand=f===4||f===6||f===7;
  // Vertical table groups read as 3 + 3 in each window bay, except where
  // the narrow passages at the back of the cores come through.
  for(const side of sides){
    for(let bay=0;bay<4;bay++){
      const bx=(bay+.5)*7.51;
      for(let i=-1;i<=1;i++){
        const x=side*(bx+i*2.269);
        if(press&&x>7.88)continue;
        table(x,-c-.841,H,type,4);
        if(libraryBand||bay<2||bay===3&&i===0)continue;
        table(x,-(rear+2.112),H,type,4)
      }
      if(bay>0&&!(press&&side>0)){
        const x=side*7.508*bay;
        pier(x,-zEnd+.167,h,.76,.68)
      }
    }
    if(press&&side>0)continue;
    // On 4, 6 and 7 a chain of short shelving runs separates the inner
    // aisle from the window desks. On 5 and 8 this band has a second row
    // of tables. Break the last group for the passage around the core.
    if(libraryBand){
      for(let j=0;j<10;j++){
        if(j===7||f===4&&north&&side<0&&j>7)continue;
        stack(side*(16.252+j*1.473),-(rear+1.856),4,H,f+j,'standard',
          f===7&&j%4===2?'azure':j%6===0?'white':'')
      }
      if(f===4&&north&&side===-1)table(-29.021,-(rear+2.041),H,type,4)
    }
    // Transverse end tables, then short rows against each core.
    // Include the chair backs in the setback from the glass. Keep the
    // outermost shelving run behind the third pair of chairs.
    for(let j=0;j<3;j++)table(side*14.381,-1.263-2.262*j,0,type,3);
    for(let j=0;j<(f===7?3:4);j++)stack(side*(6.872+1.458*j),-3.037,4,H,f+j+2);
    for(let j=0;j<5;j++)stack(side*(8.11+1.422*j),j===4?-9.436:-8.613,5,H,2*f+j)
  }
  // The overhead views show two short crosswise rows at 403 and
  // two longer ones at 603 / 703. The rear units face the portal.
  if(!north&&[4,6,7].includes(f)){
    const stagger=f===4?[-3.522,-5.181]:f===6?[-3.664,-5.279]:[-2.802,-5.064];
    for(const z of stagger)stack(0,z,f===4?6:8,0,f+1);
  }
  if(!press){
    const end=f===5?3:2;
    for(let j=-end;j<=end;j++)stack(1.427*j,-8.626,5,H,j+f+2)
  }else{
    for(let j=-3;j<=2;j++)stack(1.412*j,-8.292,4,H,j+f+2)
  }
  if(north){
    if(f===4){
      // The black self-service screen and blue-edged movable base just
      // inside the 401 roll-up can be seen from the atrium.
      frame(1.292,-1.328,.184,()=>{
        solid(0,.079,0,.981,.137,.687,'#d4d7db',metal);
        box(0,.537,0,.518,.889,.411,'#f2f0e8');
        box(0,.943,.004,.961,.118,.582,'#305589',metal);
        box(0,1.312,-.048,.811,.643,.129,'#353941',metal);
        box(0,1.334,.025,.739,.526,.027,'#182835',metal);
        box(0,.717,.212,.281,.101,.024,'#26384a',metal)
      })
    }
    solid(.115,.536,-5.137,2.269,1.062,.914,'#cc9b71',wood);
    box(.115,1.095,-5.137,2.401,.064,.964,white);
    deskScreen(.502,1.125,-5.12);
    trolley(-1.716,-5.061);
    if(press)shrub(1.707,-5.166,.942)
  }
}

function sideStack(f,s,title,ref){
  const code=s>0?'e'+f:'w'+f,[px,pz,u,pos,spin]=aisleStops[code];
  const ox=px+9.734,oz=pz;
  const rows={w5:8,e5:6,w6:13,e6:5,w7:10,e7:6}[code],count=14;
  // The local end of the first shelf stays in the photo's own frame.
  // Turning the frame also turns the side tags and the collision envelopes.
  frame(s*ox,oz,-s*H,()=>{
    for(let j=0;j<count;j++){
      const i=j-rows,dx=(i+.5)*1.417,coord=oz+s*dx;
      if(coord< -10.93||coord>9.11)continue;
      const variant=code==='w6'?['','science','vacantR','vacantL','']:
        code==='e5'?['','buff','white','white','buff']:
        code==='w7'?['','azure','azure','','white']:
        code==='e7'?['','azure','azure','white','white']:[];
      const style=variant[i+3]||'';
      stack(dx,8.377-5*.932/2,5,H,j+f,'standard',style)
    }
    if(pos)standing(f,s>0?'东阅读区':'西阅读区',f*100+(s>0?2:4),u,pos,spin,aisleBanner.w,aisleBanner.h,aisleBanner.foot);
    if(code==='w7'){
      for(const [x,z,c] of [[-1.715,7.677,'#578489'],[-1.909,7.241,'#616976'],[-.265,7.832,'#e4c867']]){
        frame(x,z,.113,()=>{
          box(0,.019,0,.234,.037,.313,c,flat);
          box(0,.042,0,.213,.011,.302,'#faf5e0');
          box(.001,.053,-.069,.164,.014,.093,'#bd5c40')
        })
      }
    }
    spot(code,title,0,9.734,0,-.092,ref,91)
  })
}
function sideStudy(f,s,title,ref){
  frame(s*22.492,-2.952,s>0?PI:0,()=>{
    // Partial rolling stock here leaves half-occupied end bays along
    // the clear passage between the last shelf and the reading tables.
    const bay=topBays[s>0?'e8':'w8'],z0=bay.first,pitch=1.432;
    for(let i=0;i<=12;i++){
      const z=z0+s*pitch*-i;
      if(Math.abs((s<0?z:-z)-2.952+1.071)>9.683)continue;
      stack(bay.inside+1.864,z,4,0,i+4,'open',i===0?(s<0?'west8':'east8'):'')
    }
    spot(s>0?'e8':'w8',title,-1.63,s>0?8.967:-9.001,s>0?.012:PI+.009,-.069,ref,s<0?87:84)
  })
}
export function flanks(f,s,refs){
  const code=s>0?1:3,h=clear(f),is8=f===8;
  const title=(s>0?'东':'西')+(is8?'阅览区':'借阅区');
  room(f,title);
  const x=s*24.936,mid=-1.043;
  frame(x,mid,-s*H,()=>{
    ceiling(-9.96,-5.837,9.96,5.32,h,is8?'louvers':'slats',is8?2.18:2.54,false);
    plane(0,.015,0,19.893,11.36,'#ceccca',vinyl);
    zone(title,0,.058,19.982,11.326);mark(title,0,-.889)
  });
  if(is8)sideStudy(f,s,title,refs[f][code]);else sideStack(f,s,title,refs[f][code]);
  // The west and east tables face each other across the atrium, including
  // the two large screened-off window piers and six short runs of desks.
  const study=topBays[s>0?'e8':'w8'];
  const tableX=is8?study.table:28.382;
  // Leave a clear route to both sides of the short window desks.
  const rows=is8?[study.edge,-3.344,-.873,1.598,5.171,7.823]:
    [-9.69,-7.441,-2.972,-.807,1.36,5.496,7.864];
  for(const z of [-5.11,3.23])stackPier(s*(is8?27.132:28.512),z,h);
  const chairs=is8?'green':f===7?'green':'study';
  for(const z of rows)
    table(s*(is8&&z!==study.edge?26.04:tableX),z,0,chairs,4,is8&&z!==study.edge?.78:.832);
  if(is8){
    // Narrow study end of the bay behind each row of green chairs.
    for(const z of rows)
      table(s*29.463,z,0,chairs,3,.776);
    if(s<0)for(let k=0;k<5;k++){
      box(-26.237,.783+k*.024,study.edge-.4,.276,.022,.193,'#f1e4ca',flat,.063*k);
      box(-26.237,.795+k*.024,study.edge-.4,.283,.005,.196,['#9f4835','#4c63a6','#e1daaa','#bfb77c','#3b6e98'][k],flat,.063*k)
    }
  }
}
