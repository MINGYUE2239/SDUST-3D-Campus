// Low relief, static castings in 名人园. We can distinguish the seating,
// coats and gestures in the campus panorama. The heads are generic and
// the positions are not keyed to names. Do not infer identities from them.
import {group,face,PI,sin,cos,tone,finishCasting} from './mesh.mjs';
import {frame,sides,seeded} from './site-kit.mjs';
const base='#4b4a44',dark='#393b37',buff='#727065',skin='#67655b',light='#777163',patina='#505449';
const presets=[
 // base | inclined stone block | posture | head turn
 [569,271,568,292,'robe',.24], [758,318,757,345,'book',-.26],
 [910,271,908,294,'folded',-.19],[1074,368,1057,379,'folio',.32],
 [894,484,894,513,'seated robe',.076],[1209,547,1191,543,'lecture',-.27],
 [685,632,671,664,'seated reach',.33],[806,727,756,757,'walk',.37],
 [963,741,952,784,'seated desk',-.36],[1137,805,1131,840,'raised',-.27]
];
function casting(index,form,turn){
 group('proto_bronze'+index);
 const F=frame(0,0),R=seeded(840+index);
 const sit=form.startsWith('seated'),gown=form.includes('robe'),coat=['walk','raised','folded','folio'].includes(form);
 const high=sit?-.614:0,tall=form==='raised',bend=form==='seated robe'||form==='folded';
 const lean=bend?.23:form==='seated desk'?.095:form==='seated reach'?.04:tall?.143:.034;
 const shift=bend?.059:form==='seated desk'?-.113:tall?-.031:.017;
 const cloth=gown?'#54524c':index%3===2?patina:'#454440';
 const link=(a,b,r,end,c=cloth,n=8)=>F.link(a,b,r,c,n,end);
 // A changing section makes it possible to turn heads and drape fabric
 // around a bent knee without a heavy stack of intersecting spheres.
 function sculpt(A,list,col,n=12,pleat=0){
   let prev;
   for(let j=0;j<list.length;j++){
     const [y,r,t,x=0,z=0]=list[j];
     const row=Array.from({length:n},(_,i)=>{
       const a=i*PI*2/n,k=1+pleat*(sin(a*7+j*.29)+.21*sin(a*4-j*.23))+(R()-.5)*.028;
       return A.p(x+sin(a)*r*k,y,z+cos(a)*t*k)
     });
     if(prev)for(let i=0;i<n;i++){
       const u=(i+1)%n;
       face([prev[i],prev[u],row[u],row[i]],tone(col,.962+.087*R()),null,null,false,[.948,.948,1,1])
     }
     prev=row
   }
   face(prev,col)
 }
 function oval(A,x,y,z,w,h,d,c,n=7){
   sculpt(A,[[-.974,.214],[-.45,.886],[.191,1],[.81,.584],[.987,.163]].map(([u,r])=>[y+u*h,w*r,d*r,x,z]),c,n)
 }
 const hips=sit?-.066:.019,H=1.298+high;
 // Chair and pedestal type observed immediately behind the seated bronzes.
 if(sit){
   if(gown){
      F.disc(0,.326,-.109,.388,.45,.634,dark,9);
      F.disc(0,.665,-.099,.406,.41,.109,patina,10)
   }else{
     F.b(0,.621,-.164,.791,.095,.721,base);
     F.b(0,.694,-.163,.733,.061,.693,patina);
     F.b(0,1.252,-.446,.699,.229,.123,base);
     F.b(0,1.384,-.45,.631,.057,.141,buff);
     for(const s of sides){
       link([s*.356,.032,-.555],[s*.33,1.334,-.415],.043,.065,dark);
       link([s*.369,.032,.201],[s*.327,.968,.136],.044,.062,base);
       F.b(s*.39,1.003,-.073,.115,.072,.768,base);
       F.b(s*.39,1.042,-.062,.106,.017,.764,buff);
       if(s===1)F.b(0,.309,-.455,.708,.055,.067,dark)
     }
   }
 }
 for(const s of sides){
   const x=s*.164,lead=sin(index*1.35);
   const ankle=[s*(gown?.197:sit?.221:.239),.131,sit?.563+s*.103:.233*s*lead];
   const knee=[x*1.112,.718,sit?.538+.051*s:ankle[2]*.643+.047];
   const shoe=F.sub(ankle[0],ankle[2],s*.176);
   oval(shoe,0,.073,.093,.119,.071,.211,dark);
   oval(shoe,0,.136,.037,.105,.092,.158,base);
   link(ankle,knee,.106,.123,cloth);
   link(knee,[x,H,hips],.144,.174);
   oval(F,...knee,.135,.129,.147,cloth);
   if(!gown){
     const p=[knee[0],knee[1],knee[2]+.127];
     link([ankle[0],.194,ankle[2]+.101],p,.013,.019,patina,4);
     link([ankle[0],.193,ankle[2]],[ankle[0],.234,ankle[2]],.126,.118,base)
   }
 }
 if(gown||coat){
   const bottom=gown?.123:.49+(index%4)*.096;
   const p=gown&&sit?.34:.01;
   sculpt(F,[[bottom,gown?.379:.337,.215+p,0,p-.021],[bottom+.11,.37,.212+p,0,p],
    [H-.227,.35,.219+p,.011,p+.015],[H-.095,.335,.206+p,0,p],[H+.12,.31,.216+(.77*p),0,p*.74],
    [H+.21,.285,.179,0,.061]],cloth,28,.072);
   if(gown&&sit){
     for(let j=0;j<4;j++){
       const z=.838-j*.007,y=.186+j*.075;
       const q=[.02,y,z+.019];
       link([-.294,y+.126,z-.198],q,.023,.018,patina,7);
       link(q,[.272,y+.149,z-.15],.018,.027,patina,7)
     }
   }
 }
 const shoulder=1.986+high;
 sculpt(F,[[H-.122,.32,.193,0,hips],[H+.097,.316,.216,0,hips],[H+.238,.268,.192,0,lean*.35],
   [shoulder-.268,.307,.217,shift*.41,lean*.62],[shoulder-.11,.359,.214,shift*.87,lean*.936],
   [shoulder+.053,.36,.166,shift,lean],[shoulder+.112,.199,.135,shift,lean],[shoulder+.16,.122,.109,shift,lean]],cloth,16,gown?.068:.033);
 if(!gown){
   const A=[shift,shoulder+.062,lean+.151],B=[shift*.517,shoulder-.315,lean*.774+.227];
   link(A,B,.052,.024,dark,5);
   for(const s of sides){
     const V=[shift+s*.19,shoulder-.048,lean+.2];
     link([shift+s*.113,shoulder+.136,lean+.066],V,.048,.044,buff,5);
     link(V,B,.053,.015,patina,4)
   }
   for(let j=0;j<3;j++)oval(F,shift*.5,H+.109+j*.107,lean*(.174+j*.233)+.211,.017,.016,.017,buff,5)
 }else for(let i=0;i<3;i++){
   const A=[-.211,shoulder+.054-i*.077,lean+.138],B=[.23,H+.203-i*.09,lean*.4+.179];
   link(A,[.024,H+.441-i*.071,lean*.812+.243],.041,.039,patina);
   link([.024,H+.441-i*.071,lean*.812+.243],B,.039,.019,buff)
 }
 // Brow, nose, hairline, lower lip and collars read from walking distance.
 const y=shoulder+.323-(bend?.047:.0),head=F.sub(shift,lean+(bend?.128:.051),turn);
 F.disc(shift,shoulder+.168,lean+.035,.104,.131,.218,skin,10);
 sculpt(head,[[y-.185,.06,.052,0,.079],[y-.135,.111,.117,0,.047],[y-.045,.145,.158,0,.015],
   [y+.062,.153,.152],[y+.14,.129,.126,0,-.016],[y+.202,.055,.062,0,-.019],[y+.21,.014,.015,0,-.017]],skin);
 const hair=index===8?dark:index===4?patina:'#4b4a44';
 sculpt(head,[[y-.039,.159,.105,0,-.092],[y+.061,.172,.147,0,-.039],[y+.103,.177,.176,0,-.021],
   [y+.184,.121,.142,0,-.036],[y+.218,.054,.058,0,-.037]],hair,14,.071);
 if(gown||form==='folded')oval(head,0,y+.042,-.186,.119,.125,.088,hair);
 if(form==='robe'||form==='folded'){
   sculpt(head,[[y-.268,.014,.037,0,.119],[y-.192,.093,.061,0,.121],[y-.112,.133,.098,0,.091],
     [y-.082,.138,.089,0,.072]],dark,12,.127)
 }
 for(let s of sides){
   oval(head,.142*s,y-.035,-.019,.037,.063,.041,skin);
   oval(head,s*.061,y+.029,.149,.063,.023,.024,light,6);
   oval(head,s*.058,y-.003,.155,.039,.011,.014,dark,6);
   head.link([s*.022,y-.064,.163],[s*.099,y-.081,.136],.021,form==='raised'?dark:skin,6,.008)
 }
 head.link([0,y-.05,.206],[0,y+.045,.153],.037,light,6,.017);
 head.link([-.047,y-.1,.161],[.045,y-.096,.165],.013,dark,5,.011);
 // Each pair specifies the elbow and hand in the casting's local frame.
 const gestures={
   'robe':[[[-.432,1.62,.037],[-.329,1.539,.319]],[[.419,1.633,.109],[.146,1.946,.326]]],
   'book':[[[-.415,1.592,.073],[-.211,1.579,.39]],[[.401,1.594,.092],[.24,1.696,.417]]],
   'folded':[[[-.369,1.642,.294],[.108,1.618,.403]],[[.337,1.582,.34],[.126,2.058,.483]]],
   'folio':[[[-.369,1.531,-.01],[-.342,1.223,.211]],[[.378,1.625,.018],[.126,1.614,.382]]],
   'seated robe':[[[-.327,1.044,.431],[.21,1.027,.509]],[[.289,1.199,.515],[.217,1.61,.453]]],
   'lecture':[[[-.413,1.613,.141],[.014,1.582,.342]],[[.422,1.583,.026],[.181,1.663,.361]]],
   'seated reach':[[[-.699,1.372,.064],[-1.058,1.493,.209]],[[.371,1.097,.053],[.194,.918,.395]]],
   'walk':[[[-.412,1.607,.091],[-.19,1.619,.419]],[[.374,1.566,-.101],[.345,1.17,.034]]],
   'seated desk':[[[-.383,1.178,.265],[-.111,1.532,.343]],[[.378,1.103,.087],[.246,.948,.391]]],
   'raised':[[[-.472,2.223,.451],[-.256,2.583,.626]],[[.371,1.598,.179],[.152,1.679,.503]]]
 };
 for(let i=0;i<2;i++){
   const s=2*i-1,p=[s*.32+shift,shoulder,lean], [elbow,hand]=gestures[form][i];
   const wrist=hand.map((v,j)=>v*.785+elbow[j]*.215);
   oval(F,...p,.137,.129,.141,cloth);
   link(p,elbow,.143,.103);
   oval(F,...elbow,.113,.107,.107,cloth);
   link(elbow,wrist,.107,.094);
   link(wrist,hand,.063,.052,skin);
   link(wrist,wrist.map((v,j)=>v*.938+hand[j]*.062),.095,.08,buff);
   oval(F,...hand,.067,.079,.091,skin);
   for(let j=-1;j<2;j++)link([hand[0]+.032*j,hand[1]-.048,hand[2]+.027],
     [hand[0]+.028*j,hand[1]-.037,hand[2]+.094],.016,.013,light,5)
 }
 if(form==='book'||form==='walk'||form==='lecture'){
   const B=F.sub(form==='book'?0:-.058,.401,turn*.45);
   for(let s of sides){
     B.b(s*.114,1.619,0,.246,.31,.036,base,-s*.323);B.b(s*.111,1.631,.027,.233,.309,.024,buff,-s*.323)
   }
 }else if(form==='folio')F.b(-.363,1.139,.074,.087,.468,.379,patina,-.28);
 if(form==='seated desk'){
   F.b(-.481,1.065,.25,.383,.068,.678,buff);
   F.b(-.452,.548,.35,.059,1.016,.059,dark)
 }
}
export function memorials(G,xy){
 let records=[];
 for(let i=0;i<presets.length;i++){
   let [x,z,u,v,style,a]=presets[i];
   casting(i,style,a);
   finishCasting();
   group('名人园／斜面石牌与纪念铜像');
   const [X,Z]=xy(x,z),[m,n]=xy(u,v),turn=Math.atan2(m-X,n-Z);
   const gap=Math.max(style==='seated robe'?1.295:style.startsWith('seated')?1.264:.787,Math.hypot(m-X,n-Z));
   const U=X+sin(turn)*gap,V=Z+cos(turn)*gap;
   const A=G.sub(X,Z,turn),P=G.sub(U,V,turn),angle=(style==='seated desk'?-.282:style==='raised'?.318:0);
   A.instance('proto_bronze'+i,0,.125,0,1,angle);
   A.block(0,style.startsWith('seated')?.054:0,.796,style.startsWith('seated')?1.061:.691,angle);
   // Bevelled pink granite with a low front edge. No fictitious dedication.
   const w=.413,d=.292,b=.119;
   const r=[P.p(-w,b,d),P.p(w,b,d),P.p(w,b,-d),P.p(-w,b,-d)];
   const q=[P.p(-w,.265,d),P.p(w,.265,d),P.p(w,.478,-d),P.p(-w,.478,-d)];
   const col='#c6ada0';
   for(let j=0;j<4;j++)face([r[j],r[(j+1)%4],q[(j+1)%4],q[j]],col,null,null,false,[.68,.68,.91,.91]);
   face(q,'#f4e1d9','樱花红石岛板',[[0,.222],[.293,.222],[.293,0],[0,0]]);
   P.block(0,0,.789,.505);
   records.push({position:G.xz(X,Z),marker:G.xz(U,V),kind:style})
 }
 return records
}
