import type { Producto } from "@/lib/types";

/** Contenido de Productos (docs/05). Cada categoría es una ruta propia. */

export const productosOverview = {
  eyebrow: "Catálogo",
  title: "Productos Emerson",
  lead: "Trabajamos con las principales marcas de Emerson para ofrecer soluciones de válvulas, automatización e instrumentación de medición a la industria.",
} as const;

export type CategoriaCard = {
  titulo: string;
  texto: string;
  href: string;
  image: string;
};

export const categoriasProductos: CategoriaCard[] = [
  {
    titulo: "Válvulas",
    texto: "Control, seguridad y bloqueo para los procesos más exigentes.",
    href: "/productos/valvulas",
    image: "/images/home/solutions-valvulas.jpeg",
  },
  {
    titulo: "Automatización",
    texto: "Actuadores, posicionadores digitales y control en tiempo real.",
    href: "/productos/automatizacion",
    image: "/images/home/solutions-automatizacion.jpeg",
  },
  {
    titulo: "Instrumentos de Medición",
    texto: "Caudal, temperatura, presión y nivel con alta precisión.",
    href: "/productos/instrumentos-de-medicion",
    image: "/images/home/solutions-instrumentos.jpeg",
  },
];

export const valvulasOverview = {
  eyebrow: "Válvulas",
  title: "Válvulas industriales Emerson",
  lead: "Las válvulas industriales controlan, regulan y protegen los procesos productivos. En Syrius Ingeniería ofrecemos soluciones Emerson diseñadas para brindar la máxima confiabilidad, incluso en las aplicaciones más exigentes.",
} as const;

export const valvulasCategorias: CategoriaCard[] = [
  {
    titulo: "Válvulas de Control",
    texto: "Regulan automáticamente caudal, presión, temperatura o nivel, manteniendo estable el proceso.",
    href: "/productos/valvulas/control",
    image: "/images/emerson/marca-fisher.jpeg",
  },
  {
    titulo: "Válvulas de Seguridad",
    texto: "Protegen equipos y procesos frente a condiciones de sobrepresión.",
    href: "/productos/valvulas/seguridad",
    image: "/images/emerson/marca-crosby.png",
  },
  {
    titulo: "Válvulas de Bloqueo",
    texto: "Aíslan sectores del proceso para mantenimiento o para garantizar un cierre seguro del flujo.",
    href: "/productos/valvulas/bloqueo",
    image: "/images/home/solutions-valvulas.jpeg",
  },
];

export const valvulasControlPagina = {
  eyebrow: "Válvulas de Control",
  title: "Válvulas de Control",
  lead: "Regulan automáticamente variables como caudal, presión, temperatura o nivel, manteniendo estable el proceso y mejorando la eficiencia operativa. Las soluciones Fisher de Emerson combinan precisión, confiabilidad y diagnóstico inteligente para maximizar el rendimiento de la planta.",
} as const;

export const productosValvulasControl: Producto[] = [
  {
    slug: "fisher-easy-e",
    nombre: "Fisher™ easy-e™ (serie ES/ET)",
    marca: "Fisher",
    categoria: "valvulas-control",
    descripcion:
      "Válvulas globo versátiles de la familia easy-e, con trims intercambiables para adaptarse a distintas demandas de caudal. Una plataforma probada para un amplio rango de aplicaciones de la industria de procesos.",
    image: "/images/emerson/marca-fisher.jpeg",
    emersonUrl: "https://www.emerson.com/en/final-control/brands/fisher",
  },
  {
    slug: "fisher-gx",
    nombre: "Fisher™ GX (sistema válvula + actuador)",
    marca: "Fisher",
    categoria: "valvulas-control",
    descripcion:
      "Sistema compacto de válvula de control y actuador, pensado para instalación simple y control preciso en un amplio rango de servicios.",
    image: "/images/emerson/marca-fisher.jpeg",
    emersonUrl: "https://www.emerson.com/en-us/catalog/control-valves",
  },
  {
    slug: "fisher-vee-ball-v150",
    nombre: "Fisher™ Vee-Ball™ V150 (rotativa segmentada)",
    marca: "Fisher",
    categoria: "valvulas-control",
    descripcion:
      "Válvula rotativa de bola segmentada para control de caudal con buena capacidad y rangeabilidad, ideal donde se necesita eficiencia y buen cierre.",
    image: "/images/emerson/marca-fisher.jpeg",
    emersonUrl: "https://www.emerson.com/en-us/catalog/control-valves",
  },
];

export const valvulasSeguridadPagina = {
  eyebrow: "Válvulas de Seguridad",
  title: "Válvulas de Seguridad",
  lead: "Protegen equipos y procesos frente a condiciones de sobrepresión. Son un componente esencial para la integridad de las instalaciones y el cumplimiento de las normas de seguridad. Con más de un siglo de liderazgo, las marcas Crosby y Anderson Greenwood de Emerson ofrecen alto desempeño en aplicaciones críticas.",
} as const;

export const productosValvulasSeguridad: Producto[] = [
  {
    slug: "crosby-serie-h",
    nombre: "Crosby™ (serie H / OMNI-TRIM)",
    marca: "Crosby",
    categoria: "valvulas-seguridad",
    descripcion:
      "Válvulas de alivio de presión de acción directa para protección contra sobrepresión en vapor, gas y líquido. Reconocidas por su confiabilidad en servicios exigentes (calderas, refinación, petroquímica).",
    image: "/images/emerson/marca-crosby.png",
    emersonUrl:
      "https://www.emerson.com/en-us/catalog/pressure-and-safety-relief-valves",
  },
  {
    slug: "anderson-greenwood-serie-5200",
    nombre: "Anderson Greenwood™ (serie 5200)",
    marca: "Anderson Greenwood",
    categoria: "valvulas-seguridad",
    descripcion:
      "Válvulas de alivio operadas por piloto para protección avanzada y eficiente contra sobrepresión, con más de 50 años de trayectoria en aplicaciones desde estándar hasta severas.",
    image: "/images/emerson/marca-anderson-greenwood.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/final-control/brands/anderson-greenwood",
  },
];

export const valvulasBloqueoPagina = {
  eyebrow: "Válvulas de Bloqueo",
  title: "Válvulas de Bloqueo",
  lead: "Permiten aislar sectores del proceso para tareas de mantenimiento o garantizar un cierre seguro del flujo. Diseñadas para operación confiable, larga vida útil y buen desempeño en ambientes industriales exigentes.",
} as const;

export const productosValvulasBloqueo: Producto[] = [
  {
    slug: "valvulas-aislamiento",
    nombre: "Válvulas de aislamiento (isolation valves)",
    marca: "Emerson",
    categoria: "valvulas-bloqueo",
    descripcion:
      "Válvulas para aislar líneas y equipos con cierre seguro y confiable, disponibles en distintas configuraciones según la aplicación.",
    image: "/images/emerson/marca-fisher.jpeg",
    emersonUrl: "https://www.emerson.com/en/final-control/products",
  },
  {
    slug: "valvulas-bola-mariposa",
    nombre: "Válvulas de bola / mariposa",
    marca: "Emerson",
    categoria: "valvulas-bloqueo",
    descripcion:
      "Soluciones de bloqueo de cuarto de vuelta para corte de flujo, con opciones de automatización mediante actuadores.",
    image: "/images/home/solutions-valvulas.jpeg",
    emersonUrl: "https://www.emerson.com/en/final-control/products",
  },
];

export const automatizacionPagina = {
  eyebrow: "Automatización",
  title: "Automatización",
  lead: "Integra actuadores, posicionadores digitales, sistemas de control y software para supervisar y optimizar los procesos en tiempo real. Estas tecnologías aumentan la productividad, reducen tiempos de parada y habilitan el mantenimiento predictivo mediante información precisa del estado de los equipos.",
} as const;

export const productosAutomatizacion: Producto[] = [
  {
    slug: "fieldvue-dvc6200",
    nombre: "Fisher™ FIELDVUE™ DVC6200",
    marca: "FIELDVUE",
    categoria: "automatizacion",
    descripcion:
      "Posicionador digital que comunica por HART y realiza control preciso, calibración automática y diagnóstico de la válvula en línea, sin desmontarla. Permite operar más cerca del setpoint y anticipar problemas de desempeño.",
    image: "/images/emerson/marca-fieldvue.png",
    emersonUrl:
      "https://www.emerson.com/en/final-control/products/fisher-dvc6200",
  },
  {
    slug: "actuadores-bettis",
    nombre: "Actuadores Bettis™",
    marca: "Bettis",
    categoria: "automatizacion",
    descripcion:
      "Actuadores neumáticos y eléctricos para automatizar válvulas de control y de bloqueo, robustos y confiables para servicio industrial.",
    image: "/images/emerson/marca-bettis.jpeg",
    emersonUrl: "https://www.emerson.com/en/final-control/brands/bettis",
  },
  {
    slug: "fieldvue-dvc6200-sis",
    nombre: "FIELDVUE™ DVC6200 SIS",
    marca: "FIELDVUE",
    categoria: "automatizacion",
    descripcion:
      "Variante para funciones de parada de seguridad (SIS), con pruebas de carrera parcial que extienden los intervalos entre pruebas manteniendo la seguridad.",
    image: "/images/emerson/marca-fieldvue.png",
    emersonUrl:
      "https://www.emerson.com/en/final-control/products/fisher-dvc6200-sis",
  },
];

export const instrumentosOverview = {
  eyebrow: "Instrumentos de Medición",
  title: "Instrumentos de Medición",
  lead: "Medición precisa de las variables de proceso para un mejor control operativo, más seguridad y mayor eficiencia. Contamos con instrumentación Rosemount y Micro Motion de Emerson.",
} as const;

export const instrumentosCategorias: CategoriaCard[] = [
  {
    titulo: "Caudal",
    texto: "Tecnologías Coriolis, magnéticas y vortex según la aplicación.",
    href: "/productos/instrumentos-de-medicion/caudal",
    image: "/images/emerson/marca-micro-motion.jpeg",
  },
  {
    titulo: "Temperatura",
    texto: "Medición precisa que protege equipos y mantiene condiciones seguras.",
    href: "/productos/instrumentos-de-medicion/temperatura",
    image: "/images/emerson/marca-rosemount.jpeg",
  },
  {
    titulo: "Presión",
    texto: "Supervisión continua con alta exactitud y estabilidad a largo plazo.",
    href: "/productos/instrumentos-de-medicion/presion",
    image: "/images/home/solutions-instrumentos.jpeg",
  },
  {
    titulo: "Nivel",
    texto: "Monitoreo de líquidos y sólidos en tanques, recipientes y silos.",
    href: "/productos/instrumentos-de-medicion/nivel",
    image: "/images/emerson/marca-rosemount.jpeg",
  },
];

export const caudalPagina = {
  eyebrow: "Caudal",
  title: "Instrumentos de Caudal",
  lead: "Conocer con precisión cuánto fluido circula por el proceso es clave para el control operativo y la optimización del consumo. Emerson ofrece tecnologías Coriolis, magnéticas y vortex según la aplicación.",
} as const;

export const productosCaudal: Producto[] = [
  {
    slug: "micro-motion-coriolis",
    nombre: "Micro Motion™ (caudalímetros Coriolis)",
    marca: "Micro Motion",
    categoria: "caudal",
    descripcion:
      "Medición directa de caudal másico y densidad con muy alta exactitud, sin partes móviles. Referencia de la industria para fluidos de proceso.",
    image: "/images/emerson/marca-micro-motion.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/automation/measurement-instrumentation/flow-measurement",
  },
  {
    slug: "rosemount-8750w",
    nombre: "Rosemount™ 8750W (caudalímetro magnético)",
    marca: "Rosemount",
    categoria: "caudal",
    descripcion:
      "Caudalímetro electromagnético para agua y efluentes, de construcción totalmente soldada y diagnósticos inteligentes. Reduce costos de ciclo de vida y paradas no planificadas.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-8750w-magnetic-flow-meters-for-utility-water-applications",
  },
];

export const temperaturaPagina = {
  eyebrow: "Temperatura",
  title: "Instrumentos de Temperatura",
  lead: "La medición precisa de temperatura garantiza la calidad del proceso, protege los equipos y mantiene condiciones operativas seguras, incluso en condiciones industriales severas.",
} as const;

export const productosTemperatura: Producto[] = [
  {
    slug: "rosemount-644",
    nombre: "Rosemount™ 644",
    marca: "Rosemount",
    categoria: "temperatura",
    descripcion:
      "Transmisor versátil (montaje en cabezal o riel) con diagnósticos como Hot Backup™ y alerta de desvío de sensor. Fácil de configurar en campo.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-644-temperature-transmitter-family",
  },
  {
    slug: "rosemount-3144p",
    nombre: "Rosemount™ 3144P",
    marca: "Rosemount",
    categoria: "temperatura",
    descripcion:
      "Alta exactitud, estabilidad y confiabilidad para aplicaciones críticas de control y seguridad, con housing de doble compartimento y diagnósticos avanzados.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3144p-temperature-transmitter-family",
  },
];

export const presionPagina = {
  eyebrow: "Presión",
  title: "Instrumentos de Presión",
  lead: "Los transmisores de presión supervisan de forma continua el comportamiento del proceso, mejorando la seguridad, la eficiencia y el control operacional, con alta exactitud y estabilidad a largo plazo.",
} as const;

export const productosPresion: Producto[] = [
  {
    slug: "rosemount-3051",
    nombre: "Rosemount™ 3051",
    marca: "Rosemount",
    categoria: "presion",
    descripcion:
      "La familia de transmisores de presión más instalada del mundo (más de 10 millones de equipos). Solución todo-en-uno para presión, nivel y caudal, con display gráfico y diagnósticos que agilizan puesta en marcha y mantenimiento.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family",
  },
];

export const nivelPagina = {
  eyebrow: "Nivel",
  title: "Instrumentos de Nivel",
  lead: "Los sistemas de medición de nivel monitorean líquidos y sólidos en tanques, recipientes y silos, facilitando el control del proceso y evitando pérdidas o interrupciones operativas.",
} as const;

export const productosNivel: Producto[] = [
  {
    slug: "rosemount-3051sal",
    nombre: "Rosemount™ 3051SAL",
    marca: "Rosemount",
    categoria: "nivel",
    descripcion:
      "Medición confiable de nivel en tanques presurizados o ventilados, con gran estabilidad y exactitud y opciones de sellos remotos y certificación de seguridad.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl:
      "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051sal-level-transmitter-family",
  },
  {
    slug: "rosemount-5408",
    nombre: "Rosemount™ 5408 (radar sin contacto)",
    marca: "Rosemount",
    categoria: "nivel",
    descripcion:
      "Medición de nivel por radar sin contacto, ideal para tanques y silos donde se busca robustez y baja necesidad de mantenimiento.",
    image: "/images/emerson/marca-rosemount.jpeg",
    emersonUrl: "https://www.emerson.com/en/measurement-instrumentation/products",
  },
];
