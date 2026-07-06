import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServiciosGrid } from "@/components/servicios/ServiciosGrid";
import { serviciosOverview } from "@/content/servicios-pagina";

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
      <ServiciosGrid />
    </>
  );
}
