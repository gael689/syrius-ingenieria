import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { conEnfasis } from "@/lib/textEmphasis";
import { empresaPagina } from "@/content/empresa-pagina";

/**
 * "Quiénes somos" a dos columnas: texto a la izquierda, la foto de la
 * fachada a la derecha (la misma que abre Contacto, pero acá contenida en
 * una tarjeta y sin velo navy encima, así que se lee distinto).
 *
 * No usa `StatementPanel` a propósito: ese bloque es centrado y autocontenido
 * y se reutiliza así en Inicio y en EMERSON; este es el único lugar donde el
 * texto va acompañado de una foto, y meterle un modo de dos columnas por
 * props lo convertiría en un componente con dos layouts. Fondo y escala
 * tipográfica son los mismos, para que el cambio sea de diagramación y no
 * de estilo.
 */
export function QuienesSomos() {
  const [bajada, ...resto] = empresaPagina.parrafos;

  return (
    <section className="bg-tint-panel py-14 md:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal className="flex flex-col gap-5">
            <h2 className="text-h1 font-bold tracking-tight text-primary md:text-display">
              {empresaPagina.tituloQuienesSomos}
            </h2>
            <p className="text-[1.25rem] leading-[1.5] font-medium text-text md:text-[1.5rem]">
              {conEnfasis(bajada)}
            </p>
            {resto.map((parrafo) => (
              <p key={parrafo} className="text-[1.125rem] leading-[1.7] text-text-muted">
                {conEnfasis(parrafo)}
              </p>
            ))}
          </Reveal>

          <Reveal delayMs={120}>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border/60 shadow-sm">
              <Image
                src="/images/contacto/contacto.jpg"
                alt="Fachada de las oficinas de SYRIUS Ingeniería SRL en Bahía Blanca"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
