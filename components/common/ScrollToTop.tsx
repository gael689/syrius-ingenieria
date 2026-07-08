"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fuerza el scroll a (0,0) en cada cambio de ruta. `window.scrollTo(x, y)`
 * en su forma de dos argumentos siempre es instantáneo (ignora
 * `scroll-behavior: smooth` del CSS), a diferencia de la restauración de
 * scroll de Next.js, que a veces queda un poco por debajo del tope cuando
 * el layout todavía se está asentando. No hace nada si la URL trae un hash
 * (anclas de Servicios), para no pelear con el scroll nativo a esa sección.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
