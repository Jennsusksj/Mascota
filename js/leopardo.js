// Ilustración animada del leopardo. Lienzo de 1000x500; t es el tiempo en segundos.
const Leopardo=(()=>{
  const K={piel:'#fbd0dc',luz:'#ffe9ee',som:'#efa3bd',linea:'#b8386f',osc:'#4a0c2c',cor:'#e85c92',cor2:'#f58db1',crema:'#fff4ee',nariz:'#e2558b'};
  const TAU=Math.PI*2,sen=Math.sin,mez=(a,b,k)=>a+(b-a)*k,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),suave=x=>{x=lim(x);return x*x*(3-2*x)};
  const azar=i=>{const v=sen(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
  const grad=(c,x0,y0,x1,y1,...cs)=>{const g=c.createLinearGradient(x0,y0,x1,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
  // Traza un camino: [x,y] mueve, [x,y] siguientes línea, 4 números curva simple, 6 curva doble
  const via=(c,p,cerrar)=>{c.beginPath();p.forEach((q,i)=>i===0?c.moveTo(...q):q.length===2?c.lineTo(...q):q.length===4?c.quadraticCurveTo(...q):c.bezierCurveTo(...q));if(cerrar)c.closePath()};
  const forma=(c,p,rel,w=5,col=K.linea)=>{via(c,p,true);if(rel){c.fillStyle=rel;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}};
  const raya=(c,p,w=4,col=K.linea)=>{via(c,p);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
  const bola=(c,x,y,r,col,ry=r)=>{c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);c.fillStyle=col;c.fill()};
  const lados=(c,f)=>{for(const s of[1,-1]){c.save();c.scale(s,1);f(s);c.restore()}};
  const corazon=(c,x,y,r,g=0,a=1)=>{c.save();c.translate(x,y);c.rotate(g);c.scale(r,r);c.globalAlpha*=a;via(c,[[0,.95],[-.25,.55,-1,.15,-.95,-.42],[-.9,-.95,-.2,-1,0,-.42],[.2,-1.02,.9,-.92,.92,-.4],[.95,.12,.25,.52,0,.95]],true);
    c.fillStyle=grad(c,-.6,-.9,.5,.9,K.cor2,K.cor);c.fill();c.lineWidth=3.2/r;c.strokeStyle=K.linea;c.stroke();c.lineWidth=2.4/r;c.strokeStyle='#ffc3d6';via(c,[[-.62,-.35],[-.6,-.66,-.36,-.66]]);c.stroke();c.restore()};
  // Pelitos cortos
  const pelo=(c,x,y,w,h,n,g,l=13,col=K.som,sem=0)=>{c.lineWidth=2;c.strokeStyle=col;c.beginPath();for(let i=0;i<n;i++){const a=x+azar(i+sem)*w,b=y+azar(i+sem+500)*h,k=g+(azar(i+sem+900)-.5)*.5,m=l*(.6+azar(i+sem+77)*.7);c.moveTo(a,b);c.quadraticCurveTo(a+Math.cos(k)*m*.5+1.5,b+sen(k)*m*.5,a+Math.cos(k)*m,b+sen(k)*m)}c.stroke()};

  // ---- Cabeza de frente ----
  function ojo(c,o){
    c.save();c.translate(66,-14);c.rotate(-.27);
    const k=1-o.parpado,a=6-34*k,b=-6-26*k;
    if(k<.12){raya(c,[[-38,6],[-14,16+o.risa*-26,14,14+o.risa*-26,38,-4]],7,K.osc);c.restore();return}
    const alm=[[-40,9],[-22,a,14,b,40,-7],[22,18,-12,24,-40,9]];
    via(c,alm,true);c.fillStyle=K.crema;c.fill();c.save();c.clip();
    const x=-1+o.mira[0]*9,y=1+o.mira[1]*7,g=c.createRadialGradient(x,y,2,x,y,19);g.addColorStop(0,o.iris[0]);g.addColorStop(.6,o.iris[1]);g.addColorStop(1,o.iris[2]);
    bola(c,x,y,19,g);c.lineWidth=2.5;c.strokeStyle=K.osc;c.stroke();bola(c,x,y,7.5,K.osc);bola(c,x-6,y-6,4,'#fff');bola(c,x+6,y+5,2,'#fff');
    c.fillStyle='#4a0c2c44';via(c,[[-42,2],[-22,a,14,b,42,-10],[14,b+13,-20,a+14,-42,10]],true);c.fill();c.restore();
    raya(c,[[-40,9],[-12,24,22,18,40,-7]],3.5);
    // párpado grueso, como delineado
    raya(c,[[-46,14],[-40,9],[-22,a,14,b,40,-7],[48,-11,56,-17]],7.5,K.osc);
    raya(c,[[-34,a*.42-8],[-16,a-9,16,b-8,44,-20]],3.5);
    raya(c,[[-46,14],[-56,24,-55,38]],6,K.osc);c.restore()}
  function cabeza(c,o){
    o={x:500,y:262,s:1.12,rot:0,parpado:.42,risa:0,mira:[0,0],boca:'seria',abre:0,orejas:0,iris:['#fff0a0','#ffc02e','#d9780e'],rubor:0,nieve:0,...o};
    c.save();c.translate(o.x,o.y);c.rotate(o.rot);c.scale(o.s,o.s);
    lados(c,s=>{c.save();c.translate(100,-104);c.rotate(.36+o.orejas*.75+(s>0?(o.tic||0):0));
      forma(c,[[-50,40],[-58,-22,-32,-60,6,-60],[44,-58,58,-14,42,44]],grad(c,0,-60,0,40,K.luz,K.piel));
      forma(c,[[-28,32],[-36,-12,-18,-38,6,-38],[30,-36,36,-6,24,34]],grad(c,0,-40,0,34,'#d9487f','#f59ab8'),3);
      raya(c,[[-24,26],[-22,2,-10,-12]],3,K.luz);raya(c,[[-13,30],[-11,8,0,-4]],3,K.luz);raya(c,[[-1,32],[2,14,10,4]],3,K.luz);c.restore()});
    const cr=[[0,-136],[58,-140,110,-120,130,-76],[152,-38,158,4,144,42],[136,68,114,82,104,102],[92,138,54,160,0,162],[-54,160,-92,138,-104,102],[-114,82,-136,68,-144,42],[-158,4,-152,-38,-130,-76],[-110,-120,-58,-140,0,-136]];
    via(c,cr,true);c.fillStyle=grad(c,0,-140,0,160,K.luz,K.piel,K.piel,K.som);c.fill();
    c.save();c.clip();
    lados(c,()=>{c.globalAlpha=.55;c.fillStyle=grad(c,150,0,70,10,K.som,'#efa3bd00');c.fillRect(40,-140,130,320);c.globalAlpha=.6;via(c,[[24,-60],[60,-78,100,-66,122,-40],[96,-50,56,-44,30,-6],[22,10,26,26,34,36],[14,20,10,-20,24,-60]],true);c.fillStyle=K.som;c.fill()});
    c.globalAlpha=1;pelo(c,-70,-132,140,60,42,-Math.PI/2,13);lados(c,()=>{pelo(c,92,-40,46,110,34,.9,14);pelo(c,70,74,44,60,16,1.2,12)});
    // frente: ceño
    lados(c,()=>raya(c,[[9,-66],[15,-50,13,-36]],4));
    corazon(c,0,-98,21,.04);corazon(c,-46,-90,14,-.5);corazon(c,47,-91,15,.5);corazon(c,-88,-74,13,-.8);corazon(c,87,-73,12,.8);corazon(c,-114,-34,13,-1);corazon(c,115,-32,14,1);
    corazon(c,-118,14,15,-.9);corazon(c,118,17,13,.9);corazon(c,-92,48,11,-.6);corazon(c,93,50,12,.6);
    if(o.rubor)lados(c,()=>{c.globalAlpha=.55*o.rubor;bola(c,88,30,26,'#ff4f8a',15);c.globalAlpha=1});
    c.restore();via(c,cr,true);c.lineWidth=5.5;c.strokeStyle=K.linea;c.stroke();
    lados(c,()=>{raya(c,[[136,60],[126,64,120,72]],4);raya(c,[[122,82],[112,84,106,92]],4)});
    // puente de la nariz
    lados(c,()=>raya(c,[[30,4],[25,18,30,26,40,36]],4));
    const ab=o.abre*46;
    // boca abierta y mandíbula
    if(ab>3){forma(c,[[-50,98],[-54,120+ab,-34,140+ab,0,142+ab],[34,140+ab,54,120+ab,50,98]],K.crema,4.5);
      forma(c,[[-40,98],[-40,112+ab*.9,-22,122+ab*.9,0,122+ab*.9],[22,122+ab*.9,40,112+ab*.9,40,98]],'#5c0f33',3.5,K.osc);
      c.save();via(c,[[-40,98],[-40,112+ab*.9,-22,122+ab*.9,0,122+ab*.9],[22,122+ab*.9,40,112+ab*.9,40,98]],true);c.clip();bola(c,0,120+ab*.85,25,'#ff6f9c',14+ab*.35);raya(c,[[0,108+ab*.6],[0,122+ab]],3);c.restore();
      lados(c,()=>{forma(c,[[17,104],[24,104+ab*.55+8],[31,102]],'#fff',2.5);forma(c,[[15,118+ab*.88],[20,118+ab*.5],[26,116+ab*.86]],'#fff',2.5)})}
    else forma(c,[[-48,112],[-44,152,-18,158,0,158],[18,158,44,152,48,112]],K.crema,4.5);
    if(o.boca==='lengua')forma(c,[[-17,104],[-20,136+o.saca*26,-10,146+o.saca*30,0,146+o.saca*30],[10,146+o.saca*30,20,136+o.saca*26,17,104]],'#ff7ba5',4);
    lados(c,()=>{via(c,[[0,62],[20,50,66,48,86,78],[94,104,68,124,38,122],[18,121,5,112,0,98]],true);c.fillStyle=grad(c,0,50,0,124,K.crema,'#ffe0e6');c.fill();raya(c,[[60,54],[88,66,96,104,62,119],[34,128,8,120,0,98]],4.5);
      for(const[x,y]of[[34,80],[50,76],[66,82],[30,96],[47,94],[64,99],[46,109]])bola(c,x,y,2.6,K.linea)});
    raya(c,[[0,66],[0,99]],4.5);
    if(o.boca==='triste')lados(c,()=>raya(c,[[58,120],[72,126,76,138]],4.5));
    if(o.boca==='seria')raya(c,[[60,120],[74,116,80,106]],4.5);
    forma(c,[[-39,35],[-26,24,26,24,39,35],[38,50,14,64,0,70],[-14,64,-38,50,-39,35]],grad(c,0,26,0,70,'#f283aa',K.nariz),4.5);
    lados(c,()=>raya(c,[[13,50],[22,42,29,44]],5,K.osc));raya(c,[[-16,33],[0,29,14,33]],3,'#ffc9da');
    lados(c,()=>ojo(c,o));
    // bigotes
    lados(c,s=>{const v=(o.viento||0)*s,m=[[66,80,170,44,232,58],[70,88,180,74,246,102],[66,97,170,104,232,146],[58,106,140,132,190,186]];for(const[w,k]of[[5,K.linea],[2.2,K.crema]])for(const[a,b,d,e,f,g]of m)raya(c,[[a,b],[d,e,f+v*30,g+(o.big||0)]],w,k)});
    if(o.nieve)for(let i=0;i<34;i++)bola(c,(azar(i)-.5)*220,-134+azar(i+50)**1.6*62+Math.abs(azar(i)-.5)*46,1.8+azar(i+9)*3,'#fff');
    c.restore()}

  // ---- Cuerpo de frente, al acecho: los hombros quedan más altos que la cabeza ----
  function cuerpo(c,x=500,y=0,paso=0){
    c.save();c.translate(x,y);
    const l=[[-300,520],[-318,440,-326,380,-306,318],[-330,236,-290,158,-206,142],[-176,138,-160,142,-148,146],[-132,78,-70,40,4,38],[74,38,130,74,148,140],[162,132,186,130,214,134],[300,148,338,232,312,316],[330,380,322,440,302,520]];
    via(c,l,true);c.fillStyle=grad(c,0,30,0,500,K.piel,K.som,'#d9799c');c.fill();c.save();c.clip();
    pelo(c,-240,60,480,60,70,-1.2,15,'#d9799c');pelo(c,-316,150,120,330,56,1.9,17,'#d9799c',40);pelo(c,200,150,120,330,56,1.2,17,'#d9799c',90);
    for(const[a,b,r,g]of[[-52,70,20,-.2],[44,64,18,.2],[-106,104,17,-.5],[104,100,17,.5],[-216,176,22,-.5],[-262,228,24,-.3],[-206,236,16,.2],[-280,296,20,-.2],[222,170,21,.5],[266,222,23,.4],[212,240,17,-.1],[284,290,20,.2],[-266,360,23,-.2],[-240,424,17,.2],[-284,446,20,-.1],[270,356,24,.2],[244,420,16,-.2],[286,448,20,.1]])corazon(c,a,b,r,g);c.restore();
    via(c,l);c.lineWidth=6;c.strokeStyle=K.linea;c.stroke();
    // patas delanteras
    lados(c,s=>{const p=paso*s*8;via(c,[[226,520],[232,420+p,214,340,168,300],[60,330,40,400,54,520]],true);c.fillStyle=grad(c,0,320,0,500,K.som,K.piel);c.fill();raya(c,[[226,520],[232,420+p,214,340,176,306]],5);raya(c,[[54,520],[44,440,56,400,70,384]],5);corazon(c,170,404+p,22,.1);corazon(c,112,452+p,19,-.2);corazon(c,184,474+p,17,.2)});
    raya(c,[[-148,146],[-164,170,-168,204]],5);raya(c,[[148,140],[166,166,170,200]],5);raya(c,[[-306,318],[-284,340,-262,338]],5);raya(c,[[312,316],[290,338,268,336]],5);
    c.restore()}
  // Pata apoyada
  const pata=(c,x,y,s=1,g=0)=>{c.save();c.translate(x,y);c.rotate(g);c.scale(s,s);forma(c,[[-62,34],[-74,-6,-52,-36,-26,-34],[-12,-46,14,-46,26,-34],[54,-36,74,-6,62,34],[30,46,-30,46,-62,34]],grad(c,0,-40,0,40,K.luz,K.piel),5);for(const a of[-24,2,28])raya(c,[[a,36],[a-3,18,a,4]],4.5);corazon(c,0,-16,10);c.restore()};
  // Pata levantada, mostrando las almohadillas
  function saludo(c,x,y,g){
    c.save();
    via(c,[[x-98,y+300],[x-90,y+150,x-60,y+90,x-44,y+40],[x+44,y+40],[x+70,y+130,x+72,y+220,x+60,y+320]],true);c.fillStyle=grad(c,x-90,0,x+70,0,K.som,K.piel,K.luz);c.fill();
    raya(c,[[x-98,y+300],[x-90,y+150,x-60,y+90,x-44,y+40]],5.5);raya(c,[[x+44,y+40],[x+70,y+130,x+72,y+220,x+60,y+320]],5.5);corazon(c,x+16,y+136,21,.2);corazon(c,x-30,y+196,23,-.2);corazon(c,x+28,y+238,18,.1);
    c.translate(x,y);c.rotate(g);forma(c,[[-58,48],[-88,20,-84,-18,-60,-30],[-58,-66,-22,-74,-10,-58],[4,-78,40,-72,44,-42],[80,-40,90,10,60,46],[30,72,-30,72,-58,48]],grad(c,0,-70,0,60,K.luz,K.piel),5.5);
    forma(c,[[-34,34],[-40,8,-16,-8,2,-6],[22,-6,42,10,36,34],[20,46,12,34,0,36],[-12,36,-20,46,-34,34]],grad(c,0,-6,0,44,K.cor2,K.cor),4);
    for(const[a,b,r]of[[-58,-2,-.5],[-31,-36,-.15],[11,-41,.12],[51,-12,.5]]){c.save();c.translate(a,b);c.rotate(r);c.beginPath();c.ellipse(0,0,12,16,0,0,TAU);c.fillStyle=K.cor2;c.fill();c.lineWidth=4;c.strokeStyle=K.linea;c.stroke();c.restore()}
    c.restore()}

  // ---- De perfil: miembros redondeados que se unen en una sola silueta ----
  const curva=(p,n=14)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(p.length-1,i+2)];for(let j=0;j<n;j++){const u=j/n,f=q=>.5*(2*b[q]+(d[q]-a[q])*u+(2*a[q]-5*b[q]+4*d[q]-e[q])*u*u+(3*b[q]-a[q]-3*d[q]+e[q])*u*u*u);o.push([f(0),f(1),f(2)])}}o.push(p[p.length-1]);return o};
  const grupo=(c,ms,rel,w=5.5)=>{const q=ms.map(m=>curva(m));for(const[e,k]of[[w,K.linea],[0,rel]]){c.fillStyle=k;for(const m of q)for(let i=0;i<m.length;i++){const[x,y,r]=m[i];c.beginPath();c.arc(x,y,Math.max(1,r+e),0,TAU);c.fill();if(i){const[a,b,s]=m[i-1],d=Math.hypot(x-a,y-b)||1,nx=-(y-b)/d,ny=(x-a)/d;c.beginPath();c.moveTo(a+nx*(s+e),b+ny*(s+e));c.lineTo(x+nx*(r+e),y+ny*(r+e));c.lineTo(x-nx*(r+e),y-ny*(r+e));c.lineTo(a-nx*(s+e),b-ny*(s+e));c.fill()}}}};
  function cabezaLado(c,x,y,g,abre,cierra){
    c.save();c.translate(x,y);c.rotate(g);c.scale(1.12,1.12);
    c.save();c.translate(-12,20);c.rotate(-abre*.62);forma(c,[[6,-6],[-60,4],[-80,6,-78,28,-58,30],[-26,36,6,36,16,18]],K.crema,5);
    if(abre>.1){forma(c,[[2,2],[-52,2],[-54,14,-30,16,2,16]],'#ff7ba5',3);forma(c,[[-58,6],[-53,-16*lim(abre*2)],[-46,5]],'#fff',2.5)}c.restore();
    if(abre>.1)forma(c,[[-70,20],[-10,16],[6,24],[-8,40*abre+18],[-40,24+10*abre]],'#5c0f33',0);
    forma(c,[[64,20],[66,-32,34,-62,-4,-58],[-32,-54,-42,-34,-62,-26],[-88,-20,-104,-10,-100,8],[-96,26,-70,28,-50,26],[-30,30,-14,30,0,38],[24,52,52,48,64,20]],grad(c,0,-60,0,44,K.luz,K.piel),5.5);
    c.save();via(c,[[-46,-20],[-88,-20,-104,-10,-100,8],[-96,26,-70,28,-50,26],[-34,20,-34,-6,-46,-20]],true);c.fillStyle=K.crema;c.fill();c.restore();raya(c,[[-62,-26],[-88,-20,-104,-10,-100,8],[-96,26,-70,28,-50,26],[-32,30,-20,26,-14,18]],5);
    if(abre>.1){forma(c,[[-88,22],[-83,44],[-76,25]],'#fff',2.5)}
    forma(c,[[-104,2],[-106,-14,-92,-22,-80,-20],[-84,-6,-92,2,-104,2]],K.nariz,4);
    for(const[a,b]of[[-74,2],[-62,6],[-68,14],[-55,16]])bola(c,a,b,2.4,K.linea);
    if(cierra)raya(c,[[-46,-22],[-34,-14,-18,-24]],6.5,K.osc);else{via(c,[[-48,-14],[-36,-32,-22,-32,-14,-30],[-18,-14,-34,-8,-48,-14]],true);c.fillStyle='#ffc02e';c.fill();bola(c,-34,-21,5,K.osc);raya(c,[[-50,-12],[-36,-33,-22,-33,-8,-32]],6.5,K.osc);raya(c,[[-48,-14],[-34,-8,-18,-14,-14,-30]],3)}
    corazon(c,-8,-44,9,-.2);corazon(c,14,-8,12,.2);corazon(c,34,16,11,-.2);corazon(c,-6,10,8,.3);
    c.save();c.translate(26,-52);c.rotate(.25);forma(c,[[-22,18],[-30,-14,-8,-38,10,-34],[30,-28,32,2,22,22]],grad(c,0,-36,0,20,K.luz,K.piel),5);forma(c,[[-8,14],[-14,-8,-2,-22,8,-20],[20,-16,18,4,12,16]],K.cor2,3);c.restore();
    for(const[w,k]of[[4.5,K.linea],[2,K.crema]])for(const[a,b]of[[24,-6],[32,14],[20,34]])raya(c,[[-60,8],[-30,a-10,a-6,b]],w,k);
    c.restore()}
  // q: hombro, cadera, cabeza, cola y 4 patas [cerca delante, cerca atrás, lejos delante, lejos atrás]
  function lado(c,q){
    const[hx,hy]=q.hombro,[gx,gy]=q.cadera,lej='#dc86a6',m=[(hx+gx)/2,(hy+gy)/2+q.panza];
    const del=p=>[[hx+6,hy+18,46],[...p[0],26],[...p[1],18],[...p[2],19],[p[2][0]-16,p[2][1]+3,16]],atr=p=>[[gx+2,gy+16,54],[...p[0],33],[...p[1],17],[...p[2],17],[p[2][0]-18,p[2][1]+3,16]];
    const cor=(p,a)=>a.forEach(([i,j,r])=>corazon(c,p[i][0]+j,p[i][1],r,j/40));
    grupo(c,[atr(q.p[3])],lej);grupo(c,[del(q.p[2])],lej);
    grupo(c,[q.cola.map((p,i)=>[...p,i===q.cola.length-1?15:mez(17,13,i/q.cola.length)])],K.piel);const f=q.cola[q.cola.length-1];corazon(c,f[0],f[1],11,.3);
    grupo(c,[[[gx,gy,62],[(gx+m[0])/2,(gy+m[1])/2-2,57],[...m,56],[(hx+m[0])/2,(hy+m[1])/2,62],[hx,hy,64]],atr(q.p[1]),del(q.p[0]),[[hx,hy-10,54],[(hx+q.cab[0])/2+6,(hy+q.cab[1])/2-2,46],[q.cab[0]+22,q.cab[1],42]]],K.piel);
    // músculos y manchas
    c.globalAlpha=.55;const g=c.createRadialGradient(m[0],m[1]+62,8,m[0],m[1]+62,120);g.addColorStop(0,K.som);g.addColorStop(1,'#efa3bd00');c.save();c.beginPath();c.ellipse(m[0],m[1],150,54,Math.atan2(gy-hy,gx-hx),0,TAU);c.clip();c.fillStyle=g;c.fillRect(0,0,1000,500);c.restore();c.globalAlpha=1;
    raya(c,[[hx+34,hy-34],[hx+58,hy+6,hx+34,hy+52]],4.5);raya(c,[[gx-30,gy-26],[gx-56,gy+22,gx-26,gy+66]],4.5);
    for(let i=0;i<9;i++){const u=i/8,a=mez(hx-10,gx+18,u),b=mez(hy,gy,u)+q.panza*sen(u*Math.PI)+[-30,14,-22,22,-28,16,-26,12,-20][i];corazon(c,a,b,[17,14,20,15,18,16,21,15,16][i],[-.3,.2,.1,-.2,.3,-.1,.2,-.3,.4][i])}
    cor(q.p[1],[[0,-4,14],[1,0,8]]);cor(q.p[0],[[0,0,12],[1,0,8]]);
    for(const i of[0,1]){const[a,b]=q.p[i][2];raya(c,[[a-22,b+17],[a-24,b+8,a-19,b+2]],3.5);raya(c,[[a-9,b+18],[a-11,b+10,a-6,b+4]],3.5)}
    cabezaLado(c,q.cab[0],q.cab[1],q.giro||0,q.abre||0,q.cierra)}
  function caminar(c,t,suelo,x=0){
    const v=t*4.2,pie=(b,f)=>{const a=v+f,s=sen(a),k=Math.max(0,Math.cos(a));return[b-s*46,suelo-22-k*22,k]};
    const D=(b,f)=>{const[a,y,k]=pie(b,f);return[[mez(b+6,a,.3)+8,suelo-102],[mez(b,a,.75)+4+k*14,suelo-52-k*12],[a,y]]},A=(b,f)=>{const[a,y,k]=pie(b,f);return[[mez(b-14,a,.35)-8,suelo-104],[mez(b+26,a,.7)+16,suelo-60-k*10],[a,y]]};
    const u=sen(v*2)*4;c.save();c.translate(x,0);
    lado(c,{hombro:[372,suelo-196+u],cadera:[640,suelo-200-u],panza:14,cab:[258,suelo-216+u*1.4],giro:-.06,cola:[[690,suelo-216-u],[760,suelo-196],[812,suelo-130+sen(v*.5)*8],[862,suelo-112+sen(v*.5)*14],[900,suelo-140+sen(v*.5)*20]],p:[D(372,0),A(650,1.7),D(396,Math.PI),A(676,1.7+Math.PI)]});c.restore()}

  // ---- Fondos y objetos ----
  const cielo=(c,...k)=>{c.fillStyle=grad(c,0,0,0,500,...k);c.fillRect(0,0,1000,500)};
  const estrellas=(c,t,n=26)=>{for(let i=0;i<n;i++){c.globalAlpha=.35+.6*Math.abs(sen(t*.8+i*2.1));bola(c,azar(i)*1000,azar(i+40)*300,1.6+azar(i+80)*2.2,'#ffe3ec')}c.globalAlpha=1};
  const hoja=(c,x,y,l,g,k)=>{c.save();c.translate(x,y);c.rotate(g);via(c,[[0,0],[-l*.2,-l*.35,-l*.1,-l*.8,0,-l],[l*.14,-l*.78,l*.2,-l*.3,0,0]],true);c.fillStyle=k;c.fill();raya(c,[[0,0],[0,-l*.5,0,-l*.92]],2.5,'#ffffff22');c.restore()};
  const selva=(c,t,k1='#5b1238',k2='#7c1c4d')=>{for(let i=0;i<7;i++){const w=sen(t*.9+i)*.03;hoja(c,-20+i*24,530,190+azar(i)*130,-.55+i*.17+w,i%2?k1:k2);hoja(c,1020-i*24,530,190+azar(i+20)*130,.55-i*.17+w,i%2?k1:k2)}};
  const noche=(c,t)=>{cielo(c,'#2b0a22','#5a1440','#a12f62');bola(c,760,120,86,'#ffd9c9');bola(c,742,106,16,'#f7bfae');bola(c,786,142,11,'#f7bfae');estrellas(c,t)};
  const filete=(c,x,y,s,m=0)=>{c.save();c.translate(x,y);c.scale(s,s);forma(c,[[-74,10],[-84,-34,-34,-60,8,-52],[56,-54,88,-18,74,18],[60,54,16,40,-8,46],[-40,54,-70,44,-74,10]],'#c22a4b',5,'#5c0f1f');via(c,[[-56,6],[-62,-22,-26,-42,8,-36],[44,-38,66,-12,56,12],[42,34,14,24,-8,30],[-34,34,-52,28,-56,6]],true);c.fillStyle='#ee5a6e';c.fill();forma(c,[[-22,-8],[-22,-24,6,-26,8,-10],[8,6,-20,8,-22,-8]],'#fff4ee',4,'#5c0f1f');raya(c,[[18,8],[32,4,40,-6]],4,'#ffc2c8');for(let i=0;i<m;i++)bola(c,-70+i*20,-34+(i%2)*14,22,c.tapa||'#8d2a5c');c.restore()};
  const jarra=(c,x,y,t)=>{c.save();c.translate(x,y);raya(c,[[58,-40],[128,-50,128,70,58,58]],24,'#fff4ee');raya(c,[[58,-40],[128,-50,128,70,58,58]],14,'#ffd9a0');forma(c,[[-70,-74],[-62,104],[-56,116,56,116,62,104],[70,-74]],grad(c,0,-70,0,116,'#ffcf3f','#ef8d13'),6,'#7a3a06');for(let i=0;i<9;i++)bola(c,-48+i*12,96-((t*46+i*37)%150),3+i%3,'#fff3b8');for(const a of[-32,0,32])raya(c,[[a,-46],[a*.92,84]],5,'#ffffff55');
    via(c,[[-80,-66],[-96,-104,-50,-124,-34,-104],[-20,-136,28,-134,34,-106],[60,-124,96,-98,78,-66],[60,-48,44,-70,30,-54],[10,-40,0,-66,-16,-56],[-40,-40,-60,-62,-80,-66]],true);c.fillStyle='#fffaf2';c.fill();c.lineWidth=6;c.strokeStyle='#7a3a06';c.stroke();c.restore()};
  const nieveCae=(c,t,n,vx,vy,l=0)=>{for(let i=0;i<n;i++){const x=((azar(i)*1160+t*vx*(.6+azar(i+7)))%1160+1160)%1160-80,y=(azar(i+30)*560+t*vy*(.6+azar(i+9)))%560-30,r=2+azar(i+60)*4;if(l)raya(c,[[x,y],[x-l*(.5+azar(i+3)),y-l*.28]],r*.9,i%3?'#dfe9ff':'#fff');else bola(c,x,y,r,'#fff')}};
  const respira=t=>sen(t*1.5)*3,pestaneo=(t,b=.42)=>{const m=t%4.6;return m<.22?mez(b,1,sen(m/.22*Math.PI)):b};

  const E={
    feliz(c,t){noche(c,t);selva(c,t);const r=respira(t);cuerpo(c,500,8-r*.6);cabeza(c,{y:266+r,parpado:pestaneo(t,.45),mira:[sen(t*.5)*.9,.1],tic:t%5>4.4?sen(t*30)*.12:0,boca:'seria'})},
    comer(c,t){noche(c,t);selva(c,t);const m=Math.abs(sen(t*3.4));cuerpo(c,400);filete(c,806,360+sen(t*2)*3,1.25);cabeza(c,{x:400,y:262+m*5,abre:m*.85,boca:'come',parpado:.4,mira:[1,.5]})},
    pasear(c,t){cielo(c,'#ff9d8a','#ffc2b0','#ffe3cf');bola(c,500,300,120,'#fff0d6');for(let i=0;i<7;i++){const x=((i*190-t*16)%1330+1330)%1330-160;bola(c,x,420,130,'#e98aa6',90)}
      for(let i=0;i<5;i++){const x=((i*270-t*-0+t*70)%1350+1350)%1350-170;c.fillStyle='#7c2a4d';c.fillRect(x-9,210,18,220);for(let j=0;j<5;j++)hoja(c,x,226,130,-1.5+j*.75+sen(t+i)*.04,j%2?'#2f7d5b':'#3d9a6e')}
      c.fillStyle='#5f9e63';c.fillRect(0,428,1000,80);for(let i=0;i<30;i++){const x=((i*42+t*150)%1080+1080)%1080-40;hoja(c,x,452+(i%3)*14,30,-.3+(i%4)*.2,'#3f7d4a')}caminar(c,t,440,-40)},
    cerveza(c,t){cielo(c,'#3a0d2b','#7a1c4a','#d2557a');for(let i=0;i<9;i++){const x=i*125,y=34+sen(i/8*Math.PI)*26;if(i)raya(c,[[x-125,34+sen((i-1)/8*Math.PI)*26],[x,y]],3,'#2b0a22');bola(c,x,y+14,24,'#ffd98a33');bola(c,x,y+14,10,'#ffe9b0')}
      cuerpo(c,390);const k=suave(sen(t*1.4)*.5+.5);cabeza(c,{x:390,y:262+respira(t),rot:.05*k,parpado:mez(.5,.9,k),risa:k>.75?1:0,rubor:1,mira:[.9,0]});jarra(c,800,330-k*46,t);grupo(c,[[[560,470,48],[640,462,42],[700,420-k*36,34],[738,366-k*46,28]]],grad(c,560,0,740,0,K.som,K.piel));corazon(c,640,458,17,.3);corazon(c,694,416-k*36,14,.5);pata(c,752,346-k*46,.74,-.5)},
    spot(c,t){cielo(c,'#4b2a86','#d2558f','#ffb27d');bola(c,300,250,70,'#ffe6b5');const mo=(p,k)=>{via(c,p,true);c.fillStyle=k;c.fill()};mo([[-10,430],[150,190],[290,360],[430,230],[620,430]],'#7a2f78');mo([[420,440],[640,250],[760,360],[880,220],[1020,440]],'#6a2468');c.fillStyle='#4d1a52';c.fillRect(0,428,1000,80);mo([[150,190],[118,240],[146,232],[168,250],[188,236]],'#ffe9ee');mo([[880,220],[846,272],[878,260],[900,280],[926,274]],'#ffe9ee');
      cuerpo(c,410,20);cabeza(c,{x:410,y:280+respira(t),mira:[1,-.7],parpado:pestaneo(t,.3)});const y=150-Math.abs(sen(t*2.2))*34;bola(c,830,372,50-(150-y)*.5,'#2b0a2255',12);c.save();c.translate(830,y);forma(c,[[0,214],[-20,150,-82,96,-82,26],[-82,-22,-46,-56,0,-56],[46,-56,82,-22,82,26],[82,96,20,150,0,214]],grad(c,-80,0,80,0,'#ff5a86','#d81e58'),6,K.osc);corazon(c,0,24,36);c.restore()},
    mimos(c,t){cielo(c,'#a12f62','#e76f9b','#ffc0cf');cuerpo(c,500,8);for(let i=0;i<11;i++){const u=((t*.13+azar(i))%1);corazon(c,(i%2?60+azar(i+5)*210:730+azar(i+5)*210)+sen(t*2+i)*14,520-u*560,14+azar(i+3)*22,sen(t+i)*.3,sen(u*Math.PI))}cabeza(c,{y:270+respira(t)*1.4,rot:sen(t*1.6)*.07,parpado:1,risa:1,rubor:1})},
    dormir(c,t){cielo(c,'#120a30','#2c1552','#5a2470');bola(c,170,110,66,'#ffe9c4');bola(c,198,94,56,'#1a0d3a');estrellas(c,t,40);const r=sen(t*1.1)*5;
      forma(c,[[180,520],[180,300-r,340,190-r,560,196-r],[800,200-r,950,320,940,520]],grad(c,0,190,0,500,K.piel,K.som,'#c96a90'),6);for(const[a,b,k,g]of[[470,232,20,-.2],[560,226,22,.2],[650,240,20,.4],[740,268,23,.3],[820,312,22,.5],[690,310,19,-.2],[780,370,24,.1],[870,384,20,.3],[720,420,22,0],[840,450,21,.2]])corazon(c,a,b-r*.6,k,g);
      raya(c,[[640,520],[600,400,680,330,770,350]],5);c.fillStyle='#3a1a5c';c.fillRect(0,462,1000,40);cabeza(c,{x:370,y:334+r*.5,s:1,rot:-.07,parpado:1,orejas:.35});pata(c,290,462,1.05,.05);pata(c,452,464,1.05,-.05);
      for(let i=0;i<3;i++){const u=((t*.28+i/3)%1);c.save();c.globalAlpha=sen(u*Math.PI);c.translate(590+u*150,170-u*130);c.scale(.5+u*.8,.5+u*.8);raya(c,[[-22,-24],[22,-24],[-22,24],[22,24]],10,'#ffe3ec');c.restore()}},
    hambre(c,t){cielo(c,'#3a0d2b','#7a1c4a','#b94a74');cuerpo(c,370,10);cabeza(c,{x:370,y:272+respira(t),orejas:.55,parpado:.3,mira:[.8,-.9],boca:'triste'});bola(c,634,214,12,'#fff4ee');bola(c,668,190,19,'#fff4ee');for(const[a,b,r]of[[740,140,62],[812,104,70],[894,136,62],[860,186,58],[782,192,56]])bola(c,a,b+sen(t*1.6)*4,r,'#fff4ee');filete(c,818,146+sen(t*1.6)*4,.98)},
    triste(c,t){cielo(c,'#1d1838','#3b2a5c','#6b4478');cuerpo(c,500,16);cabeza(c,{y:286+respira(t)*.6,rot:.05,orejas:.75,parpado:.46,mira:[-.2,1],boca:'triste',iris:['#d8f0ff','#8fc4ff','#4f7dd0']});for(let i=0;i<60;i++){const x=azar(i)*1040-20,y=(azar(i+9)*560+t*620*(.7+azar(i+4)*.5))%560-40;raya(c,[[x,y],[x-6,y+26]],2.6,'#a9c6ff99')}
      for(const s of[1,-1]){const u=(t*.45+(s>0?.4:0))%1;c.save();c.globalAlpha=1-u*u;c.translate(500+s*86,300+u*110);via(c,[[0,-18],[13,2,10,14,0,14],[-10,14,-13,2,0,-18]],true);c.fillStyle='#a9d4ff';c.fill();c.lineWidth=3;c.strokeStyle='#4f7dd0';c.stroke();c.restore()}},
    estirar(c,t){cielo(c,'#ffd0c2','#ffe4dc','#fff3ec');bola(c,150,110,58,'#fff8e6');for(let i=0;i<16;i++)hoja(c,20+i*66,430,90+azar(i)*110,(azar(i+4)-.5)*1.4+sen(t+i)*.04,i%2?'#4f9a6d':'#77b98a');
      const T=t%8,k=T<1.2?suave(T/1.2):T<5.4?1:T<6.8?1-suave((T-5.4)/1.4):0,b=T>1.4&&T<3.9?sen((T-1.4)/2.5*Math.PI):0,w=sen(t*2.2)*16;
      forma(c,[[-20,440],[200,418,420,452,640,430],[800,418,900,432,1020,424],[1020,520],[-20,520]],grad(c,0,420,0,500,'#a8653c','#6b3516'),6,'#4a2009');for(let i=0;i<12;i++)raya(c,[[i*88-10,462+(i%3)*12],[i*88+30,456+(i%3)*12,i*88+64,464+(i%3)*12]],4,'#4a200988');
      const M=(a,d)=>[mez(a[0],d[0],k),mez(a[1],d[1],k)],s=430;
      lado(c,{hombro:M([372,s-196],[352,s-108]),cadera:M([640,s-200],[656,s-226]),panza:mez(14,26,k),cab:M([256,s-222],[212,s-128]),giro:mez(-.04,.12,k)+b*.16,abre:b,cierra:b>.35,
        cola:[M([690,s-216],[700,s-262]),M([762,s-190],[752,s-304]),M([816,s-130],[776+w*.4,s-352]),M([866,s-112],[802+w,s-380]),M([904,s-140],[846+w*1.4,s-394])],
        p:[[M([380,s-104],[286,s-46]),M([368,s-54],[206,s-28]),M([358,s-20],[150,s-20])],[M([636,s-104],[650,s-116]),M([690,s-62],[692,s-62]),M([664,s-20],[668,s-20])],[M([410,s-104],[318,s-50]),M([420,s-54],[250,s-32]),M([412,s-24],[196,s-26])],[M([676,s-104],[690,s-116]),M([732,s-62],[738,s-62]),M([712,s-24],[716,s-24])]]})},
    agua(c,t){cielo(c,'#2f6b57','#5fa37d','#a9d3a0');for(let i=0;i<18;i++)hoja(c,i*62-20,420,120+azar(i)*150,(azar(i+4)-.5)*.9+sen(t+i)*.03,i%2?'#24594a':'#3d8064');const u=(t*1.5)%1,s=sen(u*Math.PI);
      cuerpo(c,500,-26);c.fillStyle=grad(c,0,410,0,500,'#2d6f9e','#153f6b');c.fillRect(0,424,1000,80);c.save();c.globalAlpha=.25;c.translate(0,846);c.scale(1,-1);c.beginPath();c.rect(0,350,1000,74);c.clip();cabeza(c,{y:252+s*5,parpado:.38,mira:[0,-.2]});c.restore();
      for(let i=0;i<4;i++){const v=((t*.5+i/4)%1);c.globalAlpha=(1-v)*.9;c.beginPath();c.ellipse(500,436+v*10,50+v*330,6+v*30,0,0,Math.PI);c.lineWidth=4;c.strokeStyle='#cfeaff';c.stroke()}c.globalAlpha=1;
      cabeza(c,{y:252+s*5,parpado:pestaneo(t,.36),mira:[0,-.25],boca:'lengua',saca:s,orejas:.12});
      if(s>.5)for(const[a,b]of[[-52,-16],[-34,-30],[36,-28],[56,-14]])bola(c,500+a*s,436+b*s,4.5,'#e6f5ff');raya(c,[[440,462],[500,474,560,462]],4,'#e6f5ff')},
    patica(c,t){cielo(c,'#9fc0ea','#cfe0f7','#f3f8ff');for(let i=0;i<6;i++)bola(c,i*200,440,170,'#e6effc',70);bola(c,500,520,620,'#fff',70);nieveCae(c,t,34,14,46);const T=t%6,k=T<1?0:T<1.8?suave(T-1):T<4.8?1:1-suave((T-4.8)/.8);
      grupo(c,[[[180,470,24],[120,400,22],[84+sen(t*2)*12,310,20],[104+sen(t*2)*26,232,19]]],K.som);cuerpo(c,470,10);cabeza(c,{x:470,y:266+respira(t),rot:-.05*k,parpado:pestaneo(t,.16),mira:[.25,-.35],nieve:1});if(k>.02)saludo(c,826-20*(1-k),mez(560,190,k)+sen(t*5)*5*k,.1+sen(t*5)*.1*k);nieveCae(c,t+9,14,22,80)},
    ventisca(c,t){const f=.35+.65*(sen(t*.9)*.5+.5);cielo(c,'#4a5878','#7d8cab','#b9c4d8');nieveCae(c,t,40,520,150,26);cuerpo(c,500,6);cabeza(c,{y:266+respira(t)*.7,s:1.16,parpado:.52,iris:['#f0fbff','#7fd0ff','#2a7fc4'],nieve:1,viento:1,big:sen(t*9)*5});
      c.save();for(let i=0;i<8;i++){const x=((azar(i)*1500+t*300*(.6+azar(i+2)))%1500)-250,y=330+azar(i+5)*200,g=c.createRadialGradient(x,y,10,x,y,190);g.addColorStop(0,`rgba(214,226,245,${.62*f})`);g.addColorStop(1,'rgba(214,226,245,0)');c.fillStyle=g;c.fillRect(x-190,y-190,380,380)}c.restore();nieveCae(c,t+4,Math.round(30+90*f),760,230,34)}
  };
  function pintar(cv,sc,t){const c=cv.getContext('2d'),k=cv.width/1000;c.save();c.setTransform(k,0,0,cv.height/500,0,0);c.lineCap=c.lineJoin='round';(E[sc]||E.feliz)(c,t);c.restore()}
  return{pintar,escenas:Object.keys(E)};
})();
