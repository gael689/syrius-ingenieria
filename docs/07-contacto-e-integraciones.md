# 07 · Contacto e integraciones

## Página de Contacto (`/contacto`)

Layout sugerido: dos columnas. Izquierda, datos + mapa; derecha, formulario. En
mobile, apilado. Encabezado con **eyebrow** "Contacto" + título (ej. "Hablemos de
tu proyecto") + bajada:

> Completá el formulario y un especialista te responde a la brevedad.

### Formulario de contacto (EN ESPAÑOL)

Campos, tomados del ejemplo provisto (traducidos). `*` = requerido:

| Campo (label)         | Requerido | Tipo      | Nombre interno |
|-----------------------|-----------|-----------|----------------|
| Nombre *              | Sí        | text      | `nombre`       |
| Teléfono              | No        | tel       | `telefono`     |
| Email *               | Sí        | email     | `email`        |
| Empresa               | No        | text      | `empresa`      |
| Asunto *              | Sí        | text      | `asunto`       |
| Consulta *            | Sí        | textarea  | `consulta`     |

- Botón: **Enviar**.
- Layout del ejemplo: fila 1 → Nombre / Teléfono; fila 2 → Email / Empresa;
  fila 3 → Asunto (ancho completo); fila 4 → Consulta (textarea, ancho completo);
  botón Enviar alineado a la derecha.
- **Validación** en cliente (requeridos + formato de email) y mensajes de error
  claros. Componente `ContactForm` como `"use client"`.
- **Importante (App Router):** no usar `<form>` con submit tradicional que recargue;
  manejar con `onSubmit`/handlers. El envío real puede resolverse con un
  **Route Handler** (`app/api/contacto/route.ts`) + un servicio de email
  (ej. Resend/Nodemailer) o un servicio de formularios (Formspree). Dejar la lógica
  de envío desacoplada del componente de UI.
- Accesibilidad: cada input con su `<label>` asociado, estados de foco visibles.

### Iconos de contacto flotantes (opcional, como en el ejemplo)

Barra vertical fija a la derecha con accesos rápidos: **Teléfono**, **Email**,
**WhatsApp**. Discretos, en navy/gris. Componente aparte (`FloatingContact`).

### Datos de contacto (COMPLETAR con datos reales de Syrius)

- Dirección: _(completar — ver mapa abajo)_
- Teléfono: _(completar)_
- Email: _(completar)_
- WhatsApp: _(completar, link `https://wa.me/<número>`)_
- LinkedIn: `https://www.linkedin.com/company/syrius-ingenieria-srl/`

> Mantener **consistencia NAP** (nombre, dirección, teléfono) idénticos en Contacto,
> Footer y perfil de Google.

---

## Mapa de Google (Contacto)

Perfil de Google Maps de Syrius: `https://maps.app.goo.gl/qgpJWdqHkuttvbRa6`

Para embeber el mapa (sin API key, gratis):
1. Abrir la ubicación de Syrius en Google Maps.
2. **Compartir → Insertar un mapa → Copiar HTML** (te da un `<iframe>`).
3. Pegar ese `iframe` dentro del componente `ContactMap`.

```tsx
// components/contact/ContactMap.tsx
export function ContactMap() {
  return (
    <div className="map-embed">
      <iframe
        src="URL_DEL_EMBED_DE_GOOGLE_MAPS"  // reemplazar por el src del iframe oficial
        width="100%"
        height="360"
        style={{ border: 0, borderRadius: 'var(--radius-md)' }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Ubicación de Syrius Ingeniería"
      />
    </div>
  );
}
```

> Alternativa avanzada: **Google Maps Embed API** (requiere API key) si se quiere
> más control. Para un sitio institucional, el iframe de "Compartir → Insertar"
> alcanza y es lo más simple.

---

## Feed de LinkedIn (últimas publicaciones)

**Situación:** LinkedIn **no ofrece un widget oficial para embeber el feed completo
de una página de empresa** — solo permite embeber **publicaciones individuales**
(botón "•••" → "Insertar esta publicación"). Para mostrar automáticamente las
últimas publicaciones de la página, se usa un **servicio de terceros**.

### Opción A (recomendada) — Widget de terceros con feed automático

Servicios que generan un widget de feed de LinkedIn de empresa (no requieren API
key; pegás la URL de la página y te dan un embed):

- **Elfsight** — LinkedIn Feed widget. Plan gratis (~200 vistas/mes), pagos desde
  ~US$5/mes. Layouts grid/list/carousel/slider, personalizable a la marca.
  El feed se actualiza cada ~48 hs (cache).
- Alternativas similares: **Taggbox**, **EmbedSocial**, **SociableKit**.

Implementación (Next):
- Componente `LinkedInFeed` como `"use client"`.
- El widget de Elfsight entrega un `<div>` + un `<script>`. En Next conviene cargar
  el script con `next/script` (`strategy="lazyOnload"`) y renderizar el `<div>`
  contenedor.
- Ubicarlo en el Inicio (sección "Seguinos" / "Novedades") y/o en Contacto.

```tsx
// components/contact/LinkedInFeed.tsx
'use client';
import Script from 'next/script';

export function LinkedInFeed() {
  return (
    <>
      {/* Reemplazar por el div/id que da Elfsight al crear el widget */}
      <div className="elfsight-app-XXXX" data-elfsight-app-lazy />
      <Script
        src="https://static.elfsight.com/platform/platform.js"
        strategy="lazyOnload"
      />
    </>
  );
}
```

> Nota: revisá términos y costos del servicio elegido antes de publicar. El plan
> gratis suele alcanzar para un sitio institucional de bajo tráfico.

### Opción B (oficial, gratis, manual) — Publicaciones individuales embebidas

Si prefieren no depender de un tercero: en LinkedIn, en cada publicación → "•••" →
**"Insertar esta publicación"** → copiar el `<iframe>`. Se eligen 2–3 posts
destacados y se muestran como tarjetas. Desventaja: **no se actualiza solo**, hay
que cambiar los posts a mano.

### Opción C (mínima) — Solo CTA

Botón/sección "Seguinos en LinkedIn" que enlaza a la página. Sin feed. Es la más
simple; se puede empezar por acá y sumar el widget después.

**Recomendación:** dejar preparado el componente `LinkedInFeed` con la **Opción A
(Elfsight)** y, si al momento de publicar no está configurado el widget, caer a la
**Opción C** (CTA) para no bloquear el lanzamiento.
