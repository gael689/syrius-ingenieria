import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { instrumentosOverview, instrumentosCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Medición",
  description:
    "Instrumentación Rosemount y Micro Motion para medición de caudal, temperatura, presión y nivel.",
};

export default function InstrumentosDeMedicionPage() {
  return (
    <>
      <PageHeader
        eyebrow={instrumentosOverview.eyebrow}
        title={instrumentosOverview.title}
        lead={instrumentosOverview.lead}
      />

      <Reveal>
        <CategoriaGrid categorias={instrumentosCategorias} />
      </Reveal>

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
