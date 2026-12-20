import{AIRCRAFT,SORTIES,clamp}from'./config.js';
export function makeCareer(){return{sortie:1,aircraft:0,completed:[],refits:18,credits:460,seasonPoints:12,days:1,upgrades:{tank:0,armor:0,engine:0},mission:0,lastRecovery:''}}
export function missionFor(c){return SORTIES[c.sortie-1]||SORTIES.at(-1)}
export function refit(c,kind){if(c.refits<=0||c.credits<(kind==='engine'?90:kind==='armor'?65:45))return false;c.refits--;c.credits-=kind==='engine'?90:kind==='armor'?65:45;c.upgrades[kind]=(c.upgrades[kind]||0)+1;return true}
export function finishSortie(c,grade,damage=0){if(c.sortie>12)return;if(!c.completed.includes(c.sortie))c.completed.push(c.sortie);c.credits+=grade==='A'?140:grade==='B'?90:35;const repair=damage>55?2:damage>22?1:0;c.refits=Math.max(0,c.refits-repair);c.credits=Math.max(0,c.credits-(damage>55?90:damage>22?35:0));c.lastRecovery=repair?`RECOVERY: ${repair} REFIT${repair>1?'S':''} SPENT`:'RECOVERY: AIRFRAME READY';c.sortie=Math.min(13,c.sortie+1);c.mission=Math.min(12,c.mission+1)}
export function activeAircraft(c){return AIRCRAFT[c.aircraft%AIRCRAFT.length]}
export function seasonStats(c){return{done:c.completed.length,total:12,refits:c.refits,credits:c.credits,aircraft:AIRCRAFT}}
export function applyResult(s,c){s.fuel=clamp(s.fuel+18+c.upgrades.tank*5,0,100);s.damage=clamp(s.damage-22-c.upgrades.armor*4,0,100);s.heat=clamp(s.heat-35-c.upgrades.engine*5,0,100);return s}
export const REFIT_INFO={tank:{label:'TANK',key:'Y',cost:45,effect:'+10% sortie fuel'},armor:{label:'ARMOR',key:'T',cost:65,effect:'−4 damage on recovery'},engine:{label:'ENGINE',key:'R',cost:90,effect:'−5° heat on recovery'}};
