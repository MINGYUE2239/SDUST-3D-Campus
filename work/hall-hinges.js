// A leaf swings into the room as the viewer approaches, leaving the
// center line clear. The GLB itself retains the photographed closed pose.
// Values in metres. No dependence on the frame rate or travel direction.
const {hypot,cos,sin,min,max,abs,PI}=Math;
export function leafAngle(name,x,z,angle,px,pz){
 const [,side,r]=name.split(':'),s=+side,w=+r;
 if(name.endsWith(':stall')){
    // Parked open for export. Only the approaching bay needs to open.
    const d=angle-PI/2,dx=px-x,dz=pz-z;
    const across=dx*cos(d)-dz*sin(d)-w/2;
    const along=dx*sin(d)+dz*cos(d);
    const k=max(0,min(1,(1.763-max(along,abs(across)*1.631))/.849));
    return d+k*k*(3-2*k)*PI/2
 }
 // Out in the centre of the north corridor all the frosted doors are
 // shut. Only approach within arm's reach of the handle to swing one.
 const near=name.endsWith(':seminar')||name.endsWith(':1')||name.endsWith(':0');
 const t=1-min(1,max(0,(hypot(px-x+s*w*cos(angle),pz-z-s*w*sin(angle))-(near?1.128:1.19))/(near?.594:1.28)));
 return angle-s*PI/2*(t*t*(3-2*t))
}
