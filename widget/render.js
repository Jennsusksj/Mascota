// Lee el grupo en Firestore y genera salida/widget.png, la imagen del widget.
const fs=require('fs'),vm=require('vm'),path=require('path');
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const raiz=path.join(__dirname,'..'),lee=f=>fs.readFileSync(path.join(raiz,'js',f),'utf8');
// Mismo dibujo y mismas reglas que la página
const J=vm.runInNewContext(lee('config.js')+lee('dibujo.js')+lee('logica.js')+';({FIREBASE,DEF,STATS,frame,paint,iso,add,turnoDe,nivelesDe,escenaDe,fraseDe,POSES,aPose})',{Date,Math,Uint32Array});
const valor=v=>'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:v.arrayValue?(v.arrayValue.values||[]).map(valor):v.mapValue?campos(v.mapValue.fields):null;
const campos=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,valor(v)]));
async function leerGrupo(grupo,hoy){
  const F=J.FIREBASE,base=(process.env.FIRESTORE_URL||'https://firestore.googleapis.com')+`/v1/projects/${F.projectId}/databases/(default)/documents/grupos/${grupo}`;
  const pide=async(u,o)=>{const r=await fetch(base+u+(u.includes('?')?'&':'?')+'key='+F.apiKey,o);if(r.status===404)return null;if(!r.ok)throw Error('Firestore respondió '+r.status+'. Revisa js/config.js, las reglas y el secreto GRUPO.');return r.json()};
  const q={structuredQuery:{from:[{collectionId:'done'}],where:{fieldFilter:{field:{fieldPath:'date'},op:'GREATER_THAN_OR_EQUAL',value:{stringValue:J.add(hoy,-21)}}}}};
  const [c,l]=await Promise.all([pide('/config/main'),pide(':runQuery',{method:'POST',body:JSON.stringify(q)})]);
  return{cfg:{...J.DEF,...campos(c?.fields)},logs:(l||[]).filter(x=>x.document).map(x=>campos(x.document.fields))};
}
function widget(cfg,logs,cus,sc,niv,hoy){
  const W=720,H=720,c=createCanvas(W,H),x=c.getContext('2d'),tinta='#2b0614';
  const cabe=(t,px,max,peso='bold')=>{do x.font=`${peso} ${px}px Pixel, sans-serif`;while(x.measureText(t).width>max&&--px>18)};
  x.fillStyle='#ff7ba5';x.fillRect(0,0,W,H);
  x.fillStyle='#0a0709';x.beginPath();x.roundRect(28,28,664,340,28);x.fill();
  const p=createCanvas(640,320);J.paint(p,J.frame(sc,sc==='cerveza'?1:0,cus));x.drawImage(p,40,38);
  x.fillStyle=tinta;const f=cfg.pet+' '+J.fraseDe(sc,niv).split(/[.,]/)[0];cabe(f,46,664);x.fillText(f,28,430);
  const t='Hoy lo cuida '+(cfg.names[J.turnoDe(cfg,hoy)]||'…');cabe(t,36,664,'normal');x.fillText(t,28,482);
  Object.keys(J.STATS).forEach((k,i)=>{const X=28+(i%2)*344,Y=524+(i>>1)*92;x.font='normal 30px Pixel, sans-serif';x.fillStyle=tinta;x.fillText(J.STATS[k][0],X,Y+18);
    x.fillStyle='#2b061433';x.fillRect(X,Y+32,320,24);x.fillStyle=niv[k]<25?'#a80f2e':tinta;x.fillRect(X,Y+32,320*niv[k]/100,24)});
  return c.toBuffer('image/png');
}
// Tus PNG de la carpeta "mascota"
async function mascota(){const p={};for(const k of J.POSES){const f=path.join(raiz,'mascota',k+'.png');if(!fs.existsSync(f))continue;const c=createCanvas(32,32),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(await loadImage(f),0,0,32,32);p[k]=J.aPose(x.getImageData(0,0,32,32).data)}return p.normal?p:null}
(async()=>{
  const grupo=process.env.GRUPO||'';
  if(!J.FIREBASE.projectId){console.log('Falta llenar js/config.js (README, paso 2). Por ahora no hay widget.');return}
  if(!/^[A-Za-z0-9_-]{24,64}$/.test(grupo)){console.log('Falta el secreto GRUPO (README, paso 5). Por ahora no hay widget.');return}
  const fuente=path.dirname(require.resolve('@fontsource/pixelify-sans/package.json'))+'/files/pixelify-sans-latin-';
  for(const p of[400,700])GlobalFonts.registerFromPath(fuente+p+'-normal.woff2','Pixel');
  const now=Date.now(),hoy=J.iso(new Date(now)),{cfg,logs}=await leerGrupo(grupo,hoy);
  const cus=await mascota(),niv=J.nivelesDe(cfg,logs,now),sc=J.escenaDe(cfg,logs,now,27e5);
  const out=path.join(raiz,'salida');fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(out+'/widget.png',widget(cfg,logs,cus,sc,niv,hoy));
  console.log('Listo. Escena: '+sc);
})().catch(e=>{console.error(e.message);process.exit(1)});
