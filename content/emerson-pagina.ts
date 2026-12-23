/** Contenido de la página Emerson (docs/04, docs/05). Textos separados de la UI. */

export const emersonPagina = {
  title: "Tecnología líder para la industria mundial",
  lead: "Somos representantes de EMERSON Automation Solutions en Bahía Blanca, Argentina.",
  parrafos: [
    "EMERSON Automation Solutions es una compañía global con **más de un siglo de experiencia** desarrollando tecnologías para la automatización industrial, la medición de procesos y el control de plantas industriales.",
    "Su portafolio incluye sistemas de automatización, válvulas, actuadores, instrumentos de medición, software industrial y soluciones digitales que permiten **optimizar el rendimiento**, aumentar la disponibilidad de los activos y mejorar la seguridad operacional.",
    "Como **representantes de EMERSON en Bahía Blanca y la zona**, en SYRIUS Ingeniería SRL acercamos estas tecnologías a nuestros clientes, brindando asesoramiento técnico, selección de equipos y soporte especializado para cada aplicación.",
  ],
  ctaLabel: "EMERSON Automation Solutions",
  ctaHref: "https://www.emerson.com/es/corporate",
} as const;

export type Marca = {
  slug: string;
  nombre: string;
  descripcion: string;
  image: string;
  /** Color real del logo de la marca (muestreado de public/images/marcas/*.png), para el título de su card. */
  color: string;
  /** Página oficial de la marca en emerson.com/es. */
  url: string;
};

/**
 * Marcas del grupo Emerson que Syrius ofrece (ver docs/05). 8 marcas, grilla
 * pareja de 4 columnas (ver Marcas.tsx) — orden pedido por el cliente.
 */
export const marcasEmerson: Marca[] = [
  {
    slug: "fisher",
    nombre: "Fisher®",
    descripcion: "Válvulas de control",
    image: "/images/emerson/marca-fisher.jpg",
    color: "#E81828",
    url: "https://www.emerson.com/es/final-control/brands/fisher",
  },
  {
    slug: "rosemount",
    nombre: "Rosemount®",
    descripcion: "Instrumentación de medición",
    image: "/images/emerson/marca-rosemount.jpg",
    color: "#0A4788",
    url: "https://www.emerson.com/es/measurement-instrumentation/rosemount",
  },
  {
    slug: "micro-motion",
    nombre: "Micro Motion®",
    descripcion: "Caudalímetros Coriolis",
    image: "/images/emerson/marca-micro-motion.jpg",
    color: "#0A4788",
    url: "https://www.emerson.com/es/measurement-instrumentation/micro-motion",
  },
  {
    slug: "crosby",
    nombre: "Crosby™",
    descripcion: "Válvulas de alivio de presión",
    image: "/images/emerson/destacados/crosby-j-series.png",
    color: "#8B959A",
    url: "https://www.emerson.com/es/final-control/brands/crosby",
  },
  {
    slug: "anderson-greenwood",
    nombre: "Anderson Greenwood™",
    descripcion: "Válvulas de seguridad",
    image: "/images/emerson/marca-anderson-greenwood.jpg",
    color: "#8B959A",
    url: "https://www.emerson.com/es/final-control/brands/anderson-greenwood",
  },
  {
    slug: "bettis",
    nombre: "Bettis™",
    descripcion: "Actuadores",
    image: "/images/emerson/marca-bettis.jpg",
    color: "#E87838",
    url: "https://www.emerson.com/es/final-control/brands/bettis",
  },
  {
    slug: "keystone",
    nombre: "Keystone™",
    descripcion: "Válvulas de mariposa",
    image: "/images/emerson/valvulas-mariposa.webp",
    color: "#1A1B2E",
    url: "https://www.emerson.com/es/final-control/brands/keystone",
  },
  {
    slug: "biffi",
    nombre: "Biffi™",
    descripcion: "Actuadores",
    image: "/images/emerson/actuadores-biffy.webp",
    color: "#003068",
    url: "https://www.emerson.com/en/final-control/catalog/products-and-software/actuators#perPage=15&sortCriteria=relevance",
  },
];

export type MarcaCarousel = { slug: string; nombre: string; image: string };

/**
 * Logos en franja continua (carrusel) a la entrada de /emerson. Los archivos
 * todavía no están subidos: apuntan a /images/marcas/{slug}.png, que se
 * completa a mano (no rompe el build mientras falten).
 */
export const marcasCarousel: MarcaCarousel[] = [
  { slug: "micro-motion", nombre: "Micro Motion", image: "/images/marcas/micro-motion.png" },
  { slug: "fisher", nombre: "Fisher", image: "/images/marcas/fisher.png" },
  { slug: "rosemount", nombre: "Rosemount", image: "/images/marcas/rosemount.png" },
  { slug: "daniel", nombre: "Daniel", image: "/images/marcas/daniel.png" },
  { slug: "el-o-matic", nombre: "EL-O-Matic", image: "/images/marcas/el-o-matic.png" },
  { slug: "delta-v", nombre: "DeltaV", image: "/images/marcas/delta-v.png" },
  { slug: "bettis", nombre: "Bettis", image: "/images/marcas/bettis.png" },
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
