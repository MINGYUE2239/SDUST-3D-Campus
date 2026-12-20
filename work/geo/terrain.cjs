// Optional. No tiles or network needed to build the distributed model.
// Mapzen Terrain Tiles · global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
// https://registry.opendata.aws/terrain-tiles/  https://github.com/tilezen/joerd/blob/master/docs/attribution.md
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
const {origin,metersPerDegree}=require('./campus.json'),tiles=new Map();
const c=Math.cos(.1921),s=Math.sin(.1921);
const samples=[[13,6830,3214]];
for(let i=6827;i<=6831;i++)for(let j=3215;j<=3218;j++)samples.push([13,i,j]);
function height(x,z,l){
 const lon=origin[0]+(295+x*c+z*s)/metersPerDegree[0];
 const lat=origin[1]-(223-x*s+z*c)/metersPerDegree[1];
 const n=256*(1<<l),u=(lon+180)*n/360-.5,v=(1-Math.asinh(Math.tan(Math.PI/180*lat))/Math.PI)*n*.5-.5;
 function get(i,j){
   const tile=tiles.get([l,Math.floor(i/256),Math.floor(j/256)].join('/'));
   if(!tile)throw Error('Missing height near '+[x,z]);
   const p=(i%256+j%256*256)*4;
   return tile[p]*256+tile[p+1]+tile[p+2]/256-32768
 }
 const a=Math.floor(u),b=Math.floor(v),dx=u-a,dz=v-b;
 return (get(a,b)*(1-dx)+get(a+1,b)*dx)*(1-dz)+(get(a,b+1)*(1-dx)+get(a+1,b+1)*dx)*dz
}
async function run(){
 const folder=process.argv[2],out=process.argv[3]&&process.argv[3]!=='--fetch'?process.argv[3]:path.join(__dirname,'relief.json');
 if(!folder)throw Error('node geo/terrain.cjs <external tile directory> [output.json] [--fetch]');
 if(process.argv.includes('--fetch'))fs.mkdirSync(folder,{recursive:true});
 for(const q of samples){
    const key=q.join('/'),file=path.join(folder,'dem'+q.join('_')+'.png');
    if(!fs.existsSync(file)&&process.argv.includes('--fetch')){
      const r=await fetch('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'+key+'.png',{signal:AbortSignal.timeout(30000)});
      if(!r.ok)throw Error('Elevation tile '+key+' unavailable ('+r.status+')');
      fs.writeFileSync(file,Buffer.from(await r.arrayBuffer()),{flag:'wx'})
    }
    const {data,width,height}=PNG.sync.read(fs.readFileSync(file));
    if(width!==256||height!==256)throw Error('Unexpected dimensions for '+file);
    tiles.set(key,data)
 }
 function grid(x0,z0,w,h,step,l){
   const vals=Array.from({length:h},(_,j)=>Array.from({length:w},(_,i)=>Math.round(height(x0+i*step,z0+j*step,l)*10)/10));
   if(!vals.every(row=>row.every(Number.isFinite)))throw Error('DEM contains gaps');
   return {x0,z0,w,h,step,vals}
 }
 const data={hill:grid(-1240,-550,35,36,20,13),back:grid(-7104,-6624,269,251,53,13)};
 fs.writeFileSync(out,JSON.stringify(data));
 console.log('Sampled two grids in metres from '+tiles.size+' Terrarium tiles.')
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
