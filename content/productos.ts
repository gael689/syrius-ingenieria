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
    image: "/images/home/solutions-valvulas.jpg",
  },
  {
    titulo: "Automatización",
    texto: "Actuadores, posicionadores digitales y control en tiempo real.",
    href: "/productos/automatizacion",
    image: "/images/home/automatizacion.jpg",
  },
  {
    titulo: "Instrumentos de Medición",
    texto: "Caudal, temperatura, presión y nivel con alta precisión.",
    href: "/productos/instrumentos-de-medicion",
    image: "/images/home/instrumentos.jpg",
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
    image: "/images/productos/valvulas-control.jpg",
  },
  {
    titulo: "Válvulas de Seguridad",
    texto: "Protegen equipos y procesos frente a condiciones de sobrepresión.",
    href: "/productos/valvulas/seguridad",
    image: "/images/productos/valvulas-seguridad.jpg",
  },
  {
    titulo: "Válvulas de Bloqueo",
    texto: "Aíslan sectores del proceso para mantenimiento o para garantizar un cierre seguro del flujo.",
    href: "/productos/valvulas/bloqueo",
    image: "/images/productos/valvulas-bloqueo.jpg",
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
    image: "/images/productos/caudal.jpg",
  },
  {
    titulo: "Temperatura",
    texto: "Medición precisa que protege equipos y mantiene condiciones seguras.",
    href: "/productos/instrumentos-de-medicion/temperatura",
    image: "/images/productos/temperatura.jpg",
  },
  {
    titulo: "Presión",
    texto: "Supervisión continua con alta exactitud y estabilidad a largo plazo.",
    href: "/productos/instrumentos-de-medicion/presion",
    image: "/images/productos/presion.jpg",
  },
  {
    titulo: "Nivel",
    texto: "Monitoreo de líquidos y sólidos en tanques, recipientes y silos.",
    href: "/productos/instrumentos-de-medicion/nivel",
    image: "/images/productos/nivel.jpg",
  },
];

/** Ficha "por tipo de producto": una foto grande + descripción combinada de marca(s), sin fichas de modelo puntuales. */
export type CategoriaDetalle = {
  eyebrow: string;
  title: string;
  lead: string;
  descripcion: string;
  marca: string;
  image: string;
  catalogoUrl: string;
};

export const valvulasControlPagina = {
  eyebrow: "Válvulas de Control",
  title: "Válvulas de Control",
  lead: "Regulan automáticamente variables como caudal, presión, temperatura o nivel, manteniendo estable el proceso y mejorando la eficiencia operativa.",
} as const;

export const valvulasControlDetalle: CategoriaDetalle = {
  eyebrow: "Válvulas de Control",
  title: "Válvulas de Control",
  lead: valvulasControlPagina.lead,
  descripcion:
    "Trabajamos con la línea Fisher™ de Emerson: válvulas globo, rotativas y sistemas compactos de válvula y actuador, con trims intercambiables y diagnóstico inteligente para maximizar el rendimiento de la planta.",
  marca: "Fisher",
  image: "/images/productos/valvulas-control.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/brands/fisher",
};

export const valvulasSeguridadPagina = {
  eyebrow: "Válvulas de Seguridad",
  title: "Válvulas de Seguridad",
  lead: "Protegen equipos y procesos frente a condiciones de sobrepresión, un componente esencial para la integridad de las instalaciones.",
} as const;

export const valvulasSeguridadDetalle: CategoriaDetalle = {
  eyebrow: "Válvulas de Seguridad",
  title: "Válvulas de Seguridad",
  lead: valvulasSeguridadPagina.lead,
  descripcion:
    "Ofrecemos las marcas Crosby™ y Anderson Greenwood™ de Emerson: válvulas de alivio de resorte directo y operadas por piloto, con más de un siglo de liderazgo en aplicaciones críticas.",
  marca: "Crosby / Anderson Greenwood",
  image: "/images/productos/valvulas-seguridad.jpg",
  catalogoUrl:
    "https://www.emerson.com/en-us/catalog/pressure-and-safety-relief-valves",
};

export const valvulasBloqueoPagina = {
  eyebrow: "Válvulas de Bloqueo",
  title: "Válvulas de Bloqueo",
  lead: "Permiten aislar sectores del proceso para tareas de mantenimiento o garantizar un cierre seguro del flujo.",
} as const;

export const valvulasBloqueoDetalle: CategoriaDetalle = {
  eyebrow: "Válvulas de Bloqueo",
  title: "Válvulas de Bloqueo",
  lead: valvulasBloqueoPagina.lead,
  descripcion:
    "Soluciones Emerson de aislamiento y válvulas de bola / mariposa de cuarto de vuelta, con opciones de automatización mediante actuadores, para una operación confiable y de larga vida útil.",
  marca: "Emerson",
  image: "/images/productos/valvulas-bloqueo.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/products",
};

export const automatizacionPagina = {
  eyebrow: "Automatización",
  title: "Automatización",
  lead: "Integra actuadores, posicionadores digitales y sistemas de control para supervisar y optimizar los procesos en tiempo real.",
} as const;

export const automatizacionDetalle: CategoriaDetalle = {
  eyebrow: "Automatización",
  title: "Automatización",
  lead: automatizacionPagina.lead,
  descripcion:
    "Contamos con actuadores Bettis™ y posicionadores digitales FIELDVUE™ de Emerson, con calibración automática, diagnóstico en línea y funciones de seguridad (SIS) que permiten anticipar problemas sin desmontar el equipo.",
  marca: "Bettis / FIELDVUE",
  image: "/images/productos/automatizacion.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/brands/bettis",
};

export const caudalPagina = {
  eyebrow: "Caudal",
  title: "Instrumentos de Caudal",
  lead: "Conocer con precisión cuánto fluido circula por el proceso es clave para el control operativo y la optimización del consumo.",
} as const;

export const caudalDetalle: CategoriaDetalle = {
  eyebrow: "Caudal",
  title: "Instrumentos de Caudal",
  lead: caudalPagina.lead,
  descripcion:
    "Trabajamos con caudalímetros Coriolis Micro Motion™ y magnéticos Rosemount™, con muy alta exactitud y diagnósticos inteligentes que reducen paradas no planificadas.",
  marca: "Micro Motion / Rosemount",
  image: "/images/productos/caudal.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/automation/measurement-instrumentation/flow-measurement",
};

export const temperaturaPagina = {
  eyebrow: "Temperatura",
  title: "Instrumentos de Temperatura",
  lead: "La medición precisa de temperatura garantiza la calidad del proceso, protege los equipos y mantiene condiciones operativas seguras.",
} as const;

export const temperaturaDetalle: CategoriaDetalle = {
  eyebrow: "Temperatura",
  title: "Instrumentos de Temperatura",
  lead: temperaturaPagina.lead,
  descripcion:
    "Contamos con transmisores de temperatura Rosemount™, con diagnósticos como Hot Backup™ y alta estabilidad para aplicaciones críticas de control y seguridad.",
  marca: "Rosemount",
  image: "/images/productos/temperatura.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-644-temperature-transmitter-family",
};

export const presionPagina = {
  eyebrow: "Presión",
  title: "Instrumentos de Presión",
  lead: "Los transmisores de presión supervisan de forma continua el comportamiento del proceso, mejorando la seguridad y el control operacional.",
} as const;

export const presionDetalle: CategoriaDetalle = {
  eyebrow: "Presión",
  title: "Instrumentos de Presión",
  lead: presionPagina.lead,
  descripcion:
    "Trabajamos con la familia Rosemount™ 3051, la línea de transmisores de presión más instalada del mundo, con soluciones todo-en-uno para presión, nivel y caudal.",
  marca: "Rosemount",
  image: "/images/productos/presion.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family",
};

export const nivelPagina = {
  eyebrow: "Nivel",
  title: "Instrumentos de Nivel",
  lead: "Los sistemas de medición de nivel monitorean líquidos y sólidos en tanques, recipientes y silos, facilitando el control del proceso.",
} as const;

export const nivelDetalle: CategoriaDetalle = {
  eyebrow: "Nivel",
  title: "Instrumentos de Nivel",
  lead: nivelPagina.lead,
  descripcion:
    "Contamos con transmisores Rosemount™ de nivel por sello remoto y radar sin contacto, ideales para tanques presurizados, ventilados y silos.",
  marca: "Rosemount",
  image: "/images/productos/nivel.jpg",
  catalogoUrl: "https://www.emerson.com/en/measurement-instrumentation/products",
};
