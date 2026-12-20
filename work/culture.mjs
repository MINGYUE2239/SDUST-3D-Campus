// Small outdoor sculptures. These are geometric studies of the objects visible
// in the campus tour, preserving silhouette and setting rather than portraits.
import {PI,sin,cos,group,rock,face,stoneFacet,tone,texture,finishCasting} from './mesh.mjs';
import {reading} from './reading-garden.mjs';
import {frame,sides,marble,granite,clad,seeded,inscription,keepClear} from './site-kit.mjs';
import {shrubs,arc,bed,solid,white,concrete,steel,plaqueRock} from './streetscape.mjs';
const R=seeded(19561),ivory='#dedcd0',shade='#c0c1b6',silk='#d7d7cc',garnet='#864f47',pine='#566539';
function surround(F,rows,c,fold=0,n=18){
 let prev;
 for(let [y,w,d,x=0,z=0] of rows){
    let q=Array.from({length:n},(_,j)=>{
      let a=j*2*PI/n,t=1+fold*(sin(a*8+y*1.122)+.361*cos(a*3-y));
      return F.p(x+w*t*sin(a),y,z+d*t*cos(a));
    });
    if(prev)for(let i=0;i<n;i++){
     let j=(i+1)%n;
     if(w>0)face([prev[i],prev[j],q[j],q[i]],tone(c,.969+.04*R()));
     else face([prev[i],prev[j],q[j]],c)
    }
    prev=q
 }
}
// All carving coordinates are local to G. A turned sculpture and its
// small facial details must go through the same transform exactly once.
function head(G,y,off,style,k=1){
 const p=(x,t,z)=>[x*k,y+t*k,off+z*k];
 const stroke=(a,b,r,c=shade,t=r)=>G.link(p(...a),p(...b),k*r,c,9,k*t);
 const lathe=(rows,col,fold=0,n=24)=>surround(G,rows.map(([t,w,d,x=0,z=0])=>[y+k*t,w*k,d*k,x*k,off+z*k]),col,fold,n);
 const cut='#b4b5ae',lip='#c1c1b7';
 // Jaw, cheek and temple curves. The front ellipse flattens towards the
 // forehead then turns back just below the hairline.
 lathe([[-.239,.079,.072,0,-.022],[-.153,.072,.077,0,-.013],[-.126,.066,.069,0,.014],[-.104,.079,.088,0,.013],[-.064,.093,.098,0,.011],[-.027,.105,.109,0,.006],[.02,.109,.114,0,.001],[.054,.108,.113],[.105,.097,.101],[.137,.078,.082],[.156,0,0]],ivory,0,32);
 for(const s of sides){
   lathe([[-.064,.009,.01,s*.102,-.009],[-.041,.022,.024,s*.107,-.011],[.001,.027,.031,s*.109,-.009],[.023,.013,.017,s*.107,-.004],[.027,0,0,s*.104,0]],silk,0,13);
   const brow=style===3?.01:.027;
   stroke([s*.013,.008,.118],[s*.056,brow,.098],.011,silk,.013);
   stroke([s*.056,brow,.098],[s*.086,.014,.068],.012,silk,.005);
   stroke([s*.019,-.014,.117],[s*.043,-.012,.105],.004,cut);
   stroke([s*.043,-.012,.105],[s*.068,-.011,.089],.005,cut,.002);
   stroke([s*.019,-.023,.114],[s*.058,-.024,.098],.005,ivory);
   stroke([0,-.074,.112],[s*.031,-.078,.101],.006,lip,.002);
 }
 stroke([0,.024,.103],[0,-.04,.133],.009,ivory,.016);
 stroke([-.017,-.047,.116],[.017,-.047,.116],.012,silk);
 lathe([[.04,.114,.115,0,-.013],[.087,.119,.115,0,-.017],[.134,.097,.093,0,-.02],[.163,.059,.055,0,-.021],[.17,0,0,0,-.021]],silk,.018);
 if(style===3){
   lathe([[-.064,.086,.036,.008,-.077],[.023,.115,.094,.009,-.084],[.11,.079,.066,.019,-.099],[.143,0,0,.026,-.103]],shade,.026);
   for(let i=-3;i<=3;i++)stroke([i*.018,.129,-.076],[i*.034,.052,-.092],.006,ivory,.009);
   return
 }
 if(style===2){
   lathe([[.081,.119,.118],[.127,.124,.119],[.15,.1,.103],[.198,.103,.1],[.208,0,0]],silk,.009);
   for(const s of sides){
     for(let i=0;i<12;i++){
       const wing=t=>[s*(.088+.137*sin(t)),.057-.282*(1-cos(t))*.54,-.057-.032*sin(t)];
       stroke(wing(i*PI/12),wing((i+1)*PI/12),.019,shade)
     }
   }
 }else{
   lathe([[.139,.048,.042,0,-.032],[.167,.055,.048,0,-.032],[.188,.078,.07,0,-.033],[.23,.068,.056,0,-.033],[.241,0,0,0,-.035]],silk,.06);
   G.disc(0,y+.163*k,off-.032*k,.061*k,.064*k,.021*k,ivory,20)
 }
 if(style!==1){
   lathe([[-.306,.006,.007,0,.158],[-.256,.029,.025,0,.148],[-.19,.049,.039,0,.117],[-.131,.069,.053,0,.084],[-.084,.061,.052,0,.062]],silk,.052,20);
   for(let i=-3;i<=3;i++)stroke([i*.013,-.133,.129],[i*.007,-.245,.17],.004,shade,.002)
 }
 for(let s of sides)stroke([s*.007,-.062,.118],[s*.057,-.093,.085],.009,silk,.004)
}
function historical(F,style,name){
 let h=.714;
 F.b(0,.234,0,1.786,.267,1.431,garnet);
 F.b(0,.393,0,1.624,.085,1.289,'#694239');
 clad(F,0,.585,0,1.356,.315,1.05,marble);
 F.b(0,.748,0,1.462,.076,1.153,ivory);
 F.block(0,0,1.675,1.426);
 if(style===1)F.sign('裴 秀（224年－271年）',0,.581,.559,1.173,.139,'#93493e');
 else inscription(F,name,0,.59,.546,.692,.197,'#8f4d38',false,'STKaiti');
 for(let k of sides){
   rock(...F.p(k*.151,h+.082,.139),.122,.11,.207,shade,.071,1);
   F.link([k*.144,h+.113,0],[k*.13,h+.735,.021],.125,silk,10,.107);
 }
 const robes=style===1?'#d9d7cc':'#dcdad2';
 surround(F,[[.804,.551,.324],[1.065,.508,.312],[1.465,.42,.258],[1.891,.344,.214],[2.035,.294,.201],[2.292,.35,.218],[2.561,.384,.236],[2.69,.217,.156],[2.771,.118,.128],[2.808,0,0]],robes,.047,32);
 head(F,2.892,.024,style,1.346);
 surround(F,[[1.903,.343,.221],[1.986,.347,.22],[2.007,.329,.218]],shade,.012);
 for(let s of sides){
   const shoulder=[s*.343,2.49,.024],elbow=[s*.412,2.085,.195];
   const hand=style===1?[s*.37,2.34,.526]:s<0?[-.209,2.317,.405]:[-.015,2.093,.499];
   F.link(shoulder,elbow,.159,robes,15,.211);
   F.link(elbow,hand,.195,silk,18,.091);
   rock(...F.p(...shoulder),.161,.155,.162,ivory,.042,1);
   rock(...F.p(...elbow),.201,.185,.224,silk,.041,1);
   rock(...F.p(...hand),.098,.081,.078,ivory,.023,1);
   F.link([s*.203,2.682,.126],[-s*.088,2.239,.264],.031,ivory,7);
   F.link([s*.194,2.666,.131],[-s*.092,2.228,.27],.013,shade,6);
   const xx=s*.416;
   surround(F,[[1.467,.029,.045,xx,.186],[1.489,.086,.123,xx,.183],[1.566,.146,.172,xx,.204],[1.867,.179,.201,xx,.215],[2.136,.179,.221,xx,.266],[2.312,.121,.147,xx,.351],[2.36,0,0,xx,.356]],silk,.043,26);
   for(let j=0;j<4;j++){
     let x=hand[0]+s*(j*.019-.021);
     F.link([x,hand[1]+.037,hand[2]+.029],[x-s*.036,hand[1]-.051,hand[2]+.069],.014,ivory,9,.012)
   }
   for(let i=0;i<3;i++){
     let x=s*(.366+.051*i);
     F.link([x,1.572,.349],[x,2.052,.423],.017,ivory,7,.013);
     F.link([x,2.052,.423],[s*(.359+.038*i),2.235,.467],.013,ivory,7,.009)
   }
   F.link([s*.238,1.967,.191],[s*.35,.866,.276],.018,silk,8,.031);
   for(let j=0;j<2;j++){
      let x0=s*(.246+.08*j);
      F.link([x0,.841,.249],[x0,.925,.313],.034,ivory,7,.021)
   }
 }
 if(style===1){
   // The dedication photo shows a broad horizontal roll supported with
   // both hands. Its central inscription is too small to transcribe.
   F.b(0,2.357,.47,.856,.319,.093,'#ddd8ca');
   for(const s of sides){
     F.link([s*.426,2.184,.47],[s*.426,2.53,.47],.037,ivory,13);
     F.b(0,2.357+s*.151,.517,.831,.016,.017,ivory)
   }
   for(let j=0;j<4;j++)F.b(0,2.435-j*.05,.52,.036,.026,.008,'#a99485');
 }else{
   F.b(0,2.022,.424,.308,.107,.224,shade,-.204);
   F.link([-.224,2.374,.416],[-.025,2.074,.458],.033,ivory,10);
   for(let s of sides)F.link([s*.013,2.091,.537],[.246,1.915+s*.033,.462],.021,ivory,9)
 }
}
function confucius(data,block){
 group('励志坊／孔子像与树篱');
 let F=frame(269.831,-404.341,.122,block);
 keepClear(data,[[270.092,-403.018,12.589,11.793]]);
 F.paving(0,1.346,6.019,7.14,.119,'#e2ded4','石板',4);
 F.b(0,.214,0,1.472,.184,1.313,garnet);
 F.b(0,.31,0,1.381,.076,1.231,'#663e36');
 clad(F,0,.944,0,1.075,1.22,.991,marble);
 F.b(0,1.615,0,1.142,.148,1.017,ivory);
 F.block(0,0,1.449,1.295);
 // A bust seen in front of the stone arch. The fine inscription is not legible.
 surround(F,[[1.658,.308,.24],[1.833,.389,.241],[1.989,.339,.226],[2.064,.214,.174],[2.082,0,0]],ivory,.036,25);
 head(F,2.276,.041,0,1.485);
 for(let s of sides){
   F.link([.208*s,2.046,.111],[-.137*s,1.705,.22],.035,shade,7);
   shrubs(F,[[s*.682,-2.448],[s*3.141,-2.448],[s*3.141,3.082]],.812,'proto_bush2',.073,.779);
   F.instance('proto_treePlane'+(s>0?1:0),s*4.151,.075,2.074,.778,R()*5,1.127)
 }
}

function surveyGarden(data,block){
 group('J6／裴秀与郭守敬像');
 keepClear(data,[[-172.106,-155.205,36.63,102.32]]);
 const F=frame(-172.1,-159,.004,block);
 const brick='#bd8872';
 for(let k of sides){
   let S=F.sub(.25,24.023*k,k===1?PI:0);
   S.disc(0,.104,1.513,4.321,4.321,.052,'#bb8d79',28);
   S.paving(0,1.147,5.916,6.213,.139,'#cd9178','石板',4.723);
   historical(S,k===1?1:2,k===1?'裴秀':'郭守敬');
   shrubs(S,[[-4.11,.094],[-3.827,-2.093],[-2.671,-3.652],[2.677,-3.651],[3.839,-2.011],[4.152,.281]],.767,'proto_bush2',.081);
   for(let j of sides){
     S.instance('proto_treePlane'+(j>0?0:1),j*4.925,.082,-2.445,.862,R()*6,1.032);
     S.instance('proto_tree10',j*6.162,.083,1.191,.757,R()*5);
   }
   S.line([[0,4.747],[0,8.37],[k*4.15,11.497],[k*7.382,16.08],[k*7.865,24.286]],2.517,.132,brick,'石板',4);
   S.line([[4.086*k,1.473],[9.227*k,2.723],[14.21*k,1.331],[17.919*k,1.331]],2.112,.138,'#c08774','石板',4);
   for(let i=0;i<6;i++){
     let x=1.71+i*7.39;
     if(i)S.instance('proto_tree'+(7+i)%11,-11.48,.067,23.542-x,.863+R()*.29,R()*6,1.126);
     if(i<4)S.instance('proto_tree'+(i+2),7.711,.072,-7.476+i*6.322,.992,R()*6)
   }
 }
 F.line([[-15.49,-49],[-15.49,55.23]],2.067,.124,'#cc896b','石板',4.573);
 for(let i=-6;i<=7;i++){
   let z=i*7.54;
   if(i)F.instance('proto_tree'+(9+(i+6)%3),-17.369,.08,z,.942+R()*.243,R()*6,1.179);
   if(i%3===1)F.instance('proto_bench',-13.856,.124,z-1.274,.949,-PI/2);
 }
 for(let x of [-9.951,10.773])for(let i=-3;i<=3;i++)F.instance('proto_bush'+(i+3)%4,x+.55*R(),.078,i*9.721,1.795,R()*6,1.19);
 // Equatorial dial in a garden of clipped border hedges. The gnomon and
 // annulus share the same inclined plane as the engraved hour divisions.
 group('J6／日晷与经纬仪景观');
 keepClear(data,[[-226.54,-214.535,46.01,22.728]]);
 const S=frame(-218.009,-212.195,PI/2,block);
 S.paving(0,.432,11.749,30.497,.124,'#c0826a','石板',5.168);
 S.paving(5.989,-3.533,9.317,34.697,.11,'#cac3b9','石板',6);
 S.b(0,.21,0,1.453,.152,1.388,shade);
 S.b(0,.379,0,1.134,.227,1.125,ivory);
 S.b(0,.671,0,1.015,.477,.966,silk);
 S.b(0,.937,0,1.356,.141,1.28,ivory);
 S.block(0,0,1.488,1.42);
 const tilt=.626,c=cos(tilt),s=sin(tilt),p=(x,t,z)=>[x,1.598+c*t+s*z,-s*t+c*z];
 const spot=(a,r,z)=>p(r*sin(a),r*cos(a),z);
 S.link(p(0,0,-.084),p(0,0,.088),.593,ivory,56);
 for(let i=0;i<72;i++){
   let j=i*PI/36,l=spot(j,.592,.095),r=spot(j+PI/36,.592,.095);
   face([S.p(...p(0,0,.095)),S.p(...l),S.p(...r)],ivory,null,null,true);
   S.link(spot(j,i%6===0?.384:i%3===0?.443:.481,.103),spot(j,.554,.103),i%6?.007:.012,steel,5);
   S.link(spot(j,.559,.103),spot(j+PI/36,.559,.103),.008,steel,5)
 }
 S.link(p(0,0,-.304),p(0,0,.792),.021,steel,8,.009);
 let globe=S.sub(-2.816,-8.681);
 globe.b(0,.277,0,2.774,.312,2.369,'#5c3c32');
 globe.b(0,.668,0,2.06,.54,1.854,garnet);
 globe.b(0,2.197,0,1.37,3.118,1.259,'#78473e');
 globe.block(0,0,2.149,2.124);
 globe.b(0,3.801,0,1.68,.25,1.61,garnet);
 rock(...globe.p(0,4.686,0),.878,.878,.878,'#3c7c95',.006,2);
 for(let j=0;j<6;j++)for(let i=0;i<24;i++){
   let t=j*PI/6,p=a=>[cos(a)*cos(t)*.887,4.686+sin(a)*.887,cos(a)*sin(t)*.887];
   globe.link(p(i*PI/12),p((i+1)*PI/12),.013,shade,4)
 }
 for(let x=0;x<7;x++)for(let z=0;z<27;z++)S.instance('proto_winePom',-5.61+.593*x,.103,-4.235+z*.623,.746,2.28*R(),.78);
 for(let x of [5.886,-6.824])for(let i=0;i<5;i++)S.instance('proto_tree'+(i+3),x,.108,-13.017+i*6.027,.893,R()*5,.994)
}
function landmarkStones(data,block){
 group('若水园／山高水长景观石');
 const F=frame(608.736,-392.645,.177,block);
 keepClear(data,[[608.524,-391.711,9.642,10.29]]);
 plaqueRock(F,0,0,'山高水长',3.262,1.434,.962,'#97816a','#a62e21',0,.061);
 inscription(F,'庆贺山东科技大学建校七十周年',-.097,1.039,.511,1.902,.119,'#a62a22',false,'STKaiti');
 F.paving(0,1.882,5.93,2.009,.102,'#c8bdb0','石板',5.145);
 shrubs(F,[[-3.673,.9],[-2.484,-.74],[2.716,-.714],[3.928,.924]],.691,'proto_bush0',.084);
 // Short, squared monolith and kiosk seen in a separate view in the tour.
 // There is insufficient evidence to infer an inscription on this face.
 group('教学区／叠阶景石');
 const A=frame(-167.73,-226.76,-.34,block);
 keepClear(data,[[-165.623,-223.952,21.759,12.874]]);
 for(let j=0;j<3;j++)A.b(0,.131+.163*j,0,6.841-.749*j,.186,5.723-.78*j,j===2?'#c5bbae':'#a29688');
 (data.platforms??=[]).push([A.x,A.z,5.332,4.061,.549,.839,A.a]);
 A.block(0,0,1.775,1.223);
 const stone='#d0bfa6',shape=[[-.923,.526],[-1.041,1.155],[-.969,2.472],[-.745,2.963],[-.29,3.154],[.492,3.084],[.886,2.641],[1.016,1.423],[.881,.542]];
 let fm=shape.map(([x,y])=>A.p(x,y,.496+R()*.074)),bg=shape.map(([x,y])=>A.p(x*.917,y,-.413-R()*.108));
 for(let i=0;i<shape.length;i++){
   let j=(i+1)%shape.length;
   stoneFacet([fm[i],fm[j],bg[j],bg[i]],stone,[.92,1,.86,.97]);
   stoneFacet([fm[j],fm[i],A.p(0,1.672,.604)],stone,[.91,.94,1]);
   stoneFacet([bg[i],bg[j],A.p(0,1.626,-.561)],stone,[.83,.93,.88]);
 }
 let G=A.sub(6.84,.186,-.87);
 G.block(0,0,1.437,1.339);
 G.b(0,1.317,0,1.286,2.571,1.246,'#656f75');
 G.b(0,2.663,0,1.504,.18,1.455,'#505d63');
 G.b(0,1.382,.649,1.083,1.973,.09,'#c8cbbe');
 G.b(0,1.915,.703,.508,.315,.021,'#57707a');
 G.paving(0,0,1.916,1.92,.105,concrete,'石板');
 for(let s of sides)A.instance('proto_treePlane1',s*4.252,.072,-.461,1.099,R()*5);
 A.paving(0,4.674,7.945,3.949,.119,concrete,'石板',4.64)
}
export function culture(data,block){
 confucius(data,block);finishCasting('励志坊／孔子像与树篱');
 reading(data,block,head,surround);
 surveyGarden(data,block);finishCasting('J6／裴秀与郭守敬像');
 landmarkStones(data,block)
}
