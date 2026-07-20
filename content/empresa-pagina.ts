import type { IconName } from "@/components/ui/Icon";

/** Contenido de la página Empresa (docs/04). Textos separados de la UI. */

export const empresaPagina = {
  title: "Conocé SYRIUS Ingeniería SRL",
  lead: "SYRIUS Ingeniería SRL es una empresa especializada en automatización industrial, válvulas de control, instrumentación y soluciones para el control de procesos.",
  parrafos: [
    "Desde 2002 trabajamos junto a nuestros clientes para desarrollar proyectos que mejoren la seguridad operacional, optimicen la productividad y aumenten la confiabilidad de sus instalaciones.",
    "Nuestro equipo combina experiencia técnica, atención personalizada y el respaldo de tecnologías líderes a nivel mundial para ofrecer soluciones adaptadas a las necesidades de cada industria.",
  ],
  mision:
    "Brindar las mejores soluciones tecnológicas a medida, que permitan a nuestros clientes operar sus procesos industriales con mayor seguridad, eficiencia y confiabilidad.",
  vision:
    "Ser una empresa referente en automatización e instrumentación industrial, reconocida por la calidad de sus soluciones, el compromiso con sus clientes y la excelencia técnica.",
} as const;

export type Stat = { valor: string; label: string };

/** Cifras institucionales — solo datos verificables (ver docs/07 y contenido ya publicado del sitio). */
export const statsEmpresa: Stat[] = [
  { valor: "+20 años", label: "De trayectoria en la industria" },
  { valor: "+15 marcas", label: "De Emerson Automation Solutions representadas" },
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
