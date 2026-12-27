// Public service island, wall graphics and the soffit of the 8F bridge.
// The low west-to-east view and the ceiling outline are registered against
// the university's completion photographs, not a ground plan.
import {N,S,PI,H,sides,room,frame,box,block,solid,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
  cream,milk,iron,steel,alum,blue,white,pane,lamp,metal,wood,textile,flat,marble,print,label} from './hall-kit.mjs';
import {rounded,shrub,sofa,chair,screen} from './hall-furniture.mjs';
import {span} from './hall-section.js';
import {art} from './hall-prints.mjs';
import {ripple,pin,airslot,linear} from './hall-ceilings.mjs';
const {sin,cos}=Math;
function board(){
  art('statistics',674,376,(g,w,h)=>{
    const r=(c,x,y,W,H)=>{g.fillStyle=c;g.fillRect(x,y,W,H)};
    const text=(s,x,y,n=13,c='#cdf4ff')=>{g.fillStyle=c;g.font='bold '+n+'px "Microsoft YaHei"';g.textAlign='center';g.fillText(s,x,y)};
    const blue=g.createLinearGradient(0,0,w,h);blue.addColorStop(0,'#061c42');blue.addColorStop(.5,'#0e4175');blue.addColorStop(1,'#062d5e');
    r(blue,0,0,w,h);
    text('山 东 科 技 大 学 图 书 馆',338,26,18);
    for(let [x,y,a,d] of [[9,20,153,128],[9,155,153,75],[9,238,153,129],[170,37,342,119],[170,163,342,204],[519,21,145,188],[519,218,145,149]]){
      g.lineWidth=1.6;g.strokeStyle='#218ad2';g.strokeRect(x,y,a,d);
      r('#51c3de',x+11,y+5,a-22,1.6)
    }
    for(let i=0;i<6;i++){
      r(['#e15c7a','#fcb663','#89b572','#2da5c3','#9665cb','#dd5787'][i],25+i*21,122-41-30*sin(i*2.511),13,41+30*sin(i*2.511));
      r('#53a7cb',24+i*21,131,15,3)
    }
    for(let [s,x,y] of [['资源概览',86,42],['馆藏分布',86,175],['借阅服务',86,258],['入馆须知',593,43],['馆内导览',593,237],['馆舍概况',337,61]])text(s,x,y);
    for(let j=0;j<6;j++){
      r('#3891c0',25,273+14*j,112-5.7*j,2);
      r('#56bccd',538,60+22*j,94-6.1*j,3);
      r('#9ad7d4',541,256+16*j,94-5.7*j,3)
    }
    for(let s of [-1,1]){
      r('#0d568e',336+s*95-58,79,114,47);
      for(let j=0;j<531;j++)r('#278cc8',338+s*(48+93*sin(1.03*j))*(.4+.51*cos(j*1.449)),105+22*cos(j*.782),2,2)
    }
    const tile=g.createLinearGradient(0,164,0,364);tile.addColorStop(0,'#cab69f');tile.addColorStop(.5,'#eeefec');tile.addColorStop(1,'#ac917b');r(tile,176,174,330,187);
    for(let i=0;i<5;i++){
      const u=187+i*64;
      r('#605445',u,203,51,56);r('#dccab8',u+4,207,43,48);
      for(let k=0;k<15;k++)r('#776752',u+6+k*2.5,249-19*sin(k*.311)**2,3,5+19*sin(k*.311)**2);
      r('#fff4e3',u,181,48,6);r('#a58672',u,280,51,3)
    }
    text('图书资源',84,210,14,'#83cde6');
  });
  art('infoPage',360,216,(g,w,h)=>{
    g.fillStyle='#e4efef';g.fillRect(0,0,w,h);
    g.fillStyle='#275896';g.fillRect(0,0,w,17);
    g.font='bold 22px "Microsoft YaHei"';g.fillText('山东科技大学图书馆',19,71);
    for(let i=0;i<12;i++){
      g.beginPath();g.moveTo(0,103+5*i);g.bezierCurveTo(133,60+12*i,137,246-3*i,361,160+5*i);
      g.lineWidth=5.4;g.strokeStyle=i%3?'#689ec2':'#7fbdcf';g.stroke()
    }
  });
}
function flowers(x,z,k){
  instance('plantOrchid',x,0,z,0,()=>{
    cylinder(0,.059,0,.211,.088,'#b3ab96',21,metal,.188);
    cylinder(0,.457,0,.239,.734,'#e2ded4',24,flat,.176);
    cylinder(0,.822,0,.247,.04,'#e8e1d5',24);
    cylinder(0,.844,0,.229,.011,'#46392d',20);
    for(let i=0;i<19;i++){
      const a=i*2.4,t=(i%7)/6,r=.25+t*.164,h=1.12-.18*t;
      const p=[sin(a)*.08,.844,cos(a)*.08],m=[sin(a)*r*.64,h,cos(a)*r*.64];
      const l=[m[0]+cos(a)*.066,h-.05,m[2]-sin(a)*.066],v=[m[0]-cos(a)*.066,h-.05,m[2]+sin(a)*.066],e=[sin(a)*r,h-.19,cos(a)*r];
      const c=['#35552d','#234a28','#386136','#44734a','#385431'][i%5];
      face([p,l,m],c);face([p,m,v],c);face([l,e,m],c);face([m,e,v],c);
      if(i<8){
        const u=j=>[.063*sin(a)+.413*sin(a)*j*j, .842+j*(1.097-(i%3)*.084)-.541*j**3,.053*cos(a)+.312*j*j*cos(a)];
        for(let j=0;j<7;j++){
          pipe(u(j/7),u((j+1)/7),.005,'#455130',flat,4);
          if(j<3)continue;
          const [x,y,z]=u(j/7);
          for(let k=0;k<5;k++){
            const t=k*1.2566,pt=(v,r,d)=>[x+cos(t+v)*r,y+sin(t+v)*r,z+d];
            face([pt(0,0,0),pt(-.76,.032,.013),pt(0,.056,.025),pt(.76,.032,.013)],(i+j+k)%3?'#a7293f':'#d14559')
          }
          cylinder(x,y,z+.015,.013,.019,'#f5be6e',5)
        }
      }
    }
  },k);
  block(x,z,k*.447,k*.447)
}
// The upper view resolves two separate curved counters around the floral
// display. Each control point is [x, z, half breadth], in metres. A shared
// sweep keeps the body, worktop, translucent reveal and walk edges together.
function counterLeaf(nodes,stations){
  const steps=12,n=(nodes.length-1)*steps;
  function sample(t){
    const v=Math.max(0,Math.min(n,t))/steps,i=Math.min(nodes.length-2,Math.floor(v)),a=v-i;
    const p=nodes[Math.max(0,i-1)],q=nodes[i],r=nodes[i+1],s=nodes[Math.min(i+2,nodes.length-1)];
    return q.map((y,k)=>y+.5*a*(r[k]-p[k]+a*(2*p[k]-5*y+4*r[k]-s[k]+a*(3*y-3*r[k]+s[k]-p[k]))))
  }
  function at(t){
    const [x,z,w]=sample(t),p=sample(t-.07),q=sample(t+.07);
    const a=Math.atan2(p[1]-q[1],q[0]-p[0]);
    return {x,z,a,w,edge:(k,y,b)=>[x+k*(w-b)*sin(a),y,z+k*(w-b)*cos(a)]}
  }
  const section=[[.008,.092],[.064,.092],[.071,.061],[.102,.055],[.112,.016],[.146,0],[1.033,0],[1.075,.008],[1.098,.033],[1.103,.062]];
  const palette=[['#858986',metal],['#cef0f2',lamp],['#76deff',lamp],['#d2f8ff',lamp],['#ebe9e2',flat],['#f5f5ef',flat],['#f9f9f5',flat],[white,flat],['#fcfcfb',flat]];
  for(let i=0;i<n;i++){
    const p=at(i),q=at(i+1);
    for(let s of sides){
      for(let j=0;j<palette.length;j++){
        const [c,m]=palette[j],v=section[j],u=section[j+1];
        face([p.edge(s,...v),q.edge(s,...v),q.edge(s,...u),p.edge(s,...u)],c,m,undefined,undefined,s<0)
      }
    }
    const [y,b]=section.at(-1);
    face([p.edge(1,y,b),q.edge(1,y,b),q.edge(-1,y,b),p.edge(-1,y,b)],'#fbfaf7');
    if(!i||i===n-1){
      const e=i?q:p;
      for(let j=0;j<palette.length;j++){
        const [c,m]=palette[j],v=section[j],u=section[j+1];
        face([e.edge(-1,...v),e.edge(1,...v),e.edge(1,...u),e.edge(-1,...u)],c,m,undefined,undefined,!i)
      }
    }
    const m=at(i+.5);
    // Three overlapping small boxes approximate the rounded ends without
    // extending an axis-aligned square into the neighbouring walkway.
    for(let k of [-.68,0,.68]){
      const [x,,z]=m.edge(k,0,0);
      block(x,z,m.w*.725,m.w*.725)
    }
  }
  for(const t of stations){
    const {x,z,a,w}=at(t*steps);
    frame(x,z,a,()=>{
      const d=.07-w*.21;
      box(0,1.118,d,.287,.027,.195,'#555862',metal);
      box(0,1.249,d-.007,.043,.278,.04,steel,metal);
      screen(0,1.344,d,.527,0,'infoPage');
      box(0,1.121,d-.247,.424,.019,.131,'#444242');
      for(let i=0;i<4;i++)box(0,1.132,d-.29+.026*i,.386,.004,.002,steel,metal);
      box(.267,1.128,d-.256,.055,.034,.107,iron,metal);
      box(-.357,1.147,d-.091,.11,.081,.14,'#464850');
      chair(0,-w-.541,PI,'#686e70','sled')
    })
  }
}
function waitingGroup(x,z,a){
  frame(x,z,a,()=>{
    // Modular curved seats, with a low table and one contrasting segment.
    const grey='#798486',gold='#c19845';
    for(let j=0;j<8;j++){
      const t=-.314+j*.609,u=1.641*sin(t),v=1.641*cos(t),c=j>4?gold:grey;
      frame(u,v,t,()=>{
        for(let s of sides)for(let k of sides)cylinder(.361*s,.079,.268*k,.016,.157,steel,8,metal);
        rounded(0,.278,0,.934,.319,.748,.129,c,textile,5);
        rounded(0,.431,-.026,.901,.092,.684,.116,c,textile,4);
        rounded(0,.608,.306,1.052,.428,.194,.087,c,textile,5);
        block(0,0,.972,.733)
      })
    }
    cylinder(0,.475,0,.451,.049,'#edeae3',24,marble);
    cylinder(0,.249,0,.047,.438,steel,10,metal);
    cylinder(0,.043,0,.313,.033,alum,20,metal);
    block(0,0,.781,.781)
  })
}
function serviceCounter(){
  counterLeaf([[.928,-8.109,.512],[.107,-7.015,1.077],[-1.735,-5.956,1.19],
    [-3.883,-4.879,1.055],[-5.173,-3.38,.956],[-5.604,-1.682,.812],
    [-5.207,-.393,.631],[-3.855,.57,.537],[-2.347,.991,.521],[-1.197,.889,.494]],
    [1.47,2.79,4.11,5.164,7.14]);
  counterLeaf([[-5.153,3.259,.473],[-3.856,3.824,.548],[-1.941,4.191,.618],
    [.342,4.019,.694],[2.364,3.324,.835],[3.885,1.897,.989],[4.803,.099,1.046],
    [5.332,-1.347,.884],[6.027,-2.17,.659]],[1.31,2.761,4.328,5.843,7.011]);
  flowers(-2.413,-1.986,1.235);
  for(let s of sides){
    waitingGroup(8.924*s,-6.005,s===1?0:PI);
    waitingGroup(8.952*s,1.947,s===1?H:-H)
  }
}
function litWall(){
  // Full-height, individually illuminated vertical panels at the long
  // gallery wall. The glass and brass strips stand proud of the backing.
  frame(0,-14.335,0,()=>{
    const words=['友善','诚信','敬业','爱国','法治','公正','平等','自由','和谐','文明','民主','富强'];
    const w=1.218;
    solid(0,2.116,0,w*12+.16,4.232,.309,'#caae8a',wood);
    for(let j=0;j<12;j++){
      const x=(j-5.5)*w;
      box(x,2.108,.217,w-.417,3.744,.123,'#eee3ca',marble);
      quad(x,2.108,.284,w-.471,3.639,'#fff0d3',lamp);
      for(let i=0;i<2;i++){
        const y=2.732-i*.586;
        label(words[j][i],x+.113,y,.299,.524,.599,0,'#fff0d4','#744431')
      }
      for(let s of sides){
        box(x+s*.359,2.104,.296,.016,3.498,.032,'#c6a064',metal);
        box(x+s*.398,2.104,.268,.032,3.927,.052,'#fff4cd',lamp)
      }
      for(let t=0;t<15;t++)box(x-.261,.677+t*.088,.307,.027,.052,.015,t%4===0?'#ae6f33':'#774934');
    }
    for(let j=0;j<12;j++)pin((j-5.5)*w,.74,4.241,1.42);
    box(0,4.267,.623,16.581,.108,1.334,'#bc8959',wood);
    box(0,.086,.283,16.421,.118,.171,steel,metal)
  });
  for(let s of sides){
    solid(s*7.886,2.122,-14.332,1.011,4.244,.319,'#e7dfd1',marble);
    label('消 防 栓',s*7.913,1.806,-14.157,.692,.503,0,'#bf433d','#fffafa');
    shrub(s*8.884,-13.868,1.161)
  }
}
function touchPanel(x,z,a){
  frame(x,z,a,()=>{
    block(0,0,.731,.629);
    box(0,.081,0,.713,.131,.587,'#293957',metal);
    box(0,.732,-.087,.573,1.306,.283,'#1858af');
    box(0,1.375,-.045,.626,1.207,.227,'#2e5fa9');
    box(0,1.487,.092,.593,.883,.054,'#1f2431',metal);
    print('display',0,1.489,.123,.54,.799,0,'#def6ff',lamp);
    box(0,1.011,.253,.612,.067,.452,blue);
    box(0,1.055,.296,.44,.021,.153,'#e1e5e4',metal);
    for(let s of sides)box(.285*s,.721,.127,.04,.581,.439,'#3169c3')
  })
}
function hub(){
  frame(.021,10.116,PI,()=>{
    solid(0,2.132,0,1.882,4.263,.722,'#ba885b',wood);
    for(let s of sides)for(let i=0;i<3;i++)solid(s*(1.063+.226*i),2.131,0,.126,4.262,.716,'#c98d57',wood);
    for(let turn of [0,PI]){
      frame(0,0,turn,()=>{
        screen(0,2.561,.452,2.815,0,'statistics');
        for(let j=0;j<4;j++)label('惟真求新'[j],(j-1.5)*.597,1.171,.394,.468,.533,0,'#c18b56','#235387')
      })
    }
  });
  touchPanel(2.328,10.804,-2.281);
  for(let x of [-2.189,2.042])shrub(x,9.152,1.061);
}
export function atrium(){
  board();room(2,'中庭服务台');
  serviceCounter();
  litWall();hub();
  room(3,'中庭展幅');
  // The back of the poster appears dark through the balustrade. Keep it
  // just outside the glass and away from the stair at the gallery corner.
  box(-8.383,1.313,-10.286,7.066,4.991,.037,'#484851');
  print('court-poster',-8.383,1.313,-10.257,7.033,4.945);
  for(let x of [-11.817,-4.944])pipe([x,3.712,-10.281],[x,4.429,-10.281],.012,steel);
  room(2,'中庭服务台');
  for(const s of sides)shrub(s*13.293,-3.084,1.121);
  room(2,'门厅连廊');
  for(let s of sides){
    const hh=4.208;
    ripple(0,s<0?-13.663:10.45,hh,30.966,s<0?4.226:3.792);
    for(let i=-6;i<=6;i++){
      const x=i*2.372;
      linear(x,s<0?-12.16:9.259,hh-.007,1.744,.102,H);
      if(i%2===0)airslot(x,s<0?-13.369:11.341,hh-.015,H);
      if(s===1)pin(x,10.357,hh-.024)
    }
  }
  // Name only the observed spaces. A user can still walk around either
  // end of the desk and continue to the lift bank.
  zone('中庭',0,-1.5,31.2,20.1);mark('服务台',-.573,-1.51);
  spot('atrium','中庭服务台',-14.109,-1.104,H-.017,.331,'',79);
  spot('lightwell','回廊与采光顶',-13.134,-1.409,H+.005,1.098,'',82);
  spot('stairs','中庭悬梯',-10.83,4.878,.681,.519,'',75)
}
export function coffer(){
  // Work from the edge inward. The pendant has a single circular diffuser,
  // concentric timber reveals, seven small spots per edge and a warm slot.
  const brown='#986946';
  // Recess the thick timber soffit at the north return. Above the last
  // half-landing only a thin deck remains, with an open stairwell beyond.
  const n=N+2*span+.098,mid=(S+n)/2,d=S-n;
  box(0,-.801,mid,17.2,1.378,d,'#b2835a',wood);
  for(let s of sides){
    box(s*8.426,-1.508,mid,.336,.111,d-.024,'#bf9269',wood);
    box(0,-1.508,mid+s*(d*.5-.222),16.467,.111,.418,'#bd9067',wood);
    box(s*8.524,-.795,mid,.123,1.551,d+.004,'#be9165',wood)
  }
  for(let [i,v,w,l,c,m] of [
    [0,7.128,.211,.186,'#765337',wood],[1,7.123,.055,.204,'#ffe8bb',lamp],
    [2,6.998,.126,.231,'#a67750',wood],[3,5.841,.072,.137,'#754b2e',wood],
    [4,5.688,.064,.112,'#683e2e',wood],[5,5.006,.064,.105,'#74503a',wood],
    [6,4.384,.053,.094,'#6a4531',wood]
  ])for(let s of sides){
    box(v*s,-1.473-l*.5,mid,w,l,v*1.515+w,c,m);
    box(0,-1.473-l*.5,mid+s*v*.7575,2*v-w,l,w,c,m)
  }
  const ellipse=(r,y,h,c,m)=>{
    const ring=(i,v)=>[.722*r*cos(PI*i/48),y+v,mid+r*sin(PI*i/48)];
    for(let i=0;i<96;i++){
      const v=h/2;
      face([ring(i,-v),ring(i+1,-v),ring(i+1,v),ring(i,v)],c,m);
      face([[0,y-v,mid],ring(i,-v),ring(i+1,-v)],c,m);
    }
  };
  for(let i=0;i<4;i++){
    const r=[4.32,4.12,3.904,3.762][i];
    ellipse(r,-1.557-.061*i,.142,[brown,'#8c6141','#805134','#bd946c'][i],wood)
  }
  ellipse(3.649,-1.79,.063,'#71442d',wood);
  ellipse(3.547,-1.824,.098,'#fffdf8',lamp);
  for(let i=-3;i<=3;i++)for(let s of sides){
    for(let [x,z] of [[i*2.481,s*5.921],[s*7.832,i*1.768]]){
      cylinder(x,-1.526,z+mid,.136,.089,'#999182',14,metal);
      cylinder(x,-1.584,z+mid,.107,.042,white,14,lamp)
    }
  }
}
