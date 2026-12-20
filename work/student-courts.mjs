// Bar dormitories, corner blocks, linked courts and neighbourhood facilities.
// The register uses the campus building codes. Positions, in metres, are
// fitted within the mapped envelopes, leaving the open yards free to walk.
import {gaThirteen,xuezi,xueziPaving} from './community-hall.mjs';
import {group,PI,face,line,poly,cos,sin} from './mesh.mjs';
import {frame,rectangle,sides,seeded,clad,glazing,doors,redBrick,footprint,keepClear} from './site-kit.mjs';
import {parapet,bed,concrete,steel,white,arcSegments,shrubs,entranceSteps,canopy} from './streetscape.mjs';
const rust='#974e3e',dark='#754336',cream='#eae2d7',metal='#525659',sand='#cabbab';
const R=seeded(79345),floor=3.234;
const register=[
  // ID, building, centre X/Z, long axis, short axis, storeys, facade type, door
  [1005579007,'GA1',119.1,-581.19,95.27,20.268,6,'south',-1],
  [1005578989,'GA2',-117.54,-580.51,96.473,20.621,6,'south',1],
  [1005579006,'GA3',131.795,-628.118,75.78,21.091,6,'long',-1],
  [1005578988,'GA4',-130.491,-628.72,74.878,21.571,6,'long',1],
  [1005579005,'GA5',130.49,-674.115,74.6,19.881,6,'long',-1],
  [1005578987,'GA6',-130.65,-675.189,74.965,19.824,6,'long',1],
  [1005579004,'GA7',130.52,-720.883,75.069,19.748,6,'long',-1],
  [1005578986,'GA8',-130.444,-722.041,75.268,19.76,6,'long',1],
  [1005579000,'GA9',69.17,-687.111,20.437,23.644,6,'small',-1],
  [1005578997,'GA10',-69.26,-685.714,19.89,24.819,6,'small',1],
  [1005578999,'GA11',69.046,-723.452,20.63,23.581,6,'small',-1],
  [1005578996,'GA12',-69.68,-725.476,19.926,23.716,6,'small',1],
  [1005579003,'GA13',130.273,-768.175,74.728,20.881,6,'long',-1],
  [1005578985,'GA14',-130.042,-769.282,74.688,20.71,6,'long',1],
  [1005579002,'GA15',130.163,-815.109,75.57,20.26,6,'long',-1],
  [1005578984,'GA16',-129.913,-814.954,75.77,20.645,6,'long',1],
  [1005579001,'GA17',130.024,-857.064,72.961,20.175,6,'long',-1],
  [1005579013,'GB6',368.168,-659.541,45.16,18.173,6,'short',-1],
  [1005579012,'GB8',368.683,-710.627,42.681,18.584,6,'short',-1],
  [1005579011,'GB10',368.917,-753.551,41.33,19.565,6,'short',-1],
  [1005579010,'GB12',365.15,-813.525,47.815,19.685,6,'short',-1],
  [1005579009,'GB14',365.647,-855.821,47.218,19.254,6,'short',-1],
  [988812951,'GC1',-367.13,-661.827,62.19,19.36,6,'medium',1],
  [988812954,'GC2',-561.426,-562.29,83.49,18.838,6,'long',1],
  [988812950,'GC3',-361.496,-708.542,49.76,18.78,6,'short',1],
  [988812953,'GC4',-559.87,-607.179,78.568,20.325,6,'long',1],
  [988812946,'GC5',-375.48,-757.451,76.423,19.94,6,'long',1],
  [988812952,'GC6',-559.73,-659.597,64.88,19.926,6,'medium',1],
  [988812944,'GC7',-387.416,-806.251,45.327,20.859,6,'short',-1],
  [988812947,'GC8',-561.45,-708.014,52.008,19.472,6,'short',1],
  [988812942,'GC9',-379.77,-856.432,80.77,19.568,6,'long',1],
  [988812938,'GC10',-542.361,-757.14,91.219,20.38,6,'south',1],
  [988812949,'GC11',-413.131,-707.712,29.14,23.43,6,'corner',1],
  [988812937,'GC12',-541.4,-807.184,82.688,20.579,6,'long',1],
  [988812945,'GC13',-444.028,-753.602,28.857,21.621,6,'corner',1],
  [988812936,'GC14',-536.14,-856.143,80.821,20.05,6,'long',1],
  [988812943,'GC15',-453.078,-806.946,31.607,24.021,6,'corner',1],
  [988812941,'GC17',-446.071,-855.436,29.38,23.18,6,'corner',1]
];
const thin=[988812939,988812940];
export const dormIds=new Set([...register.map(a=>a[0]),...thin]);
const medium=[3,3,3,3],long=[3,3,3,3,3],south=[3,3,1,3,3,3];
const columns={small:[2,2],corner:[2,2,2],short:[3,3,3],medium,long,south};
function bay(F,u,y,v){
  F.b(u,y,v+.202,.866,.612,.4,'#dbdcd8');
  F.plane(u,y,v+.409,.858,.583,'空调 · 风机')
}
function front(F,w,n,type,name){
 const bands=columns[type],count=bands.reduce((x,y)=>x+y,0)+bands.length+1,span=(w-.33)/count;
 const h=floor*n+.209;
 F.plane(0,.198+floor*n*.5,.036,w-.213,floor*n,'公寓 · 阳台门窗','#ebdcd7',count/4,n/3);
 for(let i=0;i<=n;i++)F.b(0,.221+floor*i,.741,w+.043,i?.178:.336,1.502,i===0?sand:white);
 const enclosed=['GC4','GC11','GC13','GC15','GC17'].includes(name);
 let station=0;
 for(let k=0;k<=bands.length;k++){
   const x0=-w/2+.165+station*span,x=x0+span*.5;
   const edge=k===0||k===bands.length;
   const low=type==='south'&&k===(name==='GA1'?0:bands.length);
   const top=h+(edge?.547:.742)+(low?-.217:0),gap=span*.627;
   for(let s of sides){
     let b=.5*(span-gap);
     const u=x+s*(span-b)*.5;
     F.b(u,top/2,1.223,b,top,.812,rust);
     F.plane(u,top/2,1.634,b,top,redBrick,'#fff',b/3.292,top/3.148)
   }
   for(let j=0;j<n;j++){
     const y=.194+floor*j;
     const mask=enclosed&&(name==='GC4'||(k*3+j)%5!==0);
     F.b(x,y+.362,1.438,gap+.165,1.413,.385,rust);
     F.plane(x,y+.362,1.638,gap+.146,1.406,redBrick,'#fff',gap/3.15,.436);
     if(mask||j===0)F.plane(x,y+1.937,1.582,gap,1.826,'暗铜窗','#d1deec');
     if(j>0&&(j+station)%5!==0)bay(F,x+(k%2?-.418:.418),y+.586,1.66);
     F.b(x,y+1.071,1.659,gap+.114,.064,.169,cream)
   }
   F.b(x,top-.545,1.123,span+.035,1.118,1.098,rust);
   F.b(x,top,.821,span+.097,.148,1.976,concrete);
   station++;
   if(k===bands.length)continue;
   const m=bands[k],wide=m*span,mid=x0+span+wide*.5;
   for(let j=0;j<n;j++){
     let y=.191+floor*j;
     F.b(mid,y+.566,1.351,wide,1.016,.207,j?cream:sand);
     F.b(mid,y+1.071,1.401,wide,.086,.186,concrete);
     if(enclosed&&(name==='GC4'||(j+2*k)%4!==1)||j===0)F.plane(mid,y+2.058,1.392,wide,1.887,name==='GC4'?'天光窗':'银边窗','#dce2d9',m);
     else F.b(mid,y+1.192,1.394,wide,.035,.041,metal);
     if(j>0)for(let a of sides){
       if(m<2&&a<0||R()<.238)continue;
       bay(F,mid+a*(wide*.5-.715),y+.629,1.519)
     }
   }
   for(let j=1;j<m;j++)F.b(x0+span*(1+j),h*.5,.752,.143,h,1.498,concrete);
   F.b(mid,h+.145,.581,wide,.251,1.937,white);
   station+=m
 }
 F.block(0,.681,w,1.363)
}
function stairEnd(F,w,h,n,hasDoor,code){
 if(hasDoor&&code==='GA13')return gaThirteen(F,n,h);
 const width=hasDoor?6.52:4.613;
 F.b(0,1.766,.144,w+.154,3.516,.311,'#cfc5b7');
 F.block(0,.144,w+.154,.311);
 const bottom=hasDoor?3.625:.506;
 F.plane(0,(h+bottom)/2,.242,width,h-bottom,'公寓 · 侧墙','#fff',.5,(n-(hasDoor?1:0))/3);
 for(let k of sides){
   F.b(k*(width/2+.509),h*.5,.428,1.138,h,.911,rust);
   F.block(k*(width/2+.509),.428,1.138,.911);
   if(hasDoor)F.block(k*2.918,2.087,.362,.433);
   F.b(k*(width/2+.509),h+.412,.193,1.173,.761,1.406,rust);
   F.b(k*(w*.5-.225),h*.5,.13,.464,h,.262,dark)
 }
 F.b(0,h-.539,.575,width+2.7,.166,1.204,white);
 if(!hasDoor)return;
 const g=F.sub(0,0);
 g.b(0,1.69,.271,width,3.335,.326,white);
 // Light precast portal with a high glazed transom, dark edge and two
 // paving bands outside, based on the works team's entrance photograph.
 g.b(0,3.18,.591,4.717,.269,.174,'#434043');
 g.paving(0,3.291,5.558,3.938,.175,'#aaa69d','石板',4.3);
 for(let k of sides){
   g.paving(k*1.491,3.291,.444,3.933,.178,'#685f56','石板',3.28);
   g.b(k*2.176,1.594,.546,.149,2.915,.158,'#aca49c')
 }
 doors(g,0,.489,4.216,2.544,4,.397,metal);
 entranceSteps(g,0,.552,5.634,2,.118);
 g.b(0,3.407,1.17,6.652,.291,2.708,white);
 for(let i=-9;i<=9;i++)g.b(i*.231,3.201,1.508,.12,.123,1.836,'#916447');
 for(let j of sides)g.b(j*2.918,1.755,2.087,.362,3.32,.433,white);
 g.b(0,3.344,2.581,2.12,.64,.084,'#34556b');
 g.sign(code,0,3.347,2.631,1.974,.647,'#fdf4da');

}
function courtWindows(F,w,n,count){
 // North wall of C12 seen behind the book room. The public images show
 // a cream base, dark grilles below and outlined windows above.
 F.b(0,1.827,.089,w,3.612,.194,'#d7d1bb');
 const interval=(w-.792)/count;
 for(let k=0;k<count;k++){
    const x=(k+.5-count*.5)*interval;
    if(Math.abs(x)<1.9||Math.abs(Math.abs(x)-w/3)<2.254)continue;
    for(let j=0;j<n;j++){
      const y=2.076+floor*j,v=j?.113:.215;
      F.plane(x,y,v,1.947,1.871,'天光窗',j?'#efeeea':'#8d9491');
      for(const a of sides){
        F.b(x+a*1.008,y,v-.023,.136,2.081,.211,cream);
        F.b(x,y+.974*a,v,2.134,.125,.174,cream)
      }
      if(j===0){
        for(let k=-5;k<=5;k++)F.b(x+k*.164,y,.291,.023,1.866,.028,'#353d41');
        F.b(x,y-.065,.311,1.945,.035,.046,'#44474c')
      }else if(j%4===k%3&&!((k+1)%3))bay(F,x+.564,y-1.225,v+.092)
    }
 }
 for(let i of [-1,1])for(let x of [8.115,22.15,35.47])F.disc(i*x,9.872,.183,.061,.061,19.614,'#deded2',7)
}
function dormitory(data,block,spec){
 const [id,code,x,z,w,d,n,type,door]=spec,angle=code.startsWith('GC')?-.006:.004;
 const F=frame(x,z,angle,block),h=n*floor+.209;
 const b=data.buildings.find(q=>q.id===id);
 Object.assign(b,{p:rectangle(F,0,0,w,d),c:[x,z],source:'map + typology',approx:true});
 b.tags.name=code;b.tags['building:levels']=String(n);b.tags.height=String(+(h+1.5).toFixed(2));
 b.door=[...F.xz(door*(w*.5+.76),0),PI*door/2+angle];
 if(/^GC[0-9]*[02468]$/.test(code)||['GB6','GB8','GB10'].includes(code))b.codeEstimated=true;
 group('学生生活区／'+code+'公寓');
 F.block(0,0,w,d);
 clad(F,0,h/2,0,w,h,d,redBrick);
 parapet(F,0,0,w,d,h,cream,concrete,.786);
 const wall=F.sub(0,d/2);
 front(wall,w,n,type,code);
 const back=F.sub(0,-d/2,PI),bays=Math.max(4,Math.round((w-1)/3.969));
 if(code==='GC12')courtWindows(back,w,n,bays);
 else back.plane(0,h*.5,.029,w-.62,h-.07,'教学楼 · 陶砖','#efebeb',bays/4,n/3);
 back.b(0,.473,.088,w,.917,.186,'#c2b7a9');
 if(code!=='GC12')for(let j=1;j<=n;j++)back.b(0,j*floor+.17,.156,w,.137,.297,cream);
 const cols=w>60?3:w>33?2:1;
 for(let j=0;j<cols;j++){
   const x=w*((j+.5)/cols-.5),t=F.sub(x,-d/2,PI);
   t.b(0,h*.5,.279,3.677,h,.61,rust);
   t.block(0,.279,3.677,.61);
   t.plane(0,h*.5,.6,2.81,h-.61,'银边窗','#e7e1ce',1,n);
   t.b(0,h+.56,-1.695,4.241,1.674,5.493,rust);
   t.b(0,h+1.472,-1.703,4.468,.223,5.672,cream);
   t.b(0,h+.494,1.07,2.71,.593,.237,steel)
 }
 for(let j of sides){
   const G=F.sub(j*w*.5,0,j*PI/2);
   stairEnd(G,d,h,n,door===j&&code!=='GC2'&&code!=='GC4',code);
   // Grade-adapted narrow pavements; the entrances are outside the walls.
   G.paving(0,1.577,d+5.11,3.169,.134,'#eee9dd','石板',6.742);
   if(door===j)G.paving(0,4.494,5.718,8.147,.153,'#f2eee1','人行道 · 透水砖',4);
   F.b(j*w*.302,h+.518,2.951,4.448,.963,1.976,'#b6b6ac');
   F.b(j*w*.302,h+1.071,2.951,4.697,.179,2.18,concrete)
 }
 wall.paving(0,2.639,w+.831,2.644,.107,'#eee9db','人行道 · 透水砖',4.091);
 back.paving(0,1.398,w+.817,2.761,.103,'#f7f1e7','人行道 · 透水砖',4.091)
}

function numberCourt(F,d){
 // The infill and doubled ladder detail are visible from the shared
 // book path. Leave the central doors open to the outdoor passage.
 group('学生生活区／数智广场门厅');
 const wall='#d6ccb4',dark='#354049',pane='#324857';
 const width=d/2-.19;
 for(const s of sides){
   const G=F.sub(s*(width+1.587)*.5,0),w=width-1.587;
   G.b(0,2.054,-.369,w,4.105,.759,wall);
   G.block(0,-.369,w,.759);
   for(let j=0;j<3;j++){
     const x=s*(4.493+j*3.86);
     F.g(x,2.088,.041,2.22,2.297,.063,pane);
     for(let k=-1;k<=1;k++)F.b(x+k*1.11,2.088,.118,.066,2.296,.129,dark);
     for(const h of [1.029,2.656,3.229])F.b(x,h,.114,2.327,.052,.128,dark);
     F.b(x,3.327,.115,2.583,.105,.427,cream)
   }
   F.b(s*1.589,1.742,.055,.116,3.344,.177,dark);
   const leaf=F.sub(s*1.567,-.745,-s*PI/2);
   leaf.g(0,1.522,0,1.446,2.7,.069,pane);
   for(let k of sides){
     leaf.b(.736*k,1.522,.03,.081,2.768,.1,dark);
     leaf.b(0,1.522+k*1.342,.03,1.501,.081,.13,dark)
   }
   leaf.b(0,1.143,.074,1.492,.052,.07,steel);
   F.b(s*4.9,4.701,.112,4.178,1.711,.449,rust)
 }
 F.g(0,3.378,-.039,3.165,1.004,.111,pane);
 for(let k=-2;k<=2;k++)F.b(k*.788,3.396,.051,.074,1.046,.127,dark);
 F.b(0,2.945,.054,3.229,.099,.159,dark);
 F.b(0,3.928,-.119,3.319,.196,.456,wall);
 F.b(0,4.552,.706,5.981,1.495,1.611,wall);
 for(let s of sides)F.b(s*.619,7.498,1.61,.118,6.047,.254,cream);
 for(let i=0;i<10;i++)F.b(0,5.327+.559*i,1.61,1.291,.103,.185,cream);
 for(let k=-1;k<=1;k++)F.b(2.136*k,6.933,.237,.148,3.267,.373,'#a1513e');
 // Blue freestanding panel beside the southern ginkgo row. Preserve
 // the readable title without inventing the copy on its smaller panels.
 const B=F.sub(5.224,2.704,-.101),blue='#347fa7';
 for(let s of sides)B.disc(s*1.545,1.168,0,.055,.057,2.091,steel,8);
 B.b(0,1.45,0,4.017,1.524,.126,blue);
 B.b(-1.593,1.45,.089,.868,1.605,.091,cream);
 B.sign('3',-1.545,1.446,.142,.714,1.494,'#4d6278');
 B.sign('数智广场',.322,2.495,0,2.641,.638,'#f7f6ed');
 for(let s of sides){
   B.b(.37+s*.966,2.32,-.014,.049,.449,.036,steel);
   B.b(.354+s*.832,1.46,.071,1.531,1.19,.026,s>0?'#76b3c7':'#478cb4')
 }
 B.block(0,0,4.04,.253)
}
function gallery(data,F,w,d,source,levels=2,y=4.146){
 // The links leave an open passage below. Do not treat the full projection
 // as a collision block. Only the supports reach the paving.
 const [x,z]=F.xz(0,0),h=levels*floor;
 group('学生生活区／院间连廊');
 let q=Number.isFinite(source)?data.buildings.find(b=>b.id===source):footprint(data,'公寓连廊',rectangle(F,0,0,w,d),[],levels,'plan');
 Object.assign(q,{p:rectangle(F,0,0,w,d),c:[x,z],approx:true,passage:true});
 Object.assign(q.tags,{name:'公寓连廊',height:String(+(h+y+.36).toFixed(2)),'building:levels':String(levels)});
 if(source==='court24')return xuezi(data,F,w,d,q);
 F.b(0,y+h/2,0,w,h,d,concrete);
 for(let s of sides){
   const G=F.sub(w*.5*s,0,PI*s/2);
   for(let j=0;j<levels;j++){
     const z0=y+floor*j;
     G.plane(0,z0+1.693,.038,d-.13,2.186,'银边窗','#d8dfd8',Math.round(d/2.21));
     G.b(0,z0+.467,.116,d,.853,.245,rust);
   }
   F.b(s*w*.5,y+h,0,.48,.559,d+.158,white);
   for(let k of sides){
     F.b(s*(w*.5-.471),y*.5,k*(d*.5-2.489),.566,y,.835,concrete);
     F.block(s*(w*.5-.471),k*(d*.5-2.489),.566,.835);
   }
 }
 F.b(0,y-.208,0,w+.45,.426,d+.065,white);
 if(source===988812939)numberCourt(F.sub(-w*.5,0,-PI/2),d)
}
// The photographs show two different prefabricated modules. Closed
// coloured glass is used for both; no room or interior is modelled.
function kiosk(F,library=false,station=false){
 const edge=library?'#f3f1e7':'#edba26',w=7.934,h=2.948,r=.235,y0=.159,d=2.984;
 F.block(0,0,w,d);
 // Curved corners of the extruded aluminium shell, including both fascias.
 const edgeLoop=(inset,t)=>{
   const out=[];
   for(const [i,k,start] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){
     for(let j=0;j<=6;j++){
       const a=(start+j/6)*PI/2;
       out.push(F.p(i*(w/2-r)+(r-inset)*cos(a),y0+h/2+k*(h/2-r)+(r-inset)*sin(a),t))
     }
   }
   return out
 };
 const strip=(a,b,c)=>{
    for(let i=0;i<a.length;i++){
       const j=(i+1)%a.length;
       face([a[i],a[j],b[j],b[i]],c)
    }
 };
 strip(edgeLoop(0,-d/2),edgeLoop(0,d/2),'#e2e3e2');
 for(const k of sides){
  strip(edgeLoop(-.004,k*(d/2-.074)),edgeLoop(-.004,k*(d/2+.04)),edge);
  strip(edgeLoop(0,k*(d/2+.04)),edgeLoop(.079,k*(d/2+.04)),edge);
  strip(edgeLoop(.079,k*(d/2+.04)),edgeLoop(.079,k*(d/2-.049)),edge);
  for(let j=1;j<=2;j++)F.b(k*w/2,y0+h*j/3,0,.016,.012,d-.158,'#aaafb0')
 }
 F.b(0,y0+h*.5,-.018,w-.204,h-.245,d-.169,library?'#f1efe8':'#e0e1df');
 if(!library){
   const col='#333e4c';
   F.g(0,y0+h*.5,1.438,w-.191,h-.164,.062,'#354551');
   for(let k=-3;k<=3;k++)F.b(k*1.27,y0+h*.5,1.498,.071,h-.182,.093,col);
   for(let k of sides){
     F.b(0,y0+h*.5+(h*.5-.131)*k,1.517,w-.233,.103,.109,col);
     F.link([k*.132,.914,1.557],[k*.132,1.692,1.557],.024,steel,8);
     F.b(k*1.27,1.31,1.556,2.43,.081,.013,'#e8eee9')
   }
   F.b(0,2.557,1.509,2.597,.093,.098,col);
   F.b(0,3.153,1.01,3.781,.041,.097,metal);
   F.sign('智 慧 e 站',0,3.556,1.111,3.873,.779,'#f3c61c');
   for(let k of [-1.38,-.42,.44,1.38])F.b(k,3.258,1.038,.049,.396,.078,steel);
 }else{
   const blue='#244671';
   doors(F,.195,1.47,3.059,2.193,4,y0+.044,'#464646');
   F.b(.195,2.637,1.486,3.133,.345,.081,'#ece7d9');
   F.sign('一站式学生社区',.195,2.702,1.539,1.955,.197,'#75492f');
   F.sign('INTEGRATED STUDENT COMMUNITY',.205,2.547,1.537,1.815,.102,'#595451');
   for(let t of [-2.556,-1.829]){
     F.b(t,1.493,1.431,.251,1.645,.065,'#40444a');
     for(let s of sides)for(let i=0;i<10;i++){
       const a=i*PI/10,b=(i+1)*PI/10,y=1.493+s*.8225;
       face([F.p(t,y,1.465),F.p(t+.125*cos(a),y+s*.125*sin(a),1.465),F.p(t+.125*cos(b),y+s*.125*sin(b),1.465)],'#40444a',null,null,s<0)
     }
   }
   F.sign('共享书屋',2.681,1.556,1.494,1.315,.352,blue);
   for(let k=0;k<3;k++)F.b(2.682,1.937+.073*k,1.487,.548-k*.061,.036,.028,blue);
   for(const s of sides)F.link([2.667,2.183,1.49],[2.667+.315*s,2.282,1.49],.028,blue,6);
   if(station){
      const D=F.sub(5.174,.273);
      D.disc(0,1.124,0,.052,.083,2.145,'#8d9695',12);
      D.b(0,2.213,0,2.164,.507,.073,white);
      D.b(0,2.281,.036,2.119,.336,.031,'#25569d');
      D.sign('祝君乘风起，直上九万里',0,2.281,.059,1.966,.224,'#f9faf0');
      D.sign('科大站',0,2.032,.047,.481,.154,'#202e38');
      D.sign('◂ 东',-.901,2.032,.048,.261,.143,'#20426a');
      D.sign('西 ▸',.89,2.032,.048,.261,.143,'#20426a');
      D.block(0,0,.227,.246)
   }
 }
 F.paving(0,.166,w+1.68,3.978,.154,library?'#eee9df':'#c1837c','石板',4.203)
}
function readingTable(F){
 // Fixed wood slats and a bent steel sled frame, outdoors in the communal court.
 const dark='#353638';
 for(let i=-3;i<=3;i++)F.b(0,.929,.106*i,1.823,.069,.097,'#bc8658');
 for(let k of sides){
   for(let i=-1;i<=1;i++)F.b(0,.565,.735*k+i*.119,1.811,.08,.11,'#b07c4d');
   for(let j of sides){
      F.b(.641*j,.19,.47*k,.078,.081,.985,dark);
      F.b(.641*j,.526,.183*k,.088,.739,.089,dark);
      F.b(.641*j,.374,.741*k,.081,.325,.093,dark)
   }
 }
 F.block(0,0,1.804,1.772)
}
function yardLight(F){
 F.b(0,1.76,0,.145,3.237,.143,'#505359');
 F.b(0,.318,0,.207,.381,.214,'#484d51');
 F.b(0,2.848,0,.169,.578,.152,'#e6ece6');
 for(let s of sides)F.b(.094*s,2.831,0,.031,.631,.192,steel);
 F.b(0,3.294,0,.543,.078,.481,'#515c64');
 F.block(0,0,.186,.181)
}
function sharedYard(data,F,length,wide=false,secondary=false){
 const L=length,B=wide?9.155:7.912;
 group('学生生活区／U+空间与院落');
 const xyz=F.xz(0,0);
 keepClear(data,[[...xyz,L,19.034]]);
 F.paving(0,0,L,19.116,.083,'#879754','草甸',5);
 F.paving(0,0,L,6.253,.132,secondary?'#e3dacf':'#95bdfe',secondary?'人行道 · 透水砖':'沥青',5.047);
 if(!secondary){
   F.paving(0,0,L,3.962,.148,F.x<0?'#d56d62':'#e4a89d','沥青',4.977);
   for(let k of sides)for(let s of [2.02,3.12])F.paving(0,k*s,L,.085,.158,'#f5edde');
   kiosk(F.sub(F.x<0?6.91:-L*.187,-4.824));
   kiosk(F.sub(F.x<0?9.886:L*.111,5.207,PI),true,F.x<0);
   if(F.x<0){
      for(let s of sides){
         F.instance('proto_treeGinkgo',16.492,.123,8.682*s,.746,1.68*s);
         yardLight(F.sub(-1.554,4.647*s));
         yardLight(F.sub(-16.315,4.668*s));
         shrubs(F,[[-10.062,5.421*s],[-3.826,5.421*s]],.658,'proto_bush2',.131,.781)
      }
      // Perimeter pickets flank the gap on the western side of the court.
      for(let s of sides){
         const G=F.sub(-39.215,s*6.525,PI/2);
         G.b(0,.404,0,8.362,.478,.448,'#b9af9f');
         G.b(0,1.976,0,8.451,.092,.124,'#4a5045');
         for(let i=-15;i<=15;i++)G.b(i*.272,1.328,0,.045,1.473,.043,'#565e58');
         for(let i of [-1,0,1]){
            G.b(i*4.159,1.252,0,.364,2.241,.531,'#ab7569');
            G.b(i*4.159,2.413,0,.482,.148,.653,cream)
         }
         G.block(0,0,8.362,.488)
      }
   }
 }
 const links=data.buildings.filter(q=>q.passage&&Math.abs(q.c[1]-F.z)<16.5);
 const underLink=(u,v)=>links.some(q=>{
   const [x,z]=F.xz(u,v);
   return Math.abs(z-q.c[1])<17.3&&Math.abs(x-q.c[0])<Math.abs(q.p[1][0]-q.p[0][0])/2+3.27
 });
 const count=Math.max(4,Math.floor(L/9));
 for(let k of sides){
   for(let j=0;j<count;j++){
     let x=(j-(count-1)/2)*L/count,v=k*B;
     if(!secondary&&Math.abs(x-(k<0?(F.x<0?6.91:-L*.187):L*.152))<6.584)continue;
     if(Math.abs(x)<3.95||x>L*.5-5.05)continue;
     if(underLink(x,v))continue;
     bed(F,x,v,3.19,3.59,'proto_tree'+(j%2?'Ginkgo':2),.734+R()*.176,.097);
     if(!secondary&&j%3===0){
       if(Math.abs(x-L*.165)>8.6||k===-1)yardLight(F.sub(x+1.112,4.317*k));
       if((k===-1&&x<0&&x< -L*.27||k===1&&x< -4.392)&&x> -L*.403)readingTable(F.sub(x+.837,5.55*k));
     }else if(j%3===0){
       F.instance('proto_lamp',x-1.933,.092,v*.698,.787,k<0?0:PI);
       F.instance('proto_bench',x,.171,v*.674,1,k<0?0:PI)
     }
     if(j%3===1)shrubs(F,[[x-2.651,v-1.725*k],[x+2.651,v-1.725*k]],.68,'proto_bush2',.142,.848);
   }
   if(!secondary)for(let i=-3;i<=3;i++){
     F.paving(i*10,2.066*k,.501,.234,.164,'#3f4346');
     for(let a=-3;a<=3;a++)F.paving(i*10+a*.067,2.068*k,.026,.22,.169,'#8c918c')
   }
   F.paving(0,k*10.407,L,2.97,.113,'#f5eee1','石板',5.203);
   for(let x of [-L*.445,0,L*.427])F.paving(x,k*6.217,2.88,9.287,.117,'#efecdb','石板',6.133)
 }
 if(Math.abs(F.x+555.443)<.01){
    xueziPaving(F);
    kiosk(F.sub(8.662,-5.08));
    readingTable(F.sub(4.855,4.651));readingTable(F.sub(8.646,4.668));
    yardLight(F.sub(-6.688,-4.882));yardLight(F.sub(-7.114,4.627));
 }
 const walk={p:[F.xz(-L*.5,0),F.xz(L*.5,0)],w:6.251,kind:secondary?'path':'court',approx:true};
 (data.walks??=[]).push(walk);
}
// The old plan places the C5, C7 and C9 links across the internal
// east-west walks. Keep the centre free. Bed widths and trees are estimates.
function northCourt(data,F){
 const shade=seeded(83017);
 group('学生生活区／C区北院步道与树池');
 keepClear(data,[[F.x,F.z,73.5,22.4]]);
 F.paving(0,0,76,17.668,.075,'#bcb9ab','人行道 · 透水砖',3.748);
 F.paving(0,0,76,5.676,.107,'#e2d9cc','石板',5.298);
 for(let k of sides){
   F.paving(0,2.587*k,75.981,.174,.119,'#847870','石板',3.91);
   for(let x of [-31.9,-15.442,-7.217,1.061,9.304,17.478,25.667,33.817]){
      const v=k*(5.924+shade()*.255);
      F.b(x,.145,v,5.22,.147,3.687,'#d6d3c9');
      F.paving(x,v,4.965,3.421,.222,'#758c47','草甸',2.9);
      F.instance(shade()<.43?'proto_treeGinkgo':'proto_treePlane'+(x>0?0:1),x,.201,v,.832+shade()*.183,shade()*6.28,.84+shade()*.271);
      for(let i of [-1,1])for(let j=-1;j<=1;j++)F.instance('proto_bush2',x+1.758*i,.226,v+j*.96,.631,shade()*6.1,.555);
      if(Math.abs(x)<2||x>20&&x<26||x> -16&&x< -15){
        yardLight(F.sub(x+2.906,v*.824));
        F.instance('proto_bench',x,.115,v*.592,.984,k>0?PI:0)
      }
   }
 }
}
export function community(data,block){
 for(let spec of register)dormitory(data,block,spec);
 for(let [x,z,w,d,id] of [
   [99.112,-604.542,5.547,27.405],[-98.714,-604.419,5.442,27.568],
   [162.227,-697.74,5.746,27.824],[-161.718,-698.697,5.724,27.641],
   [96.294,-791.729,5.462,27.534],[-96.672,-791.933,5.35,26.571],
   [383.315,-732.22,5.023,23.754],[347.501,-834.676,4.783,23.462],
   [-527.735,-585.266,5.794,25.749,'court24'],[-542.168,-683.908,5.316,29.241],
   [-381.871,-684.74,5.261,28.462],
   [-404.877,-781.584,5.324,29.947],[-405.259,-831.994,5.571,31.082],
   [-512.94,-831.64,8.603,29.27,988812939],[-512.28,-782.241,8.937,30.473,988812940]
 ]){
   gallery(data,frame(x,z,0,block),w,d,id);
 }
 for(let [x,z,w,quiet] of [
  [130.735,-697.621,88.904,true],[-130.124,-698.201,88.975,true],
  [130.865,-791.612,89.49,false],[-129.77,-792.17,87.821,true],
  [366.811,-732.802,60.618,true],[366.209,-834.332,60.328,true],
  [-366.297,-685.247,66.016,true],[-555.443,-584.622,78.132,true],
  [-559.931,-684.112,64.255,true],[-539.483,-831.712,96.01,false],[-539.028,-782.638,99.135,true]
 ])sharedYard(data,frame(x,z,0,block),w,false,quiet);
 northCourt(data,frame(-379.277,-781.342,.005,block));
 northCourt(data,frame(-379.771,-832.04,.009,block));
 // A1 and A2 face the main double avenue. White concrete paving at their
 // sides carries the central walk through the open passages to the north.
 group('学生生活区／宿舍入口步道');
 for(let k of sides){
   const F=frame(k*130.173,-605.892,-.003,block);
   F.paving(0,0,85.713,13.302,.064,'#eee4d8','石板',6.885);
   for(let j=0;j<9;j++){
     let x=(j-4)*8.813;
     if(Math.abs(x+31*k)<5.4)continue;
     if(Math.abs(F.x+x-k*98.91)<6.437)continue;
     F.instance('proto_tree'+(j%2?'Ginkgo':1),x,.087,-4.556,.849+R()*.27,j*1.61,.948)
   }
 }
}
