/**
 * Envuelve segmentos `**marcados**` de un texto en <strong> para dar
 * variedad tipográfica dentro de párrafos institucionales, sin tener que
 * partir el contenido en fragmentos JSX a mano en cada componente.
 */
export function conEnfasis(
  texto: string,
  className = "font-semibold text-primary"
) {
  return texto.split(/\*\*(.+?)\*\*/g).map((parte, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={className}>
        {parte}
      </strong>
    ) : (
      parte
    )
  );
}
