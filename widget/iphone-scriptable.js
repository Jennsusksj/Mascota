// Widget para iPhone con la app Scriptable.
// No lo copies de aquí: usa el botón "Copiar para iPhone" de la página, que le pone la clave.
const SITIO = "__SITIO__", PROYECTO = "__PROYECTO__", API = "__API__", CLAVE = "__CLAVE__";

const TINTA = new Color("#2b0614");
const w = new ListWidget();
w.backgroundColor = new Color("#ff7ba5");
w.url = SITIO;
w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);

function texto(donde, t, tam, negrita, lineas) {
  const x = donde.addText(t);
  x.font = negrita ? Font.boldRoundedSystemFont(tam) : Font.regularRoundedSystemFont(tam);
  x.textColor = TINTA;
  x.lineLimit = lineas;
  x.minimumScaleFactor = 0.8;
  return x;
}
// Dibuja punto por punto una imagen propia del grupo
function pantalla(g) {
  const u = 8, c = new DrawContext();
  c.size = new Size(64 * u, 32 * u);
  c.opaque = true;
  c.respectScreenScale = false;
  c.setFillColor(new Color("#0a0709"));
  c.fillRect(new Rect(0, 0, 64 * u, 32 * u));
  for (let i = 0; i < 2048; i++) {
    if (!g[i]) continue;
    c.setFillColor(new Color("#" + g[i].toString(16).padStart(6, "0")));
    c.fillEllipse(new Rect((i % 64) * u + 0.5, (i >> 6) * u + 0.5, u - 1, u - 1));
  }
  return c.getImage();
}

try {
  // Usa las mismas reglas y el mismo dibujo que la página
  const codigo = (await new Request(SITIO + "js/dibujo.js").loadString()) + "\n" + (await new Request(SITIO + "js/logica.js").loadString());
  const J = new Function(codigo + ";return{frame,carasDe,campos,DEF,nivelesDe,escenaDe,fraseDe,movimiento,avisoDe,ultimaDe,hace}")();
  const r = await new Request(`https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/(default)/documents/widget/${CLAVE}?key=${API}`).loadJSON();
  if (!r.fields) throw new Error("Vuelve a copiar el widget desde la página");
  const d = J.campos(r.fields), cfg = { ...J.DEF, ...d.cfg }, logs = d.logs || [];
  const niveles = J.nivelesDe(cfg, logs), caras = J.carasDe(d.caras), base = J.escenaDe(cfg, logs, Date.now(), 27e5), escena = caras ? base : J.movimiento(base), ultima = J.ultimaDe(logs);
  const dibujo = caras ? pantalla(J.frame(escena, 0, caras)) : await new Request(`${SITIO}img/${escena}.png`).loadImage();
  const frase = cfg.pet + " " + J.fraseDe(escena, niveles).split(/[.,]/)[0];
  const tam = config.widgetFamily || "large";

  if (tam === "large" || tam === "extraLarge") {
    w.setPadding(14, 14, 14, 14);
    const im = w.addImage(dibujo);
    im.cornerRadius = 12;
    w.addSpacer(8);
    texto(w, frase, 17, true, 1);
    w.addSpacer(3);
    texto(w, J.avisoDe(cfg, logs), 13, false, 3);
    w.addSpacer();
    if (ultima) {
      const f = w.addStack();
      f.centerAlignContent();
      if (d.foto) {
        const p = f.addImage(Image.fromData(Data.fromBase64String(d.foto.split(",")[1])));
        p.imageSize = new Size(64, 64);
        p.applyFillingContentMode();
        p.cornerRadius = 10;
        f.addSpacer(10);
      }
      const v = f.addStack();
      v.layoutVertically();
      texto(v, "Última: " + ultima.t, 13, true, 2);
      texto(v, (cfg.names[ultima.who] || "") + ", " + J.hace(ultima.ts), 12, false, 1);
      f.addSpacer();
    }
  } else if (tam === "medium") {
    w.setPadding(12, 12, 12, 12);
    const f = w.addStack();
    f.centerAlignContent();
    const im = f.addImage(dibujo);
    im.imageSize = new Size(150, 75);
    im.cornerRadius = 10;
    f.addSpacer(10);
    const v = f.addStack();
    v.layoutVertically();
    texto(v, frase, 14, true, 2);
    v.addSpacer(3);
    texto(v, J.avisoDe(cfg, logs), 12, false, 5);
  } else {
    w.setPadding(10, 10, 10, 10);
    const im = w.addImage(dibujo);
    im.cornerRadius = 8;
    w.addSpacer(6);
    texto(w, J.avisoDe(cfg, logs), 11, true, 4);
  }
} catch (e) {
  texto(w, "No pude ver la mascota", 14, true, 2);
  texto(w, String(e.message || e), 11, false, 4);
}
Script.setWidget(w);
if (!config.runsInWidget) await w.presentLarge();
Script.complete();
