// 8F. In PjtE34aZL the right-hand bay has low sloping display racks,
// a blue-footed kiosk, two cylinders beside the column and a plain return.
// IqzElueoz supplies the frontal stand, long window row and glazed return.
// The junction between these two views is an estimate: no measured wall plan.
import {H,PI,sides,room,frame,box,block,face,plane,quad,solid,cylinder,pipe,instance,
   wood,white,alum,steel,metal,lamp,flat,vinyl,soffit,marble,cream,milk,
   print,spot,mark,zone,black,tally} from './hall-kit.mjs';
import {art,artUV} from './hall-prints.mjs';
import {table} from './hall-furniture.mjs';
import {beam,pier,clear} from './hall-shell.mjs';

function issues(){
  // Original, schematic magazine graphics. Keep the irregular pattern of
  // singles and gaps without reproducing any real publisher's cover.
  for(let k=0;k<14;k++)art('issue'+k,116,150,(g,w,h)=>{
    const bg=['#f4f1eb','#f9faf4','#ebeaea','#262a3d','#e5e2de','#244d66','#9a2b22','#efe5d8','#dce9ee','#6b8d8b','#f5f7f3','#f9f9f8','#b79964','#656890'][k];
    const fg=[3,5,6,9,12,13].includes(k)?'#f7f4e8':['#b51e28','#b44848','#24282a'][k%3];
    const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
    rect(0,0,w,h,bg);rect(0,0,3,h,'#12142352');rect(4,1,1,h,'#fffcfa7f');
    if(k===0||k===1){
      g.save();g.translate(44,0);g.rotate(k===1?.193:-.052);
      g.fillStyle=k?'#248885':'#b42b26';
      g.beginPath();g.moveTo(5,5);g.bezierCurveTo(45,8,-35,38,30,58);g.lineTo(37,75);g.bezierCurveTo(-13,58,-12,42,5,5);g.fill();
      for(let j=0;j<23;j++)rect(48,(j+2)*5,4+j%4,3,fg);
      g.restore()
    }else{
      g.fillStyle=fg;g.font='bold 16px "Microsoft YaHei"';
      g.fillText(['阅览','艺术','读书','光影','山海','文化','前沿','视野','科学','自然','城市','人文','文摘','旅行'][k],8,21);
      rect(9,28,92,1,fg);
      for(let j=0;j<(k%3?5:10);j++)rect(9,35+j*5,82-(j*31+k*4)%54,1.5,fg);
      if(k%3!==2)rect(11,66,w-23,59,['#313845','#d1c2a8','#98999e'][k%3]);
      for(let j=0;j<27;j++){
        const a=j*.4+k;
        rect(49+Math.sin(a)*25,96+Math.cos(a*2.12)*22,9,7,[fg,'#d8caa0','#a85247','#6d95a2'][j%4]);
      }
    }
    rect(73,132,37,13,'#f6f5e9');
    for(let j=0;j<11;j++)rect(77+j*2.6,135,1+(j%2)*.5,8,'#555352')
  })
}
function display(x,z,a,id){
  block(x,z,1.873,.894,a);
  instance('case:display:'+id,x,0,z,a,()=>{
    const grey='#c5c5c1',ivory='#e9e8e5';
    box(0,.587,0,1.83,1.041,.061,'#cac9c4');
    for(let u of [-.92,0,.92])box(u,.572,0,.034,1.081,.891,ivory,metal);
    box(0,.063,0,1.861,.105,.882,'#cbc9c5',metal);
    box(0,1.114,0,1.873,.034,.891,ivory,metal);
    for(let s of sides)for(let j=0;j<3;j++){
      const y=.124+.324*j;
      box(0,y,.21*s,1.825,.027,.46,ivory);
      box(0,y+.021,.441*s,1.828,.034,.016,grey,metal);
      for(let k of sides){
        const u=k*.462;
        const p=(x,v,d=0)=>[u+x*s,y+.022+v,s*(.418-.452*v+d)];
        face([p(-.442,0),p(.442,0),p(.442,.292),p(-.442,.292)],'#eae9e7',flat,undefined,undefined,false,[1,1,.765,.765]);
        for(let i=-1;i<=1;i++){
          const ix=3*(2-j)+i+1;
          let cover=(id*3+ix+(k>0?7:1)+(s<0?4:0))%14;
          if(id===0&&s>0)cover=(k<0?[-1,0,-1,-1,1,2,-1,-1,-1]:[3,4,5,10,7,8,6,11,13])[ix];
          if(cover<0||(id===2&&ix%4===2))continue;
          const cx=i*.276+.011*Math.sin(ix*31+id),w=.101+(ix%4)*.008;
          const {tex,uv}=artUV('issue'+cover);
          face([p(cx-w,.003,.011),p(cx+w,.003,.011),p(cx+w,.249,.011),p(cx-w,.249,.011)],white,'导视',tex,uv);
        }
        box(u,y+.028,.438*s,.875,.036,.013,'#eeeee9',metal);
        box(u,y+.299,.294*s,.873,.013,.025,'#9fa3a2',metal)
      }
    }
    for(let s of sides)for(let k of sides)box(s*.802,1.144,k*.336,.095,.031,.104,'#8c8e8f',metal)
  });
  tally('斜面报刊架')
}
function extinguisher(x,z){
  instance('redCylinder',x,0,z,0,()=>{
    cylinder(0,.249,0,.079,.432,'#b32220',14);
    cylinder(0,.487,0,.032,.061,'#c6342d',14,metal,.079);
    cylinder(0,.534,0,.024,.049,'#88807a',10,metal);
    box(-.037,.559,0,.156,.015,.021,'#302e2d',metal);
    pipe([.031,.51,.009],[.089,.413,.041],.009,'#322f32',flat,6);
    pipe([.089,.413,.041],[.08,.113,.043],.009,'#322f32',flat,6);
    quad(0,.362,.08,.069,.114,'#e0dcce')
  });
  block(x,z,.182,.182)
}
export function stackPier(x,z,h){
  pier(x,z,h,1.045,.986);
  box(x,1.691,z+.501,.125,.151,.022,'#b12b22',metal);
  box(x,1.552,z+.501,.122,.111,.021,'#787d7e',metal);
  for(let i=0;i<2;i++)extinguisher(x-.415+i*.194,z+.605)
}
function kiosk(x,z){
  frame(x,z,-.241,()=>{
    block(0,0,.816,.571);
    box(0,.145,0,.697,.284,.524,'#164596');
    box(0,.641,-.061,.572,.798,.341,'#dedede');
    box(0,.991,.098,.61,.112,.271,'#e9eaed',metal);
    box(0,1.021,.231,.416,.032,.022,'#41454b');
    box(0,.806,.128,.369,.055,.055,'#9d9fac',metal);
    for(let s of sides){
      box(.264*s,1.148,-.073,.042,.542,.167,'#ececec',metal);
      box(.284*s,.741,.088,.041,.299,.072,'#dadadb');
    }
    box(0,1.331,-.012,.607,.448,.107,'#e3e3e4',metal);
    box(0,1.324,.045,.492,.312,.033,'#3f4851',metal);
    print('monitor',0,1.324,.069,.453,.278,0,'#e4eaff',lamp);
    for(let i=0;i<16;i++){
      const p=t=>[.073*Math.sin(t*PI/8),.571+.073*Math.cos(t*PI/8),.129];
      pipe(p(i),p(i+1),.01,'#f3ffff',lamp,6)
    }
  })
}

// North entrance, right bank. Local aisle runs east towards a white return.
export function periodicalRoom(){
  const h=clear(8);
  room(8,'报刊阅览区');issues();
  zone('报刊阅览区',12.36,-18.215,8.15,8.327);
  zone('报刊阅览区',19.27,-27.25,22.08,9.76);
  mark('报刊阅览',10.704,-22.31);
  plane(12.36,.021,-18.215,8.15,8.327,'#cbc9c8',vinyl);
  plane(19.27,.021,-27.25,22.08,9.76,'#cbc9c8',vinyl);
  stackPier(8.273,-20.014,h);
  kiosk(7.632,-18.879);
  for(let j=0;j<3;j++)display(9.718,-16.467-j*1.728,0,1+j);
  for(let j=0;j<2;j++)table(14.42,-15.879-j*2.181,0,'green',3);
  frame(7.68,-23.89,-H,()=>{
    display(0,-5.011,0,0);
    for(let i=0;i<8;i++)display(0,-6.842-i*1.832,0,i%4+1);
    // This room is already rotated. The table long axis runs towards the
    // window, keeping adjacent 3.33 m desks out of each other's footprints.
    for(let j=0;j<9;j++)table(-4.718,-2.481-j*2.315,0,'green',4);
    // Six-place desks turn along the return window. Keep the chairs clear
    // of the blinds and leave a full cross aisle in front of the lift core.
    for(let i=0;i<2;i++)table(2.348,-4.821-i*2.179,H,'green',2);
    for(let j=0;j<3;j++)pier(-6.841,-8.32-j*6.687,h,.782,.78);
    // A dark vertical return between the tables and the lift core.
    for(let i=0;i<4;i++){
      const z=-7.946+1.42*i;
      box(3.533,1.644,z,.114,3.262,1.412,'#464653',metal);
      quad(3.47,1.66,z,1.321,2.905,'#696d73','百叶',-H);
      box(3.453,2.64,z,.044,.073,1.415,'#31343c',metal);
      box(3.447,2.882,z,.047,.037,1.428,'#ababad',metal)
    }
    block(3.529,-5.816,.197,5.681);
    box(3.538,3.341,-5.816,.27,.402,5.68,'#e7e6e2');
    box(-2.441,1.781,-23.031,2.016,3.469,.094,'#d9d9d7');
    print('dial',-2.447,1.952,-22.977,.463,.463);
    spot('news','报刊阅览区',.023,-2.238,-.014,-.072,'IqzElueoz',87);
  });
  // Drop below the generic top storey grid so no strip lamps cross
  // this square-panel reading zone.
  box(18.019,h-.207,-24.329,25.408,.101,15.554,'#dcd9da',soffit);
  for(let j=-20;j<=20;j++)box(18.019+j*.604,h-.258,-24.329,.004,.004,15.554,'#969597',flat);
  for(let j=-12;j<=12;j++)box(18.019,h-.258,-24.329+j*.604,25.408,.004,.004,'#98969a',flat);
  for(let j=-5;j<=5;j++)for(let k=-3;k<=3;k++){
    const x=17.994+2.31*j,z=-24.32-2.137*k;
    if((j+2*k+25)%11===0){
      box(x,h-.27,z,.491,.049,.317,'#d0cecd',metal);
      for(let l=-5;l<=5;l++)box(x,h-.301,z+.021*l,.383,.016,.011,'#53565e',metal);
    }else{
      box(x,h-.264,z,.613,.031,.621,'#bcbcbf',metal);
      plane(x,h-.282,z,.571,.569,'#fffefc',lamp,true)
    }
    if((j+3*k+29)%7===0)cylinder(x+1.028,h-.29,z+.465,.067,.06,'#cecbc8',9);
  }
}
