/** Genera la "dirección de página" (slug) a partir de un título, ej. "Mantenimiento de Válvulas" → "mantenimiento-de-valvulas". */
export function generarSlug(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // quita acentos (diacríticos tras normalize NFD)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function esSlugValido(slug: string): boolean {
  return SLUG_RE.test(slug);
}
