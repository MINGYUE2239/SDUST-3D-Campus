// Local metres, x east, z south. Derived from the two oblique photographs,
// the south-bank long shot and the mapped courts. The estimates here are
// editable independently of the original OSM rings (see YAN-LAKE.md).
export const poolId=510567707, waterLevel=-.68;
export const pavilion=[-203.04,-731.08], turn=1.052, floor=.625;
export const marker=[-286.54,-687.94],markerTurn=1.389;
export const towers=[[-236.774,-683.456],[-224.129,-675.736],[-237.738,-669.613]];
export const gauges=[[-237.329,-676.325],[-230.424,-679.724],[-231.741,-672.483]];
// Four Bézier controls estimated jointly with the east-bank sunset view.
// Nine near-pavilion rows can be followed. The remaining count is inferred
// from the distance to the mapped road and an approximately 47 cm pitch.
export const sill=[[-191,-724.31],[-194.561,-724.722],[-197.72,-725.912],[-198.481,-727.603]];
export const eastCrossing={rows:18,rowWidth:.533,railOffset:1.065,railHeight:.978,overrun:.634};
export function stones(t){
 const a=1-t;
 return [0,1].map(k=>sill[0][k]*a**3+sill[1][k]*3*t*a*a+sill[2][k]*3*t*t*a+sill[3][k]*t**3)
}
export const landing=[-213.84,-646.29];
export const gallery=[[-204.657,-728.068],[-206.067,-728.249],[-207.82,-732.9],[-209.23,-737.08],[-209.05,-740.36]];
export const southRim=[[-232.94,-646.62],[-232.94,-650.66],[-210.6,-650.66],[-210.6,-646.78]];
export const southEnd=[[-241.23,-651.03],[-233.8,-650.85],[-209.83,-650.85],[-202.56,-651.14]];
export const northMarsh=[[-210.74,-747.9],[-211.56,-752.19],[-216.92,-755.48],[-222.15,-755.82],[-230.28,-754.85],[-237,-754.97],[-242.21,-754.49],[-246.33,-754.38],[-250,-753.21],[-255.46,-753.08],[-260.04,-754.18]];
// Follow the waterline, including the recess behind the stepping stones.
// The causeway itself is kept out of the water polygon. Each slab of the
// stepping path has its own mesh, while its contact strip is continuous.
export function prepareLake(data){
 const lake=data.waters.find(w=>w.id===poolId),original=lake.p;
 // On the older map the inlet formed two rectangular notches. The second
 // aerial shows a rounded forebay that narrows approaching the road bridge.
 // Keep the far pool behind the bridge in the original campus frame.
 const branch=[
   [-269.19,-778.27],[-270.86,-785.42],[-272.03,-792.49],[-272.295,-798.171],
   [-273.718,-802.11],[-275.678,-804.256],[-279.704,-805.62],[-286.91,-806.167],
   [-293.44,-805.938],[-299.136,-804.75],[-304.907,-803.244],[-309.649,-801.478],
   [-313.146,-800.119],[-318.884,-799.52],[-325.927,-800.65],
   ...original.slice(11,25),[-336.08,-793.419],[-326.02,-792.798],[-320.509,-792.916],
   [-316.198,-793.314],[-313.45,-792.541],[-312.723,-791.265],[-311.416,-789.342],
   [-309.972,-784.512],[-307.449,-780.462],[-304.568,-778.51],[-298.491,-776.468],
   [-292.623,-775.129],[-287.507,-774.27],[-282.81,-773.03],[-278.88,-771.13]
 ];
 const shore=[
 ...southEnd.slice().reverse(),[-245.22,-651.47],[-250.42,-655.95],[-256.61,-664.15],
 [-262.21,-670.24],[-270.54,-675.3],[-277.51,-676.33],[-277.85,-679.92],[-280.39,-680.43],
 // Outer face of the inscription terrace. The steps extend over this bank.
 [-279.73,-696.84],[-283.07,-698.89],[-286.88,-699.1],[-293.93,-700.36],
 [-300.59,-704.96],[-302.43,-712.93],[-302.92,-728.22],[-300.78,-733.06],
 [-296.86,-737.46],[-290.78,-739.04],[-284.62,-740.16],[-276.71,-740.45],
 [-272.38,-742.75],[-271.02,-747.61],[-273.72,-755.36],[-276.02,-764.48],
 ...branch.reverse(),[-268.17,-774.27],[-266.12,-766.3],[-263.33,-758.29],
 ...northMarsh.slice().reverse(),[-211.51,-741.57],[-210.75,-737.46],[-209.83,-733.3],
 [-208.46,-729.71],[-206.52,-725.65],[-202.93,-724.45],[-200.02,-724.95],[-199.51,-727.27],
 [-198.869,-728.382],[-199.703,-729.55],[-200.39,-733.67],[-202.71,-739.33],[-201.81,-742.58],[-198.27,-741.01],
 [-194.85,-737.02],[-192.05,-730.78],[-190.32,-725.68],[-190.87,-721.02],
 [-190.69,-716.96],[-190.18,-705.24],[-190.27,-684.07],[-190.98,-664.31],
 [-191.33,-656.06],[-192.98,-652.49],[-196.82,-651.32]
 ];
 lake.p=shore.reverse();lake.level=waterLevel;
 // The old straight shortcut cut across the reed bed, roof and stepping
 // stones. The northern approach now follows the neck of the headland.
 const route=data.roads.find(r=>r.id===1330704291);
 route.p=[[-185.95,-723.64],[-189.12,-724.35],sill[0],...Array.from({length:7},(_,i)=>stones((i+1)/7)),
   [-200.62,-729.72],[-202.26,-727.64],[-203.765,-728.88],[-205.27,-729.481],[-206.78,-733.9],[-207.91,-738.2],
   [-207.09,-742.84],[-205.89,-750.42],[-204.15,-759.74],[-196.61,-769.91]];
 route.customSurface=true;route.tags={...route.tags,highway:'footway'};
 data.pathLinks[2].p=[[-176.95,-637.58],[-186.98,-638.57]];
 data.pathLinks[3].p=[[-323.91,-699],[-313.15,-698.55],[-305.72,-697.31],[-299.78,-694.41],[-290.54,-683.75],[-286.92,-683.27],[-278.89,-673.35],[-276.02,-671.36]];
 data.yan={pavilion,turn,floor,marker,towers,level:waterLevel,sill,stepCount:eastCrossing.rows};
 return lake;
}
