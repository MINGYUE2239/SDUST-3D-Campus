// 24-hour book room. The west wall has a wheeled return chest, a thin
// upright console, a narrow blue vertical reader and a larger white terminal.
// All screen designs and icons are local reconstructions with no live data.
import {frame,instance,box,block,quad,face,pipe,print,label,facility,tally,PI,H,
  metal,sides,alum,steel,iron,lamp,white,flat} from './hall-kit.mjs';
import {art,artUV} from './hall-prints.mjs';
import {basket} from './hall-lift.mjs';
const blue='#114da6',light='#ebeeee',grey='#898f95',charcoal='#243038';
function deskConsole(){
  box(0,.044,0,.547,.081,.523,'#bcbfc2',metal);
  for(let j=0;j<4;j++)box(0,.084+j*.031,.01-j*.023,.518-j*.014,.033,.466-j*.057,light);
  box(0,.576,-.104,.22,.866,.147,'#e1e3e3',metal);
  box(-.097,.577,-.023,.013,.753,.023,alum,metal);
  box(0,.955,.055,.536,.082,.51,light,metal);
  box(0,.948,.063,.54,.022,.512,blue,metal);
  box(0,.999,.094,.488,.011,.399,'#d2d6d5',metal);
  box(0,1.332,-.115,.514,.714,.108,'#919ba7',metal);
  quad(0,1.341,-.058,.467,.654,'#24292f','黑镜钢');
  quad(0,1.351,-.055,.428,.599,'#343743','黑镜钢');
  box(0,1.66,-.055,.026,.011,.016,'#111218',metal);
  quad(0,1.011,-.048,.056,.009,'#b7c3ca',metal);
  box(.144,1.009,.175,.111,.019,.119,'#435460',metal);
  box(.144,1.021,.189,.082,.004,.013,'#afd6ff',lamp)
}
function blueReader(){
  box(0,.089,0,.336,.172,.388,blue,metal);
  box(0,.882,-.067,.321,1.549,.241,blue);
  box(0,1.178,.091,.329,.723,.261,'#215ab3');
  box(0,1.193,.217,.283,.589,.021,white,metal);
  label('自助服务',0,1.412,.231,.256,.078,0,blue);
  for(let i=0;i<5;i++){
    box(-.103,1.299-i*.076,.233,.024,.023,.013,blue);
    box(.022,1.306-i*.076,.232,.181,.009,.011,grey);
    box(0,1.28-i*.076,.232,.14,.007,.011,grey)
  }
  box(0,1.562,.091,.303,.062,.229,'#314153',metal);
  box(.036,1.599,.105,.091,.013,.127,'#a8c0d6',metal);
  box(-.081,1.606,.091,.05,.014,.041,'#a9e2de',lamp);
  box(0,1.635,-.02,.169,.029,.091,charcoal,metal);
  for(let j=0;j<4;j++)box(0,.349+.057*j,.052,.122,.031,.008,'#4278c8')
}
function whiteReader(){
  box(0,.225,0,.642,.439,.421,blue);
  box(0,.039,0,.66,.073,.449,'#143b85',metal);
  box(0,.746,-.06,.63,.606,.294,light);
  for(const s of sides){
    const x=s*.315;
    face([[x,.444,.214],[x,.998,.131],[x,.998,.084],[x,.444,.085]],light,flat,undefined,undefined,s<0)
  }
  face([[-.315,.444,.214],[.315,.444,.214],[.315,.998,.131],[-.315,.998,.131]],light);
  for(let j=0;j<26;j++){
    const p=t=>[.084*Math.sin(t*PI/15),.742+.084*Math.cos(t*PI/15),.18-.0123*Math.cos(t*PI/15)];
    pipe(p(j+2),p(j+3),.011,white,lamp,6)
  }
  pipe([0,.749,.184],[0,.838,.171],.012,white,lamp);
  box(0,.993,.111,.612,.057,.172,'#d9dedd',metal);
  box(0,1.031,.128,.449,.021,.116,'#77858e',metal);
  for(let j=-6;j<=6;j++)for(let i=0;i<3;i++)box(j*.029,1.044,.097+i*.029,.025,.009,.023,'#bfbfc0');
  for(const s of sides)box(s*.284,1.066,.047,.048,.183,.142,light);
  box(0,1.074,-.061,.577,.152,.116,'#88979e',metal);
  box(0,1.106,.039,.412,.024,.132,'#516576',metal);
  box(0,1.476,-.102,.623,.681,.149,light);
  const q=(w,h,z,mat,c,tex,uv)=>{
    const a=h*.5;
    face([[-w*.5,1.443-a,z+.198*a],[w*.5,1.443-a,z+.198*a],[w*.5,1.443+a,z-.198*a],[-w*.5,1.443+a,z-.198*a]],c,mat,tex,uv)
  };
  for(const s of sides){
    const x=s*.312;
    face([[x,1.155,.139],[x,1.731,.025],[x,1.731,-.044],[x,1.155,-.044]],light,flat,undefined,undefined,s<0)
  }
  q(.625,.576,.082,flat,light);
  q(.538,.384,.089,metal,charcoal);
  art('terminal:101',423,283,(g,w,h)=>{
    g.fillStyle='#dcebdc';g.fillRect(0,0,w,h);g.fillStyle='#347ca8';g.fillRect(0,0,w,46);
    g.fillStyle=white;g.font='bold 24px "Microsoft YaHei"';g.fillText('图书馆   /   自助服务',21,31);
    g.fillStyle='#688497';g.fillRect(0,241,w,42);
    for(let i=0;i<4;i++){
      const x=19+i*99;g.fillStyle=['#abced1','#a3d2be','#e3c798','#a2c5d5'][i];g.fillRect(x,72,87,137);
      g.fillStyle='#f9f8ea';g.fillRect(x+22,98,43,43);g.fillRect(x+14,168,59,9)
    }
  });
  const {tex,uv}=artUV('terminal:101');
  q(.482,.321,.095,lamp,'#f0faff',tex,uv);
  label('自助终端',0,1.763,-.023,.227,.058,0,light,'#5f6c7e')
}
function returnChest(){
  for(const s of sides)for(const t of sides){
    const x=.322*s,z=.175*t;
    box(x,.114,z,.069,.081,.062,steel,metal);
    pipe([x-.036,.077,z],[x+.036,.077,z],.057,'#292d34',metal,12);
    pipe([x-.041,.077,z],[x+.041,.077,z],.033,alum,metal,12)
  }
  box(0,.463,0,.746,.647,.457,'#d7dcdd',metal);
  box(0,.771,0,.773,.047,.481,alum,metal);
  box(0,.803,.034,.629,.021,.142,'#586065',metal);
  box(0,.817,.039,.593,.009,.086,'#252c31',metal);
  for(const s of sides){
    box(s*.359,.448,.226,.018,.603,.032,'#969998',metal);
    box(s*.241,.699,.239,.071,.076,.027,grey,metal);
    box(s*.241,.706,.263,.044,.017,.027,iron,metal)
  }
  label('还书箱',0,.469,.232,.316,.114,0,'#d9dddd','#5674a1');
  label('BOOK RETURN',0,.382,.232,.286,.057,0,'#d9dddd','#5674a1')
}
export function bookhouseMachines(){
  const set=[['cart',3.531,1.561,.783,.486,returnChest],
    ['screen',2.796,1.523,.557,.62,deskConsole],
    ['column',2.182,1.633,.342,.448,blueReader],['opening',1.478,1.572,.665,.468,whiteReader]];
  for(const [id,x,z,w,d,make] of set){
    instance('utility:terminal:'+id,x,0,z,PI,make);
    block(x,z,w,d)
  }
  tally('书屋设备',set.length);basket(.376,1.575,PI);
  facility('kiosk-101','书屋 · 自助机与回收箱',1.142,-.411,2.693,-.31,77,'设备','设备外形参考云浏览，屏幕为示意')
}
