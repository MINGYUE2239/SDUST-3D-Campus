// Public faces of the SDUST library. The plan has different datums for
// the podium and each upper storey. Fit the wall line, then the finish.
// Unknown rooms end at a closed leaf. A turn in a corridor is kept open.
import {PI,H,sides,room,frame,box,block,solid,pipe,quad,plane,label,print,zone,mark,tally,
  wood,metal,marble,steel,soffit,flat,lamp,white,iron,pane,tile as floorTile} from './hall-kit.mjs';
import {clear,beam} from './hall-shell.mjs';
import {eastWell as east,auditorium,westTeaching} from './hall-section.js';
import {panelPhoto} from './hall-exhibits.mjs';
import {linear,disc} from './hall-ceilings.mjs';
import {shrub,sofa} from './hall-furniture.mjs';

import {washroomBlock} from './hall-sanitary.mjs';
const tile='#e6ddcb',alloy='#8a8781',offwhite='#efece4';
function fill(l,n,r,s){
  if(!(l<r&&n<s))throw Error('Invalid bay '+[l,n,r,s]);
  block((l+r)/2,(n+s)/2,r-l,s-n)
}
// The local +z face looks towards the reader. The door sits within a
// real reveal, with a recessed panel instead of a leaf laid over a wall.
function closed(x,w,h,d,finish,kind){
  frame(x,0,0,()=>{
    const dark=kind==='wood',single=w<1.3,ht=dark?2.446:2.299;
    const stile=dark?'#71452c':'#a79884',leaf=dark?'#aa693c':'#ddc8a7';
    solid(0,(h+ht)/2,0,w,h-ht,d,finish,marble);
    block(0,0,w,d);
    for(const s of sides){
      box(s*(w/2-.043),ht/2,0,.086,ht,d+.086,stile,wood);
      box(s*(w/2-.093),ht/2,.005,.018,ht,d-.03,'#4d4541',metal)
    }
    box(0,ht-.061,0,w+.017,.122,d+.093,stile,wood);
    box(0,.015,0,w,.03,d+.081,'#898077',metal);
    const count=single?1:2,b=(w-.182)/count;
    // Keep a visible joint without an open slit between the two leaves.
    if(!single)box(0,ht*.5-.043,-.051,.046,ht-.158,.075,dark?'#633920':'#96876f',wood);
    for(let j=0;j<count;j++){
      const u=(j-(count-1)/2)*b;
      box(u,ht*.5-.043,-.036,b-.012,ht-.161,.071,leaf,wood);
      box(u,.111,.005,b-.027,.151,.015,dark?'#875431':'#baa88b',wood);
      const k=single?1:-Math.sign(u),a=u+k*(b/2-.099);
      box(a,1.026,.01,.044,.252,.018,'#665f56',metal);
      pipe([a,1.075,.016],[a,1.075,.07],.016,steel);
      pipe([a,1.075,.07],[a-k*.127,1.075,.07],.014,steel);
      if(dark){
        box(u,1.473,.001,b-.129,1.252,.024,'#985e34',wood);
        box(u,1.473,.017,b-.151,1.224,.021,leaf,wood)
      }
    }
  });
  tally('闭合门套')
}
function wall(f,x,z,u,v,opt={}){
  if(x!==u&&z!==v)throw Error('Non-orthogonal partition');
  const w=Math.hypot(x-u,z-v),h=clear(f),a=Math.atan2(z-v,u-x);
  const {stone=false,colour=stone?tile:offwhite,d=.174,doors=[]}=opt;
  const skin=stone?marble:flat;
  frame((x+u)*.5,(v+z)*.5,a,()=>{
    const part=(l,r)=>{
      const width=r-l;
      if(width<-.001)throw Error('Overlapping door returns '+[x,z,u,v,l,r]);
      if(width<.001)return;
      const mid=(l+r)/2;
      solid(mid,h/2,0,width,h,d,colour,skin);
      box(mid,.059,0,width,.118,d+.035,stone?'#afa091':'#adaca6',metal);
      if(stone){
        for(let j=.651;j<h-.151;j+=.607)box(mid,j,d/2+.002,width,.005,.005,'#baaFA2',marble);
        const m=Math.ceil(width/1.255);
        for(let j=1;j<m;j++)box(l+j*width/m,h*.5+.06,d/2+.003,.005,h-.12,.006,'#c3b9aa',marble)
      }
    };
    let b=-w/2;
    for(const [dist,width,kind] of doors){
      const center=dist-w/2;part(b,center-width/2);
      closed(center,width,h,d,colour,kind);b=center+width/2
    }
    part(b,w/2);
    box(0,h-.021,0,w,.042,d+.016,stone?'#b5a894':'#d1ccc2',metal)
  });
  tally('补建墙段')
}
function trimEnd(x,z,angle,width,depth,h){
  frame(x,z,angle,()=>{
    const m=Math.ceil(depth/2.91);
    box(0,h-.109,0,width,.122,depth,'#f1eee6',soffit);
    for(let i=0;i<m;i++){
      const t=depth*((i+.5)/m-.5);
      box(0,h-.173,t,.628,.014,.628,'#abaaa8',metal);
      plane(0,h-.187,t,.593,.589,'#fafaff',lamp,true)
    }
    for(let i=1;i<4*m;i++)box(0,h-.174,-depth/2+depth*i/(4*m),width,.009,.008,'#c3c1bd',flat);
    for(let k of sides)box(k*width*.265,h-.174,0,.008,.008,depth,'#c3c1bd',flat)
  })
}
function artwork(x,z,a,count=3,start=0){
  frame(x,z,a,()=>{
    for(let j=0;j<count;j++)panelPhoto((j-(count-1)/2)*1.813,1.592,.154,1.06,.779,'album'+(j+start)%10,0)
  })
}
function head(f,x,z,a,width,top=3.07){
  const h=clear(f);
  frame(x,z,a,()=>{
    box(0,(h+top)/2,0,width,h-top,.318,tile,marble);
    box(0,top+.009,0,width,.02,.351,alloy,metal);
    for(let k of sides)box(k*(width/2-.052),top/2,0,.105,top,.369,'#b3a896',metal);
    for(let k of sides)block(k*(width/2-.052),0,.105,.369)
  })
}
// South vestibule. East has a setback and a long exhibition bay, west
// has a small reading room with blinds. The space outside the readers
// connects to the atrium through a narrow passage on each side.
function vestibule(){
  const h=clear(2);
  room(2,'正门东侧折墙与展廊');
  wall(2,9.394,11.54,9.394,15.698,{stone:true});
  wall(2,16.145,11.54,9.394,11.54,{stone:true});
  wall(2,9.394,15.698,16.145,15.698,{stone:true,doors:[[4.892,1.637,'wood']]});
  fill(9.394,11.54,16.145,15.698);
  wall(2,16.145,15.698,16.145,20.574,{stone:true});
  wall(2,25.637,11.54,16.145,11.54,{stone:true});
  wall(2,25.637,20.574,25.637,11.54,{doors:[[2.895,1.359],[6.811,1.117]]});
  wall(2,16.145,20.574,25.637,20.574,{stone:true,doors:[[7.322,1.533,'wood']]});
  fill(16.145,11.54,25.637,20.574);
  // The recess in the east wall has no corresponding room on the west.
  artwork(20.322,11.54,PI,3,2);
  artwork(12.209,11.54,PI,2,1);
  artwork(19.575,20.574,0,3,4);
  wall(2,28.242,11.54,28.242,20.574,{stone:true,doors:[[3.059,1.563,'wood']]});
  wall(2,41.018,11.54,28.242,11.54,{stone:true,doors:[[4.558,1.714,'wood'],[9.918,1.38]]});
  wall(2,28.242,20.574,33.38,20.574,{stone:true});
  wall(2,33.38,20.574,33.38,23.215,{stone:true});
  fill(28.242,11.54,41.018,20.574);fill(33.38,20.574,41.018,23.208);
  trimEnd(26.942,16.051,0,2.485,8.944,h);
  zone('东侧连廊',26.939,16.061,2.582,9.126);
  head(2,26.941,11.52,PI,2.634);
  // Window-side reveals and the oak-slat soffit visible in the university
  // orientation report. Temporary publicity boards are not permanent walls.
  for(const s of sides){
    const end=s>0?20.589:20.359;
    const x=s*16.235;
    head(2,x,(end+29.297)*.5,H,29.297-end,3.508);
    const center=s*23.57;
    box(center,h-.224,24.908,14.583,.19,8.665,'#f4efe6',soffit);
    box(center,h-.324,24.908,13.53,.031,7.362,'#503828',wood);
    for(let j=-33;j<=33;j++)box(center+j*.201,h-.413,24.908,.095,.161,7.364,'#925d39',wood);
    for(let i=-2;i<=2;i++)for(let a of sides)linear(center+2.813*i,24.879+a*1.749,h-.5,1.214,.106,H);
    for(let i=0;i<2;i++)shrub(s*(15.52-.935*i),21.101,1.061);
    const q=s*30.731;
    // Photo rails are inset on the end face, not floating across the aisle.
    for(let i=0;i<3;i++)panelPhoto(q,1.636,24.477+1.646*i,1.274,.974,'campus'+(i+1),-s*H);
  }
  room(2,'正门西侧连廊');
  washroomBlock(2,-1,27.819,10.994,20.316,33.237,[3.139,5.616],h);
  wall(2,-27.819,10.994,-34.323,10.994,{stone:true});
  wall(2,-34.323,10.994,-34.323,19.712,{doors:[[3.884,1.314]]});
  wall(2,-33.454,20.316,-27.819,20.316,{stone:true});
  wall(2,-33.454,23.213,-33.454,20.316,{stone:true});
  wall(2,-34.323,19.712,-42.299,19.712,{doors:[[3.944,1.407,'wood']]});
  wall(2,-42.299,19.712,-42.299,27.099,{stone:true});
  fill(-34.323,10.994,-33.334,20.316);fill(-40.995,19.712,-33.454,23.209);fill(-42.299,19.712,-40.995,36.554);
  head(2,-26.723,11.003,PI,2.226);
  trimEnd(-26.729,15.632,0,2.099,9.046,h);
  zone('西侧连廊',-26.73,15.639,2.17,9.317);
  teachingReturn();
}

// Looking past the paired classroom thresholds: long plain wall on
// the 207 side, narrow timber door, pale double doors, and a high
// black-framed window at the end. No public route through that window.
function teachingReturn(){
  room(2,'西南教室尽端走廊');
  const {front,wall:right,south,end}=westTeaching,c=(front+right)*.5;
  const depth=end-27.095,w=right-front;
  wall(2,right,end,right,27.095);
  wall(2,front,end,front,south,{doors:[[2.427,1.677],[4.824,.956,'wood']]});
  fill(-68.687,south,front,end);
  frame(front+.115,end-2.427,H,()=>{
    box(0,.021,.123,1.654,.035,.529,'#373438',marble);
    label('安全出口',0,2.504,.012,.478,.148,0,'#44765e','#eef5ef')
  });
  // The exterior lining stays behind the dark panes.
  frame(c,end-.102,PI,()=>{
    solid(0,.512,0,w-.034,1.025,.171,offwhite);
    box(0,1.998,.037,w-.413,1.94,.17,'#312f39',metal);
    for(const k of sides){
      const u=k*(w-.577)/4;
      box(u,2.561,.124,(w-.729)/2,.601,.021,'#7d8082',metal);
      quad(u,2.561,.139,(w-.738)/2,.599,'#9ba8b5',pane);
      box(u,1.631,.129,(w-.729)/2,1.006,.026,'#5b6169',metal);
      quad(u,1.631,.148,(w-.734)/2,1.002,'#a2aeba',pane)
    }
    box(0,1.027,.186,w-.342,.057,.304,'#e8dccc',marble);
    box(0,2.183,.145,w-.411,.131,.088,iron,metal);
    for(const k of sides)box(k*(w-.361)/2,2.02,.026,.125,1.972,.261,offwhite)
  });
  box(c,3.64,end-depth/2,w-.15,.117,depth,'#f9f6f0',soffit);
  for(let i=0;i<4;i++)linear(c,end-1.246-2.289*i,3.57,1.172,.192,H);
  zone('西南教室尽端走廊',c,end-depth/2,w,depth)
}

// A long narrow return beyond room 203 and a separate transverse corridor.
// One cannot walk directly through the opaque back of either screening room.
function northReturns(){
  const h=clear(2);
  room(2,'西翼北端与演播厅侧廊');
  wall(2,-68.683,-16.676,-45.269,-16.676,{doors:[[3.687,1.195],[10.057,1.349],[17.352,1.217]]});
  wall(2,-45.269,-16.676,-45.269,-33.917,{doors:[[6.916,1.454,'wood'],[14.259,1.563,'wood']]});
  wall(2,-45.269,-33.917,-42.291,-33.917);
  wall(2,-42.291,-33.917,-42.291,-21.709,{doors:[[2.285,1.008],[10.179,1.39,'wood']]});
  fill(-68.674,-36.565,-45.269,-16.676);fill(-45.269,-36.565,-41.029,-33.917);
  fill(-42.291,-33.917,-41.036,-21.715);
  wall(2,-33.49,-21.705,-42.295,-21.705);
  fill(-41.017,-29.596,-33.497,-21.716);
  wall(2,-33.49,-30.46,-33.49,-22.661);
  wall(2,-33.49,-22.661,-27.931,-22.661);
  wall(2,-27.931,-22.661,-27.931,-13.383,{doors:[[2.617,1.238],[6.64,1.28]]});
  wall(2,-34.155,-13.383,-27.931,-13.383,{stone:true});
  fill(-34.132,-22.351,-27.931,-13.383);
  // Black inset frame at the end of the corridor with its high interior light.
  frame(-43.78,-33.795,0,()=>{
    box(0,1.988,0,1.926,1.827,.097,'#393b43',metal);
    for(let k of sides){
      quad(0,1.988+k*.431,.054,1.818,.797,k===1?'#a4aaac':'#6f777d',pane);
      box(.862*k,1.995,.065,.011,1.691,.012,steel,metal)
    }
    box(0,1.968,.061,1.837,.058,.031,iron,metal);
    box(0,1.039,.048,1.953,.047,.181,'#898a88',marble)
  });
  artwork(-45.27,-26.533,H,3,4);
  artwork(-42.291,-26.852,-H,3,2);
  artwork(-55.151,-16.676,0,2,8);
  trimEnd(-43.79,-25.346,0,2.958,17.09,h);
  trimEnd(-55.446,-15.071,H,25.957,2.839,h);
  head(2,-43.79,-16.707,PI,2.993);
  zone('演播厅侧廊',-43.778,-25.346,2.943,17.09);
  // High window and wall on the outside of the waiting bay.
  wall(2,-64.061,-13.539,-64.061,-5.072,{stone:true});
  wall(2,-68.716,-5.072,-64.061,-5.072,{stone:true});
  wall(2,-64.061,-13.539,-68.716,-13.539,{doors:[[2.541,1.3]]});
  fill(-68.716,-13.539,-64.061,-5.072);
  artwork(-64.061,-9.402,H,3,2);
  // Two clear longitudinal passages around the lifts, not mirrored ends.
  room(2,'东翼北端与折返廊');
  washroomBlock(2,1,28.24,-24.102,-13.234,33.652,[3.76,6.892],h);
  wall(2,28.24,-24.102,24.852,-24.102);
  wall(2,24.852,-24.102,24.852,-32.406,{stone:true});
  wall(2,28.24,-13.234,34.745,-13.234,{stone:true});
  wall(2,34.745,-28.788,34.745,-13.234,{stone:true,doors:[[3.419,1.231],[9.552,1.43,'wood']]});
  fill(24.852,-32.406,30.995,-24.102);
  fill(28.24,-29.546,34.745,-24.102);fill(33.74,-24.102,34.745,-13.234);
  wall(2,34.745,-28.788,41.062,-28.788);
  wall(2,41.062,-28.788,41.062,-30.484);
  wall(2,41.062,-30.484,42.224,-30.484);
  wall(2,42.224,-30.484,42.224,-34.144);
  wall(2,42.224,-34.144,45.175,-34.144);
  wall(2,45.175,-34.144,45.175,-27.444,{doors:[[2.148,1.189]]});
  wall(2,45.175,-27.444,41.732,-27.444);
  wall(2,41.732,-27.444,41.732,-22.073,{stone:true});
  wall(2,41.732,-22.073,45.621,-22.073);
  wall(2,45.621,-22.073,45.621,-19.494,{doors:[[1.282,1.34,'wood']]});
  wall(2,45.621,-19.494,41.732,-19.494);
  wall(2,41.732,-19.494,41.732,-16.647);
  wall(2,41.732,-16.647,68.765,-16.647,{doors:[[3.187,1.428],[9.599,1.282],[16.091,1.36],[22.993,1.299]]});
  fill(41.074,-36.521,68.723,-34.144);fill(41.074,-34.144,42.224,-30.484);fill(45.175,-34.144,68.723,-22.073);
  fill(41.736,-27.444,45.175,-22.073);fill(45.621,-22.073,68.723,-16.647);
  fill(41.736,-19.494,45.621,-16.647);
  trimEnd(54.971,-15.402,H,27.012,2.386,h);
  artwork(48.149,-16.647,0,2,5);
  artwork(60.984,-16.647,0,2,0);
  head(2,41.704,-15.465,H,2.462);
  zone('东翼北廊',54.85,-15.434,26.315,2.435);
  // The floor plan shows a recess opening to the eastern passage at the
  // 185 / 186 turn. Keep the opaque gallery wall facing the central stair.
  wall(2,41.701,-14.225,41.701,east.north,{stone:true,doors:[[5.815,1.483,'wood']]});
  wall(2,68.714,-14.225,41.701,-14.225,{doors:[[4.109,1.424],[10.275,1.34],[17.506,1.398],[23.76,1.463]]});
  wall(2,41.701,east.north,east.end,east.north);
  fill(41.701,-14.225,east.screen,east.north);
  fill(east.screen,-14.225,68.714,east.header);
  wall(2,35.149,3.863,35.149,.312,{stone:true});
  wall(2,35.149,-2.584,35.149,-5.943,{stone:true});
  head(2,35.162,-1.136,H,2.943,2.824);
  sofa(30.01,-1.379,H,'#55768b',3);
  artwork(28.318,-1.184,H,3,2);
  zone('东廊凹厅',31.72,-1.051,6.81,9.786)
}
export function secondPerimeter(){
  vestibule();northReturns()
}

// 3F. The two return corridors run between the lift fronts and the
// reading rooms. They do not continue behind the blinds of room 302.
function thirdSouth(){
  const h=clear(3);
  room(3,'302 两侧回廊');
  wall(3,28.04,2.734,28.04,20.057,{doors:[[4.679,1.264],[11.036,1.372],[15.819,1.174]]});
  wall(3,29.868,20.057,28.04,20.057);
  wall(3,29.868,20.057,29.868,22.149);
  wall(3,29.868,22.149,21.367,22.149,{doors:[[2.06,1.806,'wood']]});
  wall(3,21.367,22.149,21.367,20.53);
  washroomBlock(3,-1,28.093,11.063,17.365,34.039,[3.151],h);
  wall(3,-28.093,11.063,-34.259,11.063);
  wall(3,-34.259,11.063,-34.259,17.365,{doors:[[4.413,1.035]]});
  wall(3,-34.259,17.365,-28.093,17.365);
  // The transverse public passage continues past the service return.
  wall(3,-33.037,19.23,-33.037,20.448);
  wall(3,-34.259,19.23,-33.037,19.23);
  wall(3,-34.259,19.619,-34.259,19.23);
  wall(3,-33.65,20.448,-33.037,20.448);
  wall(3,-33.65,20.448,-33.65,22.498);
  wall(3,-21.094,22.498,-33.65,22.498,{doors:[[2.717,1.64,'wood'],[9.378,1.338]]});
  wall(3,-21.094,20.53,-21.094,22.498);
  for(const s of sides){
    trimEnd(s*26.849,15.865,0,2.226,9.183,h);
    head(3,s*26.871,11.183,0,2.352,2.846)
  }
  trimEnd(-27.362,21.51,H,1.89,12.271,h);
  trimEnd(25.616,21.317,H,1.459,8.423,h);
  fill(-34.259,19.23,-33.037,20.448);
  fill(-41,19.619,-33.65,23.208);
  fill(-33.65,22.498,-21.094,23.208);
  fill(-21.094,20.53,21.367,29.39);
  fill(21.367,22.149,29.868,23.208);
  fill(28.04,2.734,41.04,20.057);
  fill(29.868,20.057,41.04,23.208);
  for(const s of sides)fill(s<0?-30.861:21.367,23.208,s<0?-21.094:30.861,29.398)
}
function thirdWest(){
  room(3,'西借阅区天井北廊');
  const h=clear(3);
  // Cameras 153–161 run on the far side of the court. Allow the
  // corridor to turn south at both ends and follow the railing.
  wall(3,-68.692,-16.554,-42.537,-16.554,{doors:[[4.588,1.452],[11.302,1.452],[18.019,1.452]]});
  wall(3,-42.537,-16.554,-42.537,-13.106);
  wall(3,-42.537,-13.106,-28.093,-13.106,{doors:[[6.041,1.313],[12.246,1.337]]});
  wall(3,-28.093,-13.106,-28.093,-22.314,{doors:[[2.074,1.178],[6.954,1.309]]});
  wall(3,-30.543,-22.314,-28.093,-22.314);
  fill(-68.692,-36.437,-42.537,-16.554);fill(-42.537,-36.437,-41.012,-29.48);
  fill(-42.537,-29.48,-30.543,-13.106);
  fill(-30.543,-22.314,-28.093,-13.106);
  trimEnd(-55.714,-15.157,H,2.534,25.923,h);
  trimEnd(-26.871,-17.665,0,2.196,8.951,h);
  for(let i=0;i<3;i++)artwork(-60.746+i*6.72,-16.554,0,2,i*2);
  wall(3,-34.259,19.619,-42.537,19.619,{doors:[[2.46,1.351]]});
  wall(3,-42.537,19.619,-42.537,28.557);
  wall(3,-42.537,28.557,-41.167,28.557);
  wall(3,-41.167,28.557,-41.167,32.167,{doors:[[1.748,1.594,'wood']]});
  wall(3,-41.167,32.167,-41.875,32.167);
  wall(3,-41.875,32.167,-41.875,36.548);
  fill(-42.537,19.619,-41.006,28.557);
  fill(-41.875,32.167,-41.036,36.548);
  trimEnd(-44.031,24.527,0,2.694,8.571,h);
  zone('天井北廊',-55.714,-15.156,25.926,2.658)
}
function thirdEast(){
  room(3,'艺术大厅外回廊');
  // The photograph bay is a cul-de-sac. Walk out below it to reach
  // the two red walls of the gallery, not the hollow east podium.
  const h=clear(3);
  washroomBlock(3,1,28.041,-22.846,-13.104,33.511,[3.192,5.784],h);
  wall(3,28.041,-22.846,33.701,-22.846);
  wall(3,28.041,-13.104,34.974,-13.104,{stone:true});
  wall(3,34.974,-13.104,34.974,-13.856);
  wall(3,33.655,-22.846,33.655,-13.104);
  fill(33.655,-22.846,34.974,-13.104);
  fill(30.543,-29.41,41.28,-26.452);
  fill(33.701,-26.452,41.28,-22.846);
  trimEnd(26.838,-17.704,0,2.193,8.932,h);
  artwork(31.477,-13.104,0,3,4);
  // A small alcove off the east exhibition walk is shallower than the
  // passage on its north side. The gallery beyond already has a red wall.
  wall(3,33.703,-5.693,33.703,2.734,{stone:true});
  wall(3,33.703,-5.693,35.049,-5.693);
  wall(3,33.703,2.734,28.04,2.734);
  fill(33.703,-5.693,35.012,2.734);
  fill(35.012,2.495,41.04,23.208);
  fill(41.04,2.495,68.655,36.582);
  fill(58.147,-13.81,68.655,2.495);
  fill(41.324,-36.561,68.78,-34.322);
  fill(41.324,-34.322,42.97,-20.225);
  fill(34.974,-22.846,41.324,-20.231);
  fill(41.396,-20.231,42.97,-13.82);
  artwork(33.703,-1.511,-H,3,6);
  zone('东侧展陈回廊',30.126,-1.381,6.905,8.095)
}
export function thirdPerimeter(){
  thirdSouth();thirdWest();thirdEast()
}

// Distance to the public face, then functional bay breaks measured from
// the atrium end of each core. Order NW, NE, SW, SE. Coordinates are
// registered to our fixed tower, not a survey of door centre lines.
// The visible leaf is centred in its bay unless there is a measured offset.
const upperBays={
  4:[[28.002],[28.014,2.79,5.29],[28.004,2.98,6.09],[28.331]],
  5:[[28.412],[28.249,2.77,5.39],[28.083,2.83,5.65],[28.246,4.82]],
  6:[[28.054,4.69],[28.122,3.11,5.29],[28.047,3.12,5.46],[28.124]],
  7:[[28.218,4.58],[28.246,3.00,5.29],[28.219,2.73,5.61],[28.245]],
  8:[[27.861,4.84],[28.182,2.94,5.16],[28.167,2.85,5.37],[28.179]]
};
export function upperReturn(f,s,k,z,depth,coreFace){
  const h=clear(f),service=s===k;
  const [face,...cuts]=upperBays[f][(k>0?2:0)+(s>0?1:0)];
  const x=s*face,a=Math.min(z,z+k*depth),b=a+depth;
  const end=s*(service?30.903:31.326),bays=[0,...cuts,depth],doors=[];
  for(let i=0;i+1<bays.length;i++){
    const at=(bays[i]+bays[i+1])/2;
    doors.push([s===k?at:depth-at,service?1.475:i===1?1.065:1.193])
  }
  doors.sort((a,b)=>a[0]-b[0]);
  // Both ends previously stopped at the aisle wall. The collision
  // volume now has solid, full-height end faces to the perimeter lining.
  if(service)wall(f,x,s>0?a:b,x,s>0?b:a,{doors,d:.151});
  else washroomBlock(f,s,face,a,b,31.231,cuts,h);
  wall(f,Math.max(x,end),a,Math.min(x,end),a);
  wall(f,Math.min(x,end),b,Math.max(x,end),b);
  if(service)fill(Math.min(x,end),a,Math.max(x,end),b);
  const width=face-coreFace,center=s*(coreFace+width/2),mid=(a+b)/2;
  plane(center,.029,mid,width-.129,depth,'#e9dfce',floorTile);
  trimEnd(center,mid,0,width-.161,depth-.162,h);
  head(f,center,z+k*(depth-.138),0,width-.047,2.802);
  frame(center,z,k<0?0:PI,()=>{
    label(service?'安全出口':'洗手间',0,2.743,.026,1.07,.264,0,'#274569',white);
    for(const t of sides)box(t*.39,(h+2.859)/2,0,.013,h-2.859,.013,steel,metal)
  });
  zone((k<0?'北':'南')+(s<0?'西':'东')+'侧廊',center,mid,width,depth);
  tally('上层侧廊端墙',2)
}

// Tall return on the east of the A/B/C reception rooms. The stone stops
// at the high dark band in the public panorama. There is no door from
// reception directly onto the flight. Use local +z toward the observer.
function lightBand(x,z,a,width,bays,passage=0){
  const base=5.717,top=8.112,h=9.719;
  frame(x,z,a,()=>{
    // The cross hall enters below the glazing on the north side.
    // Keep the underside of the header high enough for the aisle.
    const widthLow=width-passage,dx=-passage/2;
    box(dx,base/2,0,widthLow,base,.191,tile,marble);
    if(passage)box(widthLow/2,(base+clear(1))*.5,0,passage,base-clear(1),.198,tile,marble);
    box(0,(top+h)/2,0,width,h-top,.193,tile,marble);
    box(0,(top+base)/2,-.083,width,top-base,.032,'#302f37',metal);
    box(dx,.062,.1,widthLow,.124,.025,'#ae9c81',metal);
    for(let j=.597;j<base-.19;j+=.61)box(dx,j,.097,widthLow,.004,.004,'#c5b9a7',marble);
    for(let j=1;j<bays;j++)if(j*width/bays<widthLow)box((j/bays-.5)*width,base/2,.097,.004,base,.004,'#c9bdaa',marble);
    const m=width/bays;
    for(let i=0;i<=bays;i++){
      const u=(i-bays/2)*m;
      box(u,(top+base)/2,.002,.076,top-base,.151,'#28282f',metal);
      if(i<bays){
        quad(u+m/2,(top+base)/2,.018,m-.069,top-base-.092,i%3?'#535560':'#625b53',pane);
        box(u+m/2,base+.206,.005,m-.09,.023,.09,'#7c8080',metal);
        if(i%2)box(u+m/2,top-.386,-.021,.447,.037,.029,'#ffe7be',lamp)
      }
    }
    for(const y of [base,top])box(0,y,.034,width,.101,.217,'#282729',metal);
    for(let i=1;i<=3;i++){
      const u=(i*.25-.5)*width;
      if(u>widthLow-width/2-.12)continue;
      box(u,4.105,.118,.383,.378,.069,'#e6ded1',marble);
      pipe([u,4.105,.151],[u,4.105,.183],.108,'#525353',metal,16)
    }
  })
}
export function firstPerimeter(door){
  const h=clear(1);
  room(1,'东廊与接待室');
  const {north,south,screen,header,reception,start,end}=east;
  const l=41.652,m=47.101,r=54.006,d=screen;
  // Registered public fronts and opaque partitions; the unsurveyed
  // interiors are not opened to the visitor.
  wall(1,l,reception,l,north,{stone:true});
  for(const x of [m,r])wall(1,x,reception,x,north);
  for(const [a,b,u,title] of [[l,m,44.723,'接待室 C'],[m,r,50.69,'接待室 B'],[r,d,56.86,'接待室 A']]){
    wall(1,u-.867,reception,a,reception,{stone:true});
    wall(1,b,reception,u+.867,reception,{stone:true});
    door(u,reception,PI,h,title,1.471,true);
    const plate=u+1.262;
    box(plate,1.285,reception-.121,.118,.222,.039,'#52535b',metal);
    box(plate,1.338,reception-.142,.082,.042,.012,'#83c4ea',lamp);
    zone(title,(a+b)/2,reception-.633,b-a,1.126)
  }
  fill(l,reception,d,north);
  // Solid one-storey cheek facing the long bypass. This passage reaches
  // the side door of the auditorium; a doorway behind the stair would not.
  wall(1,l,north,end,north);
  wall(1,end,north,end,south,{stone:true});
  wall(1,end,south,41.329,south);
  // Full-height reveal to the foyer, with the through passage on the north.
  lightBand(screen,(north+header)/2,H,north-header,11,reception-header);
  // The high panes look into the foyer. The flight itself has two
  // continuous stone side walls all the way up to the timber soffit.
  box((end+screen)/2,4.862,north,screen-end,9.724,.191,tile,marble);
  for(let i=1;i<14;i++)box(end+i*(screen-end)/14,4.861,north+.097,.004,9.721,.005,'#c4baad',marble);
  for(let i=1;i<16;i++)box((end+screen)/2,i*.601,north+.097,screen-end,.004,.005,'#c4baad',marble);
  block(screen,(north+reception)/2,.209,north-reception);
  block((end+screen)/2,north,screen-end,.196);
  const endCap=9.719;
  box((screen+68.715)/2,(h+endCap)/2,header,68.715-screen,endCap-h,.202,tile,marble);
  for(const u of [61.351,64.11,67.122])door(u,header+.101,0,h,'',1.281,true);
  for(let j=0;j<4;j++)linear(screen+1.138+j*2.19,header+.173,h+.275,.711,.102);
  // Stone-clad back wall of the stair rises past the upper landing.
  const w=start-end;
  box((start+end)/2,endCap/2,south,w,endCap,.182,tile,marble);
  block((start+end)/2,south,w,.19);
  for(let i=1;i<14;i++)box(end+i*w/14,endCap/2,south-.093,.004,endCap,.005,'#c4baad',marble);
  for(let i=1;i<16;i++)box((start+end)/2,i*.601,south-.093,w,.004,.005,'#c4baad',marble);
  for(let j=0;j<2;j++){
    const x=start+.628+j*.277;
    pipe([x,.026,auditorium.entry-.32],[x,.573,auditorium.entry-.32],.093,'#b12833',metal,12);
    box(x,.592,auditorium.entry-.32,.105,.072,.077,iron,metal);
    block(x,auditorium.entry-.32,.223,.218)
  }
  box(start+.779,1.61,auditorium.entry-.179,.634,.793,.038,'#b93539',metal);
  box(start+.779,1.572,auditorium.entry-.203,.545,.599,.022,'#f2e9de',flat);
  // The north end of the narrow approach turns into a short cross hall.
  room(1,'接待走廊北端');
  wall(1,41.112,-34.376,58.378,-34.376,{doors:[[1.993,1.485],[8.506,1.376],[14.974,1.545]]});
  wall(1,58.378,-34.376,58.378,-30.228);
  fill(41.112,-36.552,68.73,-34.376);
  fill(58.378,-34.376,68.73,-30.228);
  artwork(51.911,-30.228,PI,4,1)
}

// The south side of the west stair has a long thin return. Stations
// 26–35 are on the SOUTH side of the rooms, followed by 38–43 at their
// west end. Keep the extra width needed at the east turn within the
// existing podium outline, where the plan projects past the facade.
export function firstWest(){
  const h=clear(1);
  room(1,'木阶梯西侧与南回廊');
  const west=-59.601,east=-43.927,lo=11.158,hi=31.951;
  wall(1,west,lo,west,hi,{doors:[[3.761,1.304],[7.846,1.321],[11.922,1.302],[15.985,1.327]]});
  wall(1,west,hi,east,hi,{doors:[[3.711,1.411],[8.548,1.417],[13.428,1.376]]});
  wall(1,east,hi,east,lo,{doors:[[7.941,1.478],[12.068,1.466],[16.205,1.426]]});
  wall(1,east,lo,west,lo);
  fill(west,lo,east,hi);
  wall(1,-61.847,hi,-61.847,11.362);
  wall(1,-67.676,hi,-61.847,hi);
  wall(1,-67.676,36.533,-67.676,hi);
  fill(-68.691,11.362,-61.847,hi);
  fill(-68.691,hi,-67.676,36.53);
  wall(1,-41.029,34.278,-64.768,34.278,{doors:[[2.654,1.363],[10.716,1.407],[18.717,1.382]]});
  wall(1,-64.768,34.278,-64.768,36.563);
  fill(-64.768,34.278,-41.023,36.514);
  trimEnd(-66.145,34.368,0,2.628,4.357,h);
  // The visible end is closed at the facade. No new exterior exit.
  artwork(-61.847,21.525,H,3,2);
  for(const x of [-55.742,-47.714])artwork(x,34.278,PI,3,2);
  zone('木阶梯西侧通道',-60.725,21.51,2.182,20.68);
  zone('西翼南回廊',-54.127,33.121,26.916,2.307)
}

// Poses 177–179 lie inside the east lobby, and 171–176 continue in a
// straight line through the No. 1 hall. Its floor is visible in the
// overhead view. It is separate from the large tiered auditorium.
export function eastLobby(){
  const h=clear(1);
  room(1,'一号报告厅外廊');
  wall(1,25.733,10.946,17.459,10.946,{stone:true});
  wall(1,25.733,18.429,25.733,10.946,{stone:true,doors:[[5.821,1.318]]});
  fill(17.397,10.946,25.716,18.432);
  zone('东侧大厅',25.839,6.842,16.736,8.132);
  zone('一号报告厅外廊',30.365,12.321,7.595,3.078);
  // Plain walls with flush skirting. Leave the open floor of the waiting
  // area clear. The finish, lights and the door sizes are estimates.
  artwork(21.623,10.946,PI,3,2);
  trimEnd(21.517,6.845,0,7.889,7.865,h);
  frame(25.613,7.12,0,()=>{
    box(0,2.711,0,.094,.112,7.645,'#dedbd5',metal);
    box(0,3.217,0,.189,.957,7.647,'#ebe8e1',flat)
  });
  room(1,'一号报告厅');
  const x=29.161,z=14.105,w=2.171,r=34.216;
  wall(1,x-w/2,z,25.733,z);
  wall(1,r,z,x+w/2,z);
  head(1,x,z,0,w,2.511);
  for(const s of sides){
    const u=x+s*(w/2-.133);
    solid(u,1.199,z+.562,.076,2.398,1.032,'#c79b67',wood);
    box(u,1.527,z+.773,.092,.806,.305,'#54545a',metal);
    box(u,1.531,z+.774,.099,.77,.266,'#78828f',pane);
    pipe([u-s*.112,1.002,z+.893],[u-s*.112,1.291,z+.893],.02,steel,metal);
    box(u,1.146,z+.9,.232,.024,.031,steel,metal)
  }
  label('1 号报告厅',x,2.856,z-.189,1.216,.302,PI,'#244975',white);
  mark('1 号报告厅',x,14.571);
  // Step the enclosure at the connector to respect the retained facade.
  wall(1,r,14.106,r,23.205,{doors:[[4.57,1.283]]});
  wall(1,25.733,29.082,25.733,18.428);
  wall(1,30.945,29.075,25.738,29.075,{doors:[[2.408,1.737,'wood']]});
  for(const q of [16.311,20.906])panelPhoto(34.344,1.636,q,1.754,1.027,'campus'+(q>18?12:14),H);
  trimEnd(29.979,18.605,0,8.143,8.761,h);
  trimEnd(28.334,26.137,0,4.951,5.709,h);
  zone('一号报告厅',29.97,18.64,8.261,8.819);
  zone('一号报告厅',28.279,26.162,4.968,5.739);
  // The landing on the other side of the building has a shallow blind
  // niche by the western return, not a mirror of the east waiting room.
  room(1,'西侧支廊凹厅');
  wall(1,-25.561,11.343,-25.561,16.837);
  wall(1,-25.561,16.837,-21.406,16.837);
  wall(1,-21.406,16.837,-21.406,18.446,{doors:[[.826,1.053]]});
  fill(-25.561,11.342,-17.377,16.837);
  fill(-21.406,16.837,-17.377,18.446)
}
