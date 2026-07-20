import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { controladoresNeumaticos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Controladores Neumáticos",
  description:
    "Controladores neumáticos Fisher 4160 y 2500 Series, autónomos, sin necesidad de energía eléctrica.",
};

export default function ControladoresNeumaticosPage() {
  return (
    <>
      <PageHeader
        title={controladoresNeumaticos.title}
        lead={controladoresNeumaticos.lead}
        image={controladoresNeumaticos.image}
        imageAlt={controladoresNeumaticos.title}
      />

      <CategoriaDetalle data={controladoresNeumaticos} />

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
