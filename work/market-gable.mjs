// No. 8, identifiable in the walk at 37–41 s and the upper-left
// photograph of slide 8. Local u runs along the short wall from N to S.
import {group} from './mesh.mjs';
import {print,glyph,disc} from './market-print.mjs';
import {ac,cable,tin,steel,foam,graphite,lampLine} from './market-props.mjs';

const pale='#a0aea3',band='#994b49',trim='#d9d9cc',angle='#4a3f3b';
function sash(G,u,w,y,h,i){
 const v=.199;
 G.b(u,y,v,w+.095,h+.086,.056,'#747d75');
 G.b(u,y,v+.036,w+.016,h+.008,.045,trim);
 for(let k of [-1,1]){
   const x=u+k*w*.249;
   for(let top of [false,true]){
      const c=top?['#979d95','#aeb6af','#bfbbaf'][i%3]:['#798f93','#676c6a','#8b9089','#807e75'][(i+k+4)%4];
      const Y=y+h*(top?.329:-.167),H=(top?.334:.666)*h-.059;
      G.g(x,Y,v+.066,w*.5-.061,H,.026,c);
      if(i===0&&!top&&k>0){
        G.b(x,Y-H*.433,.306,w*.5-.064,.13*H,.036,graphite);
        for(let j=-5;j<=5;j++)G.b(x+j*w*.038,Y+.121,.297,.039,H-.232,.012,j%2?'#9b978e':'#aba79c')
      }
   }
 }
 G.b(u,y+h*.163,.279,w,.043,.052,trim);
 G.b(u,y,.289,.048,h,.057,trim);
 G.b(u,y-h*.5,.289,w+.064,.047,.156,trim);
 G.b(u,y+h*.499,.282,w+.065,.062,.159,'#737a73')
}
export function westGable(G,depth){
 group('北门小吃街／八号楼西山墙与古茗侧招');
 G.b(depth*.5,5.002,.091,depth,9.845,.179,pale);
 G.b(depth*.5,9.931,.178,depth+.158,.136,.305,'#e2dfd6');
 G.b(depth*.5,.594,.165,depth,1.03,.096,'#878c81');
 const windows=[[3.65,1.642],[8.39,1.365],[10.879,1.955],[14.578,1.956],[17.646,1.955],[21.218,1.942]];
 for(const [i,[u,w]] of windows.entries()){
   sash(G,u,w,7.169,2.483,i);
   // The narrow second light has no corresponding opening behind the stalls.
   if(i!==1)sash(G,u,w,3.058,2.129,7+i)
 }
 for(const [u,l] of [[12.731,5.919],[19.438,5.762]]){
    for(const y of [5.898,8.47]){
      G.b(u,y,.284,l,.245,.292,band);
      G.b(u,y+.122,.284,l+.01,.035,.304,'#b06860');
      G.b(u,y-.129,.285,l,.029,.283,'#613937')
    }
 }
 ac(G,5.022,6.428,.248,.869,false);
 cable(G,[4.606,6.387,.351],[5.317,6.204,.401],.742,.046,graphite,15);
 G.link([4.45,7.753,.273],[4.838,7.841,.356],.021,graphite,5);
 G.link([4.838,7.841,.356],[5.113,6.668,.334],.021,graphite,5);
 G.link([7.033,9.861,.29],[7.025,5.704,.289],.037,trim);
 cable(G,[7.025,5.704,.289],[7.689,5.177,.225],.211,.038,trim,7);
 for(let i=0;i<3;i++)cable(G,[.16,9.489-i*.154,.24],[6.247+i*.308,9.773,.264],.317+i*.114,.013,graphite,10);
 const A=G.sub(depth-1.789,.17);
 A.b(0,4.007,.162,3.543,1.573,.339,'#827e74');
 print(A,'古茗西侧回折',0,4.01,.338,3.496,1.552,'#8b9086',(g,w,h)=>{
    for(const [r,col] of [[61,foam],[54,'#747a70']])disc(g,col,w*.226,h*.508,r);
    glyph(g,'茗',.226*w,h*.521,84,86,foam,'STXingkai');
    glyph(g,'古茗',.663*w,h*.51,.438*w,.497*h,foam,'SimHei','bold',4)
 },201);
 for(let s of [-1,1])A.b(0,4.005+s*.793,.346,3.564,.047,.054,foam);
 for(const s of [-1,1])A.b(s*1.761,4.009,.351,.043,1.615,.051,foam);
 // Offset blue lamp, shallow enamel cap and bracket above the first stand.
 const L=G.sub(.193,2.931);
 L.disc(0,4.368,0,.045,.084,8.427,'#2a6386',10);
 L.disc(0,.414,0,.143,.176,.523,'#205672',10);
 L.block(0,0,.209,.206);
 L.link([0,8.354,0],[.099,8.637,.864],.047,'#2b6482',8);
 L.link([.099,8.637,.864],[.099,8.518,.864],.04,tin);
 L.disc(.099,8.451,.866,.098,.273,.189,tin,16);
 L.disc(.099,8.343,.866,.272,.267,.042,graphite,16);
 L.disc(.099,8.306,.866,.233,.173,.048,foam,16);
 lampLine(L,.099,8.28,.866,.223,.173)
}
// The steel stair projects from the north wall, clear of the first stall.
// It is an exterior landmark. There is no invented walkable interior.
export function steelStair(D,length){
 group('北门小吃街／八号楼西北端钢梯');
 const G=D.sub(length-8.189,.389);
 const n=26,l=6.439,rise=4.785,land=1.558,h=.158,mid=.704;
 G.block((l+land)/2,mid,l+land,1.39);
 for(let j=0;j<n;j++){
   const x=(j+.5)*l/n,y=h+(j+1)*rise/n;
   G.b(x,y,mid,l/n+.026,.054,1.337,angle);
   G.b(x-l/n*.5,y+.018,mid,.027,.034,1.334,'#9d8770')
 }
 G.b(l+land/2,h+rise,mid,land,.114,1.396,angle);
 for(let s of [-1,1]){
   const z=mid+s*.668;
   for(let k of [.026,.524,1.027]){
     G.link([0,h+k,z],[l,h+k+rise,z],k<.1?.084:.029,angle,k<.1?4:7);
     G.b(l+land/2,h+rise+k,z,land,.059,.056,angle)
   }
   for(let j=0;j<=n;j+=2)G.b(l*j/n,h+rise*j/n+.564,z,.046,1.059,.044,angle);
   for(const x of [l*.49,l,l+land-.07]){
      const Y=rise*Math.min(1,x/l);
      G.b(x,h+Y*.5,z,.097,Y,.095,angle);
      G.b(x,h,z,.285,.127,.24,'#9c9385');
      if(x>=l)G.b(x,h+rise+.51,z,.047,1.046,.05,angle)
   }
   G.link([l,h+.12,z],[l+land-.06,h+rise-.042,z],.038,angle,5);
   G.link([l+land-.06,h+.103,z],[l,h+rise-.111,z],.039,angle,5)
 }
 for(let y of [.55,1.024])G.b(l+land-.056,h+rise+y,mid,.051,.063,1.351,angle);
 G.b(l+.673,h+rise+1.045,-.305,1.088,2.12,.116,'#596365');
 G.b(l+.686,h+rise+1.553,-.236,.846,.846,.041,'#374244');
 G.b(l+.636,h+rise,0,1.256,.085,.59,steel);
 const insulator=[13.756,6.057,10.73];
 cable(G,[l+land,5.973,1.439],insulator,.864,.021,angle,16);
 // A tie point on the roof of the small shop beside the stair.
 G.disc(insulator[0],4.648,insulator[2],.041,.054,2.968,'#465b64',8);
 G.disc(insulator[0],6.036,insulator[2],.076,.076,.118,'#aba695',8)
}
