// Passenger cars in the pairs that already exist on the public plans.
// North banks start at 1, SW at 2, SE at 3. Floors above 8, lower decks
// and secondary service lifts are not visitor destinations.
import {plan,frame,box,solid,pipe,quad,plane,print,label,instance,block,tally,placement,facility,zone,
  sides,PI,H,metal,flat,steel,iron,black,white,milk,wood,lamp,marble,soffit} from './hall-kit.mjs';
import {rim,joinRings} from './hall-soft.mjs';
const rock='深啡洞石',skin='电梯门钢',smoke='#34363e',satin='#a9a8a2',stone='#6f5f5b',dark='#5a534f';
function arch(){
  // Portal sits in the painted wall, not in a continuous dark dado.
  for(const s of sides){
    box(s*.757,1.68,.024,.248,3.36,.187,stone,rock);
    box(s*.742,1.169,-.153,.207,2.338,.371,dark,rock);
    box(s*.633,1.172,-.267,.026,2.344,.128,'#5c5b58',skin);
    box(s*.85,1.68,.127,.041,3.366,.036,'#7a6961',rock);
    box(s*.645,1.191,.113,.013,2.382,.013,'#a18b7e',metal);
    for(const y of [.59,1.18,1.77,2.365,2.879])box(s*.762,y,.118,.228,.004,.003,'#4d4342',metal)
  }
  box(0,2.873,.026,1.287,.973,.187,stone,rock);
  box(0,2.372,-.115,1.371,.076,.438,dark,rock);
  box(0,2.355,-.308,1.301,.052,.116,'#565355',metal);
  box(0,2.421,.13,.391,.099,.026,'#292943',metal);
  box(0,2.421,.146,.321,.071,.008,'#5b71aa',lamp);
  box(0,3.33,.069,1.593,.067,.104,'#675c58',rock);
  box(0,.013,-.066,1.279,.021,.454,'#756965',rock);
  box(0,.022,-.348,1.296,.024,.251,satin,metal);
  for(let i=0;i<4;i++)box(0,.036,-.431+.051*i,1.293,.004,.009,'#545452',metal)
}
function car(){
  // A narrow door pocket, a separate inner reveal and a quarter-round
  // handrail return make the two sides visibly different when boarding.
  const width=2.089,z=-1.429;
  box(0,.014,z,width,.029,2.142,'#3d3a36',marble);
  plane(0,.03,z,1.922,1.912,'#d5caba',marble);
  plane(0,.031,z,1.799,1.792,'#a19783',metal);
  plane(0,.032,z,1.772,1.765,'#e1dcd1',marble);
  box(0,2.581,z,width,.061,2.155,'#3c3b37',metal);
  for(let i=0;i<3;i++){
    const u=(i-1)*.651;
    plane(u,2.545,z,.62,1.963,'#edece6',soffit,true);
    for(let k of sides){
      box(u,2.538,z+.923*k,.617,.013,.087,'#525251',metal);
      for(let a=-1;a<=1;a++)box(u,2.529,z+k*.924+.019*a,.581,.005,.009,'#242427',metal)
    }
    if(i===1){
      plane(0,2.531,z,.55,1.67,'#aaa590',metal,true);
      for(let j=-3;j<=3;j++)plane(0,2.529,z+.228*j,.515,.211,'#fffbea',lamp,true)
    }else{
      for(let k of sides)plane(u+k*.197,2.532,z,.041,1.706,'#fffef2',lamp,true)
    }
  }
  for(const s of sides){
    box(s*1.044,1.28,z,.066,2.524,2.231,'#4f5050',metal);
    box(s*.845,1.276,-.392,.445,2.523,.092,'#888782',skin);
    for(let j=-1;j<=1;j++){
      box(1.003*s,1.342,z+j*.641,.036,2.335,.629,j===0?'#c5c3bb':'#aea9a2',skin);
      box(s*.985,1.35,z+j*.641+.314,.009,2.31,.007,'#d2cec5',metal)
    }
    box(s*.996,.102,z,.047,.148,2.033,'#6b6862',skin);
    for(const k of sides){
      const t=z+.686*k;
      pipe([s*.992,.933,t],[s*.887,.933,t],.022,steel,metal,10);
      pipe([s*.983,.933,t],[s*.973,.933,t],.048,satin,metal,14)
    }
    pipe([s*.888,.933,z-.692],[s*.888,.933,z+.692],.0235,'#c9cacf',metal,12);
    box(s*.952,1.304,-2.411,.078,2.455,.111,'#716e67',skin);
    box(s*.943,1.312,-2.351,.026,2.434,.014,'#fff4df',lamp);
    box(s*.62,1.161,-.373,.037,2.314,.162,iron,metal)
  }
  box(0,1.286,-2.467,width,2.548,.081,'#565555',metal);
  for(const s of sides)box(.466*s,1.276,-2.397,.926,2.479,.051,'#b8b8b2',skin);
  box(0,1.755,-2.364,1.466,1.022,.024,'#d6d6d0',metal);
  quad(0,1.757,-2.349,1.411,.971,'#a9b3b3','银镜玻璃');
  for(let k of sides)pipe([k*.698,.934,-2.385],[k*.698,.934,-2.261],.021,steel);
  pipe([-.711,.934,-2.264],[.711,.934,-2.264],.024,'#cec9c5',metal,10);
  box(0,2.436,-.4,1.328,.253,.063,'#aaa6a1',skin);
  box(0,2.414,-.44,.522,.176,.024,'#21232d',metal);
  // Cab controls face inward. Mechanical rings and raised Braille dots
  // are geometry, small numerals use an original typeset atlas.
}
function controls(){
  frame(-.804,-.465,PI,()=>{
    box(0,1.435,0,.256,1.454,.039,'#74746f',skin);
    box(0,1.435,.022,.243,1.443,.011,'#c9c8c2',metal);
    box(0,1.921,.032,.198,.241,.022,'#20242a',metal);
    for(let j=0;j<4;j++)for(let k=-3;k<=3;k++)box(k*.019,1.681+.018*j,.031,.007,.006,.005,'#484847');
    for(let j=0;j<5;j++)for(let i=0;i<2;i++){
      const x=(i-.5)*.104,y=.884+.138*j;
      pipe([x,y,.034],[x,y,.047],.038,'#464744',metal,16);
      pipe([x,y,.047],[x,y,.052],.0298,'#c6c0b5',metal,16);
      const id=j?String((j-1)*2+i+1):i?'▶◀':'◀▶';
      label(id,x,y,.053,.041,.037,0,'#c6c0b5','#292423');
      for(let t of [-1,1])box(x+t*.005,y-.05,.035,.004,.005,.006,'#77746f',metal)
    }
    pipe([0,1.563,.038],[0,1.563,.052],.034,'#bfa354',metal,20);
    label('铃',0,1.563,.053,.039,.037,0,'#bc9d51','#2f291a')
  });
  frame(.807,-.462,PI,()=>{
    box(0,1.683,.01,.207,.315,.022,iron,metal);
    quad(0,1.684,.024,.189,.294,'#f3f0de');
    label('乘梯提示',0,1.783,.027,.163,.04,0,'#1d4778');
    for(let i=0;i<9;i++)box(-.01*(i%3),1.733-i*.018,.027,.153-.021*(i%3),.003,.002,'#5e6b74')
  })
}
export function basket(x,z,a=0){
  frame(x,z,a,()=>{
    instance('utility:bin',0,0,0,0,()=>{
      const bottom=rim(0,.018,0,.316,.301,.027),top=rim(0,.527,0,.393,.338,.029);
      joinRings(bottom,top,'#2a2e36',flat);
      box(0,.017,0,.313,.022,.281,'#1c2026');
      box(0,.54,0,.427,.049,.371,'#1e2226');
      box(0,.588,0,.379,.066,.337,'#424854');
      label('PUSH',0,.584,.17,.155,.052,0,'#232937','#f4f2ec');
      box(0,.624,0,.276,.008,.223,'#1b1e23');
      box(0,.628,0,.229,.008,.156,'#111319');
      label('其他垃圾',0,.293,.172,.225,.058,0,'#292f3b','#ededee');
      label('OTHER WASTE',0,.238,.17,.213,.03,0,'#292f3b','#ededee');
      for(let j=-1;j<=1;j++)box(j*.023,.39,.169,.009,.063,.006,'#d0d5d9');
      box(0,.433,.169,.092,.006,.006,'#e0e0e0')
    });block(0,0,.418,.361);tally('废纸篓')
  })
}

function doorLeaf(dir){
  // Rest pose in the GLB is open, to keep the cabin viewable offline in a DCC.
  instance('slide:lift:'+dir,0,0,0,0,()=>{
    box(dir*.963,1.183,-.337,.638,2.313,.055,dir>0?'#b6b4af':'#afada9',skin);
    box(dir*.649,1.18,-.337,.009,2.31,.061,'#484545',metal);
    for(let i=0;i<2;i++){
      const depth=i?-.367:-.307;
      box(dir*.684,1.181,depth,.003,2.274,.002,'#8e8982',metal);
      box(dir*.69,1.181,depth,.003,2.274,.002,'#c8c4be',metal);
      box(dir*.963,.052,depth,.627,.019,.003,'#77736d',metal)
    }
  })
}
function hallCall(){
  box(0,1.314,.042,.186,.642,.077,'#ada8a3',skin);
  box(0,1.314,.086,.157,.603,.017,'#555258',metal);
  box(0,1.512,.099,.138,.161,.016,'#15233d',metal);
  for(const k of sides){
    const y=1.209+k*.086;
    pipe([0,y,.092],[0,y,.109],.05,'#bcbbb9',metal,20);
    pipe([0,y,.109],[0,y,.113],.04,'#8ddefd',lamp,20);
    pipe([0,y,.113],[0,y,.117],.033,'#b6b6b4',metal,20);
    label(k<0?'▼':'▲',0,y,.118,.047,.047,0,'#b6b6b4','#162b45')
  }
}
export function pairedCars(f,s,k,u,side,h){
  const key=(k<0?'n':'s')+(s<0?'w':'e'),name=(s<0?'西':'东')+(k<0?'北':'南');
  const tint='#e4dfd8',edge=side/2;
  function fill(x0,x1,d=2.58){
    solid((x0+x1)/2,h/2,-d/2,x1-x0,h,d,tint,marble);
    box((x0+x1)/2,.065,.009,x1-x0,.13,.018,'#918375',marble)
  }
  fill(-edge,u-2.548);fill(u-.408,u+.408);fill(u+2.548,edge);
  for(const dir of sides){
    frame(u+dir*1.478,0,0,()=>{
      for(const j of sides){
        fill(j<0?-1.07:.635,j<0?-.635:1.07,.305);
        block(j*.856,-.125,.475,.49);
        block(j*.979,-1.435,.226,2.229);
        doorLeaf(j)
      }
      block(0,-2.411,2.148,.333);
      box(0,(h+2.336)/2,-.147,2.14,h-2.336,.294,tint,marble);
      instance('lift:car',0,0,0,0,()=>{arch();car();controls()});
      label(f+' F',0,2.421,.154,.163,.065,0,'#193665','#e1fcff');
      label(f+' F',0,2.414,-.457,.281,.145,PI,'#1a2028','#c7edff');
      label(f+' F',-.804,1.92,-.512,.163,.116,PI,'#192131','#c7edff');
      plan.mirrors.push({...placement(0,-2.349),y:1.757,w:1.411,h:.971});
      const id=key+(dir<0?'L':'R');
      plan.lifts.push({...placement(0,0),id,name:name+'厅'+(dir<0?'左':'右')+'梯'});
      zone(name+'电梯',0,-1.403,2.1,2.266);
      if(dir===-1){
        facility('lift-'+key+'-'+f,name+'电梯厅',0,1.892,.056,-.12,80,'电梯','靠近开门，走入轿厢选择楼层');
        if(s===1&&k===-1)facility('cab-'+f,'电梯轿厢',.225,-1.817,PI+.34,-.146,91,'电梯','在轿厢内选择目的楼层')
      }
      tally('客梯层站')
    })
  }
  instance('lift:call',u,0,0,0,hallCall);
  label(String(f),u,1.514,.113,.091,.119,0,'#15233d','#9fdcff');
  basket(u,.242);
  block(u,0,.2,.196)
}
