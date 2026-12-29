// A single continuous walk from the apartment corner to the back of
// no. 9. Distribute the long, low elevations between the mapped junction
// and the end walls. Individual span lengths are NOT survey measurements.
import {PI,face,group} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {field,fieldKey} from './market-field.js';
import {relief} from './market-letters.mjs';
import {print,title,lines,fill,disc,dash,glyph,bowls} from './market-print.mjs';
import {lightbox,threshold} from './market-faces.mjs';
import {diamond,frieze,hatchInk} from './market-strip.mjs';
import {graphite,tin,alloy,steel,foam,iron,ac,cable,shutter,lampLine} from './market-props.mjs';
const orange='#e7a132',cream='#eee9dc',red='#a92125',dark='#302c2e',yellow='#e5c443',blue='#3085a8';
function lamp(A,u){
 A.link([u,3.421,.16],[u,3.629,.612],.016,iron,6);
 A.b(u,3.624,.605,.329,.047,.209,iron);
 A.b(u,3.591,.608,.277,.016,.156,'#f5e2be')
}
function kitchenWindow(A,w,edge=alloy,shaded=false,n=2){
 A.b(0,1.649,.094,w+.156,1.438,.154,edge);
 for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*w/n;
   A.g(x,1.649,.192+j*.006,w/n-.043,1.316,.046,shaded?'#473f36':'#324754');
   A.b(x-w/(2*n),1.661,.237,.046,1.363,.061,edge);
   if(shaded){
     A.b(x,1.493,.242,w/n-.05,1.006,.025,'#7a7770');
     for(let t=0;t<14;t++)A.b(x,1.036+t*.069,.262,w/n-.051,.014,.015,'#807d76')
   }
   if(j===0)A.b(x+w/n*.432,1.627,.271,.022,.214,.038,tin)
 }
 A.b(0,.962,.221,w+.242,.082,.287,tin);
 A.b(0,2.345,.217,w+.184,.047,.188,edge)
}
function awning(F,w,c){
 face([F.p(-w/2,2.508,.129),F.p(w/2,2.508,.129),F.p(w/2,2.349,.741),F.p(-w/2,2.349,.741)],c);
 F.b(0,2.292,.739,w,.134,.039,c);
 for(let a of [-1,1])F.link([a*w*.491,2.131,.117],[a*w*.491,2.353,.712],.017,tin,6)
}
function entrance(F,w,c,holiday){
 threshold(F,w,{sill:.247,head:2.456,wide:w-.13,leaf:c,frame:c,festival:holiday,light:false});
 F.b(0,.191,.306,w+.181,.116,.607,'#b0aaa3')
}
function mural(F,w,i,type=0){
 const art=(g,W,H)=>{
   fill(g,['#a4a5a2','#ffe8cc','#dda536','#6787a3'][type],0,0,W,H);
   if(i===1){
     const x=W*.933;
     for(let c of ['#b14033','#e9af34','#539770','#6192ae','#ecd6c4'])disc(g,c,x,200,72-['#b14033','#e9af34','#539770','#6192ae','#ecd6c4'].indexOf(c)*11);
     fill(g,'#da5061',12,131,.548*W,57);
   }else if(i===2){
     fill(g,'#e4dcca',0,0,W,H);
     for(let j=0;j<8;j++)for(let k=0;k<4;k++)if((j+k)%2===0)fill(g,'#ab2825',W*j/8,k*49,W/8,49);
     fill(g,'#efdfca',4,122,W*.39,42);glyph(g,'PEACE',W*.196,143,W*.331,25,'#ab4828','Arial')
   }else{
     const R=seeded(i+191);
     for(let j=0;j<43;j++){
        const x=R()*W,y=R()*200,col=['#e44438','#489236','#eede98','#4da5bd','#cf6327','#e2c558'][j%6];
        disc(g,dark,x,y,26+(j%4)*6,23);disc(g,col,x,y,24+(j%4)*6,21);
        for(let a of [-1,1])disc(g,'#f3edd5',x+a*11,y-7,3.5,5.7)
     }
     if(i===0)for(let j=0;j<4;j++){
        const x=W*(.1+j*.262),y=137+j%2*26;
        for(let v=0;v<6;v++)disc(g,j%2?'#ed7362':'#eac549',x+21*Math.cos(PI*v/3),y+21*Math.sin(PI*v/3),16);
        disc(g,'#f0dad1',x,y,15)
     }
   }
 };
 print(F,'川菜墙画'+i,0,1.347,.038,w-.038,2.376,cream,art,234,false)
}
export function westernWindow(F,w,i){
 const j=i-2,q=field[fieldKey('K',16+j)];
 const key=q.sign;
 if(i<=5)print(F,'后巷墨绘'+j,0,1.619,.026,w-.025,1.829,'#c2bdb8',hatchInk(j,false),169,false);
 else print(F,'后巷东线绘'+j,0,1.614,.026,w-.038,1.926,'#9fa4a3',hatchInk(j,false),174,false);
 print(F,'后巷彩绘'+i,0,.556,.059,w-.037,.772,blue,frieze(i+1),131,false);
 if(i===2){
   entrance(F.sub(-w*.33,.055),1.519,tin,true);
   kitchenWindow(F.sub(.119*w,.015),w*.579);
   awning(F.sub(.021,.019),w-.16,'#6c5586');
   lightbox(F,'饼店点单',w*.128,.705,.183,w*.422,.355,'#ede9d3',title('饼类     炒饭     炒粉',red,'SimHei',.523),95,false)
 }else if(i===3||i===4){
   entrance(F.sub(-w*.337,.05),1.47,i===4?iron:steel,false);
   kitchenWindow(F.sub(w*.137,.066),w*.608,steel,false,i===3?2:3);
   if(i===4){
     awning(F.sub(-w*.34,0),w*.306,'#debd72');
     for(let k of [-1,1])F.b(-w*.336+.241*k,.805,.526,.108,.102,.093,red);
     F.b(-.885,.463,.831,.457,.065,.32,red);
     for(let a of [-1,1])F.b(-.885+a*.171,.33,.831,.06,.266,.213,red)
   }
 }else if(i===5||i===7){
   for(let j of [-1,1])kitchenWindow(F.sub(w*.244*j,0),w*.424,alloy,true,i===5?3:2);
   if(i===7)for(let j=0;j<4;j++)F.b((j-1.5)*w*.158,2.833,.256,.26,.256,.048,[cream,red,iron,cream][j])
 }else if(i===6||i===8){
   entrance(F,1.761,tin,true);
   for(let j of [-1,1])kitchenWindow(F.sub(w*.305*j,0),w*.324,tin,i===6,2);
   if(i===6){
      F.b(-w*.423,.656,.566,.586,1.008,.513,'#176c95');
      F.b(-w*.423,1.154,.591,.622,.061,.567,'#377da4');
      F.block(-w*.423,.543,.573,.526)
   }
 }
 F.b(0,2.941,.077,w-.016,.928,.221,orange);
 if(key){
   let value=i===8?'炒菜烧烤':key;
   relief(F,value,i===8?w*.071:0,2.966,.19,Math.min(w*.815,.79*value.length),.488,.049);
   if(i===8)print(F,'炒菜指向',-w*.297,2.983,.205,.993,.489,orange,title('←',foam,'Arial',.831),111);
   if(i===6)print(F,'家常菜副字',0,2.625,.203,w*.522,.142,orange,title('川菜   东北菜   水饺   盖饭   炒饭',foam,'SimHei',.661),68)
 }
 for(let a of [-1,1])lamp(F,a*w*.304)
}
export function alleyEast(data,block){
 group('北门小吃街／后巷东延');
 const pos=[170.922,-996.269],turn=-.0108;
 const G=frame(...pos,turn,block),spans=[6.427,6.746,5.54,5.588,6.439,6.504,9.207,12.591,4.78];
 data.street.extension=[];
 let offset=0;
 for(const [i,w] of spans.entries()){
    if(i===6)offset+=.65;
    const F=G.sub(offset+w/2,i===6?-.08:0),code=fieldKey('S',64+i),q=field[code];
    if(data.editable)group('北门小吃街／后巷东延／'+code+' '+q.name);
    const d=5.02;
    data.street.extension.push({kind:'固定门面',row:'后巷东延',xz:F.xz(0,0),a:F.a,name:q.name,width:w,color:orange});
    F.b(0,1.714,-d*.5,w,3.119,d,iron);
    F.block(0,-d*.5,w,d);F.b(0,3.301,-d*.5,w,.126,d+.089,'#908e88');
    for(let t=0;t<Math.round(w/.943);t++)F.b((t+.5)*.941-w*.5,3.373,-d*.5,.042,.051,d-.021,tin);
    const base=i===6?'#bd753b':orange;
    F.b(0,2.967,.111,w-.027,.899,.201,base);
    mural(F,w,i,Math.floor(i*.394));
    if(i===5){
       lightbox(F,'陈子川',0,2.962,.242,w-.137,.811,'#f4e4d5',(g,W)=>{
         glyph(g,'陈子川',W*.182,87,W*.301,98,graphite,'SimHei');glyph(g,'三鲜水煮鱼',W*.662,57,W*.557,66,dark);
         fill(g,red,W*.356,103,W*.609,43);
         glyph(g,'酸汤鸡   牛杂锅   鱼杂锅',W*.66,124,W*.571,29,foam);
         fill(g,'#413569',W*.021,153,W*.457,39);fill(g,red,W*.49,153,W*.48,39)
       },158,false)
    }else{
       const text=i===8?'牛杂':q.name;
       if(i===7){
          relief(F,'稻乡源',.428,2.959,.218,2.899,.569,.05);
          relief(F,'四川自贡菜',3.813,2.948,.218,3.482,.389,.048)
       }else relief(F,text,i===0?-.743:i===1?.703:0,2.957,.219,Math.min(w*(i<=1?.667:.849),text.length*.779),i===3?.419:.494,.046,{color:i===8?'#b1181d':foam});
       if(i===0){
          print(F,'川菜次字',2.231,2.979,.229,1.616,.593,orange,lines(['麻辣干锅',.5,.292,.797,.278],['四川家常菜',.5,.762,.974,.304]),128);
          const A=F.sub(-w*.5,-d/2,-PI/2);
          lightbox(A,'川菜折角',0,2.964,.133,d,.872,orange,title('蜀南人家',foam,'KaiTi',.642),164);
          A.b(0,.559,.697,1.923,.67,.68,'#97534a');
          A.b(0,.933,.719,2.03,.077,.747,red)
       }
    }
    if(i===8){
       const A=F.sub(w*.453,.416,.957);
       for(let j of [0,1])relief(A,'烧烤'[j],0,3.326-j*.533,.167,.527,.517,.064,{color:'#a31919'})
    }
    const split=i===7?2:1;
    for(let h=0;h<split;h++){
      const B=F.sub((h+.5-split/2)*w/split,0),width=w/split;
      const side=i===0||i===4||i===6||i===7?-1:i===5||i===8?1:0;
      const cx=side*(width*.5-.969);
      entrance(B.sub(cx,.061),1.391,i>5?graphite:alloy,i===1||i===6);
      if(!side){
         for(let j of [-1,1])kitchenWindow(B.sub(width*.305*j,.059),width*.301)
      }else{
         kitchenWindow(B.sub(-side*.85,.083),width-2.436,i>=5?graphite:tin,false,width>5.4?3:2)
      }
      if(i===6&&h===0)awning(B.sub(cx,0),1.672,'#ac322a');
      if(i===0){
         for(let j=0;j<13;j++)B.b(cx,.277-.0098*j,.389+.087*j,1.091,.026,.061,tin);
         for(let a of [-1,1])B.link([cx+a*.53,.265,.356],[cx+a*.53,.132,1.496],.027,steel,6)
      }
    }
    if(i===1||i===2||i===3||i===5)ac(F,(i===2?-.401:.397)*w,.547,.388,.94,false);
    if(i===3)for(let j of [-1,1])lightbox(F,'川菜下条'+j,j*w*.237,2.422,.369,w*.461,.279,j<0?'#87c4db':'#e8c047',title(j<0?'YOUR PLACE':'PRESENT',dark,'Arial',.602),88,false);
    if(i===4)lightbox(F,'老四川竖条',-w*.352,1.429,.331,.651,1.75,'#b32a23',lines(...[...'老四川川菜馆'].map((t,j)=>[t,.5,.092+.158*j,.606,.129,'#efbf56'])),243,false);
    if(i===6)for(let a of [-1,1])for(let j=0;j<52;j++)F.b((.493-j/52)*w,2.962+.396*a,.231,.048,.048,.033,'#ffe1a2');
    if(i<5)lamp(F,.231*w);
    offset+=w;
 }
 group('北门小吃街／后巷东延');
 for(let j=0;j<5;j++){
    const s=offset*(j+.43)/5;
    G.b(s,3.381,-1.038,.121,.367,.112,iron);
    if(j<4)cable(G,[s,3.494,-1.064],[s+offset*.2,3.523,-1.092],.773,.016,graphite,14)
 }
 G.paving(offset*.5,3.43,offset+2.318,6.754,.147,'#84807e','沥青',4.471);
 for(let j=0;j<30;j++)G.paving(1.04+j*2.178,2.288,.026,3.946,.154,'#cdb385')
}
