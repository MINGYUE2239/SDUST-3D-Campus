// 校新闻网《科大的冬天》 places the sculpture north of the chemistry
// building. In the ground panorama the grey ground floor, balcony, white
// roof rail and end window are behind its left side. Position estimated
// from that corner of J2. Avoid copying images or guessing the small print.
import {group,PI,face,sin,cos,texture,stoneFacet,finishCasting} from './mesh.mjs';
import {frame,sides,seeded,inscription,keepClear} from './site-kit.mjs';
const ivory='#e6e3d9',light='#eeebe1',fold='#d0cec3',slate='#a4a397';
const key='读书少女 · 花岗岩说明牌',soil='林下裸土与苔草';
function finishes(){
 texture(key,768,512,(g,w,h)=>{
   // Keep the title legible from a nearby standing position. The four
   // lines under the title denote spacing only, not an invented quotation.
   g.fillStyle='#502d35';g.fillRect(0,0,w,h);
   g.strokeStyle='#d5c9bc';g.lineWidth=4;
   g.beginPath();g.roundRect(34,28,700,451,23);g.stroke();
   g.font='bold 78px "STKaiti","KaiTi","Microsoft Yahei"';
   g.fillStyle='#fbf5ef';g.textAlign='center';g.fillText('读 书 少 女',384,130);
   g.fillStyle='#bbafa6';g.fillRect(68,174,630,3);
   for(let i=0;i<4;i++)g.fillRect(i===0?117:82,227+53*i,[556,591,591,324][i],6)
 });
 const R=seeded(35132);
 texture(soil,512,512,(g,w,h)=>{
   g.fillStyle='#8e765b';g.fillRect(0,0,w,h);
   const im=g.getImageData(0,0,w,h);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const k=4*(x+y*w);
      const d=.42*sin(2*PI*(3*x+y*5)/w)+.51*cos(2*PI*(4*y-2*x)/w)+.26*sin(2*PI*(7*x+13*y)/w);
      const u=23*(R()+R()-1)+7*d;
      im.data[k]+=u-23*Math.max(d,0);im.data[k+1]+=u+15*d;im.data[k+2]+=u-14*Math.max(d,0)
   }
   g.putImageData(im,0,0);
   for(let j=0;j<1608;j++){
     const x=512*R(),y=512*R(),s=R();
     for(let i=0;i<(s>.35?3:10);i++){
        g.fillStyle=s<.35?(R()>.63?'#a8aa5d':'#686c39'):R()>.6?'#70583b':'#b79d76';
        g.beginPath();g.ellipse(x+20*R(),y+11*R(),.71+R(),1.24+R()*2.618,R()*PI,0,PI*2);g.fill()
     }
   }
 })
}
function stone(F){
 const R=seeded(2509);
 const outline=[[-.626,.006,.419],[-.618,.634,.396],[-.568,.823,.338],[-.621,1.132,.322],
   [-.646,1.182,.305],[-.625,1.225,.299],[-.138,1.212,.313],[-.105,1.129,.303],[-.114,.836,.321],
   [.254,.86,.327],[.348,.766,.313],[.358,.223,.224],[.44,.009,.331]];
 let a=outline.map(([x,y,z])=>F.p(x,y,z)),b=outline.map(([x,y])=>F.p(x,y,-.226-.046*R()));
 for(let i=0;i<a.length;i++){
   const k=(i+1)%a.length;
   stoneFacet([b[i],b[k],a[k],a[i]],'#cbc8bd',[.79,.83,.967,.948])
 }
 // Use horizontal striations and changing sections for the slab and seat.
 // Avoid a fan between the upper and lower parts of the concave profile.
 for(const [p,s] of [[a,1],[b,-1]])for(const t of [[0,1,10,11],[0,11,12],[1,2,8,9],[1,9,10],[2,3,7,8],[3,4,5,6,7]]){
    const r=t.map(k=>p[k]);
    stoneFacet(s===1?r.reverse():r,'#d2cfc7',r.map(v=>.78+v[1]*.11+R()*.09))
 }
 for(let i=0;i<5;i++){
   const x=-.55+.018*R(),y=.869+i*.068;
   F.link([x-.032,y,.336-i*.004],[-.173-R()*.079,y+.047*R(),.327-i*.003],.009+R()*.008,i%3?fold:ivory,6,.005)
 }
}
function study(F,head,surround){
 group('J2 北园／读书少女石刻');
 stone(F);
 // Leaning forward over an open book, chin resting on one palm.
 const back=F.sub(.081,.097,-.488);
 surround(back,[[.816,.194,.194,.035],[.871,.214,.188,.037],[.99,.207,.167,.027],
   [1.081,.173,.141,.026,.014],[1.136,.157,.143,0,.024],[1.248,.17,.134,-.026,.034],
   [1.332,.181,.14,-.056,.064],[1.404,.176,.118,-.089,.083],[1.459,.106,.087,-.113,.091],
   [1.493,0,0,-.115,.088]],ivory,.029,30);
 surround(back,[[.867,.263,.246,.022,.128],[.88,.259,.236,.019,.122],[.949,.239,.204,.021,.072],
    [1.039,.204,.174,.026,.021],[1.071,.181,.147,.019,.013]],light,.027,33);
 surround(back,[[1.05,.184,.153,.017,.017],[1.072,.19,.155,.016,.016],
    [1.085,.168,.151,.014,.017]],fold,.01,24);
 for(let i=0;i<3;i++){
   const y=1.155+i*.058;
   back.link([.155-i*.017,y-.052,.043],[.057-i*.039,y,.158+i*.014],.017,light,9,.013)
 }
 const H=F.sub(-.184,.196,-1.15);
 // Tilt the entire carved face, including the hair, towards the book.
 const c=cos(.231),s=sin(.231),tilt=(x,y,z)=>[x,1.58+c*(y-1.58)-s*z,s*(y-1.58)+c*z];
 const T={p:(...v)=>H.p(...tilt(...v)),link:(a,b,...t)=>H.link(tilt(...a),tilt(...b),...t)};
 head(T,1.588,.022,3,1.084);
 surround(H,[[1.32,.047,.037,.029,-.166],[1.414,.062,.051,.032,-.214],[1.506,.054,.047,.015,-.21],
    [1.616,.065,.053,.008,-.163],[1.642,0,0,0,-.134]],fold,.052,16);
 const section=(x,y,z,rx,ry,rz,col=ivory)=>{
   surround(F,[[-1,.11],[-.72,.67],[-.05,1],[.69,.746],[1,0]].map(([h,r])=>[y+h*ry,rx*r,rz*r,x,z]),col,.009,15)
 };
 for(let k of sides){
   const x=.171+k*.099,z=k<0?.489:.452;
   const K=[x+.081,.829,z];
   F.link([x,.906,.169],K,.113,ivory,16,.091);
   section(...K,.093,.105,.089);
   surround(F,[[.101,.057,.074,x+.254,z+.138],[.184,.052,.061,x+.233,z+.134],
     [.419,.079,.092,x+.173,z+.102],[.584,.089,.095,x+.159,z+.067],[.714,.079,.085,x+.122,z+.047],
   [.85,.098,.101,x+.079,z-.011],[.886,.087,.101,x+.066,z-.022],[.928,0,0,x+.061,z-.058]],ivory,.003,19);
   section(x+.247,.102,z+.145,.073,.094,.106);
   section(x+.265,.057,z+.229,.082,.051,.108,fold)
 }
 for(let k of sides){
    const shoulder=k>0?[.05,1.389,.312]:[-.117,1.382,.024];
    const elbow=k>0?[-.179,1.276,.303]:[-.302,1.265,.02];
    const palm=k>0?[-.207,1.423,.238]:[-.519,1.254,.173];
    section(...shoulder,.092,.082,.084);
    F.link(shoulder,elbow,.084,ivory,14,.064);
    section(...elbow,.068,.067,.068);
    F.link(elbow,palm,.061,light,13,.043);
    section(...palm,.064,.024,.056);
    for(let j=0;j<4;j++){
      const [x,y,z]=palm;
      F.link([x+.011*j,y+.007,z-.034+.012*j],[x-.087+.009*j,y+(k<0?-.019:.007),z+.004+.012*j],.01,ivory,7,.009)
    }
    F.b(-.437+.097*k,1.251,.197,.203,.043,.245,ivory,k*.143);
    for(let i=0;i<3;i++)F.b(-.436+.098*k,1.244+i*.009,.197,.202,.003,.249,fold,k*.143);
    if(k<0)F.link([-.438,1.27,.081],[-.438,1.27,.321],.008,slate,7)
 }
 finishCasting();
 F.block(-.131,.181,1.302,.994)
}
function label(F){
 const P=F.sub(1.139,.86,-.393);
 group('J2 北园／倾斜说明牌');
 const red='#532632';
 for(let k of sides)P.b(.249*k,.304,0,.026,.604,.042,red);
 P.block(0,0,.554,.182);
 P.b(0,.454,-.004,.556,.238,.051,red);
 inscription(P,'山东科技大学',.032,.464,.025,.327,.058,'#ede4d5',false,'STKaiti');
 for(let j=0;j<20;j++){
    const at=a=>[-.17+cos(a)*.033,.462+sin(a)*.033,.026];
    P.link(at(j*PI/10),at((j+1)*PI/10),.004,'#e9e3dc',5)
 }
 const q=[[-.278,.57,.026],[.278,.57,.026],[.278,.846,-.171],[-.278,.846,-.171]];
 const a=q.map(p=>P.p(...p)),b=q.map(([x,y,z])=>P.p(x,y-.019,z-.019));
 face(a,'#ffffff',key,[[0,1],[1,1],[1,0],[0,0]]);
 face(b,red,null,null,true);
 for(let j=0;j<4;j++)face([a[j],a[(j+1)%4],b[(j+1)%4],b[j]],red);
 return P.xz(0,0)
}
function seating(W,x,z,a,wood){
 const S=W.sub(x,z,a);
 S.paving(0,0,2.482,1.074,.094,'#b3ada0','石板',4.86);
 if(wood){
   for(let t of [-.811,-.295,.295,.811]){
     for(let k of sides)S.b(t,.309,k*.183,.038,.468,.049,'#494742');
     S.b(t,.478,0,.062,.061,.442,'#4b4f49')
   }
   for(let j=-1;j<2;j++)S.b(0,.543,j*.167,1.964,.084,.155,'#945e40')
 }else{
   S.b(0,.314,0,1.473,.455,.41,'#9f9b8d');
   S.b(0,.557,0,1.567,.096,.448,'#b7b0a0');
   for(let j of sides)S.b(j*.583,.138,0,.212,.108,.441,'#848476')
 }
 S.block(0,0,wood?1.967:1.568,.443)
}
export function reading(data,block,head,surround){
 finishes();
 const W=frame(0,0,0,block),F=W.sub(-67.758,-221.446,2.198),R=seeded(4189);
 keepClear(data,[[-101.77,-220.61,84.265,19.723],[-111.16,-232.09,42.958,8.137]]);
 study(F,head,surround);
 data.readingGarden={position:[F.x,F.z],marker:label(F)};
 group('J2 北园／柳荫路与墨水河步道');
 const walks=[
   {kind:'J2 北园小径',p:[[-54.6,-217.051],[-62.057,-217.191],[-73.167,-217.387],[-96.051,-217.81],
     [-121.725,-218.054],[-135.397,-217.962],[-148.215,-211.124]],w:1.673},
   {kind:'J2 北园柳荫道',p:[[-54.448,-217.408],[-59.761,-218.034],[-60.643,-224.662],[-62.446,-227.371],[-65.478,-227.79],[-77.563,-228.414],[-92.482,-230.351],
     [-100.639,-235.768],[-115.86,-241.46],[-138.12,-249.29],[-150.85,-253.735],[-168.68,-261.199],
     [-182.408,-268.321],[-194.603,-274.921]],w:3.21}
 ];
 for(const [i,q] of walks.entries()){
   data.walks.push({...q,estimated:true});
   W.line(q.p,q.w+.159,.093+i*.006,'#ada492');
   W.line(q.p,q.w,.097+i*.006,'#cbc3b4','人行道 · 透水砖',2.33)
 }
 // Tree roots and sparse grass under the canopy. Keep all planting
 // outside both pedestrian centre lines and the passage to the sign.
 const belt=[[-60.182,-218.177],[-71.89,-218.441],[-92.078,-218.94],[-112.535,-220.983],
   [-103.523,-226.85],[-92.167,-228.482],[-77.806,-226.624],[-65.405,-226.083],[-60.247,-225.159]];
 W.poly(belt,.021,'#e2e0d5',soil,4.426);
 // Blend the exposed loam under the tree canopies into the grass,
 // allowing the eastern verge to close gradually towards the trunks.
 for(let j=0;j<belt.length;j++){
   const a=belt[j],b=belt[(j+1)%belt.length],c=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.298);
   for(let i=0;i<c;i++){
     const h=R()*.54+.059;
     W.instance('proto_bush'+(i%4),a[0]+(b[0]-a[0])*i/c,.018,a[1]+(b[1]-a[1])*i/c,h,R()*PI,.037+R()*.083)
   }
 }
 for(let i=0;i<623;i++){
   const x=-61.079-R()*32,z=-219.125-R()*6.174;
   const v=Math.hypot(x+65.349,z+223.56);
   if(v<1.361||R()>.9)continue;
   const r=.041+R()*.093,c=i%3===1?'#849640':i%3===2?'#78853f':'#627342';
   for(let j=0;j<4;j++){
     const a=j*1.631+i,o=[x,.028,z],t=[x+cos(a)*r,.03+R()*.068,z+sin(a)*r];
     face([o,[x+.04*sin(a),.029,z-.04*cos(a)],t],c,null,null,false,[.52,.58,1])
   }
 }
 for(let [u,v,k,h] of [[-1.003,-.147,.349,.794],[-.987,.263,.418,.463],[-.569,.602,.335,.361],[-.263,.681,.293,.269],
    [.323,.96,.314,.224],[.696,1.156,.263,.283],[-.986,-.47,.418,.916]]){
    F.instance('proto_bush0',u,.023,v,k,R()*6,h)
 }
 W.disc(-72.524,.078,-222.674,.626,.65,.124,'#b3b2a7',28);
 W.disc(-72.524,.145,-222.674,.496,.488,.016,'#666662',32);
 W.disc(-72.524,.154,-222.674,.447,.458,.011,'#99998f',32);
 for(let [u,v] of [[-63.038,-225.354],[-69.159,-225.889],[-76.478,-226.099],[-82.793,-226.534],[-89.41,-227.417],
   [-95.676,-228.524],[-102.338,-231.164],[-68.193,-230.094],[-75.447,-230.978],[-84.451,-231.847],[-90.593,-232.43]]){
    W.instance('proto_treeWillow',u,.031,v,.839+R()*.285,R()*6,1.08+R()*.281)
 }
 for(let j=0;j<9;j++){
   W.instance('proto_tree'+(9+j%3),-70.623-j*7.482,.034,-214.272+R()*.664,.692+.171*R(),R()*6,.872+R()*.257);
   if(j<6)W.instance('proto_bush0',-70.161-j*7.524,.04,-212.923,.873+R()*.117,3,1.036)
 }
 for(let j=0;j<8;j++){
   const q=-224.587-j*.521;
   W.instance('proto_bush1',-105.292-j*3.744,.019,q,1.745+R()*.417,R()*6,.796+R()*.481)
 }
 seating(W,-66.749,-225.626,-.037,false);
 seating(W,-72.538,-225.97,-.048,true);
 seating(W,-80.6,-226.362,-.162,false);
 seating(W,-86.948,-227.195,-.162,true);
 seating(W,-72.007,-230.757,-.118,false);
 for(let k of sides){
   const T=W.sub(-77.855+.212*k,-226.183,-.097);
   T.b(0,.51,0,.385,.958,.402,'#476350');
   T.b(0,.438,.217,.319,.708,.025,'#b5bab0');
   T.b(0,.904,.207,.303,.13,.021,'#373d38');
   T.b(0,1.042,0,.423,.064,.453,'#455646');
   T.block(0,0,.389,.412)
 }
 for(let j=0;j<7;j++)W.instance('proto_bush1',-65.3-j*.864,.057,-230.128,.879,R()*PI,.946);
 for(let j=0;j<7;j++)W.instance('proto_bush0',-62.857,.04,-219.264-j*.814,.749,R()*6,.614)
}
