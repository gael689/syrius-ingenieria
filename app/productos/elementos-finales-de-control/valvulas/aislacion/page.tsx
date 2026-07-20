import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { valvulasAislacion } from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas de Aislación",
  description:
    "Válvulas de aislación Keystone y Vanessa para aislar sectores del proceso y garantizar un cierre seguro.",
};

export default function ValvulasAislacionPage() {
  return (
    <>
      <PageHeader
        title={valvulasAislacion.title}
        lead={valvulasAislacion.lead}
        image={valvulasAislacion.image}
        imageAlt={valvulasAislacion.title}
      />

      <CategoriaDetalle data={valvulasAislacion} />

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
