// Exterior studies tied to the project elevations, aerials and as-built entrance photos.
// References, dates and the distinction between design and observed fabric are in SURVEY.md.
import {robotics} from './institute.mjs';
import {PI,group} from './mesh.mjs';
import {frame,sides,clad,granite,redBrick,glazing,doors,inscription,rectangle,keepClear} from './site-kit.mjs';
const rust='#9f5039',tile='#a35340',cl='银边窗',charcoal='#35444d',pale='#e5dbca',al='#b1b7b5';
import {innovation,design} from './innovation.mjs';
export const heights={innovation:design.crown,training:93.9,robotics:59.6};
// Repeating window strips on the training building.
function rows(F,w,n,h,m,{y=0,u=0,v=0,fill=.76,ratio=.83,tex=cl,col='#ffffff',piers=.17,stepColor=rust}={}){
 for(let r=0;r<m;r++){
  let z=y+h*(r+.513);
  F.plane(u,z,v,w,h*ratio,tex,col,n,1,[.96,.96,.72,.72]);
  F.b(u,z-h*ratio*.5,v+.065,w+.14,.11,.256,'#b9b7ad');
  F.b(u,z+h*ratio*.5,v+.042,w+.17,.111,.142,'#604f48');
 }
 if(piers>0)for(let j=0;j<=n;j++)F.b(u-w*.5+j*w/n,y+m*h*.5,v+.059,piers,h*m,.221,stepColor)
}
// The innovation centre has its own two-height plan and asymmetric elevations.
// The west campus plan and the subsequently built elevation show almost
// aligned tower and podium ends. Distances inferred by registering the two
// public views are approximate, not construction dimensions.
function training(data,block){
 const F=frame(-1533,-366,.043,block);
 const W=66.2,A=26.29,B=-7.34,C=-29.18,h=heights.training,H=29.12,crown=91.64;
 const tower=F.sub(0,(B+C)/2),D=B-C;
 const podium=F.sub(0,(A+B)/2),depth=A-B;
 keepClear(data,[[-1533,-360,80,89],[-1529,-297,86,25]]);
 group('工程实训中心／塔楼与玻璃幕墙');
 tower.block(0,0,W,D);podium.block(0,0,W,depth);
 const item=data.buildings.find(b=>b.id===1463010684);
 Object.assign(item.tags,{'building:levels':'23',height:String(h),name:'工程实训大楼'});
 item.p=rectangle(F,0,(A+C)*.5,W,A-C);item.c=F.xz(0,(A+C)*.5);
 item.source='university-park-plan+front-photo';item.approx=true;
 // The lower masonry panels terminate below the taller central frame.
 clad(tower,0,(crown-.82)/2,0,W,crown-.82,D,redBrick,'#fff',4.1);
 const wGlass=44.76,halfGlass=wGlass/2;
 const topGlass=88.31,bh=(topGlass-H)/16;
 for(let k of sides){
   const G=tower.sub(0,k*D*.5,k<0?PI:0),first=k>0?0:-7,
         low=first===0?H:.325,m=(topGlass+low)/2,hh=topGlass-low;
   G.g(0,m,.102,wGlass,hh,.173,'#3c5872');
   for(let j=-23;j<=23;j++)G.b(j*(wGlass/46),m,.251,.078,hh,.16,'#627d92');
   // Thirteen continuous white registers under three glazed storeys.
   for(let j=first;j<=16;j++){
     const y=j<0?.325+(j+7)*(H-.325)/7:H+bh*j;
     const white=j<=13;
     G.b(0,y,.289,wGlass+.034,white?.592:.193,white?.56:.278,white?'#deddd2':'#667684');
     if(j<16){
       G.b(0,y+bh*.721,.305,wGlass,.128,.219,'#778892');
       G.b(0,y+bh*.908,.273,wGlass,.283,.172,'#324658')
     }
   }
   for(const s of sides){
     for(let j=0;j<7;j++){
       const centre=s*(5.741+j*2.776),L=(j%2===0?topGlass:H+bh*13)-low;
       G.b(centre,low+L/2,.494,.456,L,.606,'#d5d5cb');
       G.b(centre,low+L/2,.817,.269,L,.063,'#edece5')
     }
     clad(G,s*24.678,h/2,.283,4.724,h,1.442,redBrick);
     G.g(s*28.739,(topGlass+low)/2,.181,3.737,hh,.162,'#334858');
     G.b(s*28.738,m,.371,.224,hh,.226,tile);
     for(let j=first;j<16;j++){
       const y=j<0?.325+(j+7)*(H-.325)/7:H+bh*j;
       G.b(s*28.752,y,.387,3.704,.402,.719,rust)
     }
     clad(G,s*31.851,crown*.5,.119,2.498,crown,.893,redBrick);
     G.b(s*30.063,89.97,.309,6.075,3.344,.732,rust);
   }
   G.b(0,(h+topGlass)*.5,.369,54.08,h-topGlass,1.272,rust);
   G.b(0,h-.104,.441,54.102,.201,1.188,'#a8563c');
   for(let i=-1;i<=1;i++)G.b(0,91.09+i*1.104,1.013,53.977,.041,.051,'#793e31');
   const E=tower.sub(k*W/2,0,k*PI/2);
   for(let i=-1;i<=1;i++){
     E.g(i*5.284,45.32,.126,3.588,86.476,.161,'#334858');
     for(let j of sides)E.b(i*5.284+j*1.927,45.061,.339,.398,87.14,.64,tile);
     for(let j=-1;j<=1;j++)E.b(i*5.284+j*.942,45.36,.281,.081,86.443,.133,'#617684');
     for(let j=0;j<23;j++)E.b(i*5.284,j*3.823+1.677,.24,3.672,.334,.211,'#583733')
   }
 }
 group('工程实训中心／层叠女儿墙与三个设备间');
 tower.paving(0,0,W-.121,D-.149,crown-.79,'#c8c6bf','屋面 · 防水层',7);
 for(let s of sides){
    tower.b(s*32.916,crown-.422,0,.37,.844,D+.068,rust);
    tower.b(s*26.839,92.139,0,.342,3.494,D,rust);
    for(let j=0;j<8;j++)tower.b(s*27.298,crown-.12,-8.61+j*2.512,.732,1.506,.387,rust)
 }
 for(let i=-1;i<=1;i++){
   const v=i*19.098,u=-4.882,w=i===0?10.781:6.887;
   tower.b(v,92.175,u,w,3.446,6.924,rust);
   tower.paving(v,u,w-.531,6.531,93.893,'#e6e3db','屋面 · 防水层',5.266);
   tower.b(v-.57,91.939,u+3.486,1.518,2.34,.102,'#7a7e78');
   tower.b(v-.57,91.94,u+3.55,.052,2.333,.037,'#34383a')
 }
 group('工程实训中心／实训裙房');
 clad(podium,0,(H-.386)*.5,0,W,H-.386,depth,redBrick);
 for(let k of sides){
   const G=podium.sub(k*W*.5,0,k*PI/2);
   rows(G,depth-4.17,11,4.026,7,{v:.087,tex:'天光窗',stepColor:rust,piers:.527,ratio:.762});
   for(let i of sides)G.b(i*(depth/2-2.175),14.173,.473,1.284,28.34,1.151,rust);
   G.b(0,H-.381,.134,depth,.761,.469,rust);
 }
 const E=F.sub(0,A);
 // The built photograph has two white three-light bays and two darker
 // narrow slots. The early concept drawing had different portal finishes.
 for(let k of sides){
   rows(E,6.836,3,4.016,7,{u:k*24.166,v:.097,piers:.41,tex:'天光窗',stepColor:pale});
   rows(E,4.316,2,4.016,7,{u:k*15.943,v:.105,piers:.281,tex:'暗铜窗',stepColor:rust});
   for(let j=0;j<7;j++){
     E.b(k*24.166,j*4.012+.224,.311,6.884,.528,.622,pale);
     E.b(k*15.943,j*4.012+.224,.345,4.501,.662,.669,rust)
   }
   for(let j of sides)E.b(k*24.166+j*3.258,14.111,.327,.339,28.201,.644,pale);
   E.b(k*29.928,14.16,.259,5.393,28.236,.611,tile);
   E.b(k*19.347,14.156,.26,2.715,28.306,.6,tile);
 }
 E.g(0,14.238,.136,22.84,27.119,.233,'#364e5c');
 for(let i=-12;i<=12;i++)E.b(i*.93,14.255,.317,.077,27.116,.146,'#71899b');
 for(let j=0;j<7;j++)E.b(0,4.01*j,.427,22.811,.535,.834,rust);
 for(let i=-6;i<=6;i++)E.b(i*1.93,18.867,.724,i%2===0?.438:.219,18.109,i%2===0?1.028:.479,tile);
 E.b(0,27.991,.461,W+.094,3.091,1.163,tile);
 E.b(0,29.452,.475,W+.142,.182,1.196,'#b46550');
 // Granite doorway observed at the completion ceremony.
 const portal=E.sub(0,1.472);
 for(let s of sides){
   const x=9.76*s;
   clad(portal,x,4.79,1.567,2.157,9.566,4.434,granite,'#fcf4f3',3.923);
   portal.block(x,1.566,2.175,4.456);
 }
 clad(portal,0,9.631,1.58,21.682,1.069,4.46,granite,'#fcf3f3',3.811);
 glazing(E,0,6.787,.957,17.75,4.698,11,charcoal,'天光窗');
 doors(E,0,.965,17.562,3.844,12,.591,charcoal);
 for(let i=-5;i<=5;i++)E.b(i*1.448,9.072,2.918,.043,.062,4.47,'#988e85');
 E.b(0,.292,2.837,17.482,.571,5.684,'#bcaea0');
 for(let i=0;i<4;i++)E.b(0,.279-i*.058,5.852+i*.338,17.583,.544-i*.114,.361,'#cac4b6');
 (data.platforms??=[]).push([...E.xz(0,2.842),17.534,5.685,.57,1.482,E.a,1]);
 (data.testPaths??=[]).push({label:'工程实训中心裙房入口',path:[E.xz(0,11.521),E.xz(0,1.412)]});

 group('工程实训中心／裙房天窗与屋顶条带');
 const rh=H-.328;
 podium.paving(0,0,W-.446,depth-.137,rh,'#b6ba8c','草甸',7.994);
 for(let i=-7;i<=7;i++)podium.paving(i*4.126,.074,1.026,depth-.569,rh+.024,'#748255','草甸',3.77);
 for(let s of sides){
   podium.b(0,rh+.354,s*(depth/2-.136),W,.786,.306,tile);
   podium.b(s*(W/2-.143),rh+.354,0,.296,.786,depth,tile);
   podium.b(s*25.711,rh+.541,-9.918,7.644,1.114,2.711,tile);
   podium.b(s*25.711,rh+1.113,-9.918,7.445,.114,2.536,al)
 }
 const rooflight=podium.sub(0,-8.02),lw=34.356,ld=14.574;
 rooflight.b(0,rh+.56,0,lw,1.121,ld,rust);
 rooflight.g(0,rh+1.14,0,lw-.618,.257,ld-.271,'#5b7284');
 for(let i=-9;i<=9;i++)rooflight.b(i*1.885,rh+1.335,0,.095,.178,ld-.23,charcoal);
 for(let i=-4;i<=4;i++)rooflight.b(0,rh+1.315,i*1.741,lw-.316,.121,.119,charcoal);
 group('工程实训中心／石材前场与折线拼带');
 F.paving(0,37.77,76.99,23.126,.124,'#ddd9ca','石板',6.131);
 for(let s of sides){
   for(let i=0;i<10;i++){
     const u=3.299*(i+.5)*s;
     F.paving(u,35.257,1.416,16.489,.136,'#918d87','石板',4.528);
     const bend=F.sub(u,44.295,-s*.712);
     bend.paving(0,0,1.426,4.288,.14,'#918d87','石板',4.528);
   }
   for(let j=0;j<3;j++)F.instance('proto_bush'+(j+1),s*(19.911+j*4.1),.146,30.921,1.422,j,.843);
 }
}
export function towers(data,block){robotics(data,block,heights.robotics);training(data,block);innovation(data,block)}
