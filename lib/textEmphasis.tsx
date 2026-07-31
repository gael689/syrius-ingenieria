import type { ReactNode } from "react";

const EMERSON_PHRASE = "EMERSON Automation Solutions";

/**
 * Color sólido de marca para "Emerson Automation Solutions" (no degradé —
 * se probó y no quedaba bien). `text-primary` ya es prácticamente el mismo
 * navy del wordmark de Emerson, así que se reutiliza tal cual sobre fondos
 * claros; sobre fondos oscuros (`invert`) un celeste claro mantiene el
 * mismo aire "Emerson" sin perder contraste.
 */
function emersonClass(invert: boolean) {
  return invert ? "text-[#9fc3e8] font-semibold" : "text-primary font-semibold";
}

function conMarcaEmersonEnTexto(texto: string, key: string, invert: boolean): ReactNode[] {
  const partes = texto.split(EMERSON_PHRASE);
  if (partes.length === 1) return [texto];

  const resultado: ReactNode[] = [];
  partes.forEach((parte, i) => {
    if (parte) resultado.push(parte);
    if (i < partes.length - 1) {
      resultado.push(
        <span key={`${key}-emerson-${i}`} className={emersonClass(invert)}>
          {EMERSON_PHRASE}
        </span>
      );
    }
  });
  return resultado;
}

/**
 * Igual que `conEnfasis` pero sin soporte de `**negrita**` — para textos
 * planos (títulos, botones, párrafos cortos) donde solo hace falta resaltar
 * "Emerson Automation Solutions" con el color de marca. `invert` para
 * fondos oscuros (navy).
 */
export function conMarcaEmerson(texto: string, invert = false) {
  return conMarcaEmersonEnTexto(texto, "root", invert);
}

/**
 * Envuelve segmentos `**marcados**` de un texto en <strong> para dar
 * variedad tipográfica dentro de párrafos institucionales, sin tener que
 * partir el contenido en fragmentos JSX a mano en cada componente. Además,
 * cualquier aparición de "Emerson Automation Solutions" (marcada o no) se
 * resalta siempre con el color de marca de Emerson. `invert` para fondos
 * oscuros (navy).
 */
export function conEnfasis(
  texto: string,
  className = "font-semibold text-primary",
  invert = false
) {
  return texto.split(/\*\*(.+?)\*\*/g).flatMap((parte, i) =>
    i % 2 === 1 ? (
      parte === EMERSON_PHRASE ? (
        <span key={i} className={emersonClass(invert)}>
          {parte}
        </span>
      ) : (
        <strong key={i} className={className}>
          {parte}
        </strong>
      )
    ) : (
      conMarcaEmersonEnTexto(parte, `seg-${i}`, invert)
    )
  );
}
