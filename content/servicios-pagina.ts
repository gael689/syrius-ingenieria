/**
 * Contenido de Servicios (docs/06). Los `textoObligatorio` de cada subpágina son
 * OBLIGATORIOS y NO modificables: deben renderizarse tal cual, sin parafrasear.
 */

export const serviciosOverview = {
  title: "Servicios de ingeniería y mantenimiento",
  lead: "Acompañamos a la industria con servicios especializados de ingeniería, mantenimiento de válvulas e instrumentos, para operar procesos más seguros, eficientes y confiables.",
};

export type ServicioDetalle = {
  title: string;
  /** Texto obligatorio (docs/06): no modificar, mostrar tal cual. */
  textoObligatorio: string;
  bullets: string[];
};

export const ingenieria: ServicioDetalle = {
  title: "Ingeniería",
  textoObligatorio:
    "Diseñamos soluciones de ingeniería que optimizan el desempeño, la seguridad y la confiabilidad de los procesos industriales. Nuestro equipo desarrolla proyectos de automatización, control e instrumentación, brindando soporte técnico especializado desde la ingeniería conceptual hasta la puesta en marcha.",
  bullets: [
    "Selección e integración de instrumentación",
    "Soporte técnico hasta la puesta en marcha",
    "Automatización y control de procesos",
    "Ingeniería conceptual y de detalle",
  ],
};

export const mantenimientoValvulas: ServicioDetalle = {
  title: "Mantenimiento de Válvulas",
  textoObligatorio:
    "Maximizamos la disponibilidad y el rendimiento de los activos mediante servicios especializados para válvulas de control, válvulas de seguridad, actuadores y accesorios. Realizamos diagnóstico, mantenimiento, reparación, calibración, pruebas y certificación, ayudando a reducir tiempos de parada y extender la vida útil de los equipos.",
  bullets: ["Diagnóstico", "Reparación", "Calibración", "Pruebas y certificación"],
};

export const instrumentos: ServicioDetalle = {
  title: "Instrumentos",
  textoObligatorio:
    "Proveemos servicios integrales para instrumentos de proceso, incluyendo instalación, configuración, calibración, verificación y mantenimiento. Nuestras soluciones aseguran mediciones precisas, mayor confiabilidad operativa y un mejor desempeño de los sistemas de control en aplicaciones industriales críticas.",
  bullets: ["Instalación", "Configuración", "Calibración y verificación", "Mantenimiento"],
};

/**
 * Redactado a partir del contenido migrado de Productos > Automatización;
 * a diferencia de las 3 secciones anteriores, este texto NO proviene de
 * docs/06 y puede editarse libremente.
 */
export const automatizacion: ServicioDetalle = {
  title: "Automatización",
  textoObligatorio:
    "Integramos actuadores, posicionadores digitales y sistemas de control para supervisar y optimizar los procesos industriales en tiempo real. Trabajamos con las principales marcas del mercado —Bettis™, Fisher™ y EIM™, entre otras— junto con posicionadores digitales FIELDVUE™ de Emerson, con calibración automática, diagnóstico en línea y previsión de mantenimiento que permiten anticipar fallas sin desmontar el equipo, además de funciones de seguridad (SIS).",
  bullets: [
    "Actuadores de múltiples marcas",
    "Posicionadores digitales FIELDVUE",
    "Diagnóstico y prevención de fallas",
    "Funciones de seguridad (SIS)",
  ],
};
