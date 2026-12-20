import{PALETTE}from'./config.js';
const label=(c,t,x,y,size=12,color=PALETTE.cream,weight=700)=>{c.fillStyle=color;c.font=weight+' '+size+'px ui-sans-serif,system-ui';c.fillText(t,x,y)};
function plate(c,x,y,w,h){c.fillStyle='#171d20d9';c.strokeStyle='#d2b579';c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,w,h,5);c.fill();c.stroke()}
export function drawHud(c,s,career,mission,weather){
  plate(c,24,20,435,82);label(c,'BINGO DAWN',42,51,24,'#f2d291',900);label(c,'KALAHARI SERUM RUN     ·     '+mission[2],42,76,11,'#e3dccb',700);label(c,'SORTIE '+mission[0]+'  /  12',335,49,11,'#e8d3a5',800);label(c,career.refits+' REFITS',335,76,11,'#99d4ad',700);
  plate(c,475,20,321,82);label(c,'JOB  /  '+mission[1].toUpperCase(),493,49,13);label(c,mission[4],493,73,11,'#d4c3a0');label(c,'WIND  '+weather.wind+' KT  ·  GUST '+weather.gust,493,92,10,'#9fd0bc');
  plate(c,816,20,185,82);label(c,'FUEL TO BINGO',832,44,10,'#c8c0ac');c.fillStyle='#343c3b';c.fillRect(832,55,149,12);c.fillStyle=s.fuel<18?'#e76959':'#e5bb68';c.fillRect(832,55,149*s.fuel/100,12);label(c,Math.round(s.fuel)+'%',832,86,14,s.fuel<18?'#ff8774':'#c6e4bd',800);label(c,s.damage>55?'AIRFRAME · CHECK':'AIRFRAME · '+Math.round(100-s.damage)+'%',899,86,10,s.damage>55?'#ef8771':'#c9d2bd');
  const countdown=Math.max(0,Math.ceil((s.fuel-12)*1.8));label(c,'BINGO '+String(Math.floor(countdown/60)).padStart(2,'0')+':'+String(countdown%60).padStart(2,'0'),899,101,9,s.fuel<18?'#ffb187':'#9fd0bc',800);
  if(s.eventResult&&s.mode==='approach'){c.fillStyle='#17211be8';c.fillRect(24,116,610,38);label(c,s.eventResult,39,141,12,'#c6e4bd',800)}
  if(s.mode==='emergency'){c.fillStyle='#541f20e9';c.fillRect(380,180,520,90);label(c,'BINGO FUEL · CHOOSE A STRIP',412,222,21,'#ffe0bb',900);label(c,'G to lower gear   ·   F to deploy flaps',412,250,12)}
}
