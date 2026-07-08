# 03 · Sistema de diseño

Dirección de arte: **institucional, sobrio, técnico, con mucho aire**. Moderno pero
calmo. La paleta sale del **logo** (navy + gris). Todo se implementa con
**CSS Variables** en `globals.css`.

## Paleta de color (derivada del logo)

Colores de marca medidos sobre el logo:

- **Navy / Indigo (primario):** `#29176D`
- **Gris pizarra (secundario):** `#89939D`

Escala funcional propuesta (navy como color de marca, gris para texto/UI, neutros
para superficies). Ajustable, pero mantener navy + gris como identidad.

```css
:root {
  /* Marca */
  --color-primary:        #29176D; /* navy del logo: headers, botones, acentos */
  --color-primary-600:    #221461; /* hover */
  --color-primary-700:    #1B1050; /* pressed / bloques oscuros */
  --color-primary-900:    #120A34; /* footer / secciones oscuras */
  --color-primary-050:    #EEEBF5; /* fondo tinte suave para bloques */

  /* Secundario / gris de marca */
  --color-slate:          #89939D; /* gris del logo: texto secundario, líneas */
  --color-slate-600:      #6B747D;
  --color-slate-300:      #C3C9CF;

  /* Neutros / superficies */
  --color-bg:             #FFFFFF; /* fondo principal */
  --color-bg-subtle:      #F6F7F9; /* secciones alternas */
  --color-surface:        #FFFFFF; /* tarjetas */
  --color-border:         #E4E7EC; /* bordes/divisores */

  /* Texto */
  --color-text:           #1A1B2E; /* texto principal (casi navy-negro) */
  --color-text-muted:     #5B6470; /* texto secundario */
  --color-text-invert:    #FFFFFF; /* sobre navy */

  /* Estado (usar con moderación) */
  --color-success:        #1E874B;
  --color-error:          #C0392B;
  --color-focus:          #4C3E9E; /* anillo de foco, tinte del navy */
}
```

Reglas de uso:
- **Navy** = color de acción y jerarquía (botones primarios, títulos de sección,
  franja "Representantes de Emerson", footer).
- **Gris pizarra** = apoyo (texto secundario, líneas, iconos, estados inactivos).
- **Fondo blanco** dominante; alternar con `--color-bg-subtle` para separar
  secciones sin recargar.
- Botón primario: fondo navy, texto blanco. Secundario: borde navy, texto navy,
  fondo transparente.
- No introducir colores nuevos vibrantes. Si hace falta un acento, usar un tinte
  del navy (`--color-focus`).

## Tipografía

Objetivo: legible, técnica, profesional. Dos opciones (elegir una y ser consistente):

- **Recomendada (moderna/neutra):** títulos y cuerpo con una sans geométrica/neutra
  tipo **Inter**, **Manrope** o **IBM Plex Sans** (esta última da un aire técnico
  muy acorde al rubro). Cargar con `next/font/google`.
- Alternativa con contraste editorial: títulos en una serif sobria + cuerpo sans.
  Solo si se quiere un tono más "corporativo clásico".

Escala tipográfica (rem, base 16px). Institucional = títulos con peso pero no
gigantes; buen interlineado; cuerpo cómodo (~17–18px).

```css
:root {
  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, sans-serif;

  --fs-display: 3.0rem;   /* hero (desktop). Mobile ~2.1rem */
  --fs-h1:      2.25rem;
  --fs-h2:      1.75rem;
  --fs-h3:      1.3rem;
  --fs-body:    1.0625rem; /* 17px */
  --fs-small:   0.9375rem; /* 15px */
  --fs-eyebrow: 0.8125rem; /* 13px, mayúsculas, tracking amplio */

  --lh-tight: 1.15;
  --lh-normal: 1.6;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
}
```

- **Eyebrow / kicker:** texto chico en mayúsculas con `letter-spacing` amplio y
  color navy o gris, arriba de cada título de sección. Recurso institucional clave.
- Títulos con `--fw-semibold`/`--fw-bold` y `--lh-tight`. Cuerpo con `--lh-normal`.
- Ancho de línea de lectura máximo ~68–72ch para bloques de texto.

## Espaciado y layout

```css
:root {
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-6: 1.5rem;  --space-8: 2rem;
  --space-12: 3rem;    --space-16: 4rem;   --space-24: 6rem;

  --container-max: 1200px;
  --container-pad: 1.25rem;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;

  --shadow-sm: 0 1px 2px rgba(18,10,52,.06);
  --shadow-md: 0 6px 20px rgba(18,10,52,.08);
}
```

- **Contenedor** centrado, máx `1200px`, con padding lateral. Componente `Container`.
- **Ritmo vertical generoso:** secciones con `padding-block` amplio
  (`--space-24` desktop). El aire es parte de la estética.
- **Grillas** de 2–3–4 columnas para tarjetas de productos/servicios; colapsan a 1
  en mobile.
- Bordes suaves (`--radius-md`), sombras muy sutiles solo en tarjetas al hover.

## Componentes base a crear (Fase 1)

- `Container` — ancho máximo + padding.
- `Section` — wrapper con padding vertical y variante de fondo (`default` / `subtle`
  / `dark` navy).
- `SectionHeading` — eyebrow + título + subtítulo opcional, alineación configurable.
- `Button` — variantes `primary` / `secondary` / `ghost`; tamaños `md` / `lg`.
- `Card` — superficie con borde, radio y sombra al hover.
- `Badge` — pill chica (ej. "Emerson", "En stock").

## Movimiento

- Transiciones sutiles: `transition: 150–200ms ease` en hover de botones, links y
  tarjetas (leve elevación de sombra o cambio de color).
- Opcional: aparición suave (fade/translate 8px) al entrar secciones al viewport,
  **discreta**. Nada de parallax, autoplay agresivo ni animaciones llamativas.
- Respetar `prefers-reduced-motion`.
