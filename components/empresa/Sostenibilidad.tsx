import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { sostenibilidadEmpresa } from "@/content/empresa-pagina";

/**
 * Bloque "Sustentabilidad y responsabilidad ambiental" (pedido del cliente):
 * título + bajada corta, y 4 ítems con una foto propia de cada tema. Las
 * fotos llevan un degradé navy encima (mismo tratamiento que PageHeader)
 * para que no compitan en color con la paleta del sitio y se sientan parte
 * de la misma identidad, en vez de fotos de stock sueltas.
 */
export function Sostenibilidad() {
  return (
    <section className="bg-bg-subtle py-14 md:py-20">
      <Container>
        <SectionHeading
          title={<span className="text-primary">{sostenibilidadEmpresa.titulo}</span>}
          subtitle={sostenibilidadEmpresa.subtitle}
          align="center"
          className="mx-auto max-w-2xl"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sostenibilidadEmpresa.items.map((item, i) => (
            <Reveal
              key={item.titulo}
              delayMs={i * 80}
              className="group overflow-hidden rounded-lg bg-surface shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary/55 to-primary-700/70 mix-blend-multiply"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-primary-900/25" />
              </div>
              <div className="flex flex-col gap-1.5 px-5 py-4">
                <span className="text-body font-semibold text-text">{item.titulo}</span>
                <p className="text-small text-text-muted">{item.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
