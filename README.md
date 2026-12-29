# Mascota de 4

Una mascota en pixel art que cuatro personas cuidan por turnos: tareas diarias, misiones de grupo, fotos de evidencia y widget para el celular.

Autora: [@Jennsusksj](https://github.com/Jennsusksj)

## Cómo montarla

### 1. Crear el repositorio

Crea un repositorio **público** llamado `Mascota` y sube todos estos archivos, incluida la carpeta `.github`.

### Poner tu imagen

Guarda tus PNG en la carpeta `mascota`, cuadrados, de 32x32 y con fondo transparente, con estos nombres exactos:

| Archivo | Cuándo sale |
|---|---|
| `normal.png` | Casi siempre. Es el único obligatorio |
| `cerrados.png` | Parpadea, duerme o está consentida |
| `triste.png` | Tiene hambre o está descuidada |
| `boca.png` | Está comiendo |

Si falta alguno de los otros tres, usa `normal.png`. Mientras no esté `normal.png`, sale un chigüiro de ejemplo.

### 2. Crear la base de datos

1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto con el plan gratuito (Spark).
2. Crea una base de datos **Firestore** en modo de producción. Usa la base `(default)`.
3. En la pestaña **Reglas**, reemplaza todo por el contenido de `firestore.rules` y publica.
4. En la configuración del proyecto, agrega una app **web** y copia los datos de `firebaseConfig`.
5. Pega `apiKey`, `authDomain`, `projectId` y `appId` en `js/config.js`.

GitHub puede avisarte que hay una clave de Google en el código. En una app web de Firebase esa clave es pública; lo que protege los datos son las reglas y el código del grupo.

### 3. Prender la página

En el repositorio: **Settings > Pages > Deploy from a branch > main > / (root)**. Queda en `https://jennsusksj.github.io/Mascota/`.

### 4. Crear el grupo e invitar

1. Abre la página y toca **Crear grupo nuevo**.
2. En **Invitar**, copia el enlace del grupo y mándaselo a los otros tres.

### 5. Prender el widget

1. En **Invitar**, toca **Copiar código para el widget**.
2. En el repositorio: **Settings > Secrets and variables > Actions > New repository secret**. Nombre: `GRUPO`. Valor: el código.
3. En **Actions > Widget**, toca **Run workflow**. Cuando termine, la imagen queda en
   `https://raw.githubusercontent.com/Jennsusksj/Mascota/widget/widget.png`

Después se actualiza sola más o menos cada 15 minutos.

## Sin instalar nada: la página como ícono

- **iPhone:** abre el enlace del grupo en Safari > Compartir > **Agregar a inicio**.
- **Android:** ábrelo en Chrome > menú de tres puntos > **Agregar a la pantalla principal**.

Queda como una app con su ícono, pero no muestra la mascota hasta que la abres.

## Widget en iPhone

1. Instala **Scriptable** desde la App Store.
2. Toca **+**, pega el contenido de `widget/iphone-scriptable.js` y ponle de nombre `Mascota`.
3. En la pantalla de inicio, mantén el dedo oprimido, agrega un widget de Scriptable **grande**, tócalo y en **Script** elige `Mascota`.

## Widget en Android

1. Instala **Better URL Image Widget** (u otra app que muestre una imagen desde una URL).
2. Agrega su widget a la pantalla de inicio.
3. Pega la dirección de `widget.png` del paso 5 y elige cada cuánto se actualiza.

## Privacidad

- Quien tenga el enlace del grupo puede ver las fotos y cambiar todo. No lo publiques.
- Las fotos y las notas no se suben al repositorio.
- `widget.png` sí es **público**: muestra el nombre de la mascota, sus barras y el nombre de quien tiene el turno. Usen apodos si prefieren.

## Si el widget se queda quieto

GitHub pausa las tareas programadas de un repositorio público después de 60 días sin actividad. Se reactivan en la pestaña **Actions**.
