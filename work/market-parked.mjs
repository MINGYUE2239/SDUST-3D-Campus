// Parked vehicles in the July corner view. They are deliberately separate
// Blender parts. Parking outlines, paints and chassis are illustrative.
// No registration number or identifying mark is copied.
import {PI,group,face,tone} from './mesh.mjs';
import {iron,steel,alloy,tin,graphite} from './market-props.mjs';
const tyre='#222224',bright='#e1ddd3',black='#15171a',glass='#23303a';
function wheel(A,x,r,w,side,variant){
 const y=.148+r,z=side*(w-.088);
 const p=(a,h,k)=>A.p(x+Math.cos(a)*r*h,y+Math.sin(a)*r*h,z+k*side);
 const prof=[[.575,.083],[.71,.094],[.91,.091],[.995,.069],[1.004,-.059],[.896,-.092],[.628,-.091]];
 const div=24;
 for(let j=0;j<div;j++){
   const a=2*PI*j/div,b=2*PI*(j+1)/div;
   for(let k=1;k<prof.length;k++){
     const m=prof[k-1],n=prof[k];
     face([p(a,...m),p(a,...n),p(b,...n),p(b,...m)],k===1?'#29292b':tyre,null,null,side<0)
   }
 }
 const hub=(k,s,t,c,n=20)=>A.link([x,y,z+side*s],[x,y,z+side*t],r*k,c,n);
 hub(.623,-.088,.082,alloy);hub(.528,.084,.093,variant===0?'#313437':'#454649');
 hub(.227,.093,.12,alloy,12);hub(.148,.115,.124,tin,10);
 for(let i=0,n=variant===0?6:5;i<n;i++){
   let angle=i*PI*2/n;
   face([p(angle-.272,.167,.121),p(angle-.161,.553,.1),p(angle+.144,.543,.1),p(angle+.211,.152,.12)],bright,null,null,side<0);
   const h=angle+.51;
   A.link([x+Math.cos(h)*.041,y+Math.sin(h)*.041,z+side*.117],[x+Math.cos(h)*.041,y+Math.sin(h)*.041,z+side*.129],.007,iron,5)
 }
 // Each wheel arch lies just outside the painted rocker.
 let old;
 for(let i=0;i<=16;i++){
   const a=-.242+i*(PI+.484)/16,k=[x+(r+.032)*Math.cos(a),y+(r+.032)*Math.sin(a),side*(w+.006)];
   if(i)A.link(old,k,.018,graphite,5);old=k
 }
}
export function car(A,L,W,H,color,model){
 // Cross-sections of a short two-tone electric hatchback, silver compact
 // and white delivery van. The negative x end points towards the street.
 const h=H*.61,l=L*.5,w=W*.5,cargo=model===2,small=model===0;
 const r=small?.256:cargo?.326:.297;
 const start=small?-.831:cargo?-.89:-.871,a=small?-.571:cargo?-.724:-.475;
 const roof=small?.774:cargo?.91:.622,stock=small?'#333137':cargo?color:'#69747a';
 const cut=[[-1,.398,.801],[-.973,.311,.903],[-.758,.294,.96],[.762,.294,.961],[.984,.345,.83],
   [1,.46,.904],[.995,h*.73,.956],[.929,h+.039,.976],[.862,h+.085,.942],[a,h+.08,.952],[start,h-.03,.926],[-.962,h-.123,.879],[-.997,h-.23,.829]];
 // Use ordinary box faces only below the inset chassis. The fenders,
 // shoulders, pillars and windscreen are tapered in both axes.
 A.block(0,0,L*.964,W*.948);
 A.b(0,.405,0,L*.913,.174,W*.855,tyre);
 for(let [j,row] of cut.entries()){
   const k=cut[(j+1)%cut.length];
   const colour=j<4?'#434043':j===5&&small?'#292c30':color;
   face([A.p(row[0]*l,row[1],-row[2]*w),A.p(row[0]*l,row[1],row[2]*w),A.p(k[0]*l,k[1],k[2]*w),A.p(k[0]*l,k[1],-k[2]*w)],colour);
 }
 const cap=[[start,h-.029,.919],[a-.09,H-.094,.804],[a+.019,H+.004,.785],[roof-.042,H+.002,.804],[roof+.079,H-.071,.802],[.946,h+.038,.965]];
 const pv=(e,s)=>A.p(e[0]*l,e[1],s*w*e[2]);
 for(let j=1;j<cap.length;j++)face([pv(cap[j-1],1),pv(cap[j],1),pv(cap[j],-1),pv(cap[j-1],-1)],j===1||j===5&&!cargo?glass:stock);
 A.b(.494*l*(roof+a),H-.014,0,l*(roof-a-.054),.041,w*1.585,small?'#3f4042':color);
 for(let s of [-1,1]){
   // Concave outline split into two convex polygon fans.
   const pp=(x,y,v=1)=>A.p(l*x,y,w*s*v);
   const mid=pp(0,.6*h,.987);
   for(let j=0;j<cut.length;j++)face([mid,pv(cut[j],s),pv(cut[(j+1)%cut.length],s)],color,null,null,s<0);
   const belt=pp(.058,h-.021,.985);
   for(let j=1;j<cap.length;j++)face([belt,pv(cap[j-1],s),pv(cap[j],s)],stock,null,null,s>0);
   face([belt,pv(cap.at(-1),s),pv(cap[0],s)],stock,null,null,s>0);
   const tb=(u,high)=>pp(u,high?H-.117:h+.098,high?.841:.981);
   const seam=(u,v,t)=>face([tb(u,0),tb(v,0),tb(v-.008,1),tb(t,1)],glass,null,null,s<0,[.591,.687,1,.96]);
   const b=cargo?-.225:small?.29:-.018;
   seam(start+.094,b,a+.04);
   if(!cargo)seam(b+.038,roof-.009,b+.043);
   face([tb(roof-.014,0),pp(.876,h+.11,.984),tb(roof-.033,1)],cargo?color:glass,null,null,s<0);
   A.b(0,h+.031,s*w*.966,L*.876,.031,.028,small?black:alloy);
   A.b(.023*l,.356,s*w*.967,L*.483,.105,.039,graphite);
   for(let x of [b,...(small?[]:[cargo?.672:.451])]){
     A.b(l*(x-.094),h-.054,s*w*.976,.17,.035,.052,cargo?black:color);
     A.b(l*(x-.083),h-.073,s*w*.974,.167,.01,.026,iron);
     A.link([l*x,.414,w*s*.963],[l*x,h+.046,w*s*.981],.006,iron,5)
   }
   A.link([l*(a-.029),h+.119,s*w*.87],[l*(a-.038),h+.207,s*(w+.056)],.027,black,6);
   A.b(l*(a-.033),h+.197,s*(w+.064),.147,.093,.147,black);
   A.b(l*(a-.033),h+.233,s*(w+.064),.152,.061,.155,color);
   for(let u of [cargo?-.645:small?-.61:-.625,.602])wheel(A,u*l,r,w,s,model);
   // Keep the lens surfaces just outside the bumper. A deeply inset
   // block is hidden by the bonnet at standing height.
   const lens=(x,y,k)=>A.p(-l*x,y,s*w*k);
   face([lens(1.009,h-.219,.446),lens(1.004,h-.242,.877),lens(.987,h-.096,.885),lens(.993,h-.127,.449)],'#e4e3db',null,null,s<0);
   A.link([-l*1.011,h-.205,s*w*.466],[-l*1.006,h-.226,s*w*.839],.014,alloy,6);
   A.link([-l*1.003,h-.18,s*w*.744],[-l*1.003,h-.169,s*w*.799],.034,'#d89a46',8);
   A.link([-l*.98,h-.135,s*w*.844],[-l*.854,h+.014,s*w*.712],.009,iron,5);
   A.link([l*(start-.006),h-.011,s*.896*w],[l*(a-.095),H-.072,s*.802*w],.033,color,7);
   A.link([l*(start-.012),h-.009,s*.288*w],[l*(start+.033),h+.084,s*.842*w],.018,black,6);
   A.b(l*.975,h-.151,s*w*.687,.102,.178,w*.334,'#9f2221',.173*s);
   A.b(l*.989,h-.141,s*w*.686,.085,.031,w*.325,'#c65b43',.173*s);
   A.b(l*.968,.473,s*w*.656,.113,.048,w*.27,'#7a2120');
   A.b(-l*.985,.499,s*w*.681,.054,.041,w*.239,'#989a9c')
 }
 // Lower valance and horizontal grille. No plates with readable digits.
 A.b(-l*1.004,.5,0,.052,.188,w*1.141,black);
 if(!small){
    A.b(-l*1.002,h-.169,0,.045,.188,w*.914,graphite);
    for(let j=0;j<3;j++)A.b(-l*1.015,h-.223+j*.055,0,.022,.016,w*(.775+.049*j),j===2?alloy:'#67676a');
    A.link([-l*1.025,h-.154,0],[-l*1.018,h-.154,0],.054,'#b1b2b1',12)
 }
 for(let s of [-1,1]){
   A.b(s*l*.998,.579,0,.065,.202,.555,graphite);
   A.b(s*(l+.057),.579,0,.018,.137,.423,small?'#52786a':'#324b73');
   A.b(s*l,.375,0,.05,.065,w*1.326,color)
 }
 if(small){
   A.b(l*.991,h-.12,0,.048,.22,w*1.422,black);
   A.b(l*1.007,h-.169,0,.022,.031,w*1.54,'#992429')
 }
 if(cargo){
   A.b(l,H*.657,0,.043,.908,.032,iron);
   for(let s of [-1,1])A.b(l,H*.625,w*s*.676,.021,.775,.04,'#b7b8b5')
 }
}
export function parkedRow(G){
 group('北门小吃街／街口临停车位');
 // Observed positions relate to one clip only. No cars are baked into
 // the continuous path through the roadblocks or the crosswalk.
 car(G.sub(154.546,-960.734,-.046),3.047,1.586,1.582,'#ecebe1',0);
 car(G.sub(179.221,-954.384,-1.527),3.974,1.75,1.492,'#b2bdc1',1);
 car(G.sub(190.591,-954.443,1.519),4.527,1.711,1.938,'#ebe9df',2);
 for(let i=0;i<11;i++){
   const x=177.86+i*2.643;
   for(let [z,l] of [[-953.392,1.655],[-955.618,2.117]])G.paving(x,z,.069,l,.16,'#b4a070');
   G.paving(x+.338,-956.657,.757,.077,.161,'#b29e73')
 }
}
