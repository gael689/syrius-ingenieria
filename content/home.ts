/** Textos del Inicio (docs/04). Separados de la UI para editarlos sin tocar componentes. */

export const hero = {
  tituloFuerte: "Soluciones de automatización",
  tituloSuave: "e instrumentación para la industria",
  bajada:
    "Con más de 20 años de trayectoria, en SYRIUS Ingeniería SRL acompañamos a la industria con soluciones de automatización, instrumentación y control de procesos, ayudando a que las plantas operen de forma más segura, eficiente y confiable.",
} as const;

/** Bloque institucional "Por qué Syrius": texto corrido, sin eyebrow ni íconos. */
export const porQueSyrius = {
  titulo: "Respaldo técnico de punta a punta",
  parrafos: [
    "En SYRIUS Ingeniería SRL construimos cada relación con nuestros clientes sobre la base de la **profesionalidad** para interpretar y resolver sus necesidades.",
    "De esa manera desarrollamos propuestas de valor que consideran la cultura propia de cada planta, pensadas para concretarse en el presente y **anticipar las necesidades futuras** y la dinámica de los cambios tecnológicos.",
    "Tenemos como eje la atención y la satisfacción del cliente, construyendo **relaciones de largo alcance** dentro de un marco de transparencia en cada negocio.",
    "Por eso, junto al respaldo de EMERSON Automation Solutions, en SYRIUS Ingeniería SRL creemos ser **el socio indicado** para acompañar la instrumentación y la seguridad de sus procesos industriales.",
  ],
} as const;

export type SolucionItem = {
  titulo: string;
  texto: string;
  href: string;
  image: string;
};

export const soluciones: SolucionItem[] = [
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

/**
 * Franja "stock disponible" (docs/01: mensaje clave, no aclarar de qué
 * productos). Distinta de las demás franjas del Inicio por color, no por
 * un eyebrow o chip de estado.
 */
export const stock = {
  titulo: "Contamos con stock de diversos productos",
  texto:
    "No todo se pide a fábrica: tenemos **disponibilidad inmediata** de varios productos, listos para reducir los tiempos de entrega en tu proyecto.",
  ctaLabel: "Consultar disponibilidad",
  ctaHref: "/contacto",
} as const;

/** Feed de LinkedIn del cierre del Inicio (docs/07). */
export const linkedin = {
  companyUrl: "https://www.linkedin.com/company/syrius-ingenieria-srl/posts/?feedView=all",
  posts: [
    {
      embedUrl:
        "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7472637529163354112",
      title: "Publicación de LinkedIn de SYRIUS Ingeniería SRL",
    },
    {
      embedUrl:
        "https://www.linkedin.com/embed/feed/update/urn:li:share:7471203637755703296",
      title: "Publicación de LinkedIn de SYRIUS Ingeniería SRL",
    },
  ],
} as const;
