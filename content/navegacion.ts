import type { NavItem } from "@/lib/types";

/**
 * Definición del menú principal (docs/02). El Header lo renderiza a partir de
 * estos datos: para agregar/quitar ítems se edita acá, no el componente.
 */
export const navegacion: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Empresa", href: "/empresa" },
  { label: "Emerson", href: "/emerson" },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Ingeniería", href: "/servicios/ingenieria" },
      {
        label: "Mantenimiento de Válvulas",
        href: "/servicios/mantenimiento-valvulas",
      },
      { label: "Instrumentos", href: "/servicios/instrumentos" },
    ],
  },
  {
    label: "Productos",
    href: "/productos",
    children: [
      {
        label: "Válvulas",
        href: "/productos/valvulas",
        children: [
          { label: "Válvulas de Control", href: "/productos/valvulas/control" },
          {
            label: "Válvulas de Seguridad",
            href: "/productos/valvulas/seguridad",
          },
          { label: "Válvulas de Bloqueo", href: "/productos/valvulas/bloqueo" },
        ],
      },
      { label: "Automatización", href: "/productos/automatizacion" },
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
        ],
      },
    ],
  },
  { label: "Contacto", href: "/contacto" },
];
