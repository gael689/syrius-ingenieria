/** Contenido de la página Emerson (docs/04, docs/05). Textos separados de la UI. */

export const emersonPagina = {
  eyebrow: "Nuestra representación",
  title: "Tecnología líder para la industria mundial",
  parrafos: [
    "Emerson Electric es una compañía global con más de un siglo de experiencia desarrollando tecnologías para la automatización industrial, la medición de procesos y el control de plantas industriales.",
    "Su portafolio incluye sistemas de automatización, válvulas, actuadores, instrumentación de medición, software industrial y soluciones digitales que permiten optimizar el rendimiento, aumentar la disponibilidad de los activos y mejorar la seguridad operacional.",
    "Como representantes de Emerson en Bahía Blanca, en Syrius Ingeniería acercamos estas tecnologías a nuestros clientes, brindando asesoramiento técnico, selección de equipos y soporte especializado para cada aplicación.",
  ],
  ctaLabel: "Emerson Automation Solutions",
  ctaHref: "https://www.emerson.com/es/corporate",
} as const;

export type Marca = { nombre: string; descripcion: string };

/** Marcas del grupo Emerson que Syrius ofrece (ver docs/05). */
export const marcasEmerson: Marca[] = [
  { nombre: "Fisher", descripcion: "Válvulas de control" },
  { nombre: "Rosemount", descripcion: "Instrumentación de medición" },
  { nombre: "Crosby", descripcion: "Válvulas de alivio de presión" },
  { nombre: "Anderson Greenwood", descripcion: "Válvulas de seguridad" },
  { nombre: "Micro Motion", descripcion: "Caudalímetros Coriolis" },
  { nombre: "Bettis", descripcion: "Actuadores" },
  { nombre: "FIELDVUE", descripcion: "Posicionadores digitales" },
];
