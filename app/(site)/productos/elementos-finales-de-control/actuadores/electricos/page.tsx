import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { actuadoresElectricos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Actuadores Eléctricos",
  description:
    "Actuadores eléctricos Bettis, EIM y Fisher easy-Drive para automatización remota de válvulas.",
};

export default function ActuadoresElectricosPage() {
  return (
    <>
      <PageHeader
        title={actuadoresElectricos.title}
        lead={actuadoresElectricos.lead}
        image={actuadoresElectricos.image}
        imageAlt={actuadoresElectricos.title}
      />

      <CategoriaDetalle data={actuadoresElectricos} />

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
