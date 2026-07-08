import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { temperatura } from "@/content/productos";

export const metadata: Metadata = {
  title: "Instrumentos de Temperatura",
  description:
    "Transmisores de temperatura Rosemount para garantizar calidad de proceso y seguridad operativa.",
};

export default function TemperaturaPage() {
  return (
    <>
      <PageHeader
        title={temperatura.title}
        lead={temperatura.lead}
        image={temperatura.image}
        imageAlt={temperatura.title}
      />

      <CategoriaDetalle data={temperatura} />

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
