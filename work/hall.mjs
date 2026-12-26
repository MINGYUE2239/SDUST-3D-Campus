import {drawPrints} from './hall-prints.mjs';
import {finishHall} from './hall-kit.mjs';
import {shell} from './hall-shell.mjs';
import {links} from './hall-links.mjs';
import {focalPoints} from './hall-focus.mjs';
import {levelOne,levelTwo,levelThree} from './hall-podium.mjs';
import {readingRooms} from './hall-reading.mjs';
export function makeHall(){
  drawPrints();shell();links();focalPoints();
  levelOne();levelTwo();levelThree();readingRooms();
  const plan=finishHall();
  plan.spots.sort((a,b)=>a.f-b.f);
  return plan
}
