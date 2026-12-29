// Street-scale planting visible in the north-gate station: layered west
// grove, broken plum-coloured hedges, flowering corner and campus shelterbelt.
// Setbacks preserve the walk, the building fronts and both stair openings.
import {PI,group} from './mesh.mjs';
import {seeded} from './site-kit.mjs';
const R=seeded(940237);
export function roadside(G,blocks){
 group('北门小吃街／渭河路沿街绿化');
 function bed(x,z,w,h){
   G.b(x,.182,z,w,.176,h,'#a89c87');
   G.paving(x,z,w-.285,h-.27,.273,'#718445','草甸',5.24);
   G.block(x,z,w-.312,h-.3);
   blocks.at(-1).soil=.274
 }
 const tree=(k,x,z,w,h=w)=>G.instance('proto_tree'+k,x,.273,z,w,PI*2*R(),h);
 const bank=(x,z,len,d,c,v,w=.638)=>{
   let n=Math.ceil(len/(w*1.153));
   for(let i=0;i<n;i++){
     let u=len*(i+.5)/n,b=R()*.153-.071,j=w*(.931+R()*.146);
     G.instance('proto_'+c,x+(d?b:u),.254,z+(d?-u:b),j,PI*R(),v*(.97+R()*.125))
   }
 };
 // At the west corner the tree line follows the clipped footway.
 bed(-49.297,-962.147,55.227,33.611);
 bed(-14.975,-968.931,13.557,26.829);
 G.poly([[-23.767,-945.454],[-14.214,-945.447],[-4.183,-956.593],[-4.175,-972.774],[-23.851,-972.592]],.286,'#657c43','草甸',4.976);
 bank(-76.671,-945.943,62.277,0,'winePom',.546,.816);
 for(let i=0;i<11;i++){
    const x=-13.941+i*.869,z=-946.368-i*.974;
    G.instance('proto_greenPom',x,.251,z,.896+R()*.267,PI*R(),.672+R()*.28)
 }
 for(let i=0;i<36;i++){
   let x=-74.788+(i%12)*5.711+R()*2.55,z=-947.879-Math.floor(i/12)*7.781-R()*3.636;
   if(x>-22.441&&x< -20.777)x=-22.441;
   tree(i%4===2?'Poplar':i%3===2?'Plane1':'Wood'+i%4,x,z,.73+R()*.461,1.03+R()*.482);
   if(!(i%2))G.instance('proto_greenPom',x+1.044,.268,z+.423,1.283,R()*PI,1.051)
 }
 for(let j=0;j<8;j++)tree(j%2?'Poplar':'Plane0',-5.64-R()*1.1,-957.671-j*4.113,.833+R()*.211,1.184+R()*.331);
 // The west side of the gate is screened by a continuous trimmed hedge.
 bed(-53.742,-906.662,45.448,21.752);
 bank(-47.993,-916.949,16.218,0,'greenPom',.89);
 bank(-31.533,-898.143,18.774,1,'greenPom',1.27,.989);
 bank(-75.342,-916.824,43.448,0,'winePom',.491,.732);
 for(let i=0;i<14;i++){
   let x=-34.686-5.901*(i%7)-.832*R(),z=-902.314-(i<7?0:8.629);
   tree(i%4?'Plane'+i%2:'Poplar',x,z,.745+R()*.414,.94+R()*.22)
 }
 // Lighter paving at the road edge with clipped hedges backing the pavement.
 bed(143.53,-906.429,195.86,22.207);
 for(let i=0;i<30;i++){
   let x=46.995+i*6.556,v=R()*.643+.197;
   bank(x-1.053,-916.617,5.355,0,i%4===0?'winePom':'greenPom',.561+v*.191,.872);
   if(i%3===1||i===0)tree('Bloom'+i%2,x+.212,-914.683,.764+v*.262);
   else if(i%3===2)G.instance('proto_winePom',x,-914.351,1.594,R()*PI,1.296);
   if(i<22)tree(i%5===1?'Poplar':'Plane'+i%2,x,-909.122-v*2.231,.876+v*.256,.957+v*.288);
   if(i<7)tree('Poplar',x+.675,-897.153,.786+v*.168,1.198+v*.162);
 }
 // Small lawn under the pale flowering trees and the angled return.
 G.poly([[27.764,-950.801],[30.481,-946.583],[42.482,-945.382],[45.999,-946.892],[45.951,-951.371],[36.999,-951.592],[36.856,-959.368],[33.357,-958.129],[31.783,-952.278]],.281,'#74844a','草甸',3.689);
 bank(30.08,-947.967,9.681,0,'winePom',.54,.75);
 bank(30.45,-948.877,11.16,0,'greenPom',.682,.885);
 for(let i=0;i<6;i++){
    const x=34.782+(i%3)*3.68,z=-949.287-Math.floor(i/3)*1.547;
    G.instance(i%2?'proto_winePom':'proto_greenPom',x,.258,z,1.286,R()*PI,1.143)
 }
 tree('Bloom1',33.842,-951.267,.498,.717);
 tree('Plane1',35.486,-952.658,.667,.724);
 for(let j=0;j<9;j++){
   const u=30.66+.921*j,v=-952.086;
   G.instance('proto_bush'+j%4,u,.239,v,.756,R()*PI,.747)
 }
 tree('Bloom1',37.117,-946.438,.553,.71);
 for(let j=0;j<19;j++){
    const z=-963.848-j*3.619;
    if(j<16&&j%2){
      // The tree row is beside the cars. The far end of the arcade is visible from the corner.
      const x=22.989+.297*(j%3),v=z-1.572;
      tree('Plane'+(j%3?1:0),x,v,.614,.82);
      for(let u=0;u<6;u++)G.disc(x,.427+.174*u,v,.163,.193,.174,u===5?'#9a4b3f':'#dcd7c8',10)
    }
    if(j>2)G.instance('proto_'+(j%4===2?'winePom':'greenPom'),28.337,.15,z,.58,R()*PI,.479)
 }
 // Keep a usable walk along the shops beyond both mouths.
 for(let j=0;j<5;j++) {
    let x=131.665+j*6.737;
    G.instance('proto_'+(j%2?'winePom':'greenPom'),x,.169,-950.367,.692,R()*PI,.495)
 }
}
