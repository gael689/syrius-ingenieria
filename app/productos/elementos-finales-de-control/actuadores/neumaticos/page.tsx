import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { actuadoresNeumaticos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Actuadores Neumáticos",
  description:
    "Actuadores neumáticos Bettis Serie G y GS, diseño scotch yoke modular apto para aplicaciones SIL.",
};

export default function ActuadoresNeumaticosPage() {
  return (
    <>
      <PageHeader
        title={actuadoresNeumaticos.title}
        lead={actuadoresNeumaticos.lead}
        image={actuadoresNeumaticos.image}
        imageAlt={actuadoresNeumaticos.title}
      />

      <CategoriaDetalle data={actuadoresNeumaticos} />

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento para elegir el actuador adecuado?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
