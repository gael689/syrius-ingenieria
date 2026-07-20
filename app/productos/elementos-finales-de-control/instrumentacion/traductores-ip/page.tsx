import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { traductoresIP } from "@/content/productos";

export const metadata: Metadata = {
  title: "Traductores I/P",
  description:
    "Traductor Fisher 846: convierte una señal eléctrica de control en una señal neumática proporcional.",
};

export default function TraductoresIPPage() {
  return (
    <>
      <PageHeader
        title={traductoresIP.title}
        lead={traductoresIP.lead}
        image={traductoresIP.image}
        imageAlt={traductoresIP.title}
      />

      <CategoriaDetalle data={traductoresIP} />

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
