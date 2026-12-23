import { serviciosDetalle, paginasPropias, type ServicioDetalle } from "@/content/servicios-detalle";
import { getServicios } from "@/lib/cms/servicios";
import { createStaticClient } from "@/lib/supabase/static";

export type PaginaServicio = {
  slug: string;
  titulo: string;
  texto: string;
  bullets: string[];
  /** Ausente si el servicio se creó desde el panel y todavía no tiene contenido de apoyo. */
  detalle?: ServicioDetalle;
};

/** Todas las páginas de /servicios/[slug]: los servicios publicados + las páginas propias. */
export async function getPaginasServicio(): Promise<PaginaServicio[]> {
  const servicios = await getServicios(createStaticClient());
  const slugs = new Set(servicios.map((s) => s.slug));
  return [
    ...servicios.map(({ slug, titulo, texto, bullets }) => ({ slug, titulo, texto, bullets, detalle: serviciosDetalle[slug] })),
    ...Object.entries(paginasPropias)
      .filter(([slug]) => !slugs.has(slug))
      .map(([slug, pagina]) => ({ slug, ...pagina, detalle: serviciosDetalle[slug] })),
  ];
}
