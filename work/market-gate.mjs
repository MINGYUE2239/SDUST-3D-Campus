// North gate, seen looking south from Weihe Road in the university tour.
// Coordinates are in metres. Reconstructed cladding and signage are original
// geometry, no photographic stickers or personal information are embedded.
import {PI,group,face,texture,tone} from './mesh.mjs';
import {seeded,sides,clad,glazing,doors} from './site-kit.mjs';
import {gate,uRail,subway as S} from './market-plan.js';
import {relief} from './market-letters.mjs';
import {fill,disc,glyph,dash,print} from './market-print.mjs';
import {lampLine,iron,steel,alloy,foam,tin,graphite,cable} from './market-props.mjs';

const R=seeded(88079),stone='北街 · 暖粉石岛板',tile='北街 · 门前灰麻',gable='#bf9d8d';
const dark='#302e2d',bead='#d9c4b4',blue='#23639b',wood='#734a39',nickel='#6c7477';
function finishes(){
 for(let k of [tile,stone])texture(k,768,768,(g,w,h)=>{
   const pad=k===tile,n=pad?8:4,m=pad?8:6;
   const b=w/n,d=h/m;
   fill(g,pad?'#89847f':'#9a7869',0,0,w,h);
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const x=i*b,y=j*d;
      fill(g,pad?'#e8e4de':'#e3c5b5',x+.75,y+.75,b-1.54,d-1.54);
      fill(g,R()>.54?'#49362b0e':'#fff8e610',x+1.5,y+1.5,b-2.6,d-2.6);
      fill(g,'#fff5e672',x+.84,y+1.27,b-2.16,1.09);
      fill(g,'#56382650',x+.82,y+d-1.57,b-1.28,1.07)
   }
   for(let i=0;i<72960;i++){
      let x=R()*w,y=R()*h,k=R();
      fill(g,['#0f0d0c27','#53402815','#fdfdfd66','#8260551f'][i%4],x,y,k*1.95+.428,R()*2.1+.5)
   }
 });
}
function trim(F,x,v,w,d,y){
 F.b(x,y-.082,v,w+.157,.216,d+.162,'#debfab');
 F.b(x,y+.052,v,w-.092,.075,d-.203,'#454240');
 for(let s of sides){
    F.b(x+s*(w/2-.153),y+.191,v,.33,.402,d,bead);
    F.b(x,y+.191,v+s*(d/2-.151),w,.402,.327,bead);
    F.b(x+s*(w/2-.153),y+.422,v,.403,.047,d+.11,'#e2ccbb');
    F.b(x,y+.422,v+s*(d/2-.151),w+.13,.047,.385,'#ecd6be')
 }
 for(let j=1,n=Math.round(w/1.48);j<n;j++)F.b(x-w/2+w*j/n,y+.088,v,.031,.02,d-.684,'#514f4b');
 for(let i=0;i<3;i++)F.disc(x+(w/2-.716)*(i%2?1:-1),y+.169,v+(1-i)*d*.348,.077,.087,.198,'#ac9f97',9)
}
function stoneRelief(F,mirror){
 // The panel is a continuous stepped stone meander. Raked joints and
 // three depths give a relief rather than nested picture frames.
 const G=F.sub(0,0),w=9.51;
 G.b(0,2.316,.078,w+.32,3.09,.174,'#8e6f60');
 G.b(0,2.316,.164,w+.14,2.934,.163,'#c09b88');
 G.plane(0,2.316,.252,w,2.736,stone,'#d5c1b7',2.8,1.03);
 const bands=[
  [[-4.68,1.048],[-4.68,3.59],[4.662,3.59],[4.662,1.048],[-1.37,1.048],[-1.37,1.977],[1.816,1.977],[1.816,2.591]],
  [[-4.116,1.937],[-4.116,3.087],[-.611,3.087],[-.611,2.587],[3.161,2.587],[3.161,1.48],[4.043,1.48],[4.043,3.122],[.105,3.122]],
  [[-4.055,1.517],[-2.183,1.517],[-2.183,2.473],[-3.516,2.473],[-3.516,2.003]],
  [[-.733,1.411],[2.459,1.411],[2.459,2.126]]
 ];
 for(let [i,row] of bands.entries()){
   for(let j=1;j<row.length;j++){
      let [u,a]=row[j-1],[v,b]=row[j],w=Math.abs(v-u),h=Math.abs(a-b),x=(u+v)*.5*mirror,y=(a+b)*.5;
      G.b(x,y,.285,w+.316,h+.316,.199,'#ba9482');
      G.b(x,y,.365+i*.009,w+.237,h+.237,.171,'#e3c4ae');
      G.b(x,y+.084,.461+i*.009,w+.206,.032,.018,'#f0d9c7')
   }
 }
 for(let i=-3;i<=3;i++)G.b(i*1.281,2.3,.255,.019,2.768,.017,'#956f5e')
}
function wing(F,s){
 // Local x is across the façade as seen from the street. The wide court
 // block, slit window and shorter service block share a continuous base.
 const u=1.642*s;
 F.block(u,0,14.89,8.461);
 F.block(-7.141*s,-.09,3.41,6.474);
 clad(F,u,2.988,0,14.56,5.444,7.724,stone,'#fdf4ec',3.42);
 clad(F,-7.269*s,-.079+2.796,-.031,3.083,4.836,6.038,stone,'#f7f2ee',3.015);
 trim(F,u,0,14.773,7.936,5.796);trim(F,-7.228*s,-.029,3.183,6.29,5.279);
 for(let a of sides){
   const W=F.sub(u,3.857*a,a>0?0:PI),k=s*a;
   W.b(0,.369,.136,14.794,.458,.381,'#856855');
   W.b(0,.613,.164,14.723,.044,.396,'#e5c1ab');
   // Continuous clerestory turns vertically down to the inner pier.
   glazing(W,-.215*k,4.546,.034,12.46,.665,15,'#715b50','暗铜窗',.081);
   W.b(-.215*k,4.227,.094,12.637,.119,.174,'#947563');
   glazing(W,-5.694*k,2.419,.066,1.147,3.689,2,'#533f37','暗铜窗',.09);
   W.b(-5.692*k,2.16,.155,1.14,.064,.12,'#654739');
   W.b(1.263*k,2.352,.219,12.511,3.698,.48,gable);
   W.plane(1.263*k,2.352,.463,12.493,3.711,stone,'#fbf6f2',3.952,1.203);
   W.b(1.313*k,4.205,.233,12.661,.145,.844,'#d7b39d');
   W.b(1.313*k,4.126,.413,12.621,.045,.423,'#aa876b');
   W.b(-5.079*k,2.35,.302,.192,3.652,.567,'#d9b399');
   stoneRelief(W.sub(1.336*k,.458),k);
   for(let i of [-1,0,1]){
      const x=k*(1.447+i*4.684);
      W.b(x,.236,.973,.415,.155,.341,nickel);
      W.b(x,.321,.944,.363,.043,.248,'#fff7de')
   }
   const Q=F.sub(-7.206*s,3.042*a,a>0?0:PI);
   Q.b(0,4.061,.274,3.41,.242,.675,'#d3b296');
   Q.b(0,3.876,.236,3.272,.119,.456,'#856751');
   glazing(Q,-.612*k,2.232,.067,1.432,1.66,2,'#55443d','暗铜窗',.127);
   Q.b(-.62*k,1.317,.116,1.646,.112,.388,'#bda68f');
   Q.b(.889*k,2.248,.062,.611,1.102,.11,'#efefee');
   Q.b(.888*k,2.384,.127,.403,.082,.041,'#405979')
 }
 const P=F.sub(-8.832*s,0,-s*PI/2);
 P.b(0,.362,.04,6.191,.43,.225,'#8b6c55');
 glazing(P,1.172*s,2.21,.04,2.66,1.641,3,dark,'天光窗',.155);
 doors(P,-1.308*s,.105,1.692,2.818,2,.166,'#5b6565');
 P.b(0,3.495,.351,6.379,.143,.811,'#d5c4ae');
 P.b(0,3.606,.662,6.296,.142,.216,'#775e51');
 if(s>0){
   P.b(0,4.034,.496,6.174,.991,.12,'#293a61');
   print(P,'北门值守牌',0,4.034,.563,6.098,.914,'#203877',(g,w,h)=>{
      fill(g,'#dbdedc',11,8,w-22,2);fill(g,'#dbdedc',11,189,w-22,2);
      for(let i=0;i<9;i++)fill(g,'#e4e9ff',w*.101+i*w*.092,82,w*.046,19)
   },124,false)
 }
 lampLine(P,0,3.369,.64,2.9);
}
function plinth(G){
 const F=G.sub(gate.x,gate.face,PI);
 F.block(0,-5.469,11.773,11.141);
 F.b(0,.354,-5.653,11.819,.547,10.603,'#b5a493');
 F.b(0,.665,-5.65,11.642,.084,10.445,'#4b612c');
 for(let s of sides){
   F.b(5.803*s,.691,-5.668,.163,.168,10.549,'#e1d6c3');
   F.b(0,.668,-5.658+s*5.208,11.794,.146,.136,'#d9cbb8')
 }
 // A low unbroken hedge, visible above the plaque from across the street.
 for(let i=0;i<11;i++)for(let j=0;j<9;j++)
   F.instance('proto_bush'+Math.floor(R()*4),-5.232+1.044*i,.657,-10.223+1.124*j,
      .847+R()*.165,R()*PI,.989+R()*.164);
 F.b(0,.347,-.331,11.737,.417,.954,'#8b6e5c');
 clad(F,0,1.68,-.355,11.493,2.399,.738,stone,'#f7f1ed',3.184);
 F.b(0,2.898,-.333,11.678,.112,.895,'#e5d0b9');
 F.b(0,2.808,.037,11.506,.047,.074,'#bc9987');
 const sizes=[[1.021,.805],[.911,1.019],[.843,1.067],[.99,.922],[.965,1.032],[.941,.921]];
 for(let i=0;i<6;i++){
    const [w,h]=sizes[i];
    relief(F,'山东科技大学'[i],(i-2.5)*1.662,1.587,.024,w,h,.067,
      {font:'STXingkai',color:'#ac2919',side:'#601d14',unlit:true})
 }
 for(let i=-2;i<=2;i++){
   F.b(2.147*i,.225,.478,.468,.112,.299,'#776a5b');
   F.b(2.147*i,.288,.422,.445,.037,.122,'#efe5da')
 }
}

// Span endpoints and curves are registered to the gate plane separately
// from the lane markings. Use the same rails for movement and rendering.
function barrier(G,p,gold=false){
 const feet=gold?'#514638':blue,rail=gold?'#ddba5a':'#e3e7e2',d=.161;
 const post=(x,z)=>{
   G.b(x,.238,z,.264,.172,.298,feet);
   G.b(x,.707,z,.084,1.02,.091,feet);
   G.b(x,.56,z,.09,.132,.097,rail);
   G.b(x,1.151,z,.098,.131,.105,rail);
   G.b(x,1.241,z,.137,.057,.141,feet)
 };
 post(...p[0]);
 for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[u,v]=p[i],dist=Math.hypot(x-u,z-v);
   const F=G.sub(x,z,-Math.atan2(v-z,u-x)),n=Math.ceil(dist/(gold?.978:2.365));
   F.block(dist*.5,0,dist+.018,.14);
   for(let j=0;j<n;j++){
      let w=dist/n,a=w*j;
      post(...F.xz(a+w,0));
      if(gold){
        for(let t of [-1,1]){
           const y=t>0?.332:1.146,k=t>0?1.146:.332;
           F.link([a,y,t*.047],[a+w,k,t*.047],.033,rail);
           F.link([a,y,-t*.047],[a+w,k,-t*.047],.017,'#6d5334')
        }
        F.b(a+w/2,.736,0,.097,.179,.123,feet)
      }else for(let k=1,m=Math.round(w/.152);k<m;k++){
        F.b(a+k*w/m,.704,0,.027,.729,.029,rail)
      }
      for(let h of [.397,1.076])F.b(a+w*.5,h,0,w,.036,.058,rail);
      F.b(a+w*.5,1.15,0,w,.046,.069,gold?rail:blue)
   }
 }
}
function tent(F){
 const red='#872232',deep='#551924';
 for(let i of sides)for(let j of sides){
   const x=i*1.704,z=j*1.418;
   F.b(x,1.361,z,.065,2.487,.062,graphite);F.block(x,z,.127,.126);
   F.b(x,.225,z,.165,.14,.162,dark);
   F.link([x,2.328,z],[x*.675,2.625,z],.019,alloy);
   F.link([x,2.328,z],[x,2.626,z*.662],.019,alloy);
   F.link([x,2.52,z],[i*.64,3.11,0],.021,iron)
 }
 for(let i=0;i<4;i++){
    const A=F.sub(0,0,i*PI/2),a=i%2?1.539:1.813,b=i%2?1.813:1.539;
    A.b(0,2.541,b,2*a,.169,.043,deep);
    A.b(0,2.476,b+.016,2*a,.022,.039,'#c17d74');
    A.b(0,2.577,b+.021,2*a,.118,.047,red);
    face([A.p(-a,2.632,b),A.p(a,2.632,b),A.p(0,3.417,0)],i%2?'#7c2332':'#91293a');
    A.link([-a,2.632,b],[0,3.417,0],.012,'#b64645');
    if(!(i%2)){
       const C=A.sub(0,b+.031);
       print(C,'北门帐篷折边',0,2.551,.021,1.077,.122,red,(g,w,h)=>{
          glyph(g,'山东科技大学',w/2,h/2,w*.86,124,'#fff4e1','STXingkai','normal')
       },62,false)
    }
 }
 F.disc(0,3.429,0,.061,.097,.07,deep,9)
}
function trafficArms(F,s){
 // Twin low islands. The outer vehicle arms are raised, the central pair are down.
 const u=10.034*s;
 F.b(u,.275,4.114,.941,.283,6.329,'#83796b');
 F.block(u,4.114,.956,6.288);
 for(let t of sides)F.disc(u,.275,4.114+3.123*t,.472,.476,.286,'#aa9b7c',18);
 for(let i=0;i<14;i++)for(let t of sides)F.b(u+.478*t,.29,1.111+i*.461,.026,.177,.446,i%2?'#201f1d':'#ffbd37');
 F.b(u,.912,5.762,.691,1.061,1.052,'#ecb640');
 F.b(u,1.446,5.762,.715,.068,1.078,'#575553');
 F.b(u,1.014,6.292,.592,.61,.042,'#2b5269');
 for(let t of sides){
    let a=t<0?3.587:3.972;
    if(t===s){
      const at=f=>[u+t*a*f*.138,1.135+a*f*.991,4.746];
      F.link(at(0),at(1),.076,foam,6);
      for(let i=0;i<7;i++)F.link(at((i+.1)/7),at((i+.58)/7),.081,'#bf3024',6);
      continue
    }
    F.b(u+t*a/2,1.135,4.746,a,.133,.136,foam);
    for(let i=0;i<7;i++)F.b(u+t*a*(i+.375)/7,1.139,4.746,.223,.137,.147,'#a81d26');
    F.b(u+t*a, .697,4.746,.053,.89,.049,'#777876');
    F.block(u+t*a/2,4.746,a,.112)
 }
 F.b(u,1.152,2.152,.607,1.675,.473,'#3f4547');
 F.b(u,1.797,2.152,.591,.104,.533,alloy);
 F.b(u,1.485,2.413,.451,.427,.073,'#233439');
 F.disc(u,1.622,1.718,.048,.07,2.542,'#c4c1b9',9);
 F.b(u,2.8,1.77,.235,.213,.355,'#e1e2df');
 F.b(u,2.776,1.969,.168,.132,.033,'#292c2b');
 for(let t of [-1,1]){
   const L=F.sub(u+t*1.985,7.9,PI);
   for(let j=0;j<7;j++)L.b((j-3)*.511,.19,0,.492,.098,.321,j%2?'#484545':'#c79c27')
 }
}
function wicket(G){
 // Auxiliary white-and-blue booth and information boards at the west end.
 const A=G.sub(-30.616,-902.592,PI/2);
 A.block(0,0,5.101,3.021);
 A.b(0,1.669,0,4.999,3.026,2.866,'#ddd6c8');
 A.b(0,.524,0,5.033,.729,2.928,'#274477');
 A.b(0,2.917,0,5.244,.39,3.112,'#ebebdd');
 for(let a of sides){
   const F=A.sub(0,1.446*a,a===1?0:PI);
   glazing(F,-1.096,1.908,.047,2.348,1.31,3,'#d9d7c7','天光窗',.125);
   F.b(-1.09,1.197,.144,2.573,.089,.242,'#9b9c92');
   doors(F,.86,.123,1.129,2.432,1,.148,'#d8d3bf');
   F.b(1.951,1.538,.091,.683,1.134,.074,'#3b587e');
   F.b(1.951,1.541,.143,.57,.992,.03,'#f6f6eb')
 }
 for(let s of sides){
    const F=A.sub(2.518*s,0,s*PI/2);
    glazing(F,0,1.856,.053,1.32,1.26,2,'#cacbc8','天光窗',.126);
    face([F.p(-1.546,3.1,.012),F.p(1.546,3.1,.012),F.p(0,3.711,.012)],'#efe8d9');
    F.disc(0,.182,1.851,.099,.123,.079,nickel)
 }
 for(let s of sides){
    const q=[[0,3.753],[1.722*s,3.123]];
    face([A.p(-2.712,q[0][1],0),A.p(2.712,q[0][1],0),A.p(2.712,q[1][1],q[1][0]),A.p(-2.712,q[1][1],q[1][0])],'#693126',null,null,s>0);
    for(let i=-15;i<=15;i++)A.link([i*.177,3.782,0],[i*.177,3.144,1.732*s],.023,'#853833')
 }
 for(let i=0;i<7;i++){
   const F=G.sub(-29.906,-906.486-i*1.7,PI/2);
   const bg=['#385c86','#7b4a46','#39646f','#448093','#5e4166','#4d6446','#994b39'][i];
   F.b(0,1.613,0,1.679,1.688,.138,'#d6d9d5');F.block(0,0,1.684,.267);
   F.b(0,2.514,0,1.729,.147,.34,'#798c95');
   for(let j of sides)F.b(.786*j,1.344,0,.079,2.393,.174,alloy);
   print(F,'校门告示栏'+i,0,1.611,.077,1.514,1.537,bg,(g,w,h)=>{
     fill(g,'#ffffe9d5',24,17,w-48,5);
     for(let j=0;j<2;j++){
       const x=11+j*w*.452;
       fill(g,'#f5f0e2',x,36,w*.421,149);
       fill(g,bg,x+6,43,w*.367,37);
       for(let k=0;k<9;k++)fill(g,k%4?'#6f6961':'#ac655a',x+7,91+k*10,(.21+R()*.152)*w,1.89)
     }
   },119,false)
 }
}
// Looking west from the tunnel exit (BV1QM4y117X8 01:18–01:22).
// The table, masonry foot and plaques are shown as observed in that shot.
function eastDesk(G){
 const A=G.sub(17.129,-901.211,-PI/2+.04);
 A.b(0,.882,0,1.642,.074,.657,'#c7b89f');
 A.b(0,.92,0,1.659,.014,.671,'#eee4d5');
 for(let s of sides){
    for(let t of sides){
       A.link([s*.667,.852,t*.219],[s*.704,.181,t*.272],.023,nickel,6);
       A.disc(s*.704,.178,t*.272,.033,.038,.033,graphite,6)
    }
    A.b(.679*s,.401,0,.034,.042,.476,alloy);
    A.link([.665*s,.831,0],[.345*s,.477,0],.017,tin,5)
 }
 A.b(0,.506,0,1.389,.034,.042,dark);
 A.b(.431,.946,.02,.263,.03,.344,'#29517b',-.127);
 A.b(.433,.964,.02,.237,.014,.319,'#ece7dc',-.127);
 A.disc(-.644,1.054,.142,.042,.043,.251,'#9f3833',10);
 A.block(0,0,1.691,.718);
 const F=G.sub(18.882,-899.502,PI);
 const C=F.sub(.119,.23);
 C.disc(0,.262,0,.433,.428,.216,foam,24);
 for(let i=0;i<12;i++){
    const pt=(q,y)=>C.p(.435*Math.cos(PI*q/6),y,.435*Math.sin(PI*q/6));
    face([pt(i,.164),pt(i,.36),pt(i+.473,.36),pt(i+.473,.164)],'#aa2630')
 }
 C.block(0,0,.828,.819);
 C.disc(0,1.292,0,.017,.024,1.873,iron,8);
 C.b(0,2.382,0,.646,1.86,.074,steel);
 C.b(0,2.384,.051,.627,1.828,.033,'#e1e1dc');
 print(C,'门前蓝牌',0,2.382,.076,.601,1.795,'#204179',(g,W,H)=>{
    for(let [i,t] of [...'外来人员车辆登记入校'].entries())glyph(g,t,W*(.278+(i%2)*.44),H*(.116+Math.floor(i/2)*.191),W*.337,H*.132,foam,'SimHei')
 },303,false);
 const W=G.sub(21.707,-898.611,PI);
 for(let i=0;i<2;i++){
   const x=1.017-i*1.232;
   W.b(x,1.818,.409,.551,.888,.026,tin);
   print(W,'门前公示'+i,x,1.819,.426,.523,.851,'#eeeae1',(g,w)=>{
     fill(g,i?'#b54c3c':'#2b6595',1,1,w-2,19);
     for(let j=0;j<12;j++)fill(g,'#887d6e',11,44+11*j,(j%4===3?.638:.84)*w,2)
   },104,false);
   W.b(x,.261,.741,.231,.172,.313,'#195381');
   W.b(x,.357,.748,.093,.232,.114,'#1f5888')
 }
}
function fences(G){
 // East pedestrian lane bends outwards at the tent. The two central rails
 // follow the distinctive flattened U in the overhead view.
 for(let [x,z,v] of [[10.183,-899.29,-903.04],[5.981,-899.29,-903.04],[-5.311,-899.22,-903],[-9.372,-899.22,-903.04]])
   barrier(G,[[x,z],[x,v]],true);
 barrier(G,[[13.947,-902.88],[13.42,-914.24],[13.449,-918.771]]);
 barrier(G,[[10.183,-903.14],[9.676,-916.933]]);
 barrier(G,uRail);
 barrier(G,[[-9.372,-903.13],[-8.901,-915.326]]);
 barrier(G,[[-13.464,-902.419],[-14.33,-904.81],[-14.787,-907.703],[-14.991,-916.271]]);
 barrier(G,[[-17.908,-902.58],[-17.643,-916.788],[-17.969,-917.633],[-18.962,-918.459],[-20.616,-918.976],[-22.263,-919.02]]);
 barrier(G,[[-26.355,-919.03],[-29.623,-919.023]]);
 for(let s of sides){
   tent(G.sub(s*15.826+.433,-901.292,s*.076));
   trafficArms(G.sub(gate.x,-899),s);
   if(s===1){eastDesk(G);continue}
   const A=G.sub(s*18.852+.31,-899.14,PI);
   A.b(0,1.802,.148,.581,1.924,.081,'#194783');
   A.b(0,1.779,.193,.452,1.759,.027,'#253e75');
   for(let i=0;i<4;i++){
     A.b(-.106,2.409-.397*i,.216,.153,.128,.027,foam);
     A.b(.093,2.408-.397*i,.216,.123,.121,.027,foam)
   }
 }
 for(let x of [-19.13,-22.656,-26.03,-29.115,14.792,16.083]){
   G.disc(x,.483,-920.687,.089,.12,.657,'#e1a133',10);
   G.disc(x,.683,-920.687,.098,.103,.087,'#e7e7d8',10);
   G.block(x,-920.687,.194,.197)
 }
 wicket(G)
}

export function manhole(G,x,z,y=.156,rectangular=false){
 if(rectangular){
   G.b(x,y+.006,z,.767,.023,.725,'#42413f');G.b(x,y+.027,z,.703,.019,.674,'#595751');
   for(let i=-5;i<=5;i++)G.b(x+i*.061,y+.038,z,.021,.009,.603,'#272b2b');
   return
 }
 G.disc(x,y+.008,z,.369,.369,.025,'#3b3a38',26);
 G.disc(x,y+.024,z,.338,.338,.018,'#655f56',24);
 G.disc(x,y+.034,z,.303,.303,.012,'#444443',22);
 G.disc(x,y+.041,z,.069,.069,.012,'#82796d',10);
 for(let i=0;i<14;i++){
   const a=2*i*PI/14;
   G.b(x+.207*Math.sin(a),y+.041,z+.207*Math.cos(a),.155,.008,.017,'#72695d',PI/2+a)
 }
}
function paving(G){
 // Stone forecourt and pale east apron. The relief cuts at the stair mouth
 // are made in the substrate too, so there is no surface across the steps.
 G.paving(.24,-893.559,68.957,11.952,.128,'#cbbfb1',tile,4.86);
 G.paving(-6.065,-909.74,45.676,22.362,S.deck,'#d0cbc6',tile,4.752);
 G.paving(-29.686,-909.471,2.811,22.871,.154,'#ebe1da',tile,4.749);
 for(let u of [-23.863,-16.013,-7.864,.237,8.213,16.01])
    G.paving(u,-909.749,.411,22.321,.162,'#a67e6a',tile,4.752);
 for(let z of [-905.628,-912.57])G.paving(-6.06,z,45.681,.426,.161,'#aa8170',tile,4.752);
 for(let i=0;i<4;i++)G.paving(.229,-902.661,.026,6.122,.165,'#bda693',tile,5.32,i*.78);
 for(let s of sides){
   const x=.23+10.122*s;
   G.paving(x,-893.388,8.514,11.439,.164,'#6b6866','沥青',4.99);
   for(let t of [-1,1]){
     G.paving(x+3.977*t,-893.291,.096,10.991,.172,'#ede5d8');
     for(let j=0;j<3;j++){
       const X=x+t*2.051+.113*(j-1);
       G.paving(X,-908.498,(j===1?.17:.094),18.917,.166,'#a3a09b',tile,4.39);
     }
   }
   G.paving(x,-894.899,.085,8.268,.174,'#dbd7c7');
   G.paving(x,-890.561,7.759,.123,.175,'#f1e8d9');
   for(let xx of [x-2.097,x+2.091]){
     let F=G.sub(xx,s<0?-905.172:-915.866,s>0?0:PI);
     F.paving(0,-.159,.18,2.28,.178,'#e7e2d7');
     F.poly([[0,-1.915],[-.452,-.42],[0,-.636],[.455,-.42]],.179,'#f3edde')
   }
 }
 for(let [x,z] of [[.67,-917.753],[-6.281,-913.594],[-26.372,-917.633],[-26.219,-904.74],[16.905,-919.111],[17.56,-913.62],[21.125,-912.22],[22.233,-909.36],[25.746,-909.241],[30.356,-915.685],[32.042,-916.776]])
   manhole(G,x,z,x>16.71?.157:.164);
 for(let [x,z] of [[24.611,-913.368],[27.142,-913.291],[27.824,-915.826]])manhole(G,x,z,.156,true);
 for(let i=0;i<5;i++){
   let x=S.start-1.413-.331*i;
   G.paving(x,S.south,.269,6.778,.169,i%2?'#cec7bc':'#f7f3ed',tile,4.973)
 }
 // Riprap and fence continue out of both sides of the gate.
 for(let s of sides){
    const A=G.sub(.23+34.3*s,-894.81,s<0?PI:0);
    for(let i=0;i<11;i++){
       const H=A.sub(1.874+i*3.747,0);
       H.b(0,.445,0,3.765,.659,.314,gable);
       H.b(0,.815,0,3.759,.107,.416,'#dbc5ae');
       H.b(1.83,1.52,0,.436,2.822,.442,gable);
       H.b(1.83,2.96,0,.538,.135,.535,bead);
       for(let j=0;j<16;j++)H.b(-1.568+j*.205,1.878,0,.036,2.021,.042,'#484842');
       for(let h of [1.076,2.556])H.b(0,h,0,3.718,.057,.067,nickel)
    }
    A.block(20.54,0,41.138,.302);
    const E=G.sub(.23+75.257*s,-894.824,PI/2);
    E.block(5.901,0,11.833,.289);
    E.b(5.91,.446,0,11.844,.626,.378,gable);
    for(let k=0;k<51;k++)E.b(k*.231,1.796,0,.037,2.061,.036,nickel);
    for(let h of [.98,2.575])E.b(5.92,h,0,11.833,.073,.064,nickel)
 }
}
export function gateBuildings(G){
 group('北门小吃街／北大门校名墙');finishes();plinth(G);
 for(let s of sides){
   group('北门小吃街／北门'+(s<0?'西':'东')+'门房');
   wing(G.sub(gate.x+s*25.18,-894.71,PI),-s)
 }
 group('北门小吃街／北门广场');paving(G);
 group('北门小吃街／北门护栏与岗亭');fences(G);
 for(let i=0;i<3;i++)cable(G,[-44.71,10.801+i*.419,-903.667+i*1.5],[42.239,11.202+i*.447,-903.699+i*1.5],2.63,.021,'#514b47',27);
 for(let x of [-44.71,42.239]){
    G.disc(x,6.268,-902.112,.089,.202,12.391,nickel,11);
    G.b(x,10.718,-902.133,.171,.15,4.423,iron);
    for(let i=0;i<3;i++)G.disc(x,11.062+i*.226,-903.699+i*1.5,.136,.143,.438,'#cecebf',8);
    G.block(x,-902.112,.397,.39)
 }
}
