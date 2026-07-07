import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { nivelPagina, productosNivel } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Nivel",
  description:
    "Transmisores de nivel Rosemount para tanques, recipientes y silos.",
};

export default function NivelPage() {
  return (
    <>
      <PageHeader
        eyebrow={nivelPagina.eyebrow}
        title={nivelPagina.title}
        lead={nivelPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosNivel} />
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
