// The published pavilion has two six-sided roofs, a ring of round granite
// columns and a circular 10.7 m foundation. Height is measured from deck level.
// https://www.sdust.edu.cn/info/1034/11987.htm
import {PI,sin,cos,group,face,texture} from './mesh.mjs';
import {sides,seeded,inscription} from './site-kit.mjs';
const third=PI/3,c30=cos(PI/6);
const stone='#e0dfd8',pale='#eceae2',grey='#c3c4be',low='#a6aaa9',cool='#b5b9b7';
const deck=1.042,radius=5.35;
function finish(){
 const R=seeded(11987);
 return texture('乾惕亭 · 晶白玉花岗岩',512,512,(g,w,h)=>{
    g.fillStyle='#eeede7';g.fillRect(0,0,w,h);
    for(let i=0;i<65963;i++){
      const x=w*R(),y=h*R();
      g.fillStyle=['#090a0c20','#4d352719','#36363311','#ffffffb5','#36414522'][i%5];
      g.fillRect(x,y,.22+R()*1.86,.21+R()*1.23)
    }
 })
}
function plinth(F,tex,data){
 group('笔架山／环形石基与栏板');
 F.disc(0,.262,0,radius,5.309,.721,low,72);
 F.disc(0,.72,0,5.075,5.303,.437,grey,72);
 F.disc(0,.972,0,5.178,5.143,.136,stone,72);
 for(let i=0;i<36;i++){
   const u=i*PI/18,v=u+PI/18;
   const p=[F.p(0,deck,0),F.p(5.168*sin(u),deck,5.168*cos(u)),F.p(5.168*sin(v),deck,5.168*cos(v))];
   face(p,i%2?'#f2f1ec':'#faf8f5','石板',p.map(([x,,z])=>[x/3.54,z/3.54]));
 }
 for(let i=1;i<18;i++){
   const t=i*PI/9,L=9.852*sin(PI/18),r=4.926;
   const X=r*sin(t),Z=r*cos(t),P=F.sub(X,Z,t);
   P.b(0,deck+.54,0,.186,1.107,.186,stone);
   P.b(0,deck+.135,0,.255,.274,.255,grey);
   P.b(0,deck+1.041,0,.226,.063,.226,grey);
   P.disc(0,deck+1.123,0,.084,.112,.122,stone,8);
   P.disc(0,deck+1.216,0,.037,.106,.103,pale,8);
   if(i===17)break;
   const m=t+PI/18,V=F.sub(r*cos(PI/18)*sin(m),r*cos(PI/18)*cos(m),m);
   V.b(0,deck+.109,0,L,.184,.191,grey);
   V.b(0,deck+.419,0,L-.178,.474,.093,stone);
   V.b(0,deck+.861,0,L,.116,.133,pale);
   V.b(0,deck+.64,0,L,.068,.149,pale);
   for(let j of sides)V.sub(0,j*.048,j<0?PI:0).plane(0,deck+.411,.002,L-.211,.371,tex,'#f1f2ef');
   for(let s of sides)V.b(.36*s,deck+.727,0,.129,.19,.111,stone);
   V.block(0,0,L,.21)
 }
 const start=4.754,N=7,run=.367,base=.204,rise=(deck-base)/N;
 for(let i=0;i<N;i++){
   const y=deck-i*rise,v=start+(i+.5)*run;
   F.b(0,y/2-.035,v,3.313,y+.038,run+.006,grey);
   F.paving(0,v,3.327,run+.013,y+.001,pale,tex,1.261);
   F.b(0,y-.043,v+run*.5,3.342,.042,.061,stone)
 }
 for(let s of sides){
   const x=s*1.66;
   for(let n=0;n<4;n++){
     const v=4.708+.856*n,y=deck-.272*n;
     F.b(x,y/2+.509,v,.197,y+1.047,.197,stone);
     F.disc(x,y+1.13,v,.065,.125,.212,pale,10)
   }
   for(let h of [.09,.441,.583,.902])F.link([x,deck+h,4.619],[x,base+h,7.296],.091,pale,8);
   for(let j=1;j<13;j++)F.b(x,deck+.247-.064*j,4.69+.201*j,.091,.35,.088,grey);
   F.block(x,5.99,.201,2.724)
 }
 data.summitDeck={x:F.x,z:F.z,a:F.a,r:5.171,h:deck,w:3.315,start,end:start+N*run,base};
}
// Stone column with bevelled feet and a separate capital.
function column(F,u,v,base,h,r,tex){
 const P=F.sub(u,v);
 const n=18;
 for(const [y,H,d,D,c] of [[.044,.088,1.388,1.391,grey],[.121,.077,1.197,1.379,stone],[.178,.061,1.076,1.205,pale],[h-.094,.138,1.145,1.04,stone],[h-.037,.087,1.201,1.16,pale]]){
   P.disc(0,base+y,0,d*r,D*r,H,c,n)
 }
 for(let j=0;j<n;j++){
   let u=j*2*PI/n,v=u+2*PI/n;
   const a=(angle,t)=>P.p(r*sin(angle),base+t,r*cos(angle));
   face([a(u,.166),a(v,.166),a(v,h-.083),a(u,h-.083)],'#f9faf8',tex,[[0,0],[.066,0],[.066,h/1.3],[0,h/1.3]],false,[.866,.866,.991,.991])
 }
}
function gallery(F,r,bottom,head,small,tex){
 const w=small?.117:.193;
 for(let j=0;j<6;j++){
   const t=j*third,half=r*.5,offset=r*c30;
   const E=F.sub(0,0,t);
   column(E,half,offset,bottom,head-bottom,w,tex);
   if(!small)E.block(half,offset,.382,.382);
   const h=small?.332:.422;
   E.b(0,head-.044,offset,r+.066,h,w*1.612,stone);
   E.b(0,head-h/2-.035,offset,r-.098,.046,w*1.818,grey);
   E.b(0,head+h/2-.02,offset,r+.161,.102,w*2.264,grey);
   E.plane(0,head-.023,offset+w*.819,r-w*2.317,h-.089,tex,'#fffffd',1.36,.267);
   if(!small)E.plane(0,head-.049,offset+w*.846,r-w*2.583,.261,'浮雕回纹','#f3f3ef',1);
   if(small&&j===0)inscription(E,'亭惕乾',0,head-.026,offset+w*.84,.995,.259,'#8a8577',false,'STKaiti')
 }
}
// A separate sweep for each facet. Radius is measured to the six corners.
// The centre opening of the first roof remains visible from the stairs.
function swept(F,upper){
 const a=upper?2.421:3.59,b=upper?.139:1.343;
 const y=deck+(upper?6.016:3.985),rise=upper?1.247:1.075,up=upper?.522:.711;
 const n=upper?14:20,m=6;
 for(let i=0;i<6;i++){
   const L=F.sub(0,0,i*third);
   const coord=(u,s,off=0)=>{
     const r=a+(b-a)*s;
     return [u*r*.5,y+rise*(.357*s+.643*s*s)+up*Math.abs(u)**3.179*(1-s)**2.36+off,c30*r]
   };
   const quad=(p,q,r,s,col,flip=false)=>face([p,q,r,s].map(v=>L.p(...v)),col,null,null,flip);
   for(let j=0;j<n;j++){
     const u=j*2/n-1,v=(j+1)*2/n-1;
     for(let r=0;r<m;r++){
       const t=r/m,t1=(r+1)/m;
       const A=coord(u,t),B=coord(v,t),C=coord(v,t1),D=coord(u,t1);
       quad(A,B,C,D,j%3===0?'#dddeda':'#d5d6d3');
       quad(coord(u,t,-.127),coord(v,t,-.127),coord(v,t1,-.127),coord(u,t1,-.127),cool,true);
       if(r===0){
         quad(coord(u,0,-.128),coord(v,0,-.128),B,A,stone);
         L.link(coord(u,0,-.099),coord(v,0,-.099),.028,pale,5)
       }
       if(r===m-1)quad(coord(u,1,-.126),coord(v,1,-.126),C,D,grey,true);
       if(r<m-1||!upper)L.link(A,D,.041,stone,5,.033);
     }
   }
   // Raised corner ridge, upturned tip and supports under the ridge.
   for(let k=0;k<m;k++){
     L.link(coord(1,k/m,.064),coord(1,(k+1)/m,.064),.095,pale,8,.093);
     if(k<m-1)L.link(coord(1,k/m,-.158),coord(1,(k+1)/m,-.158),.106,grey,7)
   }
   const tip=coord(1,0,.054);
   for(let j=0;j<4;j++){
      const radial=upper?.117:.161;
      const p=k=>[tip[0]+radial*.5*k,tip[1]+.127*k+.169*k*k,tip[2]+radial*c30*k];
      L.link(p(j/4),p((j+1)/4),.074-j*.008,stone,6,.066-j*.008)
   }
   // Lintel and terrace between the two storeys.
   if(!upper){
     L.b(0,y+rise-.054,b*c30,b+.064,.241,.204,grey);
     L.b(0,y-.201,2.185,2.596,.282,.393,grey);
     L.link([1.177,y-.264,2.039],[1.613,y-.048,2.794],.158,cool,8,.093)
   }else{
     L.b(0,y-.157,1.221,1.458,.163,.278,grey)
   }
 }
}
export function qianti(data,A){
 const tex=finish();
 // Propagate the collision callback through a subframe.
 const front=A.sub(0,0,-PI/2);
 plinth(front,tex,data);
 // The passage between a pair of pillars is narrower than two planning
 // cells. Use the surveyed trail end and the actual axis of the stair.
 const start=data.roads.find(q=>q.id===1464155381).p.at(-1);
 data.walks.push({kind:'乾惕亭入口',p:[start,front.xz(0,6.042),front.xz(0,4.079),front.xz(0,0)],guide:5.18,w:2.42,estimated:true});
 group('笔架山／乾惕亭六角重檐');
 gallery(front,2.491,deck,deck+3.556,false,tex);
 swept(front,false);
 gallery(front,1.288,deck+4.987,deck+5.713,true,tex);
 swept(front,true);
 front.disc(0,deck+7.312,0,.173,.243,.134,stone,18);
 front.disc(0,deck+7.499,0,.072,.153,.24,pale,17);
 front.disc(0,deck+7.632,0,.129,.094,.085,grey,17);
 front.disc(0,deck+7.766,0,.014,.136,.208,stone,17);
 Object.assign(data.buildings.find(q=>q.id===1464155382).tags,{'name:zh':'乾惕亭',name:'乾惕亭',height:'7.87',width:'7.57','roof:shape':'pyramidal','building:material':'granite'});
}
