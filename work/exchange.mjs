// The 2023 reopening photo clearly shows the guest house front. The unobserved
// parts of both buildings follow mapped footprints and repeated window modules.
import {group,poly,hypot,PI,cos,sin,line} from './mesh.mjs';
import {block} from './landmarks.mjs';
import {frame,sides,redBrick,clad,inscription,doors,keepClear,glazing,seeded,rectangle} from './site-kit.mjs';
import {parapet,entranceSteps,bed,shrubs,arc,concrete,white,steel} from './streetscape.mjs';
const R=seeded(4926),brick='#984d3f',beige='#e7dfd5',iron='#494949',gold='#ffca46';
const base=6.577,dy=3.0,H=base+dy*4;
function air(F,x,y,z){
 F.b(x,y,z,.791,.548,.362,'#dedbdd');F.plane(x,y,z+.186,.764,.526,'空调 · 风机');
 for(let i of sides)F.b(x+i*.28,y-.282,z,.046,.043,.414,steel);
}
function perimeter(item,height,levels,blocks,opening,visit){
 const p=item.p;
 item.tags['building:levels']=String(levels);item.tags.height=String(+(height+.64).toFixed(3));
 blocks.push({p,holes:[]});
 poly(p,height,white,[],'屋面 · 防水层',10);
 for(let i=0;i<p.length;i++){
   let [x,z]=p[i],[u,v]=p[(i+1)%p.length],L=hypot(x-u,z-v);
   const F=frame((x+u)*.5,(z+v)*.5,-Math.atan2(v-z,u-x),block);
   const main=opening.includes(i);
   F.b(0,height/2-.213,-.119,L+.058,height+.469,.241,i%4&&!main?beige:white);
   F.b(0,height+.292,-.065,L+.126,.606,.196,concrete);
   F.b(0,height+.625,-.048,L+.203,.107,.297,white);
   F.b(0,.368,.017,L,.644,.115,'#918678');
   if(main){visit(F,L,i);continue}
   if(L<3.2)continue;
   const bays=Math.max(1,Math.round((L-.89)/3.967)),q=(L-.63)/bays;
   for(let j=0;j<levels;j++){
     let y=(j+.52)*height/levels;
     for(let i=0;i<bays;i++){
       let u=(i-(bays-1)/2)*q,w=Math.min(q*.61,2.084);
       F.b(u,y,.038,w+.238,1.85,.102,'#c6b09b');
       F.plane(u,y,.103,w,1.642,'暗铜窗','#e2eff3');
       F.b(u,y-.856,.137,w+.17,.119,.253,concrete);
       if(i%2&&j>0&&R()>.58)air(F,u-q*.426,y-.491,.221)
     }
   }
   for(let k of sides)clad(F,k*(L*.5-.263),height/2,.061,.49,height,.145,redBrick,'#fff',3.8,false)
 }
}
function front(F){
 // The left and right end loggias are narrower than the brick bays.
 // All extents below are estimates from the hotel reopening photograph.
 const B=F.sub(4.071,0),dep=2.338;
 const ends=[-8.646,-6.366,-3.03,0,3.03,6.366,8.646];
 const red='#ad5040';
 for(let j=0;j<4;j++){
  const y=base+j*dy;
  B.b(0,y,dep*.5,17.381,.192,dep+.136,white);
  for(let i=0;i<6;i++){
   const u=(ends[i]+ends[i+1])*.5,w=ends[i+1]-ends[i],m=i===1||i===4;
   if(!m)clad(B,u,y+dy/2,.029,w-.009,dy-.044,.092,redBrick,'#f4f0f1',3.47,false);
   B.b(u-.076,y+1.316,.112,1.458,2.24,.141,iron);
   B.plane(u-.076,y+1.316,.209,1.352,2.109,'暗铜窗','#dadce2');
   if(!m)air(B,u+(i===2?-.976:i===3?.998:.79),y+2.495,.352);
   B.b(u,y+2.613,1.169,1.819,.039,.035,steel);
   for(let k of sides)B.b(u+k*.899,y+2.755,1.17,.034,.307,.037,steel);
   if(m){
     clad(B,u,y+.474,dep,w,1.026,.283,redBrick,'#fff',3.382);
     B.b(u,y+1.035,dep,1.97,.118,.548,white);
   }else{
     const sign=i===0||i===3?1:-1;
     B.b(u+.327*sign,y+.566,dep,w-.65,1.111,.184,white);
     B.b(u,y+1.128,dep,w,.082,.157,concrete);
     for(let h of [.19,.361,.53,.711,.894,1.069])B.b(u-sign*(w/2-.33),y+h,dep,.661,.041,.079,steel);
   }
  }
 }
 for(let k of sides){
  const u=k*4.698;
  for(let s of sides)clad(B,u+s*1.3275,(base+H)/2,dep,.681,H-base,.328,redBrick,'#fff',3.263);
  clad(B,u,H+.631,dep,3.336,1.716,.32,redBrick,'#fff',3.28);
  B.b(8.641*k,(base+H)/2,1.204,.176,H-base,dep+.19,white);
 }
 B.b(0,(base+H)/2,1.786,.214,H-base,1.379,white);
 B.b(0,H+.211,1.261,17.524,.319,2.622,white);
 // Curved concrete cap on a pair of cylindrical piers.
 for(let i=0;i<19;i++){
   const a=(i-9)*.127;
   B.b(2.687*sin(a),H+1.216,-.016+2.687*cos(a),.395,.291,1.312,white,a)
 }
 for(let k of sides)B.disc(k*1.149,H+.713,2.414,.102,.105,.925,white,12);
 for(let x of [-15.966,-10.849]){
   const w0=x<-14?2.07:.953;
   for(let j=0;j<5;j++){
    const y=j===0?2.513:base+(j-.575)*dy+.104;
    const h=x<-14?2.159:1.318;
    B.b(x,y,.193,w0+.341,h+.298,.399,'#d5c4ae');
    B.plane(x,y,.411,w0,h,'暗铜窗','#d1d1ce');
    B.b(x,y-h/2-.068,.387,w0+.378,.121,.281,concrete)
   }
 }
 B.b(-13.299,H*.5,.726,.588,H,1.491,white);
 B.b(-15.979,3.881,.05,4.684,7.751,.08,white);
 for(let j=0;j<5;j++)B.b(-12.614,base+j*dy-.28,.087,10.927,.031,.048,'#a69686');
 lobby(B);
}
function lobby(B){
 group('学术交流中心／门头、首层廊窗及花台');
 // Raised one-storey street frontage. Brown brick piers, alternating high
 // level white panels and the yellow sign sit in front of the balcony wall.
 const E=B.sub(-5.94,5.36),w=6.733;
 B.b(-2.567,2.677,2.678,20.262,5.383,5.355,brick);
 B.paving(-2.563,3.974,20.48,3.419,5.387,'#d2ccc1','屋面 · 防水层',9);
 B.block(-2.567,2.682,20.262,5.375);
 // Upper reveal and recessed doors. Clear green wayfinding bands on the glass.
 E.g(0,2.217,.075,w,3.539,.087,'#212425');
 E.b(0,4.487,.048,6.967,.732,.239,'#d3b994');
 for(let i of [-1,1]){
   const u=i*2.22;
   for(let k of [-1,0,1])E.b(u+k*1.094,1.812,.188,.058,2.81,.138,iron);
   E.b(u,1.683,.279,2.17,.134,.045,'#387a70');
   E.b(u,2.377,.278,2.01,.071,.044,'#397768');
   E.b(u,.473,.294,2.184,.088,.077,'#948c75')
 }
 E.b(0,1.841,.151,2.198,2.782,.094,'#171a1c');
 E.b(0,3.651,.214,6.682,.918,.121,'#231e1c');
 E.b(0,3.189,.236,6.708,.093,.169,'#5a5042');
 E.b(0,4.052,.214,6.829,.127,.137,'#544a41');
 E.sign('实事求是，与时俱进，开拓创新！',-.35,3.654,.302,5.728,.448,'#d12c26');
 for(let i of [-1,1])E.b(i*3.382,2.201,.221,.119,3.948,.191,iron);
 E.b(0,.299,1.022,7.806,.312,2.157,concrete);
 E.b(0,.466,.929,2.423,.035,1.723,'#a44935');
 entranceSteps(E,0,2.086,7.916,3,.127,.111,.311);
 for(let j=0;j<4;j++){
    let x=(j-1.5)*1.589;
    E.b(x,4.569,1.032,.115,.152,1.875,'#c4bfb1');
    E.link([x,4.657,1.953],[x,5.537,.364],.021,'#989185',6);
    E.b(x,4.483,1.962,.144,.234,.216,steel)
 }
 E.g(0,4.686,1.05,5.26,.102,1.766,'#90b2b8');
 E.b(0,4.696,1.946,5.27,.114,.114,concrete);
 for(let j of sides)E.b(0,4.462,1.166+j*.563,5.297,.051,.039,white);
 // Signboard frame of individual metal posts in front of the tiles.
 clad(E,0,5.413,.055,13.527,.793,.488,redBrick);
 E.b(-2.187,6.123,.067,6.273,.896,.463,white);
 E.b(3.191,6.041,.068,4.814,.714,.432,white);
 E.b(4.811,6.247,.121,2.083,2.589,.495,white);
 for(let j=-3;j<=4;j++)E.b(.35+j*.767,5.809,.329,.039,1.231,.076,'#796654');
 E.b(.707,5.542,.352,7.274,.043,.053,'#9d8b6e');
 E.sign('学术交流中心宾馆',.717,5.989,.453,7.311,1.223,'#6e4815');
 E.sign('学术交流中心宾馆',.691,6.013,.471,7.311,1.223,gold);
 clad(E,-5.044,2.609,.053,3.192,5.336,.535,redBrick,'#fff',3.342);
 E.sign('学术交流中心',-4.876,3.742,.378,1.89,.414,'#553330');
 E.b(-4.876,3.502,.373,1.848,.041,.085,'#60422c');
 E.link([-6.601,.104,.441],[-6.601,5.711,.441],.071,'#a0a09a',9);
 E.link([-6.609,5.678,.437],[-6.609,5.678,-1.717],.071,'#adaaa2',9);
 for(let i=0;i<3;i++){
   E.b(-5.051,4.593-i*.141,.335,3.097,.029,.034,'#795449')
 }
 // Piers on the right. The narrow panes are continuous down to the base.
 for(let j=0;j<6;j++){
    const x=4.295+j*1.447;
    E.plane(x,2.459,.165,.867,4.365,'暗铜窗','#acb0b2');
    clad(E,x-.741,2.48,.141,.603,4.93,.385,redBrick,'#fff',3.632);
    E.b(x,.247,.201,.929,.226,.356,'#82514a')
 }
 clad(E,9.103,5.178,.054,6.482,.961,.411,redBrick);
 E.b(8.82,6.087,.084,6.42,.845,.471,white);
 E.b(12.681,6.104,.297,2.046,2.511,.59,white);
 for(let j=0;j<8;j++){
    const a=(j-3.5)*.293;
    E.g(13.796+2.164*sin(a),2.489,-1.74+2.164*cos(a),.659,4.627,.167,'#414e54',a);
    E.b(13.796+2.196*sin(a+.146),2.475,-1.74+2.196*cos(a+.146),.073,4.65,.114,iron,a+.146);
    for(let y of [.257,2.712,4.76])E.b(13.796+2.211*sin(a),y,-1.74+2.211*cos(a),.704,.217,.251,white,a)
 }
 E.paving(0,6.268,8.381,12.278,.147,'#f5e0c9','石板',6.653);
 for(let k of sides){
   for(let j=0;j<3;j++){
     const D=E.sub(k*4.898,1.213+j*.595),h=1.575-j*.433;
     D.b(0,h-.474,0,1.728,.628,.52,'#6b3b29');
     for(let n=-3;n<=3;n++)D.b(n*.223,h-.45,.276,.201,.522,.057,'#8b4333');
     for(let n=-2;n<=2;n++)D.instance('proto_carpet',n*.338,h-.227,0,.182,n*1.252,.152);
   }
   const total=k>0?12.076:7.33;
   if(k>0)shrubs(E,[[4.49*k,3.694],[total*k,3.696]],.348,'proto_bush1',.217,.438);
   if(k>0)for(let i=0;i<3;i++)E.instance('proto_greenPom',6.991+1.835*i,.102,2.641,.788,i*1.326,i?.599:.874);
   const tx=k>0?15.779:-11.29;
   E.instance('proto_treePlane'+(k===1?1:0),tx,.114,4.81,.829,k*2.481)
 }
 // Three stacked bowls on the left and a white picket border around
 // the small bed. Keep the view of the west brick pier free.
 E.b(-7.921,2.556,-2.42,.938,3.736,1.227,white);
 for(let i=0;i<33;i++)E.b(-7.921,.769+i*.109,-1.794,.845,.052,.027,'#7b827e');
 for(let i=0;i<21;i++){
   const a=i*.126-.74,u=-7.403+1.84*sin(a),v=2.023+1.84*cos(a);
   E.b(u,.467,v,.102,.732,.068,white,a);
   E.disc(u,.864,v,.001,.053,.095,white,5);
   for(let y of [.298,.659])E.b(u,y,v,.274,.064,.048,white,a)
 }
 for(let n=0;n<3;n++){
   let r=1.07-n*.227,u=-7.482,y=.663+n*.659;
   E.disc(u,y-.203,2.396,r,r*.472,.37,'#f0e5d5',20);
   E.disc(u,y-.004,2.396,r+.039,r,.086,'#e9dfcd',20);
   E.disc(u,y+.108,2.396,.147,.177,.56,'#c6bbb0',10);
   for(let i=0;i<12;i++){
     const t=2*PI*i/12;
     E.instance('proto_roseGem',u+r*.775*sin(t),y,2.396+r*.775*cos(t),.253,n+t,.215)
   }
 }
 E.disc(-7.482,2.041,2.396,.39,.392,.058,'#695b44',12);
 E.instance('proto_bush2',-7.482,2.062,2.396,.496,1,.582);
 E.b(7.174,.185,3.641,5.966,.173,.685,'#746f62');
 for(let j=0;j<23;j++)E.b(4.288+j*.263,.271,3.993,.093,.317,.044,'#6d503b');
 E.b(3.73,3.581,.352,.598,.436,.055,'#a4a7b7');
 E.b(3.73,3.515,.384,.526,.161,.034,'#ece8e6')
}
export const serviceIds=new Set([988812948,988812957,1005578982,1005578983,1330813490,1330813491]);
export function exchange(data,blocks){
 const b=data.buildings.find(b=>b.id===988812948);
 b.tags['name:zh']='学术交流中心宾馆';b.aliases=['C18','C区18号楼','书香酒店'];
 group('学术交流中心／宾馆与书香酒店');
 keepClear(data,[[-512,-678.275,35.278,25.621]]);
 perimeter(b,H,5,blocks,[5],front);
 const [x,z]=b.p[5],[u,v]=b.p[6],a=-Math.atan2(v-z,u-x);
 const E=frame((x+u)*.5,(z+v)*.5,a).sub(4.071-5.94,6.516);
 (data.platforms??=[]).push([E.x,E.z,7.805,1.95,.455,1.24,a]);
 line([[-513.81,-688.42],[-514.25,-679.65],[-511.54,-664.12]],8.642,.117,'#e3d7c3','石板',6.2);
 line([[-527.784,-684.117],[-527.32,-680.38],[-514.51,-679.114],[-499.71,-678.347]],3.071,.115,'#e0d7c5','人行道 · 透水砖',6.2);
 alumni(data);station(data,blocks);shop(data);
 for(let [id,name] of [[1005578991,'综合商场'],[1005578992,'后勤管理处']])data.buildings.find(q=>q.id===id).tags['name:zh']=name;
}

function envelope(data,id,name,F,w,d,h,n){
 const b=data.buildings.find(v=>v.id===id);
 Object.assign(b,{p:rectangle(F,0,0,w,d),c:[F.x,F.z],approx:true});
 Object.assign(b.tags,{'name:zh':name,height:String(h),'building:levels':String(n)});
 F.block(0,0,w,d);
 return b
}
// Scale of the entrance derived from the paired leaves and the three treads.
// Only the frontage is documented in a ground photograph. Plan of the roof
// garden and position of the third-floor volume are interpretations.
function alumni(data){
 group('北区／校友之家');
 const A=frame(-114.44,-856.693,.031,block),w=42.18,d=30.77,h=8.028;
 const oxide='#935f47',wood='#855138',brown='#4e423b',trim='#323537';
 envelope(data,1005578983,'校友之家',A,w,d,12.43,3);
 keepClear(data,[[-114.3,-854.5,47,42.1]]);
 clad(A,0,h/2,0,w,h,d,redBrick,'#efe9e5',3.83);
 parapet(A,0,0,w,d,h,beige,brick,.85);
 for(let j of sides)for(let k of [0,1]){
    const F=k?A.sub(0,j*d/2,j===1?0:PI):A.sub(j*w/2,0,j*PI/2);
    for(let i=0;i<(k?16:12);i++){
       const x=(i-(k?7.5:5.5))*(k?2.493:2.411);
       if(k&&j===1&&x<-3&&x>-10.7)continue;
       if(k&&j===1&&x>3&&x<11)continue;
       for(let s=0;s<2;s++){
        if(k&&j===1&&!s&&Math.abs(x)<3)continue;
        F.b(x,1.818+s*3.979,.024,1.535,3.488,.088,oxide);
        F.plane(x,2.244+s*3.979,.084,1.414,2.381,'暗铜窗','#cde1f4');
        F.b(x,1.016+s*3.979,.106,1.54,.061,.193,wood);
       }
    }
 }
 const S=A.sub(0,d/2);
 // continuous glazed stair with a screen of narrow timber fins in front
 const stair=S.sub(-6.859,0);
 for(let j=0;j<6;j++){
    stair.g(0,.69+j*1.352,.104,6.51,1.346,.158,j===1?'#8795a1':'#6690aa');
    stair.b(0,j*1.352,.218,6.608,.066,.08,trim);
 }
 for(let i=-2;i<=2;i++)stair.b(i*1.627,4.074,.235,.063,8.106,.102,trim);
 for(let i=0;i<35;i++){
   let z=i<14?1.762:.702;
   stair.b(-7.308+i*.309,2.112,z,.113,3.971,.126,wood);
 }
 for(let s of sides){
   stair.b(-5.242,2.133+s*1.945,1.751,4.252,.098,.155,wood);
   stair.b(-4.156,2.133+s*1.941,.714,14.762,.101,.135,wood);
   stair.b(-5.242+s*2.052,2.132,1.238,.125,3.986,1.197,wood);
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
   stair.b(-2.08+1.143*i,2.215+.618*j,.816,1.034,.559,.034,'#ece6db');
   stair.b(-2.08+1.143*i,2.319+.618*j,.852,.976,.282,.023,['#758faf','#a1b4bd','#7c9aa9'][i]);
   stair.b(-2.08+1.143*i,2.073+.618*j,.852,.976,.155,.021,['#835a44','#7b8c61','#636646'][i]);
 }
 // Brushed brown projecting surround with deep window reveals on the right.
 const D=S.sub(-.071,0);
 D.b(0,2.25,.202,7.124,3.903,.353,wood);
 D.g(0,2.302,.421,3.57,3.603,.084,'#354047');
 doors(D,0,.511,3.492,2.709,4,.466,trim);
 for(let x of [-1.73,-1.207,1.207,1.73])D.b(x,3.631,.52,.069,1.119,.093,trim);
 D.b(0,4.302,1.282,7.447,.212,2.651,oxide);
 for(let s of sides){
    D.b(s*3.618,2.238,1.287,.224,3.989,2.65,oxide);
    D.block(s*3.618,1.287,.224,2.65);
 }
 D.b(0,.243,1.431,7.602,.459,2.936,concrete);
 entranceSteps(D,0,2.918,7.903,3,.078,.126,.346);
 D.b(-2.384,2.469,.424,.483,1.956,.049,'#e3d19e');
 inscription(D,'校友之家',-2.384,2.464,.463,.39,1.58,'#3c3019',true);
 D.b(2.438,2.404,.414,.716,.682,.069,'#d1ba76');
 D.b(2.438,2.406,.459,.354,.226,.011,'#436379');
 for(let s of sides)D.b(7.629+s*3.204,4.241,.337,.744,8.474,.801,oxide);
 for(let i=0;i<2;i++){
   D.b(7.629,4.053+i*3.945,.371,6.183,.999,.744,oxide);
   glazing(D,7.629,2.055+i*3.945,.134,5.622,2.719,3,trim,'暗铜窗');
 }
 D.paving(0,4.882,w+1.256,9.849,.103,'#eeeae1','石板',6);
 for(let j of sides){
   const G=D.sub(13.08*j,3.649);
   shrubs(G,[[-6.901,0],[6.901,0]],.662,'proto_bush2',.118);
   for(let i=-1;i<=1;i++)G.instance('proto_greenPom',i*4.996,.154,-1,1.197,R()*6);
 }
 // Low set-back block and terrace. No access to interiors.
 clad(A,0,h+1.92,-8.477,34.121,3.819,12.662,redBrick,'#fcfbfa',3.89);
 parapet(A,0,-8.477,34.121,12.662,h+3.85,concrete,beige,.51);
 for(let j of sides)glazing(A.sub(0,-8.477+j*6.357,j===1?0:PI),0,h+2.152,.017,29.96,2.309,11,iron,'天光窗');
 A.paving(0,6.261,39.583,16.22,h+.067,'#d1c4ab','石板',5);
 for(let j of sides){
   const u=j*10.95;
   A.b(u,h+.315,11.875,14.975,.492,1.768,concrete);
   shrubs(A,[[u-7,11.894],[u+7,11.894]],.808,'proto_bush1',h+.554,.953);
   A.paving(u,5.064,13.25,8.331,h+.108,'#759055','草甸',3.993);
   for(let i=-2;i<=2;i++)A.instance('proto_bush2',u+i*2.412,h+.136,6.768,1+R()*.44,R()*6);
 }
 for(let j of sides)for(let i=-1;i<=1;i++)A.b(i*3.28,h+1.478,5.386+j*1.314,.175,2.859,.213,brown);
 for(let i=-7;i<=7;i++)A.b(i*.518,h+2.957,5.386,.149,.152,3.919,wood);
}

// The university locates the shop on the ground-level link, A4–A6. The
// appearance of its unphotographed lake-facing display windows is provisional.
function shop(data){
 group('北区／A4—A6 一层连廊');
 const F=frame(-130.15,-652.422,-PI/2+.004,block),w=13.661,d=47.692;
 const b=envelope(data,1330813490,'科大文创',F,w,d,4.738,1);
 b.aliases=['嵙大文创','科大文创用品实体店','A4–A6 连廊'];
 keepClear(data,[[-130,-652.5,81,24.87]]);
 F.paving(0,0,23.286,76.08,.113,'#e6dfd2','人行道 · 透水砖',4.597);
 F.b(0,2.062,0,w,4.113,d,beige);
 parapet(F,0,0,w,d,4.138,white,concrete,.559);
 for(let s of sides){
    const B=F.sub(s*(w+5.978)/2,1.114,s*PI/2);
    B.b(0,2.021,0,6.682,4.034,6.182,white);
    B.block(0,0,6.682,6.182);
    F.b(s*(w+5.978)/2,4.019,1.114,6.179,.221,6.836,concrete);
    const G=F.sub(0,d/2*s,s===1?0:PI);
    clad(G,0,2.073,.019,w+.241,4.192,.196,redBrick);
    for(let t of sides){
       glazing(G,t*3.815,1.858,.24,3.482,2.602,2,iron,'暗铜窗',.129);
       G.b(t*3.815,.458,.255,3.647,.113,.461,beige);
       G.b(t*5.971,1.831,.296,.297,3.403,.456,white);
    }
    doors(G,0,.324,3.371,2.783,4,.251,iron);
    G.b(0,.159,.747,4.532,.237,1.562,concrete);
    G.b(0,3.809,.483,w-.736,1.139,.569,'#ebe6df');
    G.b(0,3.216,.691,w-.381,.152,1.159,'#515253');
    if(s===1)inscription(G,'嵙大文创',0,3.819,.794,3.713,1.003,'#b63429');
    for(let i=-3;i<=3;i++)G.b(i*1.767,3.134,1.021,.277,.027,.128,'#ffffdc');
    for(let j of sides){
       const K=F.sub(w/2*s,(j===1?13.614:-12.343),s*PI/2);
       glazing(K,0,2.191,.063,j===1?17.16:19.497,1.969,8,iron,'砖楼窗');
       for(let i of sides)clad(K,8.821*i,2.029,.069,.577,4.058,.224,redBrick);
       const M=G.sub(4.782*j,2.296);
       M.b(0,.366,0,3.558,.521,1.02,'#987054');
       shrubs(M,[[-1.578,0],[1.578,0]],.476,'proto_bush1',.623,.514);
    }
 }
}
function station(data,blocks){
 group('北区／服务用房');
 const b=data.buildings.find(b=>b.id===988812957);
 b.tags['name:zh']='总配电室';b.approx=true;
 const U=data.buildings.find(b=>b.id===1005578982);
 U.tags['name:zh']='北区附楼';U.approx=true;
 perimeter(b,5.51,1,blocks,[1],(G,L)=>{
    for(let i=-5;i<=5;i++){
      clad(G,i*6.82,2.754,.133,.686,5.498,.293,redBrick);
      if(i===5)continue;
      let x=(i+.5)*6.82;
      G.b(x,2.873,.076,4.373,3.459,.121,'#606566');
      for(let j=0;j<13;j++)G.b(x,1.342+j*.25,.199,4.156,.123,.096,'#999f9f')
    }
 });
 perimeter(U,7.87,2,blocks,[],()=>{});
 group('北区／快递服务中心');
 const F=frame(-242.62,-899.812,-.00629,block);
 const mail=envelope(data,1330813491,'菜鸟驿站',F,63.765,12.171,5.6,1);
 mail.aliases=['快递服务中心'];
 keepClear(data,[[-242.62,-894,68.236,21.133]]);
 F.b(0,2.525,0,63.769,5.049,12.162,'#a1acae');
 parapet(F,0,0,63.91,12.3,5.053,'#94a3ad',white,.484);
 const B=F.sub(0,6.085);
 B.b(0,4.427,.226,63.909,1.271,.539,'#1766a8');
 B.b(0,3.769,1.118,64.181,.192,2.361,'#eef1f2');
 B.b(0,.137,1.351,64.16,.205,2.866,'#cecdc6');
 B.sign('菜鸟驿站',0,4.421,.524,4.348,1.024,'#fffff3');
 for(let i=-7;i<=7;i++){
   const g=B.sub(i*4.193,0);
   if(i%5===0)doors(g,0,.179,3.908,3.367,4,.238);
   else{
     glazing(g,0,2.151,.079,3.973,2.664,2,steel,'银边窗');
     g.b(0,.462,.08,4.172,.782,.21,'#838e98')
   }
   g.b(-2.08,1.914,.235,.173,3.797,.528,'#d9dfde');
   if(i%3===0)g.link([0,3.91,2.231],[0,4.608,.504],.042,steel);
 }
 B.paving(0,6.193,66.241,12.615,.113,'#e3d8ca','石板',6.282)
}
