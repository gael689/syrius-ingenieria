import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { DestacadoFormulario } from "@/components/admin/destacados/DestacadoFormulario";
import { crearDestacado } from "@/lib/cms/mutations/destacados";

export const metadata: Metadata = { title: "Nuevo producto destacado" };

export default function NuevoDestacadoPage() {
  return (
    <div>
      <EncabezadoPantalla
        titulo="Nuevo producto destacado"
        explicacion="Se crea oculto. Revisá la vista previa de abajo y publicalo desde la lista cuando esté listo."
      />
      <DestacadoFormulario accion={crearDestacado} />
    </div>
  );
}
