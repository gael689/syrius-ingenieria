import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { conMarcaEmerson } from "@/lib/textEmphasis";
import type { PreguntaFrecuente } from "@/content/faq";

/**
 * Preguntas frecuentes, en acordeón.
 *
 * Usa `<details>/<summary>` nativo en vez de estado de React: no necesita
 * JavaScript de cliente (la página sigue siendo estática), es accesible por
 * teclado sin trabajo extra, y —lo más importante para el posicionamiento—
 * **las respuestas están en el HTML aunque el acordeón esté cerrado**, así que
 * los buscadores y los asistentes de IA las leen igual.
 */
export function FAQ({
  preguntas,
  variant = "default",
  titulo = "Lo que más nos consultan",
}: {
  preguntas: PreguntaFrecuente[];
  /** Alterna el tono de fondo, igual que `CategoriaGrid` y `ServicioSeccion`. */
  variant?: "default" | "subtle";
  titulo?: string;
}) {
  return (
    <section
      className={`py-14 md:py-20 ${
        variant === "subtle" ? "bg-primary-50" : "bg-tint-panel"
      }`}
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title={titulo}
            subtitle="Si no encontrás lo que buscabas, escribinos y te respondemos a la brevedad."
            align="center"
            className="mx-auto mb-12 max-w-3xl"
          />
        </Reveal>

        <div className="mx-auto max-w-3xl divide-y divide-border overflow-hidden rounded-md border border-border bg-surface">
          {preguntas.map((item) => (
            <details key={item.pregunta} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[1.0625rem] font-semibold text-text transition-colors duration-150 hover:text-primary md:text-[1.125rem] [&::-webkit-details-marker]:hidden">
                <h3 className="font-semibold">{item.pregunta}</h3>
                {/* Cruz que rota a "menos" al abrir: dos líneas, sin librería de íconos. */}
                <span
                  aria-hidden="true"
                  className="relative grid h-6 w-6 shrink-0 place-items-center text-primary"
                >
                  <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
                  <span className="absolute h-0.5 w-3.5 rounded-full bg-current transition-transform duration-200 rotate-90 group-open:rotate-0" />
                </span>
              </summary>
              <p className="px-6 pb-6 text-body leading-[1.7] text-text-muted">
                {conMarcaEmerson(item.respuesta)}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
