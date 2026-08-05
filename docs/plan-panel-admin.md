# Plan — Panel autoadministrable (Supabase)

> **Estado: TERMINADO Y EN PRODUCCIÓN.** Las 6 fases están completas. El proyecto
> de Supabase existe (`Syrius`, región sa-east-1), las migraciones y el seed están
> aplicados, el bucket `media` creado, y el sitio público **ya lee de la base**.
> El dominio `syriusingenieria.com.ar` apunta a Vercel y el formulario de contacto
> envía por Resend con el dominio verificado.
>
> Lo que sigue abajo es el plan original, que se conserva como registro de las
> decisiones de diseño. Para el estado actual del sitio ver
> `entregable-cliente/INFORME-WEB.md` y `entregable-cliente/INFORME-SEO-GEO.md`.

## Cierre: qué cambió respecto del plan

- **El sitio público ya no lee `content/*.ts`** para productos, servicios,
  destacados, clientes ni LinkedIn: todo sale de Supabase. Se borraron
  `content/productos.ts`, `content/servicios-pagina.ts` y `content/navegacion.ts`,
  y las 20 páginas estáticas de productos.
- **Se construyó el catch-all** `app/(site)/productos/[[...slug]]/page.tsx` (fase 3)
  y el **menú dinámico** del Header y del Footer.
- **Hizo falta un cliente de Supabase sin cookies** (`lib/supabase/static.ts`): el
  cliente con sesión (`server.ts`) llama a `cookies()` y volvía dinámicas las
  páginas públicas, rompiendo el prerender. Con el cliente estático, las 30 rutas
  siguen siendo `○`/`●` en el build.
- **Se sumó SEO/GEO** que no estaba en el plan original: `app/sitemap.ts`,
  `app/robots.ts`, JSON-LD (`lib/seo/schemas.ts`), canónicas, Open Graph y 404 propia.
- **Pendiente del plan que NO se hizo**: la vista previa "Nivel 2" (página completa
  en iframe con selector escritorio/celular). La vista previa Nivel 1 sí está en los
  5 módulos.

---

**El sitio público conserva su diseño intacto**: los componentes visuales son los
mismos, solo cambió de dónde vienen los datos. La reorganización de archivos fue el
grupo de rutas `app/(site)/` para el sitio y `app/(admin)/` para el panel, cada uno
con su propio layout raíz (`<html>/<body>` propio) — es el mecanismo de Next.js para
que `/admin` tenga su propia interfaz sin el Header/Footer del sitio. Ninguna URL
pública cambió.

## Qué hay construido, módulo por módulo

| Módulo | Listar/reordenar/publicar/borrar | Alta y edición | Vista previa en vivo |
|---|---|---|---|
| **Servicios** | ✅ | ✅ | ✅ sección completa (`ServicioSeccion`, el componente real) |
| **Productos** (árbol de categorías) | ✅ árbol anidado con indentación | ✅ | ✅ tarjeta (`SolutionCard`) + ficha de marca (`CategoriaDetalle`) si es hoja |
| **Productos destacados** | ✅ | ✅ con foto | ✅ tarjeta del carrusel (`DestacadoCard`) |
| **Logos de clientes** | ✅ | ✅ con logo + invertir + tamaño | ✅ tarjeta de logo (`LogoCard`) |
| **LinkedIn** | ✅ | ✅ | ✅ iframe real del post — confirma si el link embebe antes de guardar |

Todos comparten: guardado con Server Actions, publicar/ocultar y reordenar con
respuesta optimista, confirmación explícita antes de borrar (con el conteo real de
subcategorías en el caso de Productos), y cero archivos huérfanos en Storage (punto 7.1:
vista previa con `URL.createObjectURL` local hasta guardar, subida real recién al
guardar, triggers SQL que limpian el archivo cuando se borra o se reemplaza una imagen).

## Dónde vive cada cosa

```
supabase/migrations/0001_init.sql   -- 5 tablas, RLS, triggers de ruta y de limpieza de Storage
supabase/seed.sql                   -- todo el contenido actual del sitio, listo para cargar

lib/supabase/{client,server,proxy,env}.ts
lib/cms/database.types.ts           -- tipos de la base (a mano; luego los reemplaza `supabase gen types`)
lib/cms/types.ts                    -- tipos de dominio + ResultadoAccion
lib/cms/slug.ts                     -- generarSlug / esSlugValido
lib/cms/storage.ts                  -- subirImagen / urlDeImagen / limpieza si falla el guardado
lib/linkedin.ts                     -- normalizarLinkedIn (los 4 formatos del punto 1)
lib/cms/{servicios,categorias,destacados,clientes,linkedin}.ts        -- queries
lib/cms/mutations/{servicios,categorias,destacados,clientes,linkedin,auth}.ts  -- Server Actions

proxy.ts                            -- matcher solo `/admin/**`

app/(site)/**                       -- el sitio público, intacto, sigue en content/*.ts
app/(admin)/admin/
  layout.tsx                        -- layout raíz propio del panel
  login/page.tsx
  (panel)/layout.tsx                -- getUser() real + AdminShell, fuerza dynamic
  (panel)/page.tsx                  -- dashboard
  (panel)/servicios/**
  (panel)/productos/**              -- árbol, con ?padre=<id> para agregar adentro de una sección
  (panel)/destacados/**
  (panel)/clientes/**
  (panel)/linkedin/**

components/admin/**                 -- AdminShell, Campo, BotonAdmin, SubidorImagen,
                                        ConfirmarBorrado, EstadoPublicado, ControlesOrden,
                                        Mensaje, EncabezadoPantalla + carpeta por módulo
                                        (productos/, destacados/, clientes/, linkedin/)
                                        con su Formulario y su vista previa
```

**Refactors chicos al sitio público**, todos puramente de extracción/props, verificados
contra el build (nada cambió visualmente): `DestacadoCard` salió de `ProductosDestacados.tsx`,
`LogoCard` de `Clientes.tsx`, `LinkedInPostEmbed` de `LinkedInFeed.tsx` — los tres para
poder reusar exactamente el mismo componente en la vista previa del panel. `SolutionCard`,
`CategoriaDetalle`, `DestacadoCard` y `LogoCard` ganaron una prop `unoptimized` (default
`false`, no cambia nada en el sitio) para que la vista previa funcione con una imagen
recién elegida (URL `blob:` local, que el optimizador de `next/image` no puede procesar).

## Qué falta (todo depende de tener la cuenta — fase 6)

- Cargar `0001_init.sql` + `seed.sql`, crear usuarios, variables de entorno (checklist
  del punto 10, sin cambios).
- Recién ahí: pasar el sitio público a leer de la base (hoy sigue en `content/*.ts` a
  propósito, para no depender de credenciales que no existen) y borrar `content/productos.ts`
  y `content/servicios-pagina.ts`.
- El catch-all `app/(site)/productos/[[...slug]]/page.tsx` (fase 3 del plan original)
  **no se construyó todavía**, a propósito: convivir con las 20 páginas estáticas actuales
  generaría un conflicto de rutas en Next. Se agrega en el mismo paso en que se borran esas
  páginas, ya con la base cargada y verificada.
- El menú dinámico del Header (hoy sigue armado a mano en `content/navegacion.ts`) se
  conecta en ese mismo paso.
- Vista previa "Nivel 2" (página completa en iframe, escritorio/celular) — fase 5, pulido.
- Subir las fotos que hoy están en `/public/images` al bucket — opcional, no bloqueante.

## 0. Alcance

Lo que el cliente va a poder gestionar (según lo presupuestado):

| Módulo | Qué edita | Dónde impacta hoy |
|---|---|---|
| **Servicios** | crear / editar / eliminar / reordenar | `/servicios` + submenú del Header |
| **Productos** | crear / editar / eliminar categorías, subcategorías y fichas, a cualquier nivel | `/productos/**` (20+ páginas) + menú del Header |
| **Productos destacados** | crear / editar / eliminar / reordenar | carrusel de `/emerson` |
| **Logos de clientes** | crear / editar / eliminar / reordenar | sección "Empresas que eligen trabajar con nosotros" en `/empresa` |
| **LinkedIn** | pegar links de publicaciones, reordenar, borrar | cierre del Inicio |

Requisito transversal, con el mismo peso que cualquier funcionalidad: **la interfaz tiene
que ser obvia, grande, explicada y rápida.** No es terminación estética, es criterio de
diseño — está desarrollado en el punto 6.1 y se aplica a todas las pantallas sin excepción.
La vista previa de lo que cargan (punto 7) es parte de eso.

**Fuera de alcance** (queda hardcodeado, presupuesto aparte si lo piden después):
textos de Inicio / Empresa / Emerson, las 8 tarjetas de marcas Emerson + carrusel de logos de marcas,
datos de contacto, y el formulario de contacto (envío de mails: lo conectás vos).

---

## 1. LinkedIn: sí, funciona con el link

Respuesta corta: **sí**, alcanza con que peguen el link de la publicación.

El embed de LinkedIn es un iframe a
`https://www.linkedin.com/embed/feed/update/urn:li:activity:{ID}`, y ese `{ID}` está
dentro de la URL normal de cualquier post. El panel va a aceptar los 4 formatos que
puede llegar a pegar el cliente y normalizarlos solo:

| Lo que pega | Ejemplo |
|---|---|
| URL del post | `linkedin.com/posts/syrius-ingenieria_algo-activity-7472637529163354112-AbCd` |
| URL del feed | `linkedin.com/feed/update/urn:li:activity:7472637529163354112/` |
| Código embed completo (botón "Insertar" de LinkedIn) | `<iframe src="…/embed/feed/update/…">` |
| URL de embed ya armada | `linkedin.com/embed/feed/update/urn:li:share:7471203637755703296` |

Se guardan dos campos: `url_post` (lo que pegaron, para que lo reconozcan) y
`embed_url` (el normalizado, que es el que se renderiza).

⚠️ Salvedad honesta: hay posts (algunos videos, posts de terceros, contenido restringido)
que LinkedIn no deja embeber. Por eso el panel muestra **la vista previa real en vivo,
dentro del formulario, antes de guardar**: si se ve, funciona; si no, se dan cuenta ahí
mismo y no lo publican. Sin esa previsualización estaríamos adivinando.

Los dos posts actuales usan URNs `ugcPost` y `share` (los que da el botón "Insertar"),
así que conviene sugerirles ese botón como camino recomendado en el texto de ayuda del campo.

---

## 2. Modelo de datos

Todo en un único proyecto de Supabase, esquema `public`. Un archivo de migración
(`supabase/migrations/0001_init.sql`) y un `supabase/seed.sql` con **el contenido actual
del sitio ya volcado** (los productos, servicios, destacados, clientes y links de LinkedIn
que hoy viven en `content/*.ts`). Cuando tengas la cuenta, corrés los dos archivos y la
base queda cargada exactamente con lo que se ve hoy online.

### `categorias` — el árbol de Productos (auto-referencia)

Reemplaza `content/productos.ts`. Un solo registro sirve para las dos cosas que hoy son
componentes distintos: una **rama** (grilla de hijos, hoy `CategoriaGrid`) o una **hoja**
(ficha con marca y catálogo, hoy `CategoriaDetalle`).

```
id            uuid pk
parent_id     uuid null → categorias(id)     -- null = primer nivel bajo /productos
slug          text        -- segmento de URL: "valvulas"
ruta          text unique -- "elementos-finales-de-control/valvulas/control" (trigger)
tipo          text        -- 'rama' | 'hoja'
orden         int
publicado     bool

-- tarjeta en la grilla del padre
nombre        text        -- "Válvulas de Control"
resumen       text        -- texto corto de la tarjeta

-- página propia
titulo_pagina text
lead          text
imagen        text
imagen_alt    text

-- solo hojas (ficha)
marca         text
descripcion   text        -- admite **negrita**, igual que hoy
catalogo_url  text

-- solo ramas
columnas      smallint default 3   -- 2 o 3 (hoy /elementos-finales-de-control usa 2)

-- opcionales, heredables
cta_titulo    text null   -- si es null, hereda del padre
cta_texto     text null
seo_title     text null
seo_desc      text null
```

Detalles que resuelve el esquema:

- `unique nulls not distinct (parent_id, slug)` → no puede haber dos hermanos con el mismo slug.
- `ruta` la mantiene un trigger: al crear, al renombrar el slug y al mover una rama,
  recalcula la ruta de todos sus descendientes. Es lo que hace que el catch-all resuelva
  una URL con **una sola consulta** en vez de recorrer el árbol.
- `on delete restrict` en `parent_id`: no se puede borrar una categoría con hijos sin
  vaciarla antes (el panel lo avisa con un mensaje claro, no con un error de base).
- CTA heredable: hoy todas las páginas de válvulas repiten el mismo CTA. Lo cargan una vez
  en la rama y las hojas lo heredan; si quieren pisarlo en una hoja puntual, lo escriben ahí.

### `servicios`

```
id uuid pk · slug · titulo · texto · bullets text[] · orden · publicado
texto_bloqueado bool default false
```

`texto_bloqueado` marca los 3 servicios cuyo texto es **obligatorio y no modificable**
(docs/06). No los bloquea por la fuerza —son sus textos—, pero el panel muestra un aviso
visible en ese campo para que nadie los reescriba por error.

### `productos_destacados`

```
id uuid pk · slug · nombre · descripcion · imagen · orden · publicado
```

El slug se sigue usando para el `key` del carrusel; el link de WhatsApp se arma solo con
el nombre, como ahora.

### `clientes`

```
id uuid pk · nombre · logo · invertir bool · escala numeric default 1 · orden · publicado
```

`invertir` y `escala` hoy están hardcodeados en el componente (`escalasPorLogo`) — pasan a
la base como dos controles del formulario, con vista previa del logo sobre la tarjeta
blanca real para que ajusten el tamaño viendo el resultado.

### `linkedin_posts`

```
id uuid pk · url_post · embed_url · titulo · orden · publicado
```

### Seguridad (RLS)

- RLS activado en las 5 tablas.
- `SELECT` para `anon`: solo filas con `publicado = true`.
- `INSERT / UPDATE / DELETE`: solo `authenticated`. No se usa la *service role key* en
  ningún lado — el panel escribe con la sesión del usuario y la base valida.
- Sin registro público: los usuarios los creás vos desde el dashboard de Supabase.

### Storage

Bucket público `media`, con carpetas `productos/`, `destacados/`, `clientes/`, `servicios/`.
Lectura pública, escritura solo `authenticated`. Las imágenes que ya están en `/public`
siguen funcionando: el helper de imagen acepta tanto una ruta local (`/images/…`) como una
URL de Storage, así que la migración de fotos puede ser gradual o no hacerse nunca.

**Cero archivos huérfanos, en los dos sentidos que importan** (ver detalle completo en el
punto 7.1):

1. **Si cancelan un formulario, no queda nada subido.** La vista previa mientras completan
   el formulario usa una URL local del navegador (`URL.createObjectURL`), no un upload real.
   El archivo se sube a Storage recién dentro del mismo paso que guarda el registro. Si
   cierran la pestaña, salen sin guardar o hay un error, no se subió nada — no hay nada que
   limpiar.
2. **Si borran un producto, destacado, cliente o categoría, su imagen se borra con él.**
   Un trigger SQL `AFTER DELETE` en cada tabla con imagen borra el archivo correspondiente
   de `storage.objects` en la misma transacción. Funciona borren desde el panel, desde el
   SQL Editor de Supabase, o en cascada (por ejemplo, al vaciar una categoría con varias
   fichas adentro) — la limpieza está en la base, no depende de que el código del panel sea
   el único camino de borrado.

---

## 3. Autenticación y protección del panel

- Supabase Auth, email + contraseña. `@supabase/ssr` para manejar la sesión por cookies.
- `proxy.ts` en la raíz (en Next 16 el middleware se llama **Proxy**): refresca la sesión y
  redirige a `/admin/login` si no hay sesión. Es un chequeo optimista.
- **Además**, verificación real en `app/admin/layout.tsx` con `getUser()` en el servidor —
  la documentación de Next es explícita en que el proxy no alcanza como capa de autorización.
- `/admin` excluido del sitemap y con `robots: noindex`.

---

## 4. Capa de datos (`lib/cms/`)

Una sola puerta de entrada a los datos, para que ni las páginas públicas ni el panel
hablen con Supabase directamente:

```
lib/supabase/client.ts     -- browser
lib/supabase/server.ts     -- server components / actions (cookies)
lib/cms/types.ts           -- Categoria, Servicio, Destacado, Cliente, LinkedInPost
lib/cms/categorias.ts      -- getArbol(), getPorRuta(), getHijos(), getRutasPublicadas()
lib/cms/servicios.ts
lib/cms/destacados.ts
lib/cms/clientes.ts
lib/cms/linkedin.ts
lib/cms/mutations/*.ts     -- Server Actions (crear/editar/borrar/reordenar)
lib/linkedin.ts            -- normalizar link → embed_url
```

Tipos generados con `supabase gen types typescript` cuando exista el proyecto; mientras
tanto, los tipos se escriben a mano en `types.ts` con la misma forma (el generador después
solo confirma).

---

## 5. Cambios en el sitio público

### Productos: 20+ páginas → 1 ruta

```
app/productos/[[...slug]]/page.tsx
```

- Sin slug → overview (`/productos`).
- Slug que resuelve a una **rama** → `PageHeader` + `CategoriaGrid` con sus hijos + `CTABand`.
- Slug que resuelve a una **hoja** → `PageHeader` + `CategoriaDetalle` + `CTABand`.
- No resuelve → `notFound()`.
- `generateStaticParams()` prerenderiza todas las rutas publicadas; `generateMetadata()`
  arma el SEO desde la base.
- Se borran las 20 `page.tsx` de productos y `content/productos.ts` (recién cuando la base
  esté cargada y verificada, no antes).

Los componentes `CategoriaGrid`, `CategoriaDetalle`, `SolutionCard`, `PageHeader` y
`CTABand` **no se tocan**: solo cambian de dónde vienen los props. La estética queda idéntica.

### Menú del Header

`content/navegacion.ts` deja de tener el árbol de Productos y Servicios hardcodeado: se
arma desde la base en el layout raíz. Los ítems fijos (Inicio, Empresa, Emerson, Contacto)
siguen en el archivo. Consecuencia directa: crean una categoría y aparece sola en el
menú de escritorio y en el acordeón mobile.

### Resto

- `/servicios`: itera sobre `servicios` ordenados, alternando el color de fondo por índice
  (hoy está escrito a mano `default/subtle/default/subtle`).
- `ProductosDestacados`, `Clientes`, `LinkedInFeed`: pasan a recibir sus datos por props
  desde un Server Component padre. Los tres siguen siendo el mismo componente visual.

### Caché y revalidación

- ISR: `export const revalidate = 3600` en el layout raíz (aplica a todo el sitio).
- Cada Server Action que guarda llama a `revalidatePath()` de las rutas afectadas +
  `revalidatePath('/', 'layout')` cuando cambia algo del menú.
- Resultado: el cliente guarda y el cambio se ve en segundos, sin redeploy, y las visitas
  normales siguen sirviéndose desde caché estático.
- No se activa `cacheComponents` por ahora: cambia el modelo de renderizado de todo el
  sitio y no hace falta para este volumen de contenido.

---

## 6. El panel (`/admin`)

Mismo sistema de diseño del sitio (tokens de `globals.css`, Tailwind v4), sin librerías de
UI nuevas.

### 6.1 Principio rector: que no haga falta explicarles nada

El panel lo van a usar personas que no son técnicas, cada tanto, sin acordarse de la vez
anterior. **La interfaz tiene que explicarse sola.** Esto no es un detalle de terminación:
es el criterio con el que se decide cada pantalla. Ante la duda entre "más compacto" y
"más claro", gana claro siempre.

**Todo grande.** El panel usa una escala tipográfica mayor que la del sitio público:

| Elemento | Tamaño |
|---|---|
| Título de pantalla | 36–40 px |
| Título de sección / tarjeta | 24 px |
| Etiqueta de campo | 18 px, semibold |
| Texto dentro de los inputs | 18 px |
| Texto de ayuda debajo del campo | 16 px (no 12 px gris: se tiene que **leer**) |
| Botones | 18 px, 56 px de alto |
| Alto de inputs | 56 px |
| Área clicable mínima | 48 × 48 px |
| Ancho máximo de un formulario | 720 px, **un campo por fila** |

**Cada cosa dice qué es, dónde se ve y cómo funciona:**

- Cada pantalla arranca con un bloque de encabezado que explica en dos renglones qué
  controla esa sección y **en qué parte del sitio aparece** (ej.: *"Estos logos se muestran
  en la sección 'Empresas que eligen trabajar con nosotros' de la página Empresa"*), con un
  link "Ver en el sitio" al lado.
- Cada campo tiene **texto de ayuda permanente debajo**, no un tooltip ni un placeholder
  que desaparece al escribir. Ej.: *Bajada — "El párrafo que se lee debajo del título
  grande, sobre la foto de portada. Ideal: 2 o 3 renglones."*
- **Cero tecnicismos.** Traducción obligatoria en toda la interfaz:

  | En la base | En el panel |
  |---|---|
  | slug | Dirección de la página (se completa sola) |
  | publicado | Visible en el sitio / Oculto |
  | orden | Posición |
  | rama | Sección con subcategorías adentro |
  | hoja | Página de producto |
  | `catalogo_url` | Link al catálogo de Emerson |
  | `parent_id` | Está dentro de… |

- Los **estados vacíos enseñan**: una sección sin ítems no muestra una tabla vacía, muestra
  *"Todavía no cargaste ningún servicio. Cada servicio que agregues aparece como una sección
  propia en la página Servicios y en el menú de arriba."* + el botón de crear.
- Los **errores dicen qué hacer**: no "violación de restricción única", sino *"Ya existe una
  categoría con ese nombre dentro de Válvulas. Probá con otro nombre."*
- Las **confirmaciones de borrado** dicen exactamente qué se va a borrar y qué consecuencias
  tiene: *"Vas a eliminar 'Válvulas de Control'. La página `/productos/…/control` va a dejar
  de existir y desaparece del menú. Esto no se puede deshacer."*
- Después de guardar, el mensaje de éxito dice **dónde verlo**: *"Guardado. Ya está online
  en /productos/…"* con el link.

**Y rápido.** "Rápido" acá significa que nunca se quedan mirando una pantalla en blanco:

- Guardado con Server Actions, sin recargar la página.
- Publicar/ocultar y subir/bajar de posición responden **al instante** (`useOptimistic`):
  la interfaz se actualiza sola y confirma después contra la base. Si falla, vuelve atrás
  y avisa.
- Nada de spinners de pantalla completa: skeletons solo en la primera carga de cada lista.
- Prefetch de las pantallas del panel al pasar el mouse.
- Barra de acciones fija abajo con el botón **Guardar** siempre visible, sin scrollear.
- Aviso al salir con cambios sin guardar.
- Subida de imágenes con barra de progreso real y vista previa apenas termina.

### 6.2 Mapa de pantallas

Pensado para dos personas que no son técnicas: pocas opciones, textos de ayuda
en cada campo, confirmación antes de borrar.

```
/admin/login
/admin                    -- accesos directos a los 5 módulos
/admin/productos          -- árbol expandible, con acciones por nodo
/admin/productos/nuevo?padre=<id>
/admin/productos/[id]
/admin/servicios          -- lista ordenable
/admin/servicios/[id] · /nuevo
/admin/destacados         -- lista con miniatura
/admin/destacados/[id] · /nuevo
/admin/clientes           -- grilla de logos como se ven en el sitio
/admin/clientes/[id] · /nuevo
/admin/linkedin           -- lista + campo de link con vista previa en vivo
```

Componentes del panel (`components/admin/`): `AdminShell` (barra lateral + topbar),
`Tabla`, `Campo` (input/textarea/select con label, ayuda y error), `SubidorImagen`
(drag & drop a Storage + vista previa + reemplazo), `ControlesOrden` (subir/bajar —
más confiable que drag & drop y sin dependencias), `ConfirmarBorrado`, `Toast`,
`EstadoPublicado`.

Formularios con **Server Actions + `useActionState`** (React 19) y validación con **zod**
en el servidor. Reglas de negocio que valida el panel, no la intuición del usuario:

- slug único entre hermanos y auto-generado desde el nombre (editable);
- una hoja no puede tener hijos; una rama sin hijos publicados avisa que va a quedar vacía;
- no se puede borrar una categoría con hijos (dice cuántos y cuáles);
- imagen obligatoria en categorías y destacados (si no, la tarjeta se rompe visualmente);
- `catalogo_url` tiene que ser una URL válida;
- vista previa del logo/imagen tal como se va a ver en el sitio, no un thumbnail genérico.

Botón **"Ver en el sitio"** en cada formulario, que abre la página pública correspondiente.

---

## 7. Vista previa de lo que están cargando — análisis de viabilidad

**Veredicto: viable, y sale más barato de lo que parece.** Es la pieza que más aporta a
"que se entienda perfecto", porque reemplaza toda explicación por el resultado real.

### Por qué es viable acá

Los componentes visuales del sitio ya están escritos como **componentes puros**: reciben
props y no consultan datos por su cuenta. Lo verifiqué uno por uno — `SolutionCard`,
`CategoriaDetalle`, `PageHeader`, `ServicioSeccion`, `CTABand` y la tarjeta de logo no
tienen nada de servidor adentro. Eso significa que el panel puede importar **el mismo
componente que usa el sitio** y alimentarlo con lo que el usuario está escribiendo, sin
duplicar ni una línea de estilos. La vista previa no es una imitación: es el componente real.

Dos ajustes chicos de refactor, alineados con la convención del proyecto (un archivo = una
responsabilidad):

- `LogoCard` hoy vive adentro de `Clientes.tsx` → se extrae a su propio archivo.
- La tarjeta del carrusel de destacados está escrita en línea dentro del `.map()` → se
  extrae como `DestacadoCard`.

Detalle resuelto de antemano: las animaciones de entrada (`Reveal`, framer-motion)
envuelven a las tarjetas **desde afuera**, no están adentro. Así que la vista previa usa
las tarjetas sin `Reveal` y no hay riesgo de que el contenido quede invisible o parpadee
mientras escriben.

### Los dos niveles que propongo

**Nivel 1 — Vista previa en vivo, al lado del formulario (sin guardar).**
Columna derecha fija que se actualiza mientras tipean. Aplica a los 5 módulos:

| Módulo | Qué se previsualiza |
|---|---|
| Productos | la tarjeta como se va a ver en la grilla del padre + la ficha de marca/catálogo |
| Servicios | la sección completa con el título, el texto y los bullets |
| Destacados | la tarjeta del carrusel, con el botón de WhatsApp |
| Clientes | el logo sobre la tarjeta blanca real, con los controles de invertir y escala aplicados en vivo |
| LinkedIn | el iframe real del post (es lo que confirma que el link embebe bien) |

Es instantáneo, no toca la base y no requiere guardar. Costo: bajo.

**Nivel 2 — Vista previa de la página completa, en un `<iframe>`, con selector escritorio /
celular.** Aplica a categorías y servicios. Va en un `<iframe>` y no incrustado directo por
una razón concreta: los breakpoints de Tailwind miden el **viewport**, no el contenedor. Si
metemos la página dentro de una columna angosta del panel, se vería con estilos de
escritorio dentro de un ancho de celular y el resultado sería engañoso. Dentro de un
iframe, el viewport es el ancho del iframe: se ve **exactamente** como se va a ver, y el
botón "celular / escritorio" pasa a ser un cambio de ancho del iframe. Cero CSS especial.

Este nivel muestra **lo último guardado**, no lo que están escribiendo. Los dos niveles
juntos cubren el 100% del caso: escribís y ves la tarjeta cambiar al instante (nivel 1),
guardás y ves la página entera como queda publicada (nivel 2).

### Lo que descarté, y por qué

**Draft Mode de Next** (guardar como borrador y previsualizar la página real sin publicar).
Es lo "correcto" para un CMS grande y da fidelidad total antes de publicar, pero acá suma
un estado nuevo (borrador vs. publicado) que el cliente tiene que entender y administrar, y
un round-trip al servidor por cada cambio — o sea, más lento y más confuso, justo lo
contrario de lo que pediste. Con el toggle **Visible en el sitio / Oculto** que ya está en
el modelo se consigue lo mismo con un concepto en vez de dos: crean la categoría oculta,
la dejan como quieren, la publican.

### 7.1 Imágenes en la vista previa, sin dejar archivos sueltos

Requisito explícito: **nunca** tiene que quedar un archivo en Storage que no pertenezca a
un registro guardado. La solución no es "subir y después limpiar" — es no subir hasta que
corresponde:

- **Mientras completan el formulario:** el campo de imagen usa `URL.createObjectURL(archivo)`,
  una URL que genera el propio navegador apuntando al archivo que ya está en su disco. Es
  instantánea (cero red), se ve pixel por pixel igual que la imagen final, y no toca
  Storage para nada. Si cancelan, cierran la pestaña o nunca aprietan Guardar, no pasó nada
  del lado del servidor.
- **Al apretar Guardar:** el Server Action recién ahí sube el archivo a Storage y, con la
  URL que devuelve, crea o actualiza el registro en la misma operación. Si el guardado en
  la base fallara después de subir el archivo (caso raro, ej. se cae la conexión a mitad de
  camino), el propio Server Action borra el archivo que acaba de subir antes de mostrar el
  error — no deja resto.
- **Al reemplazar una imagen ya guardada:** se sube la nueva, se actualiza el registro y
  recién con eso confirmado se borra la anterior. Nunca se borra antes de tener el
  reemplazo asegurado.
- **Al borrar el registro:** el trigger de base de datos descrito en el punto 2 (Storage)
  se encarga solo, así el borrado sea desde el panel o desde cualquier otro lado.

Con esto la regla es simple y se cumple siempre: **existe en Storage si y solo si existe
un registro guardado que lo referencia.**

### Otras condiciones y costos

- **Restricción a mantener:** los componentes del sitio tienen que seguir siendo puros. Si
  en el futuro alguien mete una consulta a la base adentro de una tarjeta, rompe la vista
  previa. Queda anotado como convención.
- **Peso:** el panel carga los componentes del sitio y framer-motion. Son unos pocos KB y
  el panel no es una página pública — no afecta el rendimiento del sitio.
- **Esfuerzo:** el nivel 1 es aproximadamente medio día por módulo una vez armado el primero
  (el patrón se repite); el nivel 2 es una ruta protegida `/admin/preview/...` y un
  componente de iframe, se hace una vez y sirve para los dos módulos.

---

## 8. Dependencias nuevas

Solo tres, todas livianas: `@supabase/supabase-js`, `@supabase/ssr`, `zod`.

Y en `next.config.ts`: `images.remotePatterns` para
`https://<ref>.supabase.co/storage/v1/object/public/**`.

---

## 9. Fases de trabajo

| # | Fase | Qué entrega | Estado |
|---|---|---|---|
| 1 | **Fundaciones** | deps, `lib/supabase`, `lib/cms` (tipos + queries), `0001_init.sql`, `seed.sql` con todo el contenido actual, `proxy.ts`, login, `AdminShell` con la escala tipográfica grande del punto 6.1 | ✅ hecho |
| 2 | **Servicios** | panel completo + vista previa en vivo. Módulo chico a propósito: valida de punta a punta el patrón de formulario, ayuda, preview y guardado que después se repite en todos | ✅ hecho |
| 3 | **Productos** | árbol en la base, panel del árbol (crear/editar/mover/publicar/borrar, con validación rama/hoja y CTA heredable), vista previa de tarjeta y de ficha | ✅ hecho el panel. El catch-all público `[[...slug]]` y el menú dinámico quedan para la fase 6 — no pueden convivir con las páginas estáticas actuales sin conflicto de rutas, ver más abajo |
| 4 | **Destacados + Clientes + LinkedIn** | los 3 módulos restantes, con el normalizador de links, subidor de imágenes y la vista previa | ✅ hecho |
| 5 | **Imágenes, vista previa de página completa y pulido** | Storage + subidor ✅ (los 4 módulos con imagen ya lo usan); iframe escritorio/celular y estados de error definitivos: pendiente | parcial |
| 6 | **Conexión (tuya)** | ver checklist | pendiente |

Las fases 2 a 5 se pueden desarrollar y revisar visualmente sin credenciales; lo único que
no se puede hacer es guardar de verdad hasta la fase 6.

---

## 10. Checklist de conexión (cuando tengas la cuenta)

1. Crear el proyecto en Supabase (región **sa-east-1**, São Paulo — la más cercana).
2. Correr `supabase/migrations/0001_init.sql` y después `supabase/seed.sql` desde el SQL Editor.
3. Crear el bucket `media` (público) y aplicar las políticas del final del `0001_init.sql`.
4. Crear los usuarios del cliente en Authentication → Users. **Desactivar el registro público.**
5. Variables de entorno (local en `.env.local` y en Vercel, los 3 entornos):
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Verificar el sitio contra la base, y recién ahí borrar `content/productos.ts`,
   `content/servicios-pagina.ts` y las partes migradas de `emerson-pagina.ts` /
   `empresa-pagina.ts` / `home.ts`.
7. Opcional: subir las imágenes de `/public/images` al bucket. No es necesario —
   las rutas locales siguen funcionando.

**Costo:** el plan gratuito de Supabase alcanza y sobra para este sitio (500 MB de base,
1 GB de storage). El único riesgo del plan free es que pausa el proyecto tras 7 días sin
actividad; con el sitio en producción consultando la base eso no pasa.

---

## 11. Riesgos y decisiones a confirmar

- **La fase 3 toca el corazón del sitio.** Se borran 20 páginas y se reemplazan por una.
  Se hace en una rama aparte y se revisa ruta por ruta contra producción antes de mergear.
- **Ventana sin base.** Entre que se mergea el código y que cargás las credenciales, el
  sitio no puede construir. Por eso la fase 6 es un solo paso y va inmediatamente después
  del merge — o se mergea directamente con las credenciales ya cargadas en Vercel.
- **Mientras se desarrolla sin credenciales, el sitio público no se toca.** El código de
  `/admin` y `lib/cms`/`lib/supabase` se escribe y se prueba de forma aislada (rutas propias,
  sin login válido nada se puede guardar de verdad); las páginas públicas (`/servicios`,
  `/productos/**`, el menú del Header) siguen leyendo de `content/*.ts` hasta que, en la
  fase 6, se verifique el sitio contra la base ya cargada. Así el build y el sitio en
  producción no dependen en ningún momento de que las credenciales ya existan.
- **Textos obligatorios de servicios** (docs/06): quedan editables porque son del cliente,
  con un aviso en el panel. Si preferís bloquearlos de verdad, se hace de solo lectura.
- **Marcas Emerson** (las 8 tarjetas + el carrusel de logos) no están en el presupuesto,
  pero son el mismo patrón que "clientes": si las querés sumar, es media fase 4.
