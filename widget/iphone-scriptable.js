// Widget para iPhone con la app Scriptable.
// Cambia REPO si tu repositorio tiene otro nombre.
const USUARIO = "Jennsusksj";
const REPO = "Mascota";

const imagen = `https://raw.githubusercontent.com/${USUARIO}/${REPO}/widget/widget.png?t=${Date.now()}`;
const w = new ListWidget();
w.backgroundColor = new Color("#ff7ba5");
w.setPadding(0, 0, 0, 0);
w.url = `https://${USUARIO.toLowerCase()}.github.io/${REPO}/`;
try {
  const img = w.addImage(await new Request(imagen).loadImage());
  img.centerAlignImage();
  img.applyFittingContentMode();
} catch (e) {
  const t = w.addText("Sin conexión con la mascota");
  t.textColor = new Color("#2b0614");
  t.centerAlignText();
}
w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
Script.setWidget(w);
if (!config.runsInWidget) await w.presentLarge();
Script.complete();
