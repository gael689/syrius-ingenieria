import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { actuadoresOverview, actuadoresCategorias } from "@/content/productos";

export const metadata: Metadata = {
  title: "Actuadores",
  description:
    "Actuadores eléctricos, neumáticos e hidráulicos Bettis, EIM y Fisher para automatizar válvulas.",
};

export default function ActuadoresPage() {
  return (
    <>
      <PageHeader
        title={actuadoresOverview.title}
        lead={actuadoresOverview.lead}
        image={actuadoresOverview.image}
        imageAlt="Actuadores Emerson Automation Solutions"
      />

      <CategoriaGrid categorias={actuadoresCategorias} />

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
