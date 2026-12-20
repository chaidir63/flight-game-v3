import{AIRCRAFT,SORTIES,clamp}from'./config.js';
export function makeCareer(){return{sortie:1,aircraft:0,completed:[],refits:18,credits:460,mission:0}}
export function missionFor(c){return SORTIES[(c.sortie-1)%SORTIES.length]}
export function refit(c,kind){if(c.refits<=0)return false;c.refits--;c.credits-=kind==='engine'?90:kind==='wing'?65:45;return true}
export function finishSortie(c,grade){if(!c.completed.includes(c.sortie))c.completed.push(c.sortie);c.credits+=grade==='A'?140:grade==='B'?90:35;c.sortie=Math.min(12,c.sortie+1);c.mission=(c.mission+1)%SORTIES.length}
export function activeAircraft(c){return AIRCRAFT[c.aircraft%AIRCRAFT.length]}
export function seasonStats(c){return{done:c.completed.length,total:12,refits:c.refits,credits:c.credits,aircraft:AIRCRAFT}}
export function applyResult(s,c){s.fuel=clamp(s.fuel+18,0,100);s.damage=clamp(s.damage-22,0,100);s.heat=clamp(s.heat-35,0,100);return s}
