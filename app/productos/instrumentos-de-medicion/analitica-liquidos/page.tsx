import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { analiticaLiquidos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Analítica de Líquidos",
  description:
    "Analizadores Rosemount Model 56 y transmisor 1058 para medición continua de pH, conductividad y oxígeno disuelto.",
};

export default function AnaliticaLiquidosPage() {
  return (
    <>
      <PageHeader
        title={analiticaLiquidos.title}
        lead={analiticaLiquidos.lead}
        image={analiticaLiquidos.image}
        imageAlt={analiticaLiquidos.title}
      />

      <CategoriaDetalle data={analiticaLiquidos} />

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
