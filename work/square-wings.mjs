// Survey of the two courts either side of Taishan Square. The middle glass
// hall, the floor immediately above it and the outlined stair towers are
// distinct parts of the elevation. The OSM courts differ by over ten metres.
import {foreignLanguagesEntrance} from './foreign-languages.mjs';
import {forecourt,courtWall,j2Square,j3Garden,rearGallery} from './courtyard.mjs';
import {group,PI,stoneFacet,tone} from './mesh.mjs';
import {sides,seeded,frame,glazing,doors,clad,keepClear,redBrick,marble,rectangle,inscription} from './site-kit.mjs';
import {concrete,white,ash,steel,bed,parapet,entranceSteps,shrubs,plaqueRock} from './streetscape.mjs';
import {bar,course,portico,vent,ribbon,bayNumber} from './academic.mjs';
const R=seeded(60280),red='#994839',dark='#77392f',bronze='#514b40',grey='#a9acac',frameWhite='#dbd8d0';
export const squareIds=[20022126,20030466];
function inset(A,u,h,w,d=0,end=false){
 const y=2.424+h*3.976;
 const m=h===0?2.535:2.038;
 A.plane(u,y,d+.036,w,m,end?'砖楼窗':'银边窗','#f5f6fc');
 A.b(u,y-m*.5-.034,d+.159,w+.229,.119,.361,h===4||h===0?white:ash);
 A.b(u,y+m*.5+.009,d+.067,w+.051,.101,.151,bronze);
 for(let s of sides)A.b(u+s*w/2,y,d+.093,.089,m,.201,grey);
 if(!end&&h&&h!==4&&R()>.671)vent(A,u+w/2+.53,y-.663,d+.037);
}
function stair(A,num,side,high){
  const q=side,H=high?23.163:22.047;
  clad(A,0,H/2,-4.71,5.339,H,11.72,redBrick);
  A.block(0,-4.71,5.339,11.72);
  parapet(A,0,-4.71,5.339,11.72,H,red,red,.62);
  A.b(2.396*q,H*.5+.252,1.345,.486,H+.898,.41,red);
  A.b(-2.462*q,H*.5+.252,1.329,.3,H+.797,.379,red);
  A.g(.01*q,10.393,1.198,1.129,16.459,.127,'#274356');
  for(let i=0;i<=12;i++)A.b(0,2.186+i*1.371,1.29,1.146,.061,.082,steel);
  for(let k=0;k<5;k++)A.b(0,19.572+k*.591,1.288,3.57,.216,.346,white);
  if(num)bayNumber(A,num,1.663*q,18.315,1.281)
}
function mainFace(data,F,no,w,h){
 // The white bands beneath the fifth storey are spandrels, not another row of windows.
 for(let s of sides){
   const B=F.sub(s*(w*.5-4.426),-.259);
   clad(B,0,10.235,-6.039,8.752,20.46,15.893,redBrick);
   B.block(0,-6.039,8.765,15.905);
   if(no==='J2'&&s>0){
     // The chemistry building behind the reading statue: light grey plinth
     // up to the lower band, one tall grille and a white downpipe by the loggia.
     B.b(0,2.128,1.964,8.761,4.231,.119,'#c2c3bb');
     B.b(0,2.932,2.032,8.775,.036,.047,'#a2a29e');
     for(let k=-3;k<4;k++)B.b(k*1.211,2.142,2.031,.018,4.206,.014,'#a2a4a0');
     B.plane(3.273,2.304,2.046,1.131,2.026,'砖楼窗');
     for(let i=-3;i<=3;i++)B.b(3.273+i*.138,2.287,2.065,.018,1.918,.028,'#525759');
     B.link([-4.184,.169,2.136],[-4.184,20.48,2.136],.081,frameWhite,10);
     for(let i=0;i<5;i++)B.b(-4.18,.933+3.979*i,2.131,.237,.049,.269,concrete)
   }
   for(let k=0;k<5;k++){
     B.b(0,k*3.927+4.316,1.969,8.762,.124,.152,white);
     B.plane(3.273*s,k*3.93+2.323,1.969,1.149,1.936,'砖楼窗');
     B.plane(-6.871*s,k*3.964+2.483,.451,5.876,3.226,'天光窗','#fff',2);
     B.b(-6.807*s,k*3.955+.529,1.157,5.938,.211,1.439,concrete);
     B.plane(-6.812*s,k*3.953+1.107,1.835,5.897,.963,'阳台 · 护栏');
   }
   B.b(-6.83*s,10.81,2.009,.489,21.667,1.161,red);
   B.b(0,20.45,-6.036,8.879,.166,16.028,red);
   for(let j=-2;j<=2;j++)B.b(j*1.742,20.869,.075,.213,.969,.227,white);
   B.b(0,21.364,.097,7.011,.208,.238,white);
   if(s>0)bayNumber(B,no,1.406,19.157,2.09);
   const x0=11.277,x1=w*.5-14.237,unit=(x1-x0)/5;
   clad(F,(x0+x1)*.5*s,2.138,.069,x1-x0,4.236,.347,marble,'#ebebe4');
   for(let i=0;i<5;i++){
     const x=(x0+unit*(i+.5))*s;
     for(let k=0;k<5;k++){
       const u=unit*.806;
       inset(F,x,k,u,k===0?.271:0,true);
       if(k===4)F.b(x,16.672,.126,u+.109,1.206,.24,frameWhite);
       if(k>0&&i===0&&(s===1&&k===4||s===-1&&k===2))vent(F,x,k*3.976+1.502,.182);
     }
     F.b(x+.497*s*unit,2.235,.441,.292,4.411,.843,concrete);
     if(i===1||i===4)F.b(x+unit*.5*s,17.997,.167,.423,4.49,.34,red);
   }
   const wx=(x0+x1)*.5*s;
   F.b(wx,20.377,.274,x1-x0+.656,.308,1.236,frameWhite);
   F.b(wx,20.673,.389,x1-x0+.625,.09,1.421,white);
   F.b(wx,4.364,.274,x1-x0+.656,.272,.958,white);
   for(let i=0;i<5;i++)F.b(35*s,2.029+i*4.068,.216,.16,4.085,.364,'#bebbb1');
   stair(F.sub(s*8.437,.506),null,s,true);
 }
 const A=F.sub(0,.1);
 // Central four-storey curtain wall. Split the black glass with fine transoms.
 A.g(0,9.582,.068,11.938,11.826,.082,'#2d4452');
 for(let i=-4;i<=4;i++)A.b(i*1.4,9.633,.243,.064,11.798,.112,'#52606b');
 for(let i=0;i<3;i++){
   A.b(0,4.038+i*3.879,.156,11.693,1.117,.058,'#253847');
   for(let y of [3.612,4.08,4.623,7.25])A.b(0,y+i*3.879,.243,11.842,.071,.139,'#969f9f')
 }
 for(let i=-1;i<=1;i++)inset(A,i*3.967,4,i===-1?2.182:3.177,.023,true);
 if(no==='J3'){
   A.sign('外 国 语 学 院',0,11.636,.403,7.772,1.354,'#f15542');
   A.sign('College of Foreign Languages',0,10.309,.405,7.622,.688,'#fa7762');
 }
 for(let i=-3;i<=3;i++)A.b(i*1.724,20.943,.149,.217,1.357,.258,white);
 A.b(0,21.689,.165,14.654,.284,.634,white);
 A.b(0,21.678,-2.076,14.654,.157,.34,white);
 for(let i=-3;i<=3;i++)A.b(i*1.724,21.651,-.969,.216,.156,2.512,white);
 if(no==='J3')foreignLanguagesEntrance(A);
 else{
   doors(A,0,.231,10.492,3.411,8,.581);
   A.b(0,4.07,1.942,12.523,.29,4.035,'#bdb7a6');
   for(let s of sides)A.b(5.582*s,2.055,3.649,.405,4.11,.426,concrete);
 }
 A.b(0,.291,2.258,12.914,.572,4.383,'#cdc6b8');
 entranceSteps(A,0,4.45,12.846,4,.072,.125);
 (data.platforms??=[]).push([...A.xz(0,2.25),12.978,4.47,.581,1.392,F.a,1]);
 forecourt(F,no,w);
}
// Both south faces read 3 narrow windows + 2 stair windows + 5 broad bays
// counting outward from the square. The white spandrels stop below level 5.
// The service side is less visible. Do not mirror J2's risers onto it.
function lateral(A,near,depth,side,j3){
 const south=(side===1)===j3;
 const R=A.sub(0,.027),widths=j3?[15.296,5.973,depth-21.269]:[15.182,5.914,depth-21.096];
 let u=-depth*.5;
 for(let i=0;i<3;i++){
   const b=widths[i],n=i===0?3:i===1?2:5,v=i===0?.759:i===1?.139:.385;
   const x=(u+b*.5)*side,M=R.sub(x,v),h=i===0?22.056:20.895;
   clad(M,0,h*.5,-.459,b,h,.919,redBrick);
   M.b(0,2.216,.107,b,4.329,.286,'#cbc9c0');
   M.b(0,4.358,.152,b,.152,.402,white);
   const len=(b-(i===2?1.764:.965))/n;
   for(let k=0;k<n;k++){
     const p=(k+.5-n*.5)*len;
     for(let l=0;l<5;l++){
       let y=2.432+l*3.961;
       const g=len*(i===1?.873:i===0?.858:l===4?.914:.774);
       const z=l===0?.284:.055;
       M.plane(p,y,z,g,2.015,i===1?'银边窗':'J1 铝窗'+((i+2*k+l+near)%3));
       M.b(p,y-1.047,z+.097,g+.121,.106,.233,frameWhite);
       if(l===2||l===3){
         if(i!==1)M.b(p,y-1.611,.089,g+.057,1.089,.159,'#e0dfd9');
       }
       if(i===1&&l>0&&!k&&(l+near)%2)vent(M,p-.787,y-.805,.095);
       if(south&&l===4&&i===0&&(!j3&&k<2||j3&&k===2))vent(M,p+.681,y-1.465,.128);
       if(l===4||!l){
          for(let sign of sides)M.b(p+sign*(g+.035)/2,y,z+.054,.075,2.101,.183,grey);
       }
     }
     if(!j3&&south&&(i===0&&k!==2||i===2&&k===3)){
       const a=p+len*.5,t=h+.57,out=i===0?(k===0?-1:1):1;
       const pipe=[[a+out*1.356,6.004,.596],[a+.21*out,6.004,.596],[a,6.233,.596],[a,t-.238,.596],[a,t,.357],[a,t,-3.972],[a,t-.427,-4.189],[a,21.404,-4.189]];
       for(let j=1;j<pipe.length;j++)M.link(pipe[j-1],pipe[j],.194,'#d0d4d6',9);
       for(let j=0;j<4;j++)M.b(a,7.077+3.919*j,.326,.497,.083,.722,'#899194');
     }
   }
   if(i!==1){
     M.b(0,17.207,.145,b,.129,.382,concrete);
     for(let j of sides)M.b(j*(b*.5-.12),10.713,.083,.184,12.676,.276,red)
   }
   M.b(0,h,.032,b+.075,.123,.361,i===0?red:concrete);
   if(i===0){
     M.b(0,h-.806,-3.207,b-.083,.336,6.386,'#bcbcb8');
     for(let sign of sides)M.b(sign*(b/2-.125),h-.379,-3.166,.243,.76,6.497,red)
   }
   if(i===2&&south){
     const T=M.sub(side*(b/2-1.335),-5.149);
     clad(T,0,20.942,0,2.876,1.719,9.535,redBrick);
     T.b(0,21.863,0,2.98,.174,9.615,concrete);
     T.b(-side*.647,22.338,-1.627,1.07,.831,1.658,'#c0c5c0');
   }
   u+=b
 }
}
// Behind the south wing an open steel grid spans the chemistry roof. The
// ducts visible on the north range turn down over the courtyard parapet.
function labPlant(F,w,d,H){
 group('J2／屋顶排气总管与格栅');
 const L=F.sub(-w/2,-d/2,-PI/2),tin='#c5cbcb',dark='#787c7d',frame='#999fa0';
 const pipe=(points,r=.245)=>{for(let i=1;i<points.length;i++)L.link(points[i-1],points[i],r,tin,9)};
 for(const [z,left,right,height,count] of [[-3.3,6.56,20.184,21.429,3],[-15.817,-18.048,12.669,21.628,3],[-81.628,-14.822,17.763,21.778,6],[-86.219,-15.493,7.63,21.376,3]]){
   pipe([[left,height,z],[right,height,z]],.433);
   for(let j=0;j<count;j++){
     const x=left+(right-left)*(j+.245)/count;
     L.b(x,20.77,z,.843,.969,.593,dark);
     if((z<-80||j===0)&&j%2===0){
       L.disc(x,height+.193,z,.465,.438,1.773,tin,10);
       L.disc(x,height+1.251,z,.411,.479,.338,'#757b7d',10);
       L.disc(x,height+1.496,z,.614,.611,.18,tin,10);
     }
     L.b(x+1.313,20.49,z-1.911,1.893,.521,1.187,grey);
     pipe([[x+1.313,20.63,z-1.911],[x+1.313,height,z-1.911],[x+1.313,height,z]]);
   }
 }
 for(let [z,dx] of [[-81.628,0],[-15.817,1.797]])for(const x of [-10.81,-6.434,-1.921,1.388,3.453,8.233]){
   const r=z<-80?-73.34:-19.604,faceSide=z<-80?1:-1,u=x+dx;
   pipe([[u,21.548,z],[u,21.548,r+faceSide*.179],[u,21.351,r+faceSide*.437],[u,19.123,r+faceSide*.437]],.183);
 }
 for(let s of sides){
    const z=-46.757+s*6.129;
    pipe([[9.29,21.877,z],[8.231,21.832,z],[8.203,21.59,z+5.424*s],[8.203,19.332,z+5.616*s]],.282)
 }
 for(let i=0;i<=12;i++){
    const z=-16.117-i*4.57;
    for(const u of [-26.036,-21.927]){
      L.b(u,21.835,z,.091,2.863,.095,frame);
      L.b(u,21.882,z-2.215,.076,.087,4.557,frame)
    }
    L.b(-23.981,23.256,z,4.265,.094,.104,frame)
 }
 for(let j=0;j<=5;j++)L.b(-26.039+j*.831,23.236,-43.54,.069,.103,54.966,frame);
 for(let j=0;j<3;j++)L.b(-23.972,21.49,-41.219-j*3.469,3.952,2.095,2.617,'#b9bec1');
}
// J3's long north inside wall is a glazed gallery with strong white bands.
function gallery(A,w){
 for(let j=0;j<5;j++){
   const y=2.216+j*3.893;
   ribbon(A,0,y,.041,w,2.994,9,'天光窗','#9da6ae',.115);
   A.b(0,y+1.849,.073,w,.614,.15,red);
   A.b(0,y+1.552,.19,w+.083,.173,.474,concrete);
   if(j>0)A.plane(0,y-.927,.292,w,.947,'阳台 · 护栏','#f7f8f9',6);
   for(let s of sides)A.b(s*w*.25,y,.151,.221,3.695,.346,grey)
 }
}
function court(data,b,block,j3=false){
 // Fitted to the end walls on the low and high axial photographs.
 // The rear service bars are thicker than their mapped linework,
 // especially J3. Keep the positions of both courtyard gaps.
 const front=j3?79.792:-82.167,angle=(j3?-1:1)*PI/2-.008;
 const F=frame(front,j3?-162.493:-162.979,angle,block);
 const w=j3?91.866:94.327,d=j3?53.768:53.691,H=20.221;
 const a=j3?11.612:12.739,bk=j3?7.592:8.044;
 const no=j3?'J3':'J2';
 group(no+'／泰山广场立面');
 keepClear(data,[[j3?72:-71,-162,32,97],[j3?108:-107,-162,53,95]]);
 b.tags.name=no+' '+(j3?'外国语学院':'化工学院');
 b.tags['building:levels']='5';
 bar(F,w,a,H);
 mainFace(data,F,no,w,H);
 if(!j3){
   labPlant(F,w,d,H);
   for(let s of sides)for(let j=0;j<5;j++){
     let u=s*(16.012+j*5.661);
     F.b(u,H+.625,-5.68,2.431,1.181,1.617,'#adacad');
     F.disc(u,H+1.413,-5.693,.485,.471,.481,'#c4cec9',9);
     F.disc(u,H+1.726,-5.704,.557,.508,.229,steel,9);
     F.link([u,H+1.109,-5.68],[u,H+1.107,-11.773],.304,grey,8);
     F.link([u,H+1.107,-11.773],[u,H+.127,-12.228],.292,grey,8)
   }
   for(let s of sides)F.link([s*11.613,H+1.036,-8.922],[s*42.168,H+1.036,-8.922],.414,'#b8b9ba',8)
 }
 group(no+'／双内院和南北翼');
 const halls=b.holes.map(path=>{
   const coords=path.map(([x,z])=>[(x-F.x)*Math.cos(angle)-(z-F.z)*Math.sin(angle),(x-F.x)*Math.sin(angle)+(z-F.z)*Math.cos(angle)]);
   const u=coords.map(pt=>pt[0]);return [Math.min(...u),Math.max(...u)]
 }).sort((l,r)=>l[0]-r[0]);
 const back=F.sub(0,-d,PI);
 if(j3){
   bar(back,w,bk,H);
   course(back,0,.123,.042,w-1.784,21,5);
 }else rearGallery(data,F,w,d,bk,H,halls);
 for(let i of sides){
   let x=i*36.582;
   clad(back,x,H*.5,.143,5.755,H,.593,redBrick);
   ribbon(back,x,10.16,.514,2.094,17.213,1,'天光窗',frameWhite);
   for(let k=0;k<=4;k++)back.b(x,4.347+k*3.898,.725,2.187,.189,.509,concrete);
   for(let k=-1;k<=1;k++)back.b(x+1.671*k,H+.947,-3.746,.229,1.743,5.693,white)
 }
 // Use actual inside edges of the mapped holes for the connecting bars.
 const spine=d-a-bk+.113;
 const end=w*.5;
 // Registration follows the rendered wing and twin courts. Separate
 // stair-tower and portico projections are kept in the collision model.
 b.p=[[-end,1.68],[-end-0.42,1.68],[-end-.42,-d],[end+.42,-d],[end+.42,1.68],[end,1.68],
   [end-8.79,1.68],[end-8.79,0],[-end+8.79,0],[-end+8.79,1.68]].map(v=>F.xz(...v));
 b.holes=halls.map(([l,r])=>rectangle(F,(l+r)/2,-a-(d-a-bk)/2,r-l,d-a-bk));
 b.c=F.xz(0,-d/2);
 b.source='OSM + axial photographs';
 for(let [i,[l,r]] of [[-w/2,halls[0][0]],[halls[0][1],halls[1][0]],[halls[1][1],w/2]].entries()){
    let W=r-l,U=(l+r)/2;
    const G=F.sub(U,-a+.034);bar(G,W,spine,H);
    for(let s of sides){
      const A=G.sub(s*W/2,-spine/2,s*PI/2);
      if(i===0&&s<0||i===2&&s>0)lateral(F.sub(s*w/2,-d/2,s*PI/2),i,d,s,j3);
      else if(j3&&i===0&&s===1)gallery(A,spine-.247);
      else if(!j3)courtWall(A,spine-.247);
      else course(A,0,.193,.038,spine-.247,8,5,'庭院窗格');
    }
    if(i===1&&j3){
      for(let s of sides)for(let j=0;j<9;j++){
        G.b(s*3.757,H+.198,-3.688-j*3.589,.431,.387,.465,'#b57e69');
        G.b(s*3.757,H+.444,-3.688-j*3.589,.538,.114,.561,'#d3c6b7')
      }
    }else if(i===1){
      const len=8.524;
      clad(G,0,21.473,-spine*.53,len,2.344,13.507,redBrick);
      G.b(0,22.729,-spine*.53,len+.256,.29,13.705,concrete);
      for(let s of sides)glazing(G.sub(s*len/2,-spine*.53,s*PI/2),0,21.511,.029,11.536,1.231,5,grey)
    }else{
      G.b(0,H+.67,-spine*.441,3.372,1.261,2.781,grey);
      for(let s of sides)G.b(2.063*s,H+.195,-spine*.441,.217,.339,spine*.84,'#aaa9a6')
    }
 }
 for(let [l,r] of halls){
   let x=(l+r)/2,y=-a-spine/2;
   if(j3)for(let B of [F.sub(x,-a,PI),back.sub(-x,-bk,PI)]){
      course(B,0,.187,.052,r-l-.33,Math.round((r-l)/4.324),5,'庭院窗格')
   }
   F.paving(x,y,r-l+.135,spine,.086,'#c3beb0','石板',4.938);
   (j3?j3Garden:j2Square)(F,x,y,r-l,spine)
 }
}
function monoliths(data,block){
 group('校园石景／小九曲与牡丹园');
 const N=frame(112.833,-221.635,-.619,block);
 keepClear(data,[[N.x,N.z,24,13],[-86,-55,25,17]]);
 // The names are recorded by the university. They are not invented inscriptions.
 function stone(F,w,h,d,c){
   const planes=[];
   const n=19,m=15;
   for(let k=0;k<=m;k++){
     const u=k/m,g=1.078-.406*u**2-.177*u**13;
     let pts=[];
     for(let j=0;j<n;j++){
      let a=j*2*PI/n+.128*Math.sin(u*3.511);
      let grain=1+.057*Math.cos(a*5+u*.549)+.029*Math.sin(u*17+a*2.56);
      let dx=w*.5*(Math.sin(a)*g*grain*(.932+.13*R())+.175*u),dz=d*.5*(Math.cos(a)*g*grain*(.92+.147*R())+.136*u);
      pts.push(F.p(dx,-.093+h*u+(R()-.5)*.04*h+dx*.206*u,dz))
     }
     planes.push(pts)
   }
   const facet=(p,tint)=>stoneFacet(p,tint,p.map(v=>.71+.43*Math.min(1,v[1]*1.78/h)),3.717);
   for(let j=0;j<n;j++){
     let i=(j+1)%n;
     for(let k=1;k<planes.length;k++){
      let col=tone(c,.927+R()*.18),a=planes[k-1],b=planes[k];
      facet([a[j],a[i],b[i]],col);facet([b[i],b[j],a[j]],tone(col,.987))
     }
     facet([planes[m][j],planes[m][i],F.p(.034*w,h*1.018,.056*d)],tone(c,.97+R()*.12))
   }
   F.block(0,0,w,d);
   for(let i=0;i<21;i++){
     let a=i*.299;
     F.instance('proto_bush'+(i%3),Math.sin(a)*(w*.642+R()),.079,Math.cos(a)*(.71*d+R()),.482+.363*R(),.727*i);
   }
 }
 stone(N,3.64,4.649,2.577,'#8b8075');
 for(let i of sides)N.instance('proto_treeWillow',i*8.533,.053,-3.718,.952,1.63*i);
 const B=frame(-85.912,-54.539,.316,block);
 stone(B,4.07,2.904,2.639,'#8c8883');
 B.line([[-8.7,9.519],[-2,6.087],[5.691,4.387],[8.624,1.168],[9.412,-7.592]],2.013,.091,'#d9cdc0','石板',3.1);
 for(let i=0;i<18;i++){
   let u=i*.339;
   B.instance('proto_bush'+(i%4),6.589*Math.sin(u),.082,4.511*Math.cos(u),.833+R()*.421,u*4)
 }
 const S=frame(-46.927,21.997,.314,block);
 keepClear(data,[[S.x,S.z,17,9]]);stone(S,5.184,2.707,2.757,'#89776b')
}
export function squareWings(data,block){
 for(let [i,t] of squareIds.entries())court(data,data.buildings.find(q=>q.id===t),block,i===1);
 monoliths(data,block)
}
