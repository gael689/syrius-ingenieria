/** Contenido de la página Emerson (docs/04, docs/05). Textos separados de la UI. */

export const emersonPagina = {
  title: "Tecnología líder para la industria mundial",
  parrafos: [
    "Emerson Automation Solutions es una compañía global con **más de un siglo de experiencia** desarrollando tecnologías para la automatización industrial, la medición de procesos y el control de plantas industriales.",
    "Su portafolio incluye sistemas de automatización, válvulas, actuadores, instrumentación de medición, software industrial y soluciones digitales que permiten **optimizar el rendimiento**, aumentar la disponibilidad de los activos y mejorar la seguridad operacional.",
    "Como **representantes de Emerson en Bahía Blanca y la zona**, en SYRIUS Ingeniería SRL acercamos estas tecnologías a nuestros clientes, brindando asesoramiento técnico, selección de equipos y soporte especializado para cada aplicación.",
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
    image: "/images/emerson/marca-fisher.jpg",
  },
  {
    slug: "rosemount",
    nombre: "Rosemount",
    descripcion: "Instrumentación de medición",
    image: "/images/emerson/marca-rosemount.jpg",
  },
  {
    slug: "micro-motion",
    nombre: "Micro Motion",
    descripcion: "Caudalímetros Coriolis",
    image: "/images/emerson/marca-micro-motion.jpg",
  },
  {
    slug: "anderson-greenwood",
    nombre: "Anderson Greenwood",
    descripcion: "Válvulas de seguridad",
    image: "/images/emerson/marca-anderson-greenwood.jpg",
  },
  {
    slug: "crosby",
    nombre: "Crosby",
    descripcion: "Válvulas de alivio de presión",
    image: "/images/emerson/marca-crosby.jpg",
  },
  {
    slug: "bettis",
    nombre: "Bettis",
    descripcion: "Actuadores",
    image: "/images/emerson/marca-bettis.jpg",
  },
  {
    slug: "fieldvue",
    nombre: "FIELDVUE",
    descripcion: "Posicionadores digitales",
    image: "/images/emerson/marca-fieldvue.jpg",
  },
];

export type MarcaCarousel = { slug: string; nombre: string; image: string };

/**
 * Logos en franja continua (carrusel) a la entrada de /emerson. Los archivos
 * todavía no están subidos: apuntan a /images/marcas/{slug}.png, que se
 * completa a mano (no rompe el build mientras falten).
 */
export const marcasCarousel: MarcaCarousel[] = [
  { slug: "rosemount", nombre: "Rosemount", image: "/images/marcas/rosemount.png" },
  { slug: "micro-motion", nombre: "Micro Motion", image: "/images/marcas/micro-motion.png" },
  { slug: "daniel", nombre: "Daniel", image: "/images/marcas/daniel.png" },
  { slug: "el-o-matic", nombre: "EL-O-Matic", image: "/images/marcas/el-o-matic.png" },
  { slug: "delta-v", nombre: "DeltaV", image: "/images/marcas/delta-v.png" },
  { slug: "bettis", nombre: "Bettis", image: "/images/marcas/bettis.png" },
  { slug: "fisher", nombre: "Fisher", image: "/images/marcas/fisher.png" },
  { slug: "anderson-greenwood", nombre: "Anderson Greenwood", image: "/images/marcas/anderson-greenwood.png" },
  { slug: "biffi", nombre: "Biffi", image: "/images/marcas/biffi.png" },
  { slug: "ams", nombre: "AMS", image: "/images/marcas/ams.png" },
  { slug: "crosby", nombre: "Crosby", image: "/images/marcas/crosby.png" },
  { slug: "keystone", nombre: "Keystone", image: "/images/marcas/keystone.png" },
  { slug: "ktm", nombre: "KTM", image: "/images/marcas/ktm.png" },
  { slug: "tescom", nombre: "Tescom", image: "/images/marcas/tescom.png" },
  { slug: "vanessa", nombre: "Vanessa", image: "/images/marcas/vanessa.png" },
  { slug: "hytork", nombre: "Hytork", image: "/images/marcas/hytork.png" },
  { slug: "yarway", nombre: "Yarway", image: "/images/marcas/yarway.png" },
];
