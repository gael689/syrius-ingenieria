import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { DestacadoFormulario } from "@/components/admin/destacados/DestacadoFormulario";
import { getDestacadoPorId } from "@/lib/cms/destacados";
import { actualizarDestacado } from "@/lib/cms/mutations/destacados";

export const metadata: Metadata = { title: "Editar producto destacado" };

export default async function EditarDestacadoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destacado = await getDestacadoPorId(id);

  if (!destacado) notFound();

  return (
    <div>
      <EncabezadoPantalla
        titulo={`Editar "${destacado.nombre}"`}
        explicacion="Los cambios se ven en el carrusel de la página EMERSON apenas los guardás."
        verEnElSitioHref="/emerson"
      />
      <DestacadoFormulario destacado={destacado} accion={actualizarDestacado.bind(null, id)} />
    </div>
  );
}
