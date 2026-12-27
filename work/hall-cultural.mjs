// Third floor. Profile and chain alignment from FZuMdaADq. All artwork
// in this model is illustrative. No photographed exhibits are embedded.
import {H,PI,sides,room,frame,box,plane,quad,pipe,cylinder,instance,face,block,zone,mark,spot,solid,
  white,iron,steel,black,metal,soffit,wood,vinyl,pane,marble,lamp,flat,print,label} from './hall-kit.mjs';
import {beam,pier} from './hall-shell.mjs';
import {art} from './hall-prints.mjs';
import {panelPhoto} from './hall-exhibits.mjs';
import {pin} from './hall-ceilings.mjs';
const {cos,sin}=Math,tau=PI*2,dark='#31221f',gold='#daaf51',bronze='#4d372a';
function fret(){
  art('key-pattern',960,36,(g,w,h)=>{
    g.fillStyle='#392218';g.fillRect(0,0,w,h);
    g.strokeStyle='#d2a348';g.lineWidth=4;g.lineJoin='miter';
    for(let i=0;i<15;i++){
      const j=64*i;
      g.beginPath();g.moveTo(j,31);g.lineTo(j,4);g.lineTo(j+24,4);g.lineTo(j+24,22);
      g.lineTo(j+8,22);g.lineTo(j+8,13);g.lineTo(j+16,13);
      g.moveTo(j,31);g.lineTo(j+32,31);g.lineTo(j+32,4);g.lineTo(j+64,4);
      g.moveTo(j+32,31);g.lineTo(j+56,31);g.lineTo(j+56,13);
      g.lineTo(j+40,13);g.lineTo(j+40,22);g.lineTo(j+48,22);g.stroke()
    }
  });
  // A public-domain excerpt from Xunzi's Youzuo substitutes for the
  // inscription which cannot be fully read in the source frame.
  const quote='孔子觀於魯桓公之廟有欹器焉孔子問於守廟者曰此為何器守廟者曰此蓋為宥坐之器孔子曰吾聞宥坐之器者虛則欹中則正滿則覆孔子顧謂弟子曰注水焉弟子挹水而注之中而正滿而覆虛而欹孔子喟然而歎曰吁惡有滿而不覆者哉';
  art('slips',1032,391,(g,w,h)=>{
    g.fillStyle='#e9ddc5';g.fillRect(0,0,w,h);
    g.font='21px KaiTi,"Microsoft YaHei"';g.textAlign='center';
    for(let j=0;j<32;j++){
      const x=1016-j*32,y=24+Math.sin(j*2.191)*6;
      g.fillStyle='#cfb589';g.fillRect(x-11,y+1,26,340);
      g.fillStyle=j%3?'#f4e1b9':'#edd5a8';g.fillRect(x-13,y,24,338);
      for(let u=0;u<12;u++){
        g.fillStyle='#524033';g.fillText(quote[(12*j+u)%quote.length],x,y+26+u*26)
      }
    }
    g.fillStyle='#9d3e2d';g.fillRect(25,h-59,22,24)
  });
}
function chain(x,y,z,a,b,c){
  const count=33;
  for(let i=0;i<count;i++){
    const t=i/count,s=(i+1)/count;
    const X=x+t*(a-x),Y=y+t*(b-y),Z=z+t*(c-z);
    const r=i%2?.008:.002,d=i%2?.002:.008;
    const U=x+s*(a-x),V=y+s*(b-y),W=z+s*(c-z);
    for(let k of sides)pipe([X+r*k,Y,Z+d*k],[U+r*k,V,W+d*k],.0034,bronze,metal,5);
    pipe([X+r,Y,Z+d],[X-r,Y,Z-d],.0034,bronze,metal,5)
  }
}
function mask(x,y,z,r=1){
  instance('guardian',x,y,z,0,()=>{
    pipe([0,0,.01],[0,0,.065],.078,bronze,metal,24,.06);
    for(let k=0;k<12;k++){
      const u=.067*sin(k*PI/6),v=.067*cos(k*PI/6);
      pipe([u,v,0],[u,v,.028],.021,'#a27951',metal,8,.014);
    }
    for(let s of sides){
      pipe([.058*s,.025,.059],[s*.013,.018,.083],.013,'#b58d62');
      pipe([s*.036,.002,.054],[s*.033,.001,.073],.009,'#352722');
      pipe([s*.011,-.028,.083],[s*.045,-.018,.06],.014,'#9a6847')
    }
    pipe([0,.017,.062],[0,-.014,.091],.017,'#b89169',metal,8,.014);
    for(let j=0;j<16;j++){
      const p=i=>[.031*cos(i*PI/8),-.064+.035*sin(i*PI/8),.074];
      pipe(p(j),p(j+1),.006,'#b49465',metal,5)
    }
  },r)
}
function castVessel(){
  // Revolved, hollow body with an open rim and embossed bands.
  const profile=[[.039,.934],[.083,.949],[.111,.979],[.138,1.027],[.157,1.086],[.177,1.182],[.191,1.233],[.198,1.298],[.213,1.304],[.215,1.323],[.195,1.327],[.181,1.317],[.151,1.121],[.116,1.034],[.066,.989],[.008,.969]];
  for(let j=1;j<profile.length;j++)for(let i=0;i<44;i++){
    const p=(k,r)=>[profile[k][0]*sin(r*tau/44),profile[k][1],profile[k][0]*cos(r*tau/44)];
    face([p(j-1,i),p(j-1,i+1),p(j,i+1),p(j,i)],j===9?'#95704e':j>10?'#35231c':'#432e24',metal)
  }
  for(let [y,r] of [[1.012,.139],[1.055,.153],[1.138,.172],[1.207,.191],[1.253,.2],[1.294,.206]])
    cylinder(0,y,0,r,.012,'#835733',40,metal);
  for(let j=0;j<22;j++){
    const a=j*tau/22;
    frame(.174*sin(a),.174*cos(a),a,()=>{
      for(let s of sides)pipe([0,1.18,.012],[s*.012,1.212,.014],.004,'#b68a58',metal,5);
      box(0,1.114,-.003,.012,.022,.004,'#957247',metal)
    })
  }
  for(let s of sides){
    chain(s*.385,2.231,0,s*.209,1.229,0);
    pipe([.166*s,1.207,0],[.218*s,1.207,0],.022,'#946642',metal,10)
  }
}
export function vessel(){
  room(3,'欹器展台');fret();
  frame(-32.112,-1.03,H,()=>{
    block(0,0,2.183,2.262);
    box(0,.043,0,2.149,.087,2.201,dark,wood);
    box(0,.095,0,2.034,.021,2.151,'#695749',metal);
    plane(0,.345,0,2.068,2.111,'#a19179',pane);
    for(let j=0;j<4;j++){
      frame(0,0,j*H,()=>{
        const w=(j%2?2.202:2.149),z=j%2?1.054:1.08;
        box(0,.218,z,w,.42,.044,dark,wood);
        box(0,.428,z,w+.005,.011,.056,'#706154',metal);
        for(let t of sides)print('key-pattern',w*.25*t,.343,z+.024,w/2,.069)
      })
    }
    for(let s of sides){
      const x=s*.64;
      box(x,.315,0,.123,.437,1.903,dark,wood);
      box(x,.431,0,.139,.047,1.921,'#655348',metal);
      box(x,.563,0,.301,.225,.354,dark,wood);
      box(x,.674,0,.313,.025,.368,'#7e6b54',metal);
      box(x,1.599,0,.126,1.877,.124,dark,wood);
      box(x,1.468,0,.227,.193,.211,gold,metal);
      box(x,1.468,.106,.206,.174,.021,'#a38658',metal);
      box(x,2.319,0,.228,.239,.201,'#392724',wood);
      for(let k of sides){
        box(x+k*.132,.566,.18,.005,.181,.011,'#c99348',metal);
        box(x,.566+k*.088,.18,.27,.006,.01,'#c99348',metal)
      }
      const text=s>0?'謙受益':'滿招損';
      for(let j=0;j<3;j++)label(text[j],x,2.075-j*.159,.068,.123,.143,0,dark,'#ecc358');
      mask(x,2.323,.097);
      for(let j=0;j<5;j++)box(x,1.508-.022*j,.119,j%2?.14:.11,.004,.006,'#684224');
      pipe([x,2.537,0],[x,3.243,0],.0041,iron)
    }
    box(0,2.303,0,1.842,.128,.154,dark,wood);
    label('孔 子       观 欹',0,2.306,.082,1.048,.109,0,dark,'#ffda67');
    mask(0,2.305,.084,.79);
    castVessel();
    box(-.429,.291,.381,.111,.168,.19,'#534839',metal);
    pipe([-.429,.364,.421],[-.539,.451,.266],.018,black);
    pipe([-.539,.451,.266],[-.63,.502,.112],.018,black);
    beam(-4.712,-3.613,4.712,-3.613,3.51,'#d9c8b1',.259,marble);
    box(0,1.797,-3.428,4.254,1.671,.124,'#c8b28d',wood);
    print('slips',0,1.822,-3.358,4.131,1.548,0,'#eadfc2',lamp);
    box(0,3.001,-3.194,8.409,.514,.592,'#ded0ba',marble);
    box(0,2.744,-3.121,8.093,.029,.071,'#fff0c6',lamp);
    box(0,.613,-3.369,8.422,.219,.191,'#efe7df',marble);
    box(0,3.361,.343,9.778,.131,8.81,'#252122');
    for(let j=-21;j<=21;j++)box(j*.226,3.269,.396,.057,.141,8.607,'#a96f44',wood);
    for(let s of sides){
      beam(4.88*s,-3.608,(s>0?9.682:4.974)*s,-3.608,3.52,'#eeece9');
      if(s>0)block(7.202,-3.429,4.982,.671);
      if(s>0)for(let i=0;i<3;i++)panelPhoto(5.773+i*1.586,1.783,-3.399,.898,.693,'campus'+(10+i));
      if(s>0)box(s*7.231,3.112,-3.119,4.778,.156,.271,'#f9f4ec');
      if(s>0)for(let y of [.351,.461])box(s*7.254,y,-3.456,4.794,.021,.044,'#e0d7cc',metal);
      for(let u of [1.133,2.772])pin(u*s,-2.915,2.744,1.44);
      pier(4.811*s,-3.584,3.511,.736);
      for(let t of [.997,3.79])plane(t*s,3.181,.378,.143,6.401,'#fffdf8',lamp,true);
      for(let j=0;j<5;j++)pin(3.802*s,-3.117+j*1.464,3.192,.71);
      const x=4.79*s;
      block(x,-.086,.161,6.024);
      box(x,.169,-.038,.176,.336,6.197,'#ece7dd',marble);
      box(x,.901,-.038,.056,.115,6.197,'#b07c51',wood);
      box(x,1.161,-.038,.052,.044,6.197,steel,metal);
      for(let j=0;j<5;j++){
        const v=-2.513+j*1.239;
        quad(x,.736,v,1.227,.849,'#aacfd7',pane,H);
        for(let y of [.341,.866])for(let t of sides)box(x,y,v+.498*t,.051,.053,.061,steel,metal)
      }
      box(s*4.562,3.329,.343,.818,.383,8.919,'#ebe6dd',marble);
    }
    for(let k=-1;k<=1;k++)box(0,3.184,k*.031,.892,.018,.014,steel,metal);
    zone('欹器展台',0,0,9.411,7.712);mark('孔子观欹',0,0);
    spot('vessel','孔子观欹',0,3.198,0,-.006,'FZuMdaADq',72)
  })
}

// The shallow landscape works alternate with pairs of long calligraphy
// scrolls on the other side. Exhibition content changes with each show.
function inkPieces(){
  const verses=['博学笃志切问近思','远上寒山石径斜白云生处有人家','读书破万卷下笔如有神','大漠孤烟直长河落日圆','海内存知己天涯若比邻','行到水穷处坐看云起时','春眠不觉晓处处闻啼鸟','欲穷千里目更上一层楼'];
  for(let j=0;j<verses.length;j++){
    art('ink'+j,221,436,(g,w,h)=>{
      g.fillStyle=['#f0e6d6','#fbf2df','#e9dfcc'][j%3];g.fillRect(0,0,w,h);
      g.fillStyle='#fff7e8';g.fillRect(9,26,w-18,h-56);
      const t=verses[j],step=Math.floor(342/(t.length/2));
      g.textAlign='center';g.textBaseline='middle';
      for(let k=0;k<t.length;k++){
        const right=k<t.length/2;
        g.fillStyle=(j+k)%4===3?'#423e36':'#17161a';g.save();
        g.translate((right?154:73)+sin(k*j)*5,55+step*(.37+k%(t.length/2)));
        g.rotate(.093*sin(k+j*11));g.font='normal '+Math.min(78,step*(1+.11*sin(k*4)))+'px "STXingkai","KaiTi",serif';
        g.fillText(t[k],0,0);g.restore()
      }
      g.fillStyle='#a93527';g.fillRect(22,364,17,17);
      g.fillRect(22,345,13,14)
    })
  }
  for(let j=0;j<4;j++)art('smallArt'+j,291,218,(g,w,h)=>{
    g.fillStyle='#efe8d7';g.fillRect(0,0,w,h);
    g.fillStyle=j%2?'#dfbc81':'#e4d8b9';g.fillRect(14,26,w-28,h-52);
    g.fillStyle='#514438';g.font='14px KaiTi';g.textAlign='center';g.textBaseline='middle';
    for(let n=0;n<13;n++)for(let m=0;m<9;m++)g.fillText(verses[(j+n)%8][m%8],254-n*18.5,45+16*m);
    g.fillStyle='#a02a27';g.fillRect(23,165,13,13)
  })
}
function mount(x,y,z,w,h,id,turn=0){
  frame(x,z,turn,()=>{
    box(0,y,-.025,w+.038,h+.038,.043,'#dac5a8',wood);
    box(0,y,-.002,w+.017,h+.017,.007,'#fcf5e9');
    print(id,0,y,.005,w,h);
    for(let k of sides)box(k*(w*.5+.022),y,-.026,.009,h+.039,.072,'#ac8a5c',metal);
    box(0,y+h*.5+.047,-.06,.051,.074,.011,'#ffe9c2',metal);
    box(w*.5+.101,Math.min(y,1.309),-.038,.109,.061,.009,'#ebe4d5')
  })
}
export function artRoom(){
  inkPieces();
  // Two parallel galleries connect at both ends of the free-standing
  // display wall. The doors into the lecture room are on the return.
  const w=3.768,h=3.528,c='#db3146',d=8.87,b=-14.296;
  const z1=-8.571,z2=2.465;
  const wall=(x,lo,hi)=>{
    const k=hi-lo,v=(hi+lo)/2;
    solid(x,h/2,v,.273,h,k,c);
    box(x-Math.sign(x)*.151,3.388,v,.061,.158,k,'#962738');
    box(x-Math.sign(x)*.16,3.319,v,.04,.026,k,'#292328');
    box(x-Math.sign(x)*.153,.019,v,.042,.036,k,'#ac2a39')
  };
  wall(w,b,d);wall(-w,z1,z2);wall(-w-.917,z1,z2);
  for(const z of [z1,z2])solid(-w-.454,h/2,z,1.013,h,.189,c);
  solid(-4.316,h/2,b,16.335,h,.265,c);
  plane(-4.299,.014,(b+d)/2,16.009,d-b,'#c6c3bd',vinyl);
  const cap=3.123;
  box(-4.332,cap+.098,(b+d)/2,16.23,.199,d-b,'#edece6',soffit);
  for(let j=0;j<27;j++)box(-12.249+j*.609,cap-.004,(b+d)/2,.009,.008,d-b,'#b0afab',metal);
  for(let j=0;j<38;j++)box(-4.332,cap-.004,b+.172+j*.61,16.23,.008,.009,'#b0afab',metal);
  for(let x of [3.521,-3.508,-4.917,-12.223]){
    box(x,cap-.002,(b+d)/2,.124,.059,d-b,'#373336',metal);
    for(let j=0;j<9;j++)pin(x,7.811-j*2.531,cap-.027,.731)
  }
  for(let x of [2.168,-.73,-2.783,-6.81,-9.72,-11.711])for(let j=0;j<9;j++){
    const z=7.34-2.418*j;
    box(x,cap-.031,z,.641,.058,.642,'#c3c1b9',metal);
    plane(x,cap-.062,z,.603,.603,'#fffefa',lamp,true)
  }
  for(let j=-3;j<=2;j++)for(let s of sides){
    mount(1.63*j+.34*s-.417,1.591,-14.091,.565,2.386,'ink'+(j*2+(s>0?1:0)+8)%8)
  }
  mount(-3.566,1.698,-.169,1.281,1.955,'ink6',H);
  for(const [i,z] of [1.403,-2.48,-5.874,-7.699].entries()){
    mount(-3.566,1.698,z,1.304,1.957,'ink'+[7,4,1,2][i],H);
    mount(-4.881,1.698,z,1.365,2.142,'ink'+[6,1,2,3][i],-H)
  }
  for(let [i,z] of [7.783,5.437,3.321,.834,-1.597,-3.92,-6.347,-8.711,-11.138,-13.04].entries()){
    mount(3.566,2.178,z,1.308,1.057,'smallArt'+i%4,-H)
  }
  for(let i=0;i<3;i++){
    const z=1.406-i*3.895;
    solid(-5.706,.313,z,.591,.626,.591,'#f1f0e9');
    cylinder(-5.706,.846,z,.125,.427,['#738e9d','#98593a','#5e7368'][i],18,flat,.19);
    cylinder(-5.706,1.061,z,.169,.075,'#96a091',18,flat,.121)
  }
  box(-.914,.017,-2.498,.158,.007,.274,'#ae9267',metal);
  box(-.914,.021,-2.498,.111,.001,.186,'#aaa59a',metal)
}
function meander(id){
  art(id,1802,343,(g,w,h)=>{
    const q=g.createLinearGradient(0,0,w,h);
    q.addColorStop(0,'#881528');q.addColorStop(.69,'#ce2033');q.addColorStop(1,'#ad1c22');
    g.fillStyle=q;g.fillRect(0,0,w,h);
    for(let i=0;i<33;i++){
      g.fillStyle='rgba(232,71,62,.12)';g.beginPath();g.moveTo(1081,90);g.lineTo(i*114-1140,344);g.lineTo(i*114-1114,344);g.fill()
    }
    for(let i=0;i<34;i++){
      g.beginPath();g.moveTo(0,106+i*1.81);g.bezierCurveTo(461,425+i*1.513,1206,161+i*1.917,1804,204+i*1.877);
      g.lineWidth=2.26;g.strokeStyle=i%6?'#f9cb92':'#ffeea7';g.stroke()
    }
    g.fillStyle='#f9daa6';g.fillRect(146,104,28,164);
    for(let i=0;i<7;i++)g.fillRect(123+i*4,104-i*6,75-i*8,5);
    g.fillStyle='#ffdc87';g.textBaseline='middle';g.textAlign='center';g.font='normal 74px "STXingkai",KaiTi,"Microsoft YaHei"';
    g.fillText('红 色 文 化 讲 习 所',1004,127)
  })
}
export function lectureWall(){
  meander('lectureMural');
  // Lateral LED and acoustic battens seen from the entrance aisle.
  box(-12.447,1.862,9.278,.17,1.431,2.312,'#2a2523',metal);
  box(-12.347,1.862,9.278,.074,1.37,2.284,'#bbb7ad',metal);
  print('statistics',-12.274,1.862,9.275,2.215,1.26,H,'#b8b9b3');
  box(-12.665,1.892,-.265,.197,2.617,12.815,'#d96b58');
  box(-12.553,1.831,-.265,.134,2.49,12.806,'#eee7d7');
  print('lectureMural',-12.478,1.847,-.265,12.726,2.222,H,'#ffebe1',lamp);
  for(let i of sides){
    box(-12.494,1.821+i*1.164,-.266,.079,.024,12.76,'#da7e3a',metal);
    box(-12.51,1.827+i*1.192,-.266,.067,.031,12.762,'#ffe09b',lamp)
  }
  block(-12.569,-.237,.306,12.85);
  block(-12.48,8.674,.481,4.508);
  for(let i=-6;i<=6;i++){
    panelPhoto(i*1.769,1.915,-7.433,i===0?1.435:.919,i===0?.824:1.273,i===0?'projector':'album'+(5+(i+12)%11))
  }
  box(0,.473,-7.496,24.255,.938,.178,'#efe4d7');
  box(0,3.447,-7.474,24.247,.041,.057,'#ffd6ab',lamp);
  // Long continuous brown writing surfaces face the left display. Their
  // row ends, with black square legs, are a few cm in from the table tops.
  for(let row=0;row<9;row++){
    const x=-8.802+row*2.28;
    for(let group=0;group<3;group++){
      const z=5.97-5.638*group;
      const width=.71,len=4.25;
      solid(x,.745,z,width,.043,len,'#857668',wood);
      box(x,.688,z,.673,.074,len-.132,'#463d35',metal);
      for(let j=0;j<=4;j++){
        const v=z+(j-2)*1.017;
        for(let s of sides)box(x+s*.304,.362,v,.045,.72,.056,'#493e37',metal);
        box(x,.689,v,.653,.051,.074,'#473f37',metal)
      }
      for(let j=0;j<5;j++){
        const v=z+(j-2)*.825;
        const px=x+.611+(j%3===1?.064:.012);
        instance('seatRose',px,0,v,H,()=>{
          for(let s of sides)for(let t of sides)pipe([s*.242,.018,t*.209],[s*.158,.435,t*.148],.022,'#986347',wood,7,.029);
          box(0,.44,0,.457,.047,.418,'#ce805e');
          for(let j=0;j<7;j++){
            const p=(i,h)=>[(i-3.5)*.067,.449+h*.317,.172+.064*h+.05*cos((i-3.5)*.419)];
            face([p(j,0),p(j+1,0),p(j+1,1),p(j,1)],'#d37f62')
          }
        });
        block(px,v,.503,.486);
        box(x-.331,.773,v,.012,.046,.135,'#f7f5ef');
        box(x-.338,.772,v,.004,.021,.072,'#747984');
      }
    }
  }
}

export function archiveDoor(){
  const c='#4c2429',ed='#331820',r='#6b3739',w=.719;
  // An unequal pair: a narrow inactive leaf and a large arched main leaf.
  block(0,0,1.748,.328);
  box(0,3.105,0,1.718,.83,.189,'#f0efeb');
  for(const k of sides){
    const X=.786*k;
    box(X,1.352,0,.146,2.706,.327,c,wood);
    box(k*.862,1.351,.133,.033,2.697,.073,ed,wood);
    box(k*.811,1.344,.167,.032,2.681,.044,r,wood);
    box(k*.733,1.31,.13,.036,2.588,.041,ed,wood);
    for(let y of [.29,.933,1.637,2.266])pipe([k*.694,y-.079,.137],[k*.694,y+.079,.137],.017,'#37302c')
  }
  box(0,2.621,0,1.714,.166,.314,c,wood);
  for(const [y,z,h,c] of [[2.692,.163,.026,ed],[2.663,.182,.019,r],[2.579,.159,.032,ed]])
    box(0,y,z,1.67,h,.019,c,wood);
  for(let [x,b] of [[-.491,.439],[.228,.98]]){
    box(x,1.278,.004,b,2.554,.227,c,wood);
    for(let j=0;j<3;j++){
      const width=b-.111-j*.041,v=width/2,z=.131+j*.009,u=j*.021,h=2.178-u,col=[ed,r,ed][j];
      for(let s of sides){
        box(x+s*v,1.567,z,.021,1.314-u*2,.018,col,wood);
        box(x+s*v,.473,z,.021,.408-u*2,.019,col,wood);
        for(let k of [.473+s*(.204-u),.887+u])box(x,k,z,width+.022,.019,.017,col,wood)
      }
      for(let i=0;i<18;i++){
        const p=j=>[x+v*(2*j/18-1),h+.128*(1-(2*j/18-1)**2),z];
        pipe(p(i),p(i+1),.012,col,wood,6)
      }
    }
  }
  box(-.248,1.254,.132,.037,2.538,.039,'#542524',wood);
  box(-.162,1.245,.147,.072,.465,.031,'#a36e4b',metal);
  for(let y of [1.047,1.427])pipe([-.162,y,.165],[-.162,y,.211],.026,'#d6a867');
  pipe([-.162,1.031,.203],[-.162,1.426,.203],.016,'#bd905c');
  pipe([-.162,1.247,.217],[-.064,1.146,.22],.014,'#e5bd79');
  pipe([.225,1.693,.109],[.225,1.693,.128],.019,'#a87c51');
  pipe([0,2.778,.099],[0,2.778,.126],.064,'#c29551',metal,23);
  label('302',0,2.782,.129,.095,.061,0,'#e1b66f','#342414');
  box(-1.178,2.421,.123,.431,.212,.038,'#1c3c77',metal);
  label('档案馆',-1.157,2.419,.145,.352,.173,0,'#f4f2ec','#244175');
  face([[-1.384,2.328,.147],[-1.232,2.506,.147],[-1.384,2.506,.147]],'#19397c');
  for(let k of sides){
    box(2.671*k,.053,.104,3.586,.101,.023,'#b3afa9',metal);
    pin(k*2.498,.752,3.342,1.42)
  }
}
export function seminarLeaf(){
  box(.554,.035,0,1.107,.057,.038,'#668688',metal);
  quad(.554,1.224,0,1.101,2.417,'#b8cbc9','磨砂隔板');
  for(let j of [.282,1.906])box(.032,j,.007,.088,.108,.093,'#202734',metal);
  for(let s of sides){
    box(.885,1.143,s*.063,.037,.67,.049,'#251f24',metal);
    for(let y of [.933,1.412])box(.888,y,s*.029,.042,.052,.093,'#191821',metal)
  }
}
