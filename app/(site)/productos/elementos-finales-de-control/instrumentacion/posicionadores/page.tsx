import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { posicionadores } from "@/content/productos";

export const metadata: Metadata = {
  title: "Posicionadores",
  description:
    "Posicionadores digitales FIELDVUE DVC6200, DVC2000 y DVC7K con diagnóstico avanzado en línea.",
};

export default function PosicionadoresPage() {
  return (
    <>
      <PageHeader
        title={posicionadores.title}
        lead={posicionadores.lead}
        image={posicionadores.image}
        imageAlt={posicionadores.title}
      />

      <CategoriaDetalle data={posicionadores} />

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
