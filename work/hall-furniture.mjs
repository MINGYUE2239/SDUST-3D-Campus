// Stateless fittings. Multiple material faces share a reusable prototype.
// The browser batches by storey; GLB and Blender keep real placements.
import {PI,H,sides,frame,box,solid,block,plane,quad,pipe,face,cylinder,instance,mark,spot,tally,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,book,panel,print,label,loc} from './hall-kit.mjs';
import {rollup,directory,artUV,bookBreaks} from './hall-prints.mjs';
const {cos,sin,abs,floor}=Math;
export function rounded(x,y,z,w,h,d,r,c,mat=flat,n=3){
  const a=[],b=[];
  for(let i=0;i<4;i++){
    const u=x+(i===0||i===1?1:-1)*(w/2-r),v=z+(i===0||i===3?1:-1)*(d/2-r);
    for(let j=0;j<=n;j++){
      const t=i*H+j*H/n,X=u+r*sin(t),Z=v+r*cos(t);
      a.push([X,y-h/2,Z]);b.push([X,y+h/2,Z])
    }
  }
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;face([a[i],a[j],b[j],b[i]],c,mat)}
  face(a,c,mat,null,null,true);face(b,c,mat)
}
// Leaves face inward (-z) and swing against the stationary jamb.
export function vestibuleDoors(x,z,hinge,high){
  const t='#232128',base=.028;
  for(const s of sides){
    const name='swing:'+s+':'+hinge+':foyer'+high;
    instance(name,x+s*hinge,0,z,0,()=>{
      const a=-s*hinge*.5,v=-s*(hinge-.096),y=(high+base)/2;
      for(const k of sides)box(a+k*(hinge/2-.023),y,0,.038,high-base,.062,t,metal);
      for(const u of [base+.032,high-.032])box(a,u,0,hinge-.012,.062,.072,t,metal);
      quad(a,y,0,hinge-.06,high-base-.101,'#594539','茶色玻璃',PI);
      for(const side of sides){
        box(v,1.453,side*.081,.032,.798,.038,t,metal);
        for(const h of [1.126,1.763])box(v,h,side*.045,.04,.041,.089,t,metal)
      }
    });
    // Keep both the glass and the handle clear of the walking line.
    block(x+s*hinge,z-.49,.29,1.11)
  }
}
export function standing(f,name,num,x,z,a=0,w=.727,h=2.005,shoe=0){
  const wide=w>1.2,id=rollup(f,name,num,wide);
  frame(x,z,a,()=>{
    block(0,shoe,w+.083,.448);
    box(0,.021,shoe,w+.083,.036,.448,'#9cacc8',metal);
    box(0,.047,shoe,w+.068,.022,.444,'#c7cee6',metal);
    box(0,.084+h*.5,0,w,h,.018,'#edf0f7');
    for(let s of sides){
      const ex=s*(w*.5+.023);
      pipe([ex,.046,0],[ex,h+.035,0],.016,'#a0acb9',metal,10);
      const p=t=>[s*(w*.5-.051+.074*Math.cos(t*PI/14)),h+.035+.074*Math.sin(t*PI/14),0];
      for(let j=0;j<7;j++)pipe(p(j),p(j+1),.016,'#bbc3ca',metal);
      for(let y of [.129,h+.049]){
        box(s*(w*.5-.009),y,0,.061,.012,.009,steel,metal);
        pipe([s*(w*.5-.032),y,.012],[s*(w*.5-.032),y,.02],.01,steel,metal)
      }
      box(s*(w*.5+.017),.074,0,.042,.044,.052,'#a1aac0',metal)
    }
    pipe([.05-w/2,h+.109,0],[w/2-.05,h+.109,0],.016,'#b0bfce',metal,10);
    print(id,0,h*.5+.086,.013,w,h)
  })
}
export function mapBoard(f,x,z,a=0,big=false,first=false){
  frame(x,z,a,()=>{
    const h=big?(f===2?2.349:2.69):first?1.418:1.552,w=h*(first?.473:.346),y=big?h/2+.035:first?1.614:1.69;
    box(0,y,0,w,h,.092,'#123774',metal);
    box(0,y,-.011,w+.042,h+.036,.063,iron,metal);
    print(directory(f,first?'wall':'',loc(0,0)),0,y,.052,w-.06,h-.061);
    if(big){
      block(0,.06,w,.476);box(0,.03,.11,w+.052,.059,.463,'#edece9',metal);
      for(const s of sides)box(s*(w/2-.012),y,.052,.026,h+.034,.177,'#17377b');
      box(0,h+.058,.054,w,.055,.182,'#183b86');
    }
  })
}
export function poster(x,y,z,w,h,id,a=0,gold=false){
  frame(x,z,a,()=>{
    box(0,y,0,w+.075,h+.076,.068,gold?'#bc9462':'#6c5546',wood);
    box(0,y,.042,w,h,.028,'#f8efe2');
    print(id,0,y,.061,w*.91,h*.922);
  })
}
export function screen(x,y,z,w,a=0,id='monitor'){
  const h=w*(id==='display'?2.56:.585);
  frame(x,z,a,()=>{
    box(0,y,0,w+.04,h+.04,.07,'#191c20',metal);
    print(id,0,y,.038,w,h,0,white,lamp);
    box(w*.43,y-h/2-.009,.037,.016,.007,.006,'#adffba',lamp)
  })
}
export function deskScreen(x,y,z,a=0){
  frame(x,z,a,()=>{
    box(0,y+.018,0,.296,.026,.185,black,metal);
    box(0,y+.192,-.026,.047,.36,.042,iron);
    screen(0,y+.349,0,.513);
    box(0,y+.015,.205,.38,.021,.124,iron)
  })
}
function endcap(u,high,c,index){
  // A shallow convex oak end, black plinth, brushed cap, recessed locator.
  const n=6;
  for(let i=0;i<n;i++){
    const p=(j,h)=>[u*(.46+.064*sin(PI*j/n)),h,.292*(1-2*j/n)];
    for(const [y,l,col,mat] of [[0,.12,onyx,flat],[.12,high,c,'栗木端板']]){
      face([p(i,y),p(i+1,y),p(i+1,l),p(i,l)],col,mat)
    }
    face([p(i,high),p(i+1,high),[u*.449,high,0]],c,wood);
  }
  if(high>1.6){
    box(u*.508,high-.072,0,.057,.15,.366,'#76777e',metal);
    for(let j=-5;j<=5;j++){
      const t=j/11,co=Math.cos(t*1.106),s=Math.sin(t*1.106);
      const c=0.48+.154*Math.cos(.383*j+.62);
      const y=Math.round(c*255),col='#'+[y,y+1,y+7].map(v=>v.toString(16).padStart(2,'0')).join('');
      box(u*(.188+.357*co),high-.07,.357*s,.009,.149,.036,col,metal,-u*t*1.106)
    }
    box(u*.517,high-.445,0,.032,.294,.438,'#b38f68','栗木端板');
    for(let s of sides){
      box(u*.546,high-.445,s*.207,.054,.285,.023,'#c6a172','栗木端板');
      box(u*.544,high-.445+s*.139,0,.058,.021,.432,'#d4b689','栗木端板');
    }
    print('stack'+index,u*.535,high-.445,0,.369,.224,u*H);
    quad(u*.54,high-.426,0,.368,.231,'#d0ddeb',pane,u*H)
  }
}
function spines(i,u,s,bottom,head,length,depth,rest){
  // Tops and joints only. All library views share a small set of reusable
  // bays, without having to draw a separate mesh for every printed title.
  const {tex,uv}=artUV('book'+i),[l,b]=uv[0],[r,t]=uv[2];
  const p=(x,y,d)=>[u+s*(x-.5)*length,y,d*s],U=x=>l+(r-l)*x;
  const seq=bookBreaks[i];
  let prev=.02,hi=bottom;
  for(let j=1;j<seq.length;j++){
    const a=seq[j-1],v=seq[j],d=depth+.004+.011*((rest+3*j+i)%6);
    const h=head-((2*j+i+rest)%4)*.011;
    face([p(a,bottom,d),p(v,bottom,d),p(v,h,d),p(a,h,d)],
      white,book,tex,[[U(a),b],[U(v),b],[U(v),t],[U(a),t]],false,[.88,.88,1,1]);
    face([p(a,h,d),p(v,h,d),p(v,h,.013),p(a,h,.013)],'#bdb298');
    const ymax=Math.max(hi,h);
    if(Math.abs(d-prev)>.0001)face([p(a,bottom,prev),p(a,bottom,d),p(a,ymax,d),p(a,ymax,prev)],'#8c867a');
    if(hi>bottom&&hi!==h)face([p(a,hi,.013),p(a,hi,Math.min(prev,d)),p(a,h,Math.min(prev,d)),p(a,h,.013)],'#928876');
    prev=d;hi=h
  }
  face([p(1,bottom,prev),p(1,bottom,.013),p(1,hi,.013),p(1,hi,prev)],'#938572')
}
function bay(k,ends,kind,profile=''){
  const rows=kind==='periodical'?3:kind==='high'||kind==='red'?9:6,
    h=kind==='periodical'?1.126:kind==='high'?3.183:kind==='red'?3.053:2.168;
  const rise=(h-.135)/rows,dark=kind==='archive',colour=dark?'#743f30':kind==='red'?'#d43145':kind==='high'?'#ca9e70':'#f2f1ef';
  box(0,.062,0,.932,.124,.611,dark?'#4c241d':kind==='high'?'#986a4a':'#373436');
  box(0,h/2,0,.938,h-.013,.025,dark?'#382522':kind==='high'?'#996f50':'#c3bfbc');
  for(let i=0;i<=rows;i++)box(0,.125+rise*i,0,.932,.029,.583,colour);
  for(const s of sides){
    box(s*.452,h/2,0,.029,h,.588,colour);
    if(ends.includes(s>0?'e':'w'))endcap(s,h,'#d3b288',k%5);
    if(kind==='high'&&(profile==='vacantBoth'||profile==='vacantR'&&s>0))continue;
    if((profile==='vacantL'&&s<0)||(profile==='vacantR'&&s>0)){
      // Two faces of the stack aisle in the 604 view are bare.
      for(let j=0;j<rows;j++){
        box(0,.144+j*rise,s*.278,.899,.016,.029,'#c9c8c5');
        for(let t of sides)box(t*.386,.224+j*rise,s*.106,.021,.16,.159,'#b6b6af',metal)
      }
      continue
    }
    for(let j=0;j<rows;j++){
      let i=(k*11+(s+2)*j*5+j*3+3)%9;
      if(profile==='buff')i=j===0?10:j>2?9:12;
      if(profile==='white')i=j<2&&k%3===1?9:12;
      if(profile==='azure')i=j%4===3?13:11;
      if(profile==='science'&&j!==3)i=[11,11,13,13,6,11][j];
      const endRow=profile==='west8'&&s<0||profile==='east8'&&s>0;
      if(endRow)i=(k*3+j+2)%9;
      if(kind==='periodical'){
        for(let t=-1;t<=1;t++)print('poster'+(t+i+2)%6,t*.256,.285+rise*j,s*.169,.216,.254,s>0?0:PI);
      }else if(kind==='red'&&s>0&&((k+j*2)%7<3)||kind==='high'&&(j>=7||(k+j)%11===4)){
        // The open bays above the new-book display are left empty.
        continue
      }else if(!dark||j%3===0){
        const rest=(k+j*5+(s===1?1:0))%13;
        // The top floor shows partially filled shelves all the way down,
        // packed against the upright away from the wooden end cap.
        const partial=profile==='west8'?[.438,.53,.462,.559,.713,.521]:[.442,.437,.527,.601,.443,.498];
        const length=endRow?partial[j]+k*.056:kind==='high'?[.446,.632,.403,.667,.858,.756,.415][(rest+k)%7]:kind==='open'?[.642,.727,.801,.559,.634,.776,.643,.589,.712][rest%9]:rest===0?.509:rest===4?.576:rest===8?.715:rest===3?.769:rest===2?.675:.865;
        const bottom=.142+rise*j,depth=.229-(rest%5)*.006;
        const head=bottom+rise-(kind==='high'?.017:.026),u=(endRow?s:1)*(length-.865)*.5;
        spines(i,u,s,bottom,head,length,depth,rest);
        if(length<.76)box(u+(endRow?s:1)*(length*.5+.016),bottom+.082,s*.116,.022,.168,.214,alum,metal);
        if(!dark&&rest%3===0&&length>.5){
          box(u-length*.18,bottom+.128,s*(depth+.061),.029,.253,.031,'#f8f4e6');
          box(u-length*.18,bottom+.049,s*(depth+.081),.029,.027,.013,'#5576a0')
        }
      }
    }
  }
}
export function stack(x,z,count,a=0,k=0,kind='standard',profile=''){
  const length=count*.932;
  frame(x,z,a,()=>{
    block(0,0,length+.13,.612);
    for(let i=0;i<count;i++){
      const e=kind==='standard'||kind==='open'?(i===0?'w':'')+(i===count-1?'e':''):'';
      const q=(i+k)%5;
      const feature=profile.startsWith('vacant')||i<3?profile:'';
      // Identical end bays reuse a mesh including the printed catalogue tab.
      const variant=feature?(e?q%3:q%2):q;
      instance('case'+kind+'_'+e+variant+feature,(i+.5)*.932-length/2,0,0,0,()=>bay(variant,e,kind,feature))
    }
  });
  tally('书架单元',count)
}
function seat(colour,legs='wood'){
  if(legs==='seminar'){
    const grey='#28262b';
    rounded(0,.441,0,.448,.042,.414,.041,'#424045',textile);
    for(let s of sides){
      const u=s*.211;
      pipe([u,.018,.222],[s*.189,.419,.13],.014,grey,metal,8);
      pipe([u,.018,-.217],[s*.191,.423,-.147],.014,grey,metal,8);
      pipe([u,.412,-.156],[u,.412,.127],.013,grey,metal,8);
      pipe([u,.405,.129],[s*.222,.793,.245],.015,grey,metal,8);
      for(let v of [-.216,.221])cylinder(u,.015,v,.02,.034,'#222228',7);
    }
    pipe([-.211,.143,.196],[.211,.143,.196],.012,grey,metal,8);
    pipe([-.211,.777,.233],[.211,.777,.233],.016,grey,metal,8);
    for(let i=0;i<10;i++){
      const p=(j,h)=>[(j-5)*.044,.52+.275*h,.175+.058*h+.036*Math.sin(PI*j/10)];
      face([p(i,0),p(i+1,0),p(i+1,1),p(i,1)],colour,textile);
    }
    return
  }
  if(legs==='chinese'){
    const c='#673523',b='#49271e';
    box(0,.431,0,.492,.048,.463,c,wood);
    for(const s of sides){
      for(const k of sides){
        const h=k===1?.744:.438;
        box(s*.211,h*.5,k*.187,.036,h,.033,b,wood);
      }
      box(0,.174,s*.184,.411,.023,.028,b,wood);
      box(s*.219,.165,0,.018,.025,.386,c,wood);
      pipe([s*.218,.454,-.153],[s*.221,.667,-.126],.016,c,wood);
    }
    for(let i=0;i<12;i++){
      const p=j=>[.247*Math.sin((j-6)*.316),.654+.177*Math.cos((j-6)*.277),-.067+.284*Math.cos((j-6)*.316)];
      pipe(p(i),p(i+1),.02,c,wood,7)
    }
    box(0,.628,.182,.129,.375,.029,c,wood);
    return
  }
  const pale=legs==='wood',wire=legs==='sled';
  const c=pale?'#bc8551':'#505357';
  for(const s of sides){
    if(wire){
      const u=s*.222,cc=colour==='#a6b279'?'#262328':c;
      pipe([u,.023,-.226],[u,.023,.208],.011,cc,flat,6);
      pipe([u,.024,-.226],[u,.435,-.096],.011,cc,flat,6);
      pipe([u,.025,.208],[u,.39,.103],.011,cc,flat,6);
      pipe([u,.411,-.09],[u,.409,.133],.012,cc,flat,6);
      pipe([u,.39,.103],[s*.181,.656,.225],.011,cc,flat,6);
      continue
    }
    for(const t of sides){
      const pt=[s*(pale?.231:.216),.021,t*(pale?.226:.196)];
      pipe(pt,[s*.156,.449,t*.139],pale?.018:.013,c,pale?wood:metal,7,pale?.028:.014);
      if(pale)pipe([pt[0],.002,pt[2]],pt,.022,iron,metal,6)
    }
    if(!pale&&!wire)pipe([s*.198,.383,.17],[s*.19,.628,.229],.015,c,metal,6)
  }
  if(pale){
    // Pressed shell with a shallow saddle, strongly radiused back and
    // small elliptical opening. The rear edge is lower than the desk lamp.
    const u=[[-.203,.463,.161],[-.1,.448,.235],[.111,.455,.242],[.168,.471,.23],
      [.196,.509,.223],[.221,.569,.226],[.25,.655,.24],[.26,.702,.214]];
    const at=(i,j,b=0)=>{
      const [z,y,w]=u[i],t=j/4-1,f=Math.max(0,(i-2)*.2);
      return [w*t,y+.014*t*t*(1-f)-.006*(i===7?t*t:0)-.015*b*(1-f),z-.062*t*t*f+.014*b*f]
    };
    for(let i=0;i<7;i++)for(let j=0;j<8;j++){
      if(i===4&&j>=2&&j<=5)continue;
      face([at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j)],colour);
      if(i===6)face([at(i+1,j),at(i+1,j+1),at(i+1,j+1,1),at(i+1,j,1)],colour);
      if(j===0||j===7){
        const k=j===0?0:8;
        face([at(i,k),at(i+1,k),at(i+1,k,1),at(i,k,1)],colour)
      }
    }
    box(0,.425,.002,.34,.033,.318,'#b4aea3');
    for(let s of sides)box(.142*s,.406,.004,.037,.034,.341,'#b48861',wood);
    return
  }
  rounded(0,.454,0,.473,.068,.45,.067,colour,textile,2);
  // Bent backs lean slightly, so that the side profile reads at eye height.
  for(let i=0;i<6;i++){
    const p=(j,u)=>[.24*(j/3-1),.535+u*(colour==='#a6b279'?.168:wire?.255:.29),.179+(colour==='#a6b279'?.058:wire?.109:.054)*u+.035*Math.sin(j*PI/6)];
    face([p(i,0),p(i+1,0),p(i+1,1),p(i,1)],colour,textile)
  }
}
export function chair(x,z,a=0,c='#d4d3cc',legs='wood',obstacle=true){
  instance('seat'+c+legs,x,0,z,a,()=>seat(c,legs));
  if(obstacle)block(x,z,.468,.525,a);tally('座椅')
}
function furniture(w,type){
  const study=type!=='meet'&&type!=='lecture'&&type!=='studyPlain',classic=type==='classic',d=type==='lecture'?.55:1.242;
  const c=classic?walnut:type==='lecture'?'#b6a897':'#d9bd9a';
  const frameColour=classic?'#53281c':type==='lecture'?'#433432':'#e3e3de';
  for(const s of sides){
    box(0,.699,s*(d*.5-.095),w-.14,.061,.034,frameColour,classic?wood:metal);
    for(const j of sides)box(s*(w/2-.099),.369,j*(d/2-.079),.047,.738,.05,frameColour,classic?wood:metal)
  }
  box(0,.743,0,w,.043,d,c,wood);
  if(study&&!classic){
    const n=Math.round(w/.843);
    box(0,.783,0,w-.016,.035,.198,'#f6f4ed');
    for(let j=0;j<n;j++){
      const x=(j+.5)*w/n-w/2;
      quad(x,.963,0,w/n-.121,.332,'#e6e3df','磨砂隔板');
      box(x,1.131,0,w/n-.124,.005,.006,'#ecebe7');
      for(let t of sides){
        box(x+(sockets(n,j,t)),.84,t*.062,.117,.078,.052,'#f3f3ef');
        for(let d of sides){
          const X=x+sockets(n,j,t)+.017*d;
          quad(X,.852,t*.089,.005,.014,'#6a6662',flat,t>0?0:PI);
          box(X,.83,t*.089,.006,.012,.004,'#54565b',flat)
        }
        box(x+sockets(n,j,t),.839,t*.089,.005,.014,.004,'#66666a');
      }
      for(const s of sides){
        box(x+s*w/n*.308,.827,0,.022,.058,.04,white);
        box(x+s*w/n*.308,.83,.021,.007,.009,.004,steel,metal)
      }
    }
    for(let s of sides)box((w/2-.053)*s,1.077,0,.046,.564,.049,white);
    box(0,1.359,0,w,.052,.138,'#f4f1eb');
    plane(0,1.331,0,w-.067,.111,'#fffef1',lamp,true);
    for(let s of sides){
      box((w/2-.11)*s,1.36,.071,.083,.027,.007,'#a15954');
      for(let j=0;j<3;j++)box((w/2-.134+j*.017)*s,1.36,.076,.009,.016,.002,'#f1e2d7')
    }
  }
}
function sockets(n,j,t){return (j===n-1?-1:1)*t*.319}
export function table(x,z,a=0,type='study',n=3){
  const w=n*.832,lecture=type==='lecture',classic=type==='classic';
  frame(x,z,a,()=>{
    block(0,lecture?.241:0,w+.01,lecture?1.11:1.936);
    instance('table'+type+n,0,0,0,0,()=>furniture(w,type));
    const c=classic?'#743326':lecture?'#bd6942':type==='green'?'#a6b279':type==='meet'?'#60707b':'#d9d8d3';
    for(const s of lecture?[1]:sides)for(let i=0;i<n;i++){
      const u=(i+.5)*w/n-w/2;
      const jitter=type==='study'||type==='green'?Math.sin(x*17+z*23+i*111+s*1.563):0;
      chair(u+.029*jitter,s*(lecture?.496:type==='green'?.598+.061*jitter:.744+.048*jitter),(s===1?0:PI)+.074*jitter,c,classic?'chinese':type==='green'||type==='meet'?'sled':'wood',false)
    }
    if(!lecture&&abs(Math.sin(x*53+z*24))<.47)instance('reading',-.43,.765,.323,.15,()=>{
      for(let i=0;i<3;i++){
        box(0,.012+i*.026,0,.182,.022,.242,'#ece5cb',flat,i*.17);
        box(0,.023+i*.026,0,.187,.004,.247,['#76a6ba','#a95142','#c7af75'][i],flat,i*.17)
      }
    })
  });
  tally('桌组')
}
export function sofa(x,z,a=0,c='#356698',n=3){
  const w=.774*n;
  frame(x,z,a,()=>{
    block(0,0,w,.794);
    instance('sofa'+c+n,0,0,0,0,()=>{
      for(const s of sides)for(const k of sides)box(s*(w*.5-.089),.104,k*.321,.041,.203,.043,alum,metal);
      for(let i=0;i<n;i++){
        const u=(i+.5)*.774-w/2;
        rounded(u,.296,.026,.768,.337,.746,.056,c,textile,2);
        rounded(u,.619,-.282,.768,.377,.194,.048,c,textile,2)
      }
    })
  })
}
export function shrub(x,z,k=1){
  block(x,z,.881*k,.881*k);instance('plant',x,0,z,0,()=>{
    cylinder(0,.307,0,.243,.603,'#e3e0dc',14,marble,.181);cylinder(0,.62,0,.222,.024,'#5e482f');
    for(let i=0;i<25;i++){
      const a=i*2.4,t=(i%7)/6,r=.26+t*.225,h=1.37-.439*t;
      const p=[sin(a)*r*.17,h-.26,cos(a)*r*.17],m=[sin(a)*r*.6,h,cos(a)*r*.6];
      pipe([0,.62,0],p,.009,'#537023',flat,4);
      const l=[m[0]+cos(a)*.077,h-.092,m[2]-sin(a)*.077],v=[m[0]-cos(a)*.077,h-.092,m[2]+sin(a)*.077],e=[sin(a)*r,h-.12,cos(a)*r];
      const c=['#45642d','#33562b','#6f873e','#6b944c','#427549'][i%5];
      face([p,l,m],c);face([p,m,v],c);face([l,e,m],c);face([m,e,v],c)
    }
  },k)
}
