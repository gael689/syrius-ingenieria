import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { reguladoresPresion } from "@/content/productos";

export const metadata: Metadata = {
  title: "Reguladores de Presión",
  description:
    "Reguladores de presión Fisher EZR y 67C/67CFR para mantener estable la presión de salida.",
};

export default function ReguladoresPresionPage() {
  return (
    <>
      <PageHeader
        title={reguladoresPresion.title}
        lead={reguladoresPresion.lead}
        image={reguladoresPresion.image}
        imageAlt={reguladoresPresion.title}
      />

      <CategoriaDetalle data={reguladoresPresion} />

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
