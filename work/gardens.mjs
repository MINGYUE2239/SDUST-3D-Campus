// Smaller natural and cultural landscapes either side of the library.
import {PI,cos,sin,group,face} from './mesh.mjs';
import {frame,sides,keepClear,seeded,inscription} from './site-kit.mjs';
import {arc,bed,concrete,white,plaqueRock} from './streetscape.mjs';
import {readerSeat} from './morning.mjs';
import {roof} from './stonework.mjs';
import {grove} from './memorial-garden.mjs';
const R=seeded(268769);
function bench(A,x,z,t){
 let B=A.sub(x,z,t);
 for(let s of sides)B.b(.944*s,.358,0,.336,.581,.634,'#adada2');
 for(let j=-1;j<=1;j++)B.b(0,.633,.162*j,2.282,.109,.134,'#835839');
 B.block(0,0,2.26,.483)
}
export function garden(data,block){
 grove(data,block);
 keepClear(data,[[-371.69,-402.7,18.3,17.72],[-244.67,-451.75,16.87,27.81]]);
 // Smaller paved rest areas appear separately on the map. Keep their identity
 // open until a full set of approach photos establishes the exact inscriptions.
 group('林下休读区／休憩台地');
 let B=frame(-371.71,-402.59,.083,block);
 B.poly(arc(0,0,8.71,0,PI*2,42),.103,'#e5d7c2','石板',6);
 B.line(arc(0,0,8.36,0,PI*2,43),.21,.114,'#8a7970');
 bed(B,0,0,3.165,3.14,'proto_tree7',1.332);
 for(let i=0;i<4;i++){
  let A=B.sub(0,0,i*PI/2);bench(A,0,2.095,0);A.instance('proto_tree2',6.081,.04,5.786,.874,R()*3)
 }
 group('晨读园／青石坐凳与树池');
 let V=frame(-244.636,-451.738,.269,block);
 V.paving(0,0,7.467,24.39,.118,'#e2d6c1','石板',5);
 for(let i of sides)for(let j=-2;j<=2;j++){
   bed(V,i*2.903,5.114*j,1.41,1.41,'proto_treePlane'+(j%2?0:1),.817);
   if(j<2)readerSeat(V,i*3.153,5.114*j+2.566,-i*PI*.5)
 }
}
export function pond(data,block){
 group('半亩塘／观书亭与徽竹园');
 const A=frame(-683.14,-282.545,-.709,block);
 keepClear(data,[[-686,-282,17.654,22.67],[-708,-271,30,17]]);
 A.poly(arc(0,0,7.6,0,PI*2,39),.094,'#cbbda4','石板',4);
 A.disc(0,.267,0,3.975,4.172,.476,'#cac5ba',8);
 A.disc(0,.538,0,3.867,3.915,.116,concrete,8);
 (data.platforms??=[]).push([A.x,A.z,7.48,7.483,.595,1.05,A.a]);
 for(let s of sides){
   for(let j of sides){
     let x=s*2.481,z=j*2.482;
     A.disc(x,2.242,z,.169,.201,3.424,'#d6d0bf',12);
     A.b(x,.784,z,.537,.425,.527,'#bebaa3');A.block(x,z,.435,.435);
     A.b(x,3.761,z,.51,.424,.51,white);
     for(let m of sides)A.link([x,3.023,z],[x+m*.787,4.04,z],.117,concrete,6)
   }
   A.b(s*2.477,4.084,0,.447,.473,5.546,concrete);A.b(0,4.086,2.481*s,5.555,.477,.463,concrete);
   A.b(s*2.481,1.253,0,.544,.241,4.857,concrete);
   A.b(s*2.481,1.62,0,.142,.164,4.866,white);
   for(let i=-2;i<=2;i++)A.b(s*2.481,1.158,i*.912,.178,1.175,.184,concrete)
 }
 A.b(0,4.171,0,5.408,.411,5.418,'#c2bfb5');
 roof(A,4.433,7.382,7.386,1.674,.481,true);
 A.disc(0,6.221,0,.158,.366,.419,concrete,12);
 for(let i of sides){
  let B=A.sub(0,0,i>0?0:PI);B.b(0,4.073,2.764,1.946,.716,.188,'#626359');
  inscription(B,'观书亭',0,4.071,2.892,1.641,.608,'#ebd8a4')
 }
 for(let i=0;i<3;i++)A.b(0,.331-i*.084,3.764+i*.362,3.143,.351-i*.064,.417,concrete);
 A.line([[0,3.461],[0,7.791],[4.116,15.528],[10.557,27.906]],2.536,.152,'#cdc2ac','石板',4.184);
 A.instance('proto_treeWillow',5.281,.047,-5.926,1.014,.569);
 A.instance('proto_treeWillow',-6.447,.035,2.961,.982,.684);
 plaqueRock(A,5.362,1.054,'半亩塘',2.617,1.603,1.334,'#9d947f','#9f341c',.363,.114);
 group('proto_bamboo');
 const C=frame(0,0);
 for(let i=0;i<9;i++){
   let x=(R()-.5)*1.852,z=(R()-.5)*1.73,h=4.923+R()*2.721,t=R()*.212;
   C.link([x,0,z],[x+h*t,h,z],.048,'#647b3c',5,.027);
   for(let j=1;j<9;j++){
    let y=h*(j+.58)/10;
    C.disc(x+y*t,y,z,.053,.054,.032,'#8d9859',6);
    if(j<4)continue;
    let a=j*2.398+i*.624;
    const tip=[x+y*t+cos(a)*1.035,y+.638,z+sin(a)*1.044];
    C.link([x+y*t,y,z],tip,.029,'#718148',4,.011);
    for(let k=0;k<11;k++){
      let r=k*2.511,b=.033+k*.027,d=R()*.35;
      let P=[tip[0]+cos(r)*b,tip[1]+d,tip[2]+sin(r)*b];
      face([P,[P[0]+.128,P[1]-.041,P[2]+.103],[P[0]+.625*cos(r),P[1]-.312,P[2]+.65*sin(r)]],k%2?'#5c773d':'#899954')
    }
   }
 }
 for(let i=0;i<91;i++){
   let x=-749.14-R()*18.048,z=-319.84+R()*57.165;
   const V=frame(x,z);V.instance('proto_bamboo',0,0,0,.768+R()*.317,R()*6)
 }
}
