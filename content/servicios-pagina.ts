import type { IconName } from "@/components/ui/Icon";

/**
 * Contenido de Servicios (docs/06). Los `textoObligatorio` de cada subpágina son
 * OBLIGATORIOS y NO modificables: deben renderizarse tal cual, sin parafrasear.
 */

export const serviciosOverview = {
  eyebrow: "Servicios",
  title: "Servicios de ingeniería y mantenimiento",
  lead: "Acompañamos a la industria con servicios especializados de ingeniería, mantenimiento de válvulas e instrumentos, para operar procesos más seguros, eficientes y confiables.",
};

export type ServicioCard = {
  slug: string;
  titulo: string;
  resumen: string;
  icon: IconName;
  href: string;
};

export const serviciosCards: ServicioCard[] = [
  {
    slug: "ingenieria",
    titulo: "Ingeniería",
    resumen:
      "Proyectos de automatización, control e instrumentación, de la ingeniería conceptual a la puesta en marcha.",
    icon: "cpu",
    href: "/servicios/ingenieria",
  },
  {
    slug: "mantenimiento-valvulas",
    titulo: "Mantenimiento de Válvulas",
    resumen:
      "Diagnóstico, reparación, calibración y certificación para válvulas, actuadores y accesorios.",
    icon: "valve",
    href: "/servicios/mantenimiento-valvulas",
  },
  {
    slug: "instrumentos",
    titulo: "Instrumentos",
    resumen:
      "Instalación, configuración, calibración y mantenimiento de instrumentos de proceso.",
    icon: "gauge",
    href: "/servicios/instrumentos",
  },
];

export type ServicioDetalle = {
  eyebrow: string;
  title: string;
  /** Texto obligatorio (docs/06): no modificar, mostrar tal cual. */
  textoObligatorio: string;
  bullets: string[];
  icon: IconName;
};

export const ingenieria: ServicioDetalle = {
  eyebrow: "Servicios",
  title: "Ingeniería",
  textoObligatorio:
    "Diseñamos soluciones de ingeniería que optimizan el desempeño, la seguridad y la confiabilidad de los procesos industriales. Nuestro equipo desarrolla proyectos de automatización, control e instrumentación, brindando soporte técnico especializado desde la ingeniería conceptual hasta la puesta en marcha.",
  bullets: [
    "Ingeniería conceptual y de detalle",
    "Automatización y control de procesos",
    "Selección e integración de instrumentación",
    "Soporte técnico hasta la puesta en marcha",
  ],
  icon: "cpu",
};

export const mantenimientoValvulas: ServicioDetalle = {
  eyebrow: "Servicios",
  title: "Mantenimiento de Válvulas",
  textoObligatorio:
    "Maximizamos la disponibilidad y el rendimiento de los activos mediante servicios especializados para válvulas de control, válvulas de seguridad, actuadores y accesorios. Realizamos diagnóstico, mantenimiento, reparación, calibración, pruebas y certificación, ayudando a reducir tiempos de parada y extender la vida útil de los equipos.",
  bullets: ["Diagnóstico", "Reparación", "Calibración", "Pruebas y certificación"],
  icon: "valve",
};

export const instrumentos: ServicioDetalle = {
  eyebrow: "Servicios",
  title: "Instrumentos",
  textoObligatorio:
    "Proveemos servicios integrales para instrumentos de proceso, incluyendo instalación, configuración, calibración, verificación y mantenimiento. Nuestras soluciones aseguran mediciones precisas, mayor confiabilidad operativa y un mejor desempeño de los sistemas de control en aplicaciones industriales críticas.",
  bullets: ["Instalación", "Configuración", "Calibración y verificación", "Mantenimiento"],
  icon: "gauge",
};
