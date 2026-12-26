import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall,ceiling} from './hall-shell.mjs';
import {stack,standing,deskScreen,rounded,shrub,sofa,chair,screen,poster,mapBoard,table} from './hall-furniture.mjs';
import {westLobby,serviceLobby,leisure} from './hall-detail.mjs';
import {trolley} from './hall-reading.mjs';
import {lectureHall} from './hall-auditorium.mjs';
const {sin,cos}=Math;
function doorway(x,z,a,h,title,w=1.658,closed=false,glass=false,mahogany=false){
  frame(x,z,a,()=>{
    const c=mahogany?'#562424':glass?'#465156':'#9f6336',mat=glass?metal:wood;
    box(0,(h+2.676)*.5,0,w+.265,h-2.676,.184,milk);
    box(0,2.564,0,w+.296,.283,.323,c,mat);
    box(0,.016,0,w+.158,.036,.472,'#595456',marble);
    for(const s of sides){
      const u=s*(w/2+.057);
      solid(u,1.215,0,.126,2.43,.328,c,mat);
      if(closed){
        box(s*(w*.25+.004),1.205,0,w*.5-.014,2.41,.104,c,mat);
        box(s*.093,1.058,.096,.032,.369,.042,'#cfb77f',metal);
        if(!mahogany){
          box(s*.245,1.665,.053,.197,.727,.025,'#252b34',metal);
          quad(s*.245,1.663,.071,.162,.694,'#56747c',pane)
        }else for(const y of [.51,1.602]){
          const dy=y>1?.559:.31;
          for(const k of sides){
            box(s*w*.25,y+k*dy,.062,w*.395,.033,.019,'#873d2a',wood);
            box(s*w*.25+k*w*.1975,y,.062,.042,dy*2,.019,'#793624',wood)
          }
        }
      }
    }
    if(closed)block(0,0,w,.134);
    if(title){
      label(title,-w/2-.526,1.765,.113,.64,.242,0,'#f6f6f5','#1e408a');
      box(-w/2-.526,1.773,.092,.697,.292,.04,blue)
    }
    cylinder(0,2.419,.081,.072,.027,'#fff6dc',10,lamp);
  })
}
function zoneFront(name,x,z,angle,w,h,{closed=false,glass=false,mahogany=false,opening=1.655,slide=false}={}){
  frame(x,z,angle,()=>{
    for(let s of sides){
      const a=opening/2+.119;
      if(glass)glassWall(a*s,0,w/2*s,0,h,0,slide);
      else beam(a*s,0,w/2*s,0,h,milk)
    }
    doorway(0,0,0,h,name,opening,closed,glass,mahogany);
    if(!closed)plane(0,.051,0,opening-.05,.021,'#aaa290',metal);
    mark(name,0,-2.437)
  })
}
function carpet(x,z,w,d){
  plane(x,.011,z,w,d,'#cbc9c4',vinyl)
}
function studyWing(s,night){
  const f=1,h=clear(1),x=s*54.947,z=-20.39;
  room(f,night?'24小时自习室':'24小时书屋');
  if(night){
    ceiling(x-13.954,-36.78,x-2.565,-4,h,'square',2.851);
    ceiling(x-2.565,-36.78,x+2.565,-4,h,'louvers',2.562,true);
    ceiling(x+2.565,-36.78,x+13.954,-4,h,'square',2.851);
  }else ceiling(x-13.954,-36.78,x+13.954,-4,h,'louvers',2.891,true);
  frame(x,z,0,()=>{
    carpet(0,-.926,27.559,29.5);
    const name=night?'24小时自习室':'24小时书屋';
    zoneFront(name,0,night?12.231:13.947,0,27.842,h,{glass:true,opening:2.484});
    zone(name,0,-1.022,27.721,29.9);
    for(let k of sides){
      if(k*s>0)continue;
      beam(k*13.918,-8.877,k*13.918,night?12.231:13.873,h);
    }
    if(night){
      // Main two banks, a long writing wall and a glazed divider. The
      // rear cross aisle connects the two adjacent banks of study seats.
      for(let X of [-11.082,-7.635,-1.972,1.972,7.413,10.958])
        for(let j=0;j<7;j++)table(X,10.117-3.533*j,0,'study');
      beam(-4.191,-12.211,-4.191,12.173,h,'#dad6d3',.138);
      for(let j=0;j<108;j++)box(-4.112,1.788,12.043-.224*j,.011,3.536,.008,'#c9c4bf');
      for(const [a,b] of [[-12.371,-4.343],[-3.258,4.851],[5.863,12.22]]){
        glassWall(4.192,a,4.192,b,3.009,Math.round((b-a)/1.587));
        beam(4.192,a,4.192,b,h-3.009,milk,.16,flat,3.009);
        box(4.192,2.441,(a+b)/2,.123,.055,b-a,iron,metal);
        for(let j=a+.155;j<b;j+=1.621)quad(4.123,1.7,j,.24,2.922,'#bccbd3',pane,-H);
      }
      for(const q of [-3.793,5.349])pier(4.208,q,h,.908,1.005);
      for(const z of [-11.873,11.91]){
        box(3.112,3.389,z,1.144,.097,.223,iron,metal);
        for(let i=0;i<8;i++)box(3.112,3.332,z-.094+.027*i,1.088,.023,.013,steel,metal);
      }
      for(let i=0;i<6;i++){
        const q=11.476-i*4.124;
        box(0,3.324,q,.241,.05,.145,steel,metal);
        cylinder(0,3.277,q,.078,.061,white,12)
      }
      for(let i=0;i<6;i++)stack(-11.27+4.398*i,-15.18,4,0,i,'high');
      beam(-13.437,-14.946,-13.437,13.882,h,'#e2d8cb',.143,wood);
      print('study-wall',-4.096,2.307,2.105,16.687,1.814,H);
      // Clock fixed to the inner side of the pier, opposite the lettering.
      frame(3.727,5.349,-H,()=>{
        pipe([0,2.24,0],[0,2.24,.064],.199,'#9c9691',metal,36);
        pipe([0,2.24,.066],[0,2.24,.073],.177,white,flat,36);
        for(let i=0;i<12;i++)pipe([.133*sin(i*PI/6),2.24+.133*cos(i*PI/6),.075],[.158*sin(i*PI/6),2.24+.158*cos(i*PI/6),.075],.006,iron);
        pipe([0,2.24,.081],[-.071,2.29,.081],.007,black);
        pipe([0,2.24,.084],[.117,2.30,.084],.005,black);
      });
      for(let [u,v,j] of [[1.063,10.454,4],[1.119,10.201,2],[1.431,10.358,1]]){
        for(let k=0;k<j;k++){
          let a=.137*sin(k*9+j),y=.765+.028*k;
          box(u,y+.014,v,.191,.026,.235,'#ebe8d8',flat,a);
          box(u,y+.027,v,.198,.005,.24,['#82a3d4','#b3c3cc','#967b5e','#84b7ca'][k],flat,a);
          box(u,y+.031,v,.156,.002,.102,'#e0dfcc',flat,a)
        }
      }
      spot('allnight',name,.043,11.925,0,-.072,'CsANlF81A',72);
    }else{
      for(let i=0;i<4;i++)for(let j=0;j<6;j++){
        table(1.875+i*3.297,7.59-j*3.962,0,'study');
      }
      for(let i=0;i<6;i++)for(let j=0;j<2;j++)stack(-12.408+2.025*i,-9.817+j*9.461,8,H,i+2*j);
      solid(-5.739,.542,7.443,6.933,1.065,1.052,'#d5ad7f',wood);
      box(-5.739,1.09,7.443,7.032,.065,1.137,cream,marble);
      for(let j=0;j<2;j++)deskScreen(-7.264+2.072*j,1.125,7.443);
      trolley(-9.935,7.445);
      glassWall(6.669,-12.482,6.669,11.818,3.068,15);
      beam(6.669,-12.482,6.669,11.818,h-3.068,milk,.116,flat,3.068);
      box(6.669,2.449,-.332,.113,.066,24.316,iron,metal);
      glassWall(-12.58,-14.87,13.617,-14.87,3.122,17,true);
      doorway(.161,-14.682,0,h,'',2.018,true);
      for(let i=0;i<3;i++)box(-6.759+i*1.116,.962,7.981,.037,1.746,.024,cream,marble);
      spot('bookhouse',name,-.893,11.374,.136,-.041,'L3ItAEz1g',74)
    }
  })
}
function lowerCentre(){
  const h=clear(1);
  room(1,'一层公共区');
  for(let k of sides){
    for(let x of [7.994,15.781,24.164,32.04])for(let z of [-16.106,-7.43,7.68,16.718,25.268]){
      if(z>23||z===-16.106||z===16.718||z===-7.43&&(x>18||x===7.994&&k===1))continue;
      pier(k*x,z,h,.889)
    }
    // Opaque service enclosures; no layouts or systems behind closed doors.
    for(const z of [15.963,-15.36]){
      const x=k*28.27,w=z>0?18.8:19.96;
      const Z=z>0?7.087:10.294;
      solid(x,h/2,z,w,h,Z*2,'#eae5db');
      box(x,.065,z,w+.04,.13,Z*2+.041,grey,metal);
      const side=z>0?PI:0;
      for(const u of [-4.32,4.32])doorway(x+u,z>0?z-Z-.127:z+Z+.127,side,h,'',1.49,true);
    }
    for(let z of [-12.483,13.479])for(let x of [5.55,12.296])sofa(x*k,z,z<0?0:PI,'#548092',3);
    for(let i=0;i<3;i++)sofa(k*11.509,(i-1)*3.823,-k*H,'#607477');
    for(let z of [-9.912,9.721])shrub(k*12.8,z,1.307)
  }
  for(let i=-3;i<=3;i++)for(let j=0;j<2;j++)table(i*4.145,18.914+4.23*j,0,'study');
  beam(-17.905,16.818,-3.379,16.818,h);beam(3.379,16.818,17.905,16.818,h);
  glassWall(-8.601,-4.583,-8.601,5.295,h,7,true);
  for(const k of sides)for(let i=0;i<4;i++)sofa(k*4.873,-4.109+i*2.811,k*H,'#7d9994',3);
  serviceLobby();westLobby();
  // The 1F corridor turns behind the door pier. Its directory is set into
  // the pier, while the reading-room glazing starts past the return.
  pier(-59.469,4.717,h,.993,1.213);
  mapBoard(1,-60.022,4.714,-H);
  box(-62.416,1.857,7.755,11.813,3.702,.033,'#efeae1');
  box(-62.416,.058,7.732,11.813,.116,.026,'#b7ae9e',metal);
  box(-62.551,1.857,-8.075,11.682,3.702,.037,'#f5f1ed');
  box(-62.551,.058,-8.052,11.683,.116,.022,'#ccc4b3',metal);
  box(-59.249,2.907,-5.47,.048,.321,1.991,'#1c4073');
  label('自习室   ↑',-59.278,2.91,-5.395,1.688,.297,-H,'#f9f9f2','#294174');
  for(let u of [-6.114,-4.916])pipe([-59.249,3.04,u],[-59.249,h,u],.014,iron);
  box(-59.993,1.549,5.174,.032,1.774,.083,red);
  for(let i=0;i<6;i++)box(-60.014,.837+i*.284,5.174,.033,.084,.091,white);
  spot('woodstair','西厅木阶梯',-63.861,-.366,H+.002,-.016,'Iv8Csa7ho',91);
  ceiling(-68.94,4,-41,36.78,h,'square',3.43);
  for(let k=0;k<6;k++){
    for(let i=0;i<3;i++)stack(-66.67+1.916*k,12.3+i*8.301,7,H,i+k);
    for(let i=0;i<4;i++)table(-54.685+3.655*i,10.448+4.397*k,0,'study')
  }
  zoneFront('自习区',-54.948,7.833,PI,27.86,h,{glass:true,opening:2.411});
  carpet(-54.96,22.011,27.632,28.071)
}
export function levelOne(){
  studyWing(-1,true);studyWing(1,false);lectureHall();lowerCentre()
}

function secondShowcase(){
  const h=clear(2);
  room(2,'山科之窗');
  zone('山科之窗',0,-24.012,28.987,15.221);
  // Frames in two staggered rows over an undulating blue belt, with the
  // larger video screen set to one side. All artwork is newly drawn.
  beam(-10.423,-30.211,10.423,-30.211,h,'#f4f4ee');
  print('waves',0,1.283,-30.114,19.381,2.187);
  box(0,3.573,-30.008,20.761,.281,.527,milk);
  box(0,3.408,-30.063,20.513,.065,.128,'#fff0bc',lamp);
  for(let j=0;j<2;j++)for(let i=0;i<5-j;i++)poster(-1.912+i*1.736+j*.868,j?1.317:2.568+.103*(i%2),-30.041,i%3===2?1.347:1.073,i%3===2?.749:.595,'poster'+(i+j*3)%6);
  screen(-4.327,1.943,-30.053,2.315);mark('山科之窗',.82,-27.36);
  for(let s of sides){
    sofa(s*6.716,-22.286,PI,'#4b727b');shrub(s*8.631,-22.329);
    pier(s*11.914,-23.03,h);
    mapBoard(2,s*11.914,-22.402);
    for(let j=-2;j<=2;j++)poster(j*2.954,1.849,-14.851,1.374,.931,'poster'+(2+j),PI)
  }
  spot('window','山科之窗',.519,-25.686,.045,.014,'isIzArVCx',76);
}
// Corridor side of the small media rooms. Keep the leaf positions, adjacent
// openings and service niches in the six different panorama views distinct.
function fireCase(x){
  frame(x,0,0,()=>{
    box(0,1.284,.108,.553,.811,.053,'#aaa49e',metal);
    box(0,1.283,.136,.492,.755,.023,'#48454a',metal);
    print('fire-case',0,1.285,.151,.391,.616);
    box(.259,1.32,.168,.022,.157,.048,iron,metal);
    for(let i of sides){
      const u=i*.147;
      cylinder(u,.303,.337,.093,.537,'#b32632',17,metal);
      cylinder(u,.58,.337,.034,.072,'#b32632',14,metal,.093);
      cylinder(u,.627,.337,.034,.047,steel,10,metal);
      cylinder(u,.042,.337,.093,.062,'#92242b',16,metal);
      box(u,.666,.337,.077,.043,.046,red,metal);
      box(u+.048,.686,.337,.141,.014,.039,black,metal);
      pipe([u-.022,.657,.34],[u-.113,.561,.435],.013,onyx);
      pipe([u-.113,.561,.435],[u-.091,.147,.425],.014,onyx);
      quad(u,.317,.434,.081,.254,'#c6cdd5');
      quad(u,.341,.438,.077,.131,'#bd3f54');
      block(u,.337,.219,.235)
    }
  })
}
function mediaEntrance(kind,name,w,h){
  const cinema=kind==='cinema',micro=kind==='class',share=kind==='sofa',studio=kind==='green',brain=kind==='brain';
  const woodC='#a66c43',darker='#744728';
  const cuts=[[0,micro?.858:share?1.337:cinema?1.327:studio?1.304:1.359,share||cinema,true]];
  if(share)cuts.push([3.092,.874,false,false]);
  if(micro)cuts.unshift([-3.258,1.224,true,false]);
  if(brain)cuts.push([1.685,.847,false,false]);
  if(studio)cuts.push([2.598,1.314,true,false]);
  let last=-w*.5;
  for(let [x,b,closed,main] of cuts){
    beam(last,0,x-b*.5-.097,0,h);
    last=x+b*.5+.097;
    frame(x,0,0,()=>{
      const u=b/2,t=2.367,hasLites=cinema||(studio&&!main);
      box(0,(h+t+.359)/2,0,b+.202,h-t-.359,.176,milk);
      box(0,t+.166,0,b+.212,.396,.49,woodC,wood);
      box(0,t+.345,.263,b+.23,.036,.064,darker,wood);
      box(0,t-.026,.25,b+.003,.022,.026,darker,wood);
      // Brushed brass medallion and a recessed downlight. No fictitious
      // room numbers are attached to the small doors.
      for(let j=-1;j<=1;j++)pipe([j*.027,2.425,.24],[j*.027,2.425,.258],.029,'#eac477',metal,14);
      cylinder(0,t-.043,.065,.056,.026,'#fff2db',18,lamp);
      box(0,.016,0,b+.171,.036,.574,'#454049',marble);
      for(let s of sides){
        solid(s*(u+.042),1.355,0,.112,2.741,.498,woodC,wood);
        box(s*(u+.089),1.389,.261,.034,2.763,.044,'#945732',wood);
        box(s*(u+.002),1.162,.219,.037,2.341,.038,darker,wood);
        box(s*(u+.029),.048,.241,.099,.069,.036,'#885230',wood);
        if(closed){
          box(s*(u*.5+.004),1.173,-.123,u-.012,2.339,.061,woodC,wood);
          if(hasLites){
            box(s*u*.52,1.769,-.085,.201,.742,.035,darker,wood);
            quad(s*u*.52,1.769,-.064,.164,.696,'#222334');
            for(let k=0;k<3;k++)quad(s*u*.52,1.629+.147*k,-.052,.161,.011,'#596a76',metal)
          }
        }else if(s<0||b>1.033){
          const m=b>1.033?u:b;
          solid(s*(u-.043),1.174,-.25-m*.5,.063,2.341,m,woodC,wood);
          for(let y of [.375,1.086,1.956])cylinder(s*(u-.014),y,-.244,.019,.131,alum,10,metal);
          box(s*(u-.086),1.05,-.14-m,.03,.226,.035,steel,metal);
          box(s*(u-.107),1.094,-.099-m,.038,.021,.141,alum,metal)
        }
      }
      if(closed){
        box(0,1.173,-.169,.052,2.337,.02,darker,wood);
        block(0,0,b,.223);
        box(.065,1.064,-.075,.042,.222,.025,steel,metal);
        box(.128,1.118,-.047,.134,.02,.068,alum,metal)
      }
      if(main){
        const j=micro?1:-1,a=j*(u+.37);
        box(a,1.938,.101,.425,.251,.032,blue);
        label(name,a,1.938,.123,.379,.2,0,'#f4f2ec','#284279');
        face([[a-.197,1.831,.126],[a-.045,2.042,.126],[a-.197,2.042,.126]],blue);
        quad(a-.167,2.006,.13,.027,.025,white)
      }
    })
  }
  if(cinema){
    beam(last,0,1.18,0,h);
    beam(3.38,0,w*.5,0,h);
    box(2.28,(h+2.87)*.5,0,2.2,h-2.87,.17,milk);
    beam(1.122,0,1.122,-1.104,h);
    poster(-1.824,1.703,.104,.731,1.18,'frame3')
  }else beam(last,0,w*.5,0,h);
  if(micro||share){
    const j=micro?-1:1;
    pier(j*1.865,.319,h,.522,.78);
    fireCase(micro?-2.381:1.197);
    box(-j*1.837,.551,.102,.392,.135,.036,'#8ea496');
    quad(-j*1.837,.549,.129,.295,.042,'#edf7ed',lamp)
  }
  if(micro)for(let i=0;i<3;i++)poster(1.512+i*.758,1.661,.104,.431,.707,'frame'+i);
  if(brain)poster(3.192,1.633,.106,.461,.793,'frame0');
  if(studio)poster(-3.198,1.648,.104,.898,1.081,'poster5',0,true);
  mark(name,0,-2.437);
}
function mediaRoom(x,z,a,w,d,kind,id,name,ref){
  const h=clear(2);
  room(2,name);
  frame(x,z,a,()=>{
    const D=kind==='curtain',show=kind==='green';
    if(D){
      zoneFront(name,0,0,0,w,3.448,{glass:true,slide:true,opening:2.584});
      box(0,(h+3.448)/2,0,w,h-3.448,.183,milk);
      box(0,3.47,.062,w,.111,.164,'#382e2c',metal);
      for(let k of sides){
        box(5.127*k,1.53,.063,.96,.214,.006,'#736d68',pane);
        label(name,5.127*k,1.53,.072,.843,.099,0,'#97948e','#efece0')
      }
    }
    else{
      mediaEntrance(kind,name,w,h);
      const lid=show?'#c3deda':'#f3f2ed';
      box(0,3.068,-d*.5,w-.151,.136,d-.145,lid,soffit);
      for(let i=0;i<3;i++)for(let j=-1;j<=1;j++){
        let X=j*w*.287,Z=-2.186-i*3.487;
        box(X,2.986,Z,.672,.041,.653,alum);
        plane(X,2.96,Z,.604,.603,show?'#ddfff3':'#fffef6',lamp,true)
      }
    }
    for(let k of sides)beam(k*w/2,-d,k*w/2,0,h,milk,.139);
    beam(-w*.5,-d,w*.5,-d,h,milk);
    carpet(0,-d/2,w-.218,d-.2);
    zone(name,0,-d/2,w,d);
    if(D){
      for(let k of sides)for(let i=0;i<3;i++)stack(k*4.836,-3.253-i*3.339,6,0,i);
      for(let i=0;i<4;i++)table(0,-2.332-i*3.981,0,'study');
      for(let k of sides)sofa(k*4.12,-13.465,0,'#637f78')
    }else if(show){
      beam(1.358,-d+4.833,1.358,-.946,3.057,'#8e9199',.158);
      poster(1.253,1.584,-3.917,.76,.984,'poster4',-H);
      beam(-1.341,-4.163,-1.341,-.952,3.057,'#a2aaab',.154);
      for(let j=0;j<3;j++){
        pipe([-1.36,2.851,-1.811-j*1.672],[1.381,2.851,-1.811-j*1.672],.018,black);
        cylinder(-.627,2.768,-1.811-j*1.672,.081,.182,black,12);
        cylinder(-.627,2.661,-1.811-j*1.672,.07,.026,'#def9d8',12,lamp)
      }
      box(0,1.511,-d+.309,w-.418,2.993,.227,'#7bd986');
      box(0,.034,-d+3.227,w-.486,.055,5.723,'#76d681');
      for(let s of sides){
        box(s*(w*.5-.234),1.507,-d+2.913,.186,3.009,5.474,'#79d984');
        const t=s*2.452;
        for(let n=0;n<3;n++)pipe([t+.439*sin(n*PI*2/3),0,-3.695+.439*cos(n*PI*2/3)],[t,1.419,-3.695],.018,black);
        box(t,1.53,-3.695,.198,.256,.489,black);
        block(t,-3.697,.874,.894)
      }
    }else if(kind==='sofa'){
      for(let i=0;i<3;i++)for(let s of sides){
        sofa(2.813*s,-2.398-i*3.358,-s*H,i%2?'#b4775b':'#457992');
        cylinder(s*1.735,.231,-2.471-i*3.358,.451,.392,'#ddba8e',24,wood);
        block(s*1.735,-2.471-i*3.358,.908,.902)
      }
      poster(0,1.873,-d+.137,2.112,1.414,'poster3')
    }else{
      screen(0,1.821,-d+.149,kind==='cinema'?5.719:3.913,0,'monitor');
      if(kind==='cinema'){
        box(0,1.776,-d+.019,w-.151,3.51,.197,'#423936',wood);
        for(let j=0;j<5;j++)for(let s of sides)sofa(s*2.119,-2.359-j*1.665,PI,'#475a6d',3)
      }else for(let i=0;i<3;i++)for(let s of sides)table(s*2.406,-2.401-i*3.41,0,kind==='brain'?'meet':'lecture');
    }
    const v=kind==='class'?4.268:kind==='brain'?4.102:kind==='cinema'?3.804:kind==='sofa'?3.746:4.047;
    spot(id,name,D?4.982:kind==='cinema'?.26:kind==='sofa'?.199:kind==='brain'?.393:0,D?3.856:v,0,D?.037:-.089,ref,D?68:kind==='sofa'?69:61)
  })
}
export function levelTwo(){
  const f=2,h=clear(f);
  room(f,'二层公共区');
  for(let s of sides){
    ceiling(s>0?41:-68.94,-36.78,s>0?68.94:-41,-4,h,'white',3.143);
    ceiling(s>0?41:-68.94,4,s>0?68.94:-41,36.78,h,'white',3.143);
    for(let i=0;i<3;i++)pier(s*(25.789+i*8.322),-13.84,h);
    for(let i of sides)for(let t=0;t<3;t++)sofa(s*34.291,i*(2.888+t*3.587),-s*H,'#6b777a',3);
    mapBoard(2,s*34.111,-13.208);
    for(let j=0;j<3;j++){
      for(let i=0;i<3;i++){
        stack(s*(19.177+j*6.397),-20.139-i*4.011,5,0,i+j);
      }
    }
    for(let j=0;j<4;j++)for(let i=0;i<2;i++)table(s*(36.689+i*3.696),-14.319-j*4.201,0,'study');
    for(let j=0;j<6;j++)for(let i=0;i<2;i++)stack(s*(48.571+j*3.142),-28.672+i*6.517,5,H,i+j);
    for(let j=0;j<5;j++)table(s*(48.72+j*4.286),-34.356,0,'study')
  }
  // Open rooms reproduce the visible finishes. The viewing booth still uses
  // its wood frame, while glass/slatted blinds distinguish the book lounge.
  mediaRoom(-58.674,-8.471,0,9.702,11.357,'brain','brain','头脑风暴室','KcmSSS0vX');
  mediaRoom(-48.462,-8.471,0,9.739,11.357,'sofa','share','悦享空间','Fm17cWKbT');
  mediaRoom(48.79,-8.471,0,9.801,11.357,'class','micro','微课堂','HqsVEKr65');
  mediaRoom(59.073,-8.471,0,9.954,11.357,'green','studio','虚拟演播厅','1EJQy55NP');
  mediaRoom(-56.629,10.093,PI,17.503,15.87,'curtain','books','畅阅书屋','dd2vPgLZY');
  mediaRoom(24.876,13.959,PI,11.694,12.91,'cinema','cinema','视听空间','lnVrr96mb');
  room(2,'二层连廊');
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)table(-64+i*4.474,29.015+4.33*j,0,'study');
  for(let j=0;j<5;j++)table(-43.08,11.46+j*3.534,0,'study');
  for(let j=0;j<5;j++)for(let i=0;i<4;i++)if(i>=2||j<4)table(-36.98+i*4.787,8.708+j*4.311,0,'study');
  for(let j=0;j<3;j++)for(let i=0;i<2;i++)sofa(35.116+i*4.082,9.716+j*4.224,i?-H:H,'#67928f');
  for(let i=-2;i<=2;i++)sofa(-29.414,i*3.101,H,'#657772');
  for(let i=0;i<3;i++)for(let k of sides)table(k*26.191,-5.621+i*4.681,0,'meet');
  secondShowcase()
}

function vessel(){
  room(3,'欹器展台');
  frame(0,-20.948,0,()=>{
    const c='#392822',brass='#c2994a';
    block(0,0,2.183,2.268);
    box(0,.197,0,2.149,.392,2.201,c,wood);
    box(0,.299,0,2.158,.039,2.221,brass,metal);
    box(0,.409,0,2.089,.047,2.138,'#716a61',metal);
    for(let s of sides){
      const x=s*.678;
      box(x,.463,0,.137,.074,1.903,c,metal);
      box(x,.541,0,.119,.159,1.101,c,metal);
      box(x,.697,0,.294,.188,.371,c,wood);
      box(x,1.617,0,.127,1.911,.141,c,wood);
      box(x,1.433,0,.206,.188,.204,brass,metal);
      box(x,2.314,0,.231,.237,.233,'#533831',wood);
      for(let yy of [.64,1.34,1.507,2.223,2.383])box(x,yy,0,.241,.019,.229,brass,metal);
      pipe([s*.369,2.238,0],[s*.176,1.079,0],.009,'#9d7958',metal);
      pipe([x,2.573,0],[x,3.359,0],.008,iron);
      for(let j=0;j<3;j++)label((s>0?'满则覆':'中则正')[j],x,2.078-j*.164,.076,.123,.131,0,c,'#ecc56f');
    }
    box(0,2.303,0,1.919,.133,.174,c,wood);
    label('孔 子 观 欹',0,2.31,.094,.864,.129,0,c,'#eac273');
    // A cast, suspended tapered vessel. No replay of the tour image.
    cylinder(0,1.085,0,.205,.192,'#5b3c29',24,metal,.139);
    cylinder(0,.947,0,.14,.081,'#5b3c29',24,metal,.102);
    cylinder(0,.879,0,.102,.061,'#503828',24,metal,.065);
    cylinder(0,1.181,0,.223,.03,'#986544',32,metal);
    cylinder(0,1.196,0,.198,.005,'#30211d',32);
    for(let yy of [.983,1.047,1.126])cylinder(0,yy,0,.151+(yy-.98)*.356,.014,'#946543',24,metal);
    // Louver lighting and illuminated backdrop, flanked by glass partitions.
    beam(-4.712,-3.613,4.712,-3.613,3.51,'#d6c1a0',.262,wood);
    for(let j=-4;j<=4;j++)poster(j*.794,1.854,-3.448,.722,2.016,'scroll'+(j+4)%5,0,true);
    box(0,3.164,-3.281,8.481,.051,.052,'#ffe7a8',lamp);
    box(0,3.399,.371,8.929,.064,8.676,'#383333',soffit);
    for(let j=-19;j<=19;j++)box(j*.228,3.293,.398,.075,.169,8.571,'#b0794c',wood);
    for(let s of sides){
      pier(4.811*s,-3.584,3.511,.736);
      plane(2.772*s,3.193,.268,.128,6.982,'#fffceb',lamp,true);
      glassWall(4.811*s,-3.13,4.811*s,2.973,1.214,5)
    }
    zone('欹器展台',0,0,9.411,7.712);mark('孔子观欹',0,0);
    spot('vessel','孔子观欹',0,4.151,0,-.006,'FZuMdaADq',72)
  })
}
function gallery(){
  const h=clear(3);room(3,'艺术大厅');
  const c='#d53647';
  frame(54.527,-17.084,0,()=>{
    beam(-4.507,11.921,-4.507,-14.296,h,c,.273);
    beam(4.507,11.921,4.507,-14.296,h,c,.273);
    beam(-4.58,-14.296,4.587,-14.296,h,c,.273);
    for(let i=-2;i<=2;i++)poster(i*1.551,1.814,-14.137,.91,1.746,'scroll'+(i+2),0,true);
    for(let j=0;j<9;j++)for(let s of sides)poster(s*4.367,1.723,10.074-j*2.737,j%3===1?1.63:.952,j%3===1?1.104:1.866,'scroll'+(j+2+s)%5,-s*H,true);
    // Fine T-grid and recessed side tracks in the art corridor.
    for(let i=-7;i<=7;i++)box(i*.601,h-.051,-1.253,.013,.01,25.952,'#a3a09e',metal);
    for(let j=0;j<43;j++)box(0,h-.05,11.612-j*.603,8.83,.011,.012,'#a8a4a0',metal);
    for(let s of sides){
      box(s*4.111,h-.087,-1.213,.089,.093,25.837,'#393538',metal);
      for(let i=0;i<13;i++){
        cylinder(s*4.111,h-.198,10.831-i*2.044,.074,.147,'#323233',10,metal);
        cylinder(s*4.111,h-.276,10.831-i*2.044,.053,.009,'#fff6d5',10,lamp)
      }
    }
    zone('艺术大厅',0,-.126,8.91,26.771);mark('艺术大厅',0,1.468);
    spot('art','艺术大厅',.013,5.013,0,-.043,'NQXL1gUdF',76);
    for(let k of sides)for(let i=0;i<6;i++){
      table(k>0?9.433:-8.965,9.617-i*4.526,0,'study');
      if(i%2)poster(k*4.676,1.783,9.591-i*4.526,1.555,.992,'poster'+i,k*H)
    }
  });
  room(3,'红色文化讲习');
  zoneFront('红色文化讲习',54.858,7.141,PI,27.668,h,{opening:3.378});
  frame(54.901,21.754,PI,()=>{
    for(let i=0;i<7;i++)for(let j=-2;j<=2;j++)table(j*3.596,-8.475+i*2.716,0,'lecture',3);
    // The teaching wall has a low display band behind the seats.
    for(let i=-6;i<=6;i++)poster(i*1.77,1.934,-13.433,1.047,.836,'poster'+(i+6)%6,0);
    box(0,1.216,-13.405,23.837,.026,.109,'#e6d6ad',metal);
    box(0,2.663,-13.396,23.731,.027,.122,'#b21126');
    for(let k=0;k<6;k++)box(0,.126+k*.182,-13.378,23.898,.112,.116,'#6e5952',wood);
    solid(-10.312,.558,-6.861,1.143,1.116,.736,'#813d2c',wood);
    box(-10.312,1.118,-6.861,1.297,.068,.81,'#633224',wood);
    for(let k=0;k<10;k++)box(-10.776+k*.104,.583,-6.478,.031,.961,.052,'#904d36',wood);
    beam(-12.176,-13.578,12.176,-13.578,h,'#ae242b',.249);
    for(let i=0;i<8;i++)poster((i-3.5)*2.917,1.789,14.469,1.364,1.066,'poster'+i%6,PI);
    beam(-12.867,10.919,-12.867,-13.802,h,'#b82a37',.29);
    box(-12.519,1.789,6.477,.443,3.578,.731,'#c32636');
    box(-12.624,.419,-.363,.247,.803,12.954,'#f0ece2');
    print('scarlet',-12.644,1.882,-.268,12.761,2.476,H);
    box(-12.633,1.774,8.843,.212,3.472,3.503,'#52443c');
    for(let j=0;j<36;j++)box(-12.508,1.768,7.15+j*.097,.081,3.454,.041,'#93826d',wood);
    box(-12.381,1.93,9.308,.192,1.26,2.248,'#191b1d',metal);
    for(let i=0;i<7;i++)box(-12.276,1.654+i*.111,9.291,.013,.009,1.677,'#343e44');
    for(let i=-20;i<=20;i++)box(i*.611,h-.087,-.27,.016,.021,26.677,'#a9a49e',metal);
    for(let i=-21;i<=21;i++)box(0,h-.087,i*.611,24.471,.017,.016,'#9d9994',metal);
    for(let i=0;i<10;i++)for(let t=0;t<8;t++){
      const u=-11.008+i*2.421,v=-11.707+t*3.285;
      plane(u,h-.139,v,.291,1.202,'#fffef9',lamp,true);
      if(i%3===0&&t%2===0)box(u+.731,h-.114,v,.248,.021,1.037,'#333538',metal)
    }
    for(let j=0;j<6;j++)poster(13.619,1.617,-9.741+j*3.79,1.911,1.25,'poster'+j,-H);
    zone('红色文化讲习',0,0,27.792,29.633);mark('红色文化讲习',0,0);
    spot('red','红色文化讲习',-9.928,10.818,.093,-.052,'OiRWNA0IH',81)
  })
}
function discussion(){
  const h=clear(3);
  room(3,'研讨学习空间');
  for(let j=0;j<4;j++){
    const name='研讨间 '+(8-j);
    const x=-44.961-j*6.532;
    frame(x,-13.511,0,()=>{
      // Three butt-jointed panes, a pivot leaf and a wide horizontal
      // name strip. The cyan panel and frosted glass sit behind the front.
      const bronze='#473f45',hh=3.018;
      glassWall(-3.261,0,-2.405,0,hh,1);
      glassWall(-1.12,0,3.261,0,hh,1);
      box(-1.771,2.491,0,1.356,.087,.105,bronze,metal);
      quad(-1.761,2.745,0,1.224,.419,'#9bb0b9',pane);
      for(const u of [-2.411,-1.132,3.244]){
        box(u,1.508,.029,.146,3.016,.096,bronze,metal);
        box(u-.051,1.505,.081,.015,3.011,.015,'#97898c',metal)
      }
      for(const u of [.322,1.777])box(u,1.506,.018,.009,2.921,.009,'#b5c4c6',metal);
      box(.007,hh-.018,.011,6.522,.115,.145,bronze,metal);
      box(0,3.278,-.014,6.532,.495,.223,'#d9d5ce');
      box(0,3.334,.107,6.532,.199,.077,'#4e4343',metal);
      label('研 讨 室 '+(8-j),-2.168,3.334,.153,1.066,.181,0,'#473f45','#fffaf4');
      for(let v of [-1,1])box(0,3.335+v*.111,.135,6.528,.016,.062,'#bcb1aa',metal);
      // A baffle ceiling on the corridor side, and square light panels inside.
      box(0,3.455,1.233,6.522,.062,2.334,'#282526');
      for(let t=-13;t<=13;t++)box(t*.242,3.401,1.239,.043,.091,2.374,'#9c7151',wood);
      for(let t of sides)plane(t*1.743,3.334,1.226,.092,1.522,'#fff9eb',lamp,true);
      for(let t=0;t<3;t++)for(let v of sides)plane(v*1.333,3.436,-1.364-t*2.607,.167,1.232,'#ffffff',lamp,true);
      box(3.142,1.982,-4.181,.031,1.919,8.094,'#7099a6');
      for(let u=0;u<8;u++)box(3.123,1.982,-.586-u*1.012,.012,1.919,.006,'#91b6bc');
      box(0,1.956,-8.203,4.041,2.212,.096,'#687884',metal);
      for(let i=-2;i<=2;i++)quad(i*.797,1.956,-8.145,.773,2.147,'#485461',flat);
      box(-2.783,1.34,-.06,.73,2.521,.015,'#bac7c8');
      // The large number on the glass is visible independently of the fascia.
      label('Seminar',-.509,1.769,.094,.462,.096,0,'#adc3ca','#397d75');
      label('Room',-.477,1.656,.094,.372,.096,0,'#adbfc6','#c08a5f');
      if(!j){
        for(const [y,r] of [[1.831,.068],[1.671,.082]])for(let i=0;i<20;i++){
          const p=t=>[-.157+r*Math.cos(t*PI/10),y+r*Math.sin(t*PI/10),.099];
          pipe(p(i),p(i+1),.029,'#2496c9',flat,5)
        }
      }else label(String(8-j),-.141,1.767,.099,.232,.328,0,'#aac4ce','#138eb5');
      box(-2.403,1.29,-.544,.071,2.553,1.093,'#556165',metal);
      quad(-2.361,1.319,-.543,.98,2.329,glass,pane,H);
      block(-2.396,-.542,.088,1.092);
      pipe([-2.274,.873,-.849],[-2.274,1.536,-.849],.02,black,metal);
      mark(name,-1.739,-.65);
      beam(3.261,0,3.261,-8.328,h);
      beam(-3.26,-8.328,3.26,-8.328,h,'#d2e5eb');
      table(0,-4.264,H,'meet',5);
      box(-1.003,1.492,.12,.162,.307,.114,'#272d31',metal);
      quad(-1.003,1.544,.181,.118,.099,'#3f5158',metal);
      // Centre the seminar table under the lights, clear of the hinged door.
      if(j===0){
        spot('discuss','研讨学习空间',.885,3.94,.011,-.026,'LJ057RbxK',69);
        mark('研讨学习',0,-.59)
      }
    })
  }
  // Clear return glazing continues beyond the first room.
  glassWall(-41.699,-13.511,-38.573,-13.511,3.038,1);
  beam(-41.699,-13.511,-38.573,-13.511,h-3.038,milk,.124,flat,3.038);
  box(-40.113,3.328,-13.406,3.161,.198,.08,'#4e4343',metal);
  zone('研讨学习空间',-54.836,-17.219,27.537,9.855);
  beam(-67.83,-13.5,-67.83,-21.837,h);
  for(let j=0;j<4;j++)for(let i=0;i<6;i++)table(-65.476+4.449*i,-24.224-j*3.408,0,'study');
  leisure()
}
function levelThreeMain(){
  const h=clear(3);
  room(3,'三层借阅区');
  for(let s of sides){
    ceiling(s>0?20.25:-31.04,N,s>0?31.04:-20.25,S,h,'slats',3.13);
    ceiling(s>0?41:-68.94,-36.78,s>0?68.94:-41,-4,h,'square',3.132);
    if(s>0)ceiling(41,4,68.94,36.78,h,'white',3.199);
    else{
       ceiling(-68.94,4,-41,13.346,h,'louvers',2.61,true);
       ceiling(-68.94,13.346,-41,36.78,h,'square',2.907)
    }
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)stack(s*(8.942+i*4.856),-21.922-3.441*j,4,0,i+j);
    for(let j=0;j<5;j++)table(s*35.278,-24.573+j*4.596,0,'study');
    for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(j||i<2)table(s*(11.384+i*3.762),11.766+j*3.894,0,'study');
  }
  room(3,'档案馆门厅');
  zoneFront('档案馆',0,20.02,PI,15.836,h,{opening:1.437,closed:true,mahogany:true});
  for(let s of sides){
    beam(s*7.903,20.02,s*7.903,29.379,h);
    for(let j=0;j<2;j++){
      const x=s*(2.632+j*2.295);
      box(x,2.626,19.911,1.836,.778,.129,iron,metal);
      for(let k of sides){
        box(x+k*.443,2.627,19.828,.823,.648,.053,'#363e4a',metal);
        box(x+k*.443,2.627,19.791,.716,.557,.031,'#3e4857',pane);
        box(x+k*.43,2.811,19.767,.251,.022,.011,'#9aa1ae',metal)
      }
    }
  }
  block(0,24.71,15.829,9.354);
  zone('档案馆门厅',0,17.11,15.839,5.664);
  spot('archive','档案馆门厅',-.354,15.803,PI,-.061,'IdVoDcLRg',71);
  room(3,'新书借阅区');
  for(let x of [21.819,28.629])stack(x,12.492,5,0,x>25?1:0,'high');
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)table(22.43+i*3.416,16.363+j*4.214,0,'study',2);
  box(25.208,2.777,12.491,2.35,.833,.612,'#cea27a',wood);
  zone('新书借阅区',25.267,19.767,10.772,19.531);mark('新书借阅',25.411,16.126);
  box(25.214,3.337,12.489,11.613,.294,.617,'#dcd5c7');
  box(25.209,2.368,12.528,2.248,.024,.211,'#ffefcc',lamp);
  ceiling(20.18,13.098,30.111,21.013,3.31,'louvers',2.311);
  spot('new','新书借阅区',25.208,7.821,PI,-.031,'KMhaTBVCD',73);
  room(3,'西借阅区');
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)stack(-22.167-i*3.978,12.636+j*4.355,3,0,i+j);
  for(let i=0;i<2;i++)for(let j=0;j<4;j++)stack(-22.811-i*3.692,-8.166+j*3.97,3,0,i+j);
  for(let z of [-10.422,-6.49,-2.53,1.127])table(-34.758,z,0,'study');
  // The 3F aisle follows the atrium rail. A side-on row of open stacks
  // starts at each end of the cross aisle, with the maple cap toward it.
  for(let z of [5.452,.435,-3.271,-6.843,-10.496])stack(z>4?-30.708:-30.645,z,2,0,Math.round(11-z));
  for(let i=0;i<17;i++)box(-40.422+i*.605,h-.068,-.388,.012,.017,21.688,'#b0acaa',metal);
  for(let i=0;i<36;i++)box(-35.673,h-.068,-10.659+i*.607,9.635,.015,.012,'#b6b4ab',metal);
  for(let j=0;j<5;j++)table(j?-34.931:-34.291,j?4.768+j*3.742:3.908,0,'study');
  for(let j=0;j<5;j++)table(34.94,4.768+j*3.742,0,'study');
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)table(25.176+j*3.526,-8.604+i*4.183,0,'study');
  mark('西借阅区',-32.613,.56);zone('西借阅区',-29.113,2.128,17.704,20.632);
  spot('westread','西借阅区',-32.485,6.73,-.025,-.067,'0xI75EKbG',65);
}
export function levelThree(){levelThreeMain();discussion();gallery();vessel()}
