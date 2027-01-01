import {seatPoint} from './hall-kit.mjs';
// 西侧门厅 / 西侧门厅阶梯 / 视频监控中心. The three panos show the same
// door from different bearings. Only the publicly visible outer room is
// modelled. Lengths behind the foreground objects are estimates.
import {PI,H,sides,frame,box,solid,block,plane,face,quad,pipe,cylinder,instance,mark,zone,
  cream,milk,grey,black,iron,steel,alum,blue,white,red,pane,lamp,metal,wood,flat,soffit,
  marble,textile,print,label,tally} from './hall-kit.mjs';
import {clear,beam,pier} from './hall-shell.mjs';
import {shrub,chair,rounded,poster,mapBoard} from './hall-furniture.mjs';
import {westService as sv,westWell as well} from './hall-section.js';
const {sin,cos}=Math;
function extinguisher(){
  cylinder(0,.284,0,.082,.49,'#b42620',16,metal);
  cylinder(0,.039,0,.084,.032,'#71231c',16,metal);
  cylinder(0,.544,0,.046,.057,'#ca3128',16,metal,.082);
  cylinder(0,.583,0,.018,.05,'#ae9255',12,metal);
  box(.019,.62,0,.161,.022,.052,'#352e25',metal);
  pipe([-.02,.641,.007],[.129,.677,.007],.012,red);
  quad(0,.31,.083,.088,.124,'#ede7c7');
  for(let i=0;i<4;i++)quad(0,.341-i*.023,.086,.065,.009,'#87544b');
  pipe([-.021,.585,0],[-.085,.54,.013],.012,black);
  pipe([-.085,.54,.013],[-.086,.23,.021],.012,black);
  pipe([-.086,.23,.021],[-.097,.14,.022],.015,black,metal,10,.025)
}
function fire(x,z,a,screen=false){
  frame(x,z,a,()=>{
    const w=.738,y=1.592,h=1.183;
    box(0,y,0,w,h,.042,'#f5eee7');
    // Photographed white panel with a diagonal red striped perimeter.
    for(let s of sides){
      for(let i=0;i<9;i++){
        const t=y-h/2+.021+i*.123;
        face([[s*w/2,t,.026],[s*w/2,t+.064,.026],[s*(w/2-.056),t+.119,.026],[s*(w/2-.056),t+.055,.026]],'#bf1b2d')
      }
      for(let i=0;i<5;i++){
        const t=-w/2+.052+i*.129,u=y+s*h/2;
        face([[t,u,.027],[t+.065,u,.027],[t+.118,u-s*.046,.027],[t+.053,u-s*.046,.027]],'#b91b2d');
      }
    }
    print('fire-case',0,y+.013,.027,.438,.648);
    for(let s of sides)instance('handExtinguisher',.138*s,0,.162,s*.097,extinguisher);
    box(0,.026,.161,.592,.044,.296,'#af2225',metal);
    block(0,.169,.607,.315);
    if(screen){
      box(0,2.719,.038,1.014,.484,.132,'#242427',metal);
      label('西   门',0,2.723,.112,.918,.372,0,'#cedeed','#1c4573');
      box(0,2.573,.12,.919,.065,.014,'#224d91')
    }
  })
}
function flush(x,z,a,w,c,split=false){
  frame(x,z,a,()=>{
    const W=w/2;
    box(0,1.146,0,w+.113,2.322,.114,c,wood);
    box(0,1.129,.057,w+.027,2.262,.036,'#6b4d35');
    for(let k of split?sides:[0]){
      const u=k*w/4,d=split?W:w,v=split?k*.101:W-.163;
      box(u,1.123,.085,d-.009,2.24,.048,c,wood);
      box(v,1.039,.126,.076,.171,.026,'#a48f78',metal);
      pipe([v,1.07,.128],[v,1.07,.202],.017,steel,metal,10);
      pipe([v,1.07,.2],[v+(k||-1)*.138,1.07,.2],.017,steel,metal,10);
      for(let y of [.252,1.12,2.055])box(u+(k||-1)*d*.5,y,.105,.015,.134,.014,'#aea599',metal)
    }
    block(0,.056,w+.078,.185)
  })
}
function hanging(x,z,a,text,w=2.218){
  frame(x,z,a,()=>{
    box(0,3.119,0,w,.304,.049,'#fbfbfa');
    for(const s of sides){
      pipe([s*w*.353,3.262,0],[s*w*.353,3.767,0],.007,iron);
      frame(0,0,s===1?0:PI,()=>{
        label(text,0,3.114,.028,w-.381,.224,0,'#fcfaf7','#222c45');
        for(const k of sides){
          face([[k*w/2,3.266,.029],[k*(w/2-.226),3.266,.029],[k*w/2,2.994,.029]],blue);
          box(k*(w/2-.261),3.078,.031,.011,.141,.009,steel,metal)
        }
      })
    }
  })
}
export function gatePier(){
  const {wall:z,door:x}=sv,h=clear(1);
  pier(-65.042,1.031,h,1.353,1.512);
  fire(-65.009,.256,PI,true);
  // Thin stainless ramp plate, uninterrupted over both lanes.
  box(-64.553,.011,-2.442,1.962,.021,2.73,'#b6babd',metal);
  for(const k of sides)box(-64.553+.94*k,.022,-2.442,.028,.011,2.706,iron,metal);
  const w=2.187;
  beam(-68.817,z,x-w/2,z,h,milk,.153);
  beam(x+w/2,z,-54.131,z,h,milk,.153);
  box(x,(h+2.506)/2,z,w,h-2.506,.189,milk);
  box(x,2.462,z,w+.201,.107,.298,'#d4b996',wood);
  for(const k of sides){
    const b=x+k*(w/2+.057),u=b+k*.537;
    solid(b,1.209,z,.111,2.418,.331,'#c7ae8b',wood);
    // Both leaves sit flat against the wall in the west vestibule.
    box(u,1.199,z+.205,1.062,2.386,.076,'#dec69f',wood);
    box(u,1.203,z+.251,.968,2.266,.02,'#e6d0ac',wood);
    pipe([u+.419*k,.924,z+.302],[u+.419*k,1.356,z+.302],.019,steel,metal,9);
    for(let y of [.967,1.321])pipe([u+.419*k,y,z+.214],[u+.419*k,y,z+.31],.018,alum);
    block(u,z+.217,1.14,.233);
    instance('handExtinguisher',b+1.312*k,0,z+.237,-.04*k,extinguisher);
    block(b+1.312*k,z+.237,.224,.226)
  }
  box(x,.012,z,w,.026,.286,'#b8a997',metal);
  hanging(x,z+.835,0,'↑  综合警务服务大厅');
  hanging(-58.313,-1.919,0,'←  西门    ↑  自习室     ↗',2.325)
}
export function halfFoot(x,z,a=0,w=.696){
  frame(x,z,a,()=>{
    const p=(j,s)=>[w*.5*cos(j*PI/20),.022+.293*sin(j*PI/20),s*.107];
    for(let j=0;j<20;j++){
      for(let k of sides)face([[0,.021,k*.107],p(j,k),p(j+1,k)],'#e5e3dc',metal,null,null,k===-1);
      face([p(j,-1),p(j,1),p(j+1,1),p(j+1,-1)],'#d5dbd9',metal)
    }
    box(0,.022,0,w+.018,.027,.285,'#bbbfc2',metal)
  })
}
// Local to the west stair axis.
export function stairReturn(start){
  const h=clear(1);
  // The corridor beside the stair starts between the fire cabinet
  // and the directory pier (ground-floor stations 44 to 43).
  beam(-68.855,4.132,-61.846,4.132,h,'#e9dfcf',.249,marble);
  beam(-61.846,4.132,-60.451,4.132,h-2.747,'#e9dfcf',.249,marble,2.747);
  for(let i=0;i<5;i++){
    const x=-68.741+1.589*i;
    box(x,h/2,4.004,.009,h,.011,'#b3a38d',marble);
  }
  flush(-64.954,3.995,PI,1.412,'#d4b893',true);
  flush(-67.121,3.995,PI,1.172,'#8e512d');
  for(let [x,y,c] of [[-64.831,1.973,'#125abb'],[-65.957,1.873,'#829d73'],[-68.172,1.542,'#777887']]){
    box(x,y,3.976,.504,.286,.041,'#fffdf7');
    for(let j=0;j<3;j++)box(x,y+.054-j*.057,3.95,j===0?.201:.407,j===0?.035:.013,.009,c)
  }
  // The ground-floor plan faces the steps obliquely; a separate panel
  // occupies the rightmost part of the pier.
  pier(-59.974,4.759,h,.954,1.483);
  mapBoard(1,-59.909,3.946,PI,false,true);
  fire(-62.426,3.994,PI);
  beam(start,sv.wall-well.center+4.563,start,-4.731,h,milk,.161);
  flush(start-.092,-9.864,-H,1.456,'#e3c892',true);
  box(start-.213,1.933,-9.854,.015,.095,.229,blue);
  // Small illuminated safety marker at the stair toe.
  for(const [x,y,z] of [[start-.171,.585,-4.498],[start-.012,.086,-2.008]]){
    box(x,y,z,.044,.137,.363,'#708879',metal);
    label('← 出口',x-.024,y,z,.317,.104,-H,'#30895e','#edffeb')
  }
}

function publicDesk(){
  // Leave the clear north aisle between the blue wall and the machines.
  const end=13.946,mid=-1.793,L=6.362;
  // Reception is perpendicular to the wall with the two machines.
  frame(end,mid,-H,()=>{
    block(0,0,L,.886);
    rounded(0,.576,0,L,1.071,.764,.146,'#f5f4ec',flat,6);
    rounded(0,.177,0,L+.016,.114,.778,.151,'#2054a7',flat,6);
    rounded(0,.063,0,L-.042,.116,.722,.143,'#46484c',metal,6);
    rounded(0,1.127,0,L+.12,.068,.897,.211,'#f8f6eb',marble,6);
    for(let j=1;j<=7;j++)box(-L*.5+j*L/8,.665,.385,.007,.836,.007,'#cfcac5');
    for(let k of sides){
      box(k*2.066,1.348,-.517,.556,.379,.046,'#313539',metal);
      box(k*2.066,1.229,-.536,.045,.206,.059,'#43494c',metal);
      box(k*2.066,1.072,-.557,.257,.038,.183,'#47494c');
      const x=k*2.453;
      box(x,1.268,.19,.364,.207,.048,'#e6e4df');
      quad(x,1.268,.221,.32,.171,'#1c47a0');
      quad(x,1.283,.224,.212,.017,'#f7f8f6');
      quad(x,1.233,.224,.278,.015,'#f7f8f6');
    }
    for(const x of [-2.555,-1.414,.987,2.117]){
      instance('policeDeskStool',x,0,1.016,0,()=>{
        cylinder(0,.037,0,.233,.051,'#c5cbcf',24,metal,.263);
        cylinder(0,.091,0,.064,.054,'#b8c4ce',18,metal,.178);
        cylinder(0,.36,0,.036,.607,'#b4c4d1',12,metal);
        for(let j=0;j<18;j++){
          const pt=n=>[.165*cos(PI*n/9),.269,.165*sin(PI*n/9)];
          pipe(pt(j),pt(j+1),.014,steel,metal,7)
        }
        pipe([0,.267,.161],[0,.267,-.161],.021,alum);
        cylinder(0,.659,0,.189,.064,black,24,metal,.094);
        cylinder(0,.729,0,.199,.104,'#202127',24,textile,.218);
        cylinder(0,.784,0,.173,.018,'#292a2d',24,textile,.199)
      });
      seatPoint('高脚凳',x,1.016,0,1.512);
      block(x,1.016,.477,.477);tally('座椅')
    }
    // Low planting and a three-light blue wall. The medallion is a
    // colour and shape marker, with no interpretation of small lettering.
    for(let k of sides)shrub(k*3.333,.07,1.017);
    box(0,1.76,-2.496,5.132,3.508,.218,'#133a87');
    box(0,1.757,-2.372,4.986,3.371,.048,'#1949a2');
    for(const k of sides){
      box(k*2.777,1.757,-2.404,.414,3.406,.172,'#f6f3ed');
      box(k*3.084,1.757,-2.386,.198,3.406,.14,'#244a93')
    }
    for(let j=-1;j<=1;j++){
      cylinder(1.779*j,3.073,-2.172,.097,.054,'#fffaf1',16,lamp);
      box(1.779*j,3.124,-2.172,.238,.069,.253,alum,metal)
    }
    for(const [t,r,c] of [[0,.342,'#cb9736'],[.041,.281,'#ba3026'],[.063,.172,'#f2c563']])
      pipe([0,2.516,-2.356+t],[0,2.516,-2.304+t],r,c,metal,28);
    label('综 合 警 务 服 务 大 厅',0,1.91,-2.328,4.432,.434,0,'#1949a2','#fffef2');
  })
}
function waitingRoom(){
  // Two small tables by the glass partition, as seen facing back from
  // the machines. White moulded seats have four inclined wooden legs.
  for(let j=0;j<2;j++){
    const x=6.656,z=.034+2.761*j;
    cylinder(x,.744,z,.419,.044,'#fffdfa',32);
    cylinder(x,.378,z,.047,.728,'#f3f2ed',14,metal);
    cylinder(x,.051,z,.296,.067,'#e5e6e6',24,metal);
    block(x,z,.833,.833);
    for(let a of [H,PI+.41,PI*2-.41])chair(x-(a===H?.691:.754)*sin(a),z+.754*cos(a),-a,'#f3f1e7','wood')
  }
  const X=18.334;
  // Joined dark waiting seats below the three wall frames.
  frame(X-.452,1.506,-H,()=>{
    block(0,0,2.795,.77);
    box(0,.321,0,2.722,.114,.129,'#484e52',metal);
    for(let s of sides){
      box(s*1.03,.189,.024,.077,.337,.099,alum,metal);
      box(s*1.03,.044,.024,.099,.056,.692,steel,metal)
    }
    for(let i=-1.5;i<=1.5;i++){
      const x=i*.674;
      rounded(x,.441,0,.611,.086,.56,.054,'#343539',textile);
      rounded(x,.733,-.259,.616,.568,.115,.038,'#313339',textile);
      for(let j of sides)pipe([x+j*.299,.371,-.214],[x+j*.299,1.009,-.301],.019,alum);
      tally('座椅')
    }
    for(let k of sides){
      pipe([1.361*k,.31,.194],[1.361*k,.671,.194],.031,alum);
      pipe([1.361*k,.671,.194],[1.361*k,.671,-.252],.033,alum)
    }
  });
  for(let j=0;j<3;j++)poster(X-.169,1.88,.117+j*1.305,.816,1.087,'poster'+j,-H);
  // The public north passage runs alongside the counter. Interrupt
  // the low blue wainscot and the skirting as well as the wall itself.
  const n=-7.338,s=-4.464;
  for(const [a,b] of [[-9.933,n],[s,4.127]]){
    beam(X,a,X,b,3.771,milk,.17);
    box(X-.107,.51,(a+b)/2,.053,.825,b-a,'#21479d');
    box(X-.107,.055,(a+b)/2,.071,.106,b-a,iron,metal)
  }
  beam(X,n,X,s,3.771-2.74,milk,.17,flat,2.74);
  for(const v of [n,s])box(X-.021,1.387,v,.263,2.774,.082,steel,metal);
  box(X-.021,2.746,(n+s)/2,.263,.091,s-n,steel,metal)
}
export function serviceFoyer(){
  const z=sv.wall-sv.z,h=clear(1);
  // Fill only the envelope of the areas beyond the publicly visible
  // panel, glazed partition and reception counter. No rooms behind it.
  solid(10.395,h/2,-17.288,15.956,h,14.51,'#e6e3e0');
  beam(15.514,-9.995,19.346,-9.995,h);
  beam(4.919,-1.176,4.919,z,h);
  box(4.998,.525,1.489,.095,.792,z+1.138,'#20449c');
  box(4.998,.113,1.489,.094,.149,z+1.134,iron);
  fire(5.078,-.53,H);
  box(7.984,.498,z-.123,6.139,.787,.09,'#21499d');
  box(7.984,.071,z-.106,6.139,.139,.123,'#525c67',metal);
  for(const [i,t] of ['打造优秀警队','创建平安校园'].entries()){
    label(t,7.274,2.32-i*.453,z-.114,2.489,.369,PI,'#f1efed',i?'#194c96':'#be2434');
  }
  for(let j=0;j<26;j++){
    const u=4.923+j*.186,v=1.017+.271*sin(j*.189+.783);
    const v2=1.017+.271*sin((j+1)*.189+.783);
    for(let [q,k,c] of [[.002,.128,'#25499c'],[.181,.033,'#4ba7e2']])
      face([[u,v+q,z-.191],[u+.186,v2+q,z-.191],[u+.186,v2+q+k,z-.191],[u,v+q+k,z-.191]],c);
  }
  beam(13.315,z,18.488,z,h);
  box(15.875,.496,z-.111,4.846,.799,.072,'#1c469d');
  box(15.875,.068,z-.111,4.846,.136,.084,'#474951',metal);
  shrub(10.271,z-.83,1.164);
  publicDesk();waitingRoom();
  // A wide public opening beside the machine wall offsets the desk.
  beam(16.723,-5.02,16.723,1.431,h,milk,.195);
  block(15.616,-1.794,2.667,6.45);
  block(3.69,-2.858,2.389,13.917);
  box(10.495,3.571,-2.943,15.982,.844,14.314,'#efebe9',soffit);
  for(let j=0;j<=23;j++)box(11.519,3.121,-9.906+j*.606,13.292,.016,.006,'#e6e5e3');
  for(let j=0;j<=22;j++)box(4.926+j*.602,3.121,-2.93,.006,.016,14.02,'#e6e5e3');
  for(let i=0;i<4;i++)for(let v of [-8.36,-5.366,-2.375,.642,3.025]){
    if(i<3&&v<-3)continue;
    plane(6.89+i*2.811,3.108,v,.545,.536,'#fffef5',lamp,true);
  }
  mark('综合警务服务大厅',11.758,-3.411)
}
