# Manual del panel — Syrius Ingeniería SRL

Guía de uso del panel de administración del sitio web (`/admin`). Está pensada
para que puedas cargar y actualizar el contenido del sitio sin necesitar a
nadie técnico.

> **Nota de esta versión:** el panel ya guarda todo lo que cargues en la base
> de datos real, lista para publicarse. Falta un último paso técnico (conectar
> el sitio público para que lea esa información) antes de que los cambios se
> vean reflejados en `syriusingenieria.com.ar`. Este manual sirve para que
> pruebes el panel y te familiarices con él; te avisamos apenas quede
> conectado del todo.

---

## 1. Cómo entrar

1. Andá a `syriusingenieria.com.ar/admin`.
2. Ingresá con el email y la contraseña que te dieron.
3. Si te equivocás, el panel te avisa con un mensaje claro (no hace falta
   reintentar a ciegas).

Si en algún momento te olvidás la contraseña, pedinos que te la
restablezcamos desde el sistema.

Al terminar, tocá **Cerrar sesión** arriba a la derecha — sobre todo si usás
una computadora compartida.

---

## 2. Cómo está organizado

A la izquierda tenés seis secciones:

| Sección | Qué controla | Dónde se ve en el sitio |
|---|---|---|
| **Inicio** | Accesos directos a las otras cinco secciones | — |
| **Servicios** | Los servicios que ofrece Syrius | Página "Servicios" y menú de arriba |
| **Productos** | El árbol completo de categorías y fichas de producto | Todo `/productos` y menú de arriba |
| **Productos destacados** | Los productos del carrusel | Página "Emerson" |
| **Logos de clientes** | Los logos de "Empresas que eligen trabajar con nosotros" | Página "Empresa" |
| **LinkedIn** | Las publicaciones que se muestran al final de Inicio | Página de Inicio |

Cada pantalla empieza con un texto que te recuerda exactamente qué controla y
dónde se ve, con un link **"Ver en el sitio"** al lado.

---

## 3. Lo que se repite en todas las secciones

### Visible en el sitio / Oculto

Cada elemento tiene un botón con una lucecita:
- 🟢 **Visible en el sitio** → ya se muestra en la web.
- ⚪ **Oculto** → existe en el panel pero nadie lo ve en la web todavía.

Es útil para preparar algo con tiempo y publicarlo recién cuando esté listo.
Tocás el botón y cambia al instante — no hace falta guardar nada aparte.

### Posición (▲ / ▼)

Las flechitas suben o bajan un elemento un lugar en la lista. Ese orden es el
mismo orden en el que aparece en la web (por ejemplo, el orden de las tarjetas
del carrusel, o el orden de los servicios en la página).

### Editar

Te lleva al mismo formulario que usaste para crearlo, con los datos ya
cargados. Cambiás lo que necesites y guardás.

### Eliminar

Nunca borra al primer clic. Te muestra una ventana que dice exactamente **qué
se va a borrar y qué consecuencia tiene** (por ejemplo, si una categoría tiene
subcategorías adentro, te avisa cuántas y no te deja borrarla hasta que las
vacíes). Solo se borra si confirmás "Sí, eliminar".

### Guardar y errores

Los formularios se guardan sin recargar la página. Si algo sale mal, el
mensaje te dice en palabras simples qué pasó y qué probar (por ejemplo: "Ya
existe una categoría con ese nombre. Probá con otro."). Nunca vas a ver un
error en inglés ni un código técnico.

---

## 4. Subir una foto

En cualquier formulario que pida una imagen:

1. Arrastrá el archivo o hacé clic para elegirlo.
2. Formatos aceptados: **JPG, PNG, WEBP o SVG**, hasta **5 MB**.
3. Apenas la elegís, la ves tal cual va a quedar en el sitio — es una vista
   previa real, no un genérico.
4. La foto recién se sube de verdad cuando apretás **Guardar**. Si cerrás sin
   guardar, no queda nada subido.
5. Si reemplazás una foto que ya estaba, la vieja se borra sola — no tenés que
   preocuparte por "basura" acumulada.

---

## 5. Servicios

- **Título**: el nombre grande del servicio.
- **Dirección de la página**: se completa sola a partir del título. Si el
  servicio ya está publicado, evitá cambiarla — puede romper un link que
  alguien ya tenga guardado.
- **Texto** y **viñetas** (los puntos cortos debajo del texto).
- Tres de los servicios (Ingeniería, Mantenimiento de Válvulas, Instrumentos)
  tienen su texto acordado con Syrius: el panel te va a avisar cuando edites
  uno de esos, para que evites cambiarle el sentido. Igual podés tocarlo si
  hace falta corregir algo puntual.

Al lado del formulario ves la vista previa real de cómo queda la sección en la
página, mientras escribís.

---

## 6. Productos

Es un árbol: **secciones con subcategorías adentro** (por ejemplo "Válvulas")
y **páginas de producto final** (por ejemplo "Válvulas de Control", con marca
y catálogo). No podés crear una subcategoría dentro de una página de
producto — solo dentro de una sección.

Al crear o editar:
- **Nombre** y **texto corto**: lo que se ve en la tarjeta dentro de la
  sección padre.
- **Título de la página** y **texto de bajada**: lo que se ve arriba de la
  página propia de esa categoría o producto.
- **Foto**: obligatoria (si falta, la tarjeta se ve rota).
- Solo en páginas de producto final: **marca**, **descripción** (podés poner
  texto en **negrita** escribiéndolo entre dos asteriscos, así: `**Fisher**`)
  y el **link al catálogo de Emerson**.
- Solo en secciones: cuántas columnas tiene la grilla de tarjetas (2 o 3).
- El botón de "¿Necesitás asesoramiento...?" del final de cada página se
  hereda de la sección — si querés uno distinto en una página puntual, lo
  escribís ahí y pisa al heredado.

La vista previa te muestra tanto la tarjeta (cómo se ve dentro de su sección)
como la ficha completa (si es una página de producto final).

---

## 7. Productos destacados

Los productos del carrusel de la página Emerson. Cada uno lleva nombre,
descripción corta y foto — el botón de WhatsApp se arma solo con el nombre del
producto, no hace falta cargarlo.

---

## 8. Logos de clientes

Los logos de "Empresas que eligen trabajar con nosotros" (página Empresa).
Por cada logo podés ajustar:
- **Invertir**: si el logo se ve mejor en blanco sobre la tarjeta.
- **Tamaño**: algunos logos se ven más chicos que otros por naturaleza — este
  control ajusta la escala para que todos se vean parejos. Lo ves aplicado en
  vivo, sobre la tarjeta blanca real, mientras lo movés.

---

## 9. LinkedIn

Para agregar una publicación, pegá el link tal cual te lo da LinkedIn.
Cualquiera de estas cuatro formas funciona:

- El link de la publicación (el que copiás desde el botón "Compartir").
- El código que te da el botón **"Insertar"** de LinkedIn (es el que más
  recomendamos, porque siempre funciona).
- Un link que ya empiece con `linkedin.com/embed/...`.

Antes de guardar, el panel te muestra **la publicación real embebida**, tal
cual se va a ver en el sitio. Si la ves ahí, funciona. Si no aparece (a veces
pasa con videos o publicaciones de terceros), probá con el link del botón
"Insertar" — es el que más garantiza que se pueda mostrar.

---

## 10. Preguntas frecuentes

**¿Si me equivoco y borro algo, se puede recuperar?**
No — el panel te avisa antes de borrar y pide confirmación explícita
("Sí, eliminar") porque no hay forma de deshacerlo después. Si tenés dudas,
usá primero **Oculto** en vez de borrar: así el elemento deja de mostrarse en
el sitio pero sigue estando en el panel por si lo necesitás de nuevo.

**¿Puedo entrar desde el celular?**
Sí, el panel funciona en celular y en computadora.

**¿Hace falta guardar todo de una vez?**
No, podés ir sección por sección, sin apuro. Los cambios de cada formulario
son independientes.

**¿Qué hago si el panel muestra un error que no entiendo?**
Sacale una captura y mandánosla — no debería pasar, pero si pasa lo
solucionamos rápido.
