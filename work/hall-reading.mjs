import {seatPoint} from './hall-kit.mjs';
import {pad as timberSeat} from './hall-soft.mjs';
// Public reading areas, as seen from the north, east, south and west stops
// of the SDUST virtual tour. Numbers 01/02/03/04 follow the visible rollups.
import {periodicalRoom} from './hall-periodicals.mjs';
import {flanks,readingField} from './hall-bays.mjs';
import {coreN,coreS,portalFor} from './hall-section.js';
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
  const north=s<0,h=clear(f),news=f===8&&!north,i=north?0:2,ref=refs[f][i],title=news?'外文图书借阅室':(north?'北':'南')+'借阅区';
  const colour=f<=5?'#f18e7c':f===6?'#eddd99':'#c2d996';
  room(f,title);
  frame(0,portalFor(s),north?0:PI,()=>{
    const id=(north?'n':'s')+f;
    const inner=north?coreN-portalFor(s):portalFor(s)-coreS;
    const back=north?22.34+portalFor(s):20.53-portalFor(s);
    const depth=north?17.87:16.69;
    const seam=inner+(f===4||f===7?1.18:.972);
    plane(0,.012,(seam-back)*.5,32.86,back+seam,'#cecdcb',vinyl);
    plane(0,.012,-(depth+back)*.5,61.65,depth-back,'#cecdcb',vinyl);
    zone(title,0,(inner-back)*.5,32.98,back+inner);
    zone(title,0,-(depth+back)*.5,61.65,depth-back);mark(title,0,-7.05);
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
      frame(1.249,.227,1.458,()=>{
        standing(f,'北阅读区',401,0,0,0,1.232,1.911)
      })
    }else if(north&&[5,6,8].includes(f)){
      for(const k of f===8?[-1,1]:[f===6?-1:1])
        standing(f,'北阅读区',f*100+1,k*1.174,.181,k*1.487)
    }else if(!(f===7&&!north)){
      const pos=north?[1.572,.211,.056]:f===6?[.119,1.511,.007]:[f===4?-1.286:-1.361,f===4?.369:.186,-.022];
      standing(f,news?title:(north?'北':'南')+'阅读区',f*100+i+1,...pos,north?.778:f===4?.889:.818);
    }
    const ext=f===4?.634:f===7&&!north?1.006:!news&&(f===5||f===6||f===8)?1.191:0;
    for(const k of sides){
      solid(k*(6.623+ext),h*.5,0,2.342,h,.438,colour);
      box(k*(5.426+ext),h*.47,.069,.114,h*.94,.662,'#292833','黑镜钢');
      pier(k*(8.405+ext),0,h,1.115);
      // Side glazing sits on the line of the lift vestibules. The
      // black reading-room portal is set back from that line. A short
      // perpendicular mullioned return joins the pier to the glass.
      const jamb=k*(8.99+ext);
      glassWall(jamb,0,jamb,inner,h,1,true);
      glassWall(jamb,inner,k*16.51,inner,h,5,true);
      if(f===7&&north){
        poster(k*(7.235+ext),1.657,.258,.794,1.176,'yellowIndex');
      }else{
        poster(k*(7.201+ext),1.582,.249,.621,1.097,'poster'+(f+i)%6);
      }
      if(f===7&&north){
        box(k*(6.143+ext),2.07,.269,1.075,.612,.098,'#4a3930',wood);
        box(k*(6.143+ext),2.07,.314,1.047,.589,.021,'#eee5d9',metal);
        quad(k*(6.143+ext),2.07,.328,1.018,.547,'#181624','黑镜钢')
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
    const reveal='#12111e',height=f===4?2.871:north&&f===7?2.831:3.08;
    const thickness=f===4?.729:1.366,faceZ=.564,midZ=faceZ-thickness/2;
    const lip=f===4?.223:north&&f===7?.194:.051,top=h-height-lip;
    box(0,height+lip+top/2,midZ,10.934+2*ext,top,thickness,'#ebe7e7',soffit);
    box(0,height+lip/2,midZ,10.953+2*ext,lip,thickness+.005,reveal,'黑镜钢');
    box(0,height+.015,faceZ+.006,10.93+2*ext,.009,.009,'#8b8884',metal);
    for(let k of sides){
      const x=k*(5.345+ext);
      solid(x,height/2,midZ,.204,height,thickness,reveal,'黑镜钢');
      box(x,height/2,faceZ,.202,height,.012,'#16151e','黑镜钢');
      box(k*(5.247+ext),height/2,.553,.009,height-.024,.024,'#77787c',metal);
      box(k*(5.234+ext),.052,midZ,.02,.091,thickness-.009,'#252631','黑镜钢');
      for(let z of [faceZ-thickness+.041,.505])box(k*(5.24+ext),height/2,z,.011,height-.022,.008,'#282535',metal);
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
    readingField(f,s,h,trolley);
    // The guide positions belong to the gallery, on the atrium side of
    // the black portal. The centre post is offset in the two south views.
    const [u,v]=(north?[[3.59,-12.318],[.343,-11.821],[.488,-12.031],[4.649,-12.396],[.461,-11.577]]:
      [[2.457,9.464],[1.212,10.086],[.716,9.968],[-1.776,9.768]])[f-4]||[];
    if(!news)spot(id,title,-s*u,Math.abs(v-portalFor(s)),f===4&&north?-.096:0,f===6&&!north?-.119:-.082,ref,f===4&&north?98:f===6&&!north?96:86);
    else spot('foreign',title,3.09,2.87,-.02,-.061,'',73);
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
    seatPoint('木长椅',.32,0);
    if(!book)seatPoint('木长椅',-.32,0);
    instance('bench:gallery',0,0,0,0,()=>{
      timberSeat(0,.423,0,1.52,.06,.456,'#73382d',{r:.023,edge:.008,n:2,mat:rose,loft:0,welt:false});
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
  const hw=9.51,d=5.621,side=3.36;
  box(0,h-.005,0,hw*2,.094,d*2,'#363035');
  for(let j=-3;j<=3;j++)box(0,h+.009,1.528*j,hw*2,.029,.039,'#4a4e52',metal);
  for(let i=-19;i<=19;i++)box(i*.172,h-.105,0,.025,.072,d*2,'#996f4d',wood);
  for(let k of sides){
    for(let i=0;i<35;i++){
      const u=i/34,dx=side+.098+u*(hw-side-.118);
      const p=t=>[k*(dx+.723*Math.sin(u*PI)*Math.sin(.50*t)),t];
      for(let j=0;j<18;j++){
         const [x,z]=p(-d+j*2*d/18),[x2,z2]=p(-d+(j+1)*2*d/18);
         box((x+x2)/2,h-.109-u*.061,(z+z2)/2,.027,.076,Math.hypot(x2-x,z2-z)+.009,
             i%5===3?'#a47852':'#946747',wood,Math.atan2(x2-x,z2-z))
      }
    }
    for(let u of [.51,1.891,3.206,4.134,5.315,6.612,7.917,8.925]){
      for(let j=-2;j<=2;j++){
        let v=2.295*j,du=u>side?.723*Math.sin(PI*(u-side)/(hw-side)):0;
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
  frame(s*23.845,-1.072,-s*H,()=>{
    const h=clear(f);
    plane(0,.014,-.775,19.198,12.089,'#c9c6c4',vinyl);
    zone(title,0,-.396,19.158,10.145);mark(title,.242,-.315);
    frame(0,-1.149,0,()=>galleryCeiling(h));
    // Hardwood niches frame an open central bay. A gap by each rear pier
    // allows circulation between the open atrium side and the far aisle.
    const rear=painted?-3.288:-3.054;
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
      chineseCase(k*7.944,.428,5.105,k<0?H:-H,true);
      if(!painted){
        for(let j=0;j<3;j++){
          timberBench(k*6.534,-1.053+j*1.985,k*H);
          tea(k*5.853,-1.047+j*1.985,.466,1.593,.516);
        }
        poster(k*1.431,1.684,-3.401,1.076,1.891,'scroll'+(k+1),PI,true)
      }else{
        if(k<0)table(k*5.953,2.528,H,'classic',2);
        for(let j=0;j<2;j++)chair(k*3.962,2.461+j*.911,-k*H,'#743124','chinese')
      }
    }
    // Beyond the central screen the two end passages join the outer
    // aisle. The tall return shelving is visible from the side, too.
    for(let k of sides){
      chineseCase(k*4.84,-6.744,7.52,0,true);
      timberBench(k*3.293,-5.194,0);
    }
    if(painted){
      // Paired benches and narrow long tables sit beside the left pier.
      timberBench(-4.277,-.793,-H,'red');
      tea(-4.897,-.801,.47,1.806,.536);
      chair(-3.252,-1.943,-H,'#653329','chinese');
      tea(-3.75,-1.986,.337,.869,.462);
      timberBench(.247,.257,H,'blue');
      tea(-.341,.434,.444,1.493,.577);
      inscriptionBarrier('院 畫 科 山',-5.648,-1.973);
      rearLanding(-6.003,-4.343);
    }else{
      // Two coplanar writing tops on rectangular feet with three fine
      // uprights in each return. Four bentwood chairs face the entrance.
      tea(0,1.518,4.597,1.247,.816);
      for(let i of [-1.421,-.474,.474,1.421])chair(i,.516,PI,'#743728','chinese');
      for(let k of sides)tea(k*4.151,-1.541,.833,.498,.55);
      inscriptionBarrier('院 書 科 山',-2.225,4.135);
      rearLanding(-5.775,-4.58);
    }
    const z=painted?-.728:-1.8;
    box(0,2.952,z,2.427,.579,.092,'#7f3929',wood);
    print(painted?'painting':'academy',0,2.953,z+.052,2.343,.549);
    for(const k of sides)pipe([k*.97,3.209,z],[k*.97,h,z],.009,iron);
    if(painted)spot('paint',title,-1.536,1.441,-.047,-.06,refs[4][1],87);
    else spot('academy',title,.12,5.584,.003,-.061,refs[4][3],84)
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
export function readingRooms(){
  for(let f=4;f<=8;f++)for(let s of sides){
    mainRoom(f,s);if(f===8&&s>0)periodicalRoom();
    if(f===4)classical(f,s);else flanks(f,s,refs);
  }
}
