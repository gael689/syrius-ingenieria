import type { Metadata } from "next";
import { empresa } from "@/content/empresa";

type DatosPagina = {
  /** Sin el nombre de la empresa: se agrega solo. */
  titulo: string;
  descripcion?: string;
  ruta: string;
  /** Foto (de /public) que se ve al compartir la página. */
  imagen?: string;
};

/**
 * Metadatos completos de una página interna. Next reemplaza `openGraph`
 * entero en vez de combinarlo con el del layout, así que una página que
 * declara el suyo tiene que repetir la imagen o se comparte sin foto.
 */
export function metadataPagina({ titulo, descripcion, ruta, imagen }: DatosPagina): Metadata {
  const completo = `${titulo} · ${empresa.nombreCorto}`;
  const images = [imagen ?? "/images/home/hero-oficina.jpg"];
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: empresa.nombre,
      title: completo,
      description: descripcion,
      url: ruta,
      images,
    },
    twitter: { card: "summary_large_image", title: completo, description: descripcion, images },
  };
}
