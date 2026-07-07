import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { MisionVision } from "@/components/empresa/MisionVision";
import { Valores } from "@/components/empresa/Valores";
import { CTABand } from "@/components/common/CTABand";
import { SupportPhoto } from "@/components/common/SupportPhoto";
import { Reveal } from "@/components/common/Reveal";
import { empresaPagina } from "@/content/empresa-pagina";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "Syrius Ingeniería: automatización industrial, válvulas de control e instrumentación. Misión, visión y valores.",
};

export default function EmpresaPage() {
  return (
    <>
      <PageHeader
        eyebrow={empresaPagina.eyebrow}
        title={empresaPagina.title}
        lead={empresaPagina.lead}
      />

      <Reveal>
        <Section variant="subtle">
          <div className="prose-measure flex flex-col gap-5">
            {empresaPagina.parrafos.map((p, i) => (
              <p key={i} className="text-body text-text-muted">
                {p}
              </p>
            ))}
          </div>
          <SupportPhoto
            src="/images/empresa/intro.jpeg"
            alt="Equipo de ingeniería trabajando en planta industrial"
            className="mt-10"
          />
        </Section>
      </Reveal>

      <Reveal>
        <MisionVision />
      </Reveal>
      <Reveal>
        <Valores />
      </Reveal>

      <Reveal>
        <CTABand
          title="¿Trabajamos juntos en tu próximo proyecto?"
          text="Contanos qué necesitás y un especialista te asesora."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
