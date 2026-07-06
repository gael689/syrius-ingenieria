import type { Metadata } from "next";
import { ServicioDetalle } from "@/components/servicios/ServicioDetalle";
import { instrumentos } from "@/content/servicios-pagina";

export const metadata: Metadata = {
  title: "Instrumentos",
  description:
    "Instalación, configuración, calibración y mantenimiento de instrumentos de proceso.",
};

export default function InstrumentosPage() {
  return <ServicioDetalle data={instrumentos} />;
}
