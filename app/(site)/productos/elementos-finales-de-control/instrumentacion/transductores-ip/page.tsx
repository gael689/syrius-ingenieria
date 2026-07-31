import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { transductoresIP } from "@/content/productos";

export const metadata: Metadata = {
  title: "Transductores I/P",
  description:
    "Transductor Fisher 846: convierte una señal eléctrica de control en una señal neumática proporcional.",
};

export default function TransductoresIPPage() {
  return (
    <>
      <PageHeader
        title={transductoresIP.title}
        lead={transductoresIP.lead}
        image={transductoresIP.image}
        imageAlt={transductoresIP.title}
      />

      <CategoriaDetalle data={transductoresIP} />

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
