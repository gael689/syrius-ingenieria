# Nueva estructura de /productos — contenido y guía de imágenes

> Documento de referencia de contenido, no de implementación. Define los textos y las
> imágenes a conseguir para la reestructuración de Productos. No reemplaza a
> `docs/05-productos-emerson.md`, lo actualiza: la categoría "Automatización" que
> describía ese doc ya no existe en Productos (se movió a `/servicios#automatizacion`).

## 1. Árbol de navegación nuevo

```
Productos
├── Elementos finales de control          (nueva raíz, reemplaza "Válvulas")
│   ├── Válvulas
│   │   ├── Válvulas de control
│   │   ├── Válvulas de aislación
│   │   └── Válvulas de seguridad/alivio
│   ├── Actuadores
│   │   ├── Eléctricos
│   │   ├── Neumáticos
│   │   └── Hidráulicos
│   ├── Reguladores
│   │   ├── De presión
│   │   └── De contra-presión
│   └── Instrumentación
│       ├── Traductores I/P
│       ├── Controladores neumáticos
│       ├── Posicionadores
│       └── Software
└── Instrumentos de Medición
    ├── Caudal
    ├── Temperatura
    ├── Presión
    ├── Nivel
    ├── Analítica de gases
    └── Analítica de líquidos
```

18 fichas de producto en total (antes eran 7: 3 de válvulas + 4 de instrumentos).

### Qué es nuevo, qué se renombra, qué sigue igual

| Categoría | Estado | Detalle |
|---|---|---|
| Válvulas de control | Sin cambios | Fisher, contenido ya vigente |
| Válvulas de aislación | Renombrada | Antes "Válvulas de Bloqueo"; antes decía "Emerson" genérico, ahora precisa Keystone / Vanessa |
| Válvulas de seguridad/alivio | Renombrada + actualizada | Antes "Válvulas de Seguridad"; se agrega el modelo Crosby J-Series como referencia |
| Actuadores (Eléctricos/Neumáticos/Hidráulicos) | Nueva | No existía en Productos (existió una categoría "Automatización" distinta, ya movida a Servicios) |
| Reguladores (Presión/Contra-presión) | Nueva | No existía |
| Instrumentación (I/P, Controladores, Posicionadores, Software) | Nueva | No existía |
| Caudal / Temperatura / Presión / Nivel | Sin cambios | Micro Motion / Rosemount, contenido ya vigente |
| Analítica de gases / líquidos | Nueva | No existía |

### Nota técnica para cuando se implemente (no bloquea este documento)

El tipo `NavItem` (`lib/types.ts`) ya soporta anidar 3 niveles sin cambios (`children` es recursivo), pero no está confirmado si el dropdown del Header hoy renderiza visualmente un 3er nivel (Elementos finales de control → Actuadores → Eléctricos). Revisar el componente del menú antes de implementar esta estructura.

El layout "texto a la izquierda, imagen del producto a la derecha" que pediste **no existe hoy**: el componente actual (`CategoriaDetalle`) es texto centrado sin imagen de producto (solo hay una foto de fondo en el header de la página). Habrá que crear un componente de dos columnas nuevo cuando se implemente esto.

---

## 2. Textos de overview (cards de grilla)

Cards cortas para las páginas de listado (mismo formato que las `CategoriaCard` actuales: título + 1 línea de texto).

### Overview de Productos (nivel raíz)

| Título | Texto | Imagen sugerida |
|---|---|---|
| Elementos finales de control | Válvulas, actuadores, reguladores e instrumentación para operar y proteger el proceso. | reusar `valvulas-control.jpg` existente o similar |
| Instrumentos de Medición | Caudal, temperatura, presión, nivel y analítica de gases y líquidos con alta precisión. | reusar `instrumentos.jpg` existente |

### Overview de "Elementos finales de control"

| Título | Texto |
|---|---|
| Válvulas | Control, aislación y seguridad para los procesos más exigentes. |
| Actuadores | Automatización eléctrica, neumática e hidráulica de válvulas de cuarto de vuelta y lineales. |
| Reguladores | Control autónomo de presión y contra-presión sin necesidad de energía eléctrica. |
| Instrumentación | Traductores, controladores, posicionadores digitales y software de diagnóstico. |

### Overview de "Válvulas"

| Título | Texto |
|---|---|
| Válvulas de control | Regulan automáticamente caudal, presión, temperatura o nivel, manteniendo estable el proceso. |
| Válvulas de aislación | Aíslan sectores del proceso para mantenimiento o para garantizar un cierre seguro del flujo. |
| Válvulas de seguridad/alivio | Protegen equipos y procesos frente a condiciones de sobrepresión. |

### Overview de "Actuadores"

| Título | Texto |
|---|---|
| Eléctricos | Automatización remota con motor eléctrico, monitoreo de posición y retorno por resorte fail-safe. |
| Neumáticos | Automatización con aire comprimido, diseño scotch yoke modular, apto para aplicaciones SIL. |
| Hidráulicos | Alto torque en espacios compactos, ideales para válvulas de gran diámetro y paradas de emergencia (ESD). |

### Overview de "Reguladores"

| Título | Texto |
|---|---|
| De presión | Mantienen estable la presión de salida ante variaciones de caudal o presión de entrada. |
| De contra-presión | Mantienen una presión mínima aguas arriba, protegiendo equipos aguas abajo del proceso. |

### Overview de "Instrumentación"

| Título | Texto |
|---|---|
| Traductores I/P | Convierten una señal eléctrica de control en una señal neumática proporcional. |
| Controladores neumáticos | Instrumentos autónomos que corrigen el proceso sin necesidad de energía eléctrica. |
| Posicionadores | Controlan con precisión la posición de la válvula y diagnostican su estado en línea. |
| Software | Configuración, calibración y diagnóstico predictivo de válvulas de control. |

### Overview de "Instrumentos de Medición" (actualizado)

| Título | Texto |
|---|---|
| Caudal | Tecnologías Coriolis, magnéticas y vortex según la aplicación. |
| Temperatura | Medición precisa que protege equipos y mantiene condiciones seguras. |
| Presión | Supervisión continua con alta exactitud y estabilidad a largo plazo. |
| Nivel | Monitoreo de líquidos y sólidos en tanques, recipientes y silos. |
| Analítica de gases | Medición continua de oxígeno y combustibles en gases de combustión. |
| Analítica de líquidos | Medición continua de pH, conductividad, oxígeno disuelto y turbidez. |

---

## 3. Fichas completas (una por hoja del árbol)

Cada ficha sigue la misma plantilla que ya usa el sitio (`title` / `marca` / `lead` / `descripcion` / `catalogoUrl`), más los 2 campos nuevos para la imagen de producto.

### Válvulas

#### Válvulas de control
*(sin cambios respecto al contenido actual — se incluye para que quede completo el documento)*

- **Marca**: Fisher
- **Lead**: Regulan automáticamente variables como caudal, presión, temperatura o nivel, manteniendo estable el proceso y mejorando la eficiencia operativa.
- **Descripción**: Trabajamos con la línea Fisher™ de Emerson: válvulas globo, rotativas y sistemas compactos de válvula y actuador, con trims intercambiables y diagnóstico inteligente para maximizar el rendimiento de la planta.
- **Catálogo Emerson**: https://www.emerson.com/en/final-control/brands/fisher
- **Buscar en Google**: `Fisher easy-e ET control valve Emerson`
- **Nombre de archivo**: `public/images/productos/valvulas-control.jpg` *(ya existe, se puede reusar o reemplazar por una foto de modelo puntual)*

#### Válvulas de aislación
*(antes "Válvulas de Bloqueo"; ahora con marca precisa)*

- **Marca**: Keystone / Vanessa
- **Lead**: Permiten aislar sectores del proceso para tareas de mantenimiento o garantizar un cierre seguro del flujo.
- **Descripción**: Trabajamos con las líneas Keystone™ (válvulas mariposa) y Vanessa™ (válvulas triple excéntrica) de Emerson, reconocidas por su hermeticidad, robustez y larga vida útil en servicio industrial exigente, con opción de automatización mediante actuadores.
- **Catálogo Emerson**: https://www.emerson.com/en/final-control/brands/keystone
- **Buscar en Google**: `Keystone Series GR Butterfly Valve Emerson` (y opcionalmente una segunda foto: `Vanessa triple offset valve Emerson`)
- **Nombre de archivo**: `public/images/productos/valvulas-aislacion.jpg`

#### Válvulas de seguridad/alivio
*(antes "Válvulas de Seguridad"; se agrega modelo de referencia)*

- **Marca**: Crosby / Anderson Greenwood
- **Lead**: Protegen equipos y procesos frente a condiciones de sobrepresión, un componente esencial para la integridad de las instalaciones.
- **Descripción**: Ofrecemos las marcas Crosby™ (línea J-Series, de resorte directo) y Anderson Greenwood™ (operadas por piloto) de Emerson, con más de un siglo de liderazgo en aplicaciones críticas de alivio y seguridad.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/crosby-j-series
- **Buscar en Google**: `Crosby J-Series safety relief valve Emerson`
- **Nombre de archivo**: `public/images/productos/valvulas-seguridad.jpg` *(ya existe, se puede reemplazar por una foto de la J-Series)*

### Actuadores

#### Eléctricos

- **Marca**: Bettis / EIM / Fisher
- **Lead**: Automatizan válvulas de cuarto de vuelta mediante motores eléctricos, con operación remota y funciones de seguridad.
- **Descripción**: Trabajamos con actuadores eléctricos Bettis™ (RTS y XTE3000, con retorno por resorte fail-safe), EIM™ y Fisher™ easy-Drive™, que permiten monitoreo de posición y comunicación digital sin necesidad de aire comprimido.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/bettis-sku-xte3000
- **Buscar en Google**: `Bettis XTE3000 electric actuator Emerson`
- **Nombre de archivo**: `public/images/productos/actuadores-electricos.jpg`

#### Neumáticos

- **Marca**: Bettis
- **Lead**: Automatizan válvulas de cuarto de vuelta con aire comprimido, mediante un diseño modular tipo yugo escocés.
- **Descripción**: Los actuadores neumáticos Bettis™ (Serie G y GS) utilizan un diseño scotch yoke modular que simplifica el mantenimiento y garantiza el torque requerido, incluso en aplicaciones de seguridad instrumentada (SIL).
- **Catálogo Emerson**: https://www.emerson.com/en/final-control/products/bettis-g-series-pneumatic
- **Buscar en Google**: `Bettis G-Series pneumatic actuator Emerson`
- **Nombre de archivo**: `public/images/productos/actuadores-neumaticos.jpg`

#### Hidráulicos

- **Marca**: Bettis
- **Lead**: Entregan alto torque en espacios compactos, ideales para válvulas de gran diámetro o paradas de emergencia.
- **Descripción**: Los actuadores hidráulicos Bettis™ (Serie G Hydraulic, GVO y EHO electro-hidráulico) ofrecen fuerza de cierre confiable y respuesta rápida, especialmente en sistemas de parada de seguridad (ESD).
- **Catálogo Emerson**: https://www.emerson.com/en/final-control/products/bettis-g-series-hydraulic
- **Buscar en Google**: `Bettis G-Series hydraulic actuator Emerson`
- **Nombre de archivo**: `public/images/productos/actuadores-hidraulicos.jpg`

### Reguladores

#### De presión

- **Marca**: Fisher
- **Lead**: Mantienen automáticamente una presión de salida estable, independientemente de las variaciones de caudal o presión de entrada.
- **Descripción**: Trabajamos con reguladores Fisher™ EZR (pilotados, para servicios exigentes) y 67C/67CFR (suministro de instrumentos), esenciales para alimentar instrumentos neumáticos o controlar presión en procesos de gas y líquido.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/fisher-ezr
- **Buscar en Google**: `Fisher EZR pressure reducing regulator Emerson`
- **Nombre de archivo**: `public/images/productos/reguladores-presion.jpg`

#### De contra-presión

- **Marca**: Fisher
- **Lead**: Mantienen una presión mínima aguas arriba del equipo, protegiendo el sistema frente a variaciones aguas abajo.
- **Descripción**: Los reguladores de contra-presión Fisher™ MR98 y MR108 protegen separadores, tanques y sistemas de distribución de gas frente a variaciones de presión, con alta capacidad de alivio.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/fisher-mr98
- **Buscar en Google**: `Fisher MR98 backpressure regulator Emerson`
- **Nombre de archivo**: `public/images/productos/reguladores-contrapresion.jpg`

### Instrumentación

#### Traductores I/P

- **Marca**: Fisher
- **Lead**: Convierten una señal eléctrica de control en una señal neumática proporcional.
- **Descripción**: El traductor Fisher™ 846 convierte una señal de 4-20 mA en una señal neumática proporcional, permitiendo operar actuadores y posicionadores neumáticos desde sistemas de control electrónicos.
- **Catálogo Emerson**: https://www.emerson.com/en/final-control/products/fisher-846
- **Buscar en Google**: `Fisher 846 electro-pneumatic transducer Emerson`
- **Nombre de archivo**: `public/images/productos/traductores-ip.jpg`

#### Controladores neumáticos

- **Marca**: Fisher
- **Lead**: Instrumentos autónomos que comparan la variable de proceso con un punto de ajuste, sin necesidad de energía eléctrica.
- **Descripción**: Los controladores neumáticos Fisher™ 4160 y 2500 Series generan una señal de corrección neumática de forma autónoma, ideales para plantas sin infraestructura electrónica o en zonas clasificadas.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/fisher-2500
- **Buscar en Google**: `Fisher 2500 pneumatic level controller Emerson`
- **Nombre de archivo**: `public/images/productos/controladores-neumaticos.jpg`

#### Posicionadores

- **Marca**: FIELDVUE (Fisher)
- **Lead**: Controlan con precisión la posición de la válvula y diagnostican su estado en línea, sin necesidad de desmontarla.
- **Descripción**: Los posicionadores digitales FIELDVUE™ (DVC6200, DVC2000 y DVC7K) comunican por HART o Foundation Fieldbus y ofrecen diagnóstico avanzado del estado de la válvula, permitiendo mantenimiento predictivo.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/fisher-dvc6200
- **Buscar en Google**: `Fisher FIELDVUE DVC6200 digital valve controller Emerson`
- **Nombre de archivo**: `public/images/productos/posicionadores.jpg`

#### Software

- **Marca**: AMS Device Manager / ValveLink
- **Lead**: Configuración, calibración y diagnóstico predictivo de válvulas de control desde una sola plataforma.
- **Descripción**: El software AMS Device Manager, con la aplicación ValveLink™, permite configurar y diagnosticar en línea las válvulas equipadas con posicionadores FIELDVUE™, anticipando fallas y reduciendo paradas no planificadas.
- **Catálogo Emerson**: https://www.emerson.com/en-us/catalog/automation-solutions/ams-ams-valvelink
- **Buscar en Google**: `AMS Device Manager ValveLink software Emerson interface`
- **Nombre de archivo**: `public/images/productos/software-valvelink.jpg`

### Instrumentos de Medición

#### Caudal, Temperatura, Presión, Nivel
*(sin cambios — se incluyen solo como referencia rápida, el texto ya vigente en `content/productos.ts` no se toca)*

- **Caudal** — Micro Motion / Rosemount — `public/images/productos/caudal.jpg` (ya existe)
- **Temperatura** — Rosemount — `public/images/productos/temperatura.jpg` (ya existe)
- **Presión** — Rosemount — `public/images/productos/presion.jpg` (ya existe)
- **Nivel** — Rosemount — `public/images/productos/nivel.jpg` (ya existe)

#### Analítica de gases

- **Marca**: Rosemount
- **Lead**: Medición continua de oxígeno y combustibles en gases de combustión, para optimizar la eficiencia y reducir emisiones.
- **Descripción**: Los analizadores Rosemount™ (6888A/6888C in situ y OCX8800) miden de forma continua la composición de gases de combustión en calderas, hornos y calentadores, ayudando a reducir el consumo energético y las emisiones de NOx, CO y CO2.
- **Catálogo Emerson**: https://www.emerson.com/en/measurement-instrumentation/products/rosemount-6888a-in-situ-oxygen-analyzer
- **Buscar en Google**: `Rosemount 6888 oxygen analyzer Emerson`
- **Nombre de archivo**: `public/images/productos/analitica-gases.jpg`

#### Analítica de líquidos

- **Marca**: Rosemount
- **Lead**: Medición continua de pH, conductividad, oxígeno disuelto y turbidez en procesos líquidos.
- **Descripción**: Los analizadores Rosemount™ (Model 56 y transmisor 1058) miden parámetros críticos de calidad de agua y proceso, utilizados en tratamiento de efluentes, industria química, alimenticia y de ciencias de la vida.
- **Catálogo Emerson**: https://www.emerson.com/en-us/automation/measurement-instrumentation/liquid-analysis
- **Buscar en Google**: `Rosemount Model 56 liquid analyzer Emerson`
- **Nombre de archivo**: `public/images/productos/analitica-liquidos.jpg`

---

## 4. Advertencias de precisión (verificar antes de publicar)

- **Traductor I/P**: el modelo vigente y documentado en emerson.com es el **Fisher 846**, no el "546" mencionado originalmente — usar 846.
- **Reguladores de presión**: la serie "1301" no se pudo confirmar como línea de reducción de presión Fisher vigente para este uso — se usó **EZR / 67C / 67CFR** en su lugar, que sí están confirmados. Si querés usar la 1301, verificar primero el PDF oficial de Emerson.
- **Anderson Greenwood**: no se confirmó un número de serie específico (se mencionaba "Serie 5200" antes) — la marca y la categoría "pilot operated" sí están vigentes, pero conviene no citar un número de serie sin confirmar.
- **Vanessa**: el nombre de marca correcto es **Vanessa™** (no "Vanessa Hytork"). Si además querés incluir la marca **Hytork** (actuadores), es una marca Emerson separada — no está incluida en las fichas de arriba porque no fue pedida en la lista original de este documento, pero se puede sumar como actuador adicional si querés.
- **Controlador neumático Fisher 4160**: aparece documentado en catálogos de reacondicionadores/distribuidores, pero no se confirmó su vigencia comercial actual directamente en emerson.com — conviene verificar antes de publicar, o usar solo la serie 2500 si preferís no arriesgar.

## 5. Convención de nombres de archivo

Todas las imágenes van en `public/images/productos/`, en minúsculas, con guiones, sin espacios ni acentos — mismo criterio que ya usa el proyecto (`valvulas-control.jpg`, `valvulas-seguridad.jpg`, etc.). Formato sugerido: JPG si es foto de producto en contexto/fondo, PNG si es una imagen de catálogo con fondo blanco/transparente.
