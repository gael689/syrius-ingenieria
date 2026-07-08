import type { IconName } from "@/components/ui/Icon";

/** Textos del Inicio (docs/04). Separados de la UI para editarlos sin tocar componentes. */

export const hero = {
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
    image: "/images/home/solutions-valvulas.jpg",
  },
  {
    titulo: "Automatización",
    texto:
      "Actuadores, posicionadores digitales y control en tiempo real.",
    href: "/productos/automatizacion",
    image: "/images/home/automatizacion.jpg",
  },
  {
    titulo: "Instrumentos de Medición",
    texto: "Caudal, temperatura, presión y nivel con alta precisión.",
    href: "/productos/instrumentos-de-medicion",
    image: "/images/home/instrumentos.jpg",
  },
];

/** Feed de LinkedIn del cierre del Inicio (docs/07). */
export const linkedin = {
  companyUrl: "https://www.linkedin.com/company/syrius-ingenieria-srl/posts/?feedView=all",
  posts: [
    {
      embedUrl:
        "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7472637529163354112",
      title: "Publicación de LinkedIn de Syrius Ingeniería",
    },
    {
      embedUrl:
        "https://www.linkedin.com/embed/feed/update/urn:li:share:7471203637755703296",
      title: "Publicación de LinkedIn de Syrius Ingeniería",
    },
  ],
} as const;
