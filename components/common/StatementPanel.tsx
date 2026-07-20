import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { Badge } from "@/components/ui/Badge";
import { conEnfasis } from "@/lib/textEmphasis";

type StatementPanelProps = {
  id?: string;
  /** Texto chico arriba del título/bajada (ej. marca: "Fisher"). */
  eyebrow?: string;
  /** Título opcional; si no se pasa, el primer párrafo hace de bajada grande. */
  titulo?: string;
  /** Párrafos de texto corrido; soportan `**énfasis**`. El primero se ve más grande. */
  parrafos: string[];
  /** Contenido extra centrado debajo del texto (badge, botón, etc.). */
  children?: ReactNode;
  /** Clase para las frases `**marcadas**`; por defecto negrita navy sólida. */
  emphasisClassName?: string;
  className?: string;
};

/**
 * Bloque institucional centrado, autocontenido. Un solo fondo (el tinte
 * navy) para toda la sección, de borde a borde — nada de tarjeta con un
 * color distinto adentro de la sección. Mismo lenguaje que "Por qué
 * Syrius" del Inicio, reutilizado en páginas internas.
 */
export function StatementPanel({
  id,
  eyebrow,
  titulo,
  parrafos,
  children,
  emphasisClassName,
  className = "",
}: StatementPanelProps) {
  const [bajada, ...resto] = parrafos;

  return (
    <section id={id} className="bg-tint-panel py-14 md:py-20">
      <Container>
        <Reveal
          className={`mx-auto max-w-4xl text-center ${className}`}
        >
          {eyebrow ? (
            <Badge tone="neutral" className="mb-3">
              {eyebrow}
            </Badge>
          ) : null}
          {titulo ? (
            <h2 className="text-h1 font-bold tracking-tight text-primary md:text-display lg:text-[3.25rem]">
              {titulo}
            </h2>
          ) : null}
          <div
            className={`mx-auto flex max-w-[70ch] flex-col gap-5 ${
              titulo ? "mt-8" : ""
            }`}
          >
            <p className="text-[1.375rem] leading-[1.45] font-medium text-text md:text-[1.625rem]">
              {conEnfasis(bajada, emphasisClassName)}
            </p>
            {resto.map((parrafo) => (
              <p
                key={parrafo}
                className="text-[1.125rem] leading-[1.7] text-text-muted"
              >
                {conEnfasis(parrafo, emphasisClassName)}
              </p>
            ))}
          </div>
          {children ? (
            <div className="mt-8 flex flex-col items-center gap-4">
              {children}
            </div>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
