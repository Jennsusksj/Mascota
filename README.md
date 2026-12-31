# Mascota

Una mascota que un grupo cuida por turnos: tareas diarias, misiones de grupo, fotos de evidencia y widget para el celular. Solo entra quien autorice la administradora.

Autora: [@Jennsusksj](https://github.com/Jennsusksj)

Página: https://jennsusksj.github.io/Mascota/

## Cómo montarla

### 1. Firebase

1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto con el plan gratuito (Spark).
2. En **Authentication**, toca **Comenzar** y activa **Correo electrónico/contraseña**.
3. En **Firestore Database**, crea la base `(default)` en modo de **producción**.
4. En la pestaña **Reglas** de Firestore, reemplaza todo por el contenido de `firestore.rules` y publica.
5. En la configuración del proyecto, agrega una app **web** y copia `apiKey`, `authDomain`, `projectId` y `appId` en `js/config.js`.

GitHub puede avisar que hay una clave de Google en el código. En una app web de Firebase es pública; lo que protege los datos son las reglas.

### 2. GitHub Pages

**Settings > Pages > Deploy from a branch > main > / (root)**.

### 3. Crear la mascota

Entra **tú primero**: la primera persona que crea la mascota queda como administradora, y eso ya no se cambia desde la página.

1. Escribe tu correo y una clave nueva, y toca **Crear cuenta**.
2. Pon tu nombre y toca **Crear la mascota**.
3. Manda la dirección de la página a los demás. Cuando creen su cuenta, aparecen en **Quién entra** para que los aceptes.

## Qué puede hacer cada quien

| | Administradora | Miembros |
|---|---|---|
| Entregar tareas y ver el álbum | Sí | Sí |
| Cambiar turnos, spots y misiones | Sí | Sí |
| Aceptar o sacar personas | Sí | No |
| Cambiar la imagen de la mascota | Sí | No |
| Cambiar la clave del widget | Sí | No |

## Widget

![Vista del widget en iPhone y Android, con datos de ejemplo](img/vista-widget.png)

En la página, sección **Widget**:

- **iPhone:** instala **Scriptable**, toca **Copiar para iPhone** y pégalo en un script nuevo llamado `Mascota`. Luego agrega un widget grande de Scriptable a la pantalla de inicio, tócalo y elige `Mascota`.
- **Android:** instala **AnyWidget** (u otra app que muestre una página web como widget), toca **Copiar para Android** y pégalo como dirección.

Muestra la mascota, a quién le toca, qué falta, cuántas horas quedan y la última tarea con su foto. Al tocarlo en iPhone se abre la página. Para entregar una tarea hay que entrar a la página.

## La mascota

El leopardo está dibujado en `js/leopardo.js`. La carpeta `img` tiene una imagen fija de cada escena, que usa el widget de iPhone. Las imágenes que se suben con **Cambiar la mascota** se ven en 32x32 puntos.

## Privacidad

- Nadie ve la mascota, las fotos ni las notas sin que la administradora lo acepte.
- El widget no puede iniciar sesión, así que usa una clave larga. Quien la tenga puede ver los nombres, las tareas y la miniatura de la última foto. Si se filtra, o si sacas a alguien, toca **Cambiar la clave** y todos vuelven a copiar su widget.
- La administradora puede ver todo lo guardado desde la consola de Firebase.
