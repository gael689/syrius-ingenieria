import type { MetadataRoute } from "next";
import { getRutasParaSitemap } from "@/lib/cms/categorias";
import { getPaginasServicio } from "@/lib/cms/paginas-servicio";
import { createStaticClient } from "@/lib/supabase/static";
import { urlAbsoluta } from "@/lib/site";

/**
 * Sitemap de las URLs públicas. Las páginas fijas van a mano; las de
 * Productos y Servicios salen de la base, así que una nueva cargada desde el
 * panel aparece sola acá (y en el menú) sin tocar código.
 *
 * `/admin/**` queda afuera a propósito: es privado (ver app/robots.ts).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categorias = await getRutasParaSitemap(createStaticClient());
  const ahora = new Date();

  const fijas: MetadataRoute.Sitemap = [
    { url: urlAbsoluta("/"), lastModified: ahora, changeFrequency: "monthly", priority: 1 },
    { url: urlAbsoluta("/productos"), lastModified: ahora, changeFrequency: "weekly", priority: 0.9 },
    { url: urlAbsoluta("/servicios"), lastModified: ahora, changeFrequency: "monthly", priority: 0.9 },
    { url: urlAbsoluta("/emerson"), lastModified: ahora, changeFrequency: "monthly", priority: 0.8 },
    { url: urlAbsoluta("/empresa"), lastModified: ahora, changeFrequency: "monthly", priority: 0.7 },
    { url: urlAbsoluta("/contacto"), lastModified: ahora, changeFrequency: "yearly", priority: 0.7 },
  ];

  const productos: MetadataRoute.Sitemap = categorias.map(({ ruta, actualizado }) => ({
    url: urlAbsoluta(`/productos/${ruta}`),
    lastModified: new Date(actualizado),
    changeFrequency: "monthly",
    // Las ramas (2 segmentos o menos) pesan un poco más que las fichas hoja.
    priority: ruta.split("/").length <= 2 ? 0.8 : 0.6,
  }));

  const servicios: MetadataRoute.Sitemap = (await getPaginasServicio()).map(({ slug }) => ({
    url: urlAbsoluta(`/servicios/${slug}`),
    lastModified: ahora,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...fijas, ...servicios, ...productos];
}
