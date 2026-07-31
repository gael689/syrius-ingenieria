import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { valvulasOverview, valvulasCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas",
  description:
    "Válvulas de control, aislación y seguridad/alivio EMERSON Automation Solutions para procesos industriales.",
};

export default function ValvulasPage() {
  return (
    <>
      <PageHeader
        title={valvulasOverview.title}
        lead={valvulasOverview.lead}
        image={valvulasOverview.image}
        imageAlt="Válvulas industriales EMERSON Automation Solutions"
      />

      <CategoriaGrid categorias={valvulasCategorias} />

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
