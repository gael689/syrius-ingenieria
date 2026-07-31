import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { analiticaGases } from "@/content/productos";

export const metadata: Metadata = {
  title: "Analítica de Gases",
  description:
    "Analizadores Rosemount 6888 y OCX8800 para medición continua de oxígeno y combustibles en gases de combustión.",
};

export default function AnaliticaGasesPage() {
  return (
    <>
      <PageHeader
        title={analiticaGases.title}
        lead={analiticaGases.lead}
        image={analiticaGases.image}
        imageAlt={analiticaGases.title}
      />

      <CategoriaDetalle data={analiticaGases} />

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
