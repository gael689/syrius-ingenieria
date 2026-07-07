import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { presionPagina, productosPresion } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Presión",
  description:
    "Transmisores de presión Rosemount 3051 para supervisión continua del proceso.",
};

export default function PresionPage() {
  return (
    <>
      <PageHeader
        eyebrow={presionPagina.eyebrow}
        title={presionPagina.title}
        lead={presionPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosPresion} />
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
