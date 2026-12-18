// South forecourt of the Library and Information Centre, metres, +Z south.
// References: https://jijian.sdust.edu.cn/info/1151/2529.htm (plaza and twin-arm
// lights), https://library.qust.edu.cn/info/1042/3274.htm (south steps).
// Paving modules, garden beds, drain and fixture positions are approximations.
export function buildForecourt(api, data) {
  const {box, face, cyl, rod, poly, rect, texture, group, line, sin, cos, PI} = api;
  let seed = 72819;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const pick = a => a[Math.floor(random() * a.length)];
  const sides = [-1, 1];
  const road = data.roads.find(r => r.id === 510567533).p;
  // Follow the same mitered polyline as the asphalt. This keeps the curved
  // service road open all the way to the east and west wings.
  function edge(d) {
    return road.map(([x,z],i) => {
      let [a,b] = road[i-1] || road[i], [c,e] = road[i+1] || road[i];
      let f = Math.atan2(z-b,x-a), t = Math.atan2(e-z,c-x);
      if(!i) f = t;
      if(i === road.length-1) t = f;
      const u = f + Math.atan2(sin(t-f),cos(t-f))*.5;
      const r = d / cos(u-f);
      return [x+sin(u)*r,z-cos(u)*r];
    });
  }
  function sample(path,x) {
    const i = path.findIndex(p => p[0] >= x);
    const [a,b] = path[i-1], [c,d] = path[i];
    return b+(x-a)*(d-b)/(c-a);
  }
  function section(path,a,b) {
    return [[a,sample(path,a)],...path.filter(p=>p[0]>a && p[0]<b),[b,sample(path,b)]];
  }

  // A regular sawn granite grid with aggregate and individual stone variation.
  const paving = texture('花岗岩铺面',768,768,(g,W,H)=>{
    g.fillStyle='#898883'; g.fillRect(0,0,W,H);
    for(let i=0;i<8;i++) for(let j=0;j<12;j++){
      const x=i*96, z=j*64, k=187+Math.floor(random()*15);
      const tint=random()<.28 ? 4:0;
      g.fillStyle='rgb('+ (k+tint) +','+ (k-1) +','+ (k-tint-2) +')';
      g.fillRect(x+.65,z+.65,95,63);
      g.fillStyle='#fff8e538';g.fillRect(x+1,z+1,94,1);g.fillRect(x+1,z+1,1,62);
      g.fillStyle='#3024181d';g.fillRect(x+1,z+62,94,1);
    }
    const img=g.getImageData(0,0,W,H), p=img.data;
    for(let i=0;i<p.length;i+=4){
      const d=(random()+random()-1)*15+(random()<.068 ? (random()-.6)*83:0);
      p[i]+=d;p[i+1]+=d;p[i+2]+=d;
    }
    g.putImageData(img,0,0);
  });
  const curb=edge(3.115), roadBack=edge(3.43), garden=edge(6.05);
  group('园林／图书信息中心广场铺装');
  // Clear central route from J1 to the front stair landing.
  const apron=section(curb,-90,90);
  poly([[-90,-383],[90,-383],...apron.reverse()],.101,'#fcfbf7',[],paving,6.4);
  const walk=edge(-3.12);
  poly([ ...section(walk,-8.1,8.1),[8.1,-338],[5.05,-334],[5.05,-311],
    [-4.46,-311],[-4.46,-334],[-8.1,-338]],.099,'#ebebe7',[],paving,6.4);
  for (const s of sides) {
    const x=s>0 ? 4.94 : -4.35;
    line([[x,-311],[x,-334],[s*8.0,-338],[s*8.0,sample(walk,s*8.0)]],
      .16,.115,'#797772');
    for (const t of [5.6,16.1]) {
      const a=sample(roadBack,t*s);
      rect(t*s,(a-383)*.5,.18,383+a,.123,'#777873');
    }
  }
  for(let i=0;i<4;i++){
    const z=-381.6+7.2*i;
    rect(0,z,36.6,.30,.117,'#817f7a');
    for(let s of sides) rect(0,z+s*.255,36.6,.068,.117,'#aba89e');
  }
  // Low double curb, interruptions at the crossing, no overlap with road.
  for(const s of sides) for(const d of [1,-1]){
    const p=edge(d*3.227);
    const gap=d===1?16.23:8.15;
    const pts=section(p, s<0?-90:gap,s<0?-gap:90);
    line(pts,.255,.141,'#88867e');
    for(let j=1;j<pts.length;j++){
      const [a,b]=pts[j-1], [u,v]=pts[j], l=Math.hypot(u-a,v-b);
      const n=Math.ceil(l/1.06), angle=-Math.atan2(v-b,u-a);
      for(let k=0;k<n;k++){
        let t=(k+.5)/n;
        box(a+(u-a)*t,.115,b+(v-b)*t,l/n-.012,.109,.247,
          pick(['#b7b6ac','#c3c1b9','#bdbbb3','#bab9b2']),angle);
      }
    }
  }
  // Drain gratings alongside the curb. Flush strips at the stair foot.
  group('园林／图书信息中心排水');
  function grate(x,z,y,angle,w,d,n) {
    rect(x,z,w,d,y,'#727576',null,1,angle);
    rect(x,z,w-.055,d-.049,y+.006,'#363b3b',null,1,angle);
    for(let i=1;i<n;i++){
      const q=(w-.047)*(i/n-.5);
      rect(x+q*cos(angle),z-q*sin(angle),.024,d-.03,y+.011,'#7e8180',null,1,angle);
    }
  }
  const drains=edge(2.85);
  for(const s of sides){
    for(const x of [s*17,s*38,s*60,s*80]) {
      const a=-Math.atan2(sample(drains,x+.25)-sample(drains,x-.25),.5);
      grate(x,sample(drains,x),.094,a,.86,.4,13);
    }
    for(let i=0;i<6;i++)grate((.5+i)*1.66*s,-382.47,.11,0,1.66,.165,26);
  }

  // Rounded terrace hedges: a dark core, cut-out leaf silhouettes and a
  // sparse top layer. Each strip shares the same tile and GPU material.
  const privet=texture('小叶黄杨',384,256,(g,W,H)=>{
    g.fillStyle='#4a612e';g.fillRect(0,39,W,H);
    for(let i=0;i<4650;i++){
      const x=random()*W,y=16+random()*H;
      const k=Math.round(39+random()*48+Math.max(0,1-y/H)*20);
      const a=random()*PI,l=3+random()*7;
      g.fillStyle='rgb('+k+','+(k+31)+','+Math.floor(k*.49)+')';
      for(const u of (x<11 ? [x,x+W] : x>W-11 ? [x,x-W] : [x])){
        g.beginPath();g.ellipse(u,y,l,l*.50,a,0,2*PI);g.fill();
      }
    }
  },true);
  group('图书信息中心／阶前绿篱');
  function hedge(x0,x1,z,y,d,h) {
    const n=Math.ceil((x1-x0)/.35),v=random();
    let prev;
    for(let i=0;i<=n;i++){
      const x=x0+(x1-x0)*i/n,top=y+h+.065*(random()-.5);
      const lo=z-d*.5+.05*(random()-.5),hi=z+d*.5+.05*(random()-.5);
      const section=[[x,y,hi],[x,top,hi],[x,top+.016,lo],[x,y,lo]];
      const u=v+(x-x0)/1.36,w=v+(x-x0-(x1-x0)/n)/1.36;
      if(i)for(let j=0;j<3;j++){
        const a=j===0 ? .96 : j===1 ? .18 : .02, b=j===2 ? .96 : j===1 ? .88 : .02;
        face([prev[j],section[j],section[j+1],prev[j+1]],j===1?'#fbffcd':'#dcf2ce',privet,
          [[w,a],[u,a],[u,b],[w,b]],false,j===0?[.64,.64,1,1]:j===2?[1,1,.64,.64]:[1,.98,.96,.99]);
      }
      if(!i||i===n) face(section,'#e2f2cc',privet,[[0,.96],[0,0],[1,0],[1,.96]],!i);
      prev=section;
    }
    for(let i=0;i<(x1-x0)*7;i++){
      const x=x0+.155+random()*(x1-x0-.31),t=z+(random()-.5)*d*.85,a=random()*PI;
      const r=.099+random()*.077,b=y+h-.085,f=y+h+.061*random()+.013;
      const dx=cos(a)*r,dz=sin(a)*r;
      face([[x-dx,b,t-dz],[x+dx,b,t+dz],[x+dx,f,t+dz+.04],[x-dx,f,t-dz+.04]],
        '#ebf8c9',privet,[[0,.44],[.37,.44],[.37,0],[0,0]]);
    }
  }
  for(let s of sides)for(let j=0;j<4;j++){
    const w=16.4-j*1.33,x=s*(16.04+w*.5),z=-433+39.47+j*3,h=4.2-j*1.02;
    hedge(x-w*.5+.28,x+w*.5-.28,z+.05,h+.19,2.47,.52);
  }

  // Twin-arm plaza lanterns (white diffuser is a separate night material).
  const lampMat=texture('庭院灯罩',4,4,g=>{g.fillStyle='#fffefa';g.fillRect(0,0,4,4)});
  data.courtLamps=[];
  function lamp(x,z) {
    const y=5.20,c='#444f52';
    data.courtLamps.push([x,y,z]);
    data.blocks.push({p:[[x-.15,z-.15],[x+.15,z-.15],[x+.15,z+.15],[x-.15,z+.15]],holes:[]});
    cyl(x,.154,z,.242,.266,.118,'#a6a39c',12);
    cyl(x,.234,z,.155,.184,.056,c,10);
    cyl(x,.49,z,.101,.142,.49,c,10);
    cyl(x,2.54,z,.054,.087,4.59,c,9);
    cyl(x,.749,z,.111,.111,.061,'#88918f',10);
    for(let s of sides){
      const u=x+.648*s;
      rod([x,4.61,z],[x+s*.48,y+.008,z],.043,c,7,.035);
      box(u,y+.085,z,.66,.094,.243,c);
      box(u,y+.14,z,.485,.037,.19,'#656f72');
      for(let n of sides) face([[u-.255,y-.03,z+n*.095],[u+.255,y-.03,z+n*.095],
        [u+.283,y+.039,z+n*.095],[u-.283,y+.039,z+n*.095]],
        '#fff2d7',lampMat,[[0,1],[1,1],[1,0],[0,0]],n<0);
      rect(u,z,.51,.19,y-.029,'#fff2d7',lampMat,1);
    }
  }
  group('图书信息中心／庭院灯');
  for(const s of sides){
    lamp(s*17.55,-381.52); // outside the lower stair abutments
    for(const x of [36,56.4,75])lamp(x*s,-385.65);
  }

  // Three planting islands each side, cut back to meet the curved service lane.
  const end=-381.55;
  const front=x=>Math.min(-363,sample(garden,x));
  group('图书信息中心／下沉绿地收边');
  for(const s of sides)for(const [l,r] of [[18.25,34.84],[37.15,55.22],[57.61,85.65]]){
    const left=s===1?l:-r,right=s===1?r:-l;
    const xSteps=Math.ceil((r-l)/.85),rim=[[left+.36,end],[right-.36,end],[right,end+.36],
      [right,front(right)-.36]];
    for(let i=xSteps;i>=0;i--){
      const x=left+.36+(right-left-.72)*i/xSteps;
      rim.push([x,front(x)]);
    }
    rim.push([left,front(left)-.36],[left,end+.36]);
    poly(rim,.146,'#809657',[],'草甸',8);
    // A solid base below the jointed curb hides small gaps at the corners.
    line([...rim,rim[0]],.192,.162,'#797a69');
    for(let i=0;i<rim.length;i++){
      const [a,b]=rim[i],[c,e]=rim[(i+1)%rim.length], length=Math.hypot(c-a,e-b);
      const n=Math.ceil(length/1.18);
      for(let k=0;k<n;k++){
        const t=(k+.5)/n;
        box(a+t*(c-a),.132,b+t*(e-b),length/n-.009,.121,.179,
          pick(['#bbb7aa','#c4bfb4','#b6b3a8']),-Math.atan2(e-b,c-a));
      }
    }
    for(let j=0;j<(right-left)*9;j++){
      const x=left+.57+random()*(right-left-1.14),z=random()<.45 ? end+.32+random() : front(x)-.6-random();
      for(let i=0;i<5;i++){
        const a=random()*PI*2, h=random()*.13+.045, k=.042*random(),p=x+cos(a)*k,t=z+sin(a)*k;
        face([[p-.014,.138,t],[p+.013,.138,t+.018],[p+cos(a)*.076,.146+h,t+sin(a)*.083]],
          pick(['#789242','#94a554','#859447','#9daa59']));
      }
    }
    hedge(left+.39,right-.39,end+.59,.135,.74,.43);
    if(l<40)hedge(Math.max(left+.39,-48.65),Math.min(right-.39,50.8),-363.65,.136,.82,.46);
  }
  // The outermost original trees were on the carriageway, just south of
  // the actual planting beds. Keep them on those beds with intact spacing.
  for(const row of api.instances){
    const [name,x,,z]=row;
    if(name.startsWith('proto_tree')&&z===-368&&Math.abs(x)>60&&Math.abs(x)<86){
      row[3]=Math.min(z,Math.round((front(x)-2.37)*100)/100);
    }
  }
}
