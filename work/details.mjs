import {group,texture,PI,cos,sin,face} from './mesh.mjs';
import {frame} from './site-kit.mjs';
const roads={海天路:'Hai Tian Rd.',致远路:'Zhi Yuan Rd.',步云路:'Bu Yun Rd.',涌泉路:'Yong Quan Rd.',碧波路:'Bi Bo Rd.',思贤路:'Si Xian Rd.',泰山广场:'Tai Shan Sq.',泰山园:'Tai Shan Yuan'};
// 680 mm face on an 800 mm plinth. Model wayfinding copy and the round
// monogram are illustrative. Do not copy logos or photo textures into the GLB.
function directory(F,title,places){
 const blue='#084487',name='标识_导览_'+title+places.map(t=>t[0]).join('');
 for(let reverse of [false,true])texture(name+(reverse?'背':''),384,944,(g,w,h)=>{
   const put=(s,x,y,font,c='#202629',align='center',size=330)=>{
     g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';g.font=font;g.fillText(s,x,y,size)
   };
   g.fillStyle=blue;g.fillRect(0,0,w,h);
   g.beginPath();g.moveTo(119,181);g.bezierCurveTo(205,101,292,201,394,158);
   g.lineTo(394,h);g.lineTo(119,h);g.closePath();g.fillStyle='#ecece8';g.fill();
   g.beginPath();g.arc(74,92,45,0,2*PI);g.lineWidth=4;g.strokeStyle='white';g.stroke();
   put('SDUST',74,89,'bold 17px Arial','#edf3fb');
   put(title,252,254,'bold 49px "Microsoft YaHei"','#21282a','center',216);
   put(roads[title],252,298,'bold 18px Arial');
   for(let i=0;i<4;i++){
      put('惟真求新'[i],61,347+91*i,'53px "STKaiti","KaiTi"','#ffffff');
      let v=351+i*103;
      const [t,direction]=places[i],s=reverse?[2,3,0,1,3,1][direction]:direction;
      put(t,129,v+34,'bold 26px "Microsoft YaHei"','#242a31','left',171);
      const arrow=({0:'↑',1:'→',2:'↓',3:'←',4:'↗',5:'↖'})[s];
      g.fillStyle=blue;g.fillRect(312,v-2,66,69);
      put(arrow,345,v+29,'bold 52px "Microsoft YaHei"','#fff');
      g.fillStyle='#586270';g.fillRect(120,v+81,264,1.85)
   }
   put('山东科技大学',251,844,'bold 27px "STKaiti","KaiTi"','#58616b');
   put('S D U S T',251,883,'20px Arial','#6b7378')
 });
 F.block(0,0,.773,.38);
 F.b(0,.153,0,.80,.151,.369,'#858480');F.b(0,.292,0,.676,.16,.216,'#a5a4a1');
 F.b(0,1.117,0,.68,1.497,.124,blue);F.plane(0,1.122,.066,.68,1.491,name,'#ffffff',1,.905,[1,1,1,1],0,.095);
 F.sub(0,0,PI).plane(0,1.122,.066,.68,1.491,name+'背','#ffffff',1,.905,[1,1,1,1],0,.095);
 const h=t=>1.911+.087*cos((t-.232)*4.03);
 for(let j=0;j<18;j++){
    const s=j/18,t=(j+1)/18;
    const p=(q,y,z)=>F.p((q-.5)*.68,y,z),b=1.862;
    face([p(s,b,.066),p(t,b,.066),p(t,h(t),.066),p(s,h(s),.066)],'#fff',name,[[s,.097],[t,.097],[t,0],[s,0]]);
    face([p(s,h(s),.064),p(t,h(t),.064),p(t,h(t),-.063),p(s,h(s),-.063)],blue);
    face([p(t,b,-.061),p(s,b,-.061),p(s,h(s),-.061),p(t,h(t),-.061)],blue)
 }
}
export function details(data,block){
 group('校园设施／步行导向牌');
 const make=(x,z,yaw,title,...entries)=>directory(frame(x,z,yaw,block),title,entries);
 make(-13,-29,.18,'泰山广场',['图书信息中心',0],['行政楼',3],['泰山广场',0],['南大门',2]);
 make(13,-180,-.23,'泰山园',['图书信息中心',0],['公共教学楼 J1',0],['化工学院',3],['外国语学院',1]);
 make(-19,-341,.15,'海天路',['图书信息中心',0],['砚湖',5],['若水园',4],['泰山广场',2]);
 make(17,-532,-.21,'致远路',['学苑餐厅',0],['风雨操场',1],['太和钟楼',3],['图书信息中心',2]);
 make(-263.684,-642.482,.17,'致远路',['砚湖',0],['学者餐厅',3],['大学生活动中心',1],['太和钟楼',3]);
 make(234,-563.18,-.31,'致远路',['风雨操场',0],['学海餐厅',1],['学苑餐厅',3],['若水园',1]);
 make(-202.229,-110.366,.18,'涌泉路',['J6 教学楼',3],['图书信息中心',4],['J2 教学楼',1],['J4 教学楼',2]);
 make(775.052,-373.69,.13,'海天路',['东大门',1],['科创中心',1],['若水园',5],['图书信息中心',3]);
 make(-21.838,-863.18,PI,'思贤路',['活动中心',0],['风雨操场',3],['太和钟楼',1],['北大门',2])
}
