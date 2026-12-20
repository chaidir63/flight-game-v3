export function drawAircraft(ctx,x,y,scale,plane,bank=0,gear=true,flaps=false,prop=0,smoke=false){
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(bank*Math.PI/180*.58);
  ctx.scale(scale*.8,scale*.8);
  const c=plane.color,d=plane.dark;

  ctx.globalAlpha=.25;
  ctx.fillStyle='#151211';
  ctx.beginPath();ctx.ellipse(8,58,128,13,-.04,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=1;

  ctx.fillStyle=d;ctx.strokeStyle='#e8cf9e66';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-92,-4);ctx.bezierCurveTo(-138,-18,-164,-45,-181,-54);ctx.bezierCurveTo(-122,-55,-72,-46,-31,-26);ctx.lineTo(-55,-4);ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<6;i++){const px=-151+i*20;ctx.beginPath();ctx.moveTo(px,-48+i*.8);ctx.lineTo(px+18,-19);ctx.stroke()}
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-126,2);ctx.lineTo(-169,-45);ctx.quadraticCurveTo(-151,-57,-126,-55);ctx.lineTo(-76,-8);ctx.closePath();ctx.fill();
  ctx.fillStyle='#20262a';ctx.beginPath();ctx.roundRect(-167,-45,16,10,3);ctx.fill();

  ctx.fillStyle=c;ctx.strokeStyle='#ead8b099';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(-67,-9);ctx.bezierCurveTo(-45,-53,-23,-78,3,-84);ctx.bezierCurveTo(33,-88,63,-76,87,-28);ctx.quadraticCurveTo(94,-15,83,-8);ctx.bezierCurveTo(29,-1,-20,1,-67,-9);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#f4e6c277';ctx.lineWidth=1;
  for(const px of[-38,-5,28,56]){ctx.beginPath();ctx.moveTo(px,-76+Math.abs(px)*.05);ctx.quadraticCurveTo(px+4,-40,px+9,-6);ctx.stroke()}

  ctx.fillStyle=d;ctx.strokeStyle='#262b2b';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-125,4);ctx.quadraticCurveTo(-96,-9,-55,-14);ctx.quadraticCurveTo(18,-27,81,-14);ctx.quadraticCurveTo(113,-8,126,4);ctx.quadraticCurveTo(113,16,80,19);ctx.quadraticCurveTo(1,23,-66,18);ctx.quadraticCurveTo(-104,16,-125,9);ctx.quadraticCurveTo(-130,7,-125,4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-95,1);ctx.quadraticCurveTo(-43,-12,29,-13);ctx.quadraticCurveTo(73,-13,103,-5);ctx.quadraticCurveTo(77,5,27,7);ctx.quadraticCurveTo(-44,11,-95,7);ctx.closePath();ctx.fill();
  ctx.fillStyle='#202729';ctx.beginPath();ctx.roundRect(-47,-12,31,12,4);ctx.fill();ctx.roundRect(-8,-15,27,13,4);ctx.fill();
  ctx.fillStyle='#f1cf81';ctx.font='bold 9px sans-serif';ctx.fillText(plane.reg,34,9);

  ctx.fillStyle=d;ctx.beginPath();ctx.moveTo(-108,1);ctx.lineTo(-126,-38);ctx.quadraticCurveTo(-106,-31,-91,-8);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#ecd9aa99';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-111,-4);ctx.lineTo(-121,-29);ctx.stroke();

  ctx.fillStyle='#d8e2d1';ctx.strokeStyle='#313b39';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-30,26,72,24,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#8fc7a5';ctx.beginPath();ctx.roundRect(-20,31,45,12,3);ctx.fill();
  ctx.fillStyle='#f4e9d4';ctx.font='bold 8px sans-serif';ctx.fillText('SERUM · 04',-18,40);
  ctx.strokeStyle='#e5d1a9';ctx.beginPath();ctx.moveTo(-20,20);ctx.lineTo(-20,26);ctx.moveTo(32,19);ctx.lineTo(32,26);ctx.stroke();

  ctx.save();ctx.translate(-132,4);ctx.rotate(prop);ctx.strokeStyle='#e9dfc7aa';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,9,38,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#25282a';ctx.fillRect(-2,-43,4,86);ctx.restore();
  ctx.fillStyle='#b8a36f';ctx.beginPath();ctx.arc(-132,4,6,0,Math.PI*2);ctx.fill();

  ctx.strokeStyle='#262729';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-61,15);ctx.lineTo(-64,53);ctx.lineTo(-47,57);ctx.moveTo(54,15);ctx.lineTo(70,52);ctx.lineTo(88,55);ctx.stroke();
  ctx.fillStyle='#171819';for(const wx of[-59,76]){if(gear){ctx.beginPath();ctx.arc(wx,58,7,0,Math.PI*2);ctx.fill()}else{ctx.fillRect(wx-1,20,2,7)}}
  if(flaps){ctx.fillStyle='#ecd7ae';ctx.beginPath();ctx.moveTo(43,-7);ctx.quadraticCurveTo(63,-3,78,0);ctx.lineTo(69,7);ctx.lineTo(43,1);ctx.closePath();ctx.fill()}
  if(smoke){ctx.globalAlpha=.5;for(let i=0;i<6;i++){ctx.fillStyle=`rgba(224,222,209,${.28-i*.035})`;ctx.beginPath();ctx.arc(-151-i*13,13+Math.sin(prop+i)*6,7+i*2.8,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
  ctx.restore();
}
