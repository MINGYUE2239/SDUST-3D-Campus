// Two photographs of a shared door must describe the same piece of
// geometry. The brass ovals on the tour identify the pairs 203/204,
// 206/207 and 209/210. Distances between the groups are still estimates.
import {PI,H,sides,room,frame,box,solid,block,plane,quad,pipe,face,cylinder,instance,mark,zone,spot,
  cream,milk,black,iron,steel,alum,oak,blue,red,onyx,white,pane,lamp,metal,wood,tile,vinyl,textile,
  flat,soffit,marble,boards,print,label} from './hall-kit.mjs';
import {beam,clear} from './hall-shell.mjs';
import {pin,linear,airslot} from './hall-ceilings.mjs';
import {chair,table,stack,sofa,rounded,shrub,screen,poster} from './hall-furniture.mjs';
import {panelPhoto} from './hall-exhibits.mjs';
import {art} from './hall-prints.mjs';
const h=clear(2),tau=2*PI,walnut='#824928',timber='#b87840';
const numbers={
  203:[1.304,'虚拟演播厅'],204:[1.327,'视听空间'],206:[1.359,'头脑风暴室'],
  207:[.847,'会议室'],209:[1.337,'悦享空间'],210:[.858,'微课堂']
};
export const suites={
  // Existing annex limits the outer desk line. Keep each pair of doors
  // and its side return together when fitting the westernmost bays.
  studio:[-42.29,-5.901,-H,-9.157],cinema:[-42.29,-5.901,-H,0],
  brain:[-49.634,27.086,PI,0],meeting:[-49.634,27.086,PI,1.685],
  share:[-59.513,23.665,H,0],micro:[-59.513,23.665,H,3.18]
};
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

function medallion(number){
  const id='oval-'+number,rx=.074,ry=.044;
  // Match the polished elliptical insert visible under the top moulding.
  art(id,128,76,(g,w,h)=>{
    g.fillStyle='#ffdf91';g.fillRect(0,0,w,h);
    g.fillStyle='#64431b';g.textAlign='center';g.font='bold 41px Georgia,serif';
    g.fillText(String(number),64,46);
    g.fillRect(61,55,6,7)
  });
  const p=(i,z,u=1)=>[rx*u*Math.cos(i*tau/32),2.435+ry*u*Math.sin(i*tau/32),z];
  for(let j=0;j<32;j++){
    face([p(j,.249,1.15),p(j+1,.249,1.15),p(j+1,.265),p(j,.265)],'#c79b49',metal);
    face([[0,2.435,.265],p(j,.265),p(j+1,.265)],'#ffda82',metal)
  }
  print(id,0,2.435,.268,.111,.061)
}
function hinge(w,s,lights){
  instance('swing:'+s+':'+w+':'+(+lights),s*w,0,-.127,0,()=>{
    const mid=-s*w*.5,u=-s*(w-.064);
    // The observation pane goes through both faces of the door.
    if(lights){
      const d=(w-.19)/2;
      for(let j of sides)box(mid+j*(d+.182)*.5,1.171,0,d-.009,2.332,.071,timber,wood);
      box(mid,.703,0,.185,1.402,.071,timber,wood);
      box(mid,2.226,0,.185,.226,.071,timber,wood);
      box(mid,1.768,0,.184,.736,.055,'#281f1d',metal);
      for(let k of sides){
        quad(mid,1.768,.029*k,.163,.698,'#161829',flat,k>0?0:PI);
        for(let i=0;i<6;i++)quad(mid,1.489+.099*i,.034*k,.155,.009,i===2?'#7696a8':'#455265',metal,k>0?0:PI)
      }
    }else box(mid,1.172,0,w-.013,2.333,.074,timber,wood);
    for(let k of sides){
      if(s===1){
        box(u,1.067,.043*k,.045,.22,.026,steel,metal);
        pipe([u,1.093,.043*k],[u,1.093,.113*k],.017,alum);
        box(u+.066,1.093,.109*k,.136,.021,.027,alum,metal);
        pipe([u,1.017,.046*k],[u,1.017,.061*k],.012,iron)
      }
      box(-s*.046,1.171,k*.039,.012,2.319,.009,'#966236',wood)
    }
    for(let y of [.332,.96,2.063])cylinder(0,y,-.043,.015,.151,steel,10,metal)
  })
}
function entrance(number,sign=true){
  const [b,name]=numbers[number],u=b/2,t=2.367,closed=number===209||number===204;
  box(0,(h+t+.359)/2,0,b+.202,h-t-.359,.176,milk);
  box(0,t+.165,0,b+.212,.396,.49,'#bd8045',wood);
  box(0,t+.345,.263,b+.23,.036,.064,walnut,wood);
  box(0,t-.026,.25,b+.003,.028,.022,walnut,wood);
  box(0,2.343,.058,b,.039,.376,'#8a522e',wood);
  if(!closed)cylinder(0,t-.055,.065,.049,.026,'#fff2db',18,lamp);
  medallion(number);
  box(0,.016,0,b+.171,.036,.574,'#403338',marble);
  for(let j=0;j<18;j++){
    const v=(u-.016)*Math.sin(j*67.345);
    box(v,.035,.211*Math.sin(23.1*j),.004,.001,.135*(.7+.3*Math.sin(j)),'#c1a9a0',flat,.622)
  }
  for(let s of sides){
    solid(s*(u+.042),1.355,0,.112,2.741,.498,timber,wood);
    box(s*(u+.089),1.389,.261,.034,2.763,.044,'#a15e30',wood);
    box(s*(u+.002),1.162,.219,.037,2.341,.038,walnut,wood);
    box(s*(u+.029),.048,.241,.099,.069,.036,'#885230',wood);
    if(closed)hinge(u,s,number===204);
    else if(s<0||b>1.033){
      const m=b>1.033?u:b,v=s*(u-.043);
      solid(v,1.175,-.25-m*.5,.068,2.341,m,timber,wood);
      for(let y of [.375,1.086,1.956])cylinder(s*(u-.014),y,-.244,.019,.132,alum,10,metal);
      box(s*(u-.086),1.05,-.14-m,.03,.226,.035,steel,metal);
      box(s*(u-.107),1.094,-.099-m,.038,.021,.141,alum,metal)
    }
    if(closed)block(s*(u-.015),-.422,.097,u+.073)
  }
  if(number!==207&&sign){
    const a=(number===210?1:-1)*(u+.37);
    box(a,1.938,.101,.425,.222,.032,blue);
    label(name,a+.014,1.938,.123,.356,.173,0,'#f4f2ec','#213565');
    face([[a-.197,1.846,.126],[a-.069,2.025,.126],[a-.197,2.025,.126]],blue);
    quad(a-.167,2.006,.13,.027,.025,white)
  }
}
function front(l,r,pairs){
  let u=l;
  for(const [x,num,sign] of pairs){
    const w=numbers[num][0]/2+.098;
    if(x-w>u)beam(u,0,x-w,0,h);
    frame(x,0,0,()=>entrance(num,sign));
    u=x+w
  }
  if(u<r)beam(u,0,r,0,h);
  // Light-coloured skirting visible below the plaster, flush at the jambs.
  let v=l;
  for(let i=0;i<=pairs.length;i++){
    const [x,num]=pairs[i]||[r,0],w=num?numbers[num][0]/2+.101:0;
    if(x-w>v)box((x-w+v)/2,.048,.101,x-w-v,.103,.023,'#d1c6b8',marble);
    v=x+w
  }
}
function panels(l,r,front,back,y=3.054,dx=2.384,dz=2.587,studio=false){
  const x=(l+r)/2,z=(front+back)/2,w=r-l,d=front-back;
  box(x,y+.063,z,w-.019,.124,d-.019,studio?'#c4d9d6':'#f6f5f2',soffit);
  const nx=Math.max(1,Math.round(w/dx)),nz=Math.max(1,Math.round(d/dz));
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const X=l+w*(i+.5)/nx,Z=front-d*(j+.5)/nz;
    instance(studio?'ledGreen':'ledPanel',X,y-.023,Z,0,()=>{
      box(0,.018,0,.646,.039,.64,'#b7bab9',metal);
      plane(0,-.003,0,.588,.591,studio?'#defff0':'#fffdf7',lamp,true)
    });
    if(j%2===1&&i%2===0)airslot(X+.844,Z,y-.025,H,.414,.555);
  }
}
function rollers(l,r,z,n,h=2.81){
  const b=(r-l)/n;
  for(let j=0;j<n;j++){
    const x=l+(j+.5)*b;
    box(x,h/2+.101,z,b-.017,h,.056,'#373636',metal);
    quad(x,h/2+.157,z+.038,b-.065,h-.146,'#faf9f6','窗景');
    box(x,h*.5+.467,z+.066,b-.044,h-.69,.013,'#efece3',textile);
    box(x,.807,z+.081,b-.023,.024,.035,'#8d908d',metal);
    for(let k=0;k<7;k++)box(x,2.392-k*.049,z+.079,.011,.035,.006,'#647c97');
    pipe([x,2.036,z+.074],[x,2.036,z+.086],.076,'#507198',metal,24);
    label('山',x,2.036,z+.088,.101,.099,0,'#507198','#ededee')
  }
  box((l+r)*.5,.733,z+.095,r-l,.063,.201,'#e7e1d4',marble);
  box((l+r)*.5,.385,z+.051,r-l,.706,.153,'#ebe7dd',marble)
}
function carryTV(x,z,w=1.906,id='projector'){
  frame(x,z,0,()=>{
    block(0,0,w*.68,.734);
    for(let s of sides){
      box(s*w*.222,.794,0,.049,1.492,.058,onyx,metal);
      box(s*w*.222,.094,0,.067,.063,.658,onyx);
      for(let j of sides)cylinder(s*w*.222,.046,j*.288,.041,.074,onyx,12)
    }
    box(0,.764,.057,w*.492,.036,.346,onyx,metal);
    screen(0,1.51,.042,w,0,id)
  })
}
function desk(x,z,w,d,a=0,c='#f5f3ed'){
  frame(x,z,a,()=>{
    solid(0,.743,0,w,.049,d,c,wood);
    for(let i of sides)for(let j of sides){
      box(i*(w/2-.061),.36,j*(d/2-.058),.044,.721,.042,'#cbcac5',metal);
      box(i*(w/2-.061),.021,j*(d/2-.058),.057,.039,.061,iron,metal)
    }
    box(0,.674,0,w-.133,.092,.066,'#d0cecb',metal)
  })
}

// The 206 panorama looks down the right-hand aisle of a white room.
// The door in the same image marked 207 opens onto a different table.
function brainstorming(){
  const [x,z,a]=suites.brain;
  frame(x,z,a,()=>{
    room(2,'头脑风暴室');
    const l=-7.338,r=9.061,cut=.942,d=9.317;
    front(l,r,[[-6.22,206,false],[0,206],[1.685,207]]);
    for(let u of [l,r,cut])beam(u,-d,u,0,h);
    beam(l,-d,r,-d,h);
    panels(l,cut,0,-d);panels(cut,r,0,-d);
    panelPhoto(3.192,1.633,.146,.464,.783,'album0');
    panelPhoto(4.106,1.643,.146,.464,.783,'album3');
    // From inside 206 the light rolling tables make a U open towards the
    // screen. The chairs face the centre. Two doors flank the whiteboard.
    const center=(l+cut)*.5;
    for(const s of sides)for(let j=0;j<3;j++){
      const u=center+2.087*s,v=-2.807-1.585*j;
      mobileTable(u,v,H);
      for(const k of sides)rolling(u+s*.538,v+.349*k,s*H,'#f4f0e9');
      if(j===1){
        cylinder(u,.887,v,.041,.241,'#898179',12,metal);
        cylinder(u,1.01,v,.041,.026,steel,13,metal);
        box(u,.773,v+.281,.197,.023,.286,'#7892b5',wood,.166);
      }
    }
    for(let j=-1;j<=1;j++){
      const u=center+j*1.558;
      mobileTable(u,-1.673,0);
      for(let s of sides)rolling(u+.369*s,-1.06,0,'#efeee9')
    }
    box(center,1.603,-.132,2.279,1.193,.085,'#d9dce3',metal);
    box(center,1.603,-.179,2.199,1.114,.019,'#ececed');
    box(center,1.042,-.216,2.242,.032,.096,steel,metal);
    screen(center,1.839,-d+.166,3.378,0,'standby');
    print('creative',cut-.107,1.722,-4.411,6.688,1.333,-H);
    print('ideas',l+.106,1.702,-4.449,6.182,1.813,H);
    box(.632,.138,-1.673,.27,.264,.342,'#426ab5');block(.632,-1.673,.284,.354);
    zone('206 头脑风暴室',(l+cut)*.5,-d/2,cut-l,d);
    mark('头脑风暴室',0,-2.191);
    spot('brain','头脑风暴室',.093,2.191,0,-.064,'KcmSSS0vX',81);
    spot('r206','206 室内',center,-7.443,PI,-.083,'',78);
    room(2,'207 会议室');
    // Projector, timber fluting and a long dark centre recess between the
    // two desk leaves. The wall screen is deliberately neutral.
    frame((cut+r)/2,-d*.5,H,()=>{
      const length=r-cut,side=d/2,Z=-length/2+.107,mat='#543425';
      box(0,1.582,Z,5.027,3.143,.052,'#dbc7b0',wood);
      box(0,1.626,Z+.061,3.717,1.953,.046,'#443d33',metal);
      print('projector',0,1.626,Z+.089,3.633,1.877,0,white,lamp);
      for(let s of sides){
        for(let j=0;j<16;j++)box(s*(2.076+.058*j),1.56,Z+.079,.042,3.035,.104,j%3?'#8e5429':'#a4673d',wood);
        box(3.635*s,1.165,Z+.012,1.072,2.33,.056,'#9b5c30',wood);
        for(let k of sides)box(3.635*s+.552*k,1.197,Z+.064,.076,2.421,.073,'#6c4127',wood);
        box(3.635*s,2.387,Z+.049,1.207,.22,.103,'#824e2c',wood);
        box(3.258*s,1.08,Z+.092,.061,.2,.037,steel,metal)
      }
      box(0,2.986,-2.197,.177,.184,.158,iron,metal);
      box(0,2.836,-2.198,.393,.149,.307,black,metal);
      pipe([.115,2.819,-2.392],[.115,2.819,-2.331],.049,'#fefff8',lamp,16);
      solid(0,.727,.176,2.879,.098,5.881,mat,wood);
      box(0,.751,.176,1.007,.056,5.833,'#282426');
      for(let s of sides){
        box(s*1.418,.372,.169,.117,.714,5.669,mat,wood);
        box(s*1.015,.79,.173,.957,.051,5.889,'#4a291d',wood);
        for(let i=-3;i<=3;i++){
          const z=i*.764+.186;
          rolling(s*1.908,z,s*H,'#292226');
          box(s*1.07,.818,z,.173,.009,.266,'#eeeadd',flat,.017*i);
          box(s*.849,.818,z,.079,.011,.147,'#291e1a',metal)
        }
      }
      // The blue wall is the SECOND display, opposite the fluted screen.
      // A row of seats and three plaques sit below/alongside the test chart.
      frame(0,length/2-.135,PI,()=>{
        box(0,1.679,0,6.021,2.521,.072,'#1d5494',metal);
        print('meetingMedia',0,1.692,.044,5.939,2.475);
        for(let j=-4;j<=4;j++)rolling(.662*j,.609,PI,'#292226')
      });
      frame(side-.162,0,-H,()=>rollers(-length*.48,length*.48,0,5));
      print('meetingRed',-side+.106,1.636,.818,4.207,1.48,H);
      zone('207 会议室',0,0,d,length);mark('207 会议室',2.67,.413);
      spot('r207','207 会议室',2.758,-1.924,PI+.712,-.091,'',81)
    })
  })
}
function mobileTable(x,z,a){
  frame(x,z,a,()=>{
    block(0,0,1.476,.533);
    instance('206:flip',0,0,0,0,()=>{
      box(0,.749,0,1.498,.044,.533,'#ce9672',wood);
      box(0,.399,-.19,1.384,.466,.026,'#c18a64',wood);
      box(0,.667,-.209,1.397,.047,.026,'#6a6b6e',metal);
      for(const k of sides){
        box(.655*k,.39,0,.053,.664,.074,steel,metal);
        box(.655*k,.102,0,.059,.039,.466,iron,metal);
        for(const j of sides)cylinder(.655*k,.055,.201*j,.046,.094,black,9,metal)
      }
    })
  })
}
function rolling(x,z,a,c){
  block(x,z,.547,.583,a);
  instance('seatRoll'+c,x,0,z,a,()=>{
    const dark=c==='#292226';
    for(let i=0;i<5;i++){
      const dx=.285*Math.sin(i*tau/5),dz=.285*Math.cos(i*tau/5);
      pipe([0,.169,0],[dx,.085,dz],.019,steel,metal);
      cylinder(dx,.05,dz,.04,.073,black,9)
    }
    cylinder(0,.243,0,.046,.337,steel,9,metal);
    rounded(0,.44,0,.479,.111,.461,.06,c,textile,3);
    rounded(0,.737,.194,.456,dark?.584:.439,.078,.032,c,textile,4);
    for(let i of sides){
      pipe([i*.222,.44,.188],[i*.236,.676,-.129],.017,steel,metal);
      box(.24*i,.673,.041,.049,.041,.339,c,textile)
    }
    if(!dark)for(let j=-12;j<=12;j++)box(j*.016,.745,.236,.006,.376,.007,'#bdbcb7')
  })
}
function teaching(){
  const [x,z,a,u]=suites.micro;
  frame(x,z,a,()=>{
    room(2,'微课堂');
    const l=-8.929,r=9.918,cut=1.844,d=9.028;
    front(l,r,[[0,209],[u,210]]);
    for(let v of [l,r,cut])beam(v,-d,v,0,h);
    beam(l,-d,r,-d,h);
    panels(l,cut,0,-d);panels(cut,r,0,-d);
    // Only one pier and one extinguisher cabinet between these doors.
    solid(cut,.5*h,.437,.499,h,1.042,'#eeecea');
    box(cut,.053,.461,.524,.103,1.044,'#c8bda9',marble);
    for(let s of sides)box(cut+s*.251,1.029,.667,.017,.332,.321,'#e2ded9');
    fireCase(1.197);
    for(let t of [-1.841,u+2.418]){
      box(t,.526,.101,.391,.142,.042,'#839485');
      label('↤  出口  ↦',t,.529,.127,.343,.113,0,'#789079','#f0f8ee')
    }
    for(let i=0;i<3;i++)panelPhoto(u+1.512+i*.758,1.662,.144,.475,.752,'album'+[1,4,9][i]);
    // One continuous ceiling over the two thresholds. The return
    // starts after the third framed print beyond room 210.
    box(1.942,3.697,2.275,10.56,.149,4.716,'#f5f3ef');
    for(let p of [-1.171,1.715,4.512,6.56])linear(p,2.379,3.613,1.106,.116,H);
    airslot(4.714,.971,3.613,0,.172,.812);
    frame(u,0,0,()=>{
      spot('micro','微课堂',0,2.028,0,-.089,'HqsVEKr65',85);
      mark('微课堂',.123,-2.079);
      spot('r210','210 室内',5.946,-2.001,-1.141,-.121,'',82)
    });
    rollers(cut+.12,r-.221,-d+.136,7);
    const X=cut+.117,Z=-4.883;
    // Wall board, white chalk rails, embedded display and lectern.
    box(X,1.765,Z,.104,1.458,5.765,'#53615b',metal);
    box(X+.043,1.77,Z,.061,1.373,5.688,'#25413c');
    for(let k of sides){
      box(X+.089,1.769+.699*k,Z,.051,.038,5.811,alum,metal);
      box(X+.054,2.613,Z+3.012*k,.167,.388,.264,white);
      box(X+.147,2.613,Z+3.012*k,.025,.332,.226,'#b8b9b6',metal)
    }
    screen(X+.12,1.802,Z,2.349,H,'projector');
    solid(X+1.722,.569,-8.217,.682,1.136,.834,'#d3b286',wood);
    box(X+1.721,1.138,-8.218,.746,.076,.913,'#ecdfc0',wood);
    carryTV(5.822,-d+1.1,1.962,'projector');
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){
      const p=4.35+i*1.215,q=-2.252-j*3.797;
      desk(p,q,2.63,.531,H);
      for(let t=-1;t<=1;t++)chair(p+.537,q+t*.824,H,['#cd5c3b','#b4c48a','#eeefed','#f8f8f4'][(2*i+3*j+t+5)%4],'sled')
    }
    zone('210 微课堂',(cut+r)/2,-d/2,r-cut,d);
    room(2,'悦享空间');
    spot('share','悦享空间',.107,2.15,0,-.089,'Fm17cWKbT',85);
    mark('悦享空间',-.152,-2.037);zone('209 悦享空间',(l+cut)/2,-d/2,cut-l,d);
    activity(l,cut,d)
  })
}

function activity(l,r,d){
  const x=-2.35,z=-4.413;
  rollers(l+.13,r-.135,-d+.144,7);
  carryTV(x-.22,-d+1.038,2.124);
  desk(x,z,5.667,1.674,H,'#dbb686');
  for(let i=-2;i<=2;i++)for(let k of sides){
    const v=z+i*1.048,t=x+k*1.178;
    chair(t,v,k*H,i%2?'#c76040':'#f0efed','sled');
    box(x+.537*k,.771,v,.452,.008,.739,'#e9e4d6');
    if((i+k)%3!==0){
      // Shallow, hinged tabletop painting boxes, in front of each seat.
      frame(x+.423*k,v,k*H,()=>{
        box(0,.813,0,.484,.077,.383,'#c5986a',wood);
        box(0,.854,0,.457,.016,.352,'#a37e58',wood);
        for(let s of sides){
          box(s*.172,.821,.197,.033,.044,.018,'#e0c492',metal);
          pipe([s*.211,.859,-.161],[s*.211,1.094,.111],.014,oak,wood)
        }
        face([[-.217,.854,.106],[.217,.854,.106],[.217,1.145,-.081],[-.217,1.145,-.081]],'#c5a170',wood);
        box(0,.81,.204,.139,.016,.023,walnut,wood)
      })
    }else{
      cylinder(x+.466*k,.883,v,.044,.207,'#e9dcca',15);
      cylinder(x+.466*k,.994,v,.053,.022,white,14);
      for(let j=0;j<4;j++)box(x+.308*k,.784,v-.108+j*.046,.153,.016,.016,j%2?'#5c675d':'#ba803e',wood,.108*Math.cos(i*3+j))
    }
  }
  // The full-height cupboard in the activity photographs contains both
  // books and open bays. Place the worktop separately, at hand height.
  frame(l+.294,-d/2,H,()=>{
    solid(0,1.464,0,8.467,2.929,.494,'#a97a4c',wood);
    box(0,1.765,.273,8.504,2.288,.051,'#966840',wood);
    for(let i=-4;i<=4;i++)box(i*1.064,1.719,.391,.038,2.378,.295,'#ddae75',wood);
    for(let j=0;j<=5;j++){
      const y=.781+j*.424;
      box(0,y,.411,8.523,.041,.334,'#d29d63',wood);
      if(j<1||j===5)continue;
      for(let i=0;i<8;i++)if((i+3*j)%5<2){
        const u=(i-3.5)*1.064;
        box(u,y+.167,.391,.967,.285,.233,'#875932',wood);
        print('book'+((i*5+j)%9),u,y+.174,.511,.961,.313)
      }
    }
    box(0,.844,.616,8.576,.055,.729,'#c79362',wood);block(0,.607,8.578,.748);
    for(let s of sides)for(let i=0;i<2;i++){
      const u=1.525*s+i*.387;
      box(u,.427,.62,.361,.801,.488,'#a56542',wood);
      box(u,.621,.867,.236,.014,.028,steel,metal)
    }
  });
  sofa(-4.896,-7.68,H,'#e1d2ae',2);
  cylinder(-4.18,.293,-7.75,.414,.547,'#dfd5c4',24);
  block(-4.18,-7.75,.837,.836);
  shrub(-4.752,-1.193,.947);
  spot('r209','209 手作长桌',-2.71,-.827,.025,-.191,'',69)
}

// The film room and the studio share a timber-framed lobby. The small
// lower digit of the oval plaques is unclear. Their separate locations
// follow the incompatible jambs: one beside 203, the other beside an
// exhibition poster and the return at the end of the corridor.
const wall='#626271',baseboard='#663529';
function acoustic(x,z,w,turn=0,c=wall){
  frame(x,z,turn,()=>{
    const n=Math.ceil(w/1.04);
    box(0,1.568,0,w,3.126,.107,'#37363f');
    for(let i=0;i<n;i++)box((i+.5)*w/n-w/2,1.563,.061,w/n-.013,3.097,.034,c,textile);
    box(0,.064,.095,w,.114,.049,baseboard,wood);
    box(0,3.007,.089,w,.138,.123,'#e6e2d7')
  })
}
function studio204(){
  const [x,z,a]=suites.cinema,u=suites.studio[3];
  frame(x,z,a,()=>{
    const l=-15.812,r=1.121,cut=-7.906,depth=8.013;
    room(2,'虚拟演播厅');
    front(l,r,[[u,203],[-6.595,204,false],[0,204]]);
    for(const p of [l,cut])beam(p,-depth,p,0,h);
    beam(l,-depth,cut,-depth,h,wall);
    panels(l,cut,0,-depth,3.105,1.944,2.172,true);
    plane((l+cut)/2,.012,-depth/2,cut-l-.208,depth-.212,'#b9abb0',textile);
    acoustic(cut-.119,-depth/2,depth-.168,-H,'#7a8192');
    acoustic(l+.123,-depth/2,depth-.168,H);
    acoustic((l+cut)/2,-depth+.135,cut-l-.171,0,'#635c73');
    panelPhoto(cut-.24,1.661,-3.314,.829,.554,'campus6',-H);
    box(cut-.217,.264,-3.539,.031,.097,.163,'#e7e6e1');
    box(cut-.366,1.519,-depth+.395,.443,3.021,.472,'#514d60');
    panelPhoto(u-3.038,1.633,.139,.942,1.141,'album7');
    const edge=u-.332,left=l+.519,m=(left+edge)/2,w=edge-left,back=-depth+.528;
    // A real curved sweep joins the horizontal and vertical green cloth.
    const at=(x,i)=>[x,.425-.403*Math.sin(H*i/14),back+.403*(1-Math.cos(i*H/14))];
    for(let j=0;j<14;j++)face([at(left,j),at(edge,j),at(edge,j+1),at(left,j+1)],'#8eec99');
    box(m,1.58,back,w,2.321,.024,'#8df298');
    plane(m,.024,back+1.611,w,2.431,'#95f49e');
    box(left,1.448,back+1.442,.031,2.824,2.891,'#91ef99');
    block(m,back,w,.043);
    block(left,back+1.442,.046,2.87);
    for(let s of sides)pipe([m+s*w*.392,2.973,-1.217],[m+s*w*.392,2.973,-6.531],.027,black);
    for(let j=0;j<4;j++){
      const v=-1.617-j*1.35;
      pipe([left+.063,2.937,v],[edge+.617,2.937,v],.026,black);
      for(let k=-1;k<=1;k++){
        const t=m+k*w*.34;
        instance('greenLight',t,2.921,v,0,()=>{
          pipe([0,-.147,0],[0,0,0],.023,iron);
          box(0,-.203,0,.537,.137,.34,black,metal);
          box(0,-.279,0,.445,.036,.262,'#eafdf2',lamp);
          for(let i of sides)box(0,-.301,.172*i,.476,.11,.022,onyx,metal)
        })
      }
    }
    for(let s of sides){
      const t=m+s*1.204;
      for(let i=0;i<3;i++)pipe([t+.4*Math.sin(i*tau/3),.01,-1.783+.4*Math.cos(i*tau/3)],[t,1.269,-1.783],.018,black);
      box(t,1.432,-1.783,.204,.261,.464,black);
      pipe([t,1.454,-2.004],[t,1.454,-2.19],.087,black);
      block(t,-1.783,.857,.853)
    }
    zone('203 虚拟演播厅',(l+cut)/2,-depth/2,cut-l,depth);
    frame(u,0,0,()=>{
      mark('虚拟演播厅',0,-2.088);
      spot('studio','虚拟演播厅',0,1.855,0,-.082,'1EJQy55NP',89);
      spot('r203','203 绿幕区',-.069,-1.199,-.644,-.069,'',69)
    });
    room(2,'视听空间');
    beam(r,-depth,r,0,h,'#efe8dc',.171,marble);
    beam(cut,-depth,r,-depth,h);
    panelPhoto(-3.023,1.521,.148,1.369,1.046,'campus4');
    box(-2.927,.324,.226,1.262,.611,.316,'#eee1da',marble);
    block(-2.927,.226,1.262,.316);
    panelPhoto(-1.833,1.703,.142,.79,1.261,'media-card');
    box(-.839,.134,.303,.076,.266,.122,black,metal);
    // The opening to the right continues alongside the cream marble
    // return. No cinema seats should be visible through that aperture.
    const k=4.036;
    beam(k,0,k,-3.729,h,'#e7ddca',.241,marble);
    box(k+.63,2.131,-3.681,1.268,4.26,.228,cream,marble);
    block(k+.63,-3.681,1.251,.227);
    for(let j of sides){
      const v=-1.439+.226*j;
      box(k-.143,1.665,v,.036,.139,.316,'#ad342a');
      box(k-.145,1.501,v,.049,.135,.254,'#423c3a',metal);
      box(k-.172,1.515,v,.012,.086,.171,'#e3dece')
    }
    box(3.402,3.677,-5.621,4.389,1.231,.332,'#ad6c3e',wood);
    box(3.402,3.013,-5.621,4.383,.101,.334,'#805232',wood);
    for(let i=0;i<4;i++){
      linear(2.362,-1.314-i*3.154,4.24,2.011,.121);
      linear(3.43,-1.314-i*3.154,4.24,2.011,.12)
    }
    for(let j of sides)pipe([2.629+j*.95,3.172,-4.447],[2.629+j*.95,4.317,-4.447],.009,iron);
    label('←  虚拟演播厅     视听空间',2.629,3.077,-4.447,2.519,.245,0,'#f9f7f1','#233b7b');
    spot('cinema','视听空间',.291,1.91,0,-.076,'lnVrr96mb',87);
    zone('204 视听空间',-.122,-depth/2,r-cut,depth);
    mark('视听空间',-.209,-2.207);
    frame((r+cut)/2,-depth/2,H,()=>theatre(depth/2,(r-cut)/2));
  })
}
function theatre(w,d){
  const v=-d+.247;
  panels(-w,w,d,-d,3.133,2.301,2.078);
  // Grey wall panels and a narrow timber skirting, a ceiling projector,
  // two floor-standing speakers and short wheeled AV table.
  acoustic(w-.116,0,2*d-.204,-H,'#525465');
  acoustic(0,d-.107,2*w-.238,PI,'#484951');
  acoustic(0,v-.127,2*w-.249,0,'#565867');
  const entrances=[-3.203,3.392];
  let old=-d+.083;
  for(let z of entrances){
    acoustic(-w+.101,(old+z-.809)/2,z-.809-old,H,'#565866');
    box(-w+.143,2.894,z,.084,.542,1.655,'#525464',textile);
    old=z+.809
  }
  acoustic(-w+.101,(old+d)/2,d-old,H,'#565866');
  for(let s of sides){
    for(let j=0;j<(s<0?4:6);j++){
      const Z=s<0?-1.879+j*1.293:-3.401+j*1.383;
      panelPhoto(s*(w-.231),1.815,Z,.598,.823,'album'+(6+(j+(s+1)*2)%10),-s*H)
    }
    box(s*(w-.214),3.046,0,.351,.177,2*d-.183,'#e5ded8');
    box(s*(w-.518),2.854,d-.49,.192,.316,.235,'#28262a')
  }
  box(0,1.854,v,3.431,1.953,.088,'#24262e',metal);
  print('projector',0,1.86,v+.046,3.349,1.854,0,white,lamp);
  for(let s of sides){
    const x=1.885*s;
    solid(x,.513,v+.231,.207,1.016,.242,'#5d3123',wood);
    box(x,.529,v+.356,.204,.964,.031,'#171718',textile);
    box(x,.041,v+.23,.287,.073,.291,black,metal)
  }
  desk(0,v+.584,.648,.433);
  box(0,.82,v+.583,.495,.111,.33,black,metal);
  box(0,2.998,v+.72,.127,.234,.206,iron,metal);
  box(0,2.879,v+.734,.371,.139,.296,'#fcfcf9',flat);
  pipe([.14,2.864,v+.579],[.14,2.864,v+.634],.042,black);
  plane(0,.014,0,2*w-.188,2*d-.173,'#aaa8a3',textile);
  const colors=['#a7b1b5','#27658d','#b42239'];
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const x=(j-1)*1.877+.102,z=-.822+1.234*i;
    if(i===3&&j===0)continue;
    const c=colors[(i+j)%3];
    block(x,z,1.735,.761);
    instance('sofaCinema'+c,x,0,z,0,()=>{
      for(let k of sides)for(let s of sides)box(k*.799,.078,s*.314,.041,.15,.042,alum,metal);
      for(let s of sides){
        rounded(s*.429,.287,.021,.856,.329,.673,.031,c,textile);
        rounded(s*.429,.643,.327,.856,.647,.174,.049,c,textile)
      }
    })
  }
  spot('r204','204 放映室',-1.872,3.754,.224,-.07,'',59);
  zone('204 放映室',0,0,w*2,d*2)
}

// In the gallery plate of the reading room there are six tall panels,
// with a much darker centre mullion and two light reflections.
export function readingLounge(){
  room(2,'畅阅书屋');
  frame(-12.34,11.544,PI,()=>{
    const w=8.066,d=8.691,H=3.448,b=w/6;
    for(let k of sides){
      beam(k*w/2,-d,k*w/2,0,h);
      beam(k*1.037,-d,k*w/2,-d,h,milk);
      solid(k*.938,1.349,-d,.111,2.698,.174,'#393741',metal)
    }
    // Six full blind panels facing the atrium. Open access is round the
    // corner from the front hall, so the centre mullion stays continuous.
    for(let i=-3;i<=3;i++){
      box(b*i,H/2,.017,i===0?.072:.043,H,.09,'#393940',metal);
      if(i===3)break;
      const u=b*(i+.5);
      block(u,0,b,.095);
      quad(u,H*.5,-.027,b-.014,H-.028,['#b1b0ad','#bbb9b8','#ada898','#b9c0ce','#aca7a4','#abaeb6'][i+3],'百叶');
      quad(u,H*.5,.019,b-.011,H-.048,'#c0d0dc',pane);
      for(let s of sides)box(u+s*.469,H*.5,.009,.009,H-.05,.01,'#747176');
      for(let j=1;j<68;j++)quad(u,j*.05,-.013,b-.02,.0045,'#686469')
    }
    for(let y of [.039,H-.016])box(0,y,.029,w,.061,.101,'#3a3637',metal);
    box(0,(h+H)/2,0,w,h-H,.183,milk);
    box(0,H+.021,.062,w,.089,.164,'#40302a',metal);
    box(0,3.432,-d,2.092,1.667,.155,milk);
    box(0,2.569,-d,2.021,.278,.157,iron,metal);
    label('畅 阅 书 屋',0,2.571,-d-.088,1.473,.239,PI,'#35323a','#ffead1');
    plane(0,.011,-d/2,w-.21,d-.2,'#d1cdc6',vinyl);
    zone('畅阅书屋',0,-d/2,w,d);
    for(let k of sides)for(let i=0;i<2;i++)stack(k*3.521,-2.215-i*3.218,3,Math.PI/2,i);
    for(let i=0;i<2;i++)table(-.914,-2.311-i*3.08,0,'study');
    mark('畅阅书屋',.521,-1.183);
    spot('books','畅阅书屋',.629,1.745,-.009,-.037,'dd2vPgLZY',91)
  })
}
export function mediaRooms(){
  brainstorming();teaching();studio204();readingLounge()
}
