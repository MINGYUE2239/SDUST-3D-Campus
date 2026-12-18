// SDUST Library and Information Center. Local coordinates in metres, +Z is south.
// Exterior massing and screens informed by https://jijian.sdust.edu.cn/info/1168/1854.htm
// and https://www.sdust.edu.cn/info/1034/6759.htm .
// The built portal is based on the south elevation photograph in
// https://library.qust.edu.cn/info/1042/3274.htm . No photo textures are used.
// As-built flank, north elevation and roof based on the campus construction
// office photograph https://jijian.sdust.edu.cn/info/1151/2529.htm .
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
  const wingZ = 38.5;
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
        const x=u-w/2+(i+.5)*dx, y=lo+(j+(i%2?.70:.2))*dy;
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
  b(0,34.05,-1.5,63,68.1,63,deep);
  b(0,68.18,-1.5,64.9,.46,64.9,edge);
  b(0,68.48,-1.5,63.6,.18,63.6,'#a6aea8');
  for(const s of mirror) {
    // 65.6 m outer frame, tall narrow limestone fins, and the central lattice.
    const f=face('z',s,31.5-1.5*s);
    f(0,34.45,.15,64.8,68.9,.35,glass,true);
    // The clear strips reveal three window modules either side of the screen.
    // There are 13 storeys INCLUDING the lobby and the podium levels.
    const bay=24.16/20;
    for(let j=0;j<10;j++) {
      const lo=16.76+j*5.09;
      f(0,lo+2.89,.412,24.16,4.22,.18,blue[(j+1)%6],true);
      f(0,lo+.36,.515,24.16,.84,.16,'#405666',true);
      f(0,lo+.78,.56,24.16,.092,.134,steel);
      f(0,lo+2.02,.554,24.16,.075,.145,anthracite);
      f(0,lo+4.15,.555,24.16,.065,.145,steel);
      f(0,lo+5.045,.56,24.16,.082,.135,steel);
      for(let k of mirror) {
        for(let m=0;m<3;m++) {
          const x=k*(7.5+m)*bay;
          f(x,lo+3.075,.54,bay-.06,2.024,.066,blue[hash(j+k,m,6)],true);
          if(hash(m+5*k,j,7)===1)f(x,lo+2.53,.55,bay-.12,.82,.061,'#92afb6',true);
        }
        if(j%3===0)f(k*10.28,lo+3.98,.566,3.5,.09,.075,'#718991');
      }
    }
    for(let i=-10;i<=10;i++) f(i*bay,42.17,.62,.077,50.93,.13,steel);
    for(const k of mirror) {
      f(k*31.65,34.95,1.01,2.35,69.9,2.5,limestone);
      f(k*13.18,42.85,1.03,2.2,52.12,2.44,limestone);
      f(k*22.38,40.16,.61,16.21,54.88,.15,deep,true);
      for(let j=0;j<11;j++){
        const y=12.55+j*5.09;
        f(k*22.38,y,.75,16.18,.72,.14,'#465963');
        f(k*22.38,y+2.39,.72,16.18,.078,.1,'#7895a5');
        f(k*22.38,y+1.36,.73,16.18,1.28,.11,'#839da6',true);
      }
      for(let j=0;j<15;j++){
        const x = k*(14.77+j*1.085);
        f(x,40.13,1.47,.415,55.16,1.55,mat(j,k));
        f(x+k*.218,40.13,1.67,.04,55.12,1.08,'#b2a89b');
        for(let level=0;level<14;level++)
          f(x,14.28+3.91*level,2.26,.421,.031,.026,'#a39789');
      }
      // Fine floor joints across each sunshade return.
      for(let j=0;j<101;j++) {
        const y=13.04+.54*j;
        f(k*31.65,y,2.269,2.345,.015,.023,'#b9aa9a');
        if(y>16.84)f(k*13.18,y,2.261,2.19,.015,.023,'#b9aa9a');
        const shift=(j%2?1:-1)*.284;
        f(k*31.65+shift,y-.27,2.27,.016,.53,.019,'#c4b4a4');
        if(y>17.1)f(k*13.18+shift,y-.27,2.27,.016,.53,.019,'#c4b4a4');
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
    const lo=s===1?15.93:16.7;
    border(f,0,lo,65.35,17.06,1.93,1.83,1.91,red,s===-1);
    border(f,0,lo+.48,64.95,16.43,.105,2.86,.19,copper,s===-1);
    weave(f,0,lo+.34,63.48,13.2,14,10,1.69,true);
    for(let j=0;j<17;j++){
      for(const k of mirror) f(k*7.56,lo+1.12+j*2.739,2.798,1.89,.031,.03,'#542e2d');
    }
    for(let j=-15;j<=15;j++) f(j*2.035,68.88,2.299,.034,2.18,.034,'#b0a494');
    if(s===1)continue;
    // North lobby.
    const sill=1.08;
    glazing(f,0,sill,13.45,27.16,14,.85,'#72929c',steel,.135);
    f(0,9.3,1.01,27.00,.17,.20,frame);
    f(0,12.22,1.00,27.0,.12,.2,frame);
    for(let j=-5;j<=5;j++){
      const x = j*2.12;
      f(x,sill+1.98,1.13,2.04,3.86,.25,Math.abs(j)===5?warm:'#89a6aa');
      f(x-.975,sill+1.97,1.30,.08,3.94,.13,steel);
      if(Math.abs(j)<5)f(x+.75,sill+1.38,1.39,.065,1.30,.10,ivory);
    }
    f(0,sill+4.01,1.25,23.56,.22,.41,steel);
    f(0,sill+2.16,1.36,23.5,.16,.09,'#afbcaf');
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
  b(0,15.50,33.01,33.6,2.64,4.9,joint);
  dressed(-16.8,16.8,14.18,16.82,35.46,5,1);
  b(0,16.86,33.025,33.68,.09,5.07,ivory);
  b(0,13.55,32.57,27.60,1.26,3.84,joint);
  dressed(-13.8,13.8,12.92,14.18,34.49,2);
  for(const k of mirror){
    b(k*15.3,9.19,33.01,3,9.98,4.9,joint);
    dressed(k*15.3-1.5,k*15.3+1.5,4.2,14.18,35.46,19,k+1);
    b(k*13.23,8.56,32.57,1.14,8.72,3.84,joint);
    dressed(k*13.23-.57,k*13.23+.57,4.20,12.92,34.49,16,k+1);
    // Return courses run round each of the two jambs.
    for(let i=0;i<19;i++){
      b(k*13.781,4.2+(i+.5)*9.98/19,35.015,.066,9.98/19-.017,1.01,mat(i,k));
      b(k*16.819,4.2+(i+.5)*9.98/19,33.019,.05,9.98/19-.017,4.91,mat(i+1,k));
    }
    for(let i=0;i<16;i++) {
      b(k*12.626,4.2+(i+.5)*.545,32.83,.077,.531,3.43,mat(i,k+2));
      for(let v=0;v<3;v++)b(k*12.581,4.2+(i+.5)*.545,31.42+(i%2)*.54+v*1.158,.021,.535,.019,'#9c8c7a');
    }
  }
  for(let j=-11;j<=11;j++) {
    b(j*1.198,14.165,35.02,1.176,.061,1.012,mat(12,j));
    b(j*1.092,12.88,32.89,1.069,.081,3.337,'#b4aa9c');
    if(j%5===0) {
      for(let k of mirror){
        api.cyl?.(j*1.092,12.829,32.91+k*.93,.093,.093,.045,'#69675e');
        api.cyl?.(j*1.092,12.796,32.91+k*.93,.065,.065,.023,'#ffedc8');
      }
    }
  }
  for(let j=0;j<3;j++) b(0,12.832,31.985+j*.864,25.14,.014,.021,'#706863');
  const pitch=25.08/19;
  for(let i=-9;i<=9;i++){
    const x=i*pitch;
    for(let j=0;j<6;j++){
      const c=Math.abs(i)===9 || j===5 ?
        '#35464f' : i%6===0&&j%3===1?'#749fae':['#345b76','#3c627f','#3c657f','#436783'][hash(i+25,j+47,4)];
      pane(x,4.94+j*1.429,31.115,pitch-.018,1.422,.126,c);
    }
    b(x-pitch*.5,8.51,31.238,.074,8.69,.19,anthracite);
    if(Math.abs(i)!==6){
      b(x,11.56,31.21,pitch-.078,.121,.038,'#202c2f');
      if(i%3===0)b(x,11.36,31.22,.62,.041,.034,'#c8ced1');
      b(x,12.69,31.225,pitch-.081,.124,.043,'#202c2f');
    }
  }
  b(12.54,8.51,31.238,.074,8.69,.19,anthracite);
  for(let j=0;j<=6;j++) b(0,4.225+j*1.429,31.24,25.1,.079,.19,anthracite);
  // Sets of sliding glass doors with bronze handles and frosted safety strips.
  for(let i=-1;i<=1;i++){
    const x=i*5.84;
    b(x,7.51,31.49,5.46,.31,.73,'#2b353c');
    b(x,7.69,31.52,5.7,.092,.96,'#748185');
    b(x,4.256,31.52,5.47,.106,.84,'#899294');
    for(let k of mirror){
      pane(x+k*1.32,5.82,31.43,2.59,3.15,.097,'#375666');
      pane(x+k*.636,5.827,31.62,1.27,3.093,.094,'#4e6e80');
      b(x+k*2.637,5.859,31.63,.113,3.27,.24,anthracite);
      b(x+k*1.292,5.824,31.692,.067,3.104,.084,anthracite);
      b(x+k*.038,5.81,31.70,.066,3.12,.09,'#263135');
      b(x+k*.636,4.392,31.68,1.235,.149,.065,aluminum);
      b(x+k*.204,5.615,31.805,.049,1.04,.071,'#cdbc98');
      for(let n of mirror)b(x+k*.204,5.615+n*.42,31.731,.051,.055,.165,'#ae9c75');
    }
    b(x,5.545,31.757,5.21,.106,.017,'#a7b6bb');
    b(x,5.68,31.756,5.21,.026,.017,'#b3c7ce');
  }
  b(0,9.266,31.503,11.36,.962,.302,'#181d21');
  b(0,9.266,31.66,11.19,.835,.041,'#262d33');
  finishes.signs();

  // Side elevations. Glazed double-height recesses cut through the vertical fins.
  for(const s of mirror){
    const f=face('x',s,31.5);
    f(-1.5,43.06,.16,64,51.14,.34,glass,true);
    for(let j=0;j<10;j++) {
      const lo=17.15+j*5.07;
      f(-1.5,lo+.62,.45,61.08,1.16,.30,steel);
      f(-1.5,lo+1.26,.46,61.08,.08,.32,frame);
      f(-1.5,lo+2.55,.46,61.08,.091,.33,steel);
      f(-1.5,lo+4.29,.46,61.08,.1,.33,steel);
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
    for(let j=-29;j<=29;j++){
      const z = -1.5+j*.993;
      const low=Math.abs(j)<=17?56.60:17.20;
      f(z,(low+67.9)/2,1.22,.39,67.9-low,1.66,limestone);
      if(Math.abs(j)<=8) f(-1.5+j*1.45,34.48,.69,.115,34,.18,steel);
    }
    f(-1.5,68.88,.87,63.15,2.24,2.86,ivory);
    for(const k of mirror)f(-1.5+k*30.46,42.46,.84,2.43,50.64,2.82,limestone);
    border(f,-1.5,17.2,56.65,35.3,1.1,1.45,1.74,oxidized,false);
    border(f,-1.5,17.3,51.30,25.15,1.16,1.48,1.72,red,false);
    for(const k of mirror){
      const u=-1.5+k*14.78;
      weave(f,u,17.6,51.8,4.56,3,19,1.26);
    }
    weave(f,-1.5,51.41,55.89,33.19,21,3,1.31);
    f(-1.5,49.98,1.53,22.85,.37,1.81,edge);
  }

  // Three-storey east and west annexes. Freestanding podium above transparent ground floor.
  for(const s of mirror){
    pane(s*50.6,8.48,-3.38,34.7,16.96,54.42,glass);
    // Opaque roof flashing over the low glazed connector.
    b(s*36.76,17.006,-3.38,7.55,.088,54.58,'#cdc9c0');
    for(let j=0;j<12;j++)b(s*36.76,17.064,-30.46+j*4.925,7.53,.028,.06,'#979791');
    b(s*33.25,17.15,-3.38,.28,.28,54.64,edge);
    pane(s*56.9,2.04,0,32.54,4.08,74.85,'#476575');
    b(s*57.88,10.32,0,33.53,12.2,74.93,limestone);
    b(s*54.59,16.62,-.06,40.82,.42,76.1,ivory);
    b(s*56.91,16.92,-.13,34.48,.18,74.05,'#d5d2c8');
    for(const k of mirror){
      const f=face('z',k,wingZ);
      f(s*57.76,4.34,-.52,34.25,.69,1.04,ivory);
      f(s*57.76,16.06,-.45,34.25,1.51,1.21,ivory);
      f(s*43.87,10.09,-.51,6.45,11.11,1.09,limestone);
      f(s*74.15,10.09,-.51,1.73,11.08,1.09,limestone);
      glazing(f,s*60.21,4.61,15.42,26.09,15,-.90,light,steel,.095);
      weave(f,s*60.21,4.69,15.38,26.13,13,9,-.28);
      glazing(f,s*56.69,.43,3.99,32.58,15,-1.0,'#446273',steel);
      f(s*56.79,2.87,-.83,32.63,.11,.17,steel);
      for(let i=0;i<8;i++){
        f(s*(49.47+i*3.021),10.09,-.495,.09,10.78,.65,'#613d38');
        f(s*(49.47+i*3.021),1.70,-.769,2.79,.064,.044,'#879597');
      }
      for(let i=0;i<16;i++){
        f(s*43.87,5.048+i*.644,.05,6.45,.021,.03,'#ad9d88');
        f(s*74.15,5.048+i*.644,.053,1.68,.021,.03,'#ad9d88');
      }
      f(s*57.93,16.83,-.23,34.68,.176,1.12,frame);
      f(s*57.93,15.41,-.217,34.68,.116,.99,'#b2a698');
      for(let i=-9;i<=9;i++)f(s*57.82+i*1.828,16.082,.175,.024,1.318,.05,'#b1a794');
      f(s*56.78,.24,-.78,33.71,.48,.70,edge);
      for(let j=0;j<5;j++)f(s*(41.43+j*7.47),2.05,-.41,.44,4.10,.56,limestone);
      glazing(f,s*37.12,.36,15.63,7.12,4,-7.53,glass,frame);
      f(s*37.11,16.06,-7.47,7.18,1.12,1.47,edge);
      f(s*34.73,8.40,-5.01,3.08,16.80,7.45,red);
      f(s*34.67,8.46,-1.19,2.91,16.92,.29,copper);
      f(s*34.65,16.97,-4.90,3.14,.21,7.84,shaded);
      // The as-built podium roof uses pale panels behind the parapet.
      b(s*56.95,17.04,k*18.15,33.65,.12,36.1,'#beb7aa');
      for(let j=-2;j<=2;j++){
        const x=s*56.95+j*6.65;
        for(let l=0;l<6;l++){
          const z=k*(3.05+l*5.97);
          b(x,17.14,z,6.616,.085,5.93,['#e4e0d7','#e2ded7','#e4e3da'][hash(j,l,3)]);
          api.cyl?.(x,17.237,z,.12,.12,.132,'#958c83',7);
          api.cyl?.(x,17.31,z,.156,.154,.044,'#c4c0b7',7);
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
    for(const k of mirror){
      const u=k*24.22;
      glazing(side,u,4.65,15.5,24.58,13,-.30,light,steel);
      weave(side,u,4.72,15.37,24.52,14,9,.11);
      border(side,u,3.85,16.85,28.42,1.26,-.44,1.10,limestone);
      glazing(side,u,.39,3.91,24.54,13,-1.68,'#819fa3',frame);
      side(u,.29,-1.44,24.71,.58,.77,edge);
    }
    glazing(side,0,1.20,15.47,20.31,10,-.13,glass,frame);
    border(side,0,1.05,10.43,21.27,1.22,.11,1.04,limestone,false);
    side(0,16.07,-.24,20.24,1.40,.90,ivory);
    for(let j=0;j<7;j++) side(0,(7-j)*.09,j*.37+.14,18.79,(7-j)*.18,.40,stairs);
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
    for(let i of mirror){
      b(s*56.77+i*16.93,17.39,0,.39,.82,73.16,'#b8b4aa');
      b(s*56.77+i*16.93,17.84,0,.56,.086,73.17,frame);
    }
  }

  // Main terraces and broad stair flight. The avatar can follow the same linear ramp.
  b(0,2.08,34.36,65.60,4.16,7.33,edge);
  b(0,4.165,34.64,65.71,.07,6.86,paving);
  finishes.tread(0,34.64,4.207,65.71,6.86,'#c1beb9');
  for(let j=-18;j<=18;j++) b(j*1.777,4.214,34.64,.019,.011,6.853,'#7a7973');
  for(let j=0;j<6;j++) b(0,4.214,32.11+j*.953,65.55,.012,.019,'#767975');
  b(0,4.222,32.762,17.29,.028,1.773,'#4a5051');
  for(let j=0;j<12;j++) b(0,4.239,31.976+j*.143,17.275,.009,.031,'#626563');
  for(let j=0;j<24;j++){
    const h=(24-j)*.175;
    b(0,h*.5,38.25+j*.5,32.14,h,.5,stairs);
    finishes.tread(0,38.252+j*.5,h+.006,32.15,.494,['#b4b2ad','#bcb9b8','#b8b5b0'][j%3]);
    finishes.wall(0,h-.105,38.506+j*.5,32.15,.133,'#999799',true);
    b(0,h-.022,38.491+j*.5,32.19,.055,.083,'#b9b6af');
    b(0,h+.009,38.416+j*.5,32.16,.01,.021,'#6a6966');
    b(0,h-.056,38.50+j*.5,32.19,.019,.043,'#5e5c59');
    for(let i=-4;i<=4;i++){
      const x=i*3.37+(j%2)*1.24;
      b(x,h-.106,38.512+j*.5,.017,.126,.013,'#6e6b65');
      b(x,h+.009,38.237+j*.5,.014,.008,.42,'#747270');
    }
  }
  for(const s of mirror){
    // Flanking rails follow the pitch of the flight without interrupting the central stairs.
    const xRail=s*15.73;
    for(let j=0;j<=8;j++){
      const z=38.18+j*1.438,h=4.2-j*.5033;
      rod([xRail,h-.12,z],[xRail,h+1.014,z],.047,'#848b8b',9);
      b(xRail,h+.017,z,.154,.055,.154,'#a6a6a0');
    }
    for(let i of [.525,1.01]){
      rod([xRail,4.2+i,38.18],[xRail,.1736+i,49.684],.047,'#b2b6b2',9);
      rod([xRail,4.2+i,36.37],[xRail,4.2+i,38.2],.047,'#b2b6b2',9);
      rod([xRail,.1736+i,49.667],[xRail,.1736+i,50.262],.046,'#b2b6b2',9);
    }
    rod([xRail,4.2,36.37],[xRail,5.21,36.37],.047,'#848b8b',9);
    rod([xRail,.07,50.262],[xRail,1.184,50.262],.046,'#848b8b',9);
    for(let j=0;j<4;j++){
      const h=4.2-j*1.02;
      const w=16.40-j*1.33;
      const x=s*(16.04+w/2);
      b(x,h/2,39.47+j*3,w,h,2.98,edge);
      b(x,h+.025,39.47+j*3,w+.12,.10,3.03,ivory);
      b(x,h+.213,39.47+j*3,w-.65,.33,2.55,j%2?'#51673e':'#607747');
      for(let n=0;n<10;n++){
        b(x+(n-4.5)*(w-.65)/10,h+.428+.069*Math.sin(n*3.6+j*4),39.59+j*3,
          (w-.65)/10,.235,2.18,['#586f3e','#627745','#6b7e48','#536844'][hash(n,j,4)]);
        b(x+(n-4.5)*w/10,h/2,40.968+j*3,.018,h-.09,.018,'#807b72');
      }
    }
  }
  // North lobby landing, a short flight and its abutments.
  b(0,.54,-36.73,65.61,1.08,6.85,edge);
  for(let j=0;j<6;j++)b(0,(6-j)*.09,-40.38-j*.45,28.61,(6-j)*.18,.46,stairs);

  // Aerial detail. A central divided skylight, plant decks, and recessed green roofs.
  b(0,68.63,-1.5,23.6,.46,29.7,limestone);
  pane(0,68.92,-1.5,22.51,.20,28.63,glass);
  for(let i=-4;i<=4;i++) b(i*2.77,69.08,-1.5,.18,.18,28.69,frame);
  for(let i=-5;i<=5;i++) b(0,69.1,-1.5+i*2.78,22.50,.20,.18,frame);
  for(const s of mirror) {
    b(s*21.28,68.64,-1.5,14.38,.16,55.23,'#778565');
    b(s*21.28,68.79,-1.5,15.1,.24,15.54,edge);
    for(const k of mirror){
      b(s*21.22,69.13,-1.5+k*3.69,11.25,.84,5.13,'#bcc3ba');
      for(let j=-2;j<=2;j++) b(s*21.24+j*1.9,69.60,-1.5+k*3.69,1.31,.13,3.86,'#798b8d');
    }
    b(0,68.64,-1.5+s*22.07,22.52,.16,10.53,'#899471');
    for(let i=-5;i<=5;i++){
      b(i*2.069,68.744,-1.5+s*22.07,.09,.047,10.56,'#aea895');
      b(s*21.28,68.745,-1.5+i*4.68,14.35,.047,.12,'#a2a589');
    }
  }
}
