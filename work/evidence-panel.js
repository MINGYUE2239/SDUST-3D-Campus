import {general,evidence} from './evidence.js';
import {views} from './airspace.js';

export function showEvidence(data,position,selected,flight,mode){
 const get=id=>document.getElementById(id);
 const pick=get('refPick');
 if(!pick.length){
    pick.add(new Option('青岛校区全景','-1'));
    for(let i=0;i<data.places.length;i++){
       const q=data.places[i];
       pick.add(new Option(q.name+(q.estimated?' · 估位':''),String(i)));
    }
 }
 function fill(){
   const i=Number(pick.value),q=data.places[i];
   const {seen,inferred,refs}=q?evidence(q,i):general;
   get('refSeen').textContent=seen;
   get('refGap').textContent=inferred;
   const refsBox=get('refLinks');
   refsBox.replaceChildren();
   for(const [text,url] of refs){
     const a=document.createElement('a');a.textContent=text;a.href=url;
     a.target='_blank';a.rel='noopener noreferrer';refsBox.append(a)
   }
 }
 let id=-1;
 if(mode==='fly'){
    if(flight>=0&&flight!==1)id=views[flight].place
 }else if(data.places[selected])id=selected;
 else if(selected===501||selected===502)id=3;
 else{
   let closest=89;
   for(let [i,q] of data.places.entries()){
     const r=Math.hypot(position.x-q.x,position.z-q.z);
     if(r<closest){closest=r;id=i}
   }
 }
 pick.value=String(id);pick.onchange=fill;fill();
 get('helpSheet').scrollTop=0;
 get('helpSheet').querySelector('.bodycopy').scrollTop=0;
}
