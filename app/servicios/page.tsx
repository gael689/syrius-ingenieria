import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServiciosGrid } from "@/components/servicios/ServiciosGrid";
import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  serviciosOverview,
  ingenieria,
  mantenimientoValvulas,
  instrumentos,
} from "@/content/servicios-pagina";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios de ingeniería, mantenimiento de válvulas e instrumentos para la industria.",
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow={serviciosOverview.eyebrow}
        title={serviciosOverview.title}
        lead={serviciosOverview.lead}
      />

      <Reveal>
        <ServiciosGrid />
      </Reveal>

      <ServicioSeccion
        id="ingenieria"
        data={ingenieria}
        image="/images/servicios/ingenieria.jpeg"
        imageSide="left"
        variant="default"
      />
      <ServicioSeccion
        id="mantenimiento-valvulas"
        data={mantenimientoValvulas}
        image="/images/servicios/mantenimiento-valvulas.jpeg"
        imageSide="right"
        variant="subtle"
      />
      <ServicioSeccion
        id="instrumentos"
        data={instrumentos}
        image="/images/servicios/instrumentos.jpeg"
        imageSide="left"
        variant="default"
      />

      <Reveal>
        <CTABand
          title="¿Necesitás alguno de estos servicios?"
          text="Contanos tu caso y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
