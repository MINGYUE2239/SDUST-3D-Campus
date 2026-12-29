// Recessed door sets, transoms, stair mouths and two-storey light boxes.
// Coordinates are local to each frontage. 'door' is a position in the
// glazed opening, never inferred from the centre of the sign above.
import {face,PI,tone} from './mesh.mjs';
import {fill,disc,print,lines,title,glyph,dash,bowls,menu} from './market-print.mjs';
import {ac,lampLine,graphite,tin,alloy,iron,foam,steel,cable,bottles,tray} from './market-props.mjs';
import {diamond} from './market-strip.mjs';
import {relief} from './market-letters.mjs';
export const jade='#0c7559',red='#bd1927',ruby='#93222c',gold='#d1a45c',chalk='#f7f2e5',sun='#e6a435',dark='#23242a',warm='#e5dcbb';
const glass='#26404a',wood='#aa783e';
export function lightbox(F,key,u,y,v,w,h,base,paint,res=181,lit=true){
 const d=Math.min(.236,Math.max(.084,v-.054));
 F.b(u,y,v-d*.5-.009,w,h,d,tone(base,.906));
 F.b(u,y-.5*h-.013,v-d*.4,w+.01,.023,d*.777,'#393637');
 for(let a of [-1,1])F.b(u+(w*.5-.016)*a,y,v-.018,.035,h,.046,tone(base,.872));
 if(paint)print(F,'灯牌/'+key,u,y,v,w-.046,h-.039,base,typeof paint==='string'?title(paint,chalk,'SimHei',.586):paint,res,lit)
}
function inner(F,w,y,h,n,shade,square){
 F.b(0,y+h/2,.015,w-.014,h,.086,shade);
 const step=w/n;
 for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*step;
    F.g(u,y+h/2,.088,step-.049,h-.08,.037,i%3?glass:'#334c53');
    F.b(u,y+h-.346,.155,step,.045,.061,square);
    F.b(u+step*.5-.029,y+h/2,.154,.053,h,.092,square);
    if(i%3===2)F.b(u,y+.288,.124,step-.054,.348,.026,tone(square,.7));
 }
 F.b(-w*.5+.021,y+h/2,.157,.057,h,.08,square);
 F.b(0,y+.09,.197,w,.05,.111,'#8c887b')
}
export function threshold(F,w,o={}){
 const {sill:b=.198,head=2.81,frame:c=iron,door=.5,wide=1.67,shade='#282c31',divider=null,
        leaf=c,strip,notice=true,festival=false,acrylic=false,light=true}=o;
 const h=head-b,H=h-.369;
 F.b(0,b-.065,.388,w-.005,.131,.737,'#938e83');
 F.b(0,b-.018,.716,w,.044,.129,'#c1bcb4');
 const wid=Math.min(w-.187,wide),mid=(door-.5)*(w-wid),L=w*.5+mid-wid*.5,R=w-L-wid;
 for(let [u,a] of [[-w*.5+L/2,L],[w*.5-R/2,R]]){
   if(a<.079)continue;
   const A=F.sub(u,0);
   inner(A,a,b,h,Math.max(1,Math.round(a/1.19)),shade,c);
   if(acrylic){
     A.b(0,b+.526,.16,a-.066,.818,.047,'#7fb1ac');
     for(let j=0;j<5;j++)A.b(0,b+.896-j*.055,.193,a-.075,.014,.013,'#bdc8bb')
   }
   if(divider)A.b(0,b+1.113,.195,a-.024,.067,.028,divider)
 }
 const D=F.sub(mid,0);
 D.b(0,b+h/2,.056,wid,h,.1,shade);
 D.g(0,head-.182,.156,wid-.086,.31,.039,glass);
 D.b(0,head-.352,.174,wid,.069,.134,c);
 for(let i of [-1,1]){
   const A=D.sub(i*wid*.25,.138);
   A.g(0,b+H*.5,.023,wid*.5-.079,H-.079,.033,i<0?'#314349':'#2c393d');
   for(let a of [-1,1]){
      A.b(a*(wid*.25-.026),b+H*.5,.067,.047,H,.067,leaf);
      A.b(0,b+H*.5+a*(H*.5-.037),.065,wid*.5-.017,.072,.08,leaf);
      A.b(i*(wid*.25-.028),b+H*.5+a*H*.36,.118,.055,.119,.038,alloy);
   }
   const ux=-i*(wid*.25-.131);
   A.b(ux,b+1.023,.148,.028,.676,.034,steel);
   for(let a of [-1,1])A.b(ux,b+1.025+.266*a,.09,.031,.049,.117,steel);
   if(festival)diamond(A,-.044*i,b+1.456,.104,Math.min(.302,wid*.173));
   else if(notice&&i>0){
      A.b(.087,b+1.57,.107,.228,.289,.012,chalk);
      for(let j=0;j<5;j++)A.b(.066,b+1.655-.039*j,.117,.137-.023*(j%2),.011,.012,j?iron:red)
   }
   if(strip)A.b(0,b+.881,.108,wid*.5-.047,.106,.022,strip);
   D.b(i*(wid*.5-.024),b+h*.5,.22,.068,h,.121,c);
 }
 F.b(0,head+.029,.21,w-.011,.087,.427,iron);
 if(light&&wid>1.19)lampLine(D,0,head-.042,.331,wid*.668,.052);
 if(o.mat)F.paving(mid,.499,wid-.143,.487,b+.017,o.mat)
}
function stack(F,u,y,k=.87){
 for(let j=0;j<2;j++){
   const h=y+j*k*.809;
   ac(F,u,h,.38,k,false);
   for(let a of [-1,1])F.b(u+.377*k*a,h-.34*k,.383,.043,.065,.529,tin)
 }
 cable(F,[u-.262,y-.28,.48],[u-.418,y+1.774,.184],.133,.019,'#b6ad9b')
}
export function passageDoor(F,w,c,floor=.198,top=2.827){
 const x=w*.446;
 F.b(0,(top+floor)*.5,.129,w-.062,top-floor,.214,'#18161c');
 for(let i=0;i<8;i++){
    const y=floor+.122*i,v=1.12-.107*i;
    F.b(0,y-.049,v,w-.155,.109,.133,tone('#713734',1-i*.065));
    F.b(0,y,v+.066,w-.157,.015,.015,tone('#d8ad85',1-i*.076))
 }
 for(let a of [-1,1]){
    F.b(a*(w*.5-.062),(top+floor)*.5,.584,.105,top-floor+.024,1.023,tone(c,.763));
    F.b(a*(w*.5-.062),(top+floor)*.5,1.1,.14,top-floor,.041,c);
    F.link([a*x,floor+.72,1.08],[a*x,floor+1.801,.29],.027,steel,7);
    for(let j of [0,3,6])F.b(a*x,floor+.461+j*.126,1.053-j*.108,.032,.816,.035,alloy)
 }
 F.b(0,top,.661,w,.157,1.06,c);
 lampLine(F,0,top-.104,.91,w*.593,.071);
 F.block(0,.672,w-.016,1.073)
}
function leftAndRight(F,w,f,fn){
 const u=w*f;fn(F.sub(-(w-u)/2,0),u,F.sub(u/2,0),w-u)
}
function foodBand(F,w,flavour,n=5,y=3.416,h=1.09){
 const a=(g,W,H)=>{
   fill(g,chalk,0,0,W,H);
   const width=W/n, pal=[['#8a3d28','#c24420','#cfa25a'],['#933522','#c9955a','#a76a2c'],['#472418','#c27c35','#ad1e12'],['#8a5526','#976e32','#ccb780']];
   for(let i=0;i<n;i++){
     g.save();g.translate(width*(i+.5),H*.47);g.scale(width/209,H/200);
     fill(g,'#5f3926',-101,-91,202,177);
     disc(g,'#e2dde6',2,2,106,79);disc(g,'#843822',2,4,93,69);
     for(let j=0;j<156;j++){
       const a=j*7.3+i+flavour*.939,r=80*Math.sqrt(j/156),x=Math.sin(a)*r,y=Math.cos(a)*r*.72;
       const c=j%13?pal[(flavour+i)%4][j%3]:'#6f963b';
       disc(g,c,x,y,7+(j%5),5+(j%3));disc(g,'#ffdd8844',x-2,y-3,5,2)
     }
     if((i+flavour)%3===0){
       for(let n=0;n<16;n++){
         g.beginPath();g.strokeStyle=n%5?'#fbc86e':'#efd082';g.lineWidth=3.5;
         g.moveTo(-66+n*6,43-n*.5);g.bezierCurveTo(-102+n*7,-54,50-n*5,-66,40+n*2,31);g.stroke()
       }
     }else if((i+flavour)%3===1){
       for(let k=-3;k<=3;k++){
         g.save();g.translate(k*17,-2+k*6);g.rotate(-.28);
         fill(g,'#d7b06e',-1,-61,2.7,125);
         for(let j=0;j<5;j++)fill(g,j%2?'#81321b':'#dc5f26',-7,-39+17*j,15,14);g.restore()
       }
     }else{disc(g,'#fff6da',-20,-17,36,27);disc(g,'#f99b2b',-18,-18,15)}
     g.restore();
   }
 };
 lightbox(F,'菜列'+flavour+'-'+n,0,y,.492,w-.035,h,foam,a,139,false)
}
function panelShelf(F,w,x=.2){
 const B=F.sub(x*w,.041),b=w*.456;
 B.b(0,1.301,.331,b,.273,.533,'#c3bcb0');
 for(let j=0;j<3;j++){
   B.b(0,1.392+j*.354,.322,b,.052,.499,steel);
   for(let i=0;i<4;i++)tray(B,(i-1.5)*b*.216,1.433+j*.354,.343,b*.195,.308,(j+i)%4)
 }
 // Narrow satin glass edges; the central span is a clear pane.
 for(const y of [1.469,1.795,2.129])B.g(0,y,.596,b-.067,.061,.016,'#a5bebc');
 for(let k=0;k<4;k++){
   const x=(k-1.5)*b*.216;
   B.b(x,1.695,.592,b*.127,.059,.034,k===2?'#e4ae52':'#f1e7c8');
   B.b(x,2.054,.59,b*.061,.064,.027,'#cd8543');
 }
 for(let a of [-1,1])B.b(a*(b/2-.039),1.73,.581,.046,.776,.046,steel);
 B.b(0,.909,.341,b-.098,.516,.487,'#e2ded3');
 B.b(0,1.014,.598,b-.101,.085,.036,'#528460')
}
function stool(F,x,z,c){
 for(let i of [-1,1])for(let k of [-1,1])F.link([x+i*.165,.54,z+.139*k],[x+i*.124,.895,z+k*.126],.015,c,6);
 F.b(x,.893,z,.303,.052,.309,c);
 F.b(x,.915,z,.123,.011,.039,'#8d5f31')
}
export const eastColours=['#e5a118','#c21f32','#ded6ba','#ac1724'];
export function eastEnd(F,w,i){
 const c=eastColours[i];
 const plate=(key,y,h,base,paint,v=.464,res=199)=>lightbox(F,key,0,y,v,w-.019,h,base,paint,res);
 const high=(key,art)=>plate(key,5.019,1.737,c,art,.322);
 const low=(key,base,art)=>plate(key,3.57,1.025,base,art,.488);
 const sill=.541,head=3.033;
 if(i===0){
   high('力加客',(g,W,H)=>{
      for(let a of [0,1])disc(g,a?c:'#492b22',W*.094,98,a?38:49);
      dash(g,'#492b22',6,[W*.047,106],[W*.098,87],[W*.14,103]);
      glyph(g,'力加客',W*.287,96,W*.227,51,'#4c2719','SimHei','bold',4);
      glyph(g,'LI JIA KE',W*.283,141,W*.137,13,'#552b20','Arial');
      fill(g,'#532e1b',W*.444,55,3,91);
      glyph(g,'辣子鸡盖面',W*.717,94,W*.461,46,'#482521','SimHei','bold',4)
   });
   low('云饺','#169157',title('袁记云饺',chalk,'STXingkai',.792,1.497));
   threshold(F,w,{sill,head,door:.146,wide:1.797,festival:true,leaf:steel,frame:alloy});
   panelShelf(F,w,.195);stack(F,w*.414,.895,.991);
   F.b(.394*w,2.237,.412,.451,.385,.119,'#cd8137');
   F.b(0,3.091,.457,w,.047,.347,'#db8037');
   F.paving(-w*.261,.594,1.544,.511,.559,ruby)
 }else if(i===1){
   high('塔斯汀',(g,W,H)=>{
      const x=W*.135;
      disc(g,chalk,x,104,61);disc(g,c,x,104,49);
      for(const a of [-1,1]){disc(g,chalk,x+a*31,72,18);disc(g,c,x+a*31,72,10)}
      dash(g,chalk,7,[x-28,123],[x-12,105],[x,117],[x+16,100],[x+29,121]);
      glyph(g,'塔斯汀',W*.514,101,W*.473,93,chalk,'SimHei','bold',5);
      fill(g,chalk,W*.793,47,3,107);
      glyph(g,'中国',W*.892,72,W*.147,42,chalk,'SimHei','bold',4);
      glyph(g,'汉堡',W*.892,131,W*.147,42,chalk,'SimHei','bold',4)
   });
   threshold(F,w,{sill,head:3.442,door:.546,wide:1.851,leaf:'#bf1826',frame:'#5c2630',divider:'#9d2c2b',mat:ruby});
   F.b(0,3.753,.381,w-.027,.729,.903,'#491923');
   F.b(0,3.422,.862,w-.023,.083,.11,red);
   for(let j=0;j<7;j++)lampLine(F,(j-3)*w*.132,3.417,.699,.085,.092);
   for(let a of [-1,1]){
      F.b(w*.484*a,1.956,.323,.163,2.871,.661,'#b01e22');
      F.b(a*.991,1.912,.157,.151,2.734,.171,red)
   }
   setPanel(F,'中国汉堡',.111,3.167,.354,1.916,.384,red,chalk);
   stool(F,-w*.33,.705,'#dbb445');stool(F,-w*.217,.691,'#e6af37')
 }else if(i===2){
   leftAndRight(F,w,.645,(A,a,B,b)=>{
     lightbox(A,'马氏',0,5.004,.346,a-.017,1.728,c,(g,W,H)=>{
       disc(g,'#bf8e6b',W*.098,86,W*.055,47);
       glyph(g,'马',W*.098,64,W*.071,29,red);glyph(g,'氏',W*.098,101,W*.071,31,red);
       glyph(g,'牛肉板面',W*.555,86,W*.746,56,'#9d632e','SimHei','bold',6);
       glyph(g,'请上二楼',W*.531,164,W*.327,18,'#ad3331');
       dash(g,red,7,[.802*W,162],[.935*W,162],[.935*W,119],[.914*W,132])
     });
     lightbox(A,'张亮',0,3.577,.476,a-.028,1.089,'#272728',lines(['张亮麻辣烫',.512,.414,.866,.431,chalk,'SimHei'],['ZHANGLIANG',.534,.762,.577,.127,chalk,'Arial']));
     threshold(A,a,{sill,head,wide:1.724,door:.378,frame:tin,leaf:'#ab7c4d',strip:'#bb4624'});
     stack(A,.5*a-.474,.905,.899);
     lightbox(B,'楼上宾馆',0,5.064,.32,b-.024,1.64,'#b32329',lines(['楼',.164,.304,.198,.284,'#ffdb61'],['上',.164,.674,.198,.284,'#ffdb61'],['宾馆',.626,.525,.662,.469,'#f8d054']));
     lightbox(B,'单县羊肉汤',0,3.622,.435,b-.019,1.21,'#e8b034',lines(['楼上宾馆',.5,.192,.878,.259,'#99291e'],['单县羊肉汤',.5,.603,.923,.273,'#9b2b20'],['板面  拌面  水饺  馄饨',.5,.883,.856,.094,'#872319']));
     threshold(B,b,{sill,head,door:.673,wide:1.62,frame:gold,leaf:'#cc621f',festival:true});
   })
 }else{
   high('芈阿姨',lines(['芈阿姨',.42,.594,.409,.373,'#ffd485','KaiTi'],['MIAYI',.726,.489,.141,.109,chalk,'Arial'],['麻辣烫  麻辣拌  炸串',.804,.695,.313,.126,'#f6d189']));
   leftAndRight(F,w,.604,(A,a,B,b)=>{
      lightbox(A,'东北招',0,3.568,.436,a-.016,1.083,'#bb1b26',lines(['东北老式',.5,.242,.641,.291],['麻辣烫炸串',.5,.707,.898,.377]));
      lightbox(B,'裤带面',0,3.562,.431,b-.019,1.088,'#a7121b',lines(['油泼面',.5,.253,.535,.341],['裤带面',.5,.703,.535,.337]));
      for(let [Q,q]of [[A,a],[B,b]])threshold(Q,q,{sill,head,door:.682,wide:1.534,frame:ruby,leaf:'#be1422',strip:red});
      panelShelf(A,a,-.201);
      for(const s of [-1,1])B.b(s*(b*.5-.106),1.831,.24,.178,2.619,.432,red);
   });
   for(let i=0;i<3;i++)F.b(0,.272+i*.131,1.831-.293*i,w-.084,.051,.027,i===1?'#426889':ruby)
 }
}
function setPanel(F,text,x,y,z,w,h,c,fg=chalk){
 print(F,'立牌条'+text,x,y,z,w,h,c,title(text,fg,'SimHei',.735),103,false)
}

// No. 9. These surveyed groups cover a frontage of about 61 m. A
// high board can span more than one narrow first-floor entrance.
export const nineColors=['#087567','#423534',red,'#f0a920','#e39027','#ecebe5','#2c2d33','#e09829','#1269ae','#7f3986','#ce653a','#bc1b26'];
const blue='#187dbc',ink='#211c1a';
function post(F,w,x,base,head=4.18,depth=.537){
 F.b(x,head*.5+.081,depth*.5,w,head-.137,depth,base);
 F.b(x,.243,depth*.5,w+.036,.146,depth+.036,tin)
}
function flag(F,x,y,wide,s){
 F.link([x,y-.599,.295],[x+wide*s,y+.61,.77],.015,steel,7);
 const a=[x+wide*s,y+.61,.77],b=[a[0]+.146*s,a[1]-.43,a[2]+.091];
 face([F.p(...a),F.p(...b),F.p(a[0]-.507*s,a[1]-.341,a[2]-.184)],'#cc1e2a')
}
export function nineDoors(F,w,k){
 const c=nineColors[k];
 const band=(name,col,paint,y=4.792,h=1.847,v=.612)=>lightbox(F,name,0,y,v,w-.048,h,col,paint,223);
 const bottom=(name,col,paint)=>lightbox(F,name,0,3.33,.472,w-.048,1.028,col,paint,147,false);
 const full=(skin,options={})=>threshold(F,w,{sill:.209,head:2.826,frame:skin,...options});
 F.b(0,4.249,.167,w-.031,2.988,.204,c);
 if(k===1){
   full(alloy,{wide:2.028,leaf:alloy,festival:true,mat:ruby});
   band('齐祺边框','#b7a691',null,4.788,2.081,.536);
   lightbox(F,'齐祺底框',0,4.806,.619,w-.514,1.628,'#382d2b',null);
   relief(F,'齐祺渔锅',0,4.854,.636,w*.81,.927,.092,{color:'#f1c06a',side:'#875327'});
   for(let j=-3;j<=3;j++)F.b(j*.681,6.039,.446,.027,.771,.042,iron);
   relief(F,'一个吃鱼的地方',.04,6.122,.492,w*.779,.458,.041,{font:'STXingkai',color:'#ca4750'});
   foodBand(F,w,3,5,3.323,1.013);
   for(let a of [-1,1]){post(F,.179,(w/2-.096)*a,'#c7bdac',5.831);flag(F,a*1.043,2.092,.333,a)}
 }else if(k===2){
   leftAndRight(F,w,.415,(A,a,B,b)=>{
     lightbox(A,'瑞鑫宾馆',0,4.398,.442,a-.024,1.671,'#dfa33e',(g,W)=>{
       for(let j=0;j<4;j++)glyph(g,'瑞鑫宾馆'[j],(.163+j*.222)*W,j%2?117:73,W*.213,56,'#a95237','STKaiti','bold',6)
     });
     threshold(A,a,{head:3.581,frame:'#b7192c',leaf:'#c72128',strip:'#3f86c1',wide:a*.847});
     lightbox(B,'香锅麻辣烫',0,4.673,.671,b-.017,2.137,'#bf1021',lines(['麻辣香锅',.51,.421,.92,.344,chalk,'SimHei'],['老式麻辣烫',.617,.773,.664,.184,'#f6c54a']));
     foodBand(B,b,1,3,3.238,.857);
     threshold(B,b,{head:2.827,frame:red,leaf:wood,wide:b*.624,mat:ruby})
   })
 }else if(k===3){
   band('零食舱',c,(g,W,H)=>{
     disc(g,'#fbf7e4',W*.093,87,56,39);
     dash(g,ink,6,[W*.032,114],[W*.09,146],[W*.151,116]);
     glyph(g,'零食舱',W*.521,98,W*.606,96,'#272125','SimHei');
     fill(g,'#262021',W*.846,92,.138*W,28);glyph(g,'SNACKJOY',W*.913,106,W*.128,17,'#f6ce72','Arial')
   });
   leftAndRight(F,w,.481,(A,a,B,b)=>{
      for(let [D,t]of [[A,a],[B,b]])threshold(D,t,{sill:.192,frame:alloy,head:2.831,door:.445,leaf:alloy,wide:1.671});
      lightbox(A,'鸡公煲',0,3.34,.559,a-.032,1.038,'#f4eddf',lines(['石锅鸡公煲',.506,.582,.906,.469,red,'SimHei']));
      lightbox(B,'研途考研',0,3.34,.557,b-.026,1.027,'#4b9ea9',lines(['研途考研',.5,.413,.867,.45]));
      B.b(.281*b,1.51,.208,.461,.296,.035,'#7fb542');
      A.b(-.38*a,1.412,.426,.474,1.487,.069,'#bc2124',-.157)
   });
 }else if(k===4){
   band('雅香居',c,(g,W,H)=>{
      fill(g,'#eee4cd',0,H-54,W,54);
      for(let cl of ['#704628','#f6edd8']){
         g.fillStyle=cl;g.beginPath();g.moveTo(-5,143);g.lineTo(W*.121,cl[1]==='7'?17:25);g.lineTo(W*.97,157);g.lineTo(W,211);g.lineTo(0,211);g.fill()
      }
      glyph(g,'雅香居',W*.379,132,W*.481,75,'#b57717','KaiTi','bold',5);
      glyph(g,'地锅鸡',W*.741,149,W*.236,33,'#b78617');
      disc(g,red,W*.634,51,37);glyph(g,'雅',W*.634,51,43,49,chalk,'KaiTi')
   });
   full(wood,{festival:true,wide:1.726,door:.5,leaf:wood});
   foodBand(F,w,0,5,3.338,1.038);
   ac(F,-w*.386,.571,.342,.97,false);
   F.b(w*.377,1.369,.248,.711,1.284,.089,'#efe7ce');
   print(F,'雅香居窗贴',w*.377,1.369,.303,.674,1.233,'#b3261c',menu,176,false);
 }else if(k===5){
   full(wood,{wide:1.786,door:.488,strip:'#36868e'});
   band('刀削面',c,(g,W)=>{
     disc(g,'#a8222e',W*.113,65,36,45);glyph(g,'刀',W*.11,66,32,38,chalk,'KaiTi');
     glyph(g,'刀削面',W*.567,59,W*.595,62,ink,'KaiTi');
     glyph(g,'特色烧烤',W*.521,143,W*.824,55,ink,'KaiTi')
   });foodBand(F,w,2,4,3.329,1.019)
 }else if(k===6){
   leftAndRight(F,w,.514,(A,a,B,b)=>{
      lightbox(A,'蓝鲨',0,4.768,.658,a-.021,1.812,'#282a2e',(g,W)=>{
        glyph(g,'蓝鲨',W*.349,57,W*.48,44,'#efb547','SimHei','bold',6);
        g.fillStyle='#34aece';g.beginPath();g.moveTo(W*.555,60);g.lineTo(W*.83,17);g.lineTo(W*.809,34);g.bezierCurveTo(W,37,W*.889,89,W*.726,99);g.lineTo(W*.751,73);g.fill();
        glyph(g,'网咖',W*.491,133,W*.81,77,chalk,'SimHei','bold',4)
      });
      lightbox(A,'蓝鲨楼梯',0,3.292,1.155,a-.033,1.124,'#1e272e',lines(['网咖',.351,.494,.6,.63],['上二楼',.824,.471,.281,.21]));
      passageDoor(A,a,graphite);
      lightbox(B,'宾馆黄檐',0,4.768,.493,b-.034,1.78,'#d69438',title('宾馆','#a34e40','KaiTi',.424));
      lightbox(B,'粉字客房',0,3.376,.513,b-.027,1.198,'#d9962d',title('客房','#fcc0a2','SimHei',.5));
      threshold(B,b,{sill:.19,head:2.778,frame:'#b82640',leaf:ruby,wide:b*.796});
   })
 }else if(k===7){
   band('鲜米线',c,title('鲜米线','#39261f','KaiTi',.548));
   full(iron,{door:.267,leaf:wood});
   bottom('米线窄楣','#cf7123',title('鲜 米 线','#772620','SimHei',.35));
   stack(F,w*.376,6.102,.845);stack(F,w*.362,.622,.924);
   for(let s of [-1,1])F.link([s*.678,5.732,.36],[s*.678,5.734,.766],.018,iron,6);
 }else if(k===8){
   leftAndRight(F,w,.658,(A,a,B,b)=>{
     lightbox(A,'君穆兰',0,4.766,.609,a-.028,1.786,blue,lines(['君穆兰',.536,.378,.728,.531],['原山科大北门兰州拉面  20年老店',.494,.846,.878,.135]));
     lightbox(A,'兰州牛肉面',0,3.338,.523,a-.027,1.019,'#1676bc',title('兰州牛肉面',chalk,'SimHei',.54));
     threshold(A,a,{sill:.202,head:2.817,leaf:wood,frame:gold,door:.447,mat:'#9c3d28'});
     lightbox(B,'二斗旋转',0,4.802,.74,b-.018,1.882,'#cc1f2d',(g,W)=>{
       glyph(g,'二斗自助',W*.5,48,W*.853,38);glyph(g,'旋转火锅',W*.5,106,W*.864,41);
       for(let j=0;j<5;j++){const x=W*(.106+.196*j);disc(g,'#ebc741',x,161,18);fill(g,'#60a759',x-14,172,28,9)}
     });
     lightbox(B,'二斗楼口',0,3.39,1.228,b-.018,1.264,'#b3151e',lines(['ER DOU',.5,.264,.448,.187,chalk,'Arial'],['二斗小火锅',.5,.649,.909,.305,'#ffcc6b']));
     passageDoor(B,b,'#ae1221');
   })
 }else if(k===9){
   full(ruby,{leaf:'#a21a35',frame:'#982040',wide:1.613,door:.501});
   band('紫盖饭',c,(g,W)=>{
     glyph(g,'东北人家',W*.321,31,W*.277,21,chalk,'KaiTi');
     glyph(g,'盖饭坊',W*.499,103,W*.828,89,'#f5dfed','KaiTi','bold',4);
     glyph(g,'盖饭坊',W*.499,103,W*.808,84,'#371c3b','KaiTi')
   });
   foodBand(F,w,2,5,3.337,1.043);
   setPanel(F,'家常菜',-w*.365,2.319,.259,.785,.257,c,chalk);
 }else if(k===10){
   band('红枫晴',c,title('红枫晴宾馆','#ffbd43','KaiTi',.414));
   lightbox(F,'宾馆客房',-.262,3.33,1.162,w-.569,1.08,'#e5c4a4',title('客房','#b42216','SimHei',.582));
   lightbox(F,'超市边字',w*.418,3.336,1.151,w*.157,1.088,'#322920',lines(['超',.5,.26,.728,.383,'#f9d548'],['市',.5,.722,.728,.381,'#f9d548']));
   passageDoor(F,w*.697,'#992735');
   for(let a of [-1,1])F.b(a*w*.428,1.45,.572,w*.15,2.656,1.127,'#9c2924')
 }else if(k===11){
   full(red,{leaf:red,frame:red,door:.609,mat:'#941b24'});
   band('小福牛板面',c,title('小福牛板面',chalk,'KaiTi',.518));
   foodBand(F,w,1,5,3.33,1.046);
   for(let a of [-1,1])post(F,.316,(w*.5-.166)*a,red,2.799,.437);
   F.b(-w*.319,1.741,.29,.883,.655,.051,'#dfc0a9');
   setPanel(F,'超市',-w*.319,1.734,.326,.873,.638,'#bf6151')
 }
 for(let a of [-1,1])F.b(a*(w*.5-.026),4.221,.268,.042,2.714,.167,iron);
 if([3,4,5,7,8].includes(k)){
   for(let j=-1;j<=1;j++){
     F.link([j*w*.341,5.681,.299],[j*w*.341,5.894,.889],.019,iron,6);
     F.b(j*w*.341,5.884,.894,.241,.127,.154,'#29292b')
   }
 }
}
