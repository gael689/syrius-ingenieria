import { CLAVE_NO_MEDIR, type TipoEvento } from "@/lib/analitica/eventos";

const CLAVE_SESION = "syrius-sesion";

type Sesion = { id: string; origen?: string };

/** De dónde llegó la visita: `utm_source` si el link lo trae, si no el sitio que la mandó. */
function detectarOrigen(): string | undefined {
  const utm = new URLSearchParams(window.location.search).get("utm_source");
  if (utm) return utm.toLowerCase().slice(0, 100);
  if (!document.referrer) return undefined;
  const host = new URL(document.referrer).hostname;
  return host === window.location.hostname ? undefined : host.replace(/^www\./, "").slice(0, 100);
}

function obtenerSesion(): Sesion {
  const guardada = sessionStorage.getItem(CLAVE_SESION);
  if (guardada) return JSON.parse(guardada) as Sesion;
  const nueva: Sesion = { id: crypto.randomUUID(), origen: detectarOrigen() };
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify(nueva));
  return nueva;
}

/**
 * Registra un evento (solo en el navegador). Nunca lanza: si el visitante
 * bloquea el almacenamiento, se pierde el dato, no la página.
 */
export function registrarEvento(tipo: TipoEvento) {
  try {
    if (localStorage.getItem(CLAVE_NO_MEDIR)) return;
    const { id, origen } = obtenerSesion();
    const cuerpo = JSON.stringify({ tipo, ruta: window.location.pathname, sesion: id, origen });
    // sendBeacon llega aunque el click saque al visitante del sitio (WhatsApp, teléfono).
    navigator.sendBeacon("/api/eventos", new Blob([cuerpo], { type: "application/json" }));
  } catch {
    // Sin almacenamiento disponible: no se mide.
  }
}
