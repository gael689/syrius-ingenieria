import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoCard } from "@/components/common/PhotoCard";
import { Reveal } from "@/components/common/Reveal";
import { marcasEmerson } from "@/content/emerson-pagina";

/**
 * Grilla de marcas del grupo Emerson que Syrius ofrece (docs/05), con foto
 * representativa por marca en vez de ícono genérico.
 */
export function Marcas() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Nuestro portafolio"
        title="Marcas del grupo Emerson"
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {marcasEmerson.map((m, i) => (
          <Reveal key={m.slug} delayMs={i * 60}>
            <PhotoCard
              src={m.image}
              alt={`Producto ${m.nombre}`}
              title={m.nombre}
              text={m.descripcion}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
