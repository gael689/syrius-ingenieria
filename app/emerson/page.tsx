import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Marcas } from "@/components/emerson/Marcas";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { emersonPagina } from "@/content/emerson-pagina";

export const metadata: Metadata = {
  title: "Emerson",
  description:
    "Syrius Ingeniería es representante de Emerson en Bahía Blanca: automatización, válvulas e instrumentación de clase mundial.",
};

export default function EmersonPage() {
  return (
    <>
      <PageHeader
        eyebrow={emersonPagina.eyebrow}
        title={emersonPagina.title}
        image="/images/emerson/emerson.jpg"
        imageAlt="Tecnología Emerson en plantas industriales"
      />

      <Reveal>
        <Section variant="subtle">
          <div className="prose-measure flex flex-col gap-5">
            {emersonPagina.parrafos.map((p, i) => (
              <p key={i} className="text-body text-text-muted">
                {p}
              </p>
            ))}
            <div>
              <Button
                href={emersonPagina.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                {emersonPagina.ctaLabel}
                <Icon name="arrowRight" size={18} />
              </Button>
            </div>
          </div>
        </Section>
      </Reveal>

      <Marcas />

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento sobre un equipo Emerson?"
          text="Contanos tu aplicación y te ayudamos a elegir la solución adecuada."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
