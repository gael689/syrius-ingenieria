import type { IconName } from "@/components/ui/Icon";

/** Textos del Inicio (docs/04). Separados de la UI para editarlos sin tocar componentes. */

export const hero = {
  eyebrow: "Automatización · Instrumentación · Control de procesos",
  title: "Soluciones de automatización e instrumentación para la industria",
  bajada:
    "En Syrius Ingeniería acompañamos a la industria con soluciones de automatización, instrumentación y control de procesos, ayudando a que las plantas operen de forma más segura, eficiente y confiable.",
} as const;

export type ValorItem = {
  icon: IconName;
  titulo: string;
  texto: string;
};

export const valores: ValorItem[] = [
  {
    icon: "shield",
    titulo: "Representantes de Emerson",
    texto: "Tecnología de clase mundial con respaldo local.",
  },
  {
    icon: "chat",
    titulo: "Asesoramiento técnico",
    texto: "Selección de equipos y soporte para cada aplicación.",
  },
  {
    icon: "wrench",
    titulo: "Ingeniería y puesta en marcha",
    texto: "Acompañamiento de punta a punta del proyecto.",
  },
  {
    icon: "package",
    titulo: "Stock disponible",
    texto:
      "Disponibilidad inmediata de diversos productos para reducir tiempos de entrega.",
  },
];

/** Párrafo de apoyo que introduce los bloques de valor (docs/04). */
export const valoresIntro =
  "Somos representantes de Emerson en Bahía Blanca, acercando tecnologías de clase mundial para industrias como Oil & Gas, petroquímica, química, energía, alimentos, tratamiento de agua y otras aplicaciones industriales.";

export type SolucionItem = {
  titulo: string;
  texto: string;
  href: string;
  image: string;
};

export const soluciones: SolucionItem[] = [
  {
    titulo: "Válvulas",
    texto: "Control, seguridad y bloqueo para los procesos más exigentes.",
    href: "/productos/valvulas",
    image: "/images/home/solutions-valvulas.jpeg",
  },
  {
    titulo: "Automatización",
    texto:
      "Actuadores, posicionadores digitales y control en tiempo real.",
    href: "/productos/automatizacion",
    image: "/images/home/solutions-automatizacion.jpeg",
  },
  {
    titulo: "Instrumentos de Medición",
    texto: "Caudal, temperatura, presión y nivel con alta precisión.",
    href: "/productos/instrumentos-de-medicion",
    image: "/images/home/solutions-instrumentos.jpeg",
  },
];

export const rubros = [
  "Oil & Gas",
  "Petroquímica",
  "Química",
  "Energía",
  "Alimentos",
  "Tratamiento de agua",
];

/** Texto de compromiso, usado en el CTA de cierre (docs/04). */
export const compromiso =
  "Brindamos asesoramiento técnico, ingeniería, provisión de equipos y soporte especializado para cada proyecto, desde su planificación hasta la puesta en marcha.";
