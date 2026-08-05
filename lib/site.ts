/**
 * URL pública del sitio. Se usa para el `metadataBase` de Next (URLs absolutas
 * en Open Graph), las canónicas, el sitemap, el robots.txt y los `@id` de los
 * datos estructurados (JSON-LD).
 *
 * **Va con `www` a propósito**: es el dominio principal configurado en Vercel
 * (el dominio raíz redirige acá con un 308). Tiene que coincidir con el host
 * que realmente sirve el sitio — si la canónica declara un dominio que redirige
 * a otro, se le manda a Google una señal cruzada.
 *
 * El motivo de que el principal sea `www` es de DNS: el dominio raíz solo puede
 * apuntar a una IP fija (registro A), mientras que `www` es un CNAME que sigue
 * solo a Vercel si cambian de IP.
 *
 * Se puede pisar con `NEXT_PUBLIC_SITE_URL` en Vercel si algún día se invierte.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.syriusingenieria.com.ar";

/** URL absoluta a partir de una ruta interna (`/productos` → `https://…/productos`). */
export function urlAbsoluta(ruta: string): string {
  return ruta === "/" ? SITE_URL : `${SITE_URL}${ruta.startsWith("/") ? ruta : `/${ruta}`}`;
}
