// Stateless fittings. Multiple material faces share a reusable prototype.
// The browser batches by storey; GLB and Blender keep real placements.
import {PI,H,sides,frame,box,solid,block,plane,quad,pipe,face,cylinder,instance,mark,spot,tally,
 cream,milk,stone,grey,black,iron,steel,alum,oak,ash,walnut,blue,red,onyx,glass,white,mint,
 pane,lamp,metal,wood,tile,vinyl,textile,flat,windowMat,soffit,marble,book,panel,print,label} from './hall-kit.mjs';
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
export function standing(f,name,num,x,z,a=0,w=.727,h=2.005){
  const wide=w>1.2,id=rollup(f,name,num,wide);
  frame(x,z,a,()=>{
    block(0,0,w+.083,.428);
    box(0,.024,0,w+.068,.044,.451,alum,metal);
    box(0,.084+h*.5,0,w,h,.022,'#d4dde9');
    for(let s of sides){
      box(s*(w*.5+.019),h*.5+.093,0,.035,h+.133,.031,'#b0b9c2',metal);
      box(s*(w*.5-.026),h+.06,.017,.016,.021,.014,steel,metal)
    }
    box(0,h+.164,0,w+.063,.03,.033,steel,metal);
    print(id,0,h*.5+.089,.015,w,h)
  })
}
export function mapBoard(f,x,z,a=0,big=false){
  frame(x,z,a,()=>{
    const h=big?2.69:1.552,w=h*.346,y=big?h/2+.035:1.69;
    box(0,y,0,w,h,.092,'#123774',metal);
    box(0,y,-.011,w+.042,h+.036,.063,iron,metal);
    print(directory(f),0,y,.052,w-.06,h-.061);
    if(big){block(0,0,w,.365);box(0,.03,.067,w+.052,.059,.438,alum,metal)}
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
    for(const [y,l,col,mat] of [[0,.12,onyx,flat],[.12,high,c,wood]]){
      face([p(i,y),p(i+1,y),p(i+1,l),p(i,l)],col,mat)
    }
    face([p(i,high),p(i+1,high),[u*.449,high,0]],c,wood);
  }
  if(high>1.6){
    box(u*.508,high-.082,0,.057,.162,.366,'#747579',metal);
    for(let j=-5;j<=5;j++){
      const t=j/11,co=Math.cos(t*1.106),s=Math.sin(t*1.106);
      const c=0.43+.076*Math.cos(.29*j+.62);
      const y=Math.round(c*255),col='#'+[y,y+1,y+7].map(v=>v.toString(16).padStart(2,'0')).join('');
      box(u*(.188+.357*co),high-.07,.357*s,.009,.149,.036,col,metal,-u*t*1.106)
    }
    box(u*.517,high-.494,0,.036,.226,.392,'#a1876f',wood);
    print('stack'+index,u*.54,high-.49,0,.342,.158,u*H);
    for(let i=1;i<=3;i++)box(u*.51,.115+.395*i,0,.021,.005,.442,'#946a50')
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
function bay(k,ends,kind){
  const rows=kind==='periodical'?3:kind==='high'?9:6,
    h=kind==='periodical'?1.126:kind==='high'?3.183:2.168;
  const rise=(h-.135)/rows,dark=kind==='archive',colour=dark?'#743f30':kind==='high'?'#ca9e70':'#f2f1ef';
  box(0,.062,0,.932,.124,.611,dark?'#4c241d':'#373436');
  box(0,h/2,0,.938,h-.013,.025,dark?'#382522':'#b9b7b2');
  for(let i=0;i<=rows;i++)box(0,.125+rise*i,0,.932,.029,.583,colour);
  for(const s of sides){
    box(s*.452,h/2,0,.029,h,.588,colour);
    if(ends.includes(s>0?'e':'w'))endcap(s,h,'#d3b288',k%5);
    for(let j=0;j<rows;j++){
      let i=(k*11+(s+2)*j*5+j*3+3)%9;
      if(kind==='periodical'){
        for(let t=-1;t<=1;t++)print('poster'+(t+i+2)%6,t*.256,.285+rise*j,s*.169,.216,.254,s>0?0:PI);
      }else if(kind==='high'&&(j>=7||(k+j)%11===4)){
        // The open bays above the new-book display are left empty.
        continue
      }else if(!dark||j%3===0){
        const rest=(k+j*5+(s===1?1:0))%13;
        const length=kind==='open'?[.373,.679,.735,.495,.453,.592,.508,.421,.624][rest%9]:rest===0?.263:rest===4?.437:rest===8?.678:rest===3?.67:rest===2?.509:.865;
        const bottom=.142+rise*j,depth=.195-(rest%5)*.009;
        const head=bottom+rise-.036,u=(length-.865)*.5;
        spines(i,u,s,bottom,head,length,depth,rest);
        if(length<.76)box(u+length*.5+.016,bottom+.082,s*.116,.022,.168,.214,alum,metal);
        if(!dark&&rest%3===0&&length>.5){
          box(u-length*.18,bottom+.128,s*(depth+.061),.029,.253,.031,'#f8f4e6');
          box(u-length*.18,bottom+.049,s*(depth+.081),.029,.027,.013,'#5576a0')
        }
      }
    }
  }
}
export function stack(x,z,count,a=0,k=0,kind='standard'){
  const length=count*.932;
  frame(x,z,a,()=>{
    block(0,0,length+.13,.612);
    for(let i=0;i<count;i++){
      const e=kind==='standard'||kind==='open'?(i===0?'w':'')+(i===count-1?'e':''):'';
      const q=(i+k)%5;
      instance('case'+kind+'_'+e+q,(i+.5)*.932-length/2,0,0,0,()=>bay(q,e,kind))
    }
  });
  tally('书架单元',count)
}
function seat(colour,legs='wood'){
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
  const c=pale?'#bf8b57':'#505357';
  for(const s of sides){
    if(wire)pipe([s*.222,.023,-.22],[s*.222,.023,.209],.015,c,metal,5);
    for(const t of sides){
      const pt=[s*.216,.021,t*.196];
      pipe(pt,[s*.156,.449,t*.139],pale?.022:.013,c,pale?wood:metal,6,pale?.032:.014);
      if(pale)pipe([pt[0],.002,pt[2]],pt,.022,iron,metal,6)
    }
    pipe([s*.198,.383,.17],[s*.19,.628,.229],.015,c,pale?wood:metal,6)
  }
  rounded(0,.454,0,.473,.068,.45,.067,colour,textile,2);
  // Bent backs lean slightly, so that the side profile reads at eye height.
  for(let i=0;i<6;i++){
    const p=(j,u)=>[.24*(j/3-1),.535+u*(wire?.255:.29),.179+(wire?.109:.054)*u+.035*Math.sin(j*PI/6)];
    face([p(i,0),p(i+1,0),p(i+1,1),p(i,1)],colour,textile)
  }
}
export function chair(x,z,a=0,c='#d4d3cc',legs='wood',obstacle=true){
  instance('seat'+c+legs,x,0,z,a,()=>seat(c,legs));
  if(obstacle)block(x,z,.468,.525,a);tally('座椅')
}
function furniture(w,type){
  const study=type!=='meet'&&type!=='lecture',classic=type==='classic',d=type==='lecture'?.55:1.242;
  const c=classic?walnut:type==='lecture'?'#b6a897':'#dec09e';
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
      box(x,.959,0,w/n-.088,.327,.025,'#edebe5');
      box(x+w/n*.344,.84,.063,.092,.083,.045,'#fcfcfa');
      for(const s of sides){
        box(x+s*w/n*.305,.819,0,.026,.072,.078,white);
        box(x+s*.021+w/n*.344,.852,.088,.008,.023,.004,iron)
      }
    }
    for(let s of sides)box((w/2-.053)*s,1.077,0,.046,.564,.049,white);
    box(0,1.359,0,w,.052,.138,'#f4f1eb');
    plane(0,1.331,0,w-.067,.111,'#fffef1',lamp,true);
    for(let s of sides)box((w/2-.11)*s,1.36,.071,.083,.027,.007,'#a15954')
  }
}
export function table(x,z,a=0,type='study',n=3){
  const w=n*.832,lecture=type==='lecture',classic=type==='classic';
  frame(x,z,a,()=>{
    block(0,lecture?.241:0,w+.01,lecture?1.11:1.936);
    instance('table'+type+n,0,0,0,0,()=>furniture(w,type));
    const c=classic?'#743326':lecture?'#bd6942':type==='green'?'#a6b279':type==='meet'?'#60707b':'#d9d8d3';
    for(const s of lecture?[1]:sides)for(let i=0;i<n;i++){
      const u=(i+.5)*w/n-w/2;
      chair(u,s*(lecture?.496:.744),s===1?0:PI,c,classic?'chinese':type==='green'||type==='meet'?'sled':'wood',false)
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
  block(x,z,.51*k,.51*k);instance('plant',x,0,z,0,()=>{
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
