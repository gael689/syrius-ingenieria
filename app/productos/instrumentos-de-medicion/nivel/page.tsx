import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { nivelPagina, nivelDetalle } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Nivel",
  description:
    "Transmisores de nivel Rosemount para tanques, recipientes y silos.",
};

export default function NivelPage() {
  return (
    <>
      <PageHeader
        eyebrow={nivelPagina.eyebrow}
        title={nivelPagina.title}
        lead={nivelPagina.lead}
      />

      <CategoriaDetalle data={nivelDetalle} />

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
