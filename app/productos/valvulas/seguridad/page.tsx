import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  valvulasSeguridadPagina,
  valvulasSeguridadDetalle,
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

      <CategoriaDetalle data={valvulasSeguridadDetalle} />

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
