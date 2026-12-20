// South terrace of the Library and Information Center. Local z = 0 at the
// tower, increasing towards the square. Heights are shared by GLB and viewer.
// The public project description locates floor 2 at +6 m. The flight lengths,
// riser count, intermediate landings and planter sizes are photo estimates.
export const arrival={
  floor:6, start:38, half:13.58, flights:3, count:12, tread:.31, landing:1.26,
  beds:[[38,40.65,17.41,5.34],[40.65,44.52,19.61,3.75],
        [44.52,48.06,21.67,2.15],[48.06,51.68,24.76,.62]]
};
const A=arrival;
export const apron=A.start+A.flights*A.count*A.tread+(A.flights-1)*A.landing;
export function approachLevel(distance,run,top,flights,landing){
  // Integrate a separate slope for each run. Remain level on both landings.
  const width=(run-landing*(flights-1))/flights;
  const length=width+landing;
  const n=Math.min(flights-1,Math.floor(distance/length));
  return (n+Math.min(1,(distance-n*length)/width))*top/flights;
}

export function libraryApproach(api,finishes){
  const box=api.box,glass=api.glass||box,rod=api.rod;
  const {floor,start,half,flights,count,tread,landing,beds}=arrival;
  const step=floor/(flights*count);
  const stone='#a7a39c',edge='#817e76',cap='#ded6ca',frame='#394347';
  function terrace(z0,z1,h,w,col){
    const z=(z0+z1)*.5,d=z1-z0;
    box(0,h/2,z,w,h,d,edge);
    finishes.tread(0,z,h+.006,w+.012,d+.006,col);
    for(let j=-7;j<=7;j++)box(j*1.724,h+.013,z,.017,.011,d,'#837e78');
    const n=Math.ceil(d/.89);
    for(let j=1;j<n;j++)box(0,h+.011,z0+j*d/n,w,.012,.017,'#817c76')
  }
  terrace(30.8,start,floor,28.184,'#c1beb9');
  box(0,floor+.022,32.762,17.29,.028,1.773,'#4a5051');
  for(let j=0;j<12;j++)box(0,floor+.039,31.976+j*.143,17.275,.009,.031,'#626563');
  let z=start;
  for(let p=0;p<flights;p++){
    for(let i=0;i<count;i++){
      const seq=p*count+i;
      const h=floor-seq*step,m=z+tread*.5;
      box(0,h*.5,m,half*2,h,tread,stone);
      finishes.tread(0,m,h+.006,half*2+.01,tread-.002,['#b4b2ad','#bcb9b8','#b8b5b0'][seq%3]);
      finishes.wall(0,h-step*.59,z+tread+.006,half*2+.01,step*.742,'#939496',true);
      box(0,h-.021,z+tread,half*2+.031,.046,.048,'#c9c6bf');
      box(0,h+.009,z+tread-.056,half*2+.005,.01,.019,'#6a6966');
      box(0,h-.046,z+tread+.014,half*2+.022,.014,.021,'#5e5c59');
      for(let j=-4;j<4;j++){
        const x=j*3.285+.569+(i%2)*1.259;
        box(x,h-.097,z+tread+.012,.017,.124,.013,'#6e6b65');
        box(x,h+.009,m,.014,.009,tread-.061,'#747270')
      }
      z+=tread;
    }
    if(p!==flights-1){
      terrace(z,z+landing,floor-(p+1)*step*count,2*half,'#b8b7b2');
      z+=landing;
    }
  }
  if(Math.abs(z-apron)>.0001||Math.abs(z-beds[3][1])>.0001)throw Error('South stair alignment');
  for(const s of [-1,1]){
    // Glazed first storey each side of the stairs. A pale projecting eyebrow
    // returns behind the top pair of planters. Keep the front door visible.
    box(s*22.38,2.58,34.39,16.936,5.16,5.93,'#585955');
    box(s*22.29,5.343,34.583,17.13,1.306,6.862,cap);
    finishes.tread(s*22.29,34.583,6.004,17.13,6.862,'#c2bcb0');
    for(let j=0;j<15;j++){
      const x=s*(14.312+j*1.121);
      glass(x,2.412,37.406,1.116,4.532,.128,j%5===2?'#406273':'#3c5865');
      box(x+s*.549,2.415,37.549,.07,4.543,.13,frame);
      box(x,4.219,37.564,1.137,.071,.118,frame);
      box(x,3.04,37.566,1.138,.095,.133,'#8da4a2');
      for(let k=0;k<2;k++)box(x+s*.504,5.03+k*.649,38.017,.016,.623,.024,'#a19e94')
    }
    for(let j=0;j<2;j++)box(s*22.28,4.902+j*.545,38.016,17.142,.018,.032,'#bdb7ad');
    box(s*22.32,.131,37.476,17.097,.262,.39,stone);
    box(s*22.27,4.731,37.91,17.192,.11,.396,'#918c86');
    for(let i=0;i<4;i++)box(s*(15.28+4.799*i),2.37,37.586,.417,4.735,.603,cap);
    for(let j=0;j<beds.length;j++){
      const [lo,hi,end,h]=beds[j],width=end-half,d=hi-lo;
      const x=s*(half+width/2),z=(lo+hi)/2;
      box(x,h/2,z,width,h,d,stone);
      box(x,h+.033,z,width+.083,.127,d+.068,cap);
      box(x,h+.097,z,width-.324,.083,d-.373,'#574e40');
      box(x,h+.159,z,width-.404,.076,d-.43,j===1?'#465b38':'#687743');
      const n=Math.ceil(width/1.17),m=Math.ceil(h/.58);
      for(let k=1;k<n;k++)
        box(s*(half+width*k/n),h*.5,hi+.012,.021,h-.09,.026,'#827c72');
      for(let k=1;k<m;k++){
        box(x,h*k/m,hi+.009,width,.015,.021,'#877f75');
        for(const u of [half,end])box(s*u,h*k/m,z,.024,.016,d,'#877f75');
      }
      // Arc over the top tier and clipped, irregular low hedges below.
      const sx=(width-.659)/n;
      for(let k=0;k<n;k++)for(let r=0;r<3;r++){
        const a=k*11+j*23+r*41;
        api.shrub?.((k+j*2+r)%3,s*(half+.33+(k+.5)*sx),h+.157,
          lo+.39+(d-.78)*(r+.5)/3,.78+.18*Math.sin(a),a*1.737,
          .398+.057*Math.sin(a*3.418)+.028*(j===1?3:1))
      }
      if(j===0||j===2){
        const tx=x+s*(j===0?.02:2.295);
        api.cyl?.(tx,h+.43,z,.087,.115,.76,'#644933',8);
        api.shrub?.(2,tx,h+.442,z,1.13,1.469*j,1.27);
      }
    }
    // Brushed edge protection, attached to the cheek walls.
    for(let p=0;p<flights;p++){
      const lo=start+p*(count*tread+landing),hi=lo+count*tread;
      const h=floor-p*count*step,k=h-count*step,u=s*(half-.068);
      for(let j=0;j<=3;j++){
        const t=j/3,v=lo+(hi-lo)*t,y=h+(k-h)*t;
        rod([u,y-.062,v],[u,y+.865,v],.024,'#777877',7);
      }
      rod([u,h+.876,lo],[u,k+.876,hi],.035,'#afafad',8);
      if(p<flights-1)rod([u,k+.876,hi],[u,k+.876,hi+landing],.035,'#afafad',8);
    }
  }
}
