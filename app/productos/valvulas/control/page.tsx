import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { valvulasControl } from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas de Control",
  description:
    "Válvulas de control Fisher: regulación precisa de caudal, presión, temperatura y nivel.",
};

export default function ValvulasControlPage() {
  return (
    <>
      <PageHeader
        title={valvulasControl.title}
        lead={valvulasControl.lead}
        image={valvulasControl.image}
        imageAlt={valvulasControl.title}
      />

      <CategoriaDetalle data={valvulasControl} />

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
