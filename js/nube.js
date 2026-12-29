// Conecta la página con Firestore. Cada grupo vive bajo un código largo y secreto,
// que viaja en el enlace de invitación (después de #g=) y nunca se sube al repositorio.
const Nube=(()=>{
  const BIEN=/^[A-Za-z0-9_-]{24,64}$/;
  const leer=t=>{const m=String(t).match(/#g=([A-Za-z0-9_-]+)/);return m&&BIEN.test(m[1])?m[1]:null};
  let codigo=leer(location.hash);
  if(!codigo)try{const g=localStorage.getItem('mascota-grupo');if(BIEN.test(g||''))codigo=g}catch{}
  const recordar=()=>{try{localStorage.setItem('mascota-grupo',codigo)}catch{}history.replaceState(null,'','#g='+codigo)};
  if(codigo)recordar();
  const listo=!!(FIREBASE.projectId&&FIREBASE.apiKey);
  let fs=null;
  if(listo&&codigo&&window.firebase){firebase.initializeApp(FIREBASE);fs=firebase.firestore()}
  const base='grupos/'+codigo+'/';
  const db=fs&&{doc:p=>fs.doc(base+p),collection:p=>fs.collection(base+p)};
  const aTexto=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>j(Error('No pude leer esa foto.'));f.readAsDataURL(b)});
  // Un documento admite 1 MB: si la foto pesa más, se achica
  async function subir(blob){
    let t=await aTexto(blob),lado=1100;
    while(t.length>700000&&lado>300){
      const i=await createImageBitmap(blob),s=Math.min(1,lado/Math.max(i.width,i.height)),c=document.createElement('canvas');
      c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);t=c.toDataURL('image/jpeg',.72);lado-=200;
    }
    const d=fs.collection(base+'fotos').doc();await d.set({img:t});vistas[d.id]=Promise.resolve(t);return{id:d.id};
  }
  const vistas={};
  const foto=id=>vistas[id]||(vistas[id]=fs.doc(base+'fotos/'+id).get().then(s=>{const t=s.exists&&s.data().img;return/^data:image\/(jpeg|png|webp);base64,/.test(t||'')?t:null}).catch(()=>{delete vistas[id];return null}));
  const assets=fs&&{upload:subir,delete:id=>fs.doc(base+'fotos/'+id).delete()};
  return{
    use:async n=>({db,assets})[n]||null,
    foto,leer,listo,codigo,
    enlace:()=>location.origin+location.pathname+'#g='+codigo,
    entrar(c){codigo=c;recordar();location.reload()},
    nuevo(){const b=crypto.getRandomValues(new Uint8Array(24));return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_')}
  };
})();
addEventListener('hashchange',()=>{const c=Nube.leer(location.hash);if(c&&c!==Nube.codigo)Nube.entrar(c)});
