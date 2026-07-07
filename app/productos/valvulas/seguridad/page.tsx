import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  valvulasSeguridadPagina,
  productosValvulasSeguridad,
} from "@/content/productos";

export const metadata: Metadata = {
  title: "Válvulas de Seguridad",
  description:
    "Válvulas de alivio de presión Crosby y Anderson Greenwood para protección de equipos y procesos.",
};

export default function ValvulasSeguridadPage() {
  return (
    <>
      <PageHeader
        eyebrow={valvulasSeguridadPagina.eyebrow}
        title={valvulasSeguridadPagina.title}
        lead={valvulasSeguridadPagina.lead}
      />

      <Reveal>
        <ProductGrid productos={productosValvulasSeguridad} />
      </Reveal>

      <Reveal>
        <CTABand
          title="¿Necesitás asesoramiento para elegir la válvula adecuada?"
          text="Contanos tu aplicación y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
