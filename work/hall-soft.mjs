// Locally modelled furniture profiles. All dimensions are in metres.
// A hard return lip, stitched edge or rubber foot is separate from the fabric.
import {PI,H,sides,frame,box,quad,face,pipe,cylinder,plane,label,print,
  milk,iron,alum,steel,white,black,metal,textile,wood,flat,lamp} from './hall-kit.mjs';
import {art} from './hall-prints.mjs';
const {sin,cos,min,max,abs}=Math;
const mix=(hex,m)=>'#'+hex.slice(1).match(/../g).map(a=>min(255,Math.round(parseInt(a,16)*m)).toString(16).padStart(2,'0')).join('');
export function joinRings(a,b,c,mat,flip=false,shades){
  for(let i=0;i<a.length;i++){
    const n=(i+1)%a.length;
    face([a[i],a[n],b[n],b[i]],c,mat,undefined,undefined,flip,shades)
  }
}
export function rim(x,y,z,w,d,r,n=3){
  const pts=[];
  r=min(r,w*.48,d*.48);
  for(let j=0;j<4;j++){
    const u=x+(j<2?1:-1)*(w/2-r),v=z+(j===0||j===3?1:-1)*(d/2-r);
    for(let i=0;i<=n;i++){
      const a=(j+i/n)*H;pts.push([u+r*sin(a),y,v+r*cos(a)])
    }
  }
  return pts
}
export function hem(loop,r,c,mat=textile,n=5){
  for(let i=0;i<loop.length;i++)pipe(loop[i],loop[(i+1)%loop.length],r,c,mat,n)
}
// An inset broad crown keeps the cushion from reading as a bevelled box.
// Back pads roll backwards about the seat joint. Sofas face +Z, desk chairs -Z.
export function pad(x,y,z,w,h,d,c,{r=.055,edge=.025,lean=0,welt=true,n=3,mat=textile,loft=.012,mode=0}={}){
  const e=min(edge,h*.38,w*.19,d*.19),bottom=y-h/2;
  const ring=(t,b)=>rim(x,bottom+t,z+lean*(t/h-.5),w-2*b,d-2*b,r-b*.64,n);
  const profiles=mode?[[0,e],[e,0],[h-e,0],[h,e]]:[[0,e],[e*.28,e*.31],[e,0],[h-e,0],[h-e*.29,e*.28],[h,e]];
  let prev=ring(0,e);
  face(prev,mix(c,.77),mat,undefined,undefined,true);
  for(let i=1;i<profiles.length;i++){
    const cur=ring(...profiles[i]);
    joinRings(prev,cur,c,mat,false,i===1?[.68,.68,.91,.91]:null);
    if(welt&&i===profiles.length-2)hem(cur,.0028,mix(c,.796),mat);
    prev=cur
  }
  if(loft){
    const inner=prev.map(([u,b,v])=>[x+(u-x)*.708,b+loft,z+lean*.5+(v-z-lean*.5)*.68]);
    joinRings(prev,inner,c,mat);prev=inner
  }
  face(prev,c,mat)
}
function shank(x,z,material,c,wooden){
  const floor=[x,.016,z],top=[x*.706,.425,z*.64];
  pipe(floor,top,wooden?.019:.013,c,material,8,wooden?.028:.015);
  cylinder(x,.012,z,wooden?.021:.015,.021,'#595757',8,metal,wooden?.019:.014)
}
// The waist opening has a rounded, closed lip. The underside and back
// are real faces so the shell remains solid in Blender and under a desk.
export function pressing(colour,green=false){
  const spec=green?
    [[-.212,.458,.17],[-.181,.454,.226],[-.065,.442,.234],[.118,.442,.228],[.171,.465,.227],[.193,.512,.216],[.218,.569,.224],[.241,.721,.221],[.243,.745,.201]]:
    [[-.219,.454,.168],[-.181,.463,.224],[-.068,.448,.236],[.112,.452,.232],[.174,.469,.228],[.202,.518,.221],[.222,.573,.222],[.253,.682,.239],[.256,.721,.22]];
  const point=(j,i,b=0)=>{
    const [z,y,w]=spec[j],t=(i-4)/4,v=Math.max(0,Math.min(1,(j-3)/3));
    return [w*t,y+.016*t*t*(1-v)-(j===8?.012*t*t:0)-b*.016*(1-v),
      z-(green?.044:.061)*t*t*v+.014*v*b+(j===0?.044*t*t:0)]
  };
  const wall=(j,k,i,l)=>{
    face([point(j,i),point(k,l),point(k,l,1),point(j,i,1)],mix(colour,.89),flat)
  };
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
    if(!green&&j===5&&i>1&&i<6)continue;
    for(let b of [0,1]){
      const pts=[point(j,i,b),point(j,i+1,b),point(j+1,i+1,b),point(j+1,i,b)];
      face(pts,b?mix(colour,.942):colour,flat,undefined,undefined,!b)
    }
    if(!i)wall(j+1,j,0,0);
    if(i===7)wall(j,j+1,8,8);
    if(!j)wall(j,j,i,i+1);
    if(j===7)wall(8,8,i+1,i);
    if(!green){
      if(j===4&&i>1&&i<6)wall(5,5,i+1,i);
      if(j===6&&i>1&&i<6)wall(6,6,i,i+1);
      if(j===5&&(i===1||i===6))wall(i===1?5:6,i===1?6:5,i===1?2:6,i===1?2:6)
    }
  }
}
export function sledFrame(colour='#383a3b'){
  for(const s of sides){
    const x=s*.219;
    const path=[[.153,.414],[.192,.378],[.218,.054],[.201,.023],[-.201,.023],[-.226,.05],[-.169,.394],[-.145,.411],[.153,.414]];
    for(let j=0;j<path.length-1;j++){
      const a=path[j],b=path[j+1];
      pipe([x,a[1],a[0]],[x,b[1],b[0]],.0115,colour,metal,6)
    }
    for(const k of sides)box(x,.012,.162*k,.032,.022,.064,'#222226');
  }
  for(const k of sides)pipe([-.219,.41,.133*k],[.219,.41,.133*k],.012,colour,metal,7)
}
export function shellChair(colour,green){
  if(green)sledFrame('#282729');
  else{
    for(const s of sides)for(const k of sides)shank(s*.225,k*.218,wood,'#c28e5d',true);
    for(const s of sides){
      box(s*.151,.411,0,.039,.042,.342,'#b28158',wood);
      box(0,.415,s*.124,.349,.035,.028,'#94887d',metal);
      for(const k of sides)box(s*.154,.392,k*.132,.037,.011,.039,'#858384',metal)
    }
  }
  pressing(colour,green)
}
// Wrap upholstered chair backs around the occupant in plan. Offset the
// two skins together at the head, retaining the thickness of the top edge.
export function backPad(x,y,z,w,h,d,lean,c,mat=textile,curve=.048,n=9,welt=false){
  const at=(i,j,b=0)=>{
    const [v,s,t]=[[0,.91,.31],[.064,1,.49],[.32,1,.52],[.89,.989,.5],[.976,.937,.426],[1,.831,.29]][j];
    const u=2*i/n-1;
    return [x+w*.5*s*u,y+v*h,z+lean*(v-.5)-curve*u*u+(b?1:-1)*t*d-.015*sin(v*PI)]
  };
  for(let j=0;j<5;j++){
    for(let i=0;i<n;i++){
      for(const b of [0,1]){
        face([at(i,j,b),at(i+1,j,b),at(i+1,j+1,b),at(i,j+1,b)],b?mix(c,.96):c,mat,undefined,undefined,!b)
      }
      if(j===0||j===4){
        const m=j===0?0:5;
        face([at(i,m),at(i+1,m),at(i+1,m,1),at(i,m,1)],c,mat,undefined,undefined,m===5);
        if(welt)pipe(at(i,m),at(i+1,m),.003,mix(c,.74),mat,5)
      }
    }
    for(const i of [0,n]){
      face([at(i,j),at(i,j+1),at(i,j+1,1),at(i,j,1)],c,mat,undefined,undefined,i===0);
      if(welt)pipe(at(i,j),at(i,j+1),.003,mix(c,.74),mat,5)
    }
  }
}
export function softChair(c,seminar=false){
  const metalC=seminar?'#27282b':'#47494d';
  if(!seminar)sledFrame(metalC);
  for(const s of sides){
    const u=s*.209;
    if(seminar){
      shank(s*.216,.213,metal,metalC,false);
      shank(s*.212,-.213,metal,metalC,false);
      pipe([u,.421,-.169],[u,.421,.179],.013,metalC,metal,8);
      pipe([-.204,.393,s*.168],[.204,.393,s*.168],.013,metalC,metal,7)
    }
    pipe([u,.404,.109],[s*.207,.711,.207],.014,metalC,metal,8);
    pipe([u,.609,.178],[u,.61,.221],.02,'#aaa9a6',metal,9)
  }
  pad(0,.446,0,.471,.069,.436,seminar?'#414046':c,{edge:.022,n:2,loft:.004});
  backPad(0,.52,.232,.466,seminar?.282:.296,.041,.067,c,textile,.036,8,true)
}

// Recessed plinths, cushion crowns, joint shadow and tubular welt. These
// modules have no deep arm overhangs into the walking lanes.
export function settee(c,n,cinema=false){
  const w=(cinema?.858:.774)*n,arm=cinema?0:n===1?.071:.088,unit=(w-arm*2)/n;
  const frameC=mix(c,.79),backC=mix(c,.927);
  if(cinema)return frame(0,0,PI,()=>sofaShell(true));
  sofaShell(false);
  function sofaShell(tall){
    for(const s of sides)for(const k of sides){
      const u=s*(w/2-.093),z=k*.309;
      box(u,.079,z,.041,.145,.043,steel,metal);box(u,.015,z,.048,.021,.049,'#585758',metal);
      box(u,.146,z,.082,.021,.073,alum,metal)
    }
    pad(0,.212,-.003,w-.017,.162,.756,frameC,{edge:.013,r:.038,welt:false,loft:0,n:2});
    box(0,.129,-.017,w-.229,.02,.543,'#292735',metal);
    for(let i=0;i<n;i++){
      const u=(i+.5-n*.5)*unit;
      pad(u,.361,.075,unit-.009,.159,.622,c,{r:.058,edge:.033,n:3});
      pad(u,tall?.642:.579,-.273,unit-.009,tall?.661:.573,.202,backC,{lean:-.056,edge:.028,loft:.006});
      const rowZ=-.159;
      for(let s of sides){
        const p=u+s*(unit*.5-.06);
        pipe([p,.474,rowZ],[p-.002*s,tall?.922:.816,rowZ-.04],.0029,frameC,textile,6)
      }
      if(tall)pad(u,.919,-.174,unit-.083,.141,.071,c,{edge:.017,lean:-.014,r:.031,n:2});
      else{
        const a=unit*.412;
        for(let j=0;j<10;j++){
          const q=t=>[u-a+a*.2*t,.722+.009*cos((t-5)*.562),-.185];
          pipe(q(j),q(j+1),.0022,backC,textile,5)
        }
      }
    }
    if(arm>0)for(const s of sides)pad(s*(w-arm)*.5,.461,-.051,arm-.003,.374,.667,backC,{r:.024,edge:.017,loft:.003,n:2})
  }
}
export function swivel(c,dark){
  const base=dark?'#343136':'#8b949a',trim=dark?'#1c1a1e':'#aaaeb0';
  for(let i=0;i<5;i++)frame(0,0,2*PI*i/5,()=>{
    pipe([0,.145,0],[0,.086,.257],.027,base,metal,7,.015);
    cylinder(0,.072,.258,.014,.048,steel,8,metal);
    for(const s of sides){
      pipe([s*.007,.032,.251],[s*.022,.032,.251],.032,'#26262a',flat,12);
      pipe([s*.022,.032,.251],[s*.024,.032,.251],.016,base,metal,9)
    }
  });
  cylinder(0,.179,0,.049,.141,trim,14,metal,.052);
  cylinder(0,.311,0,.032,.143,steel,16,metal);
  box(0,.37,0,.216,.059,.24,base,metal);
  pipe([0,.349,.05],[.194,.327,.015],.011,trim,metal);
  box(.194,.324,0,.046,.019,.098,trim);
  pad(0,.441,-.015,.494,.116,.467,c,{r:.078,edge:.028});
  backPad(0,.49,.222,.47,dark?.569:.409,.079,.085,c,textile,.055,12,true);
  if(dark){
    pad(0,.637,.147,.38,.126,.081,mix(c,.87),{edge:.024,r:.03,lean:-.015,n:3});
    for(const s of sides)pipe([s*.132,.386,.128],[s*.123,.707,.254],.022,base,metal,8)
  }else{
    for(let j=-10;j<=10;j++){
      const z=.231-.047*(j/10)**2;
      pipe([j*.018,.553,z-.029],[j*.018,.836,z+.054],.003,'#bac0bf',metal,6)
    }
  }
  for(const s of sides){
    const x=s*.239;
    pipe([s*.157,.378,.054],[x,.428,.135],.016,base,metal);
    pipe([x,.43,.135],[x,.673,.032],.019,base,metal);
    pad(x,.677,.033,.054,.036,.33,trim,{mat:flat,r:.023,edge:.01,n:2,welt:false,loft:.002})
  }
}
// The 2026 university feature shows a separate e-paper strip, lifting
// power module, USB outlet and reading light at each individual place.
export function smartModule(x,t){
  const bg='#edede9';
  frame(x,t*.075,t===1?0:PI,()=>{
    box(0,.016,0,.151,.033,.089,'#c3c3bc',metal);
    box(0,.06,0,.14,.1,.078,bg);
    box(0,.116,0,.151,.012,.085,'#fcfbf9');
    box(.032,.061,.041,.046,.069,.004,'#dddcd6');
    box(.033,.071,.044,.029,.014,.004,'#39444c',metal);
    box(.033,.071,.047,.022,.005,.001,'#89c2dc');
    box(.033,.049,.044,.021,.008,.004,'#464a4c',metal);
    box(-.023,.082,.042,.005,.016,.004,'#4a4a47');
    for(const k of sides){
      const X=-.023+k*.017;
      box(X,.061,.042,.005,.016,.004,'#373533');
      pipe([X+.003*k,.049,.043],[X-.002*k,.038,.043],.0025,'#3b3b3b',flat,5)
    }
    box(.064,.062,.043,.004,.005,.004,'#76aed6',lamp)
  },.814)
}
export function smartReader(x,t,index){
  const id='desk:display:'+index;
  art(id,198,93,(g,w,h)=>{
    g.fillStyle='#c8cfbe';g.fillRect(0,0,w,h);
    g.fillStyle='#313b3a';g.font='bold 47px Arial';g.fillText(String(index).padStart(2,'0'),12,58);
    g.font='24px "Microsoft YaHei"';g.fillText('阅读灯',85,36);
    g.fillRect(86,48,93,3);g.fillRect(86,64,59,4);
    for(let i=0;i<4;i++)g.fillRect(18+i*14,77-i*2,9,4+2*i)
  });
  frame(x,t*.098,t===1?0:PI,()=>{
    box(0,.846,.009,.152,.085,.029,'#f6f6ef');
    box(0,.85,.025,.126,.058,.007,'#616768',metal);
    print(id,0,.85,.029,.119,.054);
    box(.063,.848,.029,.009,.014,.005,'#7c8583',metal)
  })
}
