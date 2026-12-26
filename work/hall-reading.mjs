// Public reading areas, as seen from the north, east, south and west stops
// of the SDUST virtual tour. Numbers 01/02/03/04 follow the visible rollups.
import {X,N,S,PI,H,sides,levels,room,frame,box,solid,block,area,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,ramp,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,boards,print,label} from './hall-kit.mjs';
import {rail,clear,beam,pier,glassWall,ceiling} from './hall-shell.mjs';
import {stack,standing,deskScreen,rounded,shrub,sofa,chair,screen,poster,mapBoard,table} from './hall-furniture.mjs';
const refs={
  4:['l0KEjf1CQ','pNbqSOHuO','TXxGQZcBP','snrn525CG'],
  5:['7U94nfufB','FqWOGpS0v','NjwwFFDA3','aH1TtgRkE'],
  6:['DcK0guFDO','PZ0qU4XEB','Fhs6aFJ3V','fNDEcWtWo'],
  7:['jbygbL4m6','wCrRw8hny','qP1pHONY3','Y13jbDeL4'],
  8:['PjtE34aZL','iySsx9BLQ','IqzElueoz','gDdbDUHaG']
};
export function trolley(x,z,a=0){
  frame(x,z,a,()=>{
    block(0,0,.929,.535);
    instance('pushCart',0,0,0,0,()=>{
      for(const k of sides)for(const s of sides){
        cylinder(k*.4,.067,s*.212,.06,.125,iron,7);
        box(k*.408,.533,s*.21,.027,.898,.028,steel,metal)
      }
      for(const y of [.178,.499,.82]){
        box(0,y,0,.834,.037,.442,alum,metal);
        box(0,y+.12,0,.787,.226,.376,'#dbc8ab');
        for(const s of sides)print('book2',0,y+.136,s*.193,.787,.238,s>0?0:PI)
      }
      for(const s of sides)pipe([.408,.948,s*.21],[.544,1.007,s*.21],.018,iron);
      pipe([.544,1.007,-.21],[.544,1.007,.21],.023,iron)
    })
  })
}
function mainRoom(f,s){
  const north=s<0,h=clear(f),news=f===8&&!north,i=north?0:2,ref=refs[f][i],title=news?'报刊阅览区':(north?'北':'南')+'借阅区';
  const colour=f<=5?'#e58a79':f===6?'#eddd99':'#afd083';
  room(f,title);
  frame(0,north?-15.81:12.81,north?0:PI,()=>{
    const id=(north?'n':'s')+f;
    plane(0,.012,-8.195,61.65,16.318,'#c9c8c7',vinyl);
    plane(0,.013,2.101,39.862,4.303,'#d0cfce',vinyl);
    zone(title,0,-7.954,61.72,17.018);mark(title,0,-9);
    // A wide black portal, split by the directory pier in the middle.
    const post=north||news?1.822:f===5?1.227:1.425;
    const deep=north||news?1.424:1.976;
    pier(0,.712-deep/2,h,post,deep);
    if(north&&f!==4&&f!==7)mapBoard(f,.432,.763);
    for(let j=0;j<4;j++)box(0,.182+.816*j,.713,post-.009,.005,.008,'#b5ab9a');
    box(north?-.056:.047,1.702,.725,.132,.134,.022,'#ce3938',metal);
    box(north?-.056:.047,1.564,.724,.129,.122,.021,'#6f716f',metal);
    // Compare the poles, back plates, and floor numbers individually.
    // 401 has a wide landscape display. 603 stands in front of its pier.
    if(north&&f===4){
      frame(1.213,.287,1.195,()=>{
        standing(f,'北阅读区',401,0,0,0,1.622,2.026)
      })
    }else if(north&&[5,6,8].includes(f)){
      for(const k of f===8?[-1,1]:[f===6?-1:1])
        standing(f,'北阅读区',f*100+1,k*1.174,.181,k*1.487)
    }else if(!(f===7&&!north)){
      const pos=north?[1.572,.211,.056]:f===6?[.119,1.511,.007]:[f===4?-1.329:-1.361,.186,-.022];
      standing(f,news?title:(north?'北':'南')+'阅读区',f*100+i+1,...pos,north?.778:.818);
    }
    const ext=f===7&&!north?1.006:!news&&(f===5||f===6||f===8)?1.191:0;
    for(const k of sides){
      solid(k*(6.623+ext),h*.5,0,2.342,h,.438,colour);
      box(k*(5.426+ext),h*.47,.069,.114,h*.94,.662,onyx,metal);
      pier(k*(8.405+ext),0,h,1.115);
      glassWall(k*(8.99+ext),0,k*22.98,0,h,10,true);
      beam(k*22.98,0,k*30.98,0,h,milk);
      poster(k*(7.157+ext),1.587,.231,.68,1.093,'poster'+(f+i)%6);
      if(f===7&&north){
        box(k*(6.04+ext),2.07,.269,.949,.612,.098,'#4a3930',wood);
        quad(k*(6.04+ext),2.07,.326,.885,.547,'#28282d')
      }else{
        box(k*(6.18+ext),1.965,.278,1.173,.681,.079,'#392c30',metal);
        box(k*(6.18+ext),1.965,.321,1.122,.633,.015,'#e1ccc2',metal);
        print('frame'+(f+i)%4,k*(6.18+ext),1.966,.333,1.037,.575)
      }
      for(let j=0;j<2;j++){
        const x=k*(7.04+ext+j*.211);
        cylinder(x,.28,.48,.084,.552,'#c72f2e',10);
        box(x,.599,.48,.044,.084,.046,iron);
        box(x+.025,.644,.48,.163,.021,.055,black);
        block(x,.48,.172,.172)
      }
    }
    box(0,h-.169,0,10.974+2*ext,.273,.664,'#282835',metal);
    for(let k of sides){
      box(k*(5.376+ext),h*.474,.027,.035,h*.946,.732,'#282735',metal);
      box(k*(3.102+ext*.5),h-.314,.015,4.582+ext,.032,.753,'#24212a');
    }
    // Flat porcelain tile over the threshold, polished black reveals,
    // then a white ceiling grid in front of the timber reading bays.
    box(0,h-.397,-.122,10.826+2*ext,.186,1.394,'#191726',metal);
    for(let k of sides){
      box(k*(5.345+ext),1.539,-.119,.206,3.064,1.366,'#242431',metal);
      for(let i=0;i<3;i++)box(k*(5.332+ext),2.167+.317*i,.567,.155,.006,.017,'#635e5d',metal);
      box(k*(3.136+ext*.5),h-.503,-.066,4.491+ext,.014,1.33,'#36323a',metal)
    }
    box(0,h-.228,-2.636,15.74,.159,3.773,'#f4f1ec',soffit);
    for(let j=-4;j<=4;j++){
      plane(1.731*j,h-.315,-2.694,.094,1.887,'#fffefb',lamp,true)
    }
    if(news){
      for(let x of [-24,-17,-10,0,10,17,24])for(let j=0;j<3;j++){
        if(!x&&j===0)continue;
        stack(x,-3.19-4.666*j,x===0?2:3,0,j+f,'periodical')
      }
      for(let j=-7;j<=7;j++)for(let k=0;k<5;k++){
        box(j*4.103,h-.105,-1.736-3.015*k,.653,.025,.657,alum,metal);
        plane(j*4.103,h-.12,-1.736-3.015*k,.604,.603,'#fffef3',lamp,true)
      }
      for(let x of [-27.7,-20.4,-13.51,-5.018,5.018,13.51,20.4,27.7])for(let j=0;j<4;j++)table(x,-2.76-j*3.783,0,'green');
      // Pale full-height service wall with a pair of setbacks.
      for(let s of sides){
        pier(s*3.334,-15.668,h,1.016,.828);
        for(let j=0;j<6;j++)box(s*3.334,.326+.606*j,-15.246,1.004,.006,.014,'#c5c4bb',metal);
        for(let k=0;k<6;k++)box(s*(.714+k*1.576),h-.151,-13.12,.383,.096,.372,'#8d8b84',metal)
      }
      for(let k=-15;k<=15;k++)box(k*.611,h-.069,-8.443,.011,.016,14.833,'#aca9a4',metal);
      for(let k=0;k<24;k++)box(0,h-.069,-1.089-k*.611,18.621,.015,.012,'#b3afa8',metal);
      spot('news',title,-.041,-3.477,.012,-.072,ref,71);
    }else{
      // Low reading lamps along the window. Open cross aisles break up long stacks.
      for(let t=-7;t<=7;t++)table(t*3.916,-14.488,0,f>6?'green':'study');
      for(let s of sides){
        const start=s>0?7.34:7.21;
        for(let l=0;l<13;l++){
          const x=s*(start+l*1.653);
          if((f===4||f===7)&&l===5)continue;
          for(let j=0;j<2;j++){
            stack(x,-4.13-j*5.851,5,H,l+f+j+i);
          }
        }
        // Short banks at the back face the viewer in 4F, 5F and 7F.
        // A clear return aisle separates the desk from this bank.
        if((f===7&&!north)||(!north&&f!==7)||(f===4&&north)){
          for(const v of [-8.804,-11.29])stack(s*2.112,v,4,0,f+i)
        }else for(let j=0;j<3;j++)stack(s*(.879+j*1.695),-9.725,5,H,j+f);
        pier(s*19.29,-6.983,h,.765);
      }
      if((f===4||f===5||f===6||f===7)&&north){
        solid(.121,.537,-6.092,2.269,1.061,.914,'#cc9b71',wood);
        box(.121,1.095,-6.092,2.401,.064,.964,white);
        deskScreen(.512,1.119,-6.08);trolley(-1.657,-6.052)
      }else if(f===8){
        trolley(-1.674,-6.052);shrub(1.439,-5.87,.993)
      }
      if(north&&f>=5&&f!==7)spot(id,title,f===6?.256:.366,f===8?4.431:3.882,.014,-.033,ref,77);
      else if(!north&&f===5)spot(id,title,-2.039,3.889,.084,-.022,ref,79);
      else if(!north&&f===6)spot(id,title,-.616,3.834,.047,-.066,ref,75);
      else if(!north&&f===7)spot(id,title,2.315,3.651,.026,-.043,ref,83);
      else spot(id,title,(north?1:-1)*(f===7?4.196:3.196),3.651,(north?.062:-.053),-.017,ref,79);
    }
    if(!news){
      // Suspended centre slats below the white ceiling grid.
      for(let j=-34;j<=34;j++)box(j*.221,h-.131,-8.753,.047,.124,8.527,'#985f3d',wood);
      for(let x of [-6.066,-3.412,-.764,1.878,4.529,7.188])plane(x,h-.202,-8.753,.091,8.271,'#fffef4',lamp,true);
      box(0,h-.063,-8.753,15.312,.032,8.548,'#463c36',soffit)
    }
  })
}
function chineseCase(x,z,w,a=0){
  frame(x,z,a,()=>{
    const c='#673325',deep='#422629';
    solid(0,1.612,0,w,3.224,.364,deep,wood);
    const n=14;
    for(let j=0;j<=n;j++){
      const u=w*(j/n-.5);
      box(u,1.62,.301,j%7?.034:.068,3.24,.272,c,wood)
    }
    for(let j=0;j<=8;j++){
      const y=.058+j*.395;
      for(let i=0;i<n;i++)if(!((j===2||j===3)&&(i===4||i===5||i===8||i===9))&&!(j===6&&(i===6||i===7))){
        box(w*((i+.5)/n-.5),y,.299,w/n,.032,.295,c,wood)
      }
    }
    for(let k of sides){
      const x=k*w*2/n;
      box(x,1.04,.383,w*2/n,1.2,.159,'#482522',wood);
      for(const l of sides){
        box(x+l*w*.063,1.04,.495,.046,1.157,.068,'#995a3e',wood);
        box(x,1.04+l*.556,.495,w*.13,.042,.067,'#995a3e',wood);
        box(x+l*w*.028,1.04,.491,.021,.851,.056,'#91563b',wood);
        for(const v of sides){
          box(x+l*w*.026,1.04+v*.319,.493,.217,.024,.069,'#9d5f48',wood);
          box(x+l*w*.035,1.04+v*.315,.493,.021,.23,.068,'#97634b',wood)
        }
      }
    }
    block(0,.361,w,.263)
  })
}
// The gallery ceiling is continuous over the centre aisle. At both sides
// parallel wood baffles sweep out toward the corners around the rear piers.
function galleryCeiling(h){
  const hw=6.783,d=10.05,side=3.36;
  box(0,h+.104,0,hw*2,.163,d*2,'#282731');
  for(let j=-6;j<=6;j++)box(0,h+.009,1.528*j,hw*2,.029,.039,'#4a4e52',metal);
  for(let i=-19;i<=19;i++)box(i*.172,h-.032,0,.039,.116,d*2,'#916447',wood);
  for(let k of sides){
    for(let i=0;i<20;i++){
      const u=i/19,dx=side+.098+u*(hw-side-.118);
      const p=t=>[k*(dx+.723*Math.sin(u*PI)*Math.sin(.434*t)),t];
      for(let j=0;j<18;j++){
         const [x,z]=p(-d+j*2*d/18),[x2,z2]=p(-d+(j+1)*2*d/18);
         box((x+x2)/2,h-.039-u*.047,(z+z2)/2,.037,.128,Math.hypot(x2-x,z2-z)+.009,
             i%5===3?'#a47852':'#946747',wood,Math.atan2(x2-x,z2-z))
      }
    }
    for(let u of [.51,1.891,3.254,4.668,6.025]){
      for(let j=-3;j<=3;j++){
        let v=2.853*j,du=u>side?.723*Math.sin(PI*(u-side)/(hw-side)):0;
        const x=k*(u+du*Math.sin(.434*v)),a=Math.atan(.434*k*du*Math.cos(.434*v));
        instance('strip',x,h-(u>side?.166:.109),v,a,()=>{
          box(0,0,0,.149,.062,1.709,'#bdbdbd',metal);
          plane(0,-.032,0,.103,1.664,'#fffef6',lamp,true)
        })
      }
    }
  }
}
function classical(f,s){
  const painted=s>0,title=painted?'山科画苑':'山科书院';
  room(f,title);
  frame(s*24.001,-1.5,painted?PI:0,()=>{
    const h=clear(f);
    plane(0,.014,0,13.754,25.34,'#c9c6c4',vinyl);
    zone(title,0,0,13.557,23.58);mark(title,.242,-3.643);
    galleryCeiling(h);
    // Hardwood niches frame an open central bay. A gap by each rear pier
    // allows circulation between the open atrium side and the far aisle.
    const rear=painted?-6.813:-8.271;
    chineseCase(.029,rear,painted?8.398:7.35);
    for(const k of sides){
      const x=k*(painted?4.663:4.141);
      pier(x,rear+.563,h,painted?1.038:.854,1.005);
      box(x,1.512,rear+1.075,.662,.84,.031,alum,metal);
      print('fire-case',x,1.512,rear+1.094,.497,.684);
      chineseCase(k*6.402,.564,painted?7.996:9.239,k<0?H:-H);
      if(!painted){
        for(let j=0;j<3;j++)chair(k*5.149,-2.564+j*1.94,-k*H,'#693320','chinese');
        table(k*4.163,2.793,H,'classic',2);
        poster(k*1.431,1.684,9.528,1.076,1.891,'scroll'+(k+1),PI,true)
      }else{
        if(k<0)table(k*4.219,1.914,H,'classic',2);
        for(let j=0;j<2;j++)chair(k*3.962,4.055+j*.911,-k*H,'#743124','chinese')
      }
    }
    beam(-3.184,9.649,3.185,9.649,h,milk,.16);
    if(painted){
      // Low tea table with two curved back chairs, side table near the pier.
      for(let j=0;j<2;j++){
        chair(-4.172,-3.879+j*.831,H,'#64332a','chinese');
        chair(.283+j*.743,-1.477,0,'#653930','chinese')
      }
      tea(-3.478,-3.484,.551,1.707,.644);
      tea(.681,-.792,1.272,.491,.516);
      for(let j=0;j<3;j++)box(.666,.524+j*.018,-.791,.291,.018,.207,['#eee6d8','#647b8e','#b6c8d4'][j],flat,j*.09)
    }else{
      // Long calligraphy table, seats tucked on the cabinet side.
      tea(0,-.909,5.143,1.347,.827);
      for(let i=-2;i<=2;i++)chair(i*.937,-1.932,PI,'#743728','chinese');
      for(let j=0;j<3;j++){
        box(.891*j-.974,.83,-.906,.678,.005,.388,'#edddbd',flat,.042*j);
        pipe([.891*j-.822,.847,-1.103],[.891*j-.668,.847,-.805],.009,walnut,wood)
      }
      for(let j of sides)tea(j*4.057,-6.912,1.305,.471,.733);
      solid(-3.631,.516,4.505,.981,1.01,.534,'#d4d3cc');
      box(-3.631,1.05,4.505,1.011,.071,.552,'#bf936d',wood)
    }
    const z=painted?-2.283:-5.168;
    box(0,2.952,z,2.427,.579,.092,'#7f3929',wood);
    print(painted?'painting':'academy',0,2.953,z+.052,2.343,.549);
    for(const k of sides)pipe([k*.97,3.209,z],[k*.97,h,z],.009,iron);
    if(painted)spot('paint',title,-2.274,1.272,.121,.022,refs[4][1],70);
    else spot('academy',title,.16,7.305,.014,-.066,refs[4][3],71)
  })
}
function tea(x,z,w,d,h){
  frame(x,z,0,()=>{
    block(0,0,w,d);
    box(0,h-.038,0,w,.076,d,'#733e30',wood);
    box(0,h-.089,0,w-.049,.036,d-.055,'#5b281c',wood);
    for(let i of sides){
      for(let j of sides){
        box(i*(w*.5-.072),h*.5,j*(d*.5-.072),.081,h,.079,'#582420',wood);
        box(i*(w*.5-.072),.041,j*(d*.5-.072),.091,.084,.089,'#49231e',wood)
      }
      box(i*(w*.5-.072),.153,0,.045,.061,d-.105,'#622920',wood)
    }
    if(w>3)for(let s of sides)box(0,h*.5,s*(d*.5-.072),.081,h,.079,'#592322',wood);
  })
}
function sideRoom(f,s){
  const code=s>0?1:3,h=clear(f),is8=f===8;
  const title=s>0?(is8?'东阅览区':'东借阅区'):'西借阅区';
  room(f,title);
  frame(s*25.626,-1.5,s>0?PI:0,()=>{
    ceiling(-5.414,-10.05,5.376,10.05,h,is8?'louvers':'slats',is8?2.13:2.78,is8);
    plane(0,.011,0,10.394,26.489,'#cbc9c6',vinyl);
    zone(title,0,0,10.52,22.789);mark(title,-.936,1.234);
    if(s<0){
      glassWall(5.204,-8.32,5.204,8.373,h,12);
      for(let q of sides)if(f!==6||q<0)sofa(4.681,q*4.254,-H,'#706656')
    }else{
      for(let i of sides)glassWall(5.204,i*3.123,5.204,i*8.304,h,4)
    }
    if(!is8){
      for(let i=0;i<5;i++){
        const x=(i-2.5)*1.417;
        if(f!==6||s>0||i!==4)stack(x,4.649,8,H,i+f);
        stack(x,-4.35,8,H,2*i+f);
      }
      // Asymmetric placement lets the view down the stacks read through.
      const u=s>0?(f===5?-.771:.719):(f===6?-.689:.702);
      if(!(f===7&&s>0)){
        const pos=s>0?(f===5?8.697:8.948):f===6?8.663:f===5?8.777:8.612;
        standing(f,s>0?'东阅读区':'西阅读区',f*100+code+1,u,pos,-.041*u,.861)
      }
      if(f===7&&s<0){
        for(const [x,z,c] of [[-1.715,7.677,'#578489'],[-1.909,7.241,'#616976'],[-.265,7.832,'#e4c867']]){
          frame(x,z,.113,()=>{
            box(0,.019,0,.234,.037,.313,c,flat);
            box(0,.042,0,.213,.011,.302,'#faf5e0');
            box(.001,.053,-.069,.164,.014,.093,'#bd5c40')
          })
        }
      }
      if(f===6&&s<0){
        // Lift surround and stainless centre-opening leaves, visible from
        // the 604 aisle. This closed alcove has no through-navigation.
        frame(3.917,5.377,-H,()=>{
          beam(-2.753,0,2.754,0,h,'#695950',.147,marble);
          for(const s of sides)beam(s*2.753,0,s*2.753,-1.246,h,'#9a8473',.123,marble);
          for(let j=0;j<9;j++)box(0,2.728+j*.094,.091,5.499,.006,.011,'#b19881',metal);
          for(let i of sides)for(let j=0;j<18;j++)box(i*1.739,.098+.146*j,.074,.642,.006,.012,'#988b79',metal);
          mapBoard(6,-1.972,.146);
          for(let s of sides){
             box(s*1.35,1.317,.182,.357,2.661,.268,'#72645c',marble);
             box(s*1.098,1.253,.171,.114,2.507,.178,'#373435',metal);
             box(s*.531,1.248,.104,1.045,2.489,.068,s===1?'#899197':'#989e9c',metal);
             for(let j=1;j<8;j++)box(s*.53,.044+.318*j,.142,1.017,.007,.009,'#abb2b6',metal);
             box(s*.016,1.231,.149,.017,2.459,.017,'#383b45',metal)
          }
          box(0,2.594,.164,2.314,.205,.202,'#615956',metal);
          box(0,2.604,.275,.557,.165,.039,'#262539');
          label('6F',0,2.608,.301,.318,.124,0,'#1f2940','#b9d5f3');
          box(0,.026,.237,2.311,.042,.358,iron,metal);
          box(-1.728,1.27,.128,.146,.421,.061,'#9fa4a5',metal);
          for(let i of [-1,1])pipe([-1.728,1.276+i*.091,.16],[-1.728,1.276+i*.091,.194],.037,'#416d8a',metal,12)
        })
      }
      for(let x of [-2.896,.004,3.116])table(x,-11.889,0,f===7?'green':'study');
      spot(s>0?'e'+f:'w'+f,title,s<0&&f===6?.143:-.004,10.755,s<0&&f===6?.047:0,-.193,refs[f][code],70)
    }else{
      for(let j=0;j<4;j++){
        stack(.091,6.161-j*4.164,2,0,j,'open');
        table(s<0?-3.028:-3.16,(s<0?6.187:5.452)-j*3.567,0,'green');
        if(s<0||j<1||j>2)table(2.827,6.47-j*4.223,0,'green',2)
      }
      // Blind cords, weights and shaded crossbar along the window desks.
      for(let i=0;i<9;i++){
        let z=-9.412+i*2.313;
        pipe([-5.033,2.83,z],[-5.033,1.563,z],.006,'#77716c',metal,5);
        box(-5.029,1.566,z,.024,.038,.021,'#736958',metal);
        label('SDUST',-5.017,1.986,z-.223,.166,.087,H,'#e8e3d8','#48638a')
      }
      pier(-1.61,-(s>0?1:-1)*10.87,h,1.061,1.032);
      if(s>0)spot('e8',title,-1.631,8.967,.055,-.102,refs[f][code],73);
      else spot('w8',title,-1.63,-9.001,PI+.029,-.113,refs[f][code],73)
    }
    pier(-4.24,11.121,h,.888);
    mapBoard(f,-4.235,11.612)
  })
}
export function readingRooms(){
  for(let f=4;f<=8;f++)for(let s of sides){
    mainRoom(f,s);if(f===4)classical(f,s);else sideRoom(f,s);
  }
}
