/** Contenido de Productos (docs/05, docs/plan-nueva-estructura-productos.md). Cada categoría es una ruta propia. */

export const productosOverview = {
  title: "Productos EMERSON",
  lead: "Trabajamos con las principales marcas de EMERSON Automation Solutions para ofrecer soluciones de elementos finales de control e instrumentación de medición a la industria.",
} as const;

export type CategoriaCard = {
  titulo: string;
  texto: string;
  href: string;
  image: string;
};

export const categoriasProductos: CategoriaCard[] = [
  {
    titulo: "Elementos finales de control",
    texto: "Válvulas, actuadores, reguladores e instrumentación para operar y proteger el proceso.",
    href: "/productos/elementos-finales-de-control",
    image: "/images/productos/elementos-finales-control.jpg",
  },
  {
    titulo: "Instrumentos de Medición",
    texto: "Caudal, temperatura, presión, nivel y analítica de gases y líquidos con alta precisión.",
    href: "/productos/instrumentos-de-medicion",
    image: "/images/home/instrumentos.jpg",
  },
];

export const elementosFinalesControlCategorias: CategoriaCard[] = [
  {
    titulo: "Válvulas",
    texto: "Control, aislación y seguridad para los procesos más exigentes.",
    href: "/productos/elementos-finales-de-control/valvulas",
    image: "/images/productos/valvulas-control.jpg",
  },
  {
    titulo: "Actuadores",
    texto: "Automatización eléctrica, neumática e hidráulica de válvulas de cuarto de vuelta y lineales.",
    href: "/productos/elementos-finales-de-control/actuadores",
    image: "/images/productos/actuadores-neumaticos.jpg",
  },
  {
    titulo: "Reguladores",
    texto: "Control autónomo de presión y contra-presión sin necesidad de energía eléctrica.",
    href: "/productos/elementos-finales-de-control/reguladores",
    image: "/images/productos/reguladores-presion.jpg",
  },
  {
    titulo: "Instrumentación",
    texto: "Transductores, controladores, posicionadores digitales y software de diagnóstico.",
    href: "/productos/elementos-finales-de-control/instrumentacion",
    image: "/images/productos/posicionadores.jpg",
  },
];

export const valvulasOverview = {
  title: "Válvulas industriales EMERSON",
  lead: "Las válvulas industriales controlan, regulan y protegen los procesos productivos. En SYRIUS Ingeniería SRL ofrecemos soluciones EMERSON diseñadas para brindar la máxima confiabilidad, incluso en las aplicaciones más exigentes.",
  image: "/images/productos/valvulas-control.jpg",
} as const;

export const valvulasCategorias: CategoriaCard[] = [
  {
    titulo: "Válvulas de Control",
    texto: "Regulan automáticamente caudal, presión, temperatura o nivel, manteniendo estable el proceso.",
    href: "/productos/elementos-finales-de-control/valvulas/control",
    image: "/images/productos/valvulas-control.jpg",
  },
  {
    titulo: "Válvulas de Aislación",
    texto: "Aíslan sectores del proceso para mantenimiento o para garantizar un cierre seguro del flujo.",
    href: "/productos/elementos-finales-de-control/valvulas/aislacion",
    image: "/images/productos/valvulas-aislacion.jpg",
  },
  {
    titulo: "Válvulas de Seguridad/Alivio",
    texto: "Protegen equipos y procesos frente a condiciones de sobrepresión.",
    href: "/productos/elementos-finales-de-control/valvulas/seguridad-alivio",
    image: "/images/productos/valvulas-seguridad.jpg",
  },
];

export const actuadoresOverview = {
  title: "Actuadores EMERSON",
  lead: "Automatizan válvulas de cuarto de vuelta y lineales, permitiendo operación remota y funciones de seguridad. Trabajamos con las líneas eléctricas, neumáticas e hidráulicas de EMERSON.",
  image: "/images/productos/actuadores-neumaticos.jpg",
} as const;

export const actuadoresCategorias: CategoriaCard[] = [
  {
    titulo: "Eléctricos",
    texto: "Operación remota con motor eléctrico, monitoreo de posición y retorno por resorte fail-safe.",
    href: "/productos/elementos-finales-de-control/actuadores/electricos",
    image: "/images/productos/actuadores-electricos.jpg",
  },
  {
    titulo: "Neumáticos",
    texto: "Automatización con aire comprimido, diseño scotch yoke modular, apto para aplicaciones SIL.",
    href: "/productos/elementos-finales-de-control/actuadores/neumaticos",
    image: "/images/productos/actuadores-neumaticos.jpg",
  },
  {
    titulo: "Hidráulicos",
    texto: "Alto torque en espacios compactos, ideales para válvulas de gran diámetro y paradas de emergencia.",
    href: "/productos/elementos-finales-de-control/actuadores/hidraulicos",
    image: "/images/productos/actuadores-hidraulicos.jpg",
  },
];

export const reguladoresOverview = {
  title: "Reguladores EMERSON",
  lead: "Mantienen de forma autónoma la presión de un sistema, sin necesidad de energía eléctrica. Trabajamos con la línea Fisher™ de reguladores de presión y contra-presión.",
  image: "/images/productos/reguladores-presion.jpg",
} as const;

export const reguladoresCategorias: CategoriaCard[] = [
  {
    titulo: "De Presión",
    texto: "Mantienen estable la presión de salida ante variaciones de caudal o presión de entrada.",
    href: "/productos/elementos-finales-de-control/reguladores/presion",
    image: "/images/productos/reguladores-presion.jpg",
  },
  {
    titulo: "De Contra-Presión",
    texto: "Mantienen una presión mínima aguas arriba, protegiendo equipos aguas abajo del proceso.",
    href: "/productos/elementos-finales-de-control/reguladores/contrapresion",
    image: "/images/productos/reguladores-contrapresion.jpg",
  },
];

export const instrumentacionOverview = {
  title: "Instrumentación EMERSON",
  lead: "Transductores, controladores neumáticos, posicionadores digitales y software para configurar, operar y diagnosticar válvulas de control.",
  image: "/images/productos/posicionadores.jpg",
} as const;

export const instrumentacionCategorias: CategoriaCard[] = [
  {
    titulo: "Transductores I/P",
    texto: "Convierten una señal eléctrica de control en una señal neumática proporcional.",
    href: "/productos/elementos-finales-de-control/instrumentacion/transductores-ip",
    image: "/images/productos/transductores-ip.jpg",
  },
  {
    titulo: "Controladores Neumáticos",
    texto: "Instrumentos autónomos que corrigen el proceso sin necesidad de energía eléctrica.",
    href: "/productos/elementos-finales-de-control/instrumentacion/controladores-neumaticos",
    image: "/images/productos/controladores-neumaticos.jpg",
  },
  {
    titulo: "Posicionadores",
    texto: "Controlan con precisión la posición de la válvula y diagnostican su estado en línea.",
    href: "/productos/elementos-finales-de-control/instrumentacion/posicionadores",
    image: "/images/productos/posicionadores.jpg",
  },
  {
    titulo: "Software",
    texto: "Configuración, calibración y diagnóstico predictivo de válvulas de control.",
    href: "/productos/elementos-finales-de-control/instrumentacion/software",
    image: "/images/productos/software-valvelink.jpg",
  },
];

export const instrumentosOverview = {
  title: "Instrumentos de Medición",
  lead: "Medición precisa de las variables de proceso para un mejor control operativo, más seguridad y mayor eficiencia. Contamos con instrumentación Rosemount y Micro Motion de EMERSON.",
  image: "/images/home/instrumentos.jpg",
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
  {
    titulo: "Analítica de Gases",
    texto: "Medición continua de oxígeno y combustibles en gases de combustión.",
    href: "/productos/instrumentos-de-medicion/analitica-gases",
    image: "/images/productos/analitica-gases.jpg",
  },
  {
    titulo: "Analítica de Líquidos",
    texto: "Medición continua de pH, conductividad, oxígeno disuelto y turbidez.",
    href: "/productos/instrumentos-de-medicion/analitica-liquidos",
    image: "/images/productos/analitica-liquidos.jpg",
  },
];

/**
 * Ficha "por tipo de producto": título único (portada + contenido), foto
 * (reusada como hero y como imagen de la sección de descripción — mismo
 * archivo en los dos lugares), descripción de marca(s) y link al catálogo Emerson.
 */
export type CategoriaDetalle = {
  title: string;
  lead: string;
  descripcion: string;
  marca: string;
  image: string;
  catalogoUrl: string;
};

export const valvulasControl: CategoriaDetalle = {
  title: "Válvulas de Control",
  lead: "Regulan automáticamente variables como caudal, presión, temperatura o nivel, manteniendo estable el proceso y mejorando la eficiencia operativa.",
  descripcion:
    "Trabajamos con la línea **Fisher™** de EMERSON: válvulas globo, rotativas y sistemas compactos de válvula y actuador, con trims intercambiables y diagnóstico inteligente para maximizar el rendimiento de la planta.",
  marca: "Fisher",
  image: "/images/productos/valvulas-control.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/brands/fisher",
};

export const valvulasAislacion: CategoriaDetalle = {
  title: "Válvulas de Aislación",
  lead: "Permiten aislar sectores del proceso para tareas de mantenimiento o garantizar un cierre seguro del flujo.",
  descripcion:
    "Trabajamos con las líneas **Keystone™** (válvulas mariposa) y Vanessa™ (válvulas triple excéntrica) de EMERSON, reconocidas por su hermeticidad, robustez y larga vida útil en servicio industrial exigente, con opción de automatización mediante actuadores.",
  marca: "Keystone / Vanessa",
  image: "/images/productos/valvulas-aislacion.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/brands/keystone",
};

export const valvulasSeguridadAlivio: CategoriaDetalle = {
  title: "Válvulas de Seguridad/Alivio",
  lead: "Protegen equipos y procesos frente a condiciones de sobrepresión, un componente esencial para la integridad de las instalaciones.",
  descripcion:
    "Ofrecemos las marcas **Crosby™** (línea J-Series, de resorte directo) y Anderson Greenwood™ (operadas por piloto) de EMERSON, con más de un siglo de liderazgo en aplicaciones críticas de alivio y seguridad.",
  marca: "Crosby / Anderson Greenwood",
  image: "/images/productos/valvulas-seguridad.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/crosby-j-series",
};

export const actuadoresElectricos: CategoriaDetalle = {
  title: "Actuadores Eléctricos",
  lead: "Automatizan válvulas de cuarto de vuelta mediante motores eléctricos, con operación remota y funciones de seguridad.",
  descripcion:
    "Trabajamos con actuadores eléctricos **Bettis™** (RTS y XTE3000, con retorno por resorte fail-safe), EIM™ y Fisher™ easy-Drive™, que permiten monitoreo de posición y comunicación digital sin necesidad de aire comprimido.",
  marca: "Bettis / EIM / Fisher",
  image: "/images/productos/actuadores-electricos.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/bettis-sku-xte3000",
};

export const actuadoresNeumaticos: CategoriaDetalle = {
  title: "Actuadores Neumáticos",
  lead: "Automatizan válvulas de cuarto de vuelta con aire comprimido, mediante un diseño modular tipo yugo escocés.",
  descripcion:
    "Los actuadores neumáticos **Bettis™** (Serie G y GS) utilizan un diseño scotch yoke modular que simplifica el mantenimiento y garantiza el torque requerido, incluso en aplicaciones de seguridad instrumentada (SIL).",
  marca: "Bettis",
  image: "/images/productos/actuadores-neumaticos.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/products/bettis-g-series-pneumatic",
};

export const actuadoresHidraulicos: CategoriaDetalle = {
  title: "Actuadores Hidráulicos",
  lead: "Entregan alto torque en espacios compactos, ideales para válvulas de gran diámetro o paradas de emergencia.",
  descripcion:
    "Los actuadores hidráulicos **Bettis™** (Serie G Hydraulic, GVO y EHO electro-hidráulico) ofrecen fuerza de cierre confiable y respuesta rápida, especialmente en sistemas de parada de seguridad (ESD).",
  marca: "Bettis",
  image: "/images/productos/actuadores-hidraulicos.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/products/bettis-g-series-hydraulic",
};

export const reguladoresPresion: CategoriaDetalle = {
  title: "Reguladores de Presión",
  lead: "Mantienen automáticamente una presión de salida estable, independientemente de las variaciones de caudal o presión de entrada.",
  descripcion:
    "Trabajamos con reguladores **Fisher™ EZR** (pilotados, para servicios exigentes) y 67C/67CFR (suministro de instrumentos), esenciales para alimentar instrumentos neumáticos o controlar presión en procesos de gas y líquido.",
  marca: "Fisher",
  image: "/images/productos/reguladores-presion.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/fisher-ezr",
};

export const reguladoresContrapresion: CategoriaDetalle = {
  title: "Reguladores de Contra-Presión",
  lead: "Mantienen una presión mínima aguas arriba del equipo, protegiendo el sistema frente a variaciones aguas abajo.",
  descripcion:
    "Los reguladores de contra-presión **Fisher™ MR98 y MR108** protegen separadores, tanques y sistemas de distribución de gas frente a variaciones de presión, con alta capacidad de alivio.",
  marca: "Fisher",
  image: "/images/productos/reguladores-contrapresion.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/fisher-mr98",
};

export const transductoresIP: CategoriaDetalle = {
  title: "Transductores I/P",
  lead: "Convierten una señal eléctrica de control en una señal neumática proporcional.",
  descripcion:
    "El transductor **Fisher™ 846** convierte una señal de 4-20 mA en una señal neumática proporcional, permitiendo operar actuadores y posicionadores neumáticos desde sistemas de control electrónicos.",
  marca: "Fisher",
  image: "/images/productos/transductores-ip.jpg",
  catalogoUrl: "https://www.emerson.com/en/final-control/products/fisher-846",
};

export const controladoresNeumaticos: CategoriaDetalle = {
  title: "Controladores Neumáticos",
  lead: "Instrumentos autónomos que comparan la variable de proceso con un punto de ajuste, sin necesidad de energía eléctrica.",
  descripcion:
    "Los controladores neumáticos **Fisher™ 4160 y 2500 Series** generan una señal de corrección neumática de forma autónoma, ideales para plantas sin infraestructura electrónica o en zonas clasificadas.",
  marca: "Fisher",
  image: "/images/productos/controladores-neumaticos.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/fisher-2500",
};

export const posicionadores: CategoriaDetalle = {
  title: "Posicionadores",
  lead: "Controlan con precisión la posición de la válvula y diagnostican su estado en línea, sin necesidad de desmontarla.",
  descripcion:
    "Los posicionadores digitales **FIELDVUE™** —el nuevo DVC7K, además del DVC6200 y el DVC2000— comunican por HART o Foundation Fieldbus y ofrecen diagnóstico avanzado del estado de la válvula, permitiendo mantenimiento predictivo.",
  marca: "FIELDVUE (Fisher)",
  image: "/images/productos/posicionadores.jpg",
  catalogoUrl: "https://www.emerson.com/en-us/catalog/fisher-dvc7k",
};

export const software: CategoriaDetalle = {
  title: "Software",
  lead: "Configuración, calibración y diagnóstico predictivo de válvulas de control desde una sola plataforma.",
  descripcion:
    "El software **AMS Device Manager**, con la aplicación ValveLink™, permite configurar y diagnosticar en línea las válvulas equipadas con posicionadores FIELDVUE™, anticipando fallas y reduciendo paradas no planificadas.",
  marca: "AMS Device Manager / ValveLink",
  image: "/images/productos/software-valvelink.jpg",
  catalogoUrl:
    "https://www.emerson.com/es/automation-systems/asset-performance-management/field-device-management/ams-device-manager/ams-valvelink-snap-on",
};

export const caudal: CategoriaDetalle = {
  title: "Instrumentos de Caudal",
  lead: "Conocer con precisión cuánto fluido circula por el proceso es clave para el control operativo y la optimización del consumo.",
  descripcion:
    "Trabajamos con caudalímetros Coriolis **Micro Motion™** y magnéticos Rosemount™, con muy alta exactitud y diagnósticos inteligentes que reducen paradas no planificadas.",
  marca: "Micro Motion / Rosemount",
  image: "/images/productos/caudal.jpg",
  catalogoUrl:
    "https://www.emerson.com/en-us/automation/measurement-instrumentation/flow-measurement",
};

export const temperatura: CategoriaDetalle = {
  title: "Instrumentos de Temperatura",
  lead: "La medición precisa de temperatura garantiza la calidad del proceso, protege los equipos y mantiene condiciones operativas seguras.",
  descripcion:
    "Contamos con transmisores de temperatura **Rosemount™**, con diagnósticos como Hot Backup™ y alta estabilidad para aplicaciones críticas de control y seguridad.",
  marca: "Rosemount",
  image: "/images/productos/temperatura.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-644-temperature-transmitter-family",
};

export const presion: CategoriaDetalle = {
  title: "Instrumentos de Presión",
  lead: "Los transmisores de presión supervisan de forma continua el comportamiento del proceso, mejorando la seguridad y el control operacional.",
  descripcion:
    "Trabajamos con la familia **Rosemount™ 3051**, la línea de transmisores de presión más instalada del mundo, con soluciones todo-en-uno para presión, nivel y caudal.",
  marca: "Rosemount",
  image: "/images/productos/presion.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family",
};

export const nivel: CategoriaDetalle = {
  title: "Instrumentos de Nivel",
  lead: "Los sistemas de medición de nivel monitorean líquidos y sólidos en tanques, recipientes y silos, facilitando el control del proceso.",
  descripcion:
    "Contamos con transmisores **Rosemount™** de nivel por sello remoto y radar sin contacto, ideales para tanques presurizados, ventilados y silos.",
  marca: "Rosemount",
  image: "/images/productos/nivel.jpg",
  catalogoUrl: "https://www.emerson.com/en/measurement-instrumentation/products",
};

export const analiticaGases: CategoriaDetalle = {
  title: "Analítica de Gases",
  lead: "Medición continua de oxígeno y combustibles en gases de combustión, para optimizar la eficiencia y reducir emisiones.",
  descripcion:
    "Los analizadores **Rosemount™** (6888A/6888C in situ y OCX8800) miden de forma continua la composición de gases de combustión en calderas, hornos y calentadores, ayudando a reducir el consumo energético y las emisiones de NOx, CO y CO2.",
  marca: "Rosemount",
  image: "/images/productos/analitica-gases.jpg",
  catalogoUrl:
    "https://www.emerson.com/en/measurement-instrumentation/products/rosemount-6888a-in-situ-oxygen-analyzer",
};

export const analiticaLiquidos: CategoriaDetalle = {
  title: "Analítica de Líquidos",
  lead: "Medición continua de pH, conductividad, oxígeno disuelto y turbidez en procesos líquidos.",
  descripcion:
    "Los analizadores **Rosemount™** (Model 56 y transmisor 1058) miden parámetros críticos de calidad de agua y proceso, utilizados en tratamiento de efluentes, industria química, alimenticia y de ciencias de la vida.",
  marca: "Rosemount",
  image: "/images/productos/analitica-liquidos.jpg",
  catalogoUrl:
    "https://www.emerson.com/en-us/automation/measurement-instrumentation/liquid-analysis",
};
