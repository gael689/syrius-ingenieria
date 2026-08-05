import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { ServicioFormulario } from "@/components/admin/servicios/ServicioFormulario";
import { crearServicio } from "@/lib/cms/mutations/servicios";

export const metadata: Metadata = { title: "Nuevo servicio" };

export default function NuevoServicioPage() {
  return (
    <div>
      <EncabezadoPantalla
        titulo="Nuevo servicio"
        explicacion="Se crea oculto. Completá los datos, revisá la vista previa de abajo y publicalo desde la lista de Servicios cuando esté listo."
      />
      <ServicioFormulario accion={crearServicio} />
    </div>
  );
}
