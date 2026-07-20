import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { actuadoresHidraulicos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Actuadores Hidráulicos",
  description:
    "Actuadores hidráulicos Bettis para válvulas de gran diámetro y aplicaciones de parada de emergencia (ESD).",
};

export default function ActuadoresHidraulicosPage() {
  return (
    <>
      <PageHeader
        title={actuadoresHidraulicos.title}
        lead={actuadoresHidraulicos.lead}
        image={actuadoresHidraulicos.image}
        imageAlt={actuadoresHidraulicos.title}
      />

      <CategoriaDetalle data={actuadoresHidraulicos} />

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
