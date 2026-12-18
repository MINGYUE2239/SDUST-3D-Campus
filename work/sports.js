// Coordinates are campus-aligned metres, with the positive Z axis pointing south.
// The area, running-track and pitch records sometimes describe the same field.
// Use the pitch for the centre line and the stadium footprint for the apron.
export function buildSports(api, sports) {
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
    const poly=(pts,y,color)=>api.poly(shift(pts),y,color);
    const line=(pts,width,y,color=white)=>api.line(shift(pts),width,y,color);
    const box=(x,y,z,w,h,d,c)=>api.box(cx+x,y,cz+z,w,h,d,c);
    const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
    const tile=(x,z,w,d,y,c)=>poly(rect(x,z,w,d),y,c);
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

  // Grandstands on the west straight. The high-ground field has a narrower apron.
  function stand(cx,cz,compact) {
    const {box}=local(cx,cz);
    const rows=compact?5:9, run=compact?54:80, step=compact?.78:1.05;
    const deck=rows*step, front=-47.2, back=front-deck;
    const col=['#70a6b2','#5795a3','#437d8e','#76adc1','#83bbbd'];
    for(let k=0;k<rows;k++) {
      const h=.48+.45*k, x=front-(k+.5)*step;
      box(x,.11+h/2,0,step+.015,h,run,'#d4cdc0');
      for(let j=0;j<4;j++) {
        const z=run/4*(j-1.5);
        box(x-.1,h+.22,z,step*.63,.20,run/4-1.5,col[(k+(j%2)*2)%col.length]);
      }
    }
    const top=rows*.45+.22;
    box(back,top/2+.13,0,.35,top,run,'#b3b5b0');
    for(let j=-4;j<=4;j++) box(back,top+.58,j*run/8,.10,1.12,.10,dark);
    box(back,top+1.1,0,.12,.1,run,dark);
    if(compact) return;
    for(let j=-3;j<=3;j++) {
      const z=j*run/6.2;
      box(back+.12,5.1,z,.48,10,.5,dark);
      box(front-deck*.42,9.98,z,deck+4,.38,.34,frame);
    }
    const roofX=front-deck*.42;
    box(roofX,10.42,0,deck+4,.58,run+2,'#e6e2d5');
    for(let j=-6;j<=6;j++) box(roofX,10.77,j*run/13,deck+4,.16,.17,'#bec6c1');
    box(roofX+(deck+4)/2,10.32,0,.27,.75,run+2,'#8eafba');
    // An open technical area and two team benches opposite the stands.
    for(const s of sides) {
      box(49,.48,s*11,1.05,.68,7.15,'#d6ddd6');
      box(49.5,1.12,s*11,.12,1.32,7.15,'#7997a2');
      box(48.85,2.28,s*11,1.75,.16,7.49,'#e9e5d6');
      for(const t of sides) box(49.53,1.2,s*11+t*3.63,.12,2.15,.14,dark);
    }
  }

  function field(areaId,pitchId,west) {
    const stadium=byId.get(areaId), pitch=byId.get(pitchId);
    if(!stadium||!pitch) return;
    const {x:cx,z:cz}=bounds(pitch.p);
    const {poly,line,tile,outline,box,arc,circle,disc}=local(cx,cz);
    api.poly(stadium.p,.108,'#c9bea8');
    const R=35.6, lane=1.165, straight=42.2, outer=R+lane*8;
    const oval=r=>[
      ...arc(0,-straight,r,pi,2*pi,36),
      ...arc(0, straight,r,0,pi,36)
    ];
    const border=(r,y,w,color)=>{
      const pts=oval(r); line([...pts,pts[0]],w,y,color);
    };
    poly(oval(outer+.82),.123,'#e6dcc5');
    poly(oval(outer+.27),.136,west?'#bd6854':red);
    // Alternating lane values make the curves legible at a distant camera scale.
    for(let k=1;k<8;k+=2) border(R+lane*(k+.5),.146,lane-.04,west?'#c97158':'#c76c58');
    for(let k=0;k<=8;k++) border(R+lane*k,.166,k===0||k===8?.18:.115,white);
    poly(oval(R-.10),.153,grass);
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
    const w=64,d=100;
    for(let j=0;j<14;j++)
      tile(0,(j-6.5)*d/14,w,d/14+.003,.181,j%2?'#65a363':'#70ad69');
    outline(0,0,w,d,.202,.20,bright);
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
      for(let j=-6;j<=6;j++) box(j*.54,1.34,z+s*1.8,.03,2.29,.03,chalk);
      for(let j=0;j<5;j++) box(0,.25+j*.455,z+s*1.8,7.38,.03,.03,chalk);
    }
    stand(cx,cz,west);
    // Floodlight poles at the corners of the rectangular infield complex.
    for(const sx of sides) for(const sz of sides) {
      const x=sx*(west?41:47.4), z=sz*(west?64:68);
      api.cyl(cx+x,9.5,cz+z,.16,.34,18.8,'#879496',8);
      box(x,19.25,z,3.65,1.82,.48,dark);
      for(let j=-1;j<=1;j++) box(x+j*1.1,19.29,z-sz*.28,.95,1.42,.15,white);
    }
  }
  field(510567727,510567556,false);
  field(1318447724,1005578981,true);
  field(1457983403,1457983402,false);

  function basketball(x,z,width,depth,i) {
    const {tile,box,line,circle,arc,outline}=local(x,z);
    const w=Math.min(15,width-1.3), d=Math.min(28,depth-2.4), h=.171;
    tile(0,0,w+.7,d+.7,.144,i%2?'#629b93':'#5b9692');
    outline(0,0,w,d,h,.105,bright);
    line([[-w/2,0],[w/2,0]],.105,h,bright);
    circle(0,0,1.8,h,.10,16,bright);
    for(const s of sides) {
      const end=s*d/2, foul=end-s*5.8, rim=end-s*1.57;
      tile(0,end-s*2.9,4.9,5.8,.157,clay);
      line([[-2.45,end],[-2.45,foul],[2.45,foul],[2.45,end]],.10,h,bright);
      circle(0,foul,1.8,h,.10,16,bright);
      const r=Math.min(6.65,w/2-.65);
      line([[r,end],...arc(0,rim,r,0,-s*pi,16),[-r,end]],.105,h,bright);
      box(0,.31,end+s*.62,.84,.29,.85,dark);
      box(0,1.8,end+s*.66,.15,3.31,.16,'#346b72');
      box(0,3.36,end-s*.29,.17,.15,1.93,'#426f77');
      box(0,3.67,end-s*1.24,1.8,1.05,.12,'#ebf0e8');
      box(0,3.59,end-s*1.31,.71,.51,.04,'#a55a48');
      box(0,3.59,end-s*1.34,.59,.39,.033,'#f9f6e9');
      circle(0,rim,.24,3.217,.055,10,'#bc4f34');
    }
  }
  function netCourt(x,z,width,depth,sport,i) {
    const {tile,box,line,outline}=local(x,z);
    const tennis=sport==='tennis', volley=sport==='volleyball';
    const w=Math.min(width-1.6,tennis?10.97:volley?9:6.1);
    const d=Math.min(depth-1.8,tennis?23.77:volley?18:13.4);
    const high=tennis?1.02:volley?2.34:1.55;
    const color=tennis?(i%2?'#538ba1':'#508698'):volley?'#d78a69':'#5b9589';
    tile(0,0,w+.2,d+.2,.145,color);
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
  for(const area of sports) {
    if(area.tags.leisure!=='pitch') continue;
    let sport=area.tags.sport;
    if(area.id===510567710) sport='volleyball';
    const target={basketball:[18.4,32],volleyball:[13.9,24],tennis:[18,32.5],badminton:[9.6,16.7],table_tennis:[7,8]}[sport];
    if(!target) continue;
    const {x,z,w,d}=bounds(area.p);
    const table=sport==='table_tennis';
    const cw=table?w*.78:w-1.4, cd=table?d*.84:d-1.05;
    const nx=Math.max(1,Math.round(cw/target[0])), nz=Math.max(1,Math.round(cd/target[1]));
    const dx=cw/nx, dz=cd/nz;
    api.poly(area.p,.122,table?'#9cb7a6':sport==='basketball'?'#ca8266':sport==='tennis'?'#62967f':'#71a69a');
    for(let col=0;col<nx;col++) for(let row=0;row<nz;row++) {
      const px=x+(col-(nx-1)*.5)*dx, pz=z+(row-(nz-1)*.5)*dz;
      if(table) tables(px,pz);
      else if(sport==='basketball') basketball(px,pz,dx,dz,row+col);
      else netCourt(px,pz,dx,dz,sport,row+col);
    }
  }
}
