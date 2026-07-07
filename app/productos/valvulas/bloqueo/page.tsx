import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  valvulasBloqueoPagina,
  productosValvulasBloqueo,
} from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas de Bloqueo",
  description:
    "Válvulas de bloqueo Emerson para aislar sectores del proceso y garantizar un cierre seguro.",
};

export default function ValvulasBloqueoPage() {
  return (
    <>
      <PageHeader
        eyebrow={valvulasBloqueoPagina.eyebrow}
        title={valvulasBloqueoPagina.title}
        lead={valvulasBloqueoPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosValvulasBloqueo} />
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
