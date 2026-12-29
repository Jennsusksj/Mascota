// Conexión con Firebase: cuentas, autorización y datos.
// Quién puede leer o cambiar cada cosa lo decide firestore.rules, no este archivo.
const Nube=(()=>{
  const listo=!!(FIREBASE.projectId&&FIREBASE.apiKey&&window.firebase);
  let fs=null,auth=null,yo=null,soyAdmin=false,abrir,avisar=()=>{},dejar=null,adentro=false;
  const abierto=new Promise(r=>abrir=r);
  if(listo){firebase.initializeApp(FIREBASE);fs=firebase.firestore();auth=firebase.auth()}
  const ERR={'auth/invalid-credential':'El correo o la clave no coinciden.','auth/wrong-password':'El correo o la clave no coinciden.','auth/user-not-found':'El correo o la clave no coinciden.','auth/email-already-in-use':'Ese correo ya tiene cuenta. Toca Entrar.','auth/weak-password':'La clave debe tener al menos 6 caracteres.','auth/invalid-email':'Revisa el correo.','auth/missing-password':'Falta la clave.','auth/too-many-requests':'Muchos intentos seguidos. Espera unos minutos.','auth/network-request-failed':'No hay conexión a internet.','auth/operation-not-allowed':'Falta activar "Correo electrónico/contraseña" en Firebase (README, paso 1).','auth/configuration-not-found':'Falta activar Authentication en Firebase (README, paso 1).','permission-denied':'No tienes permiso. Si eres quien administra, revisa que publicaste firestore.rules.'};
  const error=e=>ERR[e?.code]||e?.message||'Algo falló. Intenta otra vez.';
  const azar=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g,'-').replace(/\//g,'_');
  // Estados: salir | nombre | crear | espera | no | si | error
  async function revisar(u){
    dejar?.();dejar=null;
    if(!u){if(adentro)return location.reload();return avisar('salir')}
    try{
      const a=await fs.doc('privado/admin').get();soyAdmin=a.exists&&a.data().uid===u.uid;
      dejar=fs.doc('miembros/'+u.uid).onSnapshot(s=>{
        if(!s.exists){if(s.metadata?.fromCache)return;return avisar(a.exists&&!soyAdmin?'nombre':'crear')}
        const m=s.data();if(m.estado==='si'){yo={uid:u.uid,puesto:m.puesto,admin:soyAdmin};adentro=true;avisar('si');abrir()}
        else if(adentro)location.reload();else avisar(m.estado==='no'?'no':'espera');
      },e=>avisar('error',error(e)));
    }catch(e){avisar('error',error(e))}
  }
  async function crear(nombre){
    const u=auth.currentUser,a=await fs.doc('privado/admin').get();
    if(!a.exists)await fs.doc('privado/admin').set({uid:u.uid});
    if(!(await fs.doc('privado/widget').get().catch(()=>({}))).exists)await fs.doc('privado/widget').set({clave:azar()});
    await fs.doc('config/main').set({...DEF,names:[nombre],start:iso(new Date())});
    soyAdmin=true;await fs.doc('miembros/'+u.uid).set({nombre,correo:u.email,estado:'si',puesto:0});
  }
  const pedir=nombre=>{const u=auth.currentUser;return fs.doc('miembros/'+u.uid).set({nombre,correo:u.email,estado:'pendiente'})};
  const aTexto=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>j(Error('No pude leer esa foto.'));f.readAsDataURL(b)});
  // Un documento admite 1 MB: si la foto pesa más, se achica
  async function subir(blob){
    let t=await aTexto(blob),lado=1100;
    while(t.length>700000&&lado>300){
      const i=await createImageBitmap(blob),s=Math.min(1,lado/Math.max(i.width,i.height)),c=document.createElement('canvas');
      c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);t=c.toDataURL('image/jpeg',.72);lado-=200;
    }
    const d=fs.collection('fotos').doc();await d.set({img:t,de:yo.uid});vistas[d.id]=Promise.resolve(t);return{id:d.id};
  }
  const vistas={};
  const foto=id=>vistas[id]||(vistas[id]=fs.doc('fotos/'+id).get().then(s=>{const t=s.exists&&s.data().img;return/^data:image\/(jpeg|png|webp);base64,/.test(t||'')?t:null}).catch(()=>{delete vistas[id];return null}));
  const assets={upload:subir,delete:id=>fs.doc('fotos/'+id).delete()};
  return{
    listo,error,foto,azar,crear,pedir,
    get yo(){return yo},
    // Entrega la base solo cuando la persona ya está autorizada
    use:async n=>{if(!listo)return null;await abierto;return({db:fs,assets})[n]||null},
    vigilar(f){avisar=f;if(listo)auth.onAuthStateChanged(revisar)},
    entrar:(c,k)=>auth.signInWithEmailAndPassword(c,k),
    registrar:(c,k)=>auth.createUserWithEmailAndPassword(c,k),
    olvido:c=>auth.sendPasswordResetEmail(c),
    salir:()=>auth.signOut()
  };
})();
