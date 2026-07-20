import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { marcasEmerson } from "@/content/emerson-pagina";

/**
 * Grilla de marcas del grupo Emerson que Syrius ofrece (docs/05). Cards
 * grandes con overlay marcado (mismo lenguaje que SolutionCard del Inicio).
 * `flex-wrap` + `justify-center` en vez de CSS grid: con 7 ítems a 3 por
 * fila, la última fila (1 card) queda centrada en vez de pegada a la
 * izquierda. Fondo propio (un solo color) para no repetir el de la
 * sección anterior de la página.
 */
export function Marcas() {
  return (
    <section className="bg-primary-50 py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Marcas del grupo Emerson"
          subtitle="Estas son algunas de las marcas que representamos; el portafolio de Emerson incluye muchas más."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {marcasEmerson.map((m, i) => (
            <Reveal
              key={m.slug}
              delayMs={i * 60}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div className="group relative aspect-[3/4] overflow-hidden rounded-md shadow-sm transition-shadow duration-200 hover:shadow-md">
                <Image
                  src={m.image}
                  alt={`Producto ${m.nombre}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/55 to-primary-900/15"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-6">
                  <h3 className="text-h3 font-semibold text-text-invert">
                    {m.nombre}
                  </h3>
                  <p className="text-small text-slate-200">{m.descripcion}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
