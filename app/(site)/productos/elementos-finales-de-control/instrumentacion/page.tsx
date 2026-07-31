import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { instrumentacionOverview, instrumentacionCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentación",
  description:
    "Transductores I/P, controladores neumáticos, posicionadores FIELDVUE y software Fisher/AMS.",
};

export default function InstrumentacionPage() {
  return (
    <>
      <PageHeader
        title={instrumentacionOverview.title}
        lead={instrumentacionOverview.lead}
        image={instrumentacionOverview.image}
        imageAlt="Instrumentación EMERSON Automation Solutions"
      />

      <CategoriaGrid categorias={instrumentacionCategorias} />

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
