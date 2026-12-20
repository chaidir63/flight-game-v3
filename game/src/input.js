import{CHOICE_BUTTONS}from'./config.js';
import{resolveEvent}from'./flight-model.js';
export function attachInput(canvas,state,career,scene){
 const keys=new Set(),actions={throttle:0,bank:0,pitch:0};
 const choose=choice=>{if(state.mode==='decision'){resolveEvent(state,choice,career);return}state.push=choice==='push'};
 const down=e=>{keys.add(e.code);if(['ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();if(e.code==='Space')choose('push');if(e.code==='KeyF')state.flaps=!state.flaps;if(e.code==='KeyG')state.gear=!state.gear};
 const up=e=>keys.delete(e.code);window.addEventListener('keydown',down);window.addEventListener('keyup',up);
 const update=()=>{actions.throttle=(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0);actions.bank=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0);actions.pitch=(keys.has('ArrowUp')?1:0)-(keys.has('ArrowDown')?1:0)};
 canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*720/r.height;if(state.mode==='decision'){choose(x<600?'divert':'push');return}if(['cover','storm','play'].includes(scene)){for(const [choice,box]of Object.entries(CHOICE_BUTTONS)){if(x>=box.x&&x<=box.x+box.w&&y>=box.y&&y<=box.y+box.h){choose(choice);break}}}if(state.mode==='landed')state.mode='result'});
 return{actions,update,dispose(){window.removeEventListener('keydown',down);window.removeEventListener('keyup',up)}}
}
