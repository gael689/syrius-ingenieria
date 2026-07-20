import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { software } from "@/content/productos";

export const metadata: Metadata = {
  title: "Software",
  description:
    "AMS Device Manager y ValveLink: configuración, calibración y diagnóstico predictivo de válvulas de control.",
};

export default function SoftwarePage() {
  return (
    <>
      <PageHeader
        title={software.title}
        lead={software.lead}
        image={software.image}
        imageAlt={software.title}
      />

      <CategoriaDetalle data={software} />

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
