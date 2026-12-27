// The scan path changes direction several times on the way from the
// west stair to the transverse hall. Only the public face of closed bays
// is represented. Their interiors and contents are unknown.
import {H,PI,sides,room,frame,box,solid,mark,zone,metal,marble,soffit,label} from './hall-kit.mjs';
import {clear} from './hall-shell.mjs';
import {linear,disc,airslot} from './hall-ceilings.mjs';
import {panelPhoto} from './hall-exhibits.mjs';
import {shrub} from './hall-furniture.mjs';

function returnWall(x1,z1,x2,z2,h,finish='#eeece4'){
  const x=(x1+x2)*.5,z=(z1+z2)*.5,w=x2-x1,d=z2-z1;
  solid(x,h/2,z,w,h,d,finish);
  box(x,.054,z,w+.024,.108,d+.024,'#96938f',metal)
}
function passageLights(x,z,a,length,h,span){
  frame(x,z,a,()=>{
    const n=Math.ceil(length/3.055);
    box(0,h-.136,0,span,.151,length,'#ebe9e1',soffit);
    for(let j=0;j<n;j++){
      const v=length*((j+.5)/n-.5);
      linear(0,v,h-.224,1.077,.172,H);
      if(j%3===1)airslot(.791,v+.427,h-.227,0,.186,.687);
      if(j%3===2)disc(-.668,v-.58,h-.23)
    }
    for(let k of sides){
      box((span/2-.088)*k,h-.222,0,.012,.011,length,'#a7a49d',metal);
      box((span/2-.053)*k,h-.229,0,.012,.015,length,'#eee8da',marble);
    }
    for(let j=1;j<n*3;j++)box(0,h-.216,length*(j/(n*3)-.5),span,.008,.008,'#c3c1b9',metal);
  })
}

function crossSign(x,z,a,h,textA,textB){
  frame(x,z,a,()=>{
    const top=2.937;
    for(const s of sides)box(s*.891,(h+top)/2,0,.015,h-top,.018,'#4a5054',metal);
    box(0,top-.164,0,2.427,.343,.073,'#c9cccb',metal);
    box(0,top-.164,0,2.412,.328,.087,'#f3f4f6');
    for(const s of sides){
      const tag=s>0?textA:textB;
      label(tag,0,top-.158,.049*s,2.333,.267,s>0?0:PI,'#f2f4f4','#243b6d')
    }
  })
}

export function lowerPassages(door){
  const h=clear(1);
  room(1,'西侧环廊');
  // The western corner of the tower has an L-shaped through-route.
  returnWall(-40.86,11.622,-29.387,19.655,h);
  returnWall(-40.86,4.937,-34.256,11.622,h);
  returnWall(-30.982,22.881,-25.753,29.019,h);
  door(-29.301,15.843,H,h,'',1.441,true);
  door(-35.393,19.752,0,h,'',1.511,true);
  door(-31.191,19.752,0,h,'',1.364,true);
  door(-28.438,22.786,PI,h,'',1.653,true);
  for(let j=0;j<3;j++)panelPhoto(-25.87,1.722,19.203+1.317*j,.931,.722,'campus'+(j+6),-H);
  passageLights(-27.61,15.734,0,10.712,h,3.385);
  passageLights(-35.019,21.317,H,11.688,h,2.912);
  passageLights(-41.927,23.283,0,12.218,h,1.91);
  passageLights(-62.303,21.137,0,19.69,h,3.475);
  passageLights(-51.797,29.693,H,18.497,h,2.755);
  zone('西侧回廊',-27.54,15.519,3.441,12.044);
  crossSign(-27.312,4.633,0,h,'↑  北侧门厅      24 小时自习室  ↑','↑  西侧门厅      木阶梯  ↑');
  room(1,'一层北侧支廊');
  returnWall(-54.101,-36.532,-42.649,-22.538,h);
  returnWall(-39.382,-29.375,-28.959,-22.541,h);
  returnWall(-54.101,-19.252,-28.952,-11.094,h);
  returnWall(-57.887,-5.603,-31.661,2.814,h);
  for(const u of [-51.982,-46.135,-38.417,-32.756]){
    door(u,-19.347,PI,h,'',1.342,true);
    panelPhoto(u+.582,1.592,-22.407,1.372,.859,'campus'+(Math.floor(-u)%15),0)
  }
  passageLights(-40.023,-20.89,H,23.949,h,2.988);
  passageLights(-41.018,-25.994,0,6.62,h,2.883);
  for(const s of sides){
    const x=s*27.489;
    passageLights(x,-19.389,0,15.989,h,3.174);
    crossSign(x,-14.291,0,h,'↑  北侧门厅        24 小时书屋  ↑','↑  24 小时自习室        报告厅  →')
  }
  room(1,'一层东侧接待走廊');
  // Closed A–C doors follow the north side of the lecture foyer.
  returnWall(29.263,-29.387,40.848,-11.046,h);
  returnWall(45.69,-30.228,68.63,-11.042,h);
  returnWall(34.247,-5.612,39.332,3.555,h);
  door(36.961,-5.716,PI,h,'接待室',1.432,true);
  for(const [x,name] of [[44.723,'接待室 C'],[50.69,'接待室 B'],[56.86,'接待室 A']]){
    door(x,-5.282,PI,h,name,1.471,true);
    for(const s of sides)box(x+s*2.871,1.855,-5.204,.018,3.696,.015,'#b9af9f',metal)
  }
  for(const [i,u] of [33.482,38.307,48.654,54.11,59.816,64.852].entries()){
    door(u,-10.943,0,h,'',1.511,true);
    panelPhoto(u+1.617,1.611,-10.911,.841,1.176,'campus'+(i+3),0)
  }
  for(let j=0;j<4;j++)door(45.59,-14.236-j*4.877,-H,h,'',1.404,true);
  passageLights(43.429,-20.621,0,19.298,h,4.075);
  passageLights(54.928,-32.304,H,26.966,h,3.89);
  passageLights(47.91,-8.274,H,37.531,h,4.937);
  crossSign(41.136,-8.309,H,h,'↑  24 小时自习室     北侧门厅  ↑','↑  报告厅      东侧门厅  ↑');
  shrub(67.464,-10.072,1.142);
  // The smaller lecture room is distinct from the tiered auditorium.
  room(1,'一号报告厅外廊');
  returnWall(25.742,14.178,30.849,29.019,h);
  returnWall(30.845,14.176,34.061,23.036,h);
  door(28.172,14.062,PI,h,'1 号报告厅',1.639,true);
  for(const z of [16.311,20.906])panelPhoto(34.196,1.636,z,1.754,1.027,'campus'+(z>18?12:14),H);
  mark('1 号报告厅',28.321,14.571);
  zone('一号报告厅外廊',30.365,11.262,7.595,5.223)
}
