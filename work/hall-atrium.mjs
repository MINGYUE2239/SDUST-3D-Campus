// Public service island, wall graphics and the soffit of the 8F bridge.
// The low west-to-east view and the ceiling outline are registered against
// the university's completion photographs, not a ground plan.
import {PI,H,sides,room,frame,box,block,solid,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
  cream,milk,iron,steel,alum,blue,white,pane,lamp,metal,wood,textile,flat,marble,print,label} from './hall-kit.mjs';
import {rounded,shrub,sofa,chair,screen} from './hall-furniture.mjs';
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
function serviceCounter(){
  const n=88;
  for(let i=0;i<n;i++){
    const t=(i/n-.5)*5.762,k=((i+1)/n-.5)*5.762;
    const p=(a,y,r)=>[(5.172+r)*sin(a),y,(4.257+r)*cos(a)];
    for(const [y,u,r,R,c,m] of [[.007,.071,-.061,-.061,'#918f83',metal],[.071,.084,-.05,-.038,'#a7ebfe',lamp],
      [.084,.108,-.039,-.006,'#deddd7',flat],[.108,1.052,0,0,'#f4f4f2',flat],[1.052,1.088,0,-.015,white,flat],
      [1.088,1.102,-.015,-.034,'#fafaf8',flat]]){
      face([p(t,y,r),p(k,y,r),p(k,u,R),p(t,u,R)],c,m,undefined,undefined,false,[.98,.98,1,1])
    }
    face([p(t,.016,-.837),p(k,.016,-.837),p(k,1.10,-.837),p(t,1.10,-.837)],'#cecbc3');
    face([p(t,1.102,-.034),p(k,1.102,-.034),p(k,1.102,-.837),p(t,1.102,-.837)],'#f8f8f7');
    if(i===0||i===n-1){
      const e=i?k:t;
      face([p(e,.02,-.837),p(e,.02,0),p(e,1.102,0),p(e,1.102,-.837)],milk)
    }
    const [x,,z]=p((t+k)*.5,0,-.415);block(x,z,.871,.839)
  }
  for(let t of [-2.219,-1.559,-.932,-.379,.04,1.492,2.266]){
    const a=4.69*sin(t),b=3.843*cos(t);
    frame(a,b,t,()=>{
      box(0,1.118,0,.287,.027,.195,'#555862',metal);
      box(0,1.249,-.007,.043,.278,.04,steel,metal);
      screen(0,1.344,0,.527,0,'infoPage');
      box(0,1.121,-.247,.424,.019,.131,'#444242');
      for(let i=0;i<4;i++)box(0,1.132,-.29+.026*i,.386,.004,.002,steel,metal);
      box(.267,1.128,-.256,.055,.034,.107,iron,metal);
      box(-.357,1.147,-.091,.11,.081,.14,'#464850');
    });
    chair(3.471*sin(t),2.786*cos(t),t+PI,'#6b716f','sled')
  }
  // The corner stool is an upholstered arc in two movable sections.
  for(let s of sides)for(let i=0;i<2;i++){
    const a=s*(.435+.193*i),x=5.653*sin(a),z=4.863*cos(a);
    frame(x,z,a,()=>{
      for(let k of sides)for(let m of sides)cylinder(k*.402,.058,m*.197,.026,.106,'#424246',10,metal);
      rounded(0,.278,0,1.026,.454,.661,.118,'#b58b33',textile,6);
      rounded(0,.495,0,1.019,.064,.647,.125,'#cea142',textile,6);
      rounded(0,.095,0,.989,.087,.612,.129,'#967332',textile,5);
      block(0,0,1.014,.638)
    })
  }
  for(let s of sides){
    const x=s*4.385,z=3.22;
    cylinder(x,.373,z,.026,.717,steel,10,metal);
    for(let i=-1;i<=1;i++)pipe([x,.046,z],[x+.314*sin(i*2.0944),.031,z+.314*cos(i*2.0944)],.019,steel);
    rounded(x,.715,z,.842,.05,.59,.066,'#dedbd4');
    label('咨询',x,.801,z,.26,.124,0,'#efeae1','#585453');
    block(x,z,.822,.549)
  }
}
function litWall(){
  // Full-height, individually illuminated vertical panels at the long
  // gallery wall. The glass and brass strips stand proud of the backing.
  frame(2.708,-14.335,0,()=>{
    const words=['富强','民主','文明','和谐','自由','平等','公正','法治','爱国','敬业','诚信','友善'];
    const w=1.36;
    solid(0,2.116,0,w*12+.16,4.232,.309,'#caae8a',wood);
    for(let j=0;j<12;j++){
      const x=(j-5.5)*w;
      box(x,2.108,.217,w-.054,3.976,.123,'#eee3ca',marble);
      quad(x,2.108,.284,w-.101,3.836,'#fff0d3',lamp);
      for(let i=0;i<2;i++){
        const y=2.732-i*.586;
        label(words[j][i],x+.113,y,.299,.524,.599,0,'#fff0d4','#744431')
      }
      for(let s of sides){
        box(x+s*.572,2.104,.296,.016,3.498,.032,'#c6a064',metal);
        box(x+s*.623,2.104,.268,.032,3.927,.052,'#fff4cd',lamp)
      }
      for(let t=0;t<15;t++)box(x-.261,.677+t*.088,.307,.027,.052,.015,t%4===0?'#ae6f33':'#774934');
    }
    for(let j=0;j<12;j++)pin((j-5.5)*w,.74,4.241,1.42);
    box(0,4.267,.623,16.581,.108,1.334,'#bc8959',wood);
    box(0,.086,.283,16.421,.118,.171,steel,metal)
  });
  for(let k=0;k<3;k++)sofa(.737+2.424*k,-10.897,0,'#464d3e',3);
  for(let x of [-.693,7.143])shrub(x,-11.361,1.126);
  solid(15.528,2.094,-14.458,9.252,4.188,.238,'#efe7d6',marble);
  for(let i=0;i<2;i++){
    box(12.053+1.596*i,1.638,-14.203,1.439,2.912,.247,'#f6f6f4');
    screen(12.053+1.596*i,1.859,-14.044,1.307,0,'infoPage');
    block(12.053+1.596*i,-14.204,1.51,.443)
  }
  label('服务咨询',12.836,3.217,-14.281,2.04,.397,0,'#f1eade','#2a5088')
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
  frame(-2.846,9.101,PI,()=>{
    solid(0,2.132,0,1.882,4.263,.722,'#ba885b',wood);
    for(let s of sides)for(let i=0;i<3;i++)solid(s*(1.063+.226*i),2.131,0,.126,4.262,.716,'#c98d57',wood);
    for(let turn of [0,PI]){
      frame(0,0,turn,()=>{
        screen(0,2.561,.452,2.815,0,'statistics');
        for(let j=0;j<4;j++)label('惟真求新'[j],(j-1.5)*.597,1.171,.394,.468,.533,0,'#c18b56','#235387')
      })
    }
  });
  touchPanel(.926,10.248,-2.281);
  for(let x of [1.445,2.187])flowers(x,6.841+(x-1.5)*.889,1.176);
  for(let x of [-4.842,3.817])shrub(x,8.39,1.177);
  for(let x of [-11.38,-8.69])sofa(x,7.649,PI,'#667567',3)
}
export function atrium(){
  board();room(2,'中庭服务台');
  frame(-.574,-1.499,-H,serviceCounter);
  litWall();hub();
  for(let j=0;j<3;j++)sofa(11.609,-3.861+j*2.886,-H,'#687365');
  for(let z of [-5.517,4.961])shrub(12.147,z,1.121);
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
  spot('stairs','中庭悬梯',-10.702,-6.474,1.298,.302,'',75)
}
export function coffer(){
  // Work from the edge inward. The pendant has a single circular diffuser,
  // concentric timber reveals, seven small spots per edge and a warm slot.
  const brown='#986946';
  box(0,-.801,-1.5,17.0,1.378,20.09,'#b2835a',wood);
  for(let s of sides){
    box(s*8.329,-1.508,-1.5,.336,.111,20.076,'#bf9269',wood);
    box(0,-1.508,-1.5+s*9.84,16.467,.111,.418,'#bd9067',wood);
    box(s*8.424,-.795,-1.5,.123,1.551,20.104,'#be9165',wood)
  }
  for(let [i,v,w,l,c,m] of [
    [0,7.128,.211,.186,'#765337',wood],[1,7.123,.055,.204,'#ffe8bb',lamp],
    [2,6.998,.126,.231,'#a67750',wood],[3,5.841,.072,.137,'#754b2e',wood],
    [4,5.688,.064,.112,'#683e2e',wood],[5,5.006,.064,.105,'#74503a',wood],
    [6,4.384,.053,.094,'#6a4531',wood]
  ])for(let s of sides){
    box(v*s,-1.473-l*.5,-1.5,w,l,v*2+w,c,m);
    box(0,-1.473-l*.5,-1.5+s*v,2*v-w,l,w,c,m)
  }
  const ellipse=(r,y,h,c,m)=>{
    const ring=(i,v)=>[.722*r*cos(PI*i/48),y+v,-1.5+r*sin(PI*i/48)];
    for(let i=0;i<96;i++){
      const v=h/2;
      face([ring(i,-v),ring(i+1,-v),ring(i+1,v),ring(i,v)],c,m);
      face([[0,y-v,-1.5],ring(i,-v),ring(i+1,-v)],c,m);
    }
  };
  for(let i=0;i<4;i++){
    const r=[4.32,4.12,3.904,3.762][i];
    ellipse(r,-1.557-.061*i,.142,[brown,'#8c6141','#805134','#bd946c'][i],wood)
  }
  ellipse(3.649,-1.79,.063,'#71442d',wood);
  ellipse(3.547,-1.824,.098,'#fffdf8',lamp);
  for(let i=-3;i<=3;i++)for(let s of sides){
    for(let [x,z] of [[i*2.481,s*8.245],[s*7.832,i*2.445]]){
      cylinder(x,-1.526,z-1.5,.136,.089,'#999182',14,metal);
      cylinder(x,-1.584,z-1.5,.107,.042,white,14,lamp)
    }
  }
}
