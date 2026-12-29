// Reglas del juego. Las usan la página (navegador) y el widget.
const DAY=864e5,iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const num=s=>Math.round(Date.UTC(...s.split('-').map((v,i)=>i===1?v-1:+v))/DAY);
const DEF={pet:'Corazón',names:['Jey','Amigo 2','Amigo 3','Amigo 4'],start:'2026-12-28',spots:['Un mirador','Un café nuevo','El parque del barrio'],own:[],swaps:{},fuera:[]};
// Cada barra: nombre y en cuántas horas baja de 100 a 0
const STATS={comida:['Comida',48],paseo:['Paseo',72],animo:['Ánimo',72],parche:['Parche',216]};
const TALK={feliz:'está feliz. Bien ahí.',comer:'está comiendo.',pasear:'anda de paseo.',cerveza:'está brindando con ustedes.',spot:'está conociendo el spot.',mimos:'se siente consentido.',dormir:'está dormido.',hambre:'tiene hambre.',triste:'está triste, necesita que lo cuiden.',estirar:'se está estirando.',agua:'está tomando agua.',patica:'te da la patica.',ventisca:'está en la ventisca.'};
const lvlWord={paseo:'quiere salir a pasear.',animo:'está aburrido.',parche:'extraña al grupo.'};
// Quiénes rotan (posición en cfg.names, sin quienes ya salieron) y a quién le toca ese día
const activos=cfg=>{const a=cfg.names.map((_,i)=>i).filter(i=>!(cfg.fuera||[]).includes(i));return a.length?a:[0]};
const turnoDe=(cfg,d)=>{const a=activos(cfg),s=cfg.swaps?.[d];return a.includes(s)?s:a[(((num(d)-num(cfg.start))%a.length)+a.length)%a.length]};
function nivelesDe(cfg,logs,now=Date.now()){const t0=Math.max(parse(cfg.start).getTime()+DAY,now-21*DAY),o={};
 for(const s in STATS){let v=70,t=t0;for(const l of logs.filter(l=>l.stat===s).sort((a,b)=>a.ts-b.ts)){if(l.ts>t){v=Math.max(0,v-(l.ts-t)/36e5*100/STATS[s][1]);t=l.ts}v=Math.min(100,v+l.gain)}o[s]=Math.round(Math.max(0,v-Math.max(0,now-t)/36e5*100/STATS[s][1]))}return o}
function escenaDe(cfg,logs,now=Date.now(),rato=6e5){const h=new Date(now).getHours(),l=nivelesDe(cfg,logs,now),last=logs.reduce((a,b)=>!a||b.ts>a.ts?b:a,null);
 if(last&&now-last.ts<rato&&SCENES[last.sc])return last.sc;if(h>=22||h<6)return'dormir';if(l.comida<25)return'hambre';if(Math.min(...Object.values(l))<25)return'triste';return'feliz'}
// Cuando está feliz y tranquilo, cambia de movimiento cada 15 segundos
const movimiento=(s,now=Date.now())=>s==='feliz'?REPOSO[Math.floor(now/15e3)%REPOSO.length]:s;
function fraseDe(s,l){return s==='triste'?lvlWord[Object.keys(lvlWord).sort((a,b)=>l[a]-l[b])[0]]:TALK[s]}
const monday=s=>add(s,-((parse(s).getDay()+6)%7));
// stat: qué barra sube. ev: foto o nota
const FOOD={id:'comida',t:'Darle de comer',d:'Come algo rico y tómale foto: eso come él.',stat:'comida',gain:55,ev:'foto',sc:'comer'};
const WALK={id:'paseo',t:'Sacarlo a pasear',d:'Camina 1 km. Sube foto o captura del recorrido.',stat:'paseo',gain:60,ev:'foto',sc:'pasear'};
const POOL=[['atardecer','Muéstrale el cielo','Foto del atardecer, o de las nubes si no hubo.','foto'],['chiste','Cuéntale un chiste','Escríbelo. Entre más malo, mejor.','nota'],['bano','Es día de baño','Ordena tu cuarto o lava la loza. Foto del resultado.','foto'],['cancion','Ponle una canción','Escribe cuál y por qué.','nota'],['amigo','Consíguele un amigo','Foto de un perro, gato o pájaro que te encuentres.','foto'],['dibujo','Hazle un retrato','Dibújalo en un minuto y sube la foto.','foto'],['leer','Léele un rato','15 minutos leyendo sin celular. Escribe una frase con lo que aprendiste.','nota'],['sabor','Prueba algo nuevo','Una comida o bebida que nunca hayas pedido. Foto.','foto'],['llamada','Llama a alguien del grupo','Nada de chat. Escribe de qué hablaron.','nota'],['color','Caza de colores','Foto de cinco cosas del mismo color.','foto']];
const GROUP=[['juegos','Noche de juegos','Cartas, mesa o consola. Foto del que ganó.'],['cocinar','Cocinen juntos','Foto del plato, quede como quede.'],['cuatro','Foto de los cuatro','Tienen que salir todos en la misma foto.'],['peli','Noche de película','Foto del plan.'],['deporte','Muevan el cuerpo','Fútbol, bici, baile o lo que salga. Foto.']];
const mision=(cfg,d)=>{const own=(cfg.own||[]).map((t,i)=>['own'+i,t,'Misión inventada por ustedes. Sube la foto.','foto']);const p=[...POOL,...own],m=p[(((num(d)-num(cfg.start))%p.length)+p.length)%p.length];return{id:'mision',t:m[1],d:m[2],ev:m[3],stat:'animo',gain:60,sc:'mimos'}};
const tareasDia=(cfg,d)=>[FOOD,WALK,mision(cfg,d)];
const tareasSemana=(cfg,d)=>{const w=Math.floor((num(monday(d))-num(monday(cfg.start)))/7),k=n=>((w%n)+n)%n,s=cfg.spots.length?cfg.spots:DEF.spots,g=GROUP[k(GROUP.length)];return[
 {id:'cerveza',t:'Tomarse una cerveza',d:'Vale sin alcohol, jugo o tinto. Foto del brindis.',stat:'parche',gain:40,ev:'foto',sc:'cerveza'},
 {id:'spot',t:'Salir a un spot',d:'Esta semana: '+s[k(s.length)]+'. Foto en el lugar.',stat:'parche',gain:50,ev:'foto',sc:'spot'},
 {id:g[0],t:g[1],d:g[2],stat:'parche',gain:40,ev:'foto',sc:'mimos'}].map(t=>({...t,week:true}))};
const key=(t,d)=>t.week?monday(d)+'_w_'+t.id:d+'_'+t.id;
// Textos del widget: a quién le toca, qué falta y qué fue lo último
const minus=t=>t[0].toLowerCase()+t.slice(1);
const hace=(ts,now=Date.now())=>{const m=Math.max(0,Math.round((now-ts)/6e4));return m<1?'ahora mismo':m<60?`hace ${m} min`:m<1440?`hace ${Math.round(m/60)} h`:m<2880?'ayer':`hace ${Math.round(m/1440)} días`};
function avisoDe(cfg,logs,now=Date.now()){
  const f=new Date(now),d=iso(f),n=i=>cfg.names[i]||'…',q=n(turnoDe(cfg,d)),h=24-f.getHours();
  const falta=tareasDia(cfg,d).filter(t=>!logs.some(l=>l.id===key(t,d))).map(t=>minus(t.t));
  if(!falta.length)return`${q} ya cumplió hoy. Mañana le toca a ${n(turnoDe(cfg,add(d,1)))}.`;
  return(h<=6?`¡${h===1?'Queda 1 hora':`Quedan ${h} horas`}! Le toca a ${q}. Pendiente: `:`Hoy le toca a ${q}. Pendiente: `)+falta.join(', ')+'.';
}
const ultimaDe=logs=>logs.reduce((a,b)=>!a||b.ts>a.ts?b:a,null);
// Convierte la respuesta REST de Firestore a objetos normales
const valor=v=>'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:v.arrayValue?(v.arrayValue.values||[]).map(valor):v.mapValue?campos(v.mapValue.fields):null;
const campos=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,valor(v)]));
