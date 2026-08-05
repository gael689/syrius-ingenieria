import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { ClienteFormulario } from "@/components/admin/clientes/ClienteFormulario";
import { crearCliente } from "@/lib/cms/mutations/clientes";

export const metadata: Metadata = { title: "Nueva empresa" };

export default function NuevoClientePage() {
  return (
    <div>
      <EncabezadoPantalla
        titulo="Nueva empresa"
        explicacion="Se crea oculta. Revisá la vista previa de abajo y publicala desde la lista cuando esté lista."
      />
      <ClienteFormulario accion={crearCliente} />
    </div>
  );
}
