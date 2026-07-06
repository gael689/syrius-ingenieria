import type { Metadata } from "next";
import { ServicioDetalle } from "@/components/servicios/ServicioDetalle";
import { mantenimientoValvulas } from "@/content/servicios-pagina";

export const metadata: Metadata = {
  title: "Mantenimiento de Válvulas",
  description:
    "Diagnóstico, reparación, calibración y certificación para válvulas de control, válvulas de seguridad, actuadores y accesorios.",
};

export default function MantenimientoValvulasPage() {
  return <ServicioDetalle data={mantenimientoValvulas} />;
}
