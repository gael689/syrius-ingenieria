import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { SolutionCard } from "./SolutionCard";
import { soluciones } from "@/content/home";

/**
 * Preview de las tres familias de producto, enlazando a cada overview, con
 * foto representativa, overlay navy marcado y botón visible por tarjeta.
 * Mismo tinte navy que "Por qué Syrius" para no quedar en blanco plano.
 */
export function SolutionsPreview() {
  return (
    <Section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-tint-panel pointer-events-none absolute inset-0"
      />
      <SectionHeading
        className="relative"
        title="Tecnología Emerson para cada etapa del proceso"
        subtitle="Elementos finales de control e instrumentación de medición, seleccionados y soportados para las aplicaciones más exigentes."
      />
      <div className="relative mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        {soluciones.map((s, i) => (
          <Reveal key={s.href} delayMs={i * 80}>
            <SolutionCard
              src={s.image}
              alt={s.titulo}
              title={s.titulo}
              text={s.texto}
              href={s.href}
              ctaLabel={`Ver ${s.titulo}`}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
