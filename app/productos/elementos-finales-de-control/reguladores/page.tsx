import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { reguladoresOverview, reguladoresCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Reguladores",
  description:
    "Reguladores de presión y contra-presión Fisher para control autónomo sin energía eléctrica.",
};

export default function ReguladoresPage() {
  return (
    <>
      <PageHeader
        title={reguladoresOverview.title}
        lead={reguladoresOverview.lead}
        image={reguladoresOverview.image}
        imageAlt="Reguladores Emerson Automation Solutions"
      />

      <CategoriaGrid categorias={reguladoresCategorias} />

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento para elegir el regulador adecuado?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
