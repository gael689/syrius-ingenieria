export type ResultadoNormalizacion =
  | { ok: true; embedUrl: string }
  | { ok: false; error: string };

const RE_URN = /urn:li:(activity|share|ugcPost):(\d+)/i;
const RE_POST_SLUG = /-activity-(\d+)/;

/**
 * Convierte lo que el usuario pegue (link del post, link de feed, código
 * <iframe> del botón "Insertar" de LinkedIn, o una URL de embed ya armada)
 * en la URL de embed final. Ver docs/plan-panel-admin.md punto 1.
 */
export function normalizarLinkedIn(entrada: string): ResultadoNormalizacion {
  const texto = entrada.trim();
  if (!texto) {
    return { ok: false, error: "Pegá el link de la publicación." };
  }

  // Código <iframe> completo del botón "Insertar": tomar el src.
  const matchIframeSrc = texto.match(/src=["']([^"']+)["']/i);
  const candidato = matchIframeSrc ? matchIframeSrc[1] : texto;

  const matchUrn = candidato.match(RE_URN);
  if (matchUrn) {
    const [, tipo, id] = matchUrn;
    return {
      ok: true,
      embedUrl: `https://www.linkedin.com/embed/feed/update/urn:li:${tipo.toLowerCase()}:${id}`,
    };
  }

  // URL de un post normal: .../posts/algo-activity-1234567890123456789-AbCd
  const matchSlug = candidato.match(RE_POST_SLUG);
  if (matchSlug) {
    const [, id] = matchSlug;
    return {
      ok: true,
      embedUrl: `https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`,
    };
  }

  return {
    ok: false,
    error:
      'No reconocemos ese link. Pegá la URL de la publicación, o mejor: en LinkedIn abrí la publicación → "Enviar" → "Insertar esta publicación" y pegá ese código acá.',
  };
}
