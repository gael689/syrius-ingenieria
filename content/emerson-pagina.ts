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

export type Marca = { slug: string; nombre: string; descripcion: string; image: string };

/** Marcas del grupo Emerson que Syrius ofrece (ver docs/05). */
export const marcasEmerson: Marca[] = [
  {
    slug: "fisher",
    nombre: "Fisher",
    descripcion: "Válvulas de control",
    image: "/images/emerson/marca-fisher.jpeg",
  },
  {
    slug: "rosemount",
    nombre: "Rosemount",
    descripcion: "Instrumentación de medición",
    image: "/images/emerson/marca-rosemount.jpeg",
  },
  {
    slug: "crosby",
    nombre: "Crosby",
    descripcion: "Válvulas de alivio de presión",
    image: "/images/emerson/marca-crosby.png",
  },
  {
    slug: "anderson-greenwood",
    nombre: "Anderson Greenwood",
    descripcion: "Válvulas de seguridad",
    image: "/images/emerson/marca-anderson-greenwood.jpeg",
  },
  {
    slug: "micro-motion",
    nombre: "Micro Motion",
    descripcion: "Caudalímetros Coriolis",
    image: "/images/emerson/marca-micro-motion.jpeg",
  },
  {
    slug: "bettis",
    nombre: "Bettis",
    descripcion: "Actuadores",
    image: "/images/emerson/marca-bettis.jpeg",
  },
  {
    slug: "fieldvue",
    nombre: "FIELDVUE",
    descripcion: "Posicionadores digitales",
    image: "/images/emerson/marca-fieldvue.png",
  },
];
