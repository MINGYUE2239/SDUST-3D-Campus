import {sportMaterials,grandstand,fieldExtras,courtSurrounds,trainingHall} from './stadia.mjs';
// Coordinates are campus-aligned metres, with the positive Z axis pointing south.
// The area, running-track and pitch records sometimes describe the same field.
// Use the pitch for the centre line and the stadium footprint for the apron.
export function buildSports(api, data, block) {
  const {sports}=data;
  sportMaterials();
  const white='#fff6da', bright='#fffbee', frame='#e2e8e5', dark='#425c65', net='#698e8d';
  const red='#be6553', clay='#d37f62', grass='#68a769', chalk='#e9f2e4';
  const byId=new Map(sports.map(s=>[Number(s.id),s]));
  const bounds=p=>{
    const x=p.map(q=>q[0]), z=p.map(q=>q[1]);
    const a=Math.min(...x), b=Math.max(...x), c=Math.min(...z), d=Math.max(...z);
    return {x:(a+b)/2,z:(c+d)/2,w:b-a,d:d-c};
  };
  const pi=Math.PI, sides=[-1,1];
  function local(cx,cz) {
    const shift=pts=>pts.map(([x,z])=>[cx+x,cz+z]);
    const poly=(pts,y,color,tex,scale=4.8)=>api.poly(shift(pts),y,color,[],tex,scale);
    const line=(pts,width,y,color=white)=>api.line(shift(pts),width,y,color);
    const box=(x,y,z,w,h,d,c)=>api.box(cx+x,y,cz+z,w,h,d,c);
    const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
    const tile=(x,z,w,d,y,c,tex,scale)=>poly(rect(x,z,w,d),y,c,tex,scale);
    const outline=(x,z,w,d,y,width=.105,color=white)=>{
      const p=rect(x,z,w,d); line([...p,p[0]],width,y,color);
    };
    const arc=(x,z,r,start,end,n)=>Array.from({length:n+1},(_,j)=>{
      const a=start+(end-start)*j/n;
      return [x+r*Math.cos(a), z+r*Math.sin(a)];
    });
    const circle=(x,z,r,y,width=.12,n=24,c=white)=>line(arc(x,z,r,0,pi*2,n),width,y,c);
    const disc=(x,z,r,y,c,n=16)=>poly(arc(x,z,r,0,pi*2,n).slice(0,-1),y,c);
    return {box,poly,line,rect,tile,outline,arc,circle,disc};
  }


  function field(areaId,pitchId,west) {
    const stadium=byId.get(areaId), pitch=byId.get(pitchId);
    if(!stadium||!pitch) return;
    const {x:cx,z:cz}=bounds(pitch.p);
    const name=stadium.tags.name, east=areaId===1457983403, fengyu=areaId===510567727;
    api.group(name+'／场地');
    const {poly,line,tile,outline,box,arc,circle,disc}=local(cx,cz);
    api.poly(stadium.p,.108,west?'#a77965':east?'#b05b4e':'#62a886',[],'塑胶颗粒',5.818);
    // Standard lane-one measurement is 30 cm out from the running kerb.
    const R=36.5, lane=1.22, straight=(400-2*pi*(R+.3))/4, outer=R+lane*8;
    (data.tracks??=[]).push({name,cx,cz,R,straight,lane,lanes:8,outer,documented:east});
    const oval=r=>[
      ...arc(0,-straight,r,pi,2*pi,72),
      ...arc(0, straight,r,0,pi,72)
    ];
    const border=(r,y,w,color)=>{
      const pts=oval(r); line([...pts,pts[0]],w,y,color);
    };
    poly(oval(outer+.82),.123,'#e6dcc5');
    poly(oval(outer+.27),.136,west?'#bc6251':east?'#be6255':'#da7757','塑胶颗粒',4.736);
    // Alternating lane values make the curves legible at a distant camera scale.
    for(let k=0;k<=8;k++) border(R+lane*k,.166,k===0||k===8?.134:.078,white);
    poly(oval(R-.10),.153,east?'#ae554b':west?'#b06958':'#d8795c','塑胶颗粒',5.719);
    if(west){
      // A straight marked apron continues north beyond the tangent.
      const finish=71.576;
      tile(-42.431,0,13.268,2*finish,.161,'#bc5948','塑胶颗粒',4.317);
      for(let j=0;j<=8;j++)line([[-outer+lane*j,-finish+.679],[-outer+lane*j,finish-.679]],.076,.176,bright);
      for(let t of sides){
        tile(-41.39,t*64.549,9.817,.073,.189,bright);
        for(let j=0;j<8;j++)tile(-outer+lane*(j+.5),t*62.617,.238,.059,.19,'#efc957');
        // Short painted ticks and drainage slots beside the red lanes.
        for(let j=0;j<84;j++)tile(t*(R-.161),j-41.5,.089,.341,.197,'#743b32');
      }
    }
    if(fengyu){
      // West sprint straight continues past both bends. Keep the curved
      // lane paint on top where the two sets of markings meet.
      const end=74.46;
      tile(-43.289,0,12.436,end*2,.159,'#d87b59','塑胶颗粒',5.719);
      for(let j=0;j<=8;j++)line([[-outer+lane*j,-end+5.6],[-outer+lane*j,end-5.6]],.081,.174,'#f4d5b3');
      for(let z of [-69.96,-59.96,40.04,50.04])tile(-41.38,z,9.78,.111,.179,white)
    }
    for(const side of sides) {
      line([[side*R,-straight],[side*outer,-straight]],.19,.178,white);
      line([[side*R,straight],[side*outer,straight]],.20,.178,white);
      for(let k=0;k<8;k++) {
        const x=side*(R+lane*(k+.5));
        tile(x,side*(straight-k*1.51),lane*.82,.19,.187,white);
        tile(x,-side*(straight-2.22),lane*.51,.42,.189,k%2?'#eeb95c':bright);
      }
    }
    // Flush turf, alternating mowing directions and the association-football markings.
    const w=67.33,d=100;
    for(let j=0;j<14;j++)
      tile(0,(j-6.5)*d/14,w+3.16,d/14+.003,.181,fengyu?(j%2?'#658b3d':'#698f40'):west?(j%2?'#429252':'#7fb33e'):(j%2?'#608f4d':'#77a855'),'运动草坪',4.435);
    for(let s of sides)tile(0,51.331*s,w*.994,2.686,.178,fengyu?'#6c8c40':'#609447','运动草坪',4.435);
    outline(0,0,w,d,.202,.14,bright);
    line([[-w/2,0],[w/2,0]],.19,.202,bright);
    circle(0,0,9.15,.202,.19,36,bright);
    disc(0,0,.3,.203,bright);
    for(const s of sides) {
      const z=s*d/2, end=z-s*16.5, pen=z-s*11;
      line([[-20.16,z],[-20.16,end],[20.16,end],[20.16,z]],.19,.202,bright);
      line([[-9.16,z],[-9.16,z-s*5.5],[9.16,z-s*5.5],[9.16,z]],.18,.202,bright);
      disc(0,pen,.28,.202,bright);
      const aa=Math.asin(5.5/9.15);
      line(arc(0,pen,9.15,-s*aa,-s*(pi-aa),16),.19,.202,bright);
      for(const t of sides) {
        // Corner flags, goalposts and the depth of the goal enclosure.
        const x=t*w/2;
        box(x,1.02,z,.075,1.66,.075,bright);
        box(x+t*.27,1.68,z,.54,.32,.055,'#f5c451');
        box(t*3.66,1.42,z,.14,2.44,.14,bright);
        box(t*3.66,1.36,z+s*1.8,.10,2.29,.10,frame);
        box(t*3.66,2.54,z+s*.9,.10,.10,1.8,frame);
      }
      box(0,2.63,z,7.44,.14,.14,bright);
      box(0,2.51,z+s*1.8,7.39,.09,.09,frame);
      block(cx,cz+z+s*1.8,7.39,.093);
      for(let t of sides)block(cx+t*3.65,cz+z+s*.897,.12,1.821);
    }
    grandstand(data,block,cx,cz,west,east,name);
    fieldExtras(data,block,cx,cz,west,east,name,R,lane,straight);
  }
  field(510567727,510567556,false);
  field(1318447724,1005578981,true);
  field(1457983403,1457983402,false);

  function basketball(x,z,width,depth,i,fengyu) {
    const {tile,box,line,circle,arc,outline}=local(x,z);
    const w=Math.min(15,width-1.3), d=Math.min(28,depth-2.4), h=.171;
    tile(0,0,w+.7,d+.7,.144,fengyu?'#157e83':i%2?'#288a73':'#358975','塑胶颗粒');
    outline(0,0,w,d,h,.105,bright);
    line([[-w/2,0],[w/2,0]],.105,h,bright);
    circle(0,0,1.8,h,.10,16,bright);
    for(const s of sides) {
      const end=s*d/2, foul=end-s*5.8, rim=end-s*1.57;
      tile(0,end-s*2.9,4.9,5.8,.157,fengyu?'#dd5155':'#d36e5f','塑胶颗粒');
      line([[-2.45,end],[-2.45,foul],[2.45,foul],[2.45,end]],.10,h,bright);
      circle(0,foul,1.8,h,.10,16,bright);
      const r=Math.min(6.65,w/2-.65);
      line([[r,end],...arc(0,rim,r,0,-s*pi,16),[-r,end]],.105,h,bright);
      box(0,.31,end+s*.62,.84,.29,.85,dark);
      if(fengyu){
        box(0,.64,end+s*.801,1.047,.796,1.252,'#354848');
        box(0,3.677,end-s*1.24,1.856,1.114,.083,'#303c3b');
        box(0,3.677,end-s*1.326,1.742,1.016,.074,'#d09936');
        box(0,3.597,end-s*1.402,.65,.499,.047,'#f8e4b6');
        box(0,3.597,end-s*1.441,.534,.383,.041,'#cb8b27');
      }
      box(0,1.8,end+s*.66,.15,3.31,.16,'#346b72');
      box(0,3.36,end-s*.29,.17,.15,1.93,'#426f77');
      if(!fengyu)box(0,3.67,end-s*1.24,1.8,1.05,.12,'#ebf0e8');
      if(!fengyu)box(0,3.59,end-s*1.31,.71,.51,.04,'#a55a48');
      if(!fengyu)box(0,3.59,end-s*1.34,.59,.39,.033,'#f9f6e9');
      circle(0,rim,.24,3.217,.055,10,'#bc4f34');
    }
  }
  function netCourt(x,z,width,depth,sport,i,fengyu) {
    const {tile,box,line,outline}=local(x,z);
    const tennis=sport==='tennis', volley=sport==='volleyball';
    const w=Math.min(width-1.6,tennis?10.97:volley?9:6.1);
    const d=Math.min(depth-1.8,tennis?23.77:volley?18:13.4);
    const high=tennis?1.02:volley?2.34:1.55;
    const color=fengyu?'#187781':tennis?(i%2?'#538ba1':'#508698'):volley?'#498e7d':'#5b9589';
    tile(0,0,w+.2,d+.2,.145,color,'塑胶颗粒');
    outline(0,0,w,d,.169,.10,bright);
    line([[-w/2,0],[w/2,0]],.10,.169,bright);
    const a=tennis?6.4:volley?3:1.98, side=w/2-(tennis?1.37:volley?0:.46);
    for(const s of sides) {
      line([[-side,s*a],[side,s*a]],.10,.169,bright);
      if(!volley) line([[s*side,-d/2],[s*side,d/2]],.09,.169,bright);
      if(!tennis&&!volley) {
        line([[-w/2,s*(d/2-.76)],[w/2,s*(d/2-.76)]],.09,.169,bright);
        line([[0,s*a],[0,s*d/2]],.09,.169,bright);
      }
      box(s*(w/2+.48),high/2+.16,0,.096,high,.096,dark);
    }
    if(tennis) line([[0,-a],[0,a]],.10,.169,bright);
    box(0,high+.15,0,w+1,.085,.075,bright);
    const fall=tennis?.86:volley?.95:.66;
    for(let k=1;k<=3;k++) box(0,high+.15-k*fall/3,0,w+1,.025,.035,net);
  }
  function tables(x,z) {
    const {box}=local(x,z);
    box(0,.88,0,1.55,.095,2.74,'#416e8a');
    for(const s of sides) box(0,.47,s*.98,1.13,.76,.15,dark);
    box(0,1.01,0,1.78,.16,.037,frame);
    box(0,.934,0,.033,.012,2.74,bright);
  }
  const covered=trainingHall(data,block);
  for(const area of sports) {
    if(covered.has(area.id)) continue;
    if(area.tags.leisure!=='pitch') continue;
    let sport=area.tags.sport;
    if(area.id===510567710) sport='volleyball';
    const target={basketball:[18.4,32],volleyball:[13.9,24],tennis:[18,32.5],badminton:[9.6,16.7],table_tennis:[7,8]}[sport];
    if(!target) continue;
    const {x,z,w,d}=bounds(area.p);
    const table=sport==='table_tennis';
    const cw=table?w*.78:w-1.4, cd=table?d*.84:d-1.05;
    // Measured from the logistics office's overhead view. There are two
    // wider breaks in the row of ten courts and seven basketball courts.
    const north=area.id===510567725||area.id===510567723;
    const centres=area.id===510567725?[-58.58,-46.31,-34.01,-21.78,-7.35,6.57,21.32,33.46,45.7,58.21]
      :area.id===510567723?[-54.527,-36.293,-18.168,-.174,17.922,36.013,54.033]:null;
    const nx=centres?.length??Math.max(1,Math.round(cw/target[0])), nz=Math.max(1,Math.round(cd/target[1]));
    const dx=cw/nx, dz=cd/nz;
    api.group('运动场地／'+({table_tennis:'乒乓球',volleyball:'排球',tennis:'网球',basketball:'篮球',badminton:'羽毛球'}[sport]||'球场')+' '+area.id);
    const yanCourt=area.id===1330704290;
    api.poly(area.p,.122,north||yanCourt?'#df5659':table?'#9cb7a6':sport==='basketball'||area.id===510567725?'#c26858':sport==='tennis'?'#62967f':'#71a69a',[],'塑胶颗粒',6.5);
    for(let col=0;col<nx;col++) for(let row=0;row<nz;row++) {
      const px=centres?256.702+centres[col]:x+(col-(nx-1)*.5)*dx;
      const pz=area.id===510567725?-799.286:z+(row-(nz-1)*.5)*dz;
      if(north)(data.northCourts??=[]).push({sport,x:px,z:pz});
      if(table) tables(px,pz);
      else if(sport==='basketball') basketball(px,pz,dx,dz,row+col,north);
      else netCourt(px,pz,dx,dz,sport,row+col,north||yanCourt);
    }
  }
  courtSurrounds(data,block)
}
