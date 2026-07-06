import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { soluciones } from "@/content/home";

/**
 * Preview de las tres familias de producto, enlazando a cada overview.
 * Evita depender de fotos de producto (se suman en la Fase 6).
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
          <Card
            key={s.href}
            as={Link}
            href={s.href}
            interactive
            className="group flex flex-col gap-4"
          >
            <span className="grid h-12 w-12 place-items-center rounded-md bg-primary-50 text-primary">
              <Icon name={s.icon} size={24} />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-h3 font-semibold">{s.titulo}</h3>
              <p className="text-small text-text-muted">{s.texto}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-1.5 text-small font-medium text-primary">
              Ver categoría
              <Icon
                name="arrowRight"
                size={16}
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </span>
          </Card>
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
