// One metre grid in each of the two lower reading rooms. In the 24-hour
// book room the near desk and the back pair of door leaves share one view.
import {PI,H,room,sides,frame,box,solid,block,plane,quad,pipe,cylinder,instance,mark,zone,spot,
 textile,black,iron,steel,alum,white,pane,lamp,metal,wood,vinyl,flat,marble,print,label,tally} from './hall-kit.mjs';
import {pier,glassWall,beam,ceiling} from './hall-shell.mjs';
import {pin,airslot,disc,linear,grille} from './hall-ceilings.mjs';
import {deskScreen,chair,table,mapBoard} from './hall-furniture.mjs';
import {trolley} from './hall-reading.mjs';
import {machines} from './hall-detail.mjs';
const {sin,cos}=Math;
function openBays(x,z,n,yaw){
  frame(x,z,yaw,()=>{
    const w=1.226,rise=.379;
    block(0,0,n*w,.451);tally('书架单元',n);
    for(let i=0;i<n;i++){
      instance('caseWallOak'+i%3,(i-(n-1)/2)*w,0,0,0,()=>{
        const c='#c99f73';
        box(0,1.618,-.196,w,3.236,.053,'#89644e',wood);
        box(0,.071,0,w,.142,.421,'#846249',wood);
        for(let s of sides)box(s*(w/2-.012),1.712,0,.025,3.244,.436,c,wood);
        for(let j=0;j<=8;j++){
          const y=.15+rise*j;
          box(0,y,0,w-.014,.034,.427,'#d2ac81',wood);
          box(0,y,.222,w,.043,.018,'#e7be91',wood);
          if(j>=5||i%3===0&&j===3)continue;
          const count=1+(i+j)%3;
          for(let k=0;k<count;k++){
            const a=(k-(count-1)*.5)*.302+.083*sin(j+i);
            const h=.038*(1+(i+j+k)%4);
            box(a,y+.021+h/2,.051,.256,h,.287,['#8f7961','#465770','#cabfa8','#856549'][(i+j+k)%4],textile);
            box(a,y+.024+h,.052,.257,.014,.291,'#c4bfa2')
          }
        }
        box(0,3.293,0,w,.127,.421,c,wood);
      })
    }
  })
}
export function dial(x,y,z,a){
  frame(x,z,a,()=>{
    pipe([0,y,0],[0,y,.064],.206,'#888889',metal,36);
    pipe([0,y,.066],[0,y,.073],.187,white,flat,36);
    print('dial',0,y,.078,.276,.276);
    for(let i=0;i<60;i++){
      const a=i*PI/30,k=i%5?.166:.154;
      pipe([k*sin(a),y+k*cos(a),.08],[.178*sin(a),y+.178*cos(a),.08],i%5?.0018:.003,iron,metal,5)
    }
    pipe([0,y,.084],[-.078,y+.047,.084],.007,black);
    pipe([0,y,.087],[.108,y+.066,.087],.005,black);
    pipe([0,y,.092],[-.036,y-.134,.092],.0018,'#b34337');
    pipe([0,y,.091],[0,y,.098],.011,black,metal,10)
  })
}
// Transoms above the divider remain clear. The blinds end on the sill.
function curtain(x,z,w,a,n,blind=true){
  frame(x,z,a,()=>{
    block(0,0,w,.112);
    for(let j=0;j<=n;j++){
      const u=j*w/n-w/2;
      box(u,1.561,0,.048,3.123,.097,'#373941',metal);
      box(u,1.562,.052,.031,3.091,.016,'#505052',metal);
      if(!j)continue;
      const mid=u-w/n/2;
      quad(mid,2.752,0,w/n-.042,.632,'#c7d3dc',pane);
      const open=!blind&&j%5===2;
      quad(mid,1.229,.027,w/n-.045,2.358,open?'#232129':'#adb7c2',open?'茶色玻璃':pane);
      if(!open){
        quad(mid,1.222,-.052,w/n-.043,2.367,(j%2?'#e4e4e5':'#d0d5d8'),'百叶');
        for(let m=1;m<64;m++)quad(mid,.044+m*.037,-.028,w/n-.053,.005,'#9ea5a9');
        for(let s of sides)box(mid+s*(w/n*.384),1.222,-.042,.008,2.324,.008,'#909490');
      }
    }
    for(let y of [.029,2.438,3.095])box(0,y,0,w,.058,.106,'#41424a',metal);
    box(0,3.458,0,w,.659,.177,'#eeede9');
  })
}
// One continuous west-facing aisle inside 103. The bookshelves close each
// end. A band of glass looks north across the lobby to 101 and 102.
function fins(w,d,x,z,cross=false){
  const h=3.55;
  box(x,h+.085,z,w,.164,d,'#353136');
  const n=Math.round((cross?w:d)/.289);
  for(let j=0;j<n;j++){
    const k=(j+.5)/n-.5;
    box(x+(cross?k*w:0),h-.046,z+(cross?0:k*d),cross?.047:w,.089,cross?d:.047,'#815a43',wood);
  }
  const nx=Math.round(w/2.27),nz=Math.round(d/2.514);
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const a=x+((i+.5)/nx-.5)*w,b=z+((j+.5)/nz-.5)*d;
    linear(a,b,h-.117,1.052,.318,cross?0:H);
    if(j%3===1&&i%3===0)airslot(a+.31,b-.61,h-.121,H,.189,.763);
    if(j%2===0&&i%2===1)disc(a-.67,b+.56,h-.127)
  }
}
function portal(x,z,a,number,w=2.24,open=true){
  frame(x,z,a,()=>{
    for(const s of sides){
      const u=s*(w/2+.061);
      solid(u,1.226,0,.121,2.491,.234,'#864e2c',wood);
      const cx=open?s*(w*.747+.113):s*(w*.25+.004);
      const cz=open?.167:.016;
      solid(cx,1.176,cz,w*.5-.015,2.352,.07,'#ac7246',wood);
      box(cx,1.179,cz+.042,w*.48-.043,2.282,.018,'#b37e53',wood);
      for(const k of sides)pipe([cx-s*(w/4-.127),.907,cz+.083*k],[cx-s*(w/4-.127),1.266,cz+.083*k],.016,steel,metal,10)
    }
    box(0,2.462,0,w+.222,.174,.237,'#834e32',wood);
    box(0,2.75,0,w+.224,.45,.153,'#ba8f6d',wood);
    box(0,3.329,0,w+.223,.849,.185,'#e7e6e2');
    label('←  安全出口',0,2.843,.087,.542,.158,0,'#217956','#effaf5');
    label(number,-w/2-.411,1.766,.143,.396,.142,0,'#f4f3f1','#20468d');
    box(0,.017,0,w,.034,.315,'#827f7d',metal);
  })
}
function belongings(u,v,blue){
  instance('textbooks:'+blue,u,.765,v,0,()=>{
    for(let j=0;j<3;j++){
      const a=.151*sin(j*8+1);
      box(0,.012+.027*j,0,.194,.026,.228,'#e6e0d4',flat,a);
      box(.002,.026+.027*j,0,.205,.005,.231,blue?['#5681bc','#e7d4a6','#629ed0'][j]:['#79a69b','#ba6560','#38394f'][j],flat,a);
      box(.006,.029+.027*j,0,.117,.002,.057,'#e0dfd5',flat,a)
    }
  })
}
function study103(){
  room(1,'103 自习室');
  const h=3.76;
  frame(-6.38,-1.327,H,()=>{
    const left=-4.015,right=4.37,front=-11.034,back=23.744;
    zone('103 自习室',.192,6.36,8.41,34.79);mark('103',.21,4.331);
    plane(.192,.014,6.36,8.35,34.74,'#cbcaca',vinyl);
    fins(4.376,34.571,.547,6.349);
    for(let s of sides){
      const w=s>0?1.543:2.327,x=s>0?3.549:-2.842;
      box(x,3.644,6.298,w,.357,34.626,'#f4f3f2');
      for(let j=0;j<12;j++){
        const z=-9.641+j*2.887;
        linear(x,z,3.452,1.467,.095);
        if(j%2===0)grille(x,z+.791,3.442)
      }
    }
    for(const e of [front,back])beam(left,e,right,e,h,'#e9e5df',.135);
    beam(left,front,left,back,h,'#e9e7e5',.146);
    for(let j=0;j<146;j++)box(left+.084,1.774,-10.84+.236*j,.011,3.554,.009,'#bab9bb');
    print('study-wall',left+.096,2.296,3.61,17.795,1.823,H);
    openBays(.155,front+.326,6,0);
    openBays(.169,back-.313,6,PI);
    // Full-height interior blinds, with two entrances beyond the central
    // row. A clock sits on the pier in the second bay of the west view.
    const spans=[[front,-8.439],[-5.901,1.056],[1.98,9.387],[10.247,18.125],[20.686,back]];
    for(const [a,b] of spans)curtain(right,(a+b)*.5,b-a,-H,Math.ceil((b-a)/1.473),false);
    for(let z of [1.517,9.821])pier(right,z,h,.818,.936);
    dial(right-.443,2.407,9.821,-H);
    for(const z of [-7.17,19.406])portal(right,z,H,'103',2.29);
    for(const k of sides){
      for(let j=-2;j<=5;j++){
        const z=10.117-j*3.533;
        table(k*1.972,z,0,'study');
        if(j===-2&&k<0||j===4&&k>0)belongings(k*1.99,z+.301,false)
      }
      table(k*1.972,21.475,0,'study')
    }
    belongings(1.063,10.454,true);
    belongings(1.519,10.237,false);
    box(1.82,.774,10.432,.391,.013,.261,'#bec9c1',flat,.03);
    spot('allnight','24小时自习室',.043,11.925,0,-.091,'CsANlF81A',82)
  })
}

function desk101(){
  solid(-3.627,.526,.181,4.214,1.051,.756,'#c89d76',wood);
  box(-3.627,1.072,.181,4.224,.036,.781,'#d5b18b',wood);
  solid(-3.767,.379,.943,3.93,.759,.771,'#b68862',wood);
  box(-3.767,.769,.943,3.938,.038,.779,'#ca9e73',wood);
  for(let j=0;j<4;j++)box(-5.684+.967*j,.38,1.331,.007,.732,.004,'#845d42',wood);
  for(const x of [-5.221,-4.161,-3.098,-2.208])chair(x,1.578,0,'#99161f','seminar');
  deskScreen(-4.341,1.094,.043,PI);
  deskScreen(-2.539,1.094,.026,PI);
}
function terminal(x,z,blue){
  frame(x,z,PI,()=>{
    const colour=blue?'#184693':'#f3f3f2';
    block(0,0,.64,.45);
    instance('study:self:'+blue,0,0,0,0,()=>{
      box(0,.046,0,.672,.092,.509,blue?'#182955':'#254380',metal);
      box(0,.562,0,.582,1.033,.404,colour,metal);
      box(0,1.364,-.086,.615,.629,.219,colour,metal);
      box(0,1.361,.036,.567,.437,.047,'#27303f',metal);
      print('monitor',0,1.373,.061,.532,.377);
      box(0,1.038,.128,.613,.048,.328,'#bbc4c8',metal);
      box(0,1.071,.18,.281,.027,.114,'#59646f',metal);
      box(0,.829,.211,.313,.071,.022,'#252a2d',metal);
      box(0,.515,.211,.295,.112,.018,white);
      box(.222,.907,.211,.042,.032,.024,'#80eabb',lamp);
    });
  })
}
function bookWing(s){
  const h=3.76,isWest=s<0,num=isWest?'101':'102';
  room(1,isWest?'101 24小时书屋':'102 阅览空间');
  // The long arm turns around the north lift core. Only the west room is
  // named in a tour view. The opposite reading area is an inferred fit-out.
  const mid=s*12.268;
  zone(num,mid,-17.84,8.371,9.271);zone(num,s*16.824,-26.826,17.542,8.174);
  plane(mid,.016,-17.84,8.356,9.237,'#cecdca',vinyl);
  plane(s*16.824,.016,-26.856,17.606,8.211,'#cecdca',vinyl);
  fins(8.136,9.352,mid,-17.804,true);
  fins(17.516,7.886,s*16.824,-26.629,true);
  mark(num,mid,-17.769);
  beam(s*25.676,-30.845,s*25.676,-22.593,h);
  beam(s*8.031,-30.882,s*25.675,-30.882,h);
  beam(s*8.031,-22.351,s*8.031,-30.848,h);
  beam(s*16.49,-22.54,s*25.67,-22.54,h);
  beam(s*16.442,-13.15,s*16.442,-22.54,h);
  if(isWest){
    // In the book room the doors on the east and south sides are at right
    // angles. The east pair is shut. The south pair faces the cross aisle.
    frame(-14.505,-17.763,-H,()=>{
      pier(-3.452,-6.429,h,1.134,.662);
      dial(-3.491,2.309,-6.085,0);
      beam(-4.675,-6.499,-3.042,-6.499,h);
      portal(-1.879,-6.461,0,'101',2.09,false);
      curtain(1.911,-6.461,5.16,0,4);
      curtain(4.522,-3.281,6.269,-H,5);
      portal(4.522,.901,H,'101',1.833);
      for(let i=0;i<2;i++)box(-3.202-.221*i,.299,-6.027,.147,.58,.137,'#c03531',metal);
      terminal(2.461,1.609,true);terminal(1.648,1.609,false);
      desk101();
      table(2.729,-2.053,H,'study',3);
      table(2.741,-4.862,H,'study',3);
      for(const v of [-3.267,-5.538])table(-5.522,v,0,'study',3);
      for(const u of [-4.172,-8.571])box(u,1.861,1.93,1.489,1.661,.131,'#d7b890',wood);
      spot('bookhouse','24小时书屋',0,0,-.157,-.022,'L3ItAEz1g',89)
    });
  }else{
    curtain(8.025,-17.729,9.138,-H,6);
    portal(14.452,-13.227,0,'102',1.878);
    curtain(10.751,-13.227,5.425,0,4);
    curtain(15.97,-13.227,.911,0,1);
    for(let z of [-15.498,-18.166,-20.729])for(let x of [10.102,14.523])table(x,z,0,'study',3)
  }
  openBays(s*17.307,-30.531,12,0);
  for(let j=0;j<4;j++){
    table(s*(10.032+j*4.119),-28.423,0,'study',4);
    table(s*(10.035+j*4.119),-25.149,0,'study',4);
  }
  if(isWest)trolley(-24.566,-23.687);
}
export function groundReading(){
  study103();
  for(const s of sides)bookWing(s);
  room(1,'北门门厅');
  for(const s of sides){
    beam(8.058*s,-30.786,8.058*s,-32.372,3.76);
    glassWall(s*2.13,-22.726,s*8.049,-22.726,3.717,5);
    for(const x of [2.232,4.162,5.974,7.93])box(s*x,1.873,-22.621,.085,3.729,.137,'#483d38',metal);
    box(s*1.868,1.394,-22.737,.104,2.795,.086,'#3b3634',metal);
    box(s*1.807,1.343,-22.729,.059,2.697,.081,'#67625c',metal);
    if(s<0)machines(-6.907,-21.947,false);
    else for(let j=0;j<3;j++)print('poster'+j,7.941,1.612,-14.721-j*1.128,1.013,2.393,-H);
  }
  box(0,3.222,-22.733,4.334,1.043,.109,'#534945',metal);
  label('安全出口',0,2.878,-22.662,.616,.136,0,'#267155',white);
  pier(.146,-20.688,3.76,1.093,.835);
  mapBoard(1,.146,-20.237,0,true);
}
