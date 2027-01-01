// Derived observations from https://yyl.sdust.edu.cn/ → 图书馆室内.
// The local datum and scale have uncertainty. These are virtual-tour
// stations expressed in the library frame, not surveyed building corners.
// x east, z south, angle from north towards east. Register each storey
// independently on the long centre line and atrium / north lift lobby.
// Deliberately separate the camera used by visitors from the plate solver.
const stations={
  north:[1,0.085,-18.116,-3.116],
  bookhouse:[1,-14.505,-17.763,1.414],
  service:[1,-68.634,-17.315,0.011],
  westgate:[1,-62.39,-0.578,-1.582],
  woodstair:[1,-64.975,6.781,1.575],
  foyer:[1,65.592,5.479,1.559],
  allnight:[1,5.544,-1.096,-1.573],
  main:[2,0.021,22.477,-0.007],
  books:[2,-12.969,9.799,3.133],
  brain:[2,-49.506,23.769,-3.136],
  share:[2,-56.156,36.893,-1.573],
  micro:[2,-65.359,38.27,-1.565],
  cinema:[2,-61.653,-12.152,1.583],
  studio:[2,-43.805,-30.339,1.571],
  window:[2,4.06,-16.942,3.139],
  relax:[3,2.678,-19.935,1.565],
  discuss:[3,2.715,-24.421,-0.013],
  vessel:[3,-28.914,-1.03,-1.584],
  westread:[3,-44.933,-1.365,-1.516],
  archive:[3,-65.614,24.14,-1.561],
  new:[3,-12.817,9.967,3.138],
  red:[3,45.948,-15.759,-0.072],
  art:[3,43.022,-0.914,1.473],
  n4:[4,3.59,-12.318,0.027],
  paint:[4,22.404,-2.608,1.506],
  s4:[4,2.457,9.464,3.125],
  academy:[4,-18.261,-1.192,-1.568],
  n5:[5,0.343,-11.821,-0.002],
  e5:[5,18.574,-2.25,1.573],
  s5:[5,1.212,10.086,3.136],
  w5:[5,-18.478,-2.226,-1.573],
  n6:[6,0.488,-12.031,0],
  e6:[6,18.756,-3.971,1.586],
  s6:[6,0.716,9.968,-3.14],
  w6:[6,-18.636,-9.734,-1.56],
  n7:[7,4.649,-12.396,0.005],
  w7:[7,-18.615,-5.398,-1.575],
  s7:[7,-1.776,9.768,3.13],
  e7:[7,18.559,-2.461,1.564],
  n8:[8,0.461,-11.577,-0.009],
  news:[8,9.918,-23.867,1.556],
  w8:[8,-24.098,-11.96,-3.132],
  e8:[8,24.13,-11.837,3.141],
  quiet:[8,0.184,-1.987,3.139]
};
const conflicts={
  share:'入口图对准 209 门，点入全景后位于 207 内，按相邻门号定位。',
  micro:'入口图为 210 门口，点入后为廊道尽头，按 209、210 的分隔柱定位。',
  studio:'入口图可见绿幕，点入后面向走道端门，按平面图中的演播厅和 204 相邻门定位。',
  cinema:'入口图为木门近景，点入后为公共等候区，按走廊中两处 204 入口定位。'
};
const adjustment={
  westgate:'对齐西门平地和外部踏步，保留横穿闸机的通道。',
  service:'既有建筑外墙限制西端宽度，机位和服务厅布局向内收。',
  foyer:'东阶梯北侧与接待室南墙对位，门厅观察点退到阶梯前方。',
  brain:'向室内移近以看清门额，南廊及深度适配既有裙房。',
  window:'从展墙前略退，便于同时看到显示屏及两行展框。',
  quiet:'机位稍后退，便于站立观察前方的两组弧形沙发。'
};
export function stationFor(id){
  const row=stations[id];
  if(!row)return null;
  const [f,x,z,yaw]=row;
  return {f,x,z,yaw,exception:conflicts[id]||'',note:conflicts[id]||adjustment[id]||''}
}
export function registeredViews(plan){
  const results=[];
  for(const [id] of Object.entries(stations)){
    const s=stationFor(id),q=plan.spots.find(q=>q.id===id);
    if(!q?.ref||s.f!==q.f)throw Error('Lost reference '+id);
    const distance=Math.hypot(s.x-q.x,s.z-q.z),ang=s.yaw-q.yaw;
    const yaw=Math.abs(Math.atan2(Math.sin(ang),Math.cos(ang)))*180/Math.PI;
    if(!s.exception&&distance>(s.note?4.6:.75))throw Error('Check displaced station '+id+' '+distance.toFixed(2));
    if(yaw>24)throw Error('Check orientation '+id+' '+yaw.toFixed(1));
    results.push({id,f:s.f,name:q.name,ref:q.ref,x:q.x,z:q.z,delta:s.exception?null:+distance.toFixed(3),
      yaw:s.exception?null:+yaw.toFixed(2),sx:s.x,sz:s.z,note:s.note})
  }
  if(plan.spots.filter(q=>q.ref).length!==results.length)throw Error('Missing registered view');
  return results
}
