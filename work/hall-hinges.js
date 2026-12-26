// A leaf swings into the room as the viewer approaches, leaving the
// center line clear. The GLB itself retains the photographed closed pose.
// Values in metres. No dependence on the frame rate or travel direction.
const {hypot,cos,sin,min,max,PI}=Math;
export function leafAngle(name,x,z,angle,px,pz){
 const [,side,r]=name.split(':'),s=+side,w=+r;
 const t=1-min(1,max(0,(hypot(px-x+s*w*cos(angle),pz-z-s*w*sin(angle))-1.19)/1.28));
 return angle-s*PI/2*(t*t*(3-2*t))
}
