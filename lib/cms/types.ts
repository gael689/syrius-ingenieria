import type { Database } from "@/lib/cms/database.types";

/** El CHECK de la columna categorias.tipo restringe a estos dos valores. */
export type TipoCategoria = "rama" | "hoja";

export type Categoria = Database["public"]["Tables"]["categorias"]["Row"];
export type Servicio = Database["public"]["Tables"]["servicios"]["Row"];
export type ProductoDestacado = Database["public"]["Tables"]["productos_destacados"]["Row"];
export type Cliente = Database["public"]["Tables"]["clientes"]["Row"];
export type LinkedInPost = Database["public"]["Tables"]["linkedin_posts"]["Row"];

/**
 * Resultado uniforme de los Server Actions del panel: nunca lanzan (no hay
 * try/catch a medio armar en cada formulario), siempre devuelven esto y el
 * `useActionState` de cada pantalla decide qué mostrar.
 */
export type ResultadoAccion<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; campo?: string };

export function ok<T>(data: T): ResultadoAccion<T> {
  return { ok: true, data };
}

export function error(mensaje: string, campo?: string): ResultadoAccion<never> {
  return { ok: false, error: mensaje, campo };
}

/** Tarjeta de categoría/subcategoría en una grilla (CategoriaGrid). */
export type CategoriaCard = {
  titulo: string;
  texto: string;
  href: string;
  image: string;
};

/** Ficha "por tipo de producto" (CategoriaDetalle) de una categoría hoja. */
export type CategoriaDetalleVista = {
  title: string;
  lead: string;
  descripcion: string;
  marca: string;
  image: string;
  catalogoUrl: string;
};

/** Sección de un servicio (ServicioSeccion). */
export type ServicioVista = {
  title: string;
  /** Texto obligatorio (docs/06): no modificar, mostrar tal cual. */
  textoObligatorio: string;
  bullets: string[];
  /** Fotos propias del taller de SYRIUS, si el servicio tiene (no es contenido editable desde el panel). */
  fotos?: { src: string; alt: string }[];
};
