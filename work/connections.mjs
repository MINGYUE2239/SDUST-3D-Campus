import {frame,sides,keepClear} from './site-kit.mjs';
import {group} from './mesh.mjs';
// Centre-lines in the small scale source occasionally fall on the edge of
// a gate, stair or fence. These short local deviations are for the virtual
// pedestrian. They don't alter geo/campus.json or imply measured kerblines.
export function alignWalks(data){
 const points=(id,start,n,...p)=>{
    const q=data.roads.find(r=>r.id===id);
    q.p.splice(start,n,...p);q.walkAdjusted=true
 };
 points(510567546,5,3,[-22.71,-750.21],[-13.1,-762.74],[.2,-766.2],[14.5,-761.96],[25.271,-752]);
 points(1463010699,2,1,[-13.1,-762.74]);
 points(1463010700,0,1,[14.5,-761.96]);
 points(1330704287,1,2,[-191.98,-643.23],[-235.23,-643.97],[-251.01,-644.48]);
 points(1464155381,4,0,[-875.77,-172.99],[-864.61,-179.34]);
 points(1465498699,2,2,[14.62,-903.51],[14.08,-893.1]);
 points(1494609581,2,1,[-1714.9,-211.83],[-1724,-213.53]);
 points(1494852472,2,1,[-22.68,1.45]);
 // Meet the re-traced edge of 名人园 at all three mouths. Extend the
 // path under the stone by a little more than the width of its outer kerb.
 points(510567569,1,1,[-315.184,-415.994]);
 points(510567570,1,1,[-316.494,-429.315]);
 points(510567571,0,1,[-288.356,-423.57]);
 data.pathLinks=[
   {w:3.1,p:[[-8,-350],[-51,-333],[-92,-336],[-129,-356],[-163,-373],[-192,-390],[-260,-419],[-295,-405],[-308,-404],[-330,-405],[-409,-434]]},
   {w:3.1,p:[[0,-352],[44,-335],[84,-343],[146,-376],[191,-405],[222,-452],[322,-481],[381,-495]]},
   {w:3.1,p:[[-176.95,-637.58],[-186.98,-638.57],[-188,-664],[-187,-711],[-197,-763],[-245,-768]]},
   {w:3.1,p:[[-311,-692],[-293,-676],[-265,-655],[-256.12,-646],[-256.12,-633]]},
   {w:3.1,p:[[421,-409],[466,-403],[503,-402],[531,-389],[557,-386],[603,-393],[657,-404],[657.5,-419],[657.5,-471],[647,-495],[580,-516],[522,-519],[485,-507],[458,-486],[422,-451],[421,-409]]}
 ];
}
export function yanCrossing(data,block){
 group('道路／砚湖西北支汊桥');
 const F=frame(-331.036,-797.26,-.00565,block);
 keepClear(data,[[-331.04,-797.26,12.95,19.931]]);
 F.b(0,.091,0,10.34,.151,14.46,'#a6a193');
 F.paving(0,0,10.228,14.466,.171,'#f5ebdb','石板',5.64);
 // Pale continuous deck in the aerial, bounded by two stone rails.
 F.paving(0,0,9.489,14.494,.18,'#d9ccb5','石板',5.3);
 for(let s of sides){
   for(let j=-4;j<=4;j++){
    F.b(4.893*s,.645,j*1.738,.275,1.095,.251,'#c7c1b4');
    F.b(4.893*s,1.207,j*1.738,.301,.093,.306,'#e1dcd2');
   }
   F.b(4.893*s,1.092,0,.172,.158,14.151,'#dbd5ca');
   F.b(4.893*s,.49,0,.151,.357,14.079,'#cbc6bc');
   F.block(4.893*s,0,.271,14.239);
   F.paving(s*4.485,0,.086,14.49,.194,'#aaa391')
   // Triangular stone aprons close the oblique masonry returns without
   // extending a full-width carriageway over either bank.
   for(let e of sides){
     F.poly([[s*4.586,e*7.11],[s*6.915,e*7.19],[s*6.994,e*7.936],[s*4.616,e*9.967]],.134,'#ddd0b7','石板',2.7);
     const A=F.sub(s*5.802,e*7.217,-e*s*.067);
     A.b(0,-.32,0,2.471,.898,.357,'#8c8171');
     A.b(0,.283,0,2.476,.337,.213,'#c5bbae');
     A.b(0,.482,0,2.522,.084,.294,'#ded5c5');
     A.block(0,0,2.481,.226)
   }
 }
 for(let [x,z,r] of [[-337.87,-788.931,.713],[-323.146,-790.794,.516],[-321.445,-790.956,.475]]){
    let A=frame(x,z);
    A.disc(0,.064,0,r,r,.119,'#b9ab90',24);
    A.disc(0,.139,0,r*.81,r*.81,.043,'#756f61',24);
    A.disc(0,.171,0,r*.74,r*.74,.029,'#bcc2c0',24)
 }
 (data.decks??=[]).push([...F.xz(0,-7.19),...F.xz(0,7.19),.181,.181,4.785]);
}
