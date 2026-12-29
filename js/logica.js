// Reglas del juego. Las usan la página (navegador) y el widget (GitHub Actions).
const DAY=864e5,iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const num=s=>Math.round(Date.UTC(...s.split('-').map((v,i)=>i===1?v-1:+v))/DAY);
const DEF={pet:'Chigüi',names:['Jey','Amigo 2','Amigo 3','Amigo 4'],start:'2026-12-28',spots:['Un mirador','Un café nuevo','El parque del barrio'],own:[],swaps:{}};
// Cada barra: nombre y en cuántas horas baja de 100 a 0
const STATS={comida:['Comida',48],paseo:['Paseo',72],animo:['Ánimo',72],parche:['Parche',216]};
const TALK={feliz:'está feliz. Bien ahí.',comer:'está comiendo.',pasear:'anda de paseo.',cerveza:'está brindando con ustedes.',spot:'está conociendo el spot.',mimos:'se siente consentido.',dormir:'está dormido.',hambre:'tiene hambre.',triste:'está triste, necesita que lo cuiden.'};
const lvlWord={paseo:'quiere salir a pasear.',animo:'está aburrido.',parche:'extraña al grupo.'};
// A quién le toca ese día (0 a 3)
const turnoDe=(cfg,d)=>cfg.swaps?.[d]??(((num(d)-num(cfg.start))%4)+4)%4;
function nivelesDe(cfg,logs,now=Date.now()){const t0=Math.max(parse(cfg.start).getTime()+DAY,now-21*DAY),o={};
 for(const s in STATS){let v=70,t=t0;for(const l of logs.filter(l=>l.stat===s).sort((a,b)=>a.ts-b.ts)){if(l.ts>t){v=Math.max(0,v-(l.ts-t)/36e5*100/STATS[s][1]);t=l.ts}v=Math.min(100,v+l.gain)}o[s]=Math.round(Math.max(0,v-Math.max(0,now-t)/36e5*100/STATS[s][1]))}return o}
function escenaDe(cfg,logs,now=Date.now(),rato=6e5){const h=new Date(now).getHours(),l=nivelesDe(cfg,logs,now),last=logs.reduce((a,b)=>!a||b.ts>a.ts?b:a,null);
 if(last&&now-last.ts<rato&&SCENES[last.sc])return last.sc;if(h>=22||h<6)return'dormir';if(l.comida<25)return'hambre';if(Math.min(...Object.values(l))<25)return'triste';return'feliz'}
function fraseDe(s,l){return s==='triste'?lvlWord[Object.keys(lvlWord).sort((a,b)=>l[a]-l[b])[0]]:TALK[s]}
