// The AB side of the entrance street, looking back to A (photo 6)
// and at the *same* two-sided unlettered corner in photos 5 and 7.
// The mapping to the next transverse lane is a hypothesis: retain the
// full mapped B footprint, but only register faces in the photographs.
// The double aspect is registered twice as a single doorway + a return.
import {field,fieldKey} from './market-field.js';
import {diamond} from './market-strip.mjs';
import {shutter} from './market-props.mjs';
import {PI,group,poly,face,tone} from './mesh.mjs';
import {frame,seeded} from './site-kit.mjs';
import {parked,apron,ac,cable,iron,alloy,steel,tin,graphite,foam} from './market-props.mjs';
import {print,fill,glyph,lines,title,disc} from './market-print.mjs';
import {relief} from './market-letters.mjs';
import {car} from './market-parked.mjs';
import {bGrate} from './market-plan.js';

const brick='北街 · 细条红砖',chalk='#e7e3da',mortar='#c1bdb1',
  dark='#343a3d',ochre='#d5a435',gray='#838585',ename='#872a34';
const rng=seeded(673089);
const names=['公寓B南排','公寓B东排','公寓A北排'];
const layers=['B座双面转角','B座白山墙与南侧窗带','B座公寓屋顶与北侧翼','公寓北街停车带'];
const part=key=>group('北门小吃街／'+key);
function windowBay(F,u,y,v,w,h,n=2,caseCol=chalk,trim=true){
 const A=F.sub(u,v);
 A.b(0,y,0,w+.082,h+.077,.075,dark);
 for(let j=0;j<n;j++){
    const x=w*((j+.5)/n-.5);
    A.g(x,y,.052,w/n-.026,h-.05,.026,tone('#597071',.83+.32*rng()));
    if(j)A.b(x-w/(2*n),y,.086,.045,h,.088,caseCol)
 }
 if(n>2)A.b(0,y-.106,.082,w,.041,.052,caseCol);
 if(trim)for(let s of [-1,1])A.b(0,y+s*(h*.5+.076),.122,w+.24,.127,.336,chalk)
}
function walls(B,p,joins){
 // The southern wing has its own observed gable. The distant wings
 // stay as unlabelled masses on the measured-in-map plan.
 part(layers[2]);
 const high=18.684,r=[...p.slice(3),[p[0][0],p[0][1]]];
 poly(r,high,'#b4ada8');
 for(let [j,[x,z]] of r.entries()){
    const [u,v]=r[(j+1)%r.length],w=Math.hypot(u-x,z-v);
    const F=frame(x,z,Math.atan2(z-v,u-x));
    F.b(w/2,high*.5,-.089,w,high,.182,mortar);
    F.plane(w/2,high*.5+1.852,.015,w,high-3.71,brick,'#e9e7df',w/2.555,6);
    F.b(w*.5,high,.046,w,.213,.439,chalk);
    const n=Math.floor(w/3.85);
    for(let i=0;i<n;i++)for(let j=0;j<5;j++){
       const y=5.539+2.84*j;
       F.b((i+.5)*w/n,y,.043,1.85,1.79,.034,i%3?'#546065':'#667777');
       F.b((i+.5)*w/n,y-.926,.102,2.059,.119,.26,chalk)
    }
 }
 for(let i of [4,8]){
    const [x,z]=p[i],[u,v]=p[i+1],w=Math.hypot(u-x,z-v);
    const F=frame(x,z,Math.atan2(z-v,u-x)),d=Math.hypot(p[i+2][0]-u,p[i+2][1]-v);
    for(const s of [-1,1]){
       face([[0,high+.139,-d*(1+s)/2],[w,high+.139,-d*(1+s)/2],[w,high+1.888,-d/2],[0,high+1.888,-d/2]].map(q=>F.p(...q)),s>0?'#7c4740':'#994d3c')
    }
 }
 // The two low wings have their own footprints, offset from each other.
 for(const [[x,z],[u,v],[tx,tz]] of joins){
    const w=Math.hypot(u-x,v-z),d=Math.hypot(tx-u,tz-v),J=B.sub(x,z,Math.atan2(z-v,u-x));
    J.b(w*.5,2.097,-d*.5,w,4.14,d,'#aba397');
    J.b(w*.5,4.195,-d*.5,w+.207,.145,d+.189,'#cfcac2');
    J.block(w*.5,-d*.5,w,d)
 }
}
function endWall(F,M,w,d){
 part(layers[1]);
 F.b(w/2,9.824,-d/2,w,11.982,d-.123,'#dddbd1');
 F.plane(w/2,9.971,0,w,11.869,brick,'#f4e4df',w/2.284,5.568);
 F.b(w*.5,15.981,.044,w+.11,.211,.343,chalk);
 const top=17.54;
 for(let s of [-1,1]){
    const edge=-d*(1+s)/2;
    face([[0,15.958,edge],[w,15.958,edge],[w,top,-d/2],[0,top,-d/2]].map(q=>F.p(...q)),s>0?'#793a34':'#984335');
    for(let i=0;i<67;i++){
       const x=w*(i+.5)/67;
       F.link([x,15.97,edge],[x,top+.027,-d/2],.019,'#ad5c46',5)
    }
 }
 face([[0,15.725,0],[d,15.725,0],[d/2,17.562,0]].map(q=>M.p(...q)),chalk);
 for(let s of [-1,1])M.link([d*(1+s)/2,15.944,.101],[d*.5,17.56,.101],.106,chalk,5);
 M.b(2.483,10.946,.101,4.821,13.381,.218,'#e0ded5');
 M.b(2.474,17.68,.152,4.841,.132,.339,iron);
 M.b(d*.563,9.842,.118,3.39,11.655,.209,'#e3e0dc');
 for(let i=0;i<4;i++){
    const h=5.812+i*2.759;
    windowBay(M,d*.554,h,.284,1.13,1.514,2,dark);
    windowBay(F,w-1.54,h+.047,.168,1.834,1.581,2,dark);
    ac(F,w-1.522,h-1.118,.136,.681,false);
    const f=F.sub(w-2.946,0);
    for(let [x,W] of [[-2.102,3.761],[-5.977,3.893],[-11.457,3.498],[-15.11,3.568]]){
       f.b(x,h,.198,W,2.738,.672,'#a4b0ae');
       windowBay(f,x,h,.558,W-.17,2.445,4,'#404c4b',false);
       f.b(x,h-1.324,.38,W+.117,.207,1.025,chalk);
       f.b(x+W*.5-.055,h,.399,.119,2.77,.995,chalk)
    }
    ac(f,-8.806,h-.478,.079,.832,false);
    f.b(-19.38,h-1.09,.648,2.33,.143,1.42,chalk);
    for(let k=0;k<=9;k++)f.b(-20.463+.244*k,h-.626,1.353,.033,.942,.036,steel);
    f.b(-19.372,h-.141,1.355,2.286,.045,.048,steel);
    for(let k=0;k<4;k++)windowBay(F,1.73+3.349*k,h,.066,1.984,1.68,2,dark)
 }
 cable(F,[w-1.119,14.751,.278],[w-1.01,4.295,.377],.733,.017,'#ae9f84');
 for(let dx of [-.46,.46])M.b(3.665+dx,16.58,.226,.376,.747,.067,dark);
 for(let i=0;i<4;i++)for(let k=0;k<9;k++)windowBay(F.sub(w,-d,PI),1.852+3.777*k,5.804+i*2.794,.046,1.752,1.606,2,dark);
 for(let x of [2.04,13.023,27.56]){
    F.b(x,16.877,-d*.61,.709,1.979,.948,mortar);
    F.b(x,17.885,-d*.61,.904,.156,1.104,chalk)
 }
}
function edge(B,w){
 B.b(0,2.201,.004,w,4.074,.059,gray);
 B.b(0,2.175,.053,w-.137,4.044,.034,'#535657');
 for(let i=0,n=Math.max(2,Math.round(w/.843));i<n;i++)for(let j=0;j<5;j++){
    B.b(w*((i+.5)/n-.5),.672+.777*j,.073,w/n-.011,.766,.059,tone('#888886',.944+.119*rng()))
 }
 B.b(0,4.39,.234,w+.051,.401,.753,'#dddcd7')
}
function doors(F,u,w){
 for(let s of [-1,1]){
    const x=u+s*w*.25;
    windowBay(F,x,1.452,.137,w*.5-.076,2.341,1,steel,false);
    for(let t of [-1,1])F.b(x+w*.235*t,1.465,.249,.049,2.427,.081,steel);
    for(let h of [.34,2.558])F.b(x,h,.258,w*.514,.045,.071,steel);
    F.b(x-s*w*.159,1.391,.336,.033,.473,.038,alloy)
 }
}
function emptySign(B,x,w){
 B.b(x,3.53,.224,w,.968,.234,ename);
 B.b(x,3.536,.356,w-.079,.883,.036,'#dedad2');
 for(let i=-3;i<=3;i++)B.b(x,3.538+i*.112,.381,w-.074,.017,.019,'#9b9996');
 for(let i=0,n=Math.round(w/1.291);i<n;i++){
    let u=x+w*((i+.5)/n-.5);
    B.b(u,3.54,.4,.012,.824,.018,tin);
    for(let j=0;j<4;j++)B.b(u,3.134+j*.227,.419,.039,.024,.024,iron)
 }
}
function faceShop(data,F,row,u,w,i,col,name='',blade=''){
 const B=F.sub(u+w/2,0),prefix=names[row];
 part(prefix+(data.editable?'／'+String(i+1).padStart(2,'0')+' '+(name||blade||field[fieldKey('K',row===2?39+i:35+i)]?.name||'待核'):''));
 data.street.bays.push({row:prefix,name,xz:B.xz(0,0),a:B.a,width:w,color:col,...(blade?{blade}:{})});
 edge(B,w);
 return B
}
function occupied(B,w,c){
 windowBay(B,-w*.227,1.57,.134,w*.407,2.139,2,'#b3adaa',false);
 doors(B,w*.188,w*.39);
 B.b(0,3.436,.243,w-.045,1.147,.461,c);
 for(let j=-1;j<=1;j++)B.b(j*w*.314,3.498,.481,w*.294,.966,.034,tone(c,j===0?1.048:.91));
 for(let s of [-1,1])B.b(s*w*.472,1.61,.262,.136,2.662,.302,tin)
}
function emptyCorner(F,M,data,w){
 const end=faceShop(data,F,0,w-5.385,5.385,4,'#dbd7d3','双面空铺');
 for(let j of [-1,0,1]){
    const u=j*1.732;
    end.b(u,.624,.513,1.663,.702,.121,'#4c3c2b');
    end.b(u,.632,.579,1.582,.585,.022,'#ce9244')
 }
 emptySign(end,-.22,4.813);
 windowBay(end,-1.264,1.783,.133,2.491,1.901,1,steel,false);
 end.b(-1.279,.676,.25,2.527,.883,.145,'#e0dccc');
 end.b(-1.252,.773,.383,2.724,1.147,.058,'#e2dfd3',.041);
 end.b(-2.313,1.676,.235,.238,.433,.022,'#cb9e57');
 end.b(-1.059,1.701,.228,.236,.273,.024,foam);
 doors(end,.97,1.361);
 end.b(1.301,1.92,.328,.324,.348,.034,foam);
 end.b(1.301,2.029,.353,.303,.084,.026,'#843332');
 end.b(1.966,1.997,.152,.076,.132,.102,'#953432');
 for(let i=0;i<8;i++)end.b(.817,2.636+i*.044,.205,1.634,.014,.069,steel);
 // One continuous vacant tenancy. The second face has no separate shop id.
 const v=faceShop(data,M,1,0,10,0,'#e2ded8','','双面空铺侧面');
 emptySign(v,.312,9.199);
 windowBay(v,-2.837,1.828,.119,2.519,1.829,2,steel,false);
 v.b(-2.837,.652,.167,2.557,.791,.101,chalk);
 for(let j=0;j<5;j++)v.b(-2.829,.296+j*.144,.232,2.51,.007,.021,tin);
 for(let i of [-1,1])v.b(-.84+i*.408,1.541,.117,.807,2.482,.038,'#afbccc');
 v.b(.972,1.523,.165,1.816,2.562,.079,gray);
 windowBay(v,3.867,1.56,.111,1.473,2.253,2,steel,false);
 doors(v,2.466,1.351);
 // Yellow service riser and meter return on the corner.
 v.disc(-4.648,.896,.573,.087,.087,1.32,ochre,12);
 for(let h of [.711,1.144,1.439])v.disc(-4.648,h,.573,.152,.152,.069,tin,12);
 v.link([-4.651,1.219,.571],[-4.129,1.219,.571],.089,ochre,10);
 v.link([-4.129,1.219,.571],[-4.129,4.313,.571],.069,ochre,12);
 v.link([-4.129,4.313,.571],[-4.039,4.46,.571],.072,ochre,12);
 v.link([-4.039,4.46,.571],[2.337,4.46,.571],.069,ochre,12);
 v.b(-4.318,1.224,.599,.227,.178,.198,alloy);
 v.link([-4.463,.934,.567],[-4.188,.934,.567],.023,iron,8);
 v.link([-4.168,.928,.612],[-4.168,.928,.736],.115,tin,13);
 v.link([-4.168,.928,.747],[-4.168,.928,.762],.091,'#413d36',13);
 v.block(-4.332,.522,.782,.376);
 M.b(bGrate.along,bGrate.base,bGrate.out,bGrate.width,.018,bGrate.depth,iron);
 for(let i=-3;i<=3;i++)M.b(bGrate.along+.083*i,bGrate.lip,bGrate.out,.027,.019,.363,graphite)
}
function westSigns(F,w,data){
 const items=[[4.714,'#27943d'],[5.896,'#195741'],[5.954,'#205293'],[3.876,'#dad7c9','造型（残字）']];
 let u=w-5.385-items.reduce((s,x)=>s+x[0],0);
 for(let [i,[b,c,t]] of items.entries()){
    const B=faceShop(data,F,0,u,b,i,c,t);
    occupied(B,b,c);
    if(i<3){
       if(i)shutter(B,0,.381,1.588,b-.448,2.498);
       if(i===2){
          print(B,'水果店',.004,3.47,.51,b-.16,1.033,c,(g,W)=>{
             glyph(g,'水果店',.708*W,91,W*.497,112,'#f6f5e9','SimHei','bold',4)
          },172);
          for(const x of [-.226,.169])diamond(B,b*x,1.64,.443,.248);
          for(let h of [.771,1.63])ac(B,b*.41,h,.688,.963,false);
          B.block(b*.41,.71,1.028,.723)
       }else{
          for(let j=0;j<2;j++){
             const a=B.sub((j-.56)*.769,.742);
             if(i===1){
                a.b(0,1.171,0,.687,1.818,.645,j?'#307556':'#96312e');
                a.g(0,1.217,.328,.567,1.421,.029,'#4e5958');
                a.b(0,1.973,.364,.629,.218,.04,j?'#317954':'#ae3f2c');
                for(let k=0;k<4;k++)a.b(0,.617+k*.36,.356,.571,.037,.036,steel);
                a.block(0,0,.681,.716)
             }
          }
          if(!i){
             print(B,'鲜果汇',0,3.44,.511,b-.072,1.113,'#208b35',(g,W,H)=>{
                disc(g,'#e4d358',W*.112,H*.514,H*.222);
                glyph(g,'果好 · 鲜果汇',W*.576,H*.506,W*.746,H*.496,'#e7eed3','SimHei','bold',4)
             },185);
             B.b(-.953,1.566,.361,b*.553,2.269,.228,'#a39e91');
             for(let k=0;k<3;k++)B.b(-1.763+.754*k,1.56,.478,.022,2.274,.031,tin);
             B.b(-.942,2.797,.459,b*.568,.297,.118,'#a92630');
             for(let k=0;k<5;k++)B.b(.631+.286*k,1.96,.414,.217,.157,.038,'#bcba3d')
          }else{
             print(B,'深绿百佳乐',0,3.444,.524,b-.068,1.073,'#194234',(g,W,H)=>{
                fill(g,'#318860',0,H*.769,W,H*.228);
                glyph(g,'百佳乐',W*.367,H*.397,W*.347,H*.423,'#dbded1','SimHei','bold',3)
             },199)
          }
       }
    }
    if(i===3){
       print(B,'左邻造型',.125,3.427,.499,b-.519,.941,c,(g,w,h)=>{
          fill(g,'#ccc1a8',0,0,w,h);
          glyph(g,'造 型',.738*w,.483*h,.377*w,.65*h,'#322f30','KaiTi','bold',4);
          fill(g,'#948873',w*.064,122,.329*w,11);
          fill(g,'#534d43',w*.856,174,w*.118,9)
       },187,false);
       B.b(1.309,1.74,.315,.191,.129,.048,'#536c86')
    }
    u+=b
 }
}
function entrance(M,data){
 const B=faceShop(data,M,1,10,3.353,1,'#d6c391','美甲（残字）');
 occupied(B,3.353,'#d6c391');
 print(B,'美甲米色窄牌',0,3.429,.512,3.277,1.028,'#d7c59b',(g,w)=>{
    glyph(g,'iss.C',.226*w,72,w*.192,54,'#3d3124','Cambria','bold');
    discOutline(g,w*.109,79,34);
    glyph(g,'美甲',.526*w,106,w*.217,52,'#372e27','KaiTi','bold');
    fill(g,'#433624',w*.41,146,w*.51,6)
 },174,false);
 B.link([-1.388,2.848,.109],[-1.388,2.848,.949],.027,iron);
 B.link([-1.417,2.568,.724],[-1.355,2.568,.724],.294,iron,18);
 B.link([-1.42,2.568,.724],[-1.328,2.568,.724],.227,'#ddbf8d',18);
 const E=faceShop(data,M,1,13.353,2.84,2,'#e5e0d0','B座入口');
 E.b(0,1.591,.158,1.997,2.894,.197,'#2d353a');
 for(let k=0;k<7;k++)E.b(0,.272+k*.117,.377-.029*k,1.594,.098,.185,tone(gray,1-.051*k));
 for(let s of [-1,1]){
    E.b(s*1.017,1.699,.357,.104,2.338,.094,'#7d3133');
    for(let i=0;i<5;i++)E.b(s*1.017,2.116-i*.143,.409,.05,.052,.015,'#d2ac68')
 }
 E.b(0,3.417,.28,2.833,1.146,.477,'#e2dfd7');
 print(E,'B座入口',0,3.415,.537,2.731,1.048,'#e9e6dd',lines(
  ['AB 公寓',.475,.237,.422,.167,'#5b4140'],['B座入口',.5,.621,.705,.388,'#902a37']),206);
 E.block(0,.223,2.242,.442);
}
function discOutline(g,x,y,r){
 g.strokeStyle='#503b2b';g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,PI*2);g.stroke()
}
function aNorth(apartment,data){
 // The return of 7-ELEVEN and the mobile shop are in one continuous
 // rotation. The old four estimates were placed at the far end of the wall.
 const [x,z]=apartment[2],[u,v]=apartment[3];
 const F=frame(x,z,Math.atan2(z-v,u-x)),L=Math.hypot(u-x,v-z);
 const strips=[4.414,5.157,3.926,4.225],colors=['#263675','#191e22','#221e27','#eeeae1'];
 let a=5.577;
 part('公寓 A 北面／便利店折角');
 const C=F.sub(a/2,.019);
 C.b(0,3.474,.254,a-.069,1.122,.481,'#f5f3e7');
 print(C,'便利店北牌',0,3.494,.509,a-.116,1.057,'#f4f3eb',lines(['7',.22,.455,.126,.663,'#b7242a','Arial'],['ELEVEN',.577,.562,.561,.514,'#1b6047','Arial']),165);
 windowBay(C,-.47,1.548,.137,3.795,2.486,3,steel,false);
 C.b(-.461,1.049,.243,3.772,1.483,.048,'#77959e');
 for(let j of [-1,1])diamond(C,-.405+j*.866,1.804,.281,.259);
 C.b(1.912,1.619,.09,1.288,2.744,.161,dark);
 print(C,'便利店墙号',1.905,1.729,.19,1.188,1.202,dark,title('7','#c33327','Arial',.729),125,false);
 for(let [j,w]of strips.entries()){
    const A=faceShop(data,F,2,a,w,j,colors[j]),c=colors[j];
    occupied(A,w,c);
    const sign=(id,p)=>print(A,id,0,3.435,.516,w-.067,1.119,c,p,186);
    if(!j){
       sign('威锋',(g,W,H)=>{
         glyph(g,'世纪威锋',W*.321,64,W*.48,53,chalk,'SimHei');
         fill(g,'#eeebe2',W*.615,23,W*.343,75);disc(g,'#ac2834',W*.683,61,24);
         glyph(g,'手机维修',W*.249,149,W*.318,27,chalk);
         glyph(g,'中国移动 5G',W*.706,151,W*.413,37,chalk,'SimHei')
       });
       shutter(A,.263,.339,1.596,w-.813,2.531);diamond(A,.247,1.48,.398,.281);
       A.b(-w*.408,1.759,.38,.581,1.926,.118,chalk)
    }else if(j===1){
       sign('美利达横招',(g,W)=>{
          glyph(g,'MERIDA',W*.439,78,W*.6,63,chalk,'Arial');
          glyph(g,'美利达自行车',W*.44,146,W*.439,41,chalk,'SimHei');
          for(let k=0;k<2;k++){
             g.fillStyle=k?'#191e22':'#5cb938';g.beginPath();g.moveTo(.829*W,36+k*44);g.lineTo(.938*W,118);g.lineTo(.71*W,118);g.fill()
          }
       });
       A.b(0,2.873,.526,w-.116,.101,.789,iron);
       ac(A,w*.383,.689,.48,.994,false);
       for(let k=0;k<2;k++){
          const D=A.sub(w*.449-.478*k,.892);
          D.b(0,.644,0,.384,.817,.421,k?'#a33632':'#39694a');D.b(0,1.059,0,.428,.051,.472,iron)
       }
    }else if(j===2){
       sign('楷模',title('楷 模 造 型',foam,'SimHei',.59));
       A.b(0,2.797,.319,w*.864,.379,.527,'#271f24');
       for(let k of [-1,1]){
          A.b(k*w*.367,1.62,.47,.316,1.978,.073,chalk);
          for(let i=0;i<4;i++)A.b(k*w*.367,.954+i*.436,.514,.239,.275,.026,i%2?'#896253':'#766965')
       }
    }else{
       sign('爵士男发',lines(['爵 士',.28,.507,.393,.614,'#8e273c','SimHei'],['男发馆',.742,.581,.338,.318,'#a03552','SimHei']));
       for(let k=-1;k<=1;k++)A.b(.643+.679*k,1.616,.375,.059,2.44,.059,'#96242c');
       A.b(.639,2.786,.387,1.439,.138,.157,'#96242c');
       ac(A,1.626,.712,.518,.762,false)
    }
    a+=w
 }
 part(layers[1]);
 F.b(L*.5,4.328,.466,L,.302,.622,chalk);
 const E=F.sub(0,0,-PI/2);
 // The corner window nearest the seven-striped shop is a projecting
 // return window at each level. Keep the floor pitch of the apartment.
 E.b(-1.71,12.766,.208,2.719,16.967,.416,'#e7e1d6');
 for(let j=0;j<6;j++){
   const y=5.753+j*2.813;
   E.b(-1.703,y,.461,2.532,2.563,.516,chalk);
   windowBay(E,-1.702,y,.762,2.258,2.073,2,dark,false);
   E.b(-1.698,y-1.108,.664,2.749,.138,.566,chalk);
   E.b(-1.699,y+1.147,.573,2.638,.114,.563,chalk);
   windowBay(E.sub(-.475,.496,PI/2),0,y,.029,.469,2.072,1,iron,false)
 }
 E.b(-2.727,2.195,.144,5.533,4.096,.245,'#b1a99e');
 E.b(-2.714,4.241,.457,5.519,.394,.634,chalk);
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){
    E.b(-.465-i*.91,.582+j*.765,.292,.896,.752,.069,tone('#c2beb6',.965+.058*rng()))
 }
 E.b(-5.253,2.097,.401,.314,3.771,.404,'#b9b1a6');
 F.b(L-.061,2.437,.588,.706,.919,.227,'#2d4262');
 print(F,'车场标记',L-.061,2.478,.715,.671,.732,'#2d4262',title('P',foam,'Arial',.663),136,false);
 for(let i=0;i<6;i++){
    let x=L-(i+1.5)*L/9;
    F.b(x,13.053,.22,.318,17.223,.351,chalk);
    if(i===1||i===4)F.b(x,12.482,.315,2.366,16.013,.506,'#e8e3d8')
 }
 for(let i of [1,4])for(let j=0;j<6;j++){
    windowBay(F,L-(i+1.5)*L/9,5.718+2.787*j,.607,1.618,2.168,2,dark)
 }
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
    const h=5.787+j*2.814,cu=L-(i+.5)*L/9;
    F.b(cu,h-.993,.673,2.401,.127,.713,'#edebe4');
    if(i===0||i===2)ac(F,cu,h+1.32,.331,.665,false)
 }
 const end=F.sub(L,0,Math.atan2(v-apartment[4][1],apartment[4][0]-u)-F.a),ww=Math.hypot(apartment[4][0]-u,apartment[4][1]-v);
 end.b(ww/2,12.524,.336,ww-.193,17.962,.512,'#254455');
 for(let i=0;i<=5;i++)end.b(.274+(ww-.488)*i/5,12.601,.672,.085,18.141,.127,'#586876');
 for(let j=0;j<=6;j++)end.b(ww/2,4.017+2.82*j,.645,ww-.307,.116,.091,alloy)
}
// The view from inside the transverse lane looks south along the shop
// fronts. Photo 6 also shows a pale workshop wall, a poster pole, a white
// vehicle, a box truck, a silver car and stone bollards. Their relative
// offsets are estimated. Do not paint a person, number plate or phone.
function returnJunction(G){
 part('公寓北街回望七号楼');
 const F=G.sub(100.628,-1030.424,-.0093);
 const W=F.sub(0,0,-PI/2);
 // The shared gable and equipment recess are now built by westOfHotel.
 // Preserve the ground paving, downpipe and the two wires at this junction.
 W.disc(-4.987,4.592,.358,.074,.082,8.756,'#aea894',9);
 for(let i=0;i<4;i++)W.disc(-4.987,1.486+2.197*i,.358,.096,.098,.072,alloy,9);
 for(let i=0;i<2;i++)cable(G,[100.524,8.42+i*.153,-1032.41],[99.735,7.242+i*.152,-1008.812],1.584,.014,iron,21);
 W.b(-11.721,.218,.734,23.342,.123,1.522,'#c1bba9');
 W.paving(-11.706,.769,23.326,1.593,.282,'#cec5b3','石板',3.671);
 const P=G.sub(97.255,-1034.918,PI+.465);
 const blue='#2271aa';
 P.disc(0,2.946,0,.071,.093,5.608,blue,14);P.block(0,0,.202,.202);
 P.disc(0,.483,0,.151,.188,.644,'#296088',10);
 P.b(0,5.193,.173,1.373,.773,.085,'#f5f0dd');
 P.b(0,5.211,.221,1.315,.707,.026,'#1a5590');
 for(let j=0;j<2;j++)for(let k=0;k<5;k++)P.b(-.476+.239*k,5.421-j*.159,.24,.198,.112,.015,foam);
 P.b(0,5.035,.24,1.294,.241,.013,'#f5f0dc');
 P.b(0,2.847,.104,1.173,2.093,.076,'#d9e1df');
 print(P,'蓝杆出行牌',0,2.847,.151,1.149,2.064,'#dfe9e9',(g,w,h)=>{
    const b=g.createLinearGradient(0,0,0,h);
    b.addColorStop(0,'#198dca');b.addColorStop(.65,'#dce8e7');b.addColorStop(1,'#f0dbc1');
    fill(g,b,0,0,w,h);
    glyph(g,'打车券',.489*w,.119*h,.726*w,.073*h,'#f2f0e6');
    for(let k=0;k<4;k++)fill(g,'#b8deed',.094*w,(.206+.04*k)*h,(k===2?.454:.807)*w,.019*h);
    for(let i=0;i<2;i++)for(let j=0;j<3;j++)fill(g,'#34434e',(.142+i*.391)*w,(.434+.067*j)*h,.294*w,.022*h);
    for(let i=0;i<3;i++){
       g.beginPath();g.strokeStyle=['#e4a045','#80522c','#d69e63'][i];g.lineWidth=(.059-i*.018)*h;
       g.ellipse(w*.5,h*.864,(.463-i*.088)*w,(.064-i*.012)*h,-.069,0,2*PI);g.stroke()
    }
 },257,false);
 // Temporary parking leaves a clear pedestrian route down the centre.
 car(G.sub(93.511,-1038.413,-1.552),4.546,1.902,1.59,'#eeeae0',1);
 car(G.sub(85.114,-1035.755,.03),4.534,1.906,1.672,'#8e9398',1);
 const van=G.sub(94.911,-1021.436,PI*.5);
 car(van,4.899,1.936,2.098,'#e8e2d7',2);
 van.b(.657,1.793,0,3.794,2.207,2.093,'#d4d2c8');
 for(let v of [-1,1]){
    van.b(2.556,1.803,.51*v,.046,2.136,1.003,'#e0ddd2');
    van.b(2.596,1.73,.647*v,.052,1.923,.038,iron);
    van.b(2.587,1.818,.985*v,.061,2.162,.067,iron);
    van.b(.661,2.889,1.053*v,3.87,.062,.061,steel);
    for(let y of [.848,1.243,2.457])van.b(2.641,y,.904*v,.041,.078,.175,tin)
 }
 van.b(2.626,2.884,0,.044,.102,2.136,iron);
 van.b(2.629,.725,0,.054,.095,2.132,iron);
 van.b(2.598,1.811,0,.041,2.124,.046,iron);
 for(let i=0;i<2;i++){
   const x=88.497+3.596*i,z=-1034.56;
   G.paving(x,z,.61,.415,.154,graphite);
   for(let k=0;k<9;k++)G.paving(x+(k-4)*.067,z,.025,.389,.155,'#7a7c78')
 }
}
function parking(G,F,M){
 part(layers[3]);
 // Local pedestrian slab below the 150 mm kerb. The side lane joins the
 // original asphalt without projecting a solid floor into any doorway.
 // Follow the east-west connector to its mapped end. Separate it from
 // the coarser, pale context road visible below the edge of the asphalt.
 G.paving(64.527,-1044.847,63.047,30.588,.144,'#767576','沥青',4.816);
 const lane=G.sub(17.21,-1051.78,Math.atan2(-1.75,72.15));
 lane.paving(35.837,.051,71.674,8.28,.142,'#777675','沥青',4.837);
 G.poly([[34.19,-1059.71],[51.76,-1059.86],[52.19,-1040.7],[36.757,-1031.78],[19.79,-1048.62],[19.084,-1055.671]],.141,'#888681','沥青',4.42);
 G.paving(91.092,-1068.042,20.642,19.871,.145,'#757473','沥青',4.661);
 // Continue the existing mapped roads past the edge of the walkable
 // precinct. The surface narrows behind the parking lot and along B.
 G.poly([[80.019,-1077.925],[100.833,-1077.925],[97.621,-1081.678],[95.048,-1093.482],[94.972,-1119.711],[85.21,-1119.711],[84.033,-1081.152]],.1442,'#787979','沥青',4.869);
 G.poly([[95.982,-1031.472],[100.84,-1031.472],[100.904,-1054.021],[152.13,-1053.63],[151.863,-1062.24],[95.888,-1060.039]],.1447,'#888581','沥青',5.281);
 G.paving(98.76,-1042.182,3.984,23.56,.1454,'#7c7976','沥青',4.6);
 G.paving(90.203,-1029.731,11.771,6.544,.1445,'#747374','沥青',4.83);
 F.b(17.688,.192,.991,35.615,.171,2.031,'#bab2a2');
 F.paving(17.617,1.012,35.372,2.041,.283,'#ddd4bf','石板',3.983);
 M.b(9.086,.192,.957,21.949,.171,1.998,'#b0ac9f');
 M.paving(9.098,.963,21.976,1.983,.281,'#d4ccb8','石板',3.928);
 for(let i=0;i<20;i++)M.b(i+.21,.223,1.951,.014,.113,.043,'#8b857c');
 for(let i=0;i<35;i++)F.b(i+.337,.221,2.024,.017,.111,.029,'#777474');
 for(let [u,v] of [[33.417,2.963],[23.98,2.911],[17.823,2.976]]){
    F.paving(u,v,.57,.382,.153,'#272626');
    for(let i=0;i<8;i++)F.paving(u+(i-3.5)*.073,v,.027,.343,.157,'#666462');
    F.paving(u,v,.545,.033,.158,tin)
 }
 // Relative paints follow the seven vehicles in the photo. No number
 // plates or occupants. Keep an open path on the shop side of the kerb.
 const colors=['#e6e4dc','#323a43','#302726','#928c83','#c2c0b4','#29292e','#272b31'];
 for(let [i,col] of colors.entries()){
    const u=.304+i*2.465;
    const P=M.sub(u,5.093,PI/2+(i%2?.021:-.009));
    car(P,i===1||i===3?4.029:4.497,i===2?1.91:1.836,i===1?1.47:i===3?1.65:1.599,col,1);
    M.paving(u-1.209,5.143,.057,5.037,.155,'#c5af76');
    M.paving(u,7.633,2.412,.071,.155,'#c2ac64')
 }
 M.paving(.304+6.5*2.465,5.143,.054,5.037,.155,'#c5af76');
 // One covered two-wheeler by the last dark car in the end-wall view.
 parked(M,10.45,8.266,-1.266,1,.151,.877);
 apron(M,10.45,8.266,-1.266,.151,.877,2);
 for(let i=0;i<4;i++){
    const x=9.846+i*2.547;
    car(F.sub(x,4.458,PI/2+i*.027),4.368,1.836,1.593,i%2?'#c8c9c1':'#464548',1)
 }
 // Concrete balls across the small lane on the A-side of the junction.
 for(const x of [76.292,78.492,80.692,82.892,86.219,88.419,91.79,93.99,96.19,98.39]){
    const z=-1034.247;
    G.disc(x,.203,z,.239,.243,.11,'#999589',10);
    for(let i=0;i<8;i++){
       const a=i*PI/8,b=a+PI/8;
       const y=.478-.267*(Math.cos(a)+Math.cos(b))*.5;
       G.disc(x,y,z,Math.max(.009,.267*Math.sin(b)),Math.max(.009,.267*Math.sin(a)),.267*(Math.cos(a)-Math.cos(b)),tone('#b6b3ab',.813+.034*i),12)
    }
    G.block(x,z,.37,.37)
 }
}
export function courtyard(G,data,p,blocks,block){
 const [[x,z],[xx,zz],[u,v]]=p;
 const w=Math.hypot(xx-x,zz-z),d=Math.hypot(xx-u,zz-v),F=frame(x,z,Math.atan2(z-zz,xx-x),block),M=F.sub(w,0,PI/2);
 blocks.push({p,holes:[]});
 F.block(w*.5,-d*.5,w,d);
 M.block(15.786,-2.73,11.652,5.811);
 walls(G,p,data.street.rings.slice(6,8));
 endWall(F,M,w,d);
 part(layers[0]);
 F.b(w/2,2.121,-d/2,w,4.204,d,'#c1b9ac');
 M.b(14.379,2.063,-2.762,9.146,4.071,5.642,'#a9a79f');
 M.b(15.623,5.863,-2.13,8.491,.298,5.582,'#dfddd8');
 // Thin return, support rods and fascia seen over the B entrance.
 M.b(15.294,5.796,.794,8.24,.238,.313,chalk);
 for(let k=0;k<9;k++)M.b(11.421+.936*k,5.713,.297,.101,.167,1.239,'#c7c6c1');
 for(let u of [11.617,17.948]){
    M.link([u,5.702,.716],[u,4.408,.258],.058,'#c2a263',8)
 }
 for(let j of [11.562,17.921])M.b(j,4.964,.211,.237,1.751,.242,chalk);
 relief(M,'AB公寓',15.17,6.463,.451,4.063,.711,.089,{color:'#b63d50',side:'#843138',unlit:true});
 for(let i=0;i<11;i++)M.link([12.958+i*.423,5.967,.116],[12.958+i*.423,6.746,.208],.018,iron,5);
 for(let i=0;i<2;i++){
   M.link([13.235,6.244+i*.386,.219],[17.104,6.244+i*.386,.219],.019,iron,5)
 }
 westSigns(F,w,data);emptyCorner(F,M,data,w);entrance(M,data);
 aNorth(data.street.apartment,data);
 parking(G,F,M);returnJunction(G);
}
