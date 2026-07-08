import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  valvulasBloqueoPagina,
  valvulasBloqueoDetalle,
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

      <CategoriaDetalle data={valvulasBloqueoDetalle} />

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
