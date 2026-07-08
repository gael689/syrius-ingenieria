# 02 · Estructura del sitio y navegación

Cada sección del menú es una **URL separada** (ruta propia en App Router).
Los ítems con submenú se despliegan en desktop (hover/click) y se expanden en el
menú mobile (acordeón).

## Menú principal

```
Inicio                         /
Empresa                        /empresa
Emerson                        /emerson
Servicios ▾                    /servicios
  ├─ Ingeniería                /servicios/ingenieria
  ├─ Mantenimiento de Válvulas /servicios/mantenimiento-valvulas
  └─ Instrumentos              /servicios/instrumentos
Productos ▾                    /productos
  ├─ Válvulas ▸                /productos/valvulas
  │    ├─ Válvulas de Control    /productos/valvulas/control
  │    ├─ Válvulas de Seguridad  /productos/valvulas/seguridad
  │    └─ Válvulas de Bloqueo    /productos/valvulas/bloqueo
  ├─ Automatización            /productos/automatizacion
  └─ Instrumentos de Medición ▸ /productos/instrumentos-de-medicion
       ├─ Caudal               /productos/instrumentos-de-medicion/caudal
       ├─ Temperatura          /productos/instrumentos-de-medicion/temperatura
       ├─ Presión              /productos/instrumentos-de-medicion/presion
       └─ Nivel                /productos/instrumentos-de-medicion/nivel
Contacto                       /contacto
```

## Notas de navegación

- **Servicios** y **Productos** tienen página "overview" propia (`/servicios`,
  `/productos`) además de las subpáginas. El overview muestra las categorías como
  tarjetas que enlazan a cada subpágina.
- **Válvulas** e **Instrumentos de Medición** son subcategorías con su propio
  overview y con sub-subpáginas. En el header pueden mostrarse como menú anidado
  (columna) o, para simplificar el desktop, un mega-menú de dos niveles.
- Sugerencia de header: **mega-menú** para "Productos" (columnas: Válvulas /
  Automatización / Instrumentos de Medición) que evita anidamientos profundos y
  se ve más institucional.
- **CTA de contacto** siempre visible en el header (botón "Contacto" o "Contactanos").
- Header con logo a la izquierda, navegación al centro/derecha. Sticky sutil.

## Footer

- Logo + breve descripción ("Representantes de Emerson en Bahía Blanca").
- Columnas: navegación principal, categorías de productos, contacto (dirección,
  teléfono, email, WhatsApp), link a LinkedIn.
- Franja inferior: © Syrius Ingeniería S.R.L. — año dinámico.

## Definición del menú en código

Modelar el menú como dato en `content/navegacion.ts` (array tipado) y que el Header
lo renderice. Así se agregan/quitan ítems sin tocar el componente. Ejemplo de forma:

```ts
export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};
```
