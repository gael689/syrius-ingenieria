import type { IconName } from "@/components/ui/Icon";

/** Contenido de la página Empresa (docs/04). Textos separados de la UI. */

export const empresaPagina = {
  title: "Conocé SYRIUS Ingeniería SRL",
  lead: "SYRIUS Ingeniería SRL es una empresa especializada en automatización industrial, válvulas de control, instrumentación y soluciones para el control de procesos.",
  tituloQuienesSomos: "Quiénes somos",
  parrafos: [
    "Somos un equipo de ingenieros y técnicos especializados que, desde 2002, acompaña a la industria con dedicación y compromiso.",
    "Combinamos **experiencia técnica**, atención personalizada y el respaldo de tecnologías líderes a nivel mundial para mejorar la seguridad, la productividad y la confiabilidad de cada planta.",
  ],
  mision:
    "Brindar las mejores soluciones tecnológicas a medida, que permitan a nuestros clientes operar sus procesos industriales con mayor seguridad, eficiencia y confiabilidad.",
  vision:
    "Ser una empresa referente en automatización e instrumentación industrial, reconocida por la calidad de sus soluciones, el compromiso con sus clientes y la excelencia técnica.",
} as const;

/** Bloque "Sustentabilidad y responsabilidad ambiental" — versión resumida (pedido del cliente). */
export const sostenibilidadEmpresa = {
  titulo: "Comprometidos con una industria más eficiente y sostenible",
  subtitle:
    "Promovemos soluciones tecnológicas que ayudan a nuestros clientes a operar con mayor eficiencia, seguridad y responsabilidad ambiental.",
  items: [
    {
      image: "/images/empresa/sostenibilidad/eficiencia-energetica.jpg",
      titulo: "Eficiencia energética",
      texto: "Optimizamos el consumo de energía en cada proceso.",
    },
    {
      image: "/images/empresa/sostenibilidad/emisiones.jpg",
      titulo: "Menos emisiones",
      texto: "Ayudamos a reducir pérdidas y emisiones.",
    },
    {
      image: "/images/empresa/sostenibilidad/deteccion-fugas.jpg",
      titulo: "Detección temprana de fugas",
      texto: "Identificamos fugas antes de que se conviertan en un problema.",
    },
    {
      image: "/images/empresa/sostenibilidad/vida-util.jpg",
      titulo: "Más vida útil y seguridad",
      texto: "Prolongamos la vida útil de los activos y mejoramos la seguridad operacional.",
    },
  ],
} as const;

export type ClienteEmpresa = {
  nombre: string;
  logo: string;
  /** Logo blanco pensado para fondos oscuros: se invierte para que se vea sobre la tarjeta blanca. */
  invertir?: boolean;
};

/** Empresas con las que trabajamos, con su logo (carpeta public/images/empresa/empresas). */
export const clientesEmpresa: ClienteEmpresa[] = [
  {
    nombre: "DOW Chemical Company",
    logo: "/images/empresa/empresas/DOW-logo.svg",
  },
  {
    nombre: "Trafigura",
    logo: "/images/empresa/empresas/trafigura.png",
  },
  {
    nombre: "Compañía MEGA S.A.",
    logo: "/images/empresa/empresas/mega_nuevo.jpg",
  },
  {
    nombre: "Otamerica",
    logo: "/images/empresa/empresas/logo-otamerica-300x76.png",
  },
  {
    nombre: "Unipar Indupa SAIC",
    logo: "/images/empresa/empresas/logo-unipar.svg",
  },
  {
    nombre: "TGS",
    logo: "/images/empresa/empresas/tgs.png",
  },
  {
    nombre: "Profertil S.A.",
    logo: "/images/empresa/empresas/logo-profertil-05-1.png",
  },
  {
    nombre: "Pampa Energía",
    logo: "/images/empresa/empresas/Pampa-Energia.png",
  },
  {
    nombre: "Air Liquide Argentina S.A.",
    logo: "/images/empresa/empresas/air-liquide_1_1.svg",
  },
  {
    nombre: "Smurfit Kappa S.A.",
    logo: "/images/empresa/empresas/SW_LOGO_2COL.svg",
  },
];

export type Stat = { valor: string; label: string };

/** Cifras institucionales — solo datos verificables (ver docs/07 y contenido ya publicado del sitio). */
export const statsEmpresa: Stat[] = [
  { valor: "+20 años", label: "De trayectoria en la industria" },
  { valor: "+15 marcas", label: "De EMERSON Automation Solutions representadas" },
  { valor: "Bahía Blanca", label: "Sede y cobertura regional" },
];

export type Valor = { icon: IconName; titulo: string; texto: string };

export const valoresEmpresa: Valor[] = [
  {
    icon: "target",
    titulo: "Compromiso con el cliente",
    texto: "Acompañamos cada proyecto entendiendo la necesidad real de la planta.",
  },
  {
    icon: "award",
    titulo: "Calidad técnica",
    texto: "Soluciones seleccionadas con el mismo rigor con el que se instalan.",
  },
  {
    icon: "spark",
    titulo: "Innovación",
    texto: "Incorporamos tecnología de punta para procesos más eficientes.",
  },
  {
    icon: "users",
    titulo: "Trabajo en equipo",
    texto: "Un equipo técnico coordinado en cada etapa del proyecto.",
  },
  {
    icon: "refresh",
    titulo: "Mejora continua",
    texto: "Revisamos y optimizamos nuestros procesos de forma constante.",
  },
];
