# Aviso de transición a Signal: banner, página de aviso y tutorial

Objetivo: avisar de forma muy visible que el WhatsApp Business está temporalmente fuera de servicio y que Alchem está migrando a sus clientes a Signal por seguridad y privacidad, con una página de aviso y una página de tutorial independientes. El pop-up queda para un segundo paso, reutilizando el mismo contenido.

## Lo que se va a construir

### 1. Banner llamativo en todo el sitio
- Franja fija arriba del menú, en todas las páginas públicas (no en el panel de administración).
- Color de alerta en contraste con el teal/blanco del sitio, con ícono y un leve pulso para llamar la atención.
- Texto corto: "Aviso importante: nuestro WhatsApp está temporalmente fuera de servicio. Escríbenos por Signal" + botón "Ver aviso" que lleva a la página del aviso.
- En celular ocupa una o dos líneas y sigue siendo legible; se puede cerrar con una X y vuelve a aparecer al día siguiente.

### 2. Página independiente del aviso: `/aviso`
Página con diseño propio, pensada primero para celular, enlazable directamente.

```text
[Logo ALCHEM]
📢 Aviso importante
Disculpa + explicación (WhatsApp fuera de servicio,
migración a Signal por seguridad y privacidad)

┌───────────── Signal ─────────────┐
│  [Logo Signal]   [Código QR]     │
│  Usuario: @alchem.35   [Copiar]  │
│  Número: +52 81 1796 3113 [Copiar]│
│  [ Escribir por Signal ]  (botón grande)
│  ¿No tienes Signal? Ver tutorial →│
└──────────────────────────────────┘

📧 soporte@alchem.is   [Copiar]

Nota de seguridad: solo usar los medios publicados aquí.
Gracias por su comprensión.
```

- Tono de disculpa: se pide perdón por el inconveniente, se explica que el WhatsApp Business está temporalmente fuera de servicio y que se aprovecha para trasladar la atención a Signal porque protege mejor la privacidad de las conversaciones (cifrado de extremo a extremo, sin anuncios ni uso comercial de los datos).
- Botón principal abre el enlace de Signal que proporcionaste.
- El código QR de la imagen que subiste se muestra para quien entra desde computadora.
- Como el sitio bloquea seleccionar y copiar texto, el usuario, el número y el correo llevan botón "Copiar".
- Se conserva el texto: "Cualquier otro número oficial de Alchem se anunciará en esta página conforme quede habilitado. Por seguridad, usen únicamente los medios de contacto publicados aquí."

### 3. Página independiente del tutorial: `/signal`
- Encabezado con logo de Signal y una frase de por qué Signal.
- Selector con dos pestañas: **Android** e **iPhone (iOS)**. La pestaña se elige sola según el teléfono del visitante y se puede cambiar.
- Cada tutorial con pasos numerados e ilustración por paso:
  1. Abrir Google Play / App Store (botón con la insignia oficial de la tienda que lleva directo a la descarga).
  2. Instalar "Signal – Mensajería privada".
  3. Abrir la app y aceptar permisos (contactos y notificaciones, opcionales).
  4. Registrar el número de teléfono y escribir el código que llega por SMS.
  5. Crear un PIN y poner nombre de perfil.
  6. Tocar "Escribir a Alchem" (el enlace de Signal) o buscar el usuario `alchem.35`.
- Al final: botón grande "Escribir a Alchem por Signal" y enlace de regreso al aviso.

### 4. Logos e imágenes
- Logo oficial de Signal e insignias oficiales de Google Play y App Store, descargados de sus fuentes oficiales.
- El código QR que subiste.
- Ilustraciones de los pasos: maquetas de pantalla de teléfono dibujadas para el tutorial (no capturas reales de la app, para no depender de versiones que cambian).

## Decisiones tomadas (dime si quieres otra cosa)
- El correo en el aviso será **soporte@alchem.is**, como en tu mensaje. El resto del sitio sigue mostrando info@alchem.is.
- Los botones de WhatsApp que ya existen en el catálogo, el manual y los productos **no se tocan en este paso**. Como WhatsApp está fuera de servicio, conviene decidir después si se cambian a Signal o se dirigen al aviso.
- Guardaré en la memoria del proyecto que Signal (@alchem.35, mismo número) es el canal de contacto vigente mientras WhatsApp esté fuera de servicio.

## Segundo paso (no incluido ahora)
- Mostrar el mismo aviso como pop-up al entrar al sitio, conservando la página `/aviso`. El contenido del aviso se construye como una pieza reutilizable para que el pop-up sea solo envolverla.

## Sección técnica
- `src/components/signal/SignalNotice.tsx`: contenido reutilizable del aviso (usado por la página ahora y por el diálogo después). Constantes de contacto en `src/lib/contact.ts` (enlace signal.me, usuario, número, correo).
- `src/pages/AvisoSignal.tsx` (`/aviso`) y `src/pages/SignalTutorial.tsx` (`/signal`), rutas añadidas en `src/App.tsx` antes del catch-all.
- `src/components/NoticeBanner.tsx`: montado dentro de `BrowserRouter` por encima de `<Routes>`, oculto cuando la ruta empieza con `/alchem-admin`; cierre guardado en `localStorage` con caducidad de 24 h. Revisar que el `Navbar` sticky (`top-0 z-50`) no quede tapado: el banner va en flujo normal, no fijo.
- Color de alerta como token nuevo en `src/index.css` / `tailwind.config.ts` (HSL), sin clases de color sueltas.
- Tutorial con `Tabs` de shadcn; detección de plataforma por `navigator.userAgent` solo para la pestaña inicial.
- Imágenes (QR, logo Signal, insignias) subidas como assets con `lovable-assets` y referenciadas por su `.asset.json`.
- Botones "Copiar" con `navigator.clipboard.writeText`, que funciona aunque la selección de texto esté bloqueada.
- Enlaces de tienda: `https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms` y `https://apps.apple.com/app/signal-private-messenger/id874139669` (se verifican al construir).
- Sin cambios de base de datos ni de backend.
