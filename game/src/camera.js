import{clamp}from'./config.js';

// The chase camera follows the pilot's intent with a little inertia. World motion is
// kept separate from the cockpit and HUD so the instruments stay readable.
export function makeCamera(flight,active=true){
  const lookAhead=lookAheadForSpeed(flight.spd);
  return{
    active,
    x:active?cameraXForFlight(flight,lookAhead):0,
    y:active?cameraYForFlight(flight,lookAhead):0,
    lookAhead,
    bankLag:flight.bank,
    shakeX:0,
    shakeY:0,
    shake:0
  };
}

export function lookAheadForSpeed(airspeed){
  return 2+clamp(airspeed/145,0,1)*6;
}

export function cameraXForFlight(flight,lookAhead=lookAheadForSpeed(flight.spd)){
  return clamp(-flight.bank*.34+lookAhead, -7, 7);
}

export function cameraYForFlight(flight,lookAhead=lookAheadForSpeed(flight.spd)){
  return clamp(-flight.pitch*.24-lookAhead*.08,-4,4);
}

export function updateCamera(camera,flight,dt,scene,timeMs=0){
  if(!camera.active){
    camera.x=0;camera.y=0;camera.lookAhead=lookAheadForSpeed(flight.spd);camera.bankLag=flight.bank;camera.shake=0;camera.shakeX=0;camera.shakeY=0;return camera;
  }
  const t=Math.min(.05,Math.max(0,dt));
  const lookAhead=lookAheadForSpeed(flight.spd);
  const targetX=cameraXForFlight(flight,lookAhead);
  const targetY=cameraYForFlight(flight,lookAhead);
  camera.lookAhead+=(lookAhead-camera.lookAhead)*(1-Math.exp(-t*4.5));
  camera.x+=(targetX-camera.x)*(1-Math.exp(-t*5.5));
  camera.y+=(targetY-camera.y)*(1-Math.exp(-t*5.5));
  camera.bankLag+=(flight.bank-camera.bankLag)*(1-Math.exp(-t*3.2));
  const touchdown=flight.mode==='landed';
  const storm=scene.shot==='storm'||(scene.weather?.front||0)>.75;
  camera.shake=touchdown?1.8:storm?1.15:0;
  camera.shakeX=camera.shake*(Math.sin(timeMs*.031)+Math.sin(timeMs*.071)*.45);
  camera.shakeY=camera.shake*(Math.cos(timeMs*.037)+Math.sin(timeMs*.053)*.35);
  return camera;
}

export function applyCameraTransform(ctx,camera,width,height){
  ctx.translate(camera.x+camera.shakeX,camera.y+camera.shakeY);
}
