// Campus Innovation Center. See the Jan 2025 district revision (post-change
// plan and BOTH elevations), and the university's entry-side photograph.
// The 2024 notice quoted 49.95 m. Roof and fire heights are distinct.
import {PI,group,face} from './mesh.mjs';
import {frame,sides,clad,sand,redBrick,glazing,doors,keepClear} from './site-kit.mjs';
import {entranceSteps} from './streetscape.mjs';
const brick='#a14e40',iron='#38454d',grey='#999892',limestone='#d8d2bf',cream='#e3dfd2',post='#b9b6ac',al='#b3baba';
export const design={fire:50.55,crown:54.25,wingFire:30.45,wingCrown:31.65,
 southGlass:6.3,southMullions:4,northGlass:8.8,northMullions:6,topStorey:4.5};
// Intermediate finished levels inferred between the published datums.
const y=[0,6.55,10.95,14.85,18.75,22.65,26.55,30.45,34.35,38.25,42.15,46.05,50.55];
const width=60.872,depth=26.4,endWidth=27.31,endDepth=49.36,span=143.786,
 connectorDepth=25.37,over=(span-width)/2-endWidth,clear=span/2-endWidth;
function levels(G,x,w,n,first,last,mat='天光窗',tint=cream){
 for(let l=first;l<last;l++){
   const h=y[l+1]-y[l],m=y[l]+h*.5;
   G.plane(x,m,.054,w,h-.714,mat,'#fff',n);
   G.b(x,y[l]+.237,.166,w+.112,.679,.423,tint);
   G.b(x,y[l]+.614,.314,w+.122,.105,.294,al);
   G.b(x,y[l+1]-.251,.103,w,.166,.221,iron)
 }
}
function plantedRoof(F,w,d,h,main=false){
 // Strips of roof garden shown on the public bird's-eye drawing.
 F.paving(0,0,w-.127,d-.116,h+.026,'#dbd9d2','屋面 · 防水层',9);
 const step=main?3.7:1.2;
 for(let s of sides){
   const x=s*(w/2-.215),z=s*(d/2-.195);
   F.b(x,h+step/2,0,.41,step,d,main?brick:post);
   F.b(0,h+step/2,z,w-.724,step,.384,main?brick:post);
   F.b(x,h+step-.051,0,.464,.102,d+.016,main?'#904a39':cream);
   F.b(0,h+step-.051,z,w-.546,.102,.453,main?'#904a39':cream);
 }
 const dx=main?5.932:5.09,dz=main?5.411:5.115;
 for(let j=0;j<(main?3:7);j++){
   for(let i=0;i<(main?8:4);i++){
     if((j===0&&i<2)||j===1&&i%3===1||!main&&i===3&&j>1)continue;
     let a=dx*(i-(main?3.5:1.5)),b=dz*(j-(main?1:3))+2.979;
     F.b(a,h+.123,b,dx-.291,.174,dz-.567,'#aaa99b');
     F.paving(a,b,dx-.553,dz-.829,h+.217,(i+j)%3===1?'#94ae4c':'#85974a','草甸',4);
   }
 }
 for(let s of sides){
   let x=main?s*21.188:s*8.011,z=main?-8.061:-19.031;
   const u=main?(s<0?8.98:5.651):4.451,k=main?3.399:1.731;
   F.b(x,h+k*.5,z,u,k,5.194,cream);
   F.b(x,h+k,z,u+.49,.18,5.677,'#e5e4da');
   F.b(x-.444,h+k*.461,z+2.61,1.465,k*.751,.092,'#a0a5a8');
   for(let j=0;j<5;j++)F.b(x+.831,h+k*.641+j*.114,z+2.657,.758,.086,.053,iron);
 }
}
function curtain(G,north){
 const glass=north?design.northGlass:design.southGlass,
       mullions=north?design.northMullions:design.southMullions;
 const h=design.fire,mid=glass/2+1.619,bound=width/2-1.986,run=bound-mid;
 group('科技创新中心／'+(north?'北面宽窗与双层门庭':'南面六点三米幕墙与砖红窗间墙'));
 // A single reflective skin with individually modelled vertical mullions.
 G.g(0,h*.5,.067,glass,h-.17,.136,'#3c546a');
 for(let j=0;j<=mullions+1;j++){
   let u=(j/(mullions+1)-.5)*glass;
   G.b(u,h*.5,.199,.113,h-.074,.241,al);
   if(j<=mullions)G.b(u+glass/(mullions+1)*.5,h*.5,.195,.046,h-.076,.16,iron);
 }
 for(let j=0;j<12;j++){
   G.b(0,y[j]+.394,.291,glass+.113,.794,.188,'#344354');
   G.b(0,y[j+1]-1.279,.285,glass,.079,.107,iron);
   G.b(0,y[j]+.818,.282,glass,.091,.237,al)
 }
 for(let s of sides){
   const x=s*(mid+bound)*.5;
   levels(G,x,run,11,0,12,'天光窗',brick);
   for(let i=1;i<=10;i++){
     const inner=s*(mid+run*i/11);
     G.b(inner,h*.5,.358,i%4===3?.913:.493,h-.231,.608,i%4===3?limestone:cream);
     G.b(inner,h*.5,.684,.092,h-.842,.061,'#c9c3b5')
   }
   for(let j=0;j<12;j++){
     G.b(x,y[j]+.235,.629,run+.171,.855,.447,brick);
     G.b(x,y[j]+.676,.793,run+.212,.067,.326,'#b7694f');
     G.b(x,y[j+1]-.189,.235,run,.145,.211,'#562f27');
   }
   clad(G,s*(glass*.5+.809),27.01,.415,1.623,54.02,1.088,redBrick);
   clad(G,s*(bound+.96),27.078,.41,1.943,54.146,1.101,redBrick);
   G.b(s*(bound+.019),25.142,.947,.132,50.281,.228,brick)
 }
 clad(G,0,52.349,.343,width,3.802,.827,redBrick);
 G.b(0,50.423,.509,width-.396,.168,.777,'#904a3d');
 G.b(0,54.167,.519,width+.087,.151,.922,brick);
}
function mainEntry(data,G){
 // Projection of the north arrival. A raised centre landing with a stair
 // and two sloping walks. The glass doors are the terminal collision plane.
 const h=.812,run=1.951,w=21.86,d=5.294;
 G.b(0,h/2,d/2,w,h,d,'#a3998b');
 G.paving(0,d/2,w-.04,d-.02,h+.018,'#e7e1d5','石板',5.353);
 entranceSteps(G,0,d,w-.037,5,.107,.141,.39);
 (data.platforms??=[]).push([...G.xz(0,d/2),w,d,h,run,G.a,1]);
 const ramp=9.761,lo=.114;
 for(let s of sides){
   const W=2.186,A=G.sub(s*w*.5,4.147,s*PI/2);
   // Local +v is the downhill direction. Retain vertical sides.
   let p=(u,v,y)=>A.p(u,y,v);
   face([p(-W/2,0,h),p(-W/2,ramp,lo),p(W/2,ramp,lo),p(W/2,0,h)],'#c9c5bb');
   for(let k of sides){
     let u=W*k/2;
     face([p(u,0,.03),p(u,0,h),p(u,ramp,lo),p(u,ramp,.03)],'#bcb5a8',null,null,k<0);
     for(let i=0;i<=8;i++){
       const v=ramp*i/8,t=h+(lo-h)*i/8;
       A.disc(u,t+.476,v,.044,.048,.972,al,10)
     }
     for(let z of [.598,.949])A.link([u,h+z,0],[u,lo+z,ramp],.047,'#8d9391',10);
     A.block(u,ramp/2,.094,ramp);
   }
   data.platforms.push([...A.xz(0,-.211),W,.422,h,ramp,A.a,1]);
   (data.testPaths??=[]).push({label:'科技创新中心北门'+(s===1?'西':'东')+'侧坡道',path:[A.xz(0,ramp+.76),A.xz(0,ramp),A.xz(0,-1.183),G.xz(0,4.147)]});
   for(let i=0;i<=5;i++)G.disc(s*10.669,h+.463-i*.141,d+.389*i,.042,.049,.922,al,10);
   G.link([s*10.669,h+.914,d],[s*10.669,lo+.914,d+1.946],.053,'#8d9391',10);
   const col=12.097*s;
   clad(G,col,5.34,1.177,1.236,10.571,2.86,sand,'#fff',2.639);
   G.b(col,9.677,3.881,1.245,.888,2.692,limestone);
   G.block(col,1.353,1.237,2.589);
   for(let k=0;k<4;k++)G.b(col,1.778+k*2.166,2.613,1.252,.029,.038,'#887f73')
 }
 data.testPaths.push({label:'科技创新中心北侧正门台阶',path:[G.xz(0,10.517),G.xz(0,1.479)]});
 G.b(0,10.573,2.59,25.417,1.014,5.419,limestone);
 G.b(0,10.052,2.831,23.317,.122,4.745,'#8e8677');
 G.b(0,5.552,2.377,23.803,.446,4.059,'#725a47');
 G.b(0,5.788,4.367,23.873,.11,.235,al);
 G.g(0,8.276,.865,23.159,4.732,.113,'#435568');
 for(let i=-7;i<=7;i++)G.b(i*1.523,8.289,.999,.088,4.455,.201,iron);
 for(let s of sides)G.b(0,8.384+s*.92,1.032,23.273,.085,.156,iron);
 doors(G,0,.978,20.288,4.596,12,h,iron);
}
// West elevation seen from the sports field in the school's 2026 photos.
// Six blocks of upper glazing, including one narrow stair bay, over a
// long brick screen. This layout does not repeat on the two end walls.
function fieldSide(E,w){
 const side=E;
 const h=22.416,m=1.321;
 side.b(0,h-.582,m-.667,w+1.84,1.164,1.334,brick);
 side.b(0,31.024,.103,w+.096,1.126,.34,cream);
 const edge=w*.5;
 const groups=[[-23.784,-15.936,7],[-14.748,-12.068,3],[-10.907,-2.918,7],[-1.843,5.735,7],[6.78,14.466,7],[15.62,23.608,7]];
 for(let [x0,x1,n] of groups){
   const u=(x0+x1)/2,len=x1-x0;
   for(let j=0;j<7;j++){
     const H=y[j+1]-y[j],height=H-.944,v=y[j]+.491+height*.5;
     side.plane(u,v,.09,len,height,'银边窗','#f3f7fe',n/2);
     side.b(u,y[j]+.217,.202,len+.047,.592,.366,cream);
     side.b(u,y[j+1]-.287,.208,len+.077,.509,.381,limestone);
     for(let i=0;i<=n;i++)side.b(x0+len*i/n,v,.11,.067,height,.105,iron);
     side.b(u,v+height*.163,.136,len,.085,.13,iron)
   }
 }
 for(let s of sides){
   side.b(s*(edge-.727),h*.5,.537,3.294,h,1.566,brick);
   side.b(s*(edge-.317),26.423,.117,.754,8.017,.328,cream)
 }
 // Measured rhythm from the visible brickwork. Omit the final bays
 // from the screen, leaving the south-most glass group unobstructed.
 const axes=[-21.923,-19.735,-17.547,-15.359,-13.26,-11.278,-9.047,-6.812,-4.56,-2.512,-.336,1.823,3.988,6.196,8.424,10.644,12.78,14.954];
 for(let x of axes){
   side.b(x,10.931,.742,1.037,21.862,1.158,brick);
   side.b(x-.423,10.927,1.323,.16,21.85,.031,'#b16551');
   side.b(x+.422,10.927,1.323,.174,21.85,.03,'#823d33');
   for(let i=1;i<=4;i++)side.b(x,y[i]+.137,.326,1.192,.437,.496,brick)
 }
}
function towerSide(E,west){
 // The two darker fields are solid louvres. Only six groups are glass.
 group('科技创新中心／'+(west?'西侧塔冠分格':'东侧塔冠分格'));
 const v=[-9.392,-7.12,-4.653,-2.195,0,2.195,4.653,7.12,9.392];
 for(let s of sides){
   E.b(s*11.456,42.419,.117,3.394,23.62,.486,brick);
   E.b(s*10.913,42.329,.401,.348,23.837,.254,'#8e4539')
 }
 E.b(0,52.339,.096,26.648,3.822,.528,brick);
 for(let i=0;i<9;i++){
   const x=v[i],frame=(i===4?.978:1.021);
   E.b(x,40.688,.374,frame,20.169,.59,cream);
   if(!i)continue;
   const a=v[i-1],u=(x+a)/2,w=x-a-1;
   for(let j=7;j<12;j++){
      const h=y[j+1]-y[j],mid=(y[j]+y[j+1])*.5;
      if(i===3||i===6){
         E.b(u,mid,.148,w+.249,h-.589,.197,'#4b4844');
         for(let r=0;r<12;r++)E.b(u,mid+(r-5.5)*.247,.283,w+.067,.052,.128,'#616563')
      }else{
         E.plane(u,mid,.086,w+.031,h-.709,'银边窗','#ecf4f9');
         E.b(u,mid+.089,.184,w+.074,.105,.179,iron)
      }
   }
 }
 for(let j=7;j<=12;j++)E.b(0,y[j]-.109,.677,22.601,.827,.208,brick)
}
function wing(data,F,s){
 group('科技创新中心／'+(s>0?'东':'西')+'翼七层楼');
 const h=design.wingFire,wing=F.sub(s*(span-endWidth)/2,(endDepth-connectorDepth)/2);
 const joint=F.sub(s*(width+over)/2,0),L=connectorDepth,W=endWidth,D=endDepth;
 wing.block(0,0,W,D);joint.block(0,0,over,L);
 clad(wing,0,11.324,0,W,22.648,D,redBrick);
 clad(wing,0,26.55,0,W,7.8,D,sand);
 joint.b(0,h*.5,0,over,h,L,'#afa996');
 for(let k of sides){
   const rear=k===-1;
   const end=wing.sub(0,D*k*.5,rear?PI:0),side=wing.sub(W*k*.5,0,PI/2*k);
   const glass=joint.sub(0,k*L*.5,rear?PI:0);
   levels(glass,0,over-.142,6,0,7,'银边窗',grey);
   for(let i=0;i<=6;i++)glass.b((i/6-.5)*over,h*.5,.264,.124,h,.248,iron);
   glass.b(0,h+.388,.281,over,.912,.618,cream);
   for(const [g,len,n,offset,windows] of [[end,W,rear?13:10,-s*k*(rear?1.9:2.1),3],[side,D,20,0,6]]){
     if(g===side&&k===-1&&s<0){fieldSide(g,len);continue}
     let w=g===end?(rear?W-5.223:W-7.975):D-4.96;
     levels(g,offset,w,n,0,5,'天光窗',grey);
     for(let i=0;i<=n;i++){
       const x=offset-w*.5+i*w/n;
       g.b(x,11.428,.391,.496,22.566,.893,brick);
       g.b(x,11.422,.87,.201,22.569,.089,'#ab574a')
     }
     g.b(0,22.433,.352,len+.323,.734,.753,brick);
     g.b(0,22.861,.22,len+.191,.137,.529,limestone);
     let pitch=(len-1.787)/windows;
     for(let j=0;j<windows;j++){
       let x=(j+.5-windows/2)*pitch;
       levels(g,x,pitch-.891,6,5,7,'银边窗',limestone);
       for(let i=-2;i<=2;i++)g.b(x+(pitch-.898)*i/6,26.624,.382,.127,7.426,.236,cream);
     }
     g.b(0,30.827,.116,len+.097,1.52,.314,cream);
   }
   // Separate end entrances face the internal court, not the north road.
   const E=rear?end.sub(-k*s*2.56,.96):wing.sub(-s*W/2,D*.5-7.08,-s*PI/2);
   const doorWidth=rear?14.981:11.654;
   E.b(0,5.53,1.276,doorWidth+.903,.616,3.168,limestone);
   for(let j of sides){
     E.b(j*doorWidth*.5,2.828,1.258,.705,5.656,3.267,limestone);
     E.block(j*doorWidth*.5,1.732,.717,2.425)
   }
   doors(E,0,1.087,doorWidth-.684,4.892,8,.182,iron);
   E.paving(0,2.229,doorWidth+.304,3.745,.172,'#c5bcac','石板',5.21);
 }
 plantedRoof(wing,W,D,h);
 joint.paving(0,0,over,L,h+.052,'#dcd8c9','屋面 · 防水层',9);
 for(let k of sides)joint.paving(0,k*6.7,over-1.663,4.465,h+.134,'#98a74a','草甸',4.17);
 for(let j=0;j<2;j++)wing.b(-6.783*s,30.697,-14.597+j*6.889,3.216,.418,4.313,'#cacac4');
 // Taper the decorative returns into the recessed inner portico.
 for(let k=0;k<7;k++){
   const C=wing.sub(-s*7.851+k*1.112*s,24.78);
   C.b(0,2.636,.994,.326,5.131,2.182,cream);
   C.block(0,1.108,.337,2.052)
 }
}
function court(data,F){
 group('科技创新中心／南院花池和车位');
 F.paving(0,44.87,142,21.698,.093,'#e4ddca','石板',9.16);
 F.paving(0,28.535,89.1,37.565,.108,'#e5e2dc','石板',8.44);
 // No underground garage. The two painted parking strips and horizontal
 // paths follow the public revised site plan, planted beds the perspective.
 for(let k of sides){
   for(let i=0;i<3;i++){
     let u=k*(15.892+i*6.076),v=21.904+i*6.584,ang=-k*.279;
     F.b(u,.247,v,15.67,.312,2.27,'#b2aea5',ang);
     F.paving(u,v,15.289,2.091,.411,'#819d4f','草甸',5,ang);
     const box=F.block(u,v,15.532,2.187,ang);
     if(box)box.soil=.411;
     if(i!==1)for(let j of sides)F.instance('proto_treeBloom'+(i===2?1:0),u+j*4.928,.412,v+j*k*1.409,.63,j*i*.46,.845);
     for(let j=0;j<9;j++){
       const x=(j-4)*1.673;
       F.instance('proto_bush'+(i+j)%4,u+x,.42,v+x*k*.283,.737,j,.518)
     }
   }
   for(let i=0;i<5;i++)F.instance('proto_lamp',k*38.065,.117,17.941+i*7.92,1,-k*PI*.5);
   F.paving(k*28.764,41.901,17.144,6.192,.134,'#8d8a85','沥青',6.28);
   for(let i=0;i<7;i++){
     F.paving(k*(20.358+i*2.801),41.897,.082,5.795,.147,'#efe7cd');
     if(i<6)for(let s of sides)F.b(k*(21.773+i*2.801)+s*.71,.191,39.997,.556,.14,.18,'#4e504e');
   }
   F.paving(k*28.761,39.034,16.841,.083,.146,'#eee7d0');
 }
 F.paving(0,28.583,4.881,28.651,.115,'#d8d6cb','石板',4.675)
}
export function innovation(data,block){
 // Use the mapped centre and exterior span. Depth and returns are from
 // the plan. The inner profile is the model's built footprint, not an
 // unmodified OSM object or a surveyed measurement.
 const F=frame(871,-345.42,-.0027,block),w=width,d=depth,h=design.fire;
 const a=span*.5,t=connectorDepth*.5,s=endDepth-t;
 keepClear(data,[[871,-331.5,155,72],[871,-273,37,44]]);
 const b=data.buildings.find(v=>v.id===1561659451);
 Object.assign(b.tags,{'building:levels':'12',building:'university',height:String(design.crown),'name:zh':'科技创新中心'});
 b.source='district-2025-plan+map';b.approx=true;
 b.design=design;
 b.p=[[-a,-t],[-w/2,-t],[-w/2,-d/2],[w/2,-d/2],[w/2,-t],[a,-t],[a,s],[clear,s],[clear,t],[w/2,t],[w/2,d/2],[-w/2,d/2],[-w/2,t],[-clear,t],[-clear,s],[-a,s]].map(p=>F.xz(...p));
 F.block(0,0,w,d);
 group('科技创新中心／十二层塔楼');
 clad(F,0,h*.5,0,w,h,d,redBrick);
 plantedRoof(F,w,d,h,true);
 for(const k of sides){
   const G=F.sub(0,k*d/2,k>0?0:PI);
   curtain(G,k===-1);
   if(k<0)mainEntry(data,G);
   else{
     doors(G,0,.729,6.161,5.044,4,.106,iron);
     G.paving(0,1.353,6.723,2.467,.145,'#c8c0ac','石板',4.915);
   }
   const E=F.sub(w*.5*k,0,k*PI/2);
   towerSide(E,k===-1);
   wing(data,F,k)
 }
 court(data,F)
}
