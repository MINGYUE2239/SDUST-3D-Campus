// SDUST Library and Information Center. Local coordinates in metres, +Z is south.
// Exterior massing and screens informed by https://jijian.sdust.edu.cn/info/1168/1854.htm
// and https://www.sdust.edu.cn/info/1034/6759.htm .
// The built portal is based on the south elevation photograph in
// https://library.qust.edu.cn/info/1042/3274.htm . No photo textures are used.
// As-built flank, north elevation and roof based on the campus construction
// office photograph https://jijian.sdust.edu.cn/info/1151/2529.htm .
import {libraryApproach} from './library-approach.js';
import {libraryFinishes} from './library-materials.mjs';
export function buildLibrary(api) {
  const finishes=libraryFinishes();
  const b = (...a) => api.box(...a);
  const pane = (...a) => (api.glass || api.box)(...a);
  const rod = (...a) => api.rod?.(...a);
  const limestone = '#e0d0bd', ivory = '#e5d9c9', edge = '#afa394', steel = '#303939';
  const red = '#894d4c', copper = '#9c6058', oxidized = '#552929', shaded = '#743e3f';
  const glass = '#548193', deep = '#28373e', light = '#567480', frame = '#959c9e';
  const stairs = '#838181', paving = '#aba69d', warm = '#988164';
  const china = ['#e6dac7','#e4d6c6','#dfd3c1','#e2d6c4','#e3d6c0','#e5d7c7','#ddd2c1'];
  const blue = ['#628999','#5e8296','#608aa1','#658899','#628995','#658b9e'];
  const anthracite = '#2b353d', aluminum = '#aab0ae';
  const hash = (i,j,n) => Math.floor((.5+.49999*Math.sin(12.39*i+75.376*j+1.4))*n);
  const mat = (i,j) => china[hash(i,j,china.length)];
  const mirror = [-1, 1];
  const wingZ=38.5;
  // 2025 project sheet p. 7, not a measured vertical survey.
  // https://www.governbond.org.cn/uploadFiles/37/attachFiles/202503/46bc9354-2985-4aab-816f-ddde340eb178.pdf#page=7
  // 0.60 m above grade, storeys 1/2: 5.4/6, 3–11: 5, 12/13: 4.2 m.
  // Southern openings and planters: SDUST /1034/26449.htm and /1415/24659.htm.
  const levels=[.6,6,12,17,22,27,32,37,42,47,52,57,61.2,65.4];
  // Surface-aligned box, with u along the wall and v measured outwards from its face.
  function face(axis, side, origin) {
    return (u,y,v,w,h,d,c,isGlass=false) => {
      const draw = isGlass ? pane : b;
      if(axis === 'x') draw(side*(origin+v),y,u,d,h,w,c);
      else draw(u,y,side*(origin+v),w,h,d,c);
    };
  }
  function border(f, u, lo, hi, w, t, out, depth, color, bottom=true) {
    f(u,hi-t/2,out,w,t,depth,color);
    if (bottom) f(u,lo+t/2,out,w,t,depth,color);
    const h=hi-lo-t*(bottom?2:1);
    for(const s of mirror) f(u+s*(w-t)/2,hi-t-h/2,out,t,h,depth,color);
  }
  function glazing(f,u,lo,hi,w,divs,out,base,bar,barwidth=.105) {
    f(u,(lo+hi)/2,out,w,hi-lo,.18,base,true);
    for(let i=0;i<=divs;i++) f(u-w/2+i*w/divs,(hi+lo)/2,out+.14,barwidth,hi-lo,.12,bar);
    if(hi-lo>4.8)f(u,lo+(hi-lo)*.55,out+.165,w,.076,.135,bar);
    if(hi-lo>8)f(u,lo+(hi-lo)*.82,out+.165,w,.061,.135,bar);
  }
  // Staggered brick-red screens hang outside the blue curtain walls.
  function weave(f,u,lo,hi,w,ncols,nrows,out,vertical=false) {
    const dx = w/ncols, dy=(hi-lo)/nrows;
    if (vertical) {
      for(let i=0;i<=ncols;i++)
        f(u-w/2+dx*i,(lo+hi)/2,out,.205,hi-lo,.58,i%2?shaded:red);
      for(let j=0;j<nrows;j++) for(let i=0;i<ncols;i++) {
        // Aluminium cassettes staggered by half a storey, each with a projecting sill.
        const x=u-w/2+(i+.5)*dx, y=lo+(j+(i%2===(ncols===13?0:1)?.69:.19))*dy;
        f(x,y,out-.008,dx-.17,dy*.234,.415,[red,'#8f5457','#895252','#865053'][hash(i,j,4)]);
        f(x,y+dy*.125,out+.067,dx-.125,.083,.565,'#a87469');
        if(j===0 && i%2===0 || j===nrows-1 && i%2===1)continue;
        f(x,y-dy*.123,out+.079,dx-.165,.069,.502,oxidized);
      }
    } else {
      for(let j=0;j<=nrows;j++)
        f(u,lo+j*dy,out,w,.247,.39,j%2?red:shaded);
      for(let j=0;j<nrows;j++) {
        const offset=(j%2)*.5;
        for(let i=0;i<ncols+(1-offset);i++){
          if(i+offset>ncols) continue;
          f(u-w*.5+(i+offset)*dx,lo+(j+.5)*dy,out+.015,.297,dy-.215,.32,(i+j)%3?red:shaded);
        }
      }
    }
  }

  // Tower. Recessing the bulkhead allows a continuous parapet and a real roof well.
  // A shell is needed for the walk-through. Leave the upper plant room intact.
  b(0,66.75,-1.5,63,2.7,63,deep);
  b(0,.22,-1.5,63,.44,63,deep);
  b(0,68.18,-1.5,64.9,.46,64.9,edge);
  b(0,68.48,-1.5,63.6,.18,63.6,'#a6aea8');
  for(const s of mirror) {
    // 65.6 m outer frame, tall narrow limestone fins, and the central lattice.
    const f=face('z',s,31.5-1.5*s);
    // Match the openings in every layer of the curtain wall, including the
    // back pan. Entrances are on different floors on either side of the tower.
    const opening=s===1?8.55:1.95,head=s===1?9.21:4.91;
    for(const side of mirror)f(side*(32.4+opening)/2,34.45,.15,32.4-opening,68.9,.35,glass,true);
    f(0,(68.9+head)/2,.15,opening*2,68.9-head,.35,glass,true);
    if(s===1)f(0,3,.15,opening*2,6,.35,glass,true);
    // The southern screens are measured independently from the north.
    // Two ground views resolve 13 red openings. The aerial shows 13 fins
    // and 14 gaps per stone bay, and three glazed bays beside the screen.
    const south=s===1,half=south?13.36:12.08;
    const screen=south?9.60:8.53, reveal=south?7.12:6.6;
    const inner=south?15.78:14.28, outer=30.475;
    const pier=(half+inner)*.5, pierWidth=inner-half;
    const window=(outer+inner)*.5, width=outer-inner;
    const count=south?13:15, spacing=width/(count+1);
    const bay=(half-screen)/3;
    for(let j=3;j<levels.length-1;j++) {
      const lo=levels[j],h=levels[j+1]-lo;
      f(0,lo+.58*h,.412,half*2,.84*h,.18,blue[(j+1)%6],true);
      f(0,lo+.08*h,.515,half*2,.16*h,.16,'#405666',true);
      for(const t of [.16,.4,.815,.988])
        f(0,lo+h*t,.56,half*2,.079,.145,steel);
      for(const k of mirror) {
        for(let m=0;m<3;m++) {
          const x=k*(screen+(m+.5)*bay);
          f(x,lo+.604*h,.54,bay-.06,.396*h,.066,blue[hash(j+k,m,6)],true);
          if(hash(m+5*k,j,7)===1)f(x,lo+.497*h,.55,bay-.12,h*.161,.061,'#92afb6',true);
        }
        if(j%3===0)f(k*(half-1.5*bay),lo+.782*h,.566,3*bay,.09,.075,'#718991');
      }
    }
    // At roof level there is a shallow band behind the parapet, not
    // an extra storey. The last two main levels are visibly shorter.
    f(0,66.58,.427,half*2,2.36,.188,'#3f616d',true);
    f(0,67.025,.554,half*2,1.121,.133,'#84a09f',true);
    f(0,66.44,.562,half*2,.082,.139,steel);
    for(let i=-7;i<=7;i++)f(i*screen/7,42.38,.62,.077,50.76,.13,steel);
    for(const k of mirror) {
      for(let j=1;j<=3;j++)f(k*(screen+j*bay),42.38,.62,.077,50.76,.13,steel);
      f(k*31.65,34.95,1.01,2.35,69.9,2.5,limestone);
      f(k*pier,42.275,1.03,pierWidth,50.97,2.44,limestone);
      f(k*window,40.16,.61,width,54.88,.15,deep,true);
      for(let j=2;j<levels.length;j++){
        const lo=levels[j],h=(levels[j+1]??67.76)-lo;
        f(k*window,lo+h*.108,.75,width,.143*h,.14,'#465963');
        f(k*window,lo+h*.442,.72,width,.078,.1,'#7895a5');
        f(k*window,lo+h*.305,.73,width,.251*h,.11,'#839da6',true);
        if(south&&j!==13)for(let m=1;m<=count;m+=2)
          f(k*(inner+m*spacing),lo+h*.63,.785,.099,h*.728,.081,frame);
      }
      for(let j=1;j<=count;j++){
        const x=k*(inner+j*spacing);
        // Narrow front return. Deep opaque fins close the windows at the
        // oblique sight lines from the entrance plaza (plate R).
        f(x,40.13,south?2.044:1.47,.365,55.16,south?.402:1.55,mat(j,k));
        f(x+k*.194,40.13,south?2.021:1.67,.04,55.12,south?.374:1.08,'#b2a89b');
        if(south)for(let level=2;level<levels.length;level++)
          f(x,levels[level]+.82,1.264,.172,.186,1.235,'#687072');
        for(let level=0;level<14;level++)
          f(x,14.28+3.91*level,2.26,.369,.031,.026,'#a39789');
      }
      for(let j=0;j<101;j++) {
        const y=13.04+.54*j;
        f(k*31.65,y,2.269,2.345,.015,.023,'#b9aa9a');
        if(y>16.84)f(k*pier,y,2.261,pierWidth,.015,.023,'#b9aa9a');
        const shift=(j%2?1:-1)*.284;
        f(k*31.65+shift,y-.27,2.27,.016,.53,.019,'#c4b4a4');
        if(y>17.1)f(k*pier+shift,y-.27,2.27,.016,.53,.019,'#c4b4a4');
      }
      f(k*23.35,11.64,1.12,14.72,1.96,2.18,limestone);
      f(k*15.14,14.71,.89,1.71,4.14,2.06,limestone);
      glazing(f,k*23.32,4.26,10.65,14.59,9,.69,'#476377',steel);
      f(k*23.32,7.97,1.12,14.53,.38,.79,ivory);
      f(k*23.32,2.1,.84,14.59,4.2,1.55,edge);
      for(let j=0;j<8;j++) f(k*(16.74+j*1.83),2.29,1.67,.81,2.88,.19,deep);
    }
    f(0,68.88,1.05,65.72,2.24,2.48,ivory);
    f(0,69.95,1.03,65.78,.10,2.51,limestone);
    const lo=south?18.35:16.7,thick=screen-reveal;
    border(f,0,lo,65.35,2*screen,thick,1.83,1.91,red,!south);
    border(f,0,lo+.48,64.95,2*screen-.63,.105,2.86,.19,copper,!south);
    weave(f,0,lo+.34,65.35-thick+.06,2*reveal,south?13:14,south?9:10,1.69,true);
    for(let j=0;j<17;j++){
      for(const k of mirror) f(k*(screen+reveal)/2,lo+1.12+j*2.739,2.798,thick-.04,.031,.03,'#542e2d');
    }
    for(let j=-15;j<=15;j++) f(j*2.035,68.88,2.299,.034,2.18,.034,'#b0a494');
    if(s===1)continue;
    // North lobby.
    const sill=1.08;
    glazing(f,0,4.91,13.45,27.16,14,.85,'#72929c',steel,.135);
    for(const k of mirror)glazing(f,k*7.77,sill,4.91,11.63,6,.85,'#72929c',steel,.135);
    f(0,9.3,1.01,27.00,.17,.20,frame);
    f(0,12.22,1.00,27.0,.12,.2,frame);
    for(let j=-5;j<=5;j++){
      if(!j)continue;
      const x = j*2.12+(j>0?.89:-.89);
      f(x,sill+1.98,1.13,2.04,3.86,.25,Math.abs(j)===5?warm:'#89a6aa');
      f(x-.975,sill+1.97,1.30,.08,3.94,.13,steel);
      if(Math.abs(j)<5)f(x+.75,sill+1.38,1.39,.065,1.30,.10,ivory);
    }
    f(0,sill+4.01,1.25,23.56,.22,.41,steel);
    for(const k of mirror){
      f(k*7.07,sill+2.16,1.36,10.2,.16,.09,'#afbcaf');
      f(k*1.94,sill+1.92,1.4,.105,3.84,.12,steel);
    }
    const portalColor=red, portalTop=15.0;
    border(f,0,sill,portalTop,33.48,3.15,3.10,4.64,portalColor,false);
    border(f,0,sill,portalTop-.12,33.0,.28,5.44,.18,copper,false);
    f(0,portalTop-3.23,3.02,27.05,.15,4.64,oxidized);
    for(const k of mirror)f(k*13.95,(sill+portalTop-3.15)/2,3.4,.58,portalTop-3.15-sill,3.98,oxidized);
    for(let i=-4;i<=4;i++)f(i*2.88,portalTop-3.34,4.85,.98,.09,.21,'#ffecc5');
  }

  // South entry. The as-built doorway has a stepped reveal clad with staggered
  // limestone panels, a suspended soffit, and a dark anodised curtain wall.
  const joint='#998c7a';
  function dressed(x0,x1,y0,y1,z,n,offset=0) {
    const dy=(y1-y0)/n,dx=1.158;
    for(let j=0;j<n;j++){
      let x=x0-((j+offset)%2)*dx*.5,i=0;
      for(;x<x1-.001;x+=dx,i++){
        const xlo=Math.max(x,x0),xhi=Math.min(x+dx,x1);
        if(xhi-xlo<.025)continue;
        const cx=(xlo+xhi)*.5,cy=y0+dy*(j+.5),w=xhi-xlo-.016,h=dy-.015;
        b(cx,cy,z+.018,w,h,.048,'#b9a998');
        finishes.wall(cx,cy,z+.056,w,h,mat(i+offset,j));
      }
    }
  }
  // Two consecutive openings. The side returns alternate half-stone joints.
  // Photo L fixes the visible widths and offsets, not surveyed dimensions.
  const outside=16.375,outerDoor=13.594,innerDoor=12.712;
  const r1=(outside+outerDoor)/2,r2=(outerDoor+innerDoor)/2;
  b(0,17.33,33.01,outside*2,2.70,4.9,joint);
  dressed(-outside,outside,15.98,18.68,35.46,5,1);
  b(0,18.725,33.025,32.79,.09,5.07,ivory);
  b(0,15.408,32.665,outerDoor*2,1.144,4.03,joint);
  dressed(-outerDoor,outerDoor,14.836,15.98,34.68,2);
  for(const k of mirror){
    b(k*r1,10.99,33.01,outside-outerDoor,9.98,4.9,joint);
    dressed(k*r1-(outside-outerDoor)/2,k*r1+(outside-outerDoor)/2,6,15.98,35.46,19,k+1);
    b(k*r2,10.418,32.665,outerDoor-innerDoor,8.836,4.03,joint);
    dressed(k*r2-(outerDoor-innerDoor)/2,k*r2+(outerDoor-innerDoor)/2,6,14.836,34.68,16,k+1);
    for(let i=0;i<19;i++){
      b(k*(outerDoor-.019),6+(i+.5)*9.98/19,35.104,.066,9.98/19-.017,.832,mat(i,k));
      b(k*(outside+.019),6+(i+.5)*9.98/19,33.019,.05,9.98/19-.017,4.91,mat(i+1,k));
    }
    for(let i=0;i<16;i++){
      b(k*(innerDoor-.034),6+(i+.5)*.55225,32.917,.077,.538,3.595,mat(i,k+2));
      for(let v=0;v<3;v++)b(k*(innerDoor-.079),6+(i+.5)*.55225,31.42+(i%2)*.54+v*1.158,.021,.534,.019,'#9c8c7a');
    }
  }
  for(let j=-11;j<=11;j++) {
    b(j*1.181,15.965,35.107,1.163,.061,.842,mat(12,j));
    b(j*1.104,14.802,32.984,1.081,.081,3.51,'#b4aa9c');
    if(j%5===0) {
      for(let k of mirror){
        api.cyl?.(j*1.104,14.749,32.91+k*.93,.093,.093,.045,'#69675e');
        api.cyl?.(j*1.104,14.716,32.91+k*.93,.065,.065,.023,'#ffedc8');
      }
    }
  }
  for(let j=0;j<3;j++) b(0,14.755,31.985+j*.864,25.14,.014,.021,'#706863');
  b(0,14.662,31.177,25.10,.31,.316,anthracite);
  const pitch=25.08/19;
  for(let i=-9;i<=9;i++){
    const x=i*pitch;
    for(let j=0;j<6;j++){
      const c=Math.abs(i)===9 || j===5 ?
        '#35464f' : i%6===0&&j%3===1?'#749fae':['#345b76','#3c627f','#3c657f','#436783'][hash(i+25,j+47,4)];
      if(j<2&&Math.abs(i)<7)continue;
      if(j===2&&Math.abs(i)<7)pane(x,9.777,31.115,pitch-.018,1.057,.126,c);
      else pane(x,6.74+j*1.429,31.115,pitch-.018,1.422,.126,c);
    }
    if(Math.abs(i-.5)<6.5)b(x-pitch*.5,11.95,31.238,.074,5.406,.19,anthracite);
    else b(x-pitch*.5,10.31,31.238,.074,8.69,.19,anthracite);
    if(Math.abs(i)!==6){
      b(x,13.36,31.21,pitch-.078,.121,.038,'#202c2f');
      if(i%3===0)b(x,13.16,31.22,.62,.041,.034,'#c8ced1');
      b(x,14.49,31.225,pitch-.081,.124,.043,'#202c2f');
    }
  }
  b(12.54,10.31,31.238,.074,8.69,.19,anthracite);
  for(let j=0;j<=6;j++){
    if(j===1||j===2)for(const k of mirror)b(k*10.58,6.025+j*1.429,31.24,3.93,.079,.19,anthracite);
    else b(0,6.025+j*1.429,31.24,25.1,.079,.19,anthracite);
  }
  for(const k of mirror)pane(k*2.92,7.61,31.13,.54,3.22,.102,'#345b76');
  // Sets of sliding glass doors with bronze handles and frosted safety strips.
  for(let i=-1;i<=1;i++){
    const x=i*5.84;
    b(x,9.31,31.49,5.46,.31,.73,'#2b353c');
    b(x,9.49,31.52,5.7,.092,.96,'#748185');
    b(x,6.056,31.52,5.47,.106,.84,'#899294');
    for(let k of mirror){
      pane(x+k*1.97,7.62,31.43,1.36,3.15,.097,'#375666');
      pane(x+k*1.91,7.627,31.62,1.27,3.093,.094,'#4e6e80');
      b(x+k*2.637,7.659,31.63,.113,3.27,.24,anthracite);
      b(x+k*1.292,7.624,31.692,.067,3.104,.084,anthracite);
      b(x+k*2.55,7.61,31.70,.066,3.12,.09,'#263135');
      b(x+k*1.91,6.192,31.68,1.235,.149,.065,aluminum);
      b(x+k*1.455,7.415,31.805,.049,1.04,.071,'#cdbc98');
      for(let n of mirror)b(x+k*1.455,7.415+n*.42,31.731,.051,.055,.165,'#ae9c75');
      b(x+k*1.94,7.345,31.757,1.29,.106,.017,'#a7b6bb');
      b(x+k*1.94,7.48,31.756,1.29,.026,.017,'#b3c7ce');
    }
  }
  b(0,10.913,31.503,11.36,.962,.302,'#181d21');
  b(0,10.913,31.66,11.19,.835,.041,'#262d33');
  finishes.signs();

  // Side elevations. Glazed double-height recesses cut through the vertical fins.
  for(const s of mirror){
    const f=face('x',s,31.5);
    f(-1.5,43.06,.16,64,51.14,.34,glass,true);
    for(let j=0;j<10;j++) {
      const lo=levels[j+3],h=levels[j+4]-lo;
      f(-1.5,lo+.62,.45,61.08,1.16,.30,steel);
      f(-1.5,lo+1.26,.46,61.08,.08,.32,frame);
      f(-1.5,lo+2.55,.46,61.08,.091,.33,steel);
      f(-1.5,lo+h*.858,.46,61.08,.1,.33,steel);
      if(j<7){
        f(-1.5,lo+2.92,.45,22.78,3.38,.12,'#678388',true);
        f(-1.5,lo+1.84,.545,22.78,1.14,.112,'#99b4af',true);
        f(-1.5,lo+4.86,.48,22.78,.51,.18,anthracite);
        for(let paneIndex=-7;paneIndex<=7;paneIndex++){
          const u=-1.5+paneIndex*1.45;
          if(hash(j,paneIndex,5)===3)f(u,lo+3.58,.56,1.4,2.03,.079,'#364848',true);
          if(hash(j,paneIndex,3)===1)f(u,lo+3.78,.548,1.39,1.52,.08,'#89a5a0',true);
        }
      }
    }
    f(-1.5,66.11,.45,61.08,1.42,.30,steel);
    f(-1.5,66.98,.46,61.08,.093,.32,frame);
    // At y=202..220 in the original 1024px east view, 61 bright fins
    // are individually discernible. Twelve on each side continue down to
    // the podium, 37 are shorter above the opening. West is inferred.
    const mid=-1.12;
    for(let j=-30;j<=30;j++){
      const z=mid+j*.868,low=Math.abs(j)<=18?55.8:17.2;
      f(z,(low+67.9)/2,1.83,.364,67.9-low,.44,limestone);
      for(const level of levels)if(level>low-.501)f(z,level+.581,1.108,.146,.178,1.128,edge);
      if(Math.abs(j)<=8)f(-1.5+j*1.45,34.48,.69,.115,34,.18,steel);
    }
    f(-1.5,68.88,.87,63.15,2.24,2.86,ivory);
    for(const k of mirror){
      const a=mid+k*26.563,b=-1.5+k*31.624;
      f((a+b)/2,42.46,.84,Math.abs(a-b),50.64,2.82,limestone);
      for(let j=0;j<68;j++){
        f((a+b)/2,17.61+j*.732,2.254,Math.abs(a-b),.015,.022,'#c7b7a4');
        f((a+b)/2+(j%2?.59:-.59),17.24+j*.732,2.258,.018,.704,.017,'#c6b7a5')
      }
    }
    border(f,mid,17.2,55.8,32.06,.605,1.45,1.74,oxidized,false);
    border(f,mid,17.3,50.48,22.28,1.16,1.48,1.72,red,false);
    for(const k of mirror)weave(f,mid+k*13.299,17.6,50.51,4.28,3,19,1.26);
    weave(f,mid,50.48,55.32,30.928,23,4,1.31);
    f(mid,49.35,1.53,20.012,.224,1.81,edge);
  }

  // Offset lobby on the east face. The two deep boxes differ in length.
  const center=-2.956,left=9.748,right=-15.66;
  const ends=[[left,38.43,11.22,33.91,15],[-38.43,right,-33.67,-17.592,10]];
  // Three-storey east and west annexes. Freestanding podium above transparent ground floor.
  for(const s of mirror){
    for(const k of mirror)pane(s*36.76,8.48,-3.38+k*27.21,7.55,16.96,.22,glass);
    // Opaque roof flashing over the low glazed connector.
    b(s*36.76,17.006,-3.38,7.55,.088,54.58,'#cdc9c0');
    for(let j=0;j<12;j++)b(s*36.76,17.064,-30.46+j*4.925,7.53,.028,.06,'#979791');
    b(s*33.25,17.15,-3.38,.28,.28,54.64,edge);
    // Stop the opaque mass at the inner face of the glazed return.
    // The central canopy is open underneath and its glass is set back.
    for(const k of mirror){
      pane(s*55.06,2.04,k*37.33,28.86,4.08,.18,'#476575');
      b(s*55.354,10.32,k*37.345,28.482,12.2,.23,limestone);
      b(s*40.71,8.41,k*34.13,.33,16.82,6.68,limestone);
    }
    b(s*52.132,16.62,-.06,35.90,.42,76.1,ivory);
    b(s*55.16,16.92,-.13,30.738,.18,74.05,'#d5d2c8');
    for(const [lo,hi] of ends){
      const u=(lo+hi)*.5,w=hi-lo;
      pane(s*71.277,2.04,u,4.098,4.08,w-1.04,'#476575');
      b(s*71.911,10.32,u,5.102,12.2,w-1.945,deep);
      b(s*72.532,16.62,u,5.014,.42,w-.058,ivory);
      b(s*71.87,16.92,u,5.303,.18,w-.844,'#d5d2c8')
    }
    for(const k of mirror){
      const f=face('z',k,wingZ);
      // The two sides of the south front step in at the red connector.
      // Fifteen staggered bays span each opening on the front in photo R.
      const south=k>0;
      const inside=south?38.72:40.635, leftJamb=south?49.27:47.095;
      const mid=(inside+74.885)/2,w=74.885-inside;
      const span=(leftJamb+73.325)/2,wide=73.325-leftJamb;
      const m=(leftJamb+inside)*.5,jamb=leftJamb-inside;
      const top=south?17.84:16.815,openingTop=south?16.32:15.305;
      const cnt=south?15:23;
      f(s*mid,4.34,-.52,w,.69,1.04,ivory);
      f(s*mid,(top+openingTop)/2,-.45,w,top-openingTop,1.21,ivory);
      f(s*m,(4.535+openingTop)/2,-.51,jamb,openingTop-4.535,1.09,limestone);
      f(s*74.15,(4.535+openingTop)/2,-.51,1.73,openingTop-4.535,1.09,limestone);
      glazing(f,s*span,4.61,openingTop+.07,wide,cnt,-.90,light,steel,.095);
      weave(f,s*span,4.72,openingTop-.015,wide-.138,cnt,10,-.28);
      glazing(f,s*mid,.43,3.99,w-.89,16,-1.0,'#446273',steel);
      f(s*mid,2.87,-.83,w-.91,.11,.17,steel);
      for(let i=0;i<8;i++){
        f(s*(span+(i-3.5)*wide/8),10.09,-.495,.09,10.78,.65,'#613d38');
        f(s*(span+(i-3.5)*wide/8),1.70,-.769,2.79,.064,.044,'#879597');
      }
      const rows=south?18:16;
      for(let i=0;i<rows;i++){
        const y=4.71+(openingTop-4.71)*(i+.5)/rows;
        f(s*m,y,.05,jamb,.021,.03,'#ad9d88');
        f(s*74.15,y,.053,1.68,.021,.03,'#ad9d88');
        if(south)for(let l=0;l<7;l++){
          const x=inside+(.38+l+(i%2)*.46)*jamb/7;
          f(s*x,y-.318,.052,.018,.603,.027,'#bfaf9c')
        }
      }
      f(s*mid,top+.015,-.23,w+.29,.176,1.12,frame);
      f(s*mid,openingTop+.105,-.217,w+.29,.116,.99,'#b2a698');
      for(let i=-9;i<=9;i++)f(s*mid+i*w/19,(top+openingTop)*.5,.175,.024,1.318,.05,'#b1a794');
      f(s*mid,.24,-.78,w-.51,.48,.70,edge);
      for(let j=0;j<5;j++)f(s*(inside+.794+j*(w-4.36)/4),2.05,-.41,.44,4.10,.56,limestone);
      if(south){
        // Through-glazed light slot, red blade wall and shaded inner reveal.
        f(s*37.18,8.65,-5.43,5.33,16.59,5.13,deep);
        f(s*38.58,10.88,-1.171,.335,13.685,2.334,limestone);
        glazing(f,s*36.169,.36,16.28,4.98,4,-2.21,glass,anthracite);
        for(let j=0;j<6;j++)f(s*36.169,2.76+j*2.32,-1.925,5,.103,.12,steel);
        f(s*36.23,16.333,-1.76,5.21,.201,1.021,frame);
        f(s*32.42,8.40,-4.616,3.37,16.80,6.816,red);
        f(s*32.42,8.46,-1.207,3.37,16.92,.29,copper);
        f(s*32.42,16.97,-4.617,3.4,.21,7.095,shaded);
        for(let j=0;j<11;j++)f(s*32.42,.92+j*1.495,-1.052,3.365,.027,.04,red);
      }else{
        glazing(f,s*37.12,.36,15.63,7.12,4,-7.53,glass,frame);
        f(s*37.11,16.06,-7.47,7.18,1.12,1.47,edge);
        f(s*34.73,8.40,-5.01,3.08,16.80,7.45,red);
        f(s*34.67,8.46,-1.19,2.91,16.92,.29,copper);
        f(s*34.65,16.97,-4.90,3.14,.21,7.84,shaded);
      }
      // The as-built podium roof uses pale panels behind the parapet.
      b(s*55.413,17.04,k*18.15,30.577,.12,36.1,'#beb7aa');
      const q=k>0?left:-right;
      b(s*72.184,17.04,k*(q+36.2)/2,3.12,.12,36.2-q,'#beb7aa');
      for(let j=-2;j<=2;j++){
        const x=s*56.95+j*6.65;
        for(let l=0;l<6;l++){
          const z=k*(3.05+l*5.97);
          const cut=j===s*2&&Math.abs(z)<q+3,ux=cut?x-s*1.726:x;
          b(ux,17.14,z,cut?3.164:6.616,.085,5.93,['#e4e0d7','#e2ded7','#e4e3da'][hash(j,l,3)]);
          api.cyl?.(ux,17.237,z,.12,.12,.132,'#958c83',7);
          api.cyl?.(ux,17.31,z,.156,.154,.044,'#c4c0b7',7);
        }
      }
      for(let n=0;n<2;n++) {
        const x=s*(44.8+4.2*n), z=k*31.55;
        b(x,17.41,z,3.93,.458,3.18,'#999b98');
        b(x,18.15,z,3.65,1.28,2.84,'#d8d4cb');
        b(x,18.79,z,3.75,.122,2.92,'#f3ebdc');
        b(x,18.13,z+k*1.43,2.8,.892,.082,'#434441');
        for(let row=-2;row<=2;row++)b(x,18.13+row*.164,z+k*1.51,2.81,.045,.124,'#7d7f80');
      }
      b(s*56.77,17.41,k*36.34,34.18,.82,.39,'#b8b4aa');
      b(s*56.77,17.84,k*36.34,34.36,.086,.56,frame);
    }
    const side=face('x',s,75);
    for(const [lo,hi,u,v,count] of ends){
      const mid=(lo+hi)/2,opening=(u+v)/2;
      // A wide stone return at the outer corner and a narrow inside pier.
      side(mid,16.16,-.44,hi-lo,1.38,1.10,limestone);
      side(mid,4.363,-.44,hi-lo,1.026,1.10,limestone);
      for(const [a,b] of [[lo,u],[v,hi]]){
        side((a+b)/2,10.173,-.44,b-a,10.594,1.10,limestone);
        for(let n=0;n<14;n++)side((a+b)/2,5.254+n*.741,.116,b-a,.014,.015,'#bcad99')
      }
      glazing(side,opening,4.87,15.48,v-u,count,-.349,light,steel);
      weave(side,opening,4.948,15.359,v-u-.241,count,10,.025);
      glazing(side,mid,.39,3.91,hi-lo-.595,Math.round((hi-lo)*.56),-1.68,'#607887',frame);
      side(mid,.29,-1.44,hi-lo-1.04,.58,.77,edge);
      side(mid,2.816,-1.5,hi-lo-.575,.103,.251,'#2f393f')
    }
    for(const u of [left-.08,right+.08])side(u,10.35,-2.525,.188,12.991,5.022,limestone);
    glazing(side,center,4.72,15.69,left-right-.172,15,-4.91,glass,steel,.113);
    for(const k of mirror){
      glazing(side,center+k*7.302,1.2,4.72,10.63,6,-4.91,glass,steel,.113);
      side(center+k*7.302,2.26,-4.584,10.64,.113,.187,steel);
    }
    for(let j=1;j<=5;j++)side(center,2.26+j*2.483,-4.584,left-right-.18,.113,.187,steel);
    for(const k of mirror){
      side(center+k*4.779,8.448,-4.476,.673,14.265,.668,'#adb6a9');
      side(center+k*6.731,3.732,-4.272,.157,5.033,.442,steel)
    }
    side(center,16.083,-4.628,left-right,1.534,.913,ivory);
    side(center,10.169,-1.987,left-right,1.476,5.394,limestone);
    side(center,10.994,.503,left-right,.187,.672,ivory);
    side(center,10.875,.744,left-right,.083,.088,edge);
    side(right+.624,5.24,-1.991,1.311,9.714,5.444,limestone);
    for(let j=0;j<17;j++)side(center-11.714+j*1.444,10.124,.719,.019,1.423,.041,'#b7a591');
    for(let j=0;j<7;j++)side(0,(7-j)*.09,j*.37+.14,18.79,(7-j)*.18,.40,stairs);
    side(0,.627,-2.469,18.802,1.222,5.024,stairs);
    for(let i=-2;i<=2;i++)if(i!==-1)side(i*3.234,3.274,-4.021,.102,4.103,.199,frame);
    side(0,5.346,-4.015,13.044,.151,.253,frame);
    b(s*55.72,17.28,0,28.3,.33,10.37,'#b2ada7');
    for(const k of mirror){
      const x=s*55.72+k*5.96;
      b(x,17.47,0,10.55,.17,7.52,steel);
      finishes.rooflight(x,0);
      for(let l of mirror){
        b(x+l*3.95,19.14,0,.09,.115,7.1,steel);
        b(x,19.14,l*3.53,7.97,.108,.114,steel);
        for(let row=-3;row<=3;row++){
          const z=row*1.176;
          rod([x+l*5.04,17.52,z],[x+l*3.95,19.14,z],.063,steel);
          if(l===1) b(x,19.14,z,7.95,.1,.105,steel);
        }
      }
      for(let j=-2;j<=2;j++) b(x+j*1.32,19.15,0,.072,.095,7.06,'#40545b');
    }
    for(const [x,z,w,d] of [[39.84,0,.39,73.16],[70.376,center,.39,left-right],
      [73.71,(36.57+left)/2,.39,36.57-left],[73.71,(right-36.57)/2,.39,right+36.57],
      [72.017,left,3.779,.39],[72.017,right,3.779,.39]]){
      b(s*x,17.39,z,w,.82,d,'#b8b4aa');
      b(s*x,17.84,z,w+.169,.086,d+.166,frame);
    }
  }

  libraryApproach(api,finishes);
  // North lobby landing, a short flight and its abutments.
  b(0,.54,-36.73,65.61,1.08,6.85,edge);
  for(let j=0;j<6;j++)b(0,(6-j)*.09,-40.38-j*.45,28.61,(6-j)*.18,.46,stairs);

  // Aerial detail. A central divided skylight, plant decks, and recessed green roofs.
  api.equipment(true);
  // South aerial. Six large grilles followed by two shorter ones. The roof
  // edge hides the bases, so the support frame and depth are approximations.
  for(const [x0,n,w,h] of [[-11.96,3,2.29,3.05],[-4.26,3,2.29,3.05],[3.47,2,2.05,2.12]]){
    const z=25.34,r=n*w+.27,mid=x0+w*(n-1)/2;
    b(mid,69.24,z,r,.32,3.42,'#797f7f');
    for(let j=0;j<=n;j++)b(x0+w*(j-.5),68.93,z,.19,.75,3.21,'#bdbeba');
    for(let j=0;j<n;j++){
      const x=x0+w*j,y=69.42+h*.5;
      b(x,y,z,w-.036,h,2.938,frame);
      b(x,y,z+1.48,w-.21,h-.23,.089,'#253444');
      b(x,y+.04,z+1.534,w-.215,.078,.08,'#839daa');
      for(let k=0;k<9;k++)b(x,y+(.1*k-.4)*h,z+1.536,w-.299,.048,.066,'#405264');
      b(x,69.435+h,z,w,.139,3.032,'#c2cbce');
      for(let t of mirror){
        api.cyl?.(x,69.51+h,z+.699*t,.589,.614,.077,'#52636b',12);
        api.cyl?.(x,69.558+h,z+.699*t,.215,.215,.051,'#7b8b92',8);
      }
    }
    rod([x0-w*.5,69.804,z-1.594],[x0+w*(n-.5),69.804,z-1.594],.113,frame);
  }
  // Low linear housings, shrouds and inclined glass covers on the side
  // wings. Counts follow the visible front rows, not an assumed mirror.
  for(const [x,z,w] of [[-55.86,29.65,18.4],[-52.79,9.91,18.53]]){
    b(x,17.965,z,w,1.52,2.78,'#697e89');
    b(x,18.77,z,w+.27,.187,2.97,'#dbd8d0');
    for(let i=0;i<=12;i++)b(x-w/2+i*w/12,17.966,z+1.405,.084,1.414,.083,'#bbb7ac');
  }
  for(const side of mirror){
    const count=side<0 ? 6 : 4;
    for(let j=0;j<count;j++){
      const x=side*(43.01+j*3.845),z=side<0?19.67:18.32;
      b(x,17.35,z,2.51,.35,4.1,'#8b8e8e');
      const a=[x-1.142,17.51,z+1.894],p=[x+1.142,17.51,z+1.894],
            q=[x+.244,18.84,z+1.894],u=[x-1.142,18.84,z+1.894];
      const back=([x,y,z])=>[x,y,z-3.79];
      api.surface([a,p,q,u],'#425968');
      api.surface([u,q,back(q),back(u)],side<0?'#e5e4df':'#739096');
      api.surface([p,back(p),back(q),q],side<0?'#cfcec9':'#87a0ab');
      api.surface([back(p),back(a),back(u),back(q)],'#5d6972');
      api.surface([back(a),a,u,back(u)],'#aeb7bb');
      for(const v of [q,p,u])rod(v,back(v),.043,aluminum,4);
      rod(u,q,.048,ivory,4);
      rod(p,q,.048,ivory,4);
    }
  }
  api.equipment(false);
  b(0,68.63,-1.5,23.6,.46,29.7,limestone);
  pane(0,68.92,-1.5,22.51,.20,28.63,glass);
  for(let i=-4;i<=4;i++) b(i*2.77,69.08,-1.5,.18,.18,28.69,frame);
  for(let i=-5;i<=5;i++) b(0,69.1,-1.5+i*2.78,22.50,.20,.18,frame);
  for(const s of mirror) {
    b(s*21.28,68.64,-1.5,14.38,.16,55.23,'#cecbc3');
    b(s*21.28,68.79,-1.5,15.1,.24,15.54,edge);
    for(const k of mirror){
      b(s*21.22,69.13,-1.5+k*3.69,11.25,.84,5.13,'#bcc3ba');
      for(let j=-2;j<=2;j++) b(s*21.24+j*1.9,69.60,-1.5+k*3.69,1.31,.13,3.86,'#798b8d');
    }
    b(0,68.64,-1.5+s*22.07,22.52,.16,10.53,'#cecbbf');
    for(let i=-5;i<=5;i++){
      b(i*2.069,68.744,-1.5+s*22.07,.09,.047,10.56,'#aea895');
      b(s*21.28,68.745,-1.5+i*4.68,14.35,.047,.12,'#a2a589');
    }
  }
}
