import type { IconName } from "@/components/ui/Icon";

/** Contenido de la página Empresa (docs/04). Textos separados de la UI. */

export const empresaPagina = {
  eyebrow: "Empresa",
  title: "Conocé Syrius Ingeniería",
  lead: "Syrius Ingeniería S.R.L. es una empresa especializada en automatización industrial, válvulas de control, instrumentación y soluciones para el control de procesos.",
  parrafos: [
    "Trabajamos junto a nuestros clientes para desarrollar proyectos que mejoren la seguridad operacional, optimicen la productividad y aumenten la confiabilidad de sus instalaciones.",
    "Nuestro equipo combina experiencia técnica, atención personalizada y el respaldo de tecnologías líderes a nivel mundial para ofrecer soluciones adaptadas a las necesidades de cada industria.",
  ],
  mision:
    "Brindar soluciones tecnológicas que permitan a nuestros clientes operar sus procesos industriales con mayor seguridad, eficiencia y confiabilidad.",
  vision:
    "Ser una empresa referente en automatización e instrumentación industrial, reconocida por la calidad de sus soluciones, el compromiso con sus clientes y la excelencia técnica.",
} as const;

export type Valor = { icon: IconName; titulo: string };

export const valoresEmpresa: Valor[] = [
  { icon: "target", titulo: "Compromiso con el cliente" },
  { icon: "award", titulo: "Calidad técnica" },
  { icon: "shield", titulo: "Seguridad" },
  { icon: "spark", titulo: "Innovación" },
  { icon: "users", titulo: "Trabajo en equipo" },
  { icon: "refresh", titulo: "Mejora continua" },
];
