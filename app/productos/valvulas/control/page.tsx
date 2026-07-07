import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  valvulasControlPagina,
  productosValvulasControl,
} from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas de Control",
  description:
    "Válvulas de control Fisher: regulación precisa de caudal, presión, temperatura y nivel.",
};

export default function ValvulasControlPage() {
  return (
    <>
      <PageHeader
        eyebrow={valvulasControlPagina.eyebrow}
        title={valvulasControlPagina.title}
        lead={valvulasControlPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosValvulasControl} />
      </Reveal>

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento para elegir la válvula adecuada?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
