import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { reguladoresContrapresion } from "@/content/productos";

export const metadata: Metadata = {
  title: "Reguladores de Contra-Presión",
  description:
    "Reguladores de contra-presión Fisher MR98 y MR108 para proteger equipos aguas abajo del proceso.",
};

export default function ReguladoresContrapresionPage() {
  return (
    <>
      <PageHeader
        title={reguladoresContrapresion.title}
        lead={reguladoresContrapresion.lead}
        image={reguladoresContrapresion.image}
        imageAlt={reguladoresContrapresion.title}
      />

      <CategoriaDetalle data={reguladoresContrapresion} />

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
