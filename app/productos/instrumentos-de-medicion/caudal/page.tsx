import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { caudalPagina, productosCaudal } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Caudal",
  description:
    "Caudalímetros Coriolis Micro Motion y magnéticos Rosemount para medición precisa de caudal.",
};

export default function CaudalPage() {
  return (
    <>
      <PageHeader
        eyebrow={caudalPagina.eyebrow}
        title={caudalPagina.title}
        lead={caudalPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosCaudal} />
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
