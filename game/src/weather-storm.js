export function weatherFor(kind,seed=1){return[{name:'DAWN CALM',wind:7,gust:2,rain:0,front:0,dir:1},{name:'WALL OF WATER',wind:26,gust:18,rain:.92,front:.88,dir:-1},{name:'CROSSWIND',wind:18,gust:9,rain:.18,front:.2,dir:1},{name:'CLEARING SKY',wind:11,gust:5,rain:.08,front:.1,dir:-1}][kind]}
export function windLabel(w){return`${w.wind} KT · GUST ${w.gust}`}
export function stormAt(x,y,t,w){return Math.sin(x*.014+t*.00022)*Math.cos(y*.02)*w.front}
export function stormVisual(w,t=0){return{clouds:Math.round(10+w.front*18),rain:Math.round(34+w.rain*70),drift:Math.sin(t*.0003)*18}}
