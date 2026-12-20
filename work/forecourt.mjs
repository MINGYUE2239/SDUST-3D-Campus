// South forecourt of the Library and Information Centre, metres, +Z south.
// References: https://jijian.sdust.edu.cn/info/1151/2529.htm (plaza and twin-arm
// lights), https://library.qust.edu.cn/info/1042/3274.htm (south steps).
// https://www.sdust.edu.cn/info/1034/26449.htm (2026 aerial, plate Q)
// https://www.sdust.edu.cn/info/1415/24659.htm (south elevation, R).
// Paving modules, garden beds, drain and fixture positions are approximations.
import {arrival,apron as stairEnd} from './library-approach.js';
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
  const curb=edge(3.115), roadBack=edge(3.43);
  group('园林／图书信息中心广场铺装');
  // Clear central route from J1 to the front stair landing.
  const apron=section(curb,-90,90);
  poly([[-90,-396],[90,-396],...apron.reverse()],.101,'#fcfbf7',[],paving,6.4);
  const walk=edge(-3.12);
  poly([ ...section(walk,-8.1,8.1),[8.1,-338],[5.05,-334],[5.05,-311],
    [-4.46,-311],[-4.46,-334],[-8.1,-338]],.099,'#ebebe7',[],paving,6.4);
  for (const s of sides) {
    const x=s>0 ? 4.94 : -4.35;
    line([[x,-311],[x,-334],[s*8.0,-338],[s*8.0,sample(walk,s*8.0)]],
      .16,.115,'#797772');
    // Alternating ribbons on either side of the unbroken axial approach.
    // Trim every course against the curved kerb, even at the steep ends.
    const end=stairEnd-432.6;
    for(const [t,w] of [[8.613,4.496],[12.08,.132],[17.16,1.872]]){
      const a=sample(roadBack,(t+w*.5)*s)-.116;
      rect(t*s,(a+end)/2,w,a-end,.123,'#adaaa7',paving,6.4);
    }
    for(let n=0;n<16;n++){
      const z=-392.71+2.454*n,thick=n%2?.581:.889;
      const near=18.12;
      let limit=82.27;
      while(limit>near&&sample(roadBack,s*limit)<z+thick*.5+.165)limit-=.125;
      if(limit<near+.21)continue;
      rect((limit+near)*s*.5,z,limit-near,thick,.119,n%2?'#aba8a3':'#b3b0ac',paving,5.4);
      for(let k of sides)rect((limit+near)*s*.5,z+k*(thick*.5+.109),limit-near,.06,.121,'#999790');
    }
  }
  for(let j=-1;j<=1;j++)rect(j*13.72,-366.4,.089,28.969,.12,'#858481');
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
    for(let i=0;i<6;i++)grate((.5+i)*1.66*s,stairEnd-432.48,.11,0,1.66,.165,26);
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
  for(const s of sides){
    for(const [lo,hi,end,h] of arrival.beds){
      const u=arrival.half+.278,v=end-.278;
      hedge(s===1?u:-v,s===1?v:-u,(lo+hi)/2-433,h+.168,hi-lo-.583,.279);
    }
    // Low, narrow perimeter bed around the stepped hedges.
    const x=26.291,z=-388.02,w=2.52,d=12.987;
    box(s*x,.186,z,w,.181,d,'#afaaa1');
    rect(s*x,z,w-.26,d-.28,.282,'#7c9143','草甸',3);
    hedge(s*x-.94,s*x+.94,z,.274,d-.617,.32);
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
    lamp(s*18.32,-379.852);
    for(const x of [35.4,54.8,74.9])lamp(x*s,-386.28);
  }

  // Permanent square tree grates follow three rows. Exclude all temporary
  // orientation tents, buses and exhibition stands. Draw the trunks with the
  // existing instanced deciduous canopies at the scale of the recent photo.
  group('图书信息中心／广场树池与条带铺地');
  data.libraryRows=[];
  for(const s of sides)for(let row=0;row<3;row++){
    const z=-357.882-row*5.151;
    for(let j=0;j<8;j++){
      const x=s*(23.17+j*5.967);
      if(sample(roadBack,x)<z+1.152)break;
      const k=.254+random()*.061;
      api.instantiate('proto_tree'+((row*3+j+(s+1))%9),x,.143,z,k,random()*PI*2,.369+random()*.083);
      data.libraryRows.push([x,z]);
      box(x,.136,z,1.995,.071,1.995,'#b2aca2');
      rect(x,z,1.727,1.727,.181,'#695f50');
      for(const l of sides){
        rect(x+.945*l,z,.081,1.932,.182,'#928e87');
        rect(x,z+.945*l,1.933,.081,.182,'#928e87');
        for(let a=0;a<5;a++)rect(x+l*(.302+.121*a),z,.072,1.722,.189,'#636662');
        for(let a=0;a<8;a++)rect(x,z+l*(.194+.086*a),1.721,.032,.197,'#666964');
      }
    }
  }
}
