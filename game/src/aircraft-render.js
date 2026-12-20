export function drawAircraft(ctx,x,y,scale,plane,bank=0,gear=true,flaps=false,prop=0,smoke=false,consequence='greased'){
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate((bank+(consequence==='nose-over'?18:0))*Math.PI/180*.58);
  ctx.scale(scale*.8,scale*.8);
  const c=plane.color,d=plane.dark;

  // Side profile: nose and propeller at left, tapered tail at right.
  ctx.fillStyle=d;ctx.strokeStyle='#ead8b099';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(84,0);ctx.lineTo(115,-48);ctx.quadraticCurveTo(119,-55,128,-51);ctx.lineTo(141,4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(119,-49);ctx.lineTo(128,-49);ctx.lineTo(138,-3);ctx.lineTo(124,-5);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#302f29';ctx.beginPath();ctx.moveTo(119,-47);ctx.lineTo(124,-5);ctx.stroke();
  ctx.fillStyle=d;ctx.beginPath();ctx.moveTo(89,0);ctx.lineTo(161,-8);ctx.lineTo(169,-2);ctx.lineTo(111,12);ctx.closePath();ctx.fill();ctx.stroke();

  // Long rounded fuselage with a short engine cowling and front cockpit.
  ctx.fillStyle=d;ctx.strokeStyle='#272d2a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(-133,-4);ctx.quadraticCurveTo(-130,-19,-106,-20);ctx.lineTo(-66,-25);ctx.quadraticCurveTo(-37,-27,3,-18);ctx.lineTo(139,-1);ctx.quadraticCurveTo(150,4,139,10);ctx.lineTo(4,23);ctx.quadraticCurveTo(-70,28,-115,18);ctx.quadraticCurveTo(-135,14,-133,-4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-130,-4);ctx.quadraticCurveTo(-126,-17,-105,-17);ctx.lineTo(-65,-22);ctx.quadraticCurveTo(-32,-24,3,-15);ctx.lineTo(137,1);ctx.lineTo(25,9);ctx.quadraticCurveTo(-67,13,-130,5);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#f0dab1';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-124,10);ctx.quadraticCurveTo(-28,22,134,5);ctx.stroke();
  ctx.strokeStyle='#6d4b3d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(31,-15);ctx.lineTo(89,-8);ctx.moveTo(52,-9);ctx.lineTo(104,-3);ctx.stroke();
  ctx.fillStyle='#c7a16d';ctx.globalAlpha=.62;ctx.beginPath();ctx.moveTo(-6,-20);ctx.lineTo(24,-16);ctx.lineTo(20,-5);ctx.lineTo(-9,-9);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle='#2d2723';ctx.globalAlpha=.28;ctx.beginPath();ctx.moveTo(78,4);ctx.quadraticCurveTo(111,8,134,5);ctx.lineTo(89,14);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  ctx.strokeStyle='#303b3b';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-105,-17);ctx.lineTo(-107,17);ctx.stroke();
  ctx.fillStyle='#203b45';ctx.strokeStyle='#c5d5c4';
  ctx.beginPath();ctx.moveTo(-98,-13);ctx.lineTo(-71,-19);ctx.lineTo(-69,-2);ctx.lineTo(-100,-1);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.roundRect(-62,-19,27,18,3);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#9bc8d1';ctx.beginPath();ctx.moveTo(-95,-10);ctx.lineTo(-76,-14);ctx.moveTo(-57,-15);ctx.lineTo(-41,-15);ctx.stroke();
  ctx.fillStyle='#f1cf81';ctx.font='bold 10px sans-serif';ctx.fillText(plane.reg,19,5);

  // Open triangular struts support a thin, nearly horizontal airfoil slab.
  ctx.strokeStyle='#252e2b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-59,14);ctx.lineTo(-112,-37);ctx.moveTo(-59,14);ctx.lineTo(66,-37);ctx.moveTo(-20,-20);ctx.lineTo(-29,-38);ctx.stroke();
  ctx.strokeStyle='#cfcaac';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-59,14);ctx.lineTo(-112,-37);ctx.moveTo(-59,14);ctx.lineTo(66,-37);ctx.moveTo(-20,-20);ctx.lineTo(-29,-38);ctx.stroke();
  ctx.fillStyle=c;ctx.strokeStyle='#e8d5af';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-155,-44);ctx.quadraticCurveTo(-161,-39,-149,-37);ctx.lineTo(104,-35);ctx.quadraticCurveTo(119,-37,111,-41);ctx.lineTo(48,-47);ctx.lineTo(-131,-47);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=d;ctx.beginPath();ctx.moveTo(-149,-37);ctx.lineTo(104,-35);ctx.lineTo(112,-39);ctx.lineTo(-150,-41);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#f5e8c477';ctx.lineWidth=1;for(const px of[-126,-85,-44,-3,38,79]){ctx.beginPath();ctx.moveTo(px,-45);ctx.lineTo(px+5,-40);ctx.stroke()}
  if(flaps){ctx.fillStyle='#ecd7ae';ctx.beginPath();ctx.moveTo(15,-36);ctx.lineTo(91,-35);ctx.lineTo(82,-27);ctx.lineTo(17,-29);ctx.closePath();ctx.fill();ctx.stroke()}

  ctx.fillStyle='#d8e2d1';ctx.strokeStyle='#313b39';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-30,29,72,24,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#8fc7a5';ctx.beginPath();ctx.roundRect(-20,34,45,12,3);ctx.fill();
  ctx.fillStyle='#f4e9d4';ctx.font='bold 8px sans-serif';ctx.fillText('SERUM · 04',-18,43);
  ctx.strokeStyle='#e5d1a9';ctx.beginPath();ctx.moveTo(-20,23);ctx.lineTo(-20,29);ctx.moveTo(32,20);ctx.lineTo(32,29);ctx.stroke();

  ctx.save();ctx.translate(-141,1);ctx.strokeStyle='#e9dfc766';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,7,39,0,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#242b2b';ctx.lineWidth=4;ctx.beginPath();if(['bent-prop','gear-collapse','nose-over'].includes(consequence)){ctx.moveTo(-2,-34);ctx.lineTo(14,30)}else{ctx.moveTo(-2,-37*Math.cos(prop));ctx.lineTo(2,37*Math.cos(prop))}ctx.stroke();ctx.restore();
  ctx.fillStyle='#b8a36f';ctx.beginPath();ctx.ellipse(-138,1,9,6,0,0,Math.PI*2);ctx.fill();

  if(gear&&!['gear-collapse','nose-over'].includes(consequence)){ctx.strokeStyle='#262729';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-71,20);ctx.lineTo(-78,57);ctx.lineTo(-57,57);ctx.moveTo(120,11);ctx.lineTo(130,38);ctx.stroke();ctx.fillStyle='#171819';for(const [wx,wy,r] of[[-69,59,8],[131,40,5]]){ctx.beginPath();ctx.arc(wx,wy,r,0,Math.PI*2);ctx.fill()}}
  if(smoke||['hard-sink','gear-collapse','nose-over','bent-prop'].includes(consequence)){for(let i=0;i<8;i++){ctx.fillStyle=`rgba(224,222,209,${.28-i*.028})`;ctx.beginPath();ctx.arc(150+i*14,13+Math.sin(prop+i)*6,7+i*2.8,0,Math.PI*2);ctx.fill()}}
  if(['hard-sink','gear-collapse','nose-over','greased'].includes(consequence)){ctx.fillStyle='#d8b58a55';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(84+i*12,45+Math.sin(i*2.4)*7,4+i*.8,0,Math.PI*2);ctx.fill()}}
  ctx.restore();
}
