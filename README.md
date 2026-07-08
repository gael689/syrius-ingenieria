# Contexto — Sitio web Syrius Ingeniería

Paquete de contexto para arrancar el proyecto con **Claude Code**.

## Cómo usarlo

1. Copiá esta carpeta a la raíz de tu proyecto Next.js (o al menos `CLAUDE.md` y
   `docs/`). Poné el logo en `public/logo/`.
2. Abrí Claude Code en el repo.
3. Pegá el contenido de **`PROMPT.md`** como primer mensaje.
4. Claude Code va a leer `CLAUDE.md` (convenciones) y los `docs/` (contexto) y
   arrancar por la Fase 1.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `PROMPT.md` | Prompt de arranque para pegar en Claude Code |
| `CLAUDE.md` | Convenciones: stack, estructura de carpetas, reglas de componentes |
| `docs/01-proyecto-y-marca.md` | Qué es Syrius, objetivos, tono, nota de stock |
| `docs/02-estructura-y-navegacion.md` | Mapa del sitio + menú con desplegables |
| `docs/03-sistema-de-diseno.md` | Paleta (del logo), tipografía, tokens, layout |
| `docs/04-contenido-institucional.md` | Textos de Inicio, Empresa, Emerson |
| `docs/05-productos-emerson.md` | Catálogo real de Emerson: fichas + links |
| `docs/06-servicios.md` | Servicios (incluye texto obligatorio no modificable) |
| `docs/07-contacto-e-integraciones.md` | Formulario (ES), mapa, feed de LinkedIn |

## Datos de marca (rápido)

- **Navy (primario):** `#29176D`
- **Gris pizarra (secundario):** `#89939D`
- Idioma: español · Estética: institucional, sobria, con aire, sin efectos wow
- Referencia de rubro: `valsys.com.ar`

## Pendientes que dependen de Syrius (completar)

- Datos de contacto reales (dirección, teléfono, email, WhatsApp) → `docs/07`.
- `src` del iframe de Google Maps (Compartir → Insertar) → `docs/07`.
- Imágenes oficiales de producto (descargar de cada página de Emerson) → `docs/05`.
- Definir feed de LinkedIn (Elfsight u otro) o arrancar con CTA → `docs/07`.
