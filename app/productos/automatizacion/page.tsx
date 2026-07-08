import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { automatizacionPagina, automatizacionDetalle } from "@/content/productos";

export const metadata: Metadata = {
  title: "Automatización",
  description:
    "Actuadores Bettis y posicionadores digitales FIELDVUE para automatizar válvulas y optimizar procesos en tiempo real.",
};

export default function AutomatizacionPage() {
  return (
    <>
      <PageHeader
        eyebrow={automatizacionPagina.eyebrow}
        title={automatizacionPagina.title}
        lead={automatizacionPagina.lead}
      />

      <CategoriaDetalle data={automatizacionDetalle} />

      <Reveal>
        <CTABand
          title="¿Necesitás automatizar una válvula o proceso?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
