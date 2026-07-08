# 05 · Productos (catálogo Emerson)

Esta es la sección **reorganizada con productos reales de Emerson**. Reemplaza al
texto original de "Productos". Cada categoría tiene una intro corta y una o más
**fichas de producto** con: nombre, descripción (clara, no excesivamente técnica),
imagen y **link a Emerson** para el CTA "Ver en Emerson" (redirect).

## Cómo implementarlo

- Modelar los productos como **dato** en `content/productos.ts` (no hardcodear en
  cada página). El componente `ProductGrid` + `ProductCard` los renderiza.
- Cada `ProductCard` = imagen + nombre + 1–2 líneas + link "Ver en Emerson ↗".
- **Imágenes:** descargar la foto oficial de cada producto desde su página de
  Emerson (galería del producto) y guardarla en `public/images/productos/<slug>.webp`.
  No hotlinkear imágenes de Emerson en producción. En los datos, dejar el campo
  `image` apuntando al archivo local y `emersonUrl` al link de redirect.
- Tono de las descripciones: profesional, orientado a beneficio, **sin sobrecargar**.
- El link de marca general (footer de la sección / "Ver catálogo completo") va a
  `https://www.emerson.com/es/corporate`.

### Forma de dato sugerida

```ts
export type Producto = {
  slug: string;
  nombre: string;
  marca: 'Fisher' | 'Rosemount' | 'Crosby' | 'Anderson Greenwood'
       | 'Micro Motion' | 'Bettis' | 'FIELDVUE';
  categoria: string;      // clave de categoría/subcategoría
  descripcion: string;    // 1–3 frases, claras
  image: string;          // /images/productos/<slug>.webp
  emersonUrl: string;     // link para el CTA "Ver en Emerson"
};
```

---

## VÁLVULAS

**Intro (overview `/productos/valvulas`):**
Las válvulas industriales controlan, regulan y protegen los procesos productivos.
En Syrius Ingeniería ofrecemos soluciones Emerson diseñadas para brindar la máxima
confiabilidad, incluso en las aplicaciones más exigentes.

### Válvulas de Control — `/productos/valvulas/control`

**Intro:** Regulan automáticamente variables como caudal, presión, temperatura o
nivel, manteniendo estable el proceso y mejorando la eficiencia operativa. Las
soluciones **Fisher** de Emerson combinan precisión, confiabilidad y diagnóstico
inteligente para maximizar el rendimiento de la planta.

- **Fisher™ easy-e™ (serie ES/ET)** — marca *Fisher*
  Válvulas globo versátiles de la familia easy-e, con trims intercambiables para
  adaptarse a distintas demandas de caudal. Una plataforma probada para un amplio
  rango de aplicaciones de la industria de procesos.
  Link: `https://www.emerson.com/en/final-control/brands/fisher`

- **Fisher™ GX (sistema válvula + actuador)** — marca *Fisher*
  Sistema compacto de válvula de control y actuador, pensado para instalación
  simple y control preciso en un amplio rango de servicios.
  Link: `https://www.emerson.com/en-us/catalog/control-valves`

- **Fisher™ Vee-Ball™ V150 (rotativa segmentada)** — marca *Fisher*
  Válvula rotativa de bola segmentada para control de caudal con buena capacidad y
  rangeabilidad, ideal donde se necesita eficiencia y buen cierre.
  Link: `https://www.emerson.com/en-us/catalog/control-valves`

### Válvulas de Seguridad — `/productos/valvulas/seguridad`

**Intro:** Protegen equipos y procesos frente a condiciones de sobrepresión. Son un
componente esencial para la integridad de las instalaciones y el cumplimiento de las
normas de seguridad. Con más de un siglo de liderazgo, las marcas **Crosby** y
**Anderson Greenwood** de Emerson ofrecen alto desempeño en aplicaciones críticas.

- **Crosby™ (válvulas de alivio de resorte directo, serie H / OMNI-TRIM)** — marca *Crosby*
  Válvulas de alivio de presión de acción directa para protección contra
  sobrepresión en vapor, gas y líquido. Reconocidas por su confiabilidad en
  servicios exigentes (calderas, refinación, petroquímica).
  Link: `https://www.emerson.com/en-us/catalog/pressure-and-safety-relief-valves`

- **Anderson Greenwood™ (válvulas de alivio operadas por piloto, serie 5200)** — marca *Anderson Greenwood*
  Válvulas de alivio operadas por piloto para protección avanzada y eficiente contra
  sobrepresión, con más de 50 años de trayectoria en aplicaciones desde estándar
  hasta severas.
  Link: `https://www.emerson.com/en/final-control/brands/anderson-greenwood`

### Válvulas de Bloqueo — `/productos/valvulas/bloqueo`

**Intro:** Permiten aislar sectores del proceso para tareas de mantenimiento o
garantizar un cierre seguro del flujo. Diseñadas para operación confiable, larga
vida útil y buen desempeño en ambientes industriales exigentes.

- **Válvulas de aislamiento (isolation valves) Emerson** — marca *Fisher / Emerson*
  Válvulas para aislar líneas y equipos con cierre seguro y confiable, disponibles
  en distintas configuraciones según la aplicación.
  Link: `https://www.emerson.com/en/final-control/products`

- **Válvulas de bola / mariposa (Emerson Final Control)** — marca *Emerson*
  Soluciones de bloqueo de cuarto de vuelta para corte de flujo, con opciones de
  automatización mediante actuadores (ver sección Automatización).
  Link: `https://www.emerson.com/en/final-control/products`

---

## AUTOMATIZACIÓN — `/productos/automatizacion`

**Intro:** Integra actuadores, posicionadores digitales, sistemas de control y
software para supervisar y optimizar los procesos en tiempo real. Estas tecnologías
aumentan la productividad, reducen tiempos de parada y habilitan el mantenimiento
predictivo mediante información precisa del estado de los equipos.

- **Fisher™ FIELDVUE™ DVC6200 (controlador digital de válvula)** — marca *FIELDVUE*
  Posicionador digital que comunica por HART y realiza control preciso, calibración
  automática y diagnóstico de la válvula en línea, sin desmontarla. Permite operar
  más cerca del setpoint y anticipar problemas de desempeño.
  Link: `https://www.emerson.com/en/final-control/products/fisher-dvc6200`

- **Actuadores Bettis™** — marca *Bettis*
  Actuadores neumáticos y eléctricos para automatizar válvulas de control y de
  bloqueo, robustos y confiables para servicio industrial.
  Link: `https://www.emerson.com/en/final-control/brands/bettis`

- **FIELDVUE™ DVC6200 SIS (para sistemas instrumentados de seguridad)** — marca *FIELDVUE*
  Variante para funciones de parada de seguridad (SIS), con pruebas de carrera
  parcial que extienden los intervalos entre pruebas manteniendo la seguridad.
  Link: `https://www.emerson.com/en/final-control/products/fisher-dvc6200-sis`

---

## INSTRUMENTOS DE MEDICIÓN

**Intro (overview `/productos/instrumentos-de-medicion`):**
Medición precisa de las variables de proceso para un mejor control operativo,
más seguridad y mayor eficiencia. Contamos con instrumentación **Rosemount** y
**Micro Motion** de Emerson.

### Caudal — `/productos/instrumentos-de-medicion/caudal`

**Intro:** Conocer con precisión cuánto fluido circula por el proceso es clave para
el control operativo y la optimización del consumo. Emerson ofrece tecnologías
Coriolis, magnéticas y vortex según la aplicación.

- **Micro Motion™ (caudalímetros Coriolis)** — marca *Micro Motion*
  Medición directa de caudal másico y densidad con muy alta exactitud, sin partes
  móviles. Referencia de la industria para fluidos de proceso.
  Link: `https://www.emerson.com/en/automation/measurement-instrumentation/flow-measurement`

- **Rosemount™ 8750W (caudalímetro magnético)** — marca *Rosemount*
  Caudalímetro electromagnético para agua y efluentes, de construcción totalmente
  soldada y diagnósticos inteligentes. Reduce costos de ciclo de vida y paradas no
  planificadas.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products/rosemount-8750w-magnetic-flow-meters-for-utility-water-applications`

### Temperatura — `/productos/instrumentos-de-medicion/temperatura`

**Intro:** La medición precisa de temperatura garantiza la calidad del proceso,
protege los equipos y mantiene condiciones operativas seguras, incluso en
condiciones industriales severas.

- **Rosemount™ 644 (transmisor de temperatura)** — marca *Rosemount*
  Transmisor versátil (montaje en cabezal o riel) con diagnósticos como Hot Backup™
  y alerta de desvío de sensor. Fácil de configurar en campo.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products/rosemount-644-temperature-transmitter-family`

- **Rosemount™ 3144P (transmisor de temperatura de alto desempeño)** — marca *Rosemount*
  Alta exactitud, estabilidad y confiabilidad para aplicaciones críticas de control
  y seguridad, con housing de doble compartimento y diagnósticos avanzados.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3144p-temperature-transmitter-family`

### Presión — `/productos/instrumentos-de-medicion/presion`

**Intro:** Los transmisores de presión supervisan de forma continua el
comportamiento del proceso, mejorando la seguridad, la eficiencia y el control
operacional, con alta exactitud y estabilidad a largo plazo.

- **Rosemount™ 3051 (transmisor de presión)** — marca *Rosemount*
  La familia de transmisores de presión más instalada del mundo (más de 10 millones
  de equipos). Solución todo-en-uno para presión, nivel y caudal, con display
  gráfico y diagnósticos que agilizan puesta en marcha y mantenimiento.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family`

### Nivel — `/productos/instrumentos-de-medicion/nivel`

**Intro:** Los sistemas de medición de nivel monitorean líquidos y sólidos en
tanques, recipientes y silos, facilitando el control del proceso y evitando pérdidas
o interrupciones operativas.

- **Rosemount™ 3051SAL (transmisor de nivel)** — marca *Rosemount*
  Medición confiable de nivel en tanques presurizados o ventilados, con gran
  estabilidad y exactitud y opciones de sellos remotos y certificación de seguridad.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051sal-level-transmitter-family`

- **Rosemount™ 5408 (radar sin contacto)** — marca *Rosemount*
  Medición de nivel por radar sin contacto, ideal para tanques y silos donde se
  busca robustez y baja necesidad de mantenimiento.
  Link: `https://www.emerson.com/en/measurement-instrumentation/products`

---

## Notas finales de la sección

- El texto de LinkedIn (Rosemount 4051SLT, monitor Synchros™, etc.) del documento
  original puede usarse como **contenido de una sección "Novedades"** o para el feed
  de LinkedIn (ver `docs/07`), no como fichas de catálogo.
- Si querés destacar productos en el Inicio, elegí 3–4 estrella (ej. Rosemount 3051,
  Fisher easy-e, FIELDVUE DVC6200, Micro Motion) en una grilla con CTA a Productos.
- Verificá los links antes de publicar y, si preferís, cambialos por las URLs
  equivalentes en español de Emerson (`/es-ar/...`) cuando existan.
