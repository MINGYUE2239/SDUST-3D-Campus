// Public reading areas, as seen from the north, east, south and west stops
// of the SDUST virtual tour. Numbers 01/02/03/04 follow the visible rollups.
import {periodicalRoom,stackPier} from './hall-periodicals.mjs';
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
  const north=s<0,h=clear(f),news=f===8&&!north,i=north?0:2,ref=refs[f][i],title=news?'南侧阅览区':(north?'北':'南')+'借阅区';
  const colour=f<=5?'#f18e7c':f===6?'#eddd99':'#c2d996';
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
      box(k*(5.426+ext),h*.47,.069,.114,h*.94,.662,'#292833','黑镜钢');
      pier(k*(8.405+ext),0,h,1.115);
      glassWall(k*(8.99+ext),0,k*22.98,0,h,10,true);
      beam(k*22.98,0,k*30.98,0,h,milk);
      if(f===7&&north){
        poster(k*(7.235+ext),1.657,.258,.794,1.176,'yellowIndex');
      }else{
        poster(k*(7.201+ext),1.582,.249,.621,1.097,'poster'+(f+i)%6);
      }
      if(f===7&&north){
        box(k*(6.04+ext),2.07,.269,.949,.612,.098,'#4a3930',wood);
        box(k*(6.04+ext),2.07,.314,.921,.589,.021,'#eee5d9',metal);
        quad(k*(6.04+ext),2.07,.328,.885,.547,'#181624','黑镜钢')
      }else{
        box(k*(6.18+ext),1.965,.278,1.173,.681,.079,'#392c30',metal);
        box(k*(6.18+ext),1.965,.321,1.122,.633,.015,'#e1ccc2',metal);
        print('direction',k*(6.18+ext),1.966,.333,1.037,.575)
      }
      for(let j=0;j<2;j++){
        const x=k*(7.04+ext+j*.211);
        cylinder(x,.28,.48,.084,.552,'#c72f2e',10);
        box(x,.599,.48,.044,.084,.046,iron);
        box(x+.025,.644,.48,.163,.021,.055,black);
        block(x,.48,.172,.172)
      }
    }
    // A very narrow polished lip at the face, with the dark surface
    // continuing horizontally behind it. The old stacked dark boxes
    // made this look like a heavy charcoal lintel in head-on views.
    const reveal='#12111e',height=3.08,top=h-height;
    box(0,height+top/2+.012,-.128,10.934+2*ext,top-.024,1.361,'#ebe7e7',soffit);
    box(0,height-.013,-.121,10.953+2*ext,.051,1.377,reveal,'黑镜钢');
    for(let k of sides){
      const x=k*(5.345+ext);
      solid(x,1.536,-.119,.204,3.072,1.366,reveal,'黑镜钢');
      box(x,1.537,.564,.202,3.074,.012,'#16151e','黑镜钢');
      box(k*(5.247+ext),1.521,.553,.009,3.047,.024,'#77787c',metal);
      box(k*(5.234+ext),.052,-.118,.02,.091,1.357,'#252631','黑镜钢');
      for(let z of [-.754,.505])box(k*(5.24+ext),1.539,z,.011,3.055,.008,'#282535',metal);
    }
    box(0,h-.177,-2.636,15.74,.159,3.773,'#f4f1ec',soffit);
    for(let j=-5;j<=5;j++){
      const x=1.43*j;
      box(x,h-.261,-2.705,.141,.027,1.862,'#c5c5c7',metal);
      plane(x,h-.276,-2.705,.109,1.823,'#fffefb',lamp,true);
      if(j%2===0){
        box(x,h-.268,-4.096,.481,.035,.287,'#d2ccca',metal);
        for(let l=-4;l<=4;l++)box(x,h-.289,-4.096+.029*l,.391,.014,.011,'#585762',metal);
      }else{
        plane(x,h-.268,-4.113,.395,.366,'#fffef7',lamp,true)
      }
    }
    if(news){
      // South wing is not visible behind the 8F camera. Retain the study
      // furniture without assigning a second periodical display here.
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
      // The verified display cases are visible from the north entrance.
    }else{
      // Low reading lamps along the window. Open cross aisles break up long stacks.
      for(let t=-7;t<=(f===8?0:7);t++)table(t*3.916,-14.488,0,f>6?'green':'study');
      for(let s of sides){
        const start=s>0?7.34:7.21;
        for(let l=0;l<13;l++){
          if(f===8&&s>0)continue;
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
        if(f!==8||s<0)pier(s*19.29,-6.983,h,.765);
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
      for(let j=-34;j<=34;j++)for(let k=-4;k<=4;k++){
        const tx=v=>j*.222+Math.sign(j)*Math.sin(Math.max(0,Math.abs(j)-12)/23*PI)*.531*Math.sin(v*.67);
        const x1=tx(k-.5),x2=tx(k+.5);
        box((x1+x2)/2,h-.187,-8.753+.946*k,.046,.133,Math.hypot(.949,x2-x1),'#9c694b',wood,Math.atan2(x2-x1,.946))
      }
      for(let x of [-6.066,-3.412,-.764,1.878,4.529,7.188])for(let k=-2;k<=2;k++)plane(x,h-.269,-8.753+1.669*k,.113,1.274,'#fffef4',lamp,true);
      box(0,h-.107,-8.753,15.312,.032,8.548,'#302a27')
    }
  })
}
// Proportions and broken grid from the head-on view of the 4F art room.
// Sixteen columns over eight levels. The two insets interrupt three rows.
const rose='红木漆';
function chineseCase(x,z,w,a=0,side=false,display=false){
  frame(x,z,a,()=>{
    const h=side?2.216:3.244;
    block(0,.133,w,.647);
    instance('hongmu:'+[w,h,display].join('-'),0,0,0,0,()=>{
      const c='#724130',edge='#854732',tone='#4c2523';
      const xj=k=>w*(k/16-.5),yi=j=>h-.018-j*(h-.098)/8;
      box(0,h*.5,-.01,w,h,.349,tone,rose);
      box(0,.044,.29,w,.084,.291,'#552622',rose);
      // The two halves of the large built-in cupboards mirror each other.
      const ht=(i,l,r,thick=.034)=>{
        box((xj(l)+xj(r))/2,yi(i),.304,xj(r)-xj(l),thick,.287,c,rose);
        box((xj(l)+xj(r))/2,yi(i)-.014,.435,xj(r)-xj(l),.009,.012,edge,rose)
      };
      const vt=(i,t,b,thick=.034)=>{
        box(xj(i),(yi(t)+yi(b))/2,.299,thick,yi(t)-yi(b),.306,c,rose);
        box(xj(i)+.013,(yi(t)+yi(b))/2,.453,.005,yi(t)-yi(b),.006,edge,rose)
      };
      for(const j of [0,1,3,7,8])ht(j,0,16,!j||j===8?.044:.031);
      vt(8,0,8,.071);
      for(const s of sides){
        const v=(i,...t)=>vt(s<0?i:16-i,...t);
        const y=(i,l,r)=>ht(i,s<0?l:16-r,s<0?r:16-l);
        for(let j of [0,2,4])v(j,0,8,j===0?.049:.031);
        v(1,0,2);v(3,0,2);v(3,3,7);
        v(5,0,3);v(5,4,7);v(6,0,4);v(6,7,8);v(7,0,1);v(7,3,8);
        y(2,0,6);y(4,0,7);
        for(let j of [5,6]){y(j,0,3);y(j,4,5);y(j,7,8)}
        const mid=xj(8+s*2),ww=w/8,hh=yi(4)-yi(7),cy=(yi(4)+yi(7))*.5;
        box(mid,cy,.337,ww,hh,.171,'#391b1a',rose);
        for(let k of sides){
          box(mid+k*(ww/2-.028),cy,.453,.061,hh,.079,'#804735',rose);
          box(mid,cy+k*(hh/2-.031),.452,ww,.065,.081,'#864432',rose)
        }
        // Four interlocking key frets around a narrow centre bar.
        for(const d of sides)for(const v of sides){
          const join=([[a,b],...q],tone)=>{
            let line=[a,b];
            for(let next of q){
              const [i,j]=line,[r,t]=next;
              box(mid+d*(i+r)*ww*.5,cy+v*(j+t)*hh*.5,.451,Math.max(.015,Math.abs(r-i)*ww+.009),Math.max(.013,Math.abs(t-j)*hh+.011),.023,tone,rose);
              line=next
            }
          };
          join([[.018,0],[.018,.334],[.088,.334],[.088,.427],[.298,.427],[.298,.345],[.399,.345],[.399,.213],[.289,.213],[.289,.103],[.387,.103],[.387,0]],'#92503b');
          join([[.151,0],[.151,.249],[.218,.249],[.218,.338],[.088,.338],[.088,.106],[.288,.106],[.288,0]],'#854532');
        }
        if(display){
          for(let k=0;k<4;k++){
            const x=xj(s>0?15.08-(k%2)*1.9:1+k*.28),y=yi(7-k)+.024;
            for(let i=0;i<3;i++){
              box(x,y+.019*i,.317,.208+.063*(k%2),.014,.166,['#ddd8c9','#e4cfac','#738597'][i],flat,.04*(i-k))
            }
          }
          if(s>0)for(let k=0;k<3;k++)box(xj(15.15)+.072*k,yi(6)+.149,.291,.059,.296,.184,['#473a36','#534342','#9e5132'][k])
        }
      }
    });
  })
}
function inscriptionBarrier(name,x,z,a=0){
  frame(x,z,a,()=>{
    block(0,0,1.641,.398);
    quad(0,.527,0,1.591,.993,'#ecedf8',pane);
    box(0,.681,0,1.61,.151,.01,'#987658',wood);
    label(name,0,.681,.011,.735,.132,0,'#987658','#fbf2db');
    for(let s of sides){
      box(.799*s,.519,0,.015,1.008,.021,'#afb5bd',metal);
      const p=j=>[.524*Math.cos(PI*j/23),.041+.278*Math.sin(PI*j/23),s*.141];
      for(let j=0;j<23;j++){
        const b=p(j),c=p(j+1);
        face([[0,.03,s*.141],b,c],'#d1d1d6',metal);
        if(s>0)face([b,c,[c[0],c[1],-.141],[b[0],b[1],-.141]],'#adb3bb',metal)
      }
    }
    box(0,1.023,0,1.589,.013,.021,steel,metal);
    box(0,.023,0,1.112,.036,.395,'#e4e4e6',metal);
  })
}
function timberBench(x,z,a,book=false){
  frame(x,z,a,()=>{
    block(0,0,1.537,.527);
    instance('bench:gallery',0,0,0,0,()=>{
      box(0,.423,0,1.52,.06,.456,'#73382d',rose);
      box(0,.384,0,1.496,.028,.433,'#53261b',rose);
      for(let s of sides){
        for(let k of sides)box(.711*s,.339,k*.188,.036,.68,.036,'#693026',rose);
        box(.713*s,.671,0,.044,.041,.411,'#683225',rose);
        box(.714*s,.148,0,.022,.031,.367,'#4f1e18',rose);
        box(0,.145,.184*s,1.443,.032,.026,'#55231a',rose);
        const p=t=>[s*.324,.437+.38*t,.149+.127*t-.044*Math.sin(t*5.)];
        for(let j=0;j<8;j++){
          let r=p(j/8),q=p((j+1)/8);
          face([[r[0]-.076,r[1],r[2]],[r[0]+.076,r[1],r[2]],[q[0]+.076,q[1],q[2]],[q[0]-.076,q[1],q[2]]],'#643329',rose);
        }
        pipe([.325*s,.665,.189],[.325*s,.665,.223],.031,'#baac9c',metal,12);
        const arc=j=>[s*(.437+.269*Math.sin(Math.PI*j/20)),.817-.145*j/10,.19+.089*Math.cos(PI*j/20)];
        for(let j=0;j<10;j++)pipe(arc(j),arc(j+1),.026,'#793829',rose,8)
      }
      pipe([-.444,.817,.279],[.444,.817,.279],.026,'#7a3928',rose,9)
    });
    if(book)for(let j=0;j<3;j++){
      const col=book==='red'?'#ac433b':'#5681b6',yy=.457+j*.024;
      box(-.265,yy,0,.323,.023,.228,'#ded8cb',flat,.031*j);
      box(-.265,yy+.012,0,.325,.004,.229,col,flat,.031*j);
      box(-.265,yy+.015,0,.212,.002,.116,'#eae8d9',flat,.031*j)
    }
  })
}
// A short run of treads and the dark pair of leaves visible beside the
// back wall. Do not invent another public door beyond the visible landing.
function rearLanding(x,z,a=0){
  frame(x,z,a,()=>{
    block(0,.608,1.546,1.928);
    box(0,1.741,-.319,1.545,3.46,.138,'#e6e2dc',marble);
    for(let k of sides){
      box(k*.756,1.738,-.017,.118,3.46,.738,'#dfdcd5',marble);
      box(k*.706,1.524,-.144,.075,2.287,.116,'#40383a',metal);
      box(k*.35,1.529,-.176,.676,2.182,.092,'#5b5353',metal);
      box(k*.409,1.791,-.119,.352,.939,.017,'#444146','黑镜钢');
      box(k*.079,1.443,-.095,.029,.433,.058,'#888b89',metal)
    }
    box(0,2.691,-.113,1.481,.109,.159,'#37343a',metal);
    box(0,.206,.127,1.481,.412,.787,cream,marble);
    for(let i=0;i<3;i++){
      box(0,.069*(3-i),.637+.294*i,1.462,.139*(3-i),.317,'#d6cebd',marble);
      box(0,.14*(3-i),.773+.294*i,1.464,.015,.037,'#a49987',metal);
    }
    for(let s of sides){
      const u=s*.696;
      pipe([u,1.374,.266],[u,.947,1.491],.032,steel,metal,10);
      pipe([u,.698,.266],[u,.277,1.491],.017,steel,metal,8);
      for(let j=0;j<=6;j++){
        const y=.421*(1-j/6),z=.266+1.225*j/6;
        pipe([u,y+(j%6?.265:0),z],[u,y+.934,z],j%6?.012:.026,steel,metal,7)
      }
    }
  })
}
// The gallery ceiling is continuous over the centre aisle. At both sides
// parallel wood baffles sweep out toward the corners around the rear piers.
function galleryCeiling(h){
  const hw=6.783,d=10.05,side=3.36;
  box(0,h-.005,0,hw*2,.094,d*2,'#363035');
  for(let j=-6;j<=6;j++)box(0,h+.009,1.528*j,hw*2,.029,.039,'#4a4e52',metal);
  for(let i=-19;i<=19;i++)box(i*.172,h-.105,0,.025,.072,d*2,'#996f4d',wood);
  for(let k of sides){
    for(let i=0;i<20;i++){
      const u=i/19,dx=side+.098+u*(hw-side-.118);
      const p=t=>[k*(dx+.723*Math.sin(u*PI)*Math.sin(.50*t)),t];
      for(let j=0;j<18;j++){
         const [x,z]=p(-d+j*2*d/18),[x2,z2]=p(-d+(j+1)*2*d/18);
         box((x+x2)/2,h-.109-u*.061,(z+z2)/2,.027,.076,Math.hypot(x2-x,z2-z)+.009,
             i%5===3?'#a47852':'#946747',wood,Math.atan2(x2-x,z2-z))
      }
    }
    for(let u of [.51,1.891,3.206,4.064,5.138,6.211]){
      for(let j=-3;j<=3;j++){
        let v=2.853*j,du=u>side?.723*Math.sin(PI*(u-side)/(hw-side)):0;
        const x=k*(u+du*Math.sin(.50*v)),a=Math.atan(.50*k*du*Math.cos(.50*v));
        instance('strip:gallery',x,h-(u>side?.216:.175),v,a,()=>{
          box(0,0,0,.134,.039,1.741,'#bdbdbd',metal);
          plane(0,-.021,0,.117,1.704,'#fffef6',lamp,true)
        })
      }
    }
  }
}
function classical(f,s){
  const painted=s>0,title=painted?'山科画院':'山科书院';
  room(f,title);
  frame(s*24.001,-1.5,painted?PI:0,()=>{
    const h=clear(f);
    plane(0,.014,0,13.754,25.34,'#c9c6c4',vinyl);
    zone(title,0,0,13.557,23.58);mark(title,.242,-3.643);
    galleryCeiling(h);
    // Hardwood niches frame an open central bay. A gap by each rear pier
    // allows circulation between the open atrium side and the far aisle.
    const rear=painted?-6.813:-8.271;
    chineseCase(.029,rear,painted?8.195:7.35,0,false,!painted);
    for(const k of sides){
      const x=k*(painted?4.663:4.141);
      pier(x,rear+.563,h,painted?1.038:.854,1.005);
      box(x,1.512,rear+1.075,painted?.812:.8,1.097,.033,'#e6dcd4',metal);
      print('fire-case',x,1.512,rear+1.095,.456,.611);
      for(let t of sides){
        for(let j=-8;j<=8;j++)box(x+t*.364,1.509+j*.061,rear+1.095,.037,.027,.009,'#ba3c3c',flat);
        for(let j=-6;j<=6;j++)box(x+j*.061,1.509+t*.512,rear+1.095,.029,.038,.009,'#ba3c3c',flat);
      }
      chineseCase(k*6.597,painted?.086:1.277,painted?8.853:9.239,k<0?H:-H,true);
      if(!painted){
        for(let j=0;j<3;j++){
          timberBench(k*5.697,-2.362+j*2.241,k*H);
          tea(k*5.015,-2.357+j*2.241,.466,1.593,.516);
        }
        poster(k*1.431,1.684,9.528,1.076,1.891,'scroll'+(k+1),PI,true)
      }else{
        if(k<0)table(k*4.219,1.914,H,'classic',2);
        for(let j=0;j<2;j++)chair(k*3.962,4.055+j*.911,-k*H,'#743124','chinese')
      }
    }
    beam(-3.184,9.649,3.185,9.649,h,milk,.16);
    if(painted){
      // Paired benches and narrow long tables sit beside the left pier.
      timberBench(-4.03,-3.411,-H,'red');
      tea(-4.636,-3.431,.47,1.806,.536);
      chair(-3.22,-4.943,-H,'#653329','chinese');
      tea(-3.687,-4.982,.337,.869,.462);
      timberBench(.04,-1.294,H,'blue');
      tea(-.545,-.767,.444,1.493,.577);
      inscriptionBarrier('院 畫 科 山',-5.693,-5.081);
      rearLanding(-5.992,-7.762);
    }else{
      // Two coplanar writing tops on rectangular feet with three fine
      // uprights in each return. Four bentwood chairs face the entrance.
      tea(0,-.909,5.143,1.347,.827);
      for(let i of [-1.421,-.474,.474,1.421])chair(i,-2.239,PI,'#743728','chinese');
      for(let k of sides)tea(k*4.151,-6.803,.833,.498,.55);
      inscriptionBarrier('院 書 科 山',-2.225,4.895);
      rearLanding(-5.775,-8.914);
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
    if(w>3){
      for(let s of sides){
        box(s*w*.25,h-.044,0,w*.5-.009,.088,d,'#583027',rose);
        box(s*w*.25,h-.079,0,w*.5-.014,.024,d+.009,'#50231f',rose)
      }
      for(let i of [-1,0,1]){
        const u=i*(w/2-.068);
        for(let j=-2;j<=2;j++)box(u,h*.5,j*(d*.25-.032),i===0?.127:(Math.abs(j)===2?.068:.03),h-.039,Math.abs(j)===2?.061:.032,'#4e241b',rose);
        box(u,.029,0,i===0?.127:.071,.058,d-.066,'#3b1f1d',rose)
      }
      return
    }
    box(0,h-.038,0,w,.076,d,'#663021',rose);
    box(0,h-.089,0,w-.049,.036,d-.055,'#5b281c',rose);
    for(let i of sides){
      for(let j of sides){
        box(i*(w*.5-.072),h*.5,j*(d*.5-.072),.081,h,.079,'#582420',wood);
        box(i*(w*.5-.072),.041,j*(d*.5-.072),.091,.084,.089,'#49231e',wood)
      }
      box(i*(w*.5-.072),.153,0,.045,.061,d-.105,'#622920',wood)
    }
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
        const profile=s<0&&f===6?['','science','vacantR','vacantL',''][i]:
          s>0&&f===5?['','buff','white','white','buff'][i]:
          s<0&&f===7?['','azure','azure','','white'][i]:
          s>0&&f===7?['','azure','azure','white','white'][i]:'';
        if(f!==6||s>0||i!==4)stack(x,4.649,8,H,i+f,'standard',profile);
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
        frame(3.767,5.191,-H,()=>{
          const stone='深啡洞石';
          beam(-3.567,0,3.51,0,h,'#e5dfd9',.147);
          for(const s of sides)beam(s<0?-3.567:3.51,0,s<0?-3.567:3.51,-1.44,h,'#e9e7e4',.123);
          box(0,2.941,.138,3.968,.821,.237,'#6b5f5c',stone);
          for(let j=0;j<6;j++)box(0,2.561+j*.153,.258,3.966,.007,.006,'#544846',metal);
          mapBoard(6,-2.448,.126);
          for(let s of sides){
             box(s*1.57,1.272,.155,.807,2.562,.279,'#716460',stone);
             box(s*1.179,1.246,.242,.078,2.493,.322,'#544847',stone);
             box(s*1.109,1.215,.176,.072,2.421,.196,'#332d30',metal);
             box(s*.531,1.213,.119,1.052,2.418,.081,s===1?'#97908b':'#827c77','电梯门钢');
             box(s*.009,1.218,.164,.011,2.414,.009,'#383438',metal);
             box(s*1.634,1.652,.239,.414,3.302,.311,'#6a5d59',stone);
             box(s*1.843,1.657,.312,.021,3.289,.189,'#867975',stone);
             for(let j=1;j<=8;j++)box(s*1.632,j*.413,.396,.406,.005,.015,'#514945',stone);
          }
          box(0,2.489,.186,2.294,.127,.241,'#393133',metal);
          box(0,2.492,.319,.587,.101,.025,'#29263b');
          label('6F',0,2.492,.336,.231,.082,0,'#1b253e','#c9dcfd');
          box(0,.017,.265,2.311,.032,.358,iron,metal);
          box(-1.318,1.269,.316,.138,.419,.061,'#919194',metal);
          for(let i of [-1,1])pipe([-1.318,1.276+i*.091,.355],[-1.318,1.276+i*.091,.376],.033,'#416d8a',metal,12);
          block(0,.236,3.971,.387);
        })
      }
      for(let x of [-2.896,.004,3.116])table(x,-11.889,0,f===7?'green':'study');
      spot(s>0?'e'+f:'w'+f,title,s<0&&f===6?.143:-.004,10.755,s<0&&f===6?.047:0,-.193,refs[f][code],70)
    }else{
      for(let j=0;j<4;j++){
        stack(.091,6.161-j*4.164,2,0,j,'open');
        table(s<0?-3.444:-3.576,(s<0?6.187:5.452)-j*3.567,0,'green',4);
        if(s<0&&!j)for(let k=0;k<5;k++){
          box(-3.727,.783+k*.024,5.866,.276,.022,.193,'#f1e4ca',flat,.063*k);
          box(-3.727,.795+k*.024,5.866,.283,.005,.196,['#9f4835','#4c63a6','#e1daaa','#bfb77c','#3b6e98'][k],flat,.063*k)
        }
        if(s<0||j<1||j>2)table(2.827,6.47-j*4.223,0,'green',2)
      }
      // The roller shades and woven emblems are part of the window bay.
      stackPier(-1.871,-(s>0?1:-1)*10.89,h);
      if(s>0)spot('e8',title,-1.631,8.967,.055,-.102,refs[f][code],73);
      else spot('w8',title,-1.63,-9.001,PI+.029,-.113,refs[f][code],73)
    }
    pier(-4.24,11.121,h,.888);
    mapBoard(f,-4.235,11.612)
  })
}
export function readingRooms(){
  for(let f=4;f<=8;f++)for(let s of sides){
    mainRoom(f,s);if(f===8&&s>0)periodicalRoom();
    if(f===4)classical(f,s);else sideRoom(f,s);
  }
}
