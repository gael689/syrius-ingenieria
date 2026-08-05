@AGENTS.md
# CLAUDE.md — Convenciones del proyecto

Sitio web institucional de **Syrius Ingeniería S.R.L.** (Bahía Blanca, AR),
representante de Emerson en automatización, instrumentación y control de procesos.

El contexto completo del proyecto está en `docs/`. Leé esos archivos antes de
construir cada sección. Este archivo define **cómo** codificar.

## Stack

- **Next.js (App Router) + React** (ya instalados).
- **TypeScript**.
- **Estilos con CSS Variables** (design tokens) + CSS Modules o CSS global por
  componente. Evitar librerías de UI pesadas. Sin frameworks de animación.
- Idioma de la UI y del dominio: **español**.

## Filosofía de componentes (IMPORTANTE)

- **Responsabilidad única:** cada componente y cada carpeta hace UNA sola cosa.
  Si un componente hace dos cosas, se parte en dos.
- **Composición sobre configuración:** componentes chicos que se combinan, no
  componentes gigantes con 20 props.
- **Sin abstracciones prematuras.** No crear capas genéricas "por si acaso".
  Cambios mínimos y quirúrgicos.
- **Server Components por defecto** (App Router). Usar `"use client"` solo donde
  haga falta interactividad (menús, formulario, carrusel de LinkedIn).
- Contenido separado de presentación: los textos largos viven en `content/`
  (archivos `.ts`/`.md`) y los componentes los consumen.

## Estructura de carpetas sugerida

```
app/
  layout.tsx                 # layout raíz (Header + Footer + <main>)
  page.tsx                   # Inicio
  globals.css                # tokens CSS + reset + base
  empresa/page.tsx
  emerson/page.tsx
  servicios/
    page.tsx                 # overview de servicios
    ingenieria/page.tsx
    mantenimiento-valvulas/page.tsx
    instrumentos/page.tsx
  productos/
    page.tsx                 # overview de productos
    valvulas/
      page.tsx
      control/page.tsx
      seguridad/page.tsx
      bloqueo/page.tsx
    automatizacion/page.tsx
    instrumentos-de-medicion/
      page.tsx
      caudal/page.tsx
      temperatura/page.tsx
      presion/page.tsx
      nivel/page.tsx
  contacto/page.tsx

components/
  layout/
    Header/                  # Header + NavMenu + Dropdown + MobileMenu
    Footer/
    Container.tsx
    Section.tsx
  ui/
    Button.tsx
    Card.tsx                 # tarjeta base reutilizable
    SectionHeading.tsx       # eyebrow + título + subtítulo
    Badge.tsx
  home/                      # bloques específicos de Inicio
  products/
    ProductCard.tsx          # imagen + nombre + descripción + CTA
    ProductGrid.tsx
    CategoryHero.tsx
  contact/
    ContactForm.tsx          # "use client"
    ContactMap.tsx           # iframe de Google Maps
    LinkedInFeed.tsx         # widget embebido (ver docs/07)

content/                     # textos y datos (separados de la UI)
  productos.ts               # array de productos por categoría
  servicios.ts
  empresa.ts
  navegacion.ts              # definición del menú y submenús

lib/
  types.ts

public/
  images/
    productos/               # imágenes de producto (descargadas de Emerson)
    hero/
  logo/
```

> Ajustá nombres si hace falta, pero mantené el principio: **una carpeta = una
> responsabilidad**, y el contenido separado de los componentes.

## Git y deploy (IMPORTANTE)

- **No agregar `Co-Authored-By` a los commits de este repo.** Vercel cuenta a
  los co-autores como autores del commit y bloquea el deploy con "the commit
  author does not have contributing access to the project" — `noreply@anthropic.com`
  no es miembro del proyecto. Ya pasó con `8483b26` y `dd77e0a`.
- El deploy de producción sale de `main`, así que un commit bloqueado deja el
  sitio sin actualizar.

## Reglas de estilo/UX

- Estética institucional, sobria, con mucho aire. Ver `docs/03-sistema-de-diseno.md`.
- Nada de efectos llamativos. Transiciones sutiles (hover/fade) como máximo.
- Usar siempre los **tokens CSS** para color, tipografía y espaciado. Nunca
  hardcodear hex ni px sueltos si hay un token.
- Accesible: contraste correcto, foco visible, `alt` en imágenes, labels en inputs.
- Responsive real (desktop / tablet / mobile).

## Idioma y contenido

- Todo en español (rioplatense neutro, tono profesional).
- Los textos institucionales están en `docs/04`; los de productos en `docs/05`;
  los de servicios en `docs/06` (ojo: parte de servicios es **texto obligatorio,
  no modificable**).