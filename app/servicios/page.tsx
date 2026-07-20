import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import {
  serviciosOverview,
  ingenieria,
  mantenimientoValvulas,
  instrumentos,
  automatizacion,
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
        title={serviciosOverview.title}
        lead={serviciosOverview.lead}
        image="/images/servicios/servicios.jpg"
        imageAlt="Técnicos trabajando en servicios de ingeniería industrial"
      />

      <ServicioSeccion id="ingenieria" data={ingenieria} variant="default" />
      <ServicioSeccion
        id="mantenimiento-valvulas"
        data={mantenimientoValvulas}
        variant="subtle"
      />
      <ServicioSeccion id="instrumentos" data={instrumentos} variant="default" />
      <ServicioSeccion id="automatizacion" data={automatizacion} variant="subtle" />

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
