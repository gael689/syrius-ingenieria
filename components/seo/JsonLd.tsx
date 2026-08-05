/**
 * Datos estructurados (JSON-LD, schema.org).
 *
 * Para qué sirven: el HTML le dice al navegador *cómo se ve* el contenido;
 * el JSON-LD le dice a Google y a los modelos de IA *qué significa*. Sin
 * esto, "Chile 542" es una línea de texto cualquiera; con esto, es la
 * dirección de una empresa llamada SYRIUS Ingeniería SRL, en Bahía Blanca,
 * que representa a EMERSON. Eso es lo que permite aparecer en el panel de
 * la derecha de Google y ser citado como fuente por ChatGPT o Perplexity.
 *
 * Regla al editar: acá solo van datos verificables que además estén visibles
 * en la página. Inventar o inflar información en el JSON-LD es penalizable.
 */

/** Inserta un bloque JSON-LD en el HTML. */
export function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      // El contenido es nuestro, no viene de input del usuario. Se escapa `<`
      // para que un texto con HTML no pueda cerrar el <script> antes de tiempo.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
