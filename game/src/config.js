export const W=1280,H=720;
export const PALETTE={ink:'#15191d',cream:'#f5e9d0',gold:'#e6b65d',rust:'#bd6548',sage:'#9ca978',mint:'#9ee1b5',red:'#e26f5d',sky:'#e5a36f'};
export const SHOTS={cover:{alt:840,spd:94,hdg:127,fuel:31,bank:-7,pitch:3,damage:12,heat:38,aircraft:0,weather:1},storm:{alt:1260,spd:118,hdg:191,fuel:9,bank:33,pitch:-5,damage:46,heat:91,aircraft:2,weather:1},touchdown:{alt:18,spd:63,hdg:132,fuel:18,bank:2,pitch:7,damage:8,heat:54,aircraft:1,weather:2},career:{alt:0,spd:0,hdg:127,fuel:100,bank:0,damage:0,heat:0,aircraft:3,weather:3}};
export const AIRCRAFT=[{name:'MORANE M-4',reg:'KMA-04',color:'#a9a481',dark:'#55584b',speed:118,range:410},{name:'DORNIER D-7',reg:'KMA-12',color:'#c88762',dark:'#654b43',speed:104,range:520},{name:'PILATUS P-3',reg:'KMA-21',color:'#8b9a91',dark:'#414f4d',speed:132,range:360},{name:'BUSH HAWK',reg:'KMA-09',color:'#d8aa61',dark:'#584c3d',speed:124,range:455}];
export const SORTIES=[
 ['01','Serum drop','DROP','◉','Drop serum through the marked ring'],
 ['02','Medevac pickup','MEDEVAC','✚','Pick up a patient at the Mopipi strip'],
 ['03','Storm recon photo','RECON','≈','Photograph the storm wall closing in'],
 ['04','Fuel ferry','FERRY','◇','Ferry reserve fuel to the outpost'],
 ['05','Night strip landing','NIGHT','✦','Land the lit strip after dark'],
 ['06','Crosswind cargo','CROSSWIND','✣','Land cargo in a 20 kt crosswind'],
 ['07','Heat climb','ENGINE','↑','Climb above the engine heat line'],
 ['08','Crosswind cargo','CROSSWIND','✣','Land cargo in a 20 kt crosswind'],
 ['09','Bingo fuel test','FUEL','◒','Reach the strip with 12% fuel'],
 ['10','Wildfire spot','SPOT','♨','Mark the fire plume from above'],
 ['11','Dawn dispatch','DISPATCH','☼','Launch the first dawn serum run'],
 ['12','Typhoon push','FINAL','⚡','Push through the front to deliver']
];
export const CHOICE_BUTTONS={divert:{x:916,y:116,w:164,h:68},push:{x:1092,y:116,w:164,h:68}};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
