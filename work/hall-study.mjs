// One metre grid in each of the two lower reading rooms. In the 24-hour
// book room the near desk and the back pair of door leaves share one view.
import {PI,H,sides,frame,box,solid,block,plane,quad,pipe,cylinder,instance,mark,zone,spot,
 textile,black,iron,steel,alum,white,pane,lamp,metal,wood,vinyl,flat,marble,print,label,tally} from './hall-kit.mjs';
import {pier,glassWall,beam,ceiling} from './hall-shell.mjs';
import {pin,airslot,disc,linear,grille} from './hall-ceilings.mjs';
import {deskScreen,chair,table} from './hall-furniture.mjs';
import {trolley} from './hall-reading.mjs';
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
export function studyRoof(night){
  const w=night?4.628:23.862,z=-1.366,d=30.06,h=night?3.604:3.593;
  box(0,h+.089,z,w,.175,d,'#302e33');
  for(let j=0;j<Math.floor(w/1.265);j++)box(-w/2+.62+j*1.265,h-.028,z,.043,.049,d,'#59575c',metal);
  const count=night?94:77;
  for(let i=0;i<count;i++){
    const v=z+d/2-(i+.5)*d/count;
    instance('studyFin'+w,0,h-.064,v,0,()=>{
      box(0,0,0,w,.092,.055,'#845e45',wood);
      box(0,-.046,0,w,.006,.058,'#bf9067',wood);
    })
  }
  for(let j=0;j<10;j++){
    const v=11.92-j*d/10;
    for(let s of sides){
      for(let i=0;i<(night?1:5);i++)linear(s*(1.091+2.317*i),v,h-.129,1.082,.317,H);
    }
    if(j%2===1)disc(.469,v+.756,h-.16);
    if(j%3===1)airslot(-.36,v-.791,h-.161,H,.22,.76);
  }
  for(let s of sides){
    const span=(night?5.946:13.963)-w/2,x=s*(w/2+span/2);
    box(x,h+.067,z,span,.358,d,'#f2f0ed');
    box(s*(w/2+.061),h-.036,z,.097,.174,d,'#d2cdc7');
    for(let j=0;j<9;j++){
      const v=11.76-j*3.26;
      if(j%2===0)grille(s*(w/2+.903),v-.742,h-.157);
      for(let i=0;i<1;i++)linear(s*(w/2+.88+3.12*i),v,h-.127,1.086,.22,H)
    }
  }
  for(let s of sides)box(s*(night?2.976:6.96),h+.113,night?13.29:14.969,night?5.952:13.92,.218,night?.967:3.343,'#edebe9')
}
export function studyWindow(){
  const h=3.759;
  for(const [a,b] of [[-12.371,-4.343],[-3.258,4.851],[5.863,12.22]]){
    curtain(4.192,(a+b)/2,b-a,-H,Math.round((b-a)/1.619),false)
  }
  for(const q of [-3.793,5.349])pier(4.208,q,h,.908,1.005);
  dial(3.733,2.309,5.349,-H);
  openBays(.02,-14.834,8,0)
}
export function studyLounge(name,h){
  // Keep the direct sightline from the service counter to the wooden door
  // open. Shorter rows terminate at the leading edge of the glazed bay.
  for(let j=0;j<2;j++)table(1.875+j*1.113,7.59-j*5.693,0,'study');
  for(let i=0;i<2;i++)for(let j=0;j<7;j++)table(8.65+i*3.29,10.029-j*3.854,0,'study');
  for(let j=0;j<3;j++)table(-5.182,3.828-j*3.89,0,'study');
  for(let j=0;j<5;j++)table(-10.912,4.237-j*3.982,H,'study');
  for(let i=0;i<4;i++)table(-5.976+i*3.558,-11.613,0,'study');
  openBays(-7.941,-4.42,5,H);
  openBays(-2.01,-15.22,12,0);
  beam(-7.833,-7.697,-.969,-7.697,h,'#edeae6');
  pier(-1.827,-7.624,h,1.542,.744);
  dial(-1.849,2.344,-7.235,0);
  // Double-leaf door, a narrow sidelight above, pale overhead panel.
  solid(.161,1.253,-7.551,2.257,2.506,.176,'#7f4b2c',wood);
  for(let s of sides){
    const u=.161+s*.533;
    box(u,1.076,-7.441,1.047,2.151,.064,'#a56e43',wood);
    box(u,1.079,-7.403,.971,1.997,.019,'#a97347',wood);
    box(.161+s*.073,1.116,-7.351,.023,.288,.058,iron,metal);
    box(.161+s*1.09,1.246,-7.44,.084,2.487,.143,'#85532f',wood);
  }
  box(.161,2.301,-7.441,2.076,.252,.055,'#372d2b',metal);
  box(.161,2.956,-7.53,2.408,.925,.222,'#cca77d',wood);
  label('←   出口',.161,2.81,-7.408,.439,.169,0,'#237255','#ebf7ec');
  for(let s of sides)box(.161+s*.565,2.324,-7.404,.978,.169,.031,'#4d555c');
  curtain(3.949,-7.581,5.317,0,4);
  curtain(6.669,2.109,19.417,-H,10);
  for(let z of [1.716,-7.541])pier(6.519,z,h,.876,1.154);
  for(let i=0;i<2;i++){
    cylinder(-1.274-.23*i,.312,-7.088,.088,.55,'#b12b21',12);
    box(-1.274-.23*i,.613,-7.087,.051,.05,.063,iron)
  }
  solid(-5.739,.551,7.325,6.933,1.081,1.288,'#c59d72',wood);
  box(-5.739,1.093,7.325,6.945,.034,1.297,'#d4ac84',wood);
  solid(-5.903,.387,8.296,6.288,.756,.649,'#b5845c',wood);
  box(-5.903,.788,8.296,6.315,.053,.659,'#bf9164',wood);
  for(let j=0;j<2;j++)deskScreen(-7.264+2.072*j,1.121,7.433);
  for(let j=0;j<5;j++)box(-8.338+j*1.247,.371,8.626,.006,.72,.004,'#7d573f');
  trolley(-9.935,7.445);
  spot('bookhouse',name,-.893,11.374,.136,-.041,'L3ItAEz1g',74)
}
