import type { Metadata } from "next";
import { ServicioDetalle } from "@/components/servicios/ServicioDetalle";
import { ingenieria } from "@/content/servicios-pagina";

export const metadata: Metadata = {
  title: "Ingeniería",
  description:
    "Proyectos de automatización, control e instrumentación, de la ingeniería conceptual a la puesta en marcha.",
};

export default function IngenieriaPage() {
  return <ServicioDetalle data={ingenieria} />;
}
