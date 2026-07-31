import type { NavItem } from "@/lib/types";

/**
 * Definición del menú principal (docs/02). El Header lo renderiza a partir de
 * estos datos: para agregar/quitar ítems se edita acá, no el componente.
 */
export const navegacion: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Empresa", href: "/empresa" },
  { label: "EMERSON", href: "/emerson" },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Ingeniería", href: "/servicios#ingenieria" },
      {
        label: "Mantenimiento de Válvulas",
        href: "/servicios#mantenimiento-valvulas",
      },
      { label: "Instrumentos", href: "/servicios#instrumentos" },
      { label: "Automatización", href: "/servicios#automatizacion" },
    ],
  },
  {
    label: "Productos",
    href: "/productos",
    children: [
      {
        label: "Elementos finales de control",
        href: "/productos/elementos-finales-de-control",
        children: [
          {
            label: "Válvulas",
            href: "/productos/elementos-finales-de-control/valvulas",
            children: [
              {
                label: "Válvulas de Control",
                href: "/productos/elementos-finales-de-control/valvulas/control",
              },
              {
                label: "Válvulas de Aislación",
                href: "/productos/elementos-finales-de-control/valvulas/aislacion",
              },
              {
                label: "Válvulas de Seguridad/Alivio",
                href: "/productos/elementos-finales-de-control/valvulas/seguridad-alivio",
              },
            ],
          },
          {
            label: "Actuadores",
            href: "/productos/elementos-finales-de-control/actuadores",
            children: [
              {
                label: "Eléctricos",
                href: "/productos/elementos-finales-de-control/actuadores/electricos",
              },
              {
                label: "Neumáticos",
                href: "/productos/elementos-finales-de-control/actuadores/neumaticos",
              },
              {
                label: "Hidráulicos",
                href: "/productos/elementos-finales-de-control/actuadores/hidraulicos",
              },
            ],
          },
          {
            label: "Reguladores",
            href: "/productos/elementos-finales-de-control/reguladores",
            children: [
              {
                label: "De Presión",
                href: "/productos/elementos-finales-de-control/reguladores/presion",
              },
              {
                label: "De Contra-Presión",
                href: "/productos/elementos-finales-de-control/reguladores/contrapresion",
              },
            ],
          },
          {
            label: "Instrumentación",
            href: "/productos/elementos-finales-de-control/instrumentacion",
            children: [
              {
                label: "Transductores I/P",
                href: "/productos/elementos-finales-de-control/instrumentacion/transductores-ip",
              },
              {
                label: "Controladores Neumáticos",
                href: "/productos/elementos-finales-de-control/instrumentacion/controladores-neumaticos",
              },
              {
                label: "Posicionadores",
                href: "/productos/elementos-finales-de-control/instrumentacion/posicionadores",
              },
              {
                label: "Software",
                href: "/productos/elementos-finales-de-control/instrumentacion/software",
              },
            ],
          },
        ],
      },
      {
        label: "Instrumentos de Medición",
        href: "/productos/instrumentos-de-medicion",
        children: [
          {
            label: "Caudal",
            href: "/productos/instrumentos-de-medicion/caudal",
          },
          {
            label: "Temperatura",
            href: "/productos/instrumentos-de-medicion/temperatura",
          },
          {
            label: "Presión",
            href: "/productos/instrumentos-de-medicion/presion",
          },
          { label: "Nivel", href: "/productos/instrumentos-de-medicion/nivel" },
          {
            label: "Analítica de Gases",
            href: "/productos/instrumentos-de-medicion/analitica-gases",
          },
          {
            label: "Analítica de Líquidos",
            href: "/productos/instrumentos-de-medicion/analitica-liquidos",
          },
        ],
      },
    ],
  },
  { label: "Contacto", href: "/contacto" },
];
