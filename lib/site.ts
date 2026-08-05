/**
 * URL pública del sitio. Se usa para el `metadataBase` de Next (URLs absolutas
 * en Open Graph), las canónicas, el sitemap, el robots.txt y los `@id` de los
 * datos estructurados (JSON-LD).
 *
 * En Vercel se puede fijar con `NEXT_PUBLIC_SITE_URL`; si no está, cae al
 * dominio de producción, que es el que corresponde en el 99% de los casos.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://syriusingenieria.com.ar";

/** URL absoluta a partir de una ruta interna (`/productos` → `https://…/productos`). */
export function urlAbsoluta(ruta: string): string {
  return ruta === "/" ? SITE_URL : `${SITE_URL}${ruta.startsWith("/") ? ruta : `/${ruta}`}`;
}
