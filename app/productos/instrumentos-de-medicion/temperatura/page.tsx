import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { temperaturaPagina, productosTemperatura } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Temperatura",
  description:
    "Transmisores de temperatura Rosemount para garantizar calidad de proceso y seguridad operativa.",
};

export default function TemperaturaPage() {
  return (
    <>
      <PageHeader
        eyebrow={temperaturaPagina.eyebrow}
        title={temperaturaPagina.title}
        lead={temperaturaPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosTemperatura} />
      </Reveal>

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
