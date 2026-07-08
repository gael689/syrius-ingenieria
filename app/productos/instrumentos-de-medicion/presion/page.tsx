import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { presion } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Presión",
  description:
    "Transmisores de presión Rosemount 3051 para supervisión continua del proceso.",
};

export default function PresionPage() {
  return (
    <>
      <PageHeader
        title={presion.title}
        lead={presion.lead}
        image={presion.image}
        imageAlt={presion.title}
      />

      <CategoriaDetalle data={presion} />

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento para elegir el instrumento adecuado?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
