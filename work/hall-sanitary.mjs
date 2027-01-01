// Sanitary fit-out. Entrances are registered to the existing floor-by-floor
// return wall. Fixture sizes, toilet types and screens are illustrative.
// Local +Z looks out to the common corridor. Local X goes from the outside
// end of a service run towards the atrium (NE or SW).
import {frame,box,solid,block,cylinder,pipe,quad,plane,face,print,label,instance,
  mark,zone,area,placement,facility,tally,plan,sides,H,PI,metal,steel,iron,wood,
  marble,flat,tile,white,lamp,soffit,round} from './hall-kit.mjs';
import {art} from './hall-prints.mjs';
import {rim,joinRings,pad} from './hall-soft.mjs';
const coat='卫生陶瓷',grout='墙面瓷砖',mirror='银镜玻璃';
const enamel='#fafbf6',pearl='#eceee9',shadow='#adb9ba',hpl='#aa8c73',
  trim='#635c54',al='#bfc5c6',taupe='#d5cfc3',ice='#d3dedb',ink='#203758',slate='#465966';
const rounded=(x,y,z,w,h,d,c,r=.025,mat=coat)=>pad(x,y,z,w,h,d,c,
  {mat,r,n:4,welt:false,loft:0,edge:Math.min(.012,h/3)});
function profile(rows,c=coat,seal=true){
  let p;
  for(const [y,z,w,d,r,tint=enamel] of rows){
    const q=rim(0,y,z,w,d,r,6);
    if(p)joinRings(p,q,tint,c);
    else if(seal)face(q,pearl,c,undefined,undefined,true);
    p=q
  }
  if(seal)face(p,rows.at(-1)[5]||pearl,c)
}
function fastener(x,y,z,size=.018,c=steel){
  pipe([x,y,z],[x,y,z+.009],size,c,metal,12)
}
function rail(points,r=.016,color=steel,n=10){
  for(let i=1;i<points.length;i++)pipe(points[i-1],points[i],r,color,metal,n)
}
function tap(){
  cylinder(0,.874,0,.04,.015,'#989e9d',18,metal);
  cylinder(0,.961,0,.027,.169,'#c3c7c7',16,metal);
  rail([[0,1.031,0],[0,1.046,.012],[0,1.046,.084],[0,1.038,.116],[0,1.023,.129]],.021,'#c1c6c7',14);
  cylinder(0,1.009,.129,.018,.018,iron,14,metal);
  cylinder(0,1.051,0,.026,.011,al,14,metal);
  quad(0,.945,.027,.022,.047,'#283343',metal);
  quad(0,.954,.028,.007,.008,'#72c0b7',lamp)
}
function wallSoap(){
  rounded(0,1.256,.06,.118,.256,.108,'#e1e2e0',.026);
  box(0,1.179,.117,.093,.024,.012,iron,metal);
  box(0,1.301,.117,.029,.098,.005,'#81979b',metal);
  box(0,1.273,.12,.018,.039,.004,'#97d3d2');
  cylinder(0,1.119,.085,.014,.032,'#454644',12,metal)
}
function handBasin(barrierFree=false){
  // Sink is a single continuous porcelain section, from edge to drain.
  // A cut-out in the stone surround leaves the waste and overflow visible.
  const span=barrierFree?.72:.94;
  const material=barrierFree?coat:marble;
  const stone=barrierFree?enamel:'#d1c6b4';
  for(const s of sides)box(s*(span+.607)/4,.811,.297,(span-.605)/2,.086,.594,stone,material);
  box(0,.811,.061,.606,.086,.122,stone,material);
  box(0,.811,.551,.608,.086,.085,stone,material);
  box(0,.888,.027,span,.137,.049,stone,material);
  if(!barrierFree){
    box(0,.726,.552,span,.097,.078,stone,marble);
    box(0,.699,.51,span-.019,.01,.035,'#fff5dc',lamp);
    box(0,.42,.193,span-.024,.521,.379,trim,wood);
    for(let s of sides){
      box(s*.228,.426,.402,.451,.51,.046,hpl,wood);
      box(s*.064,.607,.43,.077,.011,.019,al,metal)
    }
  }else{
    rail([[0,.721,.302],[0,.518,.302],[0,.482,.273],[0,.482,.008]],.024,steel);
    fastener(0,.482,.006,.054);
    for(let s of sides){
      const t=s*.337;
      rail([[t,.718,.025],[t,.718,.571],[t,.685,.598],[t,.537,.051]],.019,al)
    }
  }
  profile([[.639,.308,.343,.197,.092],[.683,.314,.456,.236,.113],
    [.755,.323,.528,.342,.127],[.841,.318,.614,.416,.079],
    [.867,.318,.625,.433,.077],[.884,.318,.61,.418,.074],
    [.884,.318,.529,.338,.089],[.872,.318,.504,.311,.095],
    [.741,.313,.422,.232,.101,pearl],[.698,.308,.373,.191,.094,'#d8dfde'],
    [.686,.312,.084,.084,.04,'#d5ddde']]);
  cylinder(0,.691,.312,.033,.01,iron,20,metal);
  cylinder(0,.698,.312,.027,.006,al,20,metal);
  fastener(0,.805,.185,.013,iron);
  frame(0,.092,0,tap);
  const mw=span-.089;
  box(0,1.575,.034,mw+.033,1.071,.059,'#747975',metal);
  quad(0,1.576,.069,mw,1.031,'#b8c7ca',mirror);
  for(let s of sides)box(s*(mw*.5-.029),1.576,.075,.013,.944,.009,'#fcfbf4',lamp);
  box(0,2.132,.051,mw+.034,.032,.091,'#b7b5ac',metal);
  box(0,2.111,.069,mw+.013,.011,.061,'#fff9e2',lamp);
  if(!barrierFree)frame(.39,.084,0,wallSoap)
}
function lowSeat(){
  profile([[.041,.319,.244,.5,.109],[.058,.319,.261,.52,.122],
    [.103,.302,.248,.513,.107],[.189,.255,.208,.414,.097],
    [.233,.259,.211,.42,.101],[.285,.348,.299,.584,.142],
    [.378,.364,.381,.616,.18],[.407,.366,.382,.612,.186],
    [.414,.369,.368,.593,.179],[.414,.405,.307,.462,.146],
    [.399,.418,.291,.418,.142,pearl],[.328,.42,.244,.331,.116,'#cdd6d6'],
    [.265,.405,.197,.236,.097,'#b7cbcd']]);
  face(rim(0,.27,.405,.177,.202,.082,6),'#99b5bd',coat);
  // Raised open ring. The inner bowl remains recessed and visible.
  profile([[.422,.422,.338,.469,.161],[.43,.422,.378,.503,.181],
    [.449,.422,.372,.501,.179],[.461,.422,.348,.481,.166],
    [.461,.428,.273,.388,.132],[.452,.428,.255,.371,.124],
    [.427,.428,.25,.37,.12],[.422,.422,.338,.469,.161]],coat,false);
  rounded(0,.593,.109,.373,.384,.192,pearl,.041);
  rounded(0,.801,.108,.394,.045,.213,enamel,.033);
  cylinder(0,.827,.107,.039,.013,steel,20,metal);
  box(0,.834,.107,.002,.003,.074,iron,metal);
  for(let s of sides)pipe([s*.082,.433,.212],[s*.082,.433,.253],.016,al,metal,12)
}
function urinal(){
  rounded(0,.986,.125,.361,.912,.221,enamel,.108);
  rounded(0,.945,.218,.257,.623,.046,'#e0e9e8',.069);
  profile([[.421,.134,.19,.212,.088],[.521,.177,.241,.304,.113],
    [.632,.256,.374,.394,.17],[.685,.267,.373,.396,.178],
    [.689,.264,.312,.338,.15],[.596,.241,.186,.167,.081,shadow]]);
  cylinder(0,.605,.242,.035,.007,steel,16,metal);
  box(0,1.371,.231,.123,.079,.031,steel,metal);
  box(0,1.371,.251,.064,.041,.014,'#20272c');
  box(0,1.378,.26,.013,.006,.005,'#87b2b4',lamp);
  for(let s of sides)rail([[s*.154,.717,.2],[s*.159,.984,.176],[s*.135,1.223,.172]],.023,enamel,12)
}
function tissue(){
  rounded(0,.875,.083,.247,.251,.156,'#d8dcd9',.041);
  fastener(0,.883,.159,.072,al);
  fastener(0,.882,.169,.037,iron);
  box(0,.748,.14,.151,.023,.041,ink,metal);
  quad(.005,.705,.14,.112,.092,white)
}
function dryer(){
  rounded(0,1.28,.103,.252,.335,.188,pearl,.05);
  box(0,1.142,.148,.189,.083,.104,'#41494e',metal);
  for(let j=-2;j<=2;j++)box(j*.026,1.124,.201,.006,.028,.005,'#90989b');
  quad(0,1.311,.2,.084,.037,'#364a5d');
  quad(.017,1.311,.202,.013,.009,'#96e7c5',lamp);
  box(0,1.101,.131,.175,.014,.117,al,metal);
  box(0,1.091,.131,.153,.008,.078,iron,metal)
}
function litter(){
  rounded(0,.233,.103,.297,.405,.182,'#9a9c9a',.025,metal);
  box(0,.433,.104,.286,.042,.169,'#74797c',metal);
  box(0,.451,.105,.224,.011,.117,'#373937');
  label('废纸',0,.321,.196,.129,.054,0,'#e3e4e1','#4a5661')
}

function placard(type,x,y,z,a=0){
  const title={m:'男卫生间',w:'女卫生间',a:'无障碍卫生间',u:'水暖间',c:'工作间'}[type];
  const code={m:'MEN',w:'WOMEN',a:'ACCESSIBLE',u:'SERVICE',c:'SERVICE'}[type];
  const bg=type==='w'?'#864859':type==='m'?'#174b73':type==='a'?'#17675d':slate;
  art('wash:'+type,304,346,(g,W,Y)=>{
    g.fillStyle=bg;g.fillRect(0,0,W,Y);g.fillStyle=white;g.strokeStyle=white;g.lineCap='round';g.lineJoin='round';
    g.save();g.translate(152,20);
    const dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,PI*2);g.fill()};
    const path=(pts,w)=>{g.beginPath();g.lineWidth=w;pts.forEach(([x,y])=>g.lineTo(x,y));g.stroke()};
    if(type==='a'){
      dot(-14,27,17);path([[-16,57],[-6,117],[38,117],[59,157],[78,148]],13);
      path([[-11,84],[24,84]],12);
      g.beginPath();g.arc(-21,126,45,.35,4.02);g.lineWidth=13;g.stroke()
    }else if(type==='c'||type==='u'){
      for(let j of sides){
        path([[j*46,41],[j*46,95],[j*26,113],[j*26,161]],18);
        path([[j*73,44],[j*19,44]],14)
      }
    }else{
      dot(0,27,19);
      for(let s of sides){
        path([[0,61],[s*27,61],[s*(type==='m'?37:46),107]],13);
        path([[s*14,112],[s*14,169]],17)
      }
      g.fillRect(-21,61,42,53);
      if(type==='w'){g.beginPath();g.moveTo(0,47);g.lineTo(-39,126);g.lineTo(39,126);g.fill()}
    }
    g.restore();g.textAlign='center';g.textBaseline='middle';g.font='bold 43px "Microsoft YaHei"';g.fillText(title,W/2,248,270);
    g.font='500 26px Arial';g.fillText(code,W/2,303)
  });
  frame(x,z,a,()=>{
    box(0,y,0,.263,.298,.037,al,metal);
    print('wash:'+type,0,y,.02,.251,.286);
    box(0,y+.168,.006,.281,.014,.066,al,metal)
  })
}
function threshold(w,entry,gap,h,type){
  const left=entry-gap/2,right=entry+gap/2;
  for(const [l,r] of [[0,left],[right,w]]){
    solid((l+r)/2,h/2,0,r-l,h,.153,'#eeeae1',marble);
    box((l+r)/2,.078,.078,r-l,.154,.037,'#9c9287',marble);
    quad((l+r)/2,1.431,-.079,r-l,2.858,taupe,grout,PI)
  }
  box(entry,(h+2.31)/2,0,gap,h-2.31,.153,'#eeeae1',marble);
  for(const s of sides){
    const x=entry+s*(gap*.5-.026);
    box(x,1.164,0,.062,2.331,.215,'#7c776d',metal);
    box(x,1.164,.111,.055,2.312,.009,'#bdb3a4',metal);
    block(x,0,.061,.216)
  }
  box(entry,2.328,0,gap,.081,.215,'#746e63',metal);
  box(entry,2.28,-.003,gap-.096,.017,.099,'#fff7dc',lamp);
  box(entry,.024,0,gap,.028,.22,'#908a7f',marble);
  placard(type,right+(w-right)*.479,1.604,.099);
  if(type==='a'){
    for(const s of sides){
      instance('slide:access:'+s,entry,0,0,0,()=>{
        box(s*.801,1.165,0,.531,2.265,.049,'#c2af91',wood);
        box(s*.553,1.162,0,.022,2.264,.063,trim,metal);
        box(s*.801,.228,0,.527,.337,.053,steel,metal);
        for(const k of sides)pipe([s*.606,.871,k*.049],[s*.606,1.274,k*.049],.014,steel)
      })
    }
    box(entry,2.415,.094,1.127,.094,.1,al,metal);
    box(entry,2.421,.147,.157,.049,.014,ink,metal);
    const v=left*.591;
    for(const s of sides){
      box(v,1.016,.102*s,.151,.235,.064,'#78847f',metal);
      fastener(v,1.01,.103*s+(s>0?.034:-.043),.048,'#7fd0af')
    }
  }
}
// Fitting mix is illustrative. No below-slab construction or routing.
function squatPan(){
  profile([[.034,.558,.467,.696,.063],[.069,.558,.477,.705,.065],
    [.081,.558,.453,.679,.067],[.081,.562,.232,.593,.093],
    [.046,.567,.182,.512,.079,'#a0b5b9'],[.041,.615,.115,.301,.052,'#829fa6']]);
  for(const s of sides)for(let j=-6;j<=6;j++){
    box(.173*s,.083,.549+.037*j,.067,.008,.009,'#ddded9',coat)
  }
  rounded(0,.121,.258,.308,.103,.129,enamel,.054);
  cylinder(0,.049,.731,.046,.009,'#576d73',18,coat);
  box(0,.973,.028,.211,.176,.043,steel,metal);
  fastener(0,.973,.055,.056,'#575c62');
  fastener(0,.973,.06,.048,'#cfd1ce');
  pipe([0,.083,.037],[0,.302,.037],.032,al,metal,10);
  pipe([0,.087,.036],[0,.087,.245],.029,al,metal,10);
  for(let k of sides)fastener(k*.082,1.493,.027,.024,al);
  rail([[-.082,1.493,.033],[-.082,1.493,.105],[.082,1.493,.105],[.082,1.493,.033]],.009,al)
}
function stall(x,z,w,closed=false,squat=false,d=1.456){
  // Open cubicle door is parked on the hinge side. Hardware, pedestal
  // feet and head rails are independent of the solid partition.
  frame(x,z,0,()=>{
    instance(squat?'sanitary:pan':'sanitary:wc',0,0,0,0,squat?squatPan:lowSeat);
    if(squat)block(0,.154,.316,.332);else block(0,.33,.387,.673);
    tally(squat?'蹲位':'普通坐便位');
    const leaf=Math.min(.824,w-.117),t=(w-leaf)*.5;
    for(const s of sides){
      const u=s*(w/2-t/2);
      box(u,1.113,d,t,1.966,.045,hpl,wood);
      box(u,2.111,d,t,.046,.051,trim,metal);
      block(u,d,t,.049);
      cylinder(u,.097,d,.022,.172,al,10,metal);
      cylinder(u,.046,d,.039,.029,iron,12,metal)
    }
    box(0,2.126,d,w,.059,.055,'#6d6663',metal);
    const ax=-leaf*.5+.017;
    for(const y of [.429,1.689]){
      cylinder(ax,y,d,.019,.108,al,10,metal);
      box(ax-.02,y,d+.026,.048,.081,.008,steel,metal)
    }
    const leafBody=()=>{
      const w=leaf-.024;
      box(w/2,1.11,0,w,1.932,.038,'#b29a82',wood);
      box(w/2,.144,0,w,.021,.039,'#9a816c',wood);
      for(const s of sides){
        fastener(w-.081,1.019,.027*s-.0045,.048,iron);
        fastener(w-.081,1.019,.036*s-.0045,.038,al);
        pipe([w-.073,1.014,.059*s],[w-.158,1.014,.059*s],.013,steel);
        box(w-.083,1.109,.024*s,.035,.018,.007,closed?'#bb584c':'#427966')
      }
      fastener(w*.24,1.69,-.033,.027,iron);
      pipe([w*.24,1.693,-.031],[w*.24,1.728,-.092],.009,al,metal,9)
    };
    if(closed){
      frame(ax,d,0,leafBody);
      block(0,d*.5,w,d-.01)
    }else{
      instance('swing:-1:'+leaf.toFixed(4)+':stall',ax,0,d,H,leafBody);
      block(ax,d-(leaf-.024)/2,.064,leaf-.024);
      plan.cubicles.push({...placement(0,d),w:round(w),squat})
    }
    instance('sanitary:roll',w*.5-.023,0,.764,-H,tissue)
  });tally('卫生间隔位')
}
function support(){
  const yellow='#e0ad4a';
  for(const q of [.307,1.128]){
    pipe([.017,q,.281],[.118,q,.281],.026,al,metal,12);
    pipe([.016,q,.281],[.046,q,.281],.057,al,metal,16)
  }
  rail([[.105,.33,.281],[.105,1.154,.281]],.022,yellow);
  rail([[.105,.721,.281],[.105,.721,.913],[.105,.697,.936],[.03,.697,.936]],.023,yellow);
  box(.929,.671,.048,.166,.242,.097,al,metal);
  rail([[.927,.719,.071],[.927,.719,.792],[.927,.67,.838],[.927,.593,.838],
    [.927,.551,.794],[.927,.551,.087]],.023,yellow);
  box(.923,.706,.074,.123,.108,.121,'#87846e',metal);
  box(.929,.733,.495,.056,.013,.318,'#baa078',wood);
  box(1.292,1.018,.043,.161,.247,.065,'#f2ddc7');
  fastener(1.292,1.021,.079,.052,'#c43638');
  label('呼叫',1.292,1.102,.078,.127,.047,0,'#eae6de','#a83931');
  pipe([1.292,.992,.091],[1.292,.191,.094],.004,'#be4239',flat);
  rail([[1.292,.193,.094],[1.244,.119,.094],[1.341,.119,.094],[1.292,.193,.094]],.008,'#c6393a');
}

function lining(w,d){
  const y=2.843;
  box(w*.5,.014,-(d+.095)/2,w-.16,.034,d-.095,'#c5bfaf',tile);
  // A dark base course, a grey porcelain return, a white ceiling
  // and the extraction vent are present in each room, including stalls.
  for(const s of sides){
    const x=s<0?.078:w-.078;
    quad(x,y*.5,-d/2,d-.104,y,taupe,grout,-s*H);
    box(x,.088,-d/2,.015,.144,d-.152,'#867c6f',metal);
    box(x,2.227,-d/2,.015,.037,d-.152,'#bbaf9e',metal);
    box(x,2.266,-d/2,.014,.01,d-.152,'#937f65',metal)
  }
  quad(w/2,y/2,-d,w-.15,y,ice,grout);
  box(w/2,.081,-d,w-.161,.138,.024,'#7a807d',metal);
  box(w/2,2.223,-d,w-.151,.04,.026,'#99a7a3',metal);
  box(w*.5,y+.026,-d/2,w-.107,.053,d,'#e4e5df',soffit);
  const count=d>4?3:2;
  for(let i=0;i<count;i++){
    const v=-d*(i+.5)/count;
    box(w*.5,y-.011,v,.622,.034,.37,'#8a9393',metal);
    plane(w*.5,y-.031,v,.598,.34,'#fffdf0',lamp,true)
  }
  box(w-.447,y-.018,-d+.513,.391,.041,.38,al,metal);
  for(let i=-4;i<=4;i++)box(w-.447,y-.041,-d+.513+i*.037,.339,.009,.019,iron,metal);
  cylinder(.428,y-.037,-d+.616,.059,.047,white,14)
}
// The mirror planes are recorded separately so the renderer needs only
// one extra view when a visitor actually faces one, regardless of room count.
function basin(x,z,a,access=false){
  instance('sanitary:basin'+(access?'A':'T'),x,0,z,a,()=>handBasin(access));
  frame(x,z,a,()=>{
    block(0,.298,access?.719:.94,.592);
    plan.mirrors.push({...placement(0,.069),y:1.576,w:access?.631:.851,h:1.031})
  });
  tally('洗手盆')
}
function washBay(w,d,kind){
  const large=d>4,men=kind==='m';
  const count=large?2:1,depth=large?1.456:1.308;
  for(let i=0;i<count;i++)basin(.088,large?-.825-.947*i:-.567,H);
  instance('sanitary:dryer',w-.088,0,-.621,-H,dryer);
  instance('sanitary:bin',w-.088,0,-.621,-H,litter);
  block(w-.182,-.621,.211,.319);
  const length=w-.193;
  let stalls;
  if(men)stalls=large&&length>2.79?2:1;
  else stalls=Math.min(3,Math.floor(length/.986));
  const span=men?(large&&stalls>1?length-.899:1.13):length;
  const pitch=span/stalls;
  for(let j=0;j<stalls;j++){
    const u=.096+j*pitch;
    stall(u+pitch/2,-d+.016,pitch,j===2,j===0,depth);
    if(j+1<stalls||men){
      const middle=u+pitch;
      box(middle,1.107,-d+.016+depth/2,.033,1.952,depth,'#e2d5bf',wood);
      box(middle,2.106,-d+.016+depth/2,.038,.05,depth,iron,metal);
      block(middle,-d+.016+depth/2,.04,depth)
    }
  }
  if(men){
    const n=length-span>1.39?2:1,pitch=(length-span)/n;
    for(let j=0;j<n;j++){
      const x=.096+span+(j+.5)*pitch;
      instance('sanitary:urinal',x,0,-d+.009,0,urinal);
      block(x,-d+.221,.378,.448);tally('小便器');
      if(j){
        const u=x-pitch/2;
        box(u,1.026,-d+.278,.034,1.015,.521,'#cbd4d1',flat);
        for(const y of [.588,1.411])box(u,y,-d+.096,.059,.062,.172,al,metal);
        block(u,-d+.279,.049,.529)
      }
    }
  }
  if(large){
    // Offset the splash screen from the right return, preserving a
    // wheelchair-width path on the left to the cubicles behind it.
    const x=w*.565,z=-(d>5.5?2.804:2.465);
    solid((w+x)/2,1.084,z,w-x-.148,2.099,.082,'#ccd4cf',grout);
    box(x+.078,1.095,z,.044,2.133,.096,trim,metal);
    box((w+x)/2,2.129,z,w-x-.095,.028,.099,al,metal);
    box((w+x)/2+.054,1.674,z+.058,.335,.337,.034,al,metal);
    label('请节约用水',(w+x)/2+.054,1.673,z+.077,.315,.312,0,'#537a7a')
  }
}
function universal(w,d){
  instance('sanitary:wc',.633,0,-d+.021,0,lowSeat);
  instance('sanitary:rails',.077,0,-d+.014,0,support);
  instance('sanitary:roll',.128,0,-d+.594,H,tissue);
  block(.601,-d+.435,1.073,.874);
  basin(w-.098,-d+.663,-H,true);
  instance('sanitary:soap',w-.094,0,-d+1.076,-H,wallSoap);
  instance('sanitary:dryer',w-.097,0,-.668,-H,dryer);
  block(w-.195,-.665,.205,.291);
  box(.127,1.298,-.481,.051,.069,.256,al,metal);
  for(let s of sides)pipe([.127,1.299,-.481+s*.073],[.19,1.355,-.481+s*.073],.01,iron);
  tally('无障碍独立间')
}
function service(w,h,plant){
  const u=w/2;
  box(u,h*.5,0,w,h,.161,'#eeeae1',marble);
  box(u,.061,.081,w,.122,.019,'#8e8174',metal);
  box(u,1.145,.097,1.113,2.286,.059,trim,metal);
  box(u,1.119,.124,1.026,2.214,.032,'#cfcac0',metal);
  box(u,.444,.142,.682,.483,.017,iron,'百叶');
  fastener(u+.403,1.028,.151,.042,al);
  pipe([u+.403,1.03,.198],[u+.261,1.03,.198],.014,iron);
  placard(plant?'u':'c',u+.837,1.603,.1);
  block(u,.083,w,.187)
}
const notes={
  suite:'楼层图可辨认分区，洁具及隔断为估配',
  inferred:'此处卫生间位置与设备为推测，还需实拍核实',
  third:'校方楼层图标有卫生间，内部分隔为估配'
};
export function washroomBlock(f,s,front,z0,z1,rear,cuts,h){
  const length=z1-z0,d=rear-front,orient=s<0?'西南':'东北',key=s<0?'sw':'ne';
  const divider=cuts.length===2,access=divider&&[4,5,8].includes(f);
  const bounds=[0,...cuts.map(v=>length-v).reverse(),length];
  const source=f>=4?'suite':f===3&&s<0?'third':'inferred';
  if(d<2.907)throw Error('Sanitary bay too shallow '+[f,s,d]);
  const note=f===8&&s<0?'部分分区标为其他，西南侧为估配':notes[source];
  frame(s*front,s>0?z0:z1,-s*H,()=>{
    // Extend only the interior lining. It stays inside the existing
    // curtain wall at 31.49 metres. The outer silhouette is unchanged.
    area(length/2,-d/2,length,d);
    if(f>=4)box(length/2,-.172,-d+.083,length,.339,.411,'#c4beb7');
    solid(length/2,h/2,-d-.067,length,h,.122,'#dedbd6',flat);
    for(const x of bounds)solid(x,h/2,-d/2,.143,h,d,'#e3e1da',flat);
    for(let i=0;i<bounds.length-1;i++){
      const u=bounds[i],w=bounds[i+1]-u;
      const type=!i?'w':i===bounds.length-2?'m':access?'a':'u';
      if(type==='u'){
        frame(u,0,0,()=>{
          service(w,h,f===6||f===7);block(w/2,-d/2,w,d)
        });continue
      }
      frame(u,0,0,()=>{
        const a=type==='a',gap=a?1.149:1.215,entry=a?w*.5:Math.min(w*.557,1.867);
        const title=a?'无障碍卫生间':type==='m'?'男卫生间':'女卫生间';
        const id='wash-'+key+'-'+f+'-'+type;
        threshold(w,entry,gap,h,type);lining(w,d);
        if(a)universal(w,d);else washBay(w,d,type);
        const where=a?w*.495:w*.589,depth=a?.694:d>4?1.089:.727;
        const name=orient+' · '+title;
        facility(id,name,where,-depth,a?-.12:-.493,a?-.374:-.391,91,'卫生间',note);
        mark(title,entry,.396,'wc');
        zone(title,w/2,-d/2,w,d);
        plan.washrooms.push({...placement(0,0),id,name,w:round(w),depth:round(d),entrance:round(entry),type,source});
        if(type==='w')facility('wc-'+key+'-'+f,orient+'洗手间入口',entry,1.539,.184,-.187,84,'卫生间',note);
        tally('卫生间独立入口')
      })
    }
  });
  tally('卫生间组')
}
