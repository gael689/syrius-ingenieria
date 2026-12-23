/** Lo que se mide en el sitio. Mismos valores que el CHECK de `eventos.tipo` en la base. */
export const TIPOS_EVENTO = [
  "visita",
  "whatsapp",
  "telefono",
  "email",
  "formulario",
  "catalogo",
  "brochure",
] as const;

export type TipoEvento = (typeof TIPOS_EVENTO)[number];

/** Marca que deja el panel en el navegador para que el equipo no cuente como visita. */
export const CLAVE_NO_MEDIR = "syrius-no-medir";
