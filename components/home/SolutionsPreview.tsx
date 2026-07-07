import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoCard } from "@/components/common/PhotoCard";
import { Button } from "@/components/ui/Button";
import { soluciones } from "@/content/home";

/**
 * Preview de las tres familias de producto, enlazando a cada overview, con
 * foto representativa en vez de ícono genérico.
 */
export function SolutionsPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Soluciones"
        title="Tecnología Emerson para cada etapa del proceso"
        subtitle="Válvulas, automatización e instrumentación de medición, seleccionadas y soportadas para las aplicaciones más exigentes."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {soluciones.map((s) => (
          <PhotoCard
            key={s.href}
            src={s.image}
            alt={s.titulo}
            title={s.titulo}
            text={s.texto}
            href={s.href}
          />
        ))}
      </div>
      <div className="mt-10">
        <Button href="/productos" variant="secondary" size="lg">
          Ver todos los productos
        </Button>
      </div>
    </Section>
  );
}
