import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { LinkedInFormulario } from "@/components/admin/linkedin/LinkedInFormulario";
import { crearLinkedIn } from "@/lib/cms/mutations/linkedin";

export const metadata: Metadata = { title: "Agregar publicación" };

export default function NuevoLinkedInPage() {
  return (
    <div>
      <EncabezadoPantalla
        titulo="Agregar publicación de LinkedIn"
        explicacion="Se crea oculta. Revisá la vista previa de abajo y publicala desde la lista cuando esté lista."
      />
      <LinkedInFormulario accion={crearLinkedIn} />
    </div>
  );
}
