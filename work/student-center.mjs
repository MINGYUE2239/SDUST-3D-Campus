// Public exteriors only. Orthographic reprojections of 山科云浏览 → 人文景观
// → 繁星广场 (azimuth -149°) and 大学生活动中心 (-180°). The photographs
// resolve the apron, east steps, edge pattern and roof; no construction
// detail drawing is available. All dimensions below are fitted estimates.
import {PI,sin,cos,group,face} from './mesh.mjs';
import {sides,seeded,redBrick} from './site-kit.mjs';
import {arc,arcSegments,solid,shrubs,bed,entranceSteps,white,concrete,steel,ash} from './streetscape.mjs';
const R=seeded(308921),bluestone='#a9a7a1',palestone='#e6e0d5',red='#b77462';
const deg=PI/180;

function apron(H,data){
 group('繁星广场／两侧台阶与花岗石舞台');
 const edge=10.08,half=11.76,length=10.24,top=.928,back=-.16;
 H.b(0,.461,edge-length/2,half*2,.92,length,'#968b7e');
 H.paving(0,edge-length/2,half*2+.04,length,top,'#ede3d9','石板',4.47);
 H.b(0,top-.074,edge+.023,half*2+.089,.139,.125,'#d8cfc2');
 for(let i=-10;i<=10;i++)H.b(i*1.105,.424,edge+.015,.019,.738,.031,'#807568');
 // Pedestrians enter the stage from either shoulder. The risers that run
 // down the middle in some event photos are removable event equipment.
 (data.platforms??=[]).push([...H.xz(0,edge-length*.5),2*half,length,top,.033,0,1]);
 H.block(0,edge+.025,23.621,.079);
 const flight=6,run=.337,end=3.497,w=1.413,dx=half+w/2-.006;
 data.stagePaths=[];
 for(let s of sides){
   const x=s*dx;
   H.b(x,top*.5,(end+back)*.5,w,top,end-back,'#b2a497');
   H.paving(x,(end+back)*.5,w,end-back,top+.004,palestone,'石板',5.5);
   entranceSteps(H,x,end,w,flight,.118,.135,run);
   data.platforms.push([...H.xz(x,(end+back)*.5),w+.002,end-back,top,flight*run,0,1,.118]);
   // Leave the entire step width free at the top landing.
   H.block(s*(half+.052),7.006,.044,6.149);
   H.block(s*(half+w+.086),1.716,.043,3.39);
   data.stagePaths.push([H.xz(x,9.454),H.xz(x,2.73),H.xz(s*6.37,2.73),H.xz(0,4.47)]);
   H.disc(8.67*s,.936,4.054,.329,.329,.015,'#82766b',18);
   for(let i=-2;i<=2;i++)H.b(8.67*s,.95,4.054+i*.113,.523-.036*i*i,.013,.026,'#635c54');
   H.b(10.557*s,1.42,1.768,.754,.921,.471,'#d7d4cd');
   H.b(10.557*s,1.388,2.021,.66,.554,.04,'#aaa9a2');
   for(let j=-3;j<=3;j++)H.b(10.557*s,1.397+.078*j,2.049,.642,.019,.042,'#6f7570');
   // Continuous stretch of dark red foliage under the strip windows.
   const p=[[s*13.49,1.91],[s*35.723,-4.68],[s*35.922,5.533],[s*13.49,5.533]];
   solid(H,p,.103,.206,'#665842','#a39d93','草甸',4);
   for(let i=0;i<25;i++){
     const x=s*(13.995+i*.888);
     for(let v=4.94;v>=2.075-i*.251;v-=.872)
       H.instance('proto_winePom',x,.203,v,.573+R()*.118,R()*6,.312+R()*.069);
   }
   H.block(s*24.728,3.66,22.267,3.633);
   for(let i=0;i<3;i++){
      const u=s*(35.657+i*1.574),v=2.941+i*1.116;
      H.disc(u,1.295,v,.117,.148,2.456,'#5a5141',8);
      H.instance('proto_winePom',u,1.623,v,1.827,1.351*i,1.936)
   }
 }
}

export function starSquare(H,data){
 group('繁星广场／放射铺装与星形石材拼花');
 H.paving(0,18.713,81,43.36,.101,'#d4c5b4','石板',5.34);
 H.paving(0,-9.31,101,28,.081,'#dbcabb','石板',7.9);
 // One fan of alternating stone courses, with a long outer point on each star.
 const z0=2.93,rim=35.82,count=18,dt=PI/count;
 H.poly(arc(0,z0,rim,-PI/2,PI/2,108),.128,'#f5efe5','石板',5.416);
 for(let i=0;i<11;i++){
   const r=6.21+i*2.815;
   H.line(arc(0,z0,r,-PI/2,PI/2,108),i===10?.103:.069,.136,bluestone)
 }
 for(let i=0;i<=count*2;i++){
   const a=-PI/2+dt*.5*i,A=H.sub(0,z0,a),primary=i%2===0;
   A.paving(0,20.85,primary?.116:.068,29.85,.144,primary?'#b1927c':'#ad9f97')
 }
 for(let i=0;i<count;i++){
   const G=H.sub(0,z0,-PI/2+(i+.5)*dt);
   const pts=[[0,-1.642],[.534,-.574],[1.443,-.054],[.542,.474],[0,3.35],[-.536,.475],[-1.44,-.05],[-.534,-.57]];
   G.poly(pts.map(([x,z])=>[x,z+30.941]),.153,'#865449');
   G.poly(pts.map(([x,z])=>[x*.903,z*.913+30.941]),.155,'#cf9480','石板',4.817);
   G.line([[0,29.65],[0,33.743]],.033,.158,'#976654')
 }
 for(let s of sides){
   for(let i=0;i<5;i++){
     const a=(18.96+i*13.721)*deg;
     const x=40.14*s*sin(a),v=z0+40.14*cos(a);
     bed(H,x,v,3.71,3.74,'proto_treePlane'+i%2,.83+R()*.211);
     if(i%2===1)H.instance('proto_bench',x-s*2.15,.11,v-1.79,1,PI+a*s)
   }
 }
 apron(H,data)
}

function standingSeam(F,r,h){
 group('大学生活动中心／六分区蓝色折板屋面');
 // Each sector carries parallel standing seams. A change of direction
 // through sixty degrees at a hip gives the roof its pinwheel pattern.
 const crest=h+.913,hip=h-.136,pitch=(crest-hip)/r;
 const stripe=['#80b7cd','#78adc4','#8ebcd2','#7db3c9','#78aec8','#84bed1'];
 const radius=r-.212;
 for(let k=0;k<6;k++){
    const G=F.sub(0,0,k*PI/3),n=12;
    const y=z=>crest-pitch*z;
    const foot=u=>Math.sqrt(3)*Math.abs(u),edge=u=>Math.sqrt(radius*radius-u*u);
    for(let j=-n/2;j<n/2;j++){
       const u=j*radius/n,v=(j+1)*radius/n;
       const strip=[[u,foot(u)],[u,edge(u)],[v,edge(v)],[v,foot(v)]];
       const p=strip.filter(([x,z],i)=>!i||Math.abs(x-strip[i-1][0])>.0001||Math.abs(z-strip[i-1][1])>.0001);
       face(p.map(([x,z])=>G.p(x,y(z),z)),stripe[(k*2+j+12)%6]);
       if(j!==-n/2){
          G.link([u,y(foot(u))+.026,foot(u)],[u,y(edge(u))+.026,edge(u)],.061,'#38657b',5);
          G.link([u+.027,y(foot(u))+.085,foot(u)],[u+.027,y(edge(u))+.085,edge(u)],.022,'#b5d5dd',4)
       }
       if((k%2&&j===0)||(!(k%2)&&j===-1)||j===2&&k%2){
          const z0=j===2?10.19:2.11,z1=j===2?11.63:k%2?14.514:6.62;
          const corners=[[u+.103,z0],[u+.103,z1],[v-.106,z1],[v-.106,z0]];
          face(corners.map(([x,z])=>G.p(x,y(z)+.048,z)),j===2?'#678d9b':'#5f8496');
          for(let z=z0;z<z1;z+=1.937)G.link([u+.087,y(z)+.061,z],[v-.087,y(z)+.061,z],.032,'#a2b6bb',5)
       }
    }
    const u=radius*.5,d=foot(u);
    G.link([0,crest+.069,0],[u,y(d)+.069,d],.087,'#295269',6);
 }
 // Rolled metal gutter, including the upstand on the inside of the rim.
 arcSegments(F,0,0,r-.122,0,2*PI,96,(G,w)=>{
   G.b(0,h+.079,0,w+.026,.766,.239,'#29516b');
   G.b(0,h+.481,0,w+.024,.065,.257,'#426b83')
 });
 F.disc(0,crest+.052,0,.61,.614,.168,'#bfd3db',24);
 F.disc(0,crest+.162,0,.441,.561,.087,'#3e6778',24)
}

export function drum(F,r){
 group('大学生活动中心／圆厅砖墙与白色方饰');
 const h=15.937,belt=h-3.577,stations=96;
 F.paving(0,0,69,42,.082,'#ebdfce','石板',8);
 F.disc(0,h*.5-.136,0,r-.034,r-.034,h-.272,'#944532',stations);
 F.disc(0,.494,0,r+.083,r+.083,.917,ash,stations);
 // Two independent skins keep the mortar lines continuous across the curve.
 arcSegments(F,0,0,r+.012,0,PI*2,stations,(C,w,i,a)=>{
   C.plane(0,(h+.413)/2,.018,w+.011,h-.621,redBrick,'#ecd4c6',w/4,(h-.621)/4,[.79,.79,1,1],w*i/4);
   C.b(0,belt,.087,w+.017,.215,.127,'#eae5dd');
   C.b(0,h-.153,.052,w+.015,.179,.127,'#ab9a87');
   if(i%4===0){
      C.b(0,belt,.151,1.541,1.533,.209,'#edece4');
      C.b(0,belt,.258,1.195,1.176,.042,'#b6b6ae');
      C.b(0,belt,.294,1.022,1.021,.053,'#dcdbd3');
      for(let s of sides)C.b(s*.466,belt,.341,.045,1.037,.055,'#f0efeb');
      C.b(0,belt-.594,.342,1.244,.051,.177,'#c3beb2');
   }
   if(i%4===2){
      C.b(0,7.671,.089,1.173,.933,.16,'#d8d3c9');
      for(let t=-2;t<=2;t++)C.b(0,7.635+t*.131,.178,1.006,.058,.053,'#a9998e')
   }
   if(i%16===7){
      C.link([0,.74,.157],[0,h-.066,.157],.071,'#79503d',8);
      for(let j=0;j<5;j++)C.b(0,1.32+2.847*j,.153,.193,.077,.236,'#bd998a')
   }
   if(i%16===0){
      C.b(0,1.781,.107,2.784,3.364,.196,'#653d33');
      for(let s of sides){
         C.g(s*.591,1.761,.206,1.108,2.894,.092,'#344142');
         C.b(s*.117,1.351,.294,.043,.552,.076,'#d8c6a7');
      }
      C.b(0,2.81,.267,2.4,.104,.093,steel);
      C.b(0,3.483,.692,3.141,.163,1.393,concrete)
   }
 });
 standingSeam(F,r,h);
 group('大学生活动中心／北弧墙与夹道绿篱');
 for(let s of sides){
   const t0=PI+s*.173,t1=PI+s*1.387;
   const p=arc(0,0,20.421,t0,t1,26),outside=arc(0,0,21.521,t1,t0,26);
   solid(F,[...p,...outside],.081,.574,'#c1b8a2','#9c816e');
   F.line(p,.198,.592,'#ece4d2');
   shrubs(F,arc(0,0,20.979,t0,t1,26),.821,'proto_bush2',.46,.674);
   arcSegments(F,0,0,20.963,Math.min(t0,t1),Math.max(t0,t1),10,(C,w)=>C.block(0,0,w,1.022));
   const A=F.sub(s*3.571,-20.907);
   A.disc(0,.484,0,.117,.119,.816,concrete,8);
   A.disc(0,.837,0,.135,.135,.128,white,8)
 }
}

export function roofDetails(H){
 group('大学生活动中心／屋顶排风与西侧格构塔');
 for(let x of [-25.71,-1.791,25.66]){
    const z=Math.abs(x)<3?-8.332:-12.76;
    H.disc(x,13.439,z,1.063,1.071,.256,'#b8b2a7',20);
    H.disc(x,14.079,z,.696,.691,1.236,'#63675e',16);
    for(let j=0;j<4;j++)H.disc(x,14.186+j*.146,z,.727,.724,.078,'#484941',16);
    H.disc(x,14.772,z,.917,1.126,.262,'#704f45',24);
    H.disc(x,14.924,z,.265,.921,.169,'#684940',24)
 }
 const M=H.sub(-14.854,-3.626,-.248);
 const dark='#4d4644',rust='#665444';
 const nodes=(y,w)=>[[-w,y,-w],[w,y,-w],[w,y,w],[-w,y,w]];
 const tiers=[[13.338,1.561],[15.97,1.14],[18.74,1.04],[21.49,.916],[24.25,.812],[27.019,.71],[29.8,.614],[32.51,.516],[35.22,.444],[37.955,.339],[40.689,.261]];
 for(const [a,,b] of nodes(...tiers[0]))M.b(a,13.493,b,.617,.457,.631,'#998b7d');
 for(let j=1;j<tiers.length;j++){
    const p=nodes(...tiers[j-1]),q=nodes(...tiers[j]);
    for(let i=0;i<4;i++){
       const k=(i+1)%4;
       M.link(p[i],q[i],j<4?.061:.043,dark,6);
       M.link(q[i],q[k],.045,rust,5);
       M.link(p[i],q[k],.032,rust,5);
       M.link(p[k],q[i],.029,dark,5)
    }
 }
 M.link([0,39.45,0],[0,43.704,0],.05,steel,6);
 for(let z of [-3.733,-13.27])for(let s of sides)
   M.link([0,28.24,0],[s*11.28,13.38,z],.017,'#746d66',4)
}

// A stone inlay, not a geographic basemap. Manual silhouette traced against
// the photographed pavement. The outer ring and the four sunken beds remain
// continuous in elevation along both north-south walkways.
function inlay(F){
 const shapes=[
 [[231,168],[240,159],[247,154],[252,156],[256,150],[264,146],[263,151],[269,150],[268,146],[259,139],[268,135],[280,141],[289,135],[306,134],[317,130],[334,132],[349,128],[372,131],[384,133],[393,137],[374,139],[369,145],[362,142],[354,154],[346,154],[345,163],[333,162],[329,166],[317,162],[312,159],[305,167],[301,171],[297,167],[294,161],[290,159],[284,165],[281,155],[276,155],[275,160],[284,169],[292,168],[280,177],[275,185],[274,196],[268,204],[262,203],[256,192],[254,177],[244,172],[232,174]],
 [[383,132],[397,127],[411,129],[425,125],[431,129],[428,136],[409,135],[400,142],[397,136]],
 [[421,137],[435,133],[456,130],[464,128],[471,132],[467,138],[477,144],[468,148],[470,155],[483,162],[477,165],[462,159],[457,155],[451,148],[445,151],[443,144],[428,143]],
 [[480,168],[491,166],[500,169],[504,176],[514,176],[520,181],[515,191],[506,200],[495,204],[475,217],[482,206],[491,199],[486,191],[486,180],[480,177]],
 [[341,194],[350,189],[355,185],[362,188],[365,184],[371,195],[365,201],[355,198],[348,201],[340,199]],
 [[281,233],[297,229],[322,226],[344,223],[363,224],[380,226],[387,233],[393,231],[401,227],[428,231],[446,230],[458,234],[434,236],[409,239],[379,237],[322,239],[273,240]],
 [[332,168],[337,170],[338,178],[345,183],[339,181],[334,179]],[[309,204],[316,201],[327,200],[321,204],[305,210],[282,218]],
 [[275,190],[279,186],[279,194],[276,199]],[[355,179],[365,181],[362,184],[357,182]],
 [[370,155],[376,148],[381,149],[376,154]]
 ];
 for(const p of shapes){
   F.poly(p.map(([u,v])=>[(u-370.3)*.106/(1+(v-178)*.0014),(v-178)*.163/(1+(v-178)*.0014)]),.157,'#b3b3ae','石板',4.353)
 }
}

export function courtNorth(F){
 group('尤洛卡广场／地图石材拼花');
 F.paving(0,0,72.498,58.19,.095,'#e7e3d8','石板',5.38);
 F.paving(0,52,56.039,59.217,.092,'#e4ded6','石板',5.38);
 for(let [z,w] of [[28.44,7.4],[40.72,6.81],[53.26,6.53],[65.66,6.44],[78.01,6.07]])
   F.paving(0,z,55.84,w,.104,'#ba8c7c','石板',4.868);
 for(let s of sides){
   for(let u of [6.25,13.59,20.472])F.paving(s*u,52.101,.518,58.893,.109,'#928e85','石板',5.355)
 }
 for(let z of [32.26,37.15,44.34,49.84,56.74,62.253,69.04,74.86])
   F.paving(0,z,55.91,.265,.11,'#95918b','石板',4.492);
 F.poly(arc(0,0,28.819,0,2*PI,112),.121,'#c39388','石板',4.214);
 F.poly(arc(0,0,20.934,0,2*PI,112),.14,'#f0ede6','石板',4.353);
 F.line(arc(0,0,20.88,0,2*PI,112),.081,.148,'#b3a595');
 inlay(F);
 group('尤洛卡广场／弧形花坛与红叶树');
 for(let i=0;i<4;i++){
    const A=F.sub(0,0,PI*.5*i),a=.285,b=PI/2-a;
    const ring=[...arc(0,0,20.63,a,b,24),...arc(0,0,16.697,b-.048,a+.048,20)];
    solid(A,ring,.128,.301,'#5b7744','#ab9e8d','草甸',4.76);
    for(let r of [17.489,18.684,19.831])
       shrubs(A,arc(0,0,r,a+.059,b-.059,14),.71,'proto_bush2',.201,.867);
    arcSegments(A,0,0,18.655,a,b,11,(B,w)=>B.block(0,0,w,3.863));
    const n=i===0||i===2?2:1;
    for(let j=0;j<n;j++){
       const t=n===1?.742:.648+j*.185,x=18.869*sin(t),z=18.869*cos(t);
       A.disc(x,1.106,z,.11,.146,1.71,'#69574a',8);
       A.instance('proto_winePom',x,1.161,z,1.479,t,1.635);
       for(let s of sides)A.link([x,1.38,z],[x+.691*s,2.446,z+.091],.076,'#635340',6)
    }
    for(let t of [a+.064,b-.064]){
       const G=A.sub(18.586*sin(t),18.586*cos(t),t);
       G.b(0,1.669,0,.102,2.914,.094,'#787879');
       G.b(0,3.276,0,.166,.486,.209,'#eadfc8');
       G.b(0,3.543,0,.191,.085,.236,steel)
    }
 }
 group('尤洛卡广场／轴线树阵与双侧步道');
 for(let s of sides){
    for(let i=0;i<9;i++){
       const z=29.871+i*4.907;
       bed(F,s*3.44,z,6.771,4.892,null);
       F.instance(i%3?'proto_treePlane1':'proto_treePoplar',s*2.797,.216,z,1.093+R()*.144,R()*6,1.139);
       if(i%3===0)F.instance('proto_bench',s*7.664,.109,z,1,s*PI/2);
       if(i%3===1)F.instance('proto_lamp',s*9.176,.117,z,.837,s*PI/2)
    }
    for(let z of [32.51,37.29,43.077,48.761,54.33,59.479,65.117,73.379]){
       for(let x of [19.415,25.872]){
         const A=F.sub(x*s,z);
         bed(A,0,0,2.89,2.875,'proto_treePlane0',z<53?.617:.48);
         for(let j of sides)A.b(0,.472,j*1.204,2.299,.168,.375,'#86725a')
       }
    }
    for(let i=0;i<7;i++)bed(F,32.47*s,-22.533+8.341*i-(i===3?3.18:0),3.42,4.184,'proto_tree'+(i%2?3:1),.93+R()*.187)
 }
}
