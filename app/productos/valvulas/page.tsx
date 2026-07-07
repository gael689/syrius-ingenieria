import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { valvulasOverview, valvulasCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas",
  description:
    "Válvulas de control, seguridad y bloqueo Emerson para procesos industriales.",
};

export default function ValvulasPage() {
  return (
    <>
      <PageHeader
        eyebrow={valvulasOverview.eyebrow}
        title={valvulasOverview.title}
        lead={valvulasOverview.lead}
      />

      <Reveal>
        <CategoriaGrid categorias={valvulasCategorias} />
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
