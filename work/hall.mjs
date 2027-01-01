import {galleryArt} from './hall-exhibits.mjs';
import {drawPrints} from './hall-prints.mjs';
import {finishHall} from './hall-kit.mjs';
import {shell} from './hall-shell.mjs';
import {links} from './hall-links.mjs';
import {focalPoints} from './hall-focus.mjs';
import {levelOne,levelTwo,levelThree} from './hall-podium.mjs';
import {readingRooms} from './hall-reading.mjs';
import {visitorStops} from './hall-services.mjs';
export function makeHall(){
  drawPrints();galleryArt();shell();links();focalPoints();
  levelOne();levelTwo();levelThree();readingRooms();
  const plan=finishHall();visitorStops(plan);
  const second=['main','atrium','lightwell','stairs','brain','share','micro','studio','books','cinema','window',
    'r203','r204','r206','r207','r209','r210'];
  plan.spots.sort((a,b)=>a.f-b.f||(a.f===2?second.indexOf(a.id)-second.indexOf(b.id):0));
  return plan
}
