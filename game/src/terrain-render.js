import{W,H}from'./config.js';import{rng}from'./random.js';import{stormVisual}from'./weather-storm.js';
const poly=(c,pts,fill,stroke)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.stroke()}};
export function drawTerrain(c,scene,time,seed=1){const {shot,weather,flight}=scene,bank=scene.camera?.bankLag??flight.bank;c.save();c.translate(W/2,H*.53);c.rotate(-bank*Math.PI/180*.22);c.translate(-W/2,-H*.53);
const sky=c.createLinearGradient(0,0,0,575);sky.addColorStop(0,shot==='storm'?'#5d6971':shot==='career'?'#697c80':'#526872');sky.addColorStop(.56,shot==='storm'?'#a38878':'#cc9b72');sky.addColorStop(1,'#eeb777');c.fillStyle=sky;c.fillRect(0,0,W,H);
const sun=c.createRadialGradient(936,185,10,936,185,100);sun.addColorStop(0,'#ffe6a4cc');sun.addColorStop(1,'#ffd78900');c.fillStyle=sun;c.fillRect(820,70,250,240);c.fillStyle='#ffe0a0';c.beginPath();c.arc(936,185,24,0,7);c.fill();
// distant Kalahari escarpment and saltpan
poly(c,[[0,307],[130,291],[245,310],[348,284],[505,315],[631,295],[761,311],[906,288],[1047,304],[1163,284],[1280,303],[1280,465],[0,465]],'#896c59');poly(c,[[0,338],[170,323],[325,340],[478,318],[656,348],[809,324],[977,345],[1130,322],[1280,337],[1280,500],[0,500]],'#a37b5f');c.fillStyle='#ccb88e';c.beginPath();c.ellipse(268,378,168,42,-.12,0,7);c.fill();c.fillStyle='#dbc89c88';c.beginPath();c.ellipse(270,373,127,25,-.12,0,7);c.fill();
// river bend shines in the low sun
c.strokeStyle='#b6c5ac';c.lineWidth=13;c.beginPath();c.moveTo(1240,339);c.bezierCurveTo(1060,358,1145,397,1004,405);c.bezierCurveTo(884,409,934,375,817,389);c.stroke();c.strokeStyle='#e3d2a4';c.lineWidth=3;c.stroke();
// textured scrub with deterministic clusters
const r=rng(seed);for(let i=0;i<400;i++){const x=r()*W,y=365+r()*210,z=(y-350)/250+.2,rad=.6+z*2.1;c.fillStyle=r()>.5?'#534c3b66':'#d2a67255';c.beginPath();c.ellipse(x,y,rad*2,rad*.75,r()*2,0,7);c.fill()}
// perspective dirt runway to destination ring
const cx=704+flight.bank*1.2,near=flight.mode==='landed'?678:flight.progress>.5?596:670,farY=365,halfNear=near,halfFar=12;poly(c,[[cx-halfFar,farY],[cx+halfFar,farY],[cx+halfNear,645],[cx-halfNear,645]],'#72624c','#d0ad78');poly(c,[[cx-halfFar+4,farY+3],[cx+halfFar-4,farY+3],[cx+halfNear-19,645],[cx-halfNear+19,645]],'#8a765a');c.strokeStyle='#e6cf9e';c.lineWidth=2;c.setLineDash([12,12]);c.beginPath();c.moveTo(cx,375);c.lineTo(cx,644);c.stroke();c.setLineDash([]);for(const side of[-1,1]){c.fillStyle='#d4b777';for(let i=0;i<6;i++){const y=385+i*39,w=4+i*2;c.fillRect(cx+side*(13+i*31)-w/2,y,w,5+i)}}
// glowing target ring, perspective ellipse and beacon
const ry=flight.progress>.5?378:407,rx=52+Math.max(0,.5-flight.progress)*64;c.shadowColor='#ffd276';c.shadowBlur=20;c.strokeStyle='#ffe29a';c.lineWidth=5;c.beginPath();c.ellipse(cx,ry,rx,rx*.31,0,0,7);c.stroke();c.shadowBlur=0;c.fillStyle='#ffdd8b';c.beginPath();c.arc(cx,ry-28,3,0,7);c.fill();c.fillStyle='#f3dfb4';c.font='bold 10px sans-serif';c.font='bold 13px sans-serif';c.fillText('TARGET RING · GHANZI 04',cx+rx+10,ry+4);c.strokeStyle='#ffe29a';c.lineWidth=2;c.beginPath();c.ellipse(cx,ry,rx*.62,rx*.19,0,0,7);c.stroke();
// acacia silhouette at three scales
const tree=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#3e3d32';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(2,-35);c.lineTo(-8,-51);c.moveTo(1,-23);c.lineTo(19,-39);c.stroke();c.fillStyle='#4a4938';c.beginPath();c.ellipse(-4,-52,23,8,0,0,7);c.ellipse(17,-42,17,7,0,0,7);c.fill();c.restore()};for(const [x,y,s]of[[80,441,1.5],[174,401,.95],[1107,414,1.25],[1193,382,.8],[514,426,.72],[1016,448,.7]])tree(x,y,s);
// broad aircraft shadow on the ochre below
c.save();c.translate(337,514);c.rotate(-.17);c.globalAlpha=.26;c.fillStyle='#241f1a';c.beginPath();c.ellipse(0,0,69,11,0,0,7);c.fill();c.fillRect(-4,-34,8,65);c.fillRect(-51,-9,104,5);c.restore();
// layered storm wall with rolled cloud shelves
const fx=stormVisual(weather,time);
if(weather.front>.12){const storm=c.createLinearGradient(770,120,1280,390);storm.addColorStop(0,'#4d565b00');storm.addColorStop(.35,'#38454dca');storm.addColorStop(1,'#202a31f5');c.fillStyle=storm;c.beginPath();c.moveTo(760,350);c.bezierCurveTo(782,264,786,205,852,180);c.bezierCurveTo(872,112,948,155,978,124);c.bezierCurveTo(1024,84,1072,150,1113,127);c.bezierCurveTo(1184,112,1236,151,1280,137);c.lineTo(1280,390);c.closePath();c.fill();
  for(let row=0;row<4;row++){c.fillStyle=`rgba(29,39,46,${.52-row*.07})`;c.beginPath();c.ellipse(930+row*92,190+row*43,178-row*12,34+row*5,-.08,0,7);c.fill()}
  c.fillStyle='#68767a99';for(let i=0;i<fx.clouds;i++){const x=810+i*37+fx.drift,y=166+(i%4)*27;c.beginPath();c.ellipse(x,y,38+(i%3)*8,19+(i%2)*5,0,0,7);c.fill()}
}
if(weather.rain>.5){c.strokeStyle='#d4e0df88';c.lineWidth=2;for(let i=0;i<fx.rain;i++){const x=790+((i*53+time*.22)%490),y=(i*47+time*.62)%395;c.beginPath();c.moveTo(x,y);c.lineTo(x-17,y+34);c.stroke()}c.strokeStyle='#eff8f088';c.lineWidth=1;for(let i=0;i<34;i++){const x=820+((i*91+time*.35)%450),y=125+((i*29+time*.7)%260);c.beginPath();c.moveTo(x,y);c.lineTo(x-11,y+24);c.stroke()}}
c.restore()}
